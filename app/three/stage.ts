import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Camera, HalfFloatType, LinearSRGBColorSpace, Mesh, NoBlending, NoToneMapping, PlaneGeometry,
  Points, Scene, ShaderMaterial, UnsignedByteType, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer,
} from 'three'
import type { Pose } from '~/utils/journey'
import { Relief, type ReliefSource } from '~/three/relief'

const fullscreenVertex = /* glsl */`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`

/** Lays two scenes over each other and lights them. */
const lightFragment = /* glsl */`
uniform sampler2D uFirst;
uniform sampler2D uSecond;
uniform vec2 uLight;
uniform float uTime;
varying vec2 vUv;

// A lamp that comes up: bright things are there first, shadows last.
vec3 lit(sampler2D scene, float light) {
  vec3 color = texture2D(scene, vUv).rgb;
  float brightness = pow(max(color.r, max(color.g, color.b)), 0.45);
  float reveal = clamp((light * 1.7 - (1.0 - brightness)) / 0.7, 0.0, 1.0);
  return color * reveal * mix(reveal, 1.0, light);
}

float grain(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime * 13.7) * 43758.5453) - 0.5;
}

void main() {
  vec3 color = vec3(0.0);
  if (uLight.x > 0.0) color += lit(uFirst, uLight.x);
  if (uLight.y > 0.0) color += lit(uSecond, uLight.y);
  // Hides the steps in dark gradients, and holds the scenes together like film stock.
  color += grain(gl_FragCoord.xy) * (0.012 + 0.02 * sqrt(max(color.g, max(color.r, color.b))));
  gl_FragColor = vec4(color, clamp(uLight.x + uLight.y, 0.0, 1.0));
}`

const dustVertex = /* glsl */`
uniform float uTime;
uniform float uSize;
attribute vec3 aSeed;
varying float vAlpha;
void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.11 * (0.4 + aSeed.x) + aSeed.y * 40.0) * 0.07;
  p.y += mod(uTime * 0.008 * (0.3 + aSeed.y) + aSeed.z, 1.0) - 0.5;
  p.y = mod(p.y + 0.7, 1.4) - 0.7;
  vec4 view = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = uSize * (0.35 + aSeed.x) / max(0.2, -view.z);
  float twinkle = 0.55 + 0.45 * sin(uTime * (0.5 + aSeed.z) + aSeed.x * 60.0);
  vAlpha = twinkle * smoothstep(0.12, 0.4, -view.z) * (1.0 - smoothstep(0.55, 0.7, abs(p.y)));
}`

const dustFragment = /* glsl */`
uniform vec3 uColor;
uniform float uLight;
varying float vAlpha;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = pow(max(0.0, 1.0 - r), 2.2) * vAlpha * uLight;
  gl_FragColor = vec4(uColor * a, 0.0);
}`

export interface Shot {
  scene: number
  pose: Pose
  light: number
}

export interface StageOptions {
  /** Most pixels the picture may have. */
  pixels: number
  /** Points of the relief from top to bottom. */
  detail: number
  dust: number
}

/** A canvas that shows one scene, or two while the light changes. */
export class Stage {
  private readonly renderer: WebGLRenderer
  private readonly scenes = new Map<number, { relief: Relief, scene: Scene, color: Vector3 }>()
  private readonly targets: [WebGLRenderTarget, WebGLRenderTarget]
  private readonly light: Mesh<PlaneGeometry, ShaderMaterial>
  private readonly lightScene = new Scene()
  private readonly flat = new Camera()
  private readonly dust: Points<BufferGeometry, ShaderMaterial>
  private readonly dustScene = new Scene()
  private readonly size = new Vector2(1, 1)
  private pixels: number

  constructor(private readonly canvas: HTMLCanvasElement, private readonly options: StageOptions) {
    this.pixels = options.pixels
    this.renderer = new WebGLRenderer({ canvas, alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' })
    this.renderer.outputColorSpace = LinearSRGBColorSpace
    this.renderer.toneMapping = NoToneMapping
    this.renderer.autoClear = false
    this.renderer.setClearColor(0x000000, 0)

    const target = () => new WebGLRenderTarget(1, 1, { type: this.renderer.capabilities.isWebGL2 ? UnsignedByteType : HalfFloatType, depthBuffer: true, generateMipmaps: false })
    this.targets = [target(), target()]

    this.light = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
      vertexShader: fullscreenVertex,
      fragmentShader: lightFragment,
      depthTest: false,
      depthWrite: false,
      blending: NoBlending,
      uniforms: { uFirst: { value: this.targets[0].texture }, uSecond: { value: this.targets[1].texture }, uLight: { value: new Vector2() }, uTime: { value: 0 } },
    }))
    this.light.frustumCulled = false
    this.lightScene.add(this.light)

    // The same dust in every scene: it is the air of the hall.
    const random = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647 })()
    const positions = new Float32Array(options.dust * 3)
    const seeds = new Float32Array(options.dust * 3)
    for (let i = 0; i < options.dust; i++) {
      positions.set([(random() - 0.5) * 2.4, (random() - 0.5) * 1.2, random() * 1.25], i * 3)
      seeds.set([random(), random(), random()], i * 3)
    }
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(positions, 3))
    geometry.setAttribute('aSeed', new BufferAttribute(seeds, 3))
    this.dust = new Points(geometry, new ShaderMaterial({
      vertexShader: dustVertex,
      fragmentShader: dustFragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uSize: { value: 1 }, uColor: { value: new Vector3() }, uLight: { value: 0 } },
    }))
    this.dust.frustumCulled = false
    this.dustScene.add(this.dust)
    this.resize()
  }

  has(index: number) {
    return this.scenes.has(index)
  }

  /** Adds a scene and sends its pictures to the graphics chip right away, so that nothing stutters later. */
  add(index: number, source: ReliefSource, color: string) {
    if (this.scenes.has(index)) return
    const relief = new Relief(source, this.options.detail)
    for (const texture of relief.textures) this.renderer.initTexture(texture)
    const scene = new Scene()
    scene.add(relief.layers)
    this.renderer.compile(scene, relief.camera)
    const value = Number.parseInt(color.slice(1), 16)
    const rgb = new Vector3((value >> 16) & 255, (value >> 8) & 255, value & 255)
    // The dust has the color of the light in the photograph, but always the same brightness.
    rgb.multiplyScalar(1 / Math.max(1, rgb.x, rgb.y, rgb.z)).lerp(new Vector3(1, 0.96, 0.9), 0.35)
    this.scenes.set(index, { relief, scene, color: rgb })
  }

  /** Follows the size of the canvas on the page. */
  resize() {
    const { clientWidth, clientHeight } = this.canvas
    const wanted = Math.min(window.devicePixelRatio || 1, 2)
    const ratio = Math.min(wanted, Math.sqrt(this.pixels / Math.max(1, clientWidth * clientHeight)))
    this.size.set(Math.max(1, Math.round(clientWidth * ratio)), Math.max(1, Math.round(clientHeight * ratio)))
    this.renderer.setSize(this.size.x, this.size.y, false)
    for (const target of this.targets) target.setSize(this.size.x, this.size.y)
  }

  /** Draws fewer pixels from now on. */
  lighten() {
    this.pixels *= 0.6
    this.resize()
  }

  /** Draws up to two scenes. Scenes that are not there yet stay transparent, and the page shows its own picture. */
  render(shots: Shot[], time: number) {
    const { renderer } = this
    const ready = shots.filter(shot => this.scenes.has(shot.scene)).slice(0, 2)
    const lights = this.light.material.uniforms.uLight!.value as Vector2
    lights.set(ready[0]?.light ?? 0, ready[1]?.light ?? 0)

    for (const [i, shot] of ready.entries()) {
      const { relief, scene } = this.scenes.get(shot.scene)!
      relief.place(shot.pose, this.size.x, this.size.y, time)
      renderer.setRenderTarget(this.targets[i]!)
      renderer.clear()
      renderer.render(scene, relief.camera)
    }

    renderer.setRenderTarget(null)
    renderer.clear()
    if (!ready.length) return
    this.light.material.uniforms.uTime!.value = time % 60
    renderer.render(this.lightScene, this.flat)

    const main = ready.reduce((a, b) => (b.light > a.light ? b : a))
    const { relief, color } = this.scenes.get(main.scene)!
    const dust = this.dust.material.uniforms
    dust.uTime!.value = time
    dust.uSize!.value = this.size.y * 0.0085
    dust.uColor!.value.copy(color)
    dust.uLight!.value = main.light * 0.55
    renderer.render(this.dustScene, relief.camera)
  }

  dispose() {
    for (const { relief } of this.scenes.values()) relief.dispose()
    this.scenes.clear()
    for (const target of this.targets) target.dispose()
    for (const object of [this.light, this.dust]) {
      object.geometry.dispose()
      object.material.dispose()
    }
    this.renderer.dispose()
    // Browsers allow only a few of these at the same time, so it is given back at once.
    this.renderer.forceContextLoss()
  }
}
