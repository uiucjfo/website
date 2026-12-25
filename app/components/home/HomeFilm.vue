<script setup lang="ts">
const base = useRuntimeConfig().app.baseURL
const film = useTemplateRef('film')
const plays = defineModel<boolean>('plays', { default: false })
const still = useStill()
/** Once it has played, a paused film keeps showing its frame. */
const seen = ref(false)

function toggle() {
  const video = film.value
  if (!video) return
  if (video.paused) video.play().catch(() => {})
  else video.pause()
}
defineExpose({ toggle })

// The picture comes first. The film starts when the page is there, and only for visitors who want motion.
let calledOff = () => {}
onMounted(() => { calledOff = whenIdle(() => { if (!still.value) film.value?.play().catch(() => {}) }) })
onBeforeUnmount(() => calledOff())
watch(still, (value) => { if (value) film.value?.pause() })
</script>

<template>
  <div class="film">
    <SitePicture id="house" priority decorative sizes="(max-aspect-ratio: 3/4) 62vh, max(100vw, 178vh)" />
    <video ref="film" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback tabindex="-1" :class="{ seen }" @playing="plays = seen = true" @pause="plays = false">
      <source media="(max-aspect-ratio: 4/5)" :src="`${base}media/film/house-tall.av1.mp4`" type="video/mp4; codecs=&quot;av01.0.05M.10&quot;">
      <source media="(max-aspect-ratio: 4/5)" :src="`${base}media/film/house-tall.mp4`" type="video/mp4; codecs=&quot;avc1.640020&quot;">
      <source :src="`${base}media/film/house-wide.av1.mp4`" type="video/mp4; codecs=&quot;av01.0.08M.10&quot;">
      <source :src="`${base}media/film/house-wide.mp4`" type="video/mp4; codecs=&quot;avc1.640028&quot;">
    </video>
  </div>
</template>

<style scoped>
.film, .film :deep(img), video { position: absolute; inset: 0; width: 100%; height: 100%; }
.film :deep(img), video { object-fit: cover; }
video { opacity: 0; transition: opacity 0.5s; }
video.seen { opacity: 1; }
</style>
