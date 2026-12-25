<script setup lang="ts">
import type { Pose } from '~/utils/journey'

/** The opening of a page: a photograph that becomes a 3D scene. It stands still, and the page moves up in front of it. */
const props = withDefaults(defineProps<{
  /** Photograph with a relief, see scripts/depth.py. */
  id: string
  relief?: number
  haze?: number
  /** Where the camera goes while the page covers the photograph. */
  to?: Pose
}>(), { relief: 0.5, haze: 0.4, to: () => ({ x: 0.03, y: 0.04, z: 0.2 }) })

const base = useRuntimeConfig().app.baseURL
const root = useTemplateRef('root')
const canvas = useTemplateRef('canvas')
const live = ref(false)
const away = ref(false)

let stop: (() => void) | undefined
let calledOff = () => {}
const still = useStill()

function end() {
  stop?.()
  stop = undefined
  live.value = false
}

async function start() {
  if (!hasWebGL()) return
  const { play } = await import('~/three/player')
  if (!root.value || !canvas.value) return
  stop = play({
    element: root.value,
    canvas: canvas.value,
    base,
    scenes: [{ cue: { id: props.id, photo: props.id, relief: props.relief, haze: props.haze, from: { x: 0, y: 0, z: 0 }, to: props.to }, image: root.value.querySelector('img') }],
    light(scroll) {
      const progress = Math.min(1, Math.max(0, scroll / innerHeight))
      return [{ index: 0, progress, light: 1 - progress * 0.6 }]
    },
    onReady: () => { live.value = true },
    onLost: end,
  })
}

let watcher: IntersectionObserver | undefined
onMounted(() => {
  calledOff = whenIdle(() => { if (!still.value) start() })
  watcher = new IntersectionObserver(([entry]) => { away.value = !entry!.isIntersecting })
  watcher.observe(root.value!)
})
onBeforeUnmount(() => { calledOff(); watcher?.disconnect(); end() })
watch(still, value => value && end())
</script>

<template>
  <header ref="root" class="photo-stage" :class="{ live, away }">
    <div class="picture full-photo">
      <SitePicture :id="id" priority sizes="(max-aspect-ratio: 3/4) 66vh, max(108vw, 162vh)" />
      <canvas ref="canvas" aria-hidden="true" />
    </div>
    <div class="frame"><slot /></div>
  </header>
</template>

<style scoped>
.photo-stage { position: relative; height: 100svh; min-height: 34rem; }
/* As high as the window without the address bar of a phone. */
.picture { position: fixed; inset: 0 0 auto; height: 100lvh; min-height: 34rem; overflow: clip; background: #000; }
.away .picture { visibility: hidden; }
canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; transition: opacity 0.9s; }
.live canvas { opacity: 1; }
.live :deep(picture) { visibility: hidden; transition: visibility 0s 0.9s; }
/* Its own layer, so that a shade behind the text lies in front of the photograph. */
.frame { position: relative; z-index: 0; height: 100%; padding: calc(var(--header) + 1.5svh) var(--gutter) max(2.25rem, 4.5svh); }
</style>
