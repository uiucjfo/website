<script setup lang="ts">
const props = defineProps<{
  /** Whether any of it can be seen. Nobody has to compute a film that is out of the window. */
  shown: boolean
}>()
/** Whether the visitor wants it. It starts by itself, unless they asked for less motion. */
const wanted = defineModel<boolean>({ default: false })

const base = useRuntimeConfig().app.baseURL
const film = useTemplateRef('film')
/** Once it has played, a paused film keeps showing its frame. */
const seen = ref(false)

watch([wanted, () => props.shown], () => {
  if (!film.value) return
  if (!wanted.value || !props.shown) film.value.pause()
  // A phone that saves power does not let films start by themselves. Then the button offers it.
  else film.value.play().catch((error: Error) => { if (error.name === 'NotAllowedError') wanted.value = false })
})

// The picture comes first. The film starts when the page is there.
const still = useStill()
let calledOff = () => {}
onMounted(() => { calledOff = whenIdle(() => { wanted.value = !still.value }) })
onBeforeUnmount(() => calledOff())
watch(still, (value) => { if (value) wanted.value = false })
</script>

<template>
  <div class="film">
    <SitePicture id="house" priority decorative sizes="(max-aspect-ratio: 3/4) 62vh, max(100vw, 178vh)" />
    <video ref="film" muted loop playsinline preload="none" disablepictureinpicture disableremoteplayback tabindex="-1" :class="{ seen }" @playing="seen = true">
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
