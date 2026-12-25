<script setup lang="ts">
import type { Text } from '~/utils/language'

/** The name of a division in both languages, one large and the other beside it. Chinese stands upright, like on a banner. */
withDefaults(defineProps<{ name: Text, tag?: 'h1' | 'h2', side?: 'left' | 'right' }>(), { tag: 'h2', side: 'left' })
const { locale } = useI18n()
</script>

<template>
  <div class="names" :class="[side, locale]">
    <component :is="tag" class="own">{{ locale === 'zh' ? name.zh : name.en }}</component>
    <p class="other" :lang="locale === 'zh' ? 'en' : 'zh-Hans'">{{ locale === 'zh' ? name.en : name.zh }}</p>
  </div>
</template>

<style scoped>
.names { display: grid; grid-template-columns: 1fr auto; column-gap: 1rem; align-items: start; }

.en .own { max-width: 6.2em; font-size: clamp(4rem, min(19vw, 13svh), 6.4rem); line-height: 0.9; }
.en .other { writing-mode: vertical-rl; font-family: var(--font-song); font-size: clamp(2.3rem, 5.6vw, 5.4rem); line-height: 1; letter-spacing: 0.08em; }

.zh .own { justify-self: start; writing-mode: vertical-rl; font-size: min(21vw, 15.5svh); line-height: 1; letter-spacing: 0.02em; }
.zh .other { max-width: 6em; padding-top: 0.4rem; font-family: var(--font-display); font-weight: 500; font-size: clamp(1.7rem, 3.6vw, 3.6rem); line-height: 0.98; text-align: right; }

@media (min-width: 48rem) {
  .en .own { font-size: min(11.5vw, 21svh); line-height: 0.88; letter-spacing: -0.018em; }
  .right { grid-template-columns: auto 1fr; }
  .right .own { grid-column: 2; justify-self: end; }
  .right.en .own { text-align: right; }
  .right .other { grid-row: 1; grid-column: 1; justify-self: start; text-align: left; }
}
</style>
