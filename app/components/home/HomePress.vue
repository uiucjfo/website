<script setup lang="ts">
import { press } from '~/data/press'
import { formatDate } from '~/utils/shows'

const { locale } = useI18n()
</script>

<template>
  <figure class="press band">
    <blockquote :cite="press.href" lang="en"><p>“{{ press.quote }}”</p></blockquote>
    <figcaption>
      <p v-if="locale === 'zh'" class="lead">“{{ press.translation }}”</p>
      <a :href="press.href" rel="noopener">{{ press.source }}, {{ formatDate(press.date, locale) }}</a>
    </figcaption>
  </figure>
</template>

<style scoped>
.press { position: relative; display: grid; gap: 2rem; background: var(--color-pit); }
blockquote { max-width: 17em; font-family: var(--font-display); font-weight: 500; font-size: clamp(2.7rem, 6.6vw, 6.4rem); line-height: 0.98; letter-spacing: -0.012em; text-wrap: balance; }
/* The quotation mark hangs outside of the text. */
blockquote p { text-indent: -0.42em; }
figcaption p { max-width: 36rem; margin-bottom: 0.8rem; }
a { text-underline-offset: 0.3em; }
@media (max-width: 40rem) { blockquote p { text-indent: 0; } }
</style>
