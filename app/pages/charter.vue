<script setup lang="ts">
import { edition, loadCharter } from '~/data/charter'

const { t, locale } = useI18n()
const localePath = usePath()
usePage({ title: () => t('charter.title'), description: () => t('charter.description'), share: 'charter', path: [{ name: t('pages.charter') }] })
const { articles } = await loadCharter(locale.value)

/** The article that is being read, for the list of contents. */
const reading = ref('preamble')
onMounted(() => {
  const watcher = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) reading.value = entry.target.id
  }, { rootMargin: '-15% 0px -80% 0px' })
  for (const { id } of articles) watcher.observe(document.getElementById(id)!)
  onBeforeUnmount(() => watcher.disconnect())
})

const contents = useTemplateRef('contents')
const print = () => window.print()
</script>

<template>
  <div class="charter">
    <header>
      <h1>{{ t('charter.heading') }}</h1>
      <p>{{ t('charter.version', { version: edition.version, year: edition.year }) }} · {{ t('charter.author', { author: edition.author }) }}</p>
      <!-- The translation has not been voted on, the English text has. -->
      <p v-if="locale === 'zh'" class="note">本中文译本仅供参考。译文与英文版如有出入，以<NuxtLink :to="localePath('/charter', 'en')" hreflang="en-US">英文版</NuxtLink>为准。</p>
      <button type="button" class="print" @click="print"><UIcon name="i-lucide-printer" aria-hidden="true" />{{ t('charter.print') }}</button>
    </header>

    <details ref="contents" class="short">
      <summary>{{ t('charter.contents') }}<UIcon name="i-lucide-chevron-down" aria-hidden="true" /></summary>
      <ol>
        <li v-for="article in articles" :key="article.id"><a :href="`#${article.id}`" @click="contents!.open = false">{{ article.label ? `${article.label}${locale === 'zh' ? '　' : '. '}${article.title}` : article.title }}</a></li>
      </ol>
    </details>

    <nav class="contents" :aria-label="t('charter.contents')">
      <ol>
        <li v-for="article in articles" :key="article.id">
          <a :href="`#${article.id}`" :aria-current="reading === article.id ? 'location' : undefined">{{ article.title }}</a>
        </li>
      </ol>
    </nav>

    <div class="text">
      <article v-for="article in articles" :id="article.id" :key="article.id">
        <h2><span v-if="article.label" class="label">{{ article.label }}</span>{{ article.title }}</h2>
        <CharterBlocks :blocks="article.blocks" />
        <section v-for="section in article.sections" :id="section.id" :key="section.id">
          <component :is="section.level === 2 ? 'h3' : 'h4'"><a :href="`#${section.id}`"><span class="number">{{ section.number }}</span> {{ section.title }}</a></component>
          <CharterBlocks :blocks="section.blocks" />
        </section>
      </article>
    </div>
  </div>
</template>

<style scoped>
.charter { display: grid; gap: 2.5rem 6vw; padding: calc(var(--header) + clamp(2rem, 6svh, 4.5rem)) var(--gutter) clamp(4rem, 9vw, 8rem); }
header { display: grid; gap: 0.9rem; justify-items: start; }
h1 { max-width: 10em; font-size: clamp(3.4rem, 9.4vw, 9rem); }
header p { color: var(--color-dim); }
header .note { max-width: 40rem; padding: 0.9rem 1.2rem; background: var(--color-pit); color: var(--color-lit); }
.note a { text-underline-offset: 0.25em; }
.print { display: inline-flex; align-items: center; gap: 0.6rem; min-height: 2.75rem; font-weight: 600; cursor: pointer; }
.print:hover { text-decoration: underline; text-underline-offset: 0.3em; }

a { color: inherit; text-decoration: none; }
.short { position: sticky; top: var(--bar); z-index: 2; transition: top var(--slide); margin-inline: calc(var(--gutter) * -1); padding-inline: var(--gutter); border-block: 1px solid var(--color-rail); background: var(--color-stage); }
.short summary { display: flex; align-items: center; justify-content: space-between; min-height: 3.4rem; font-weight: 600; cursor: pointer; list-style: none; }
.short summary::-webkit-details-marker { display: none; }
.short ol { max-height: 70svh; padding-bottom: 1rem; overflow-y: auto; }
.short a { display: block; padding-block: 0.6rem; }
.contents { display: none; }

.text { max-width: 44rem; }
article + article { margin-top: clamp(3.5rem, 7vw, 6rem); }
h2 { margin-bottom: 1.2rem; font-size: clamp(2.5rem, 5vw, 4.4rem); }
.label { display: block; margin-bottom: 0.5rem; color: var(--color-dim); font-family: var(--font-sans); font-size: 1rem; font-weight: 500; line-height: 1.4; letter-spacing: 0; }
section { margin-top: 2.4rem; }
h3 { margin-bottom: 0.6rem; }
h4 { margin-bottom: 0.4rem; font-weight: 600; font-size: 1.12rem; }
.number { color: var(--color-dim); font-variant-numeric: lining-nums; }
:is(h3, h4) a:hover { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.2em; }
article, section { scroll-margin-top: 4.6rem; }

@media (min-width: 62rem) {
  .charter { grid-template-columns: 4fr 8fr; }
  header { grid-column: 1 / -1; margin-bottom: 2rem; }
  .short { display: none; }
  .contents { display: block; position: sticky; top: calc(var(--bar) + 2rem); align-self: start; max-height: calc(100svh - var(--header) - 4rem); overflow-y: auto; transition: top var(--slide); }
  .contents a { display: block; padding-block: 0.42rem; color: var(--color-dim); }
  .contents a:is(:hover, [aria-current]) { color: var(--color-lit); }
  .contents a[aria-current] { font-weight: 600; }
  article, section { scroll-margin-top: 2.5rem; }
}

@media print {
  .contents, .short, .print { display: none; }
  .charter { display: block; padding: 0; }
  .text { max-width: none; }
  h1 { font-size: 30pt; }
  h2 { font-size: 20pt; }
  h2, h3, h4 { break-after: avoid; }
  header { margin-bottom: 9mm; }
  header p, .number, .label { color: #444; }
  header .note { padding: 0; background: none; color: #000; font-weight: 600; }
}
</style>
