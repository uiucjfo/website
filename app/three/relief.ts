import {
  Group, LinearFilter, LinearMipmapLinearFilter, Mesh, NoColorSpace, PerspectiveCamera, PlaneGeometry, ShaderMaterial, Texture,
} from 'three'
import type { Pose } from '~/utils/journey'
import { coverFit } from '~/utils/journey'

/*
 * One photograph as a shallow scene.
 *
 * The photograph is seen by the camera that took it: every point is moved along its own line of sight. As long as our
 * camera stands in the same place, the picture is the untouched photograph. Only when it moves, near things pass by
 * faster than far ones.
 */

/** Distance between the camera and the photograph. The photograph is 1 high. */
const DISTANCE = 1.7
/** The depth value that stays in the plane of the photograph. */
const PIVOT = 0.22
/** The photograph goes on a little beyond its edges, by repeating them. */
const SKIRT = 0.05

/*
 * At the outline of a person the depth jumps. One surface would be stretched there like rubber, so there are two. The
 * far layer runs on behind people and shows a filled-in background there. The near layer reaches a little beyond
 * people and fades out. scripts/depth.py prepares both, as four maps below each other in one picture.
 */
const maps = /* glsl */`
uniform sampler2D uMaps;
uniform float uNear;
float map(vec2 uv, float index) {
  // The first map is at the top of the picture. Half a pixel of distance keeps the neighbours out.
  float y = clamp(uv.y, 0.002, 0.998);
  return texture2D(uMaps, vec2(clamp(uv.x, 0.001, 0.999), 1.0 - (index + 1.0 - y) * 0.25)).r;
}`

const vertexShader = /* glsl */`
${maps}
uniform float uRelief;
varying vec2 vUv;
varying float vDepth;

void main() {
  vUv = uv;
  vDepth = map(uv, uNear > 0.5 ? 0.0 : 1.0);
  float z = (vDepth - ${PIVOT}) * uRelief;
  vec3 point = vec3(position.xy * (${DISTANCE} - z) / ${DISTANCE}, z);
  gl_Position = projectionMatrix * viewMatrix * vec4(point, 1.0);
}`

const fragmentShader = /* glsl */`
${maps}
uniform sampler2D uPhoto;
uniform sampler2D uFill;
uniform float uHaze;
uniform float uTime;
varying vec2 vUv;
varying float vDepth;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float smoke(vec2 p) {
  float sum = 0.0, size = 0.55;
  for (int i = 0; i < 4; i++) { sum += noise(p) * size; p = p * 2.03 + 11.7; size *= 0.5; }
  return sum;
}

void main() {
  vec3 color = texture2D(uPhoto, vUv).rgb;
  float alpha = 1.0;
  if (uNear > 0.5) {
    alpha = map(vUv, 2.0);
    if (alpha < 0.01) discard;
  } else {
    color = mix(color, texture2D(uFill, vUv).rgb, map(vUv, 3.0));
  }

  // Smoke drifts through the light that is already there, behind the people. The rim that the near layer keeps around
  // people is background too. Without smoke it would show as an outline.
  float covered = map(vUv, 3.0);
  float back = uHaze * (1.0 - smoothstep(0.08, 0.3, uNear > 0.5 ? map(vUv, 1.0) : vDepth)) * (uNear > 0.5 ? 1.0 - covered : 1.0);
  if (back > 0.0) {
    float drift = smoke(vUv * vec2(5.2, 3.4) + vec2(uTime * 0.045, -uTime * 0.02));
    color += texture2D(uFill, vUv, 5.0).rgb * (drift - 0.42) * back;
  }
  gl_FragColor = vec4(max(color, 0.0), alpha);
}`

function textureOf(image: TexImageSource, mipmaps: boolean) {
  const texture = new Texture(image as HTMLImageElement)
  texture.colorSpace = NoColorSpace
  texture.generateMipmaps = mipmaps
  texture.minFilter = mipmaps ? LinearMipmapLinearFilter : LinearFilter
  texture.magFilter = LinearFilter
  texture.needsUpdate = true
  return texture
}

export interface ReliefSource {
  photo: TexImageSource
  maps: TexImageSource
  fill: TexImageSource
  /** Width divided by height. */
  aspect: number
  focus: [number, number]
  relief: number
  haze: number
}

export class Relief {
  readonly layers = new Group()
  readonly camera = new PerspectiveCamera()
  private readonly geometry: PlaneGeometry
  private readonly materials: ShaderMaterial[]
  private readonly time = { value: 0 }
  readonly textures: Texture[]

  constructor(private readonly source: ReliefSource, detail: number) {
    const { aspect, relief, haze } = source
    this.geometry = new PlaneGeometry(aspect * (1 + SKIRT * 2), 1 + SKIRT * 2, Math.round(detail * aspect), detail)
    const uv = this.geometry.attributes.uv!
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * (1 + SKIRT * 2) - SKIRT, uv.getY(i) * (1 + SKIRT * 2) - SKIRT)
    }

    const [photo, maps, fill] = [textureOf(source.photo, true), textureOf(source.maps, false), textureOf(source.fill, true)]
    this.textures = [photo, maps, fill]
    this.materials = [0, 1].map(near => new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: near === 1,
      uniforms: {
        uPhoto: { value: photo },
        uMaps: { value: maps },
        uFill: { value: fill },
        uRelief: { value: relief },
        uNear: { value: near },
        uHaze: { value: haze },
        uTime: this.time,
      },
    }))
    for (const [i, material] of this.materials.entries()) {
      const mesh = new Mesh(this.geometry, material)
      mesh.frustumCulled = false
      mesh.renderOrder = i
      this.layers.add(mesh)
    }
  }

  /** Puts the camera into its place. `width` and `height` are the pixels of the picture that gets drawn. */
  place(pose: Pose, width: number, height: number, time: number) {
    const { aspect, focus } = this.source
    const { scale, offset } = coverFit(aspect, width / height, focus)

    // Going forward with the same lens makes the part of the photograph that fills the window smaller.
    const near = 1 - pose.z
    const halfWidth = scale[0] * aspect / 2 * near
    const halfHeight = scale[1] / 2 * near
    const x = pose.x * DISTANCE
    const y = pose.y * DISTANCE
    const z = DISTANCE * near

    // The window follows the camera a little less than the camera moves, so it keeps looking at its subject.
    const limit = (center: number, half: number, edge: number) => Math.min(Math.max(center, -edge + half), edge - half)
    const centerX = limit((offset[0] - 0.5) * aspect + x * 0.45, halfWidth, aspect / 2)
    const centerY = limit(0.5 - offset[1] + y * 0.45, halfHeight, 0.5)

    const { camera } = this
    const front = 0.05
    const k = front / z
    camera.position.set(x, y, z)
    camera.projectionMatrix.makePerspective(
      (centerX - halfWidth - x) * k, (centerX + halfWidth - x) * k,
      (centerY + halfHeight - y) * k, (centerY - halfHeight - y) * k,
      front, 10,
    )
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    camera.updateMatrixWorld()

    this.time.value = time
  }

  dispose() {
    for (const texture of this.textures) texture.dispose()
    for (const material of this.materials) material.dispose()
    this.geometry.dispose()
  }
}
