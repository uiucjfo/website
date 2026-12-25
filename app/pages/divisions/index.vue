<script setup lang="ts">
import { divisions } from '~/data/divisions'

const { t, locale } = useI18n()
const text = useText()
const localePath = usePath()
usePage({ title: () => t('divisions.title'), description: () => t('divisions.description'), share: 'divisions', path: [{ name: t('pages.divisions') }] })
</script>

<template>
  <div class="divisions" :class="locale">
    <header>
      <h1>{{ t('divisions.heading') }}</h1>
      <p class="lead">{{ t('divisions.lead') }}</p>
    </header>

    <ul>
      <li v-for="(division, i) in divisions" :key="division.slug">
        <NuxtLink :to="localePath(`/divisions/${division.slug}`)">
          <SitePicture :id="division.portrait" :priority="i < 2" sizes="(min-width: 62rem) 48vw, 100vw" />
          <h2>{{ text(division.name) }}</h2>
          <p>{{ text(division.summary) }}</p>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.divisions { padding-top: var(--header); }
header { display: grid; gap: 0.8rem 4rem; padding: clamp(1.5rem, 4svh, 3rem) var(--gutter) clamp(1.8rem, 4.5svh, 3.2rem); }

a { position: relative; isolation: isolate; display: grid; grid-template-rows: 1fr auto; align-content: end; height: 62svh; min-height: 24rem; padding: 1.6rem var(--gutter); overflow: clip; color: inherit; text-decoration: none; }
a :deep(img) { position: absolute; inset: 0; z-index: -2; width: 100%; height: 100%; object-fit: cover; transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1); }
a::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(to top, #000000f0, #00000080 34%, #00000000 62%); }
a:focus-visible { outline-offset: -6px; }
h2 { align-self: end; font-size: clamp(2.7rem, 4.4vw, 4.4rem); }
p:not(.lead) { max-width: 27rem; margin-top: 0.7rem; }

@media (min-width: 62rem) {
  .divisions { display: grid; grid-template: auto 1fr / minmax(0, 1fr); min-height: 100svh; }
  header { grid-template-columns: auto 1fr; align-items: end; }
  header .lead { max-width: 24rem; padding-bottom: 0.5rem; }
  ul { display: flex; min-height: 30rem; }
  /* Four people side by side. The one you turn to gets more room. */
  li { flex: 1 1 0; min-width: 0; transition: flex-grow 0.7s cubic-bezier(0.2, 0.7, 0.2, 1); }
  li:is(:hover, :focus-within) { flex-grow: 1.9; }
  a { height: 100%; padding-inline: clamp(1.2rem, 2vw, 2rem); }
  /* The summary keeps its width while the panel opens, so that its lines do not jump. */
  p:not(.lead) { width: 27rem; max-width: calc((100vw / 4.9) * 1.9 - 4rem); opacity: 0; transform: translateY(0.6rem); transition: opacity 0.3s, transform 0.5s; }
  li:is(:hover, :focus-within) p { opacity: 1; transform: none; transition-delay: 0.18s; }
  .en h2 { max-width: 5.6em; }
}
/* Without a pointer all summaries are there, in the width of their panel. */
@media (hover: none) { p:not(.lead) { width: auto; max-width: 27rem; opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { li, a :deep(img), p:not(.lead) { transition: none; } }
</style>
