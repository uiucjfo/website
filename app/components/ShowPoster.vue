<script setup lang="ts">
/** A poster that turns towards the pointer, like a card in the hand. */
defineProps<{ id: string, sizes?: string, priority?: boolean }>()

const sheet = useTemplateRef('sheet')
const still = useStill()
function turn(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || still.value || !sheet.value) return
  const { left, top, width, height } = sheet.value.parentElement!.getBoundingClientRect()
  const x = (event.clientX - left) / width - 0.5, y = (event.clientY - top) / height - 0.5
  sheet.value.style.transform = `rotateY(${x * 16}deg) rotateX(${y * -16}deg)`
  sheet.value.style.setProperty('--shine', `${50 + x * 90}% ${50 + y * 90}%`)
}
const rest = () => sheet.value?.style.removeProperty('transform')
</script>

<template>
  <div class="hold" @pointermove="turn" @pointerleave="rest">
    <div ref="sheet" class="sheet">
      <SitePicture :id="id" :priority="priority" :sizes="sizes ?? '(min-width: 62rem) 32vw, 88vw'" />
    </div>
  </div>
</template>

<style scoped>
.hold { perspective: 1100px; }
.sheet { position: relative; transition: transform 0.35s ease-out; box-shadow: 0 30px 60px -24px #000; }
.sheet :deep(img) { width: 100%; height: auto; }
/* Light on coated paper */
.sheet::after { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at var(--shine, 50% 50%), #ffffff2e, #ffffff00 55%); opacity: 0; transition: opacity 0.35s; pointer-events: none; }
.hold:hover .sheet::after { opacity: 1; }
</style>
