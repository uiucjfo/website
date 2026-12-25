<script setup lang="ts">
import { departments, story, values, years } from '~/data/about'

const { t } = useI18n()
const text = useText()
usePage({ title: () => t('about.title'), description: () => t('about.description'), share: 'about', path: [{ name: t('pages.about') }] })
</script>

<template>
  <div>
    <PhotoStage id="everyone" :relief="0.4" :haze="0.25">
      <div class="opening"><h1>{{ t('about.heading') }}</h1></div>
    </PhotoStage>

    <div class="page-body">
      <section class="band story">
        <p v-for="(paragraph, i) in story" :key="i" class="lead">{{ text(paragraph) }}</p>
      </section>

      <section class="band years">
        <h2>{{ t('about.since') }}</h2>
        <ol>
          <li v-for="{ year, text: line } in years" :key="year">
            <span class="year">{{ year }}</span>
            <p>{{ text(line) }}</p>
          </li>
        </ol>
      </section>

      <section class="band values">
        <h2>{{ t('about.values') }}</h2>
        <dl>
          <div v-for="value in values" :key="value.title.en">
            <dt>{{ text(value.title) }}</dt>
            <dd>{{ text(value.text) }}</dd>
          </div>
        </dl>
      </section>

      <section class="team">
        <SitePicture id="empty-stage" class="lights-up" />
        <div class="band">
          <h2>{{ t('about.team') }}</h2>
          <div>
            <p class="lead">{{ t('about.teamText') }}</p>
            <ul><li v-for="name in departments" :key="name.en">{{ text(name) }}</li></ul>
            <p>{{ t('about.charter') }}</p>
            <ActionLink to="/charter">{{ t('about.toCharter') }}</ActionLink>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.opening { display: grid; align-content: end; height: 100%; }
.opening::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(to top, #000000f5, #000000c7 30%, #00000000 62%); }
.opening h1 { max-width: 11em; }

.story { display: grid; gap: 2rem 6vw; }
.years { padding-top: 0; }
.years ol { margin-top: 2.4rem; }
.years li { display: grid; gap: 0.2rem 2rem; padding-block: 1.3rem; border-top: 1px solid var(--color-rail); }
.year { font-family: var(--font-display); font-weight: 500; font-size: clamp(3.2rem, 7vw, 6.4rem); line-height: 0.9; font-variant-numeric: lining-nums; }
.years p { max-width: 40rem; font-size: 1.15rem; }

.values { display: grid; gap: 2.4rem 6vw; }
.values dl > div { padding-block: 1.3rem; border-top: 1px solid var(--color-rail); }
.values dt { font-family: var(--font-display); font-weight: 500; font-size: clamp(2rem, 3vw, 2.7rem); line-height: 1.15; }
.values dd { max-width: 36rem; margin-top: 0.3rem; }

.team > :deep(picture) { display: block; }
.team :deep(img) { width: 100%; height: min(78svh, 56vw); min-height: 22rem; object-fit: cover; }
.team .band { display: grid; gap: 2rem 6vw; padding-top: clamp(2.5rem, 5vw, 4.5rem); }
.team .band > div { display: grid; gap: 1.5rem; justify-items: start; max-width: 42rem; }
.team ul { display: flex; flex-wrap: wrap; gap: 0.1em 0.7em; font-family: var(--font-display); font-weight: 500; font-size: clamp(1.7rem, 2.6vw, 2.4rem); line-height: 1.2; }

@media (min-width: 62rem) {
  .story { grid-template-columns: 1fr 1fr; }
  .years li { grid-template-columns: 5fr 7fr; align-items: center; column-gap: 6vw; }
  .values, .team .band { grid-template-columns: 5fr 7fr; }
}
</style>
