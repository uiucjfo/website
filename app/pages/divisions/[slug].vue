<script setup lang="ts">
import { bands, division as find, divisions } from '~/data/divisions'
import { joinLink } from '~/data/site'

const route = useRoute()
const { t, locale } = useI18n()
const text = useText()
const localePath = useLocalePath()

const division = find(String(route.params.slug))!
if (!division) throw createError({ status: 404, statusText: 'There is no such division', fatal: true })
const next = divisions[(divisions.indexOf(division) + 1) % divisions.length]!

usePage({
  title: () => text(division.title),
  description: () => text(division.description),
  share: division.slug,
  path: [{ name: t('pages.divisions'), item: '/divisions' }, { name: text(division.name) }],
})

const isChinese = (name: string) => /[\u4e00-\u9fff]/.test(name)
/** On the English page the title in its own language accompanies the English one, on the Chinese page the other way round. */
const pieces = computed(() => division.pieces.map(({ title, original, lang = 'zh-Hans', year }) => (locale.value === 'zh' && original
  ? { main: original, mainLang: lang, other: title, otherLang: 'en', year }
  : { main: title, mainLang: 'en', other: original, otherLang: lang, year })))
</script>

<template>
  <div>
    <PhotoStage :id="division.opening">
      <div class="opening">
        <DivisionTitle :name="division.name" tag="h1" />
        <p class="lead">{{ text(division.summary) }}</p>
      </div>
    </PhotoStage>

    <div class="page-body">
      <section class="band about">
        <div class="plays">
          <h2>{{ division.slug === 'choir' ? t('divisions.sings') : t('divisions.plays') }}</h2>
          <ul>
            <li v-for="item in division.plays" :key="item.en">{{ text(item) }}</li>
          </ul>
        </div>
        <div class="story">
          <p v-for="(paragraph, i) in division.about" :key="i" :class="{ lead: !i }">{{ text(paragraph) }}</p>
        </div>
      </section>

      <section v-if="division.slug === 'live-bands'" class="band bands">
        <h2>{{ t('divisions.bands') }}</h2>
        <ul>
          <li v-for="band in bands" :key="band.name">
            <span :lang="isChinese(band.name) ? 'zh-Hans' : 'en'">{{ band.name }}</span>
            <span v-if="band.chinese" class="also" lang="zh-Hans">{{ band.chinese }}</span>
          </li>
        </ul>
      </section>

      <section class="band programs">
        <div class="pieces">
          <h2>{{ t('divisions.pieces') }}</h2>
          <ul>
            <li v-for="piece in pieces" :key="piece.main">
              <span class="title" :lang="piece.mainLang">{{ piece.main }}</span>
              <span v-if="piece.other" class="other" :lang="piece.otherLang">{{ piece.other }}</span>
              <span class="year">{{ piece.year }}</span>
            </li>
          </ul>
        </div>
        <div class="photos">
          <SitePicture v-for="id in division.gallery" :id="id" :key="id" class="lights-up" sizes="(min-width: 62rem) 54vw, 92vw" />
        </div>
      </section>

      <section class="band join">
        <h2>{{ text(division.question) }}</h2>
        <div>
          <p class="lead">{{ text(division.join) }}</p>
          <ActionLink main :to="joinLink(locale, division.name)">{{ t('divisions.write') }}</ActionLink>
        </div>
      </section>

      <NuxtLink :to="localePath(`/divisions/${next.slug}`)" class="next">
        <SitePicture :id="next.close" decorative />
        <span class="label">{{ t('divisions.next') }}</span>
        <span class="name">{{ text(next.name) }}</span>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.opening { display: grid; align-content: space-between; height: 100%; }
.opening::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(#000000c4, #00000000 55%), radial-gradient(90% 80% at 0% 100%, #000000eb, #000000ab 42%, #00000000 75%);
}
.opening .lead { max-width: 36rem; }

.about { display: grid; gap: 3rem 6vw; }
.plays h2, .pieces h2 { font-size: clamp(2.3rem, 3.6vw, 3.4rem); }
.plays ul { margin-top: 1.4rem; columns: 2; column-gap: 2rem; }
.plays li { padding-block: 0.32rem; break-inside: avoid; font-size: 1.12rem; }
.story { display: grid; gap: 1.4rem; align-content: start; max-width: 42rem; }

.bands { padding-top: 0; }
.bands ul { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.15em 0.6em; margin-top: 2.2rem; font-family: var(--font-display); font-weight: 500; font-size: clamp(2.7rem, 7.6vw, 7.4rem); line-height: 1.04; }
.bands li { white-space: nowrap; }
.also { margin-left: 0.15em; color: var(--color-dim); font-size: 0.46em; }

.programs { display: grid; gap: 4rem 6vw; padding-top: 0; }
.pieces ul { margin-top: 1.6rem; border-top: 1px solid var(--color-rail); }
.pieces li { display: grid; grid-template-columns: 1fr auto; gap: 0.1rem 1rem; align-items: baseline; padding-block: 0.95rem; border-bottom: 1px solid var(--color-rail); }
.title { font-family: var(--font-display); font-weight: 500; font-size: clamp(1.6rem, 2.1vw, 2rem); line-height: 1.15; }
.other { grid-row: 2; color: var(--color-dim); }
.year { color: var(--color-dim); font-variant-numeric: tabular-nums; }
.photos { display: grid; gap: clamp(1rem, 2.4vw, 2.2rem); }
.photos :deep(img) { width: 100%; height: auto; }

.join { display: grid; gap: 2rem 6vw; border-top: 1px solid var(--color-rail); }
.join > div { display: grid; gap: 2rem; justify-items: start; align-content: start; max-width: 38rem; }

.next { position: relative; display: grid; align-content: end; min-height: 72svh; padding: 3rem var(--gutter); overflow: clip; color: var(--color-lit); text-decoration: none; }
.next :deep(img) { position: absolute; inset: 0; z-index: -1; width: 100%; height: 100%; object-fit: cover; transition: transform 1.2s cubic-bezier(0.2, 0.7, 0.2, 1); }
.next:hover :deep(img) { transform: scale(1.035); }
.next::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(to top, #000000e6, #00000033 70%); }
.label { font-weight: 500; }
.name { font-family: var(--font-display); font-weight: 500; font-size: clamp(3.4rem, 9vw, 8.6rem); line-height: var(--tight); letter-spacing: -0.012em; }

@media (min-width: 62rem) {
  .about, .join { grid-template-columns: 5fr 7fr; }
  .programs { grid-template-columns: 4fr 7fr; }
  .pieces { position: sticky; top: 3rem; align-self: start; }
  /* The photographs keep their shape and change their place, like prints on a table. */
  .photos :deep(picture:nth-child(3n + 2)) { width: 76%; justify-self: end; }
  .photos :deep(picture:nth-child(3n)) { width: 88%; }
}
@media (prefers-reduced-motion: reduce) { .next :deep(img) { transition: none; } }
</style>
