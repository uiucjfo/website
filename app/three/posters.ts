import {
  DoubleSide, LinearFilter, LinearMipmapLinearFilter, LinearSRGBColorSpace, Mesh, NoColorSpace, NoToneMapping, PerspectiveCamera, PlaneGeometry, Scene,
  ShaderMaterial, Texture, Vector2, Vector4, WebGLRenderer,
} from 'three'
import { load, loop } from '~/three/loop'
import { peelAt } from '~/utils/peel'

/*
 * Posters on a wall, one above the other, measured in pixels of the page. The upper one is torn off from below: the
 * paper leaves the wall along a line that wanders upwards, bends around an invisible roll and goes on behind it.
 */

/** The direction in which that line wanders. A little to the left, because somebody pulls at the lower right corner. */
const UP = new Vector2(-0.26, 1).normalize()
/** Everything is seen from this far away, in heights of the window. */
const DISTANCE = 1.75

const vertexShader = /* glsl */`
uniform vec2 uSize;
uniform vec3 uPlace;
uniform float uTurn;
uniform float uFront;
uniform float uRadius;
varying vec2 vUv;
varying vec3 vNormal;
varying vec2 vWall;

const vec2 up = vec2(${UP.x.toFixed(5)}, ${UP.y.toFixed(5)});

void main() {
  vUv = uv;
  float c = cos(uTurn), s = sin(uTurn);
  vec2 p = mat2(c, s, -s, c) * ((uv - 0.5) * uSize);
  vWall = p + uPlace.xy;

  float along = dot(p, up);
  vec2 across = p - along * up;
  float free = uFront - along;
  vec3 point = vec3(p, 0.0);
  vNormal = vec3(0.0, 0.0, 1.0);
  if (free > 0.0) {
    float angle = min(free / uRadius, 3.14159265);
    // After half a turn the paper goes on straight upwards.
    float rest = free - angle * uRadius;
    // It bends back a little, as if the air held it.
    float sway = rest * rest / (uSize.y * 2.6);
    point = vec3(across + up * (uFront - sin(angle) * uRadius + rest), (1.0 - cos(angle)) * uRadius + sway);
    vNormal = vec3(up * sin(angle), cos(angle));
  }
  gl_Position = projectionMatrix * viewMatrix * vec4(point + uPlace, 1.0);
}`

const fragmentShader = /* glsl */`
uniform sampler2D uPoster;
/** Shadow of the poster above: where its line is, how wide its roll is, and its left and right edge. */
uniform vec4 uAbove;
uniform float uLight;
varying vec2 vUv;
varying vec3 vNormal;
varying vec2 vWall;

const vec2 up = vec2(${UP.x.toFixed(5)}, ${UP.y.toFixed(5)});
const vec3 lamp = vec3(-0.352, 0.553, 0.755);

void main() {
  vec3 poster = texture2D(uPoster, vUv).rgb;
  vec3 normal = normalize(vNormal);
  vec3 color;
  if (gl_FrontFacing) {
    color = poster * (0.42 + 0.58 * max(dot(normal, lamp), 0.0) / 0.755);
  } else {
    // Paper from behind. The print shines through a little.
    float grain = fract(sin(dot(floor(vUv * 900.0), vec2(12.9898, 78.233))) * 43758.5453);
    color = mix(vec3(0.9, 0.89, 0.87), poster, 0.1) * (0.985 + 0.03 * grain) * (0.3 + 0.75 * max(dot(-normal, lamp), 0.0));
  }
  if (uAbove.y > 0.0) {
    float below = uAbove.x - dot(vWall, up);
    float side = smoothstep(uAbove.z - 60.0, uAbove.z + 40.0, vWall.x) * (1.0 - smoothstep(uAbove.w - 20.0, uAbove.w + 90.0, vWall.x));
    color *= 1.0 - 0.72 * side * exp(-max(below, 0.0) / (uAbove.y * 1.5));
  }
  gl_FragColor = vec4(color * uLight, 1.0);
}`

export interface PosterWall {
  /** The section. Its top is where the first poster hangs still. */
  element: HTMLElement
  canvas: HTMLCanvasElement
  /** The pictures on the page, the newest first. The posters hang where they are. */
  images: HTMLImageElement[]
  /** How many posters are torn off already. */
  steps: () => number
  onReady: () => void
  onLost: () => void
}

/** Degrees by which the posters hang askew. Nobody uses a level. */
const TURNS = [-0.9, 1.1, -1.5, 0.7, 1.6, -0.6, 1.2, -1.3, 0.8]

export async function hangPosters({ element, canvas, images, steps, onReady, onLost }: PosterWall) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: 'high-performance' })
  renderer.outputColorSpace = LinearSRGBColorSpace
  renderer.toneMapping = NoToneMapping
  renderer.setClearColor(0x000000, 0)

  const camera = new PerspectiveCamera()
  const scene = new Scene()
  const geometry = new PlaneGeometry(1, 1, 24, 120)
  const posters = images.map((_, i) => {
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      side: DoubleSide,
      uniforms: {
        uPoster: { value: null }, uSize: { value: new Vector2(1, 1) }, uPlace: { value: { x: 0, y: 0, z: 0 } }, uTurn: { value: (TURNS[i % TURNS.length]! * Math.PI) / 180 },
        uFront: { value: -1e4 }, uRadius: { value: 1 }, uAbove: { value: new Vector4() }, uLight: { value: 1 },
      },
    })
    const mesh = new Mesh(geometry, material)
    mesh.frustumCulled = false
    mesh.visible = false
    scene.add(mesh)
    return { mesh, uniforms: material.uniforms as Record<string, { value: any }>, texture: undefined as Texture | undefined }
  })

  let width = 1, height = 1
  let eased = Number.NaN
  const rest = loop(element, {
    // The pictures get their size when they are loaded.
    parts: images,
    measure() {
      ({ clientWidth: width, clientHeight: height } = canvas)
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2, Math.sqrt(4_200_000 / Math.max(1, width * height))))
      renderer.setSize(width, height, false)
      const frame = canvas.getBoundingClientRect()
      for (const [i, { uniforms }] of posters.entries()) {
        const box = images[i]!.getBoundingClientRect()
        uniforms.uSize!.value.set(box.width, box.height)
        uniforms.uPlace!.value = { x: box.left + box.width / 2 - frame.left - width / 2, y: height / 2 - (box.top + box.height / 2 - frame.top), z: -i * 0.8 }
        uniforms.uRadius!.value = box.height * 0.085
      }
      const distance = height * DISTANCE
      camera.fov = (2 * Math.atan(0.5 / DISTANCE) * 180) / Math.PI
      camera.aspect = width / height
      camera.near = distance * 0.1
      camera.far = distance * 1.2
      camera.position.z = distance
      camera.updateProjectionMatrix()
    },
    draw(_, step) {
      const target = steps()
      eased = Number.isNaN(eased) || Math.abs(target - eased) > 1.5 ? target : eased + (target - eased) * (1 - Math.exp(-step * 9))
      let above: Vector4 | undefined
      for (const [i, { mesh, uniforms, texture }] of posters.entries()) {
        const peel = peelAt(i, eased)
        mesh.visible = !!texture && peel < 1
        if (!mesh.visible) continue
        const { x: w, y: h } = uniforms.uSize!.value
        const place = uniforms.uPlace!.value
        const half = (Math.abs(UP.x) * w + UP.y * h) / 2
        const radius = h * (0.085 + 0.1 * peel)
        // From the lower corner to the point at which the whole sheet has left through the top of the window.
        const end = height / 2 - place.y + radius * 2 + w * 0.3
        const front = -half - radius * 0.02 + (end + half) * peel
        uniforms.uRadius!.value = radius
        uniforms.uFront!.value = peel > 0 ? front : -1e4
        if (above) uniforms.uAbove!.value.copy(above)
        else uniforms.uAbove!.value.set(0, 0, 0, 0)
        above = new Vector4(peel > 0 ? front + UP.x * place.x + UP.y * place.y : -1e4, peel > 0 ? radius : 0, place.x - w / 2, place.x + w / 2)
      }
      renderer.render(scene, camera)
    },
  })

  let stopped = false
  const stop = () => {
    if (stopped) return
    stopped = true
    rest()
    canvas.removeEventListener('webglcontextlost', lost)
    for (const { mesh, texture } of posters) { mesh.material.dispose(); texture?.dispose() }
    geometry.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }
  function lost(event: Event) {
    event.preventDefault()
    stop()
    onLost()
  }
  canvas.addEventListener('webglcontextlost', lost)

  try {
    await Promise.all(images.map(async (image, i) => {
      image.loading = 'eager'
      await image.decode()
      const texture = new Texture(await load(image.currentSrc))
      texture.colorSpace = NoColorSpace
      texture.minFilter = LinearMipmapLinearFilter
      texture.magFilter = LinearFilter
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
      texture.needsUpdate = true
      if (stopped) return texture.dispose()
      renderer.initTexture(texture)
      posters[i]!.texture = texture
      posters[i]!.uniforms.uPoster!.value = texture
    }))
  }
  catch (error) {
    stop()
    throw error
  }
  if (!stopped) onReady()
  return stop
}
