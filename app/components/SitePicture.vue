<script setup lang="ts">
import { photo } from '~/data/media'

const props = withDefaults(defineProps<{
  /** Name of the photograph in app/data/media.json. */
  id: string
  /** How wide it is on the page, for the browser to choose a file. */
  sizes?: string
  /** The most important picture of the page. */
  priority?: boolean
  /** For pictures that only decorate. */
  decorative?: boolean
}>(), { sizes: '100vw' })

const base = useRuntimeConfig().app.baseURL
const text = useText()
const picture = computed(() => photo(props.id))
const srcset = (type: string) => picture.value.widths.map(width => `${base}media/photos/${props.id}-${width}.${type} ${width}w`).join(', ')
const fallback = computed(() => {
  const { widths } = picture.value
  return `${base}media/photos/${props.id}-${widths[Math.min(1, widths.length - 1)]}.webp`
})
</script>

<template>
  <picture>
    <source type="image/avif" :srcset="srcset('avif')" :sizes="sizes">
    <source type="image/webp" :srcset="srcset('webp')" :sizes="sizes">
    <img
      :src="fallback"
      :width="picture.width"
      :height="picture.height"
      :alt="decorative ? '' : text(picture.alt)"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      decoding="async"
      :style="{ backgroundColor: picture.color, objectPosition: `${picture.focus[0]! * 100}% ${picture.focus[1]! * 100}%` }"
    >
  </picture>
</template>
