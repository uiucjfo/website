<script setup lang="ts">
import { dues, questions, steps } from '~/data/membership'
import { joinLink } from '~/data/site'

const { t, locale } = useI18n()
const text = useText()
usePage({ title: () => t('membership.title'), description: () => t('membership.description'), share: 'membership', path: [{ name: t('pages.membership') }] })

useSchemaOrg([
  defineWebPage({ '@type': 'FAQPage' }),
  ...questions.map(item => defineQuestion({ name: text(item.question), acceptedAnswer: text(item.answer) })),
])
</script>

<template>
  <div>
    <PhotoStage id="drum-kit" :relief="0.55" :haze="0.55" :to="{ x: -0.05, y: 0.03, z: 0.24 }">
      <div class="opening">
        <h1>{{ t('membership.heading') }}</h1>
        <div>
          <p class="lead">{{ t('membership.lead') }}</p>
          <ActionLink :to="joinLink(locale)" main>{{ t('membership.write') }}</ActionLink>
        </div>
      </div>
    </PhotoStage>

    <div class="page-body">
      <section class="band how">
        <h2>{{ t('membership.how') }}</h2>
        <ol>
          <li v-for="(step, i) in steps" :key="i">
            <h3>{{ text(step.title) }}</h3>
            <p>{{ text(step.text) }}</p>
          </li>
        </ol>
      </section>

      <section class="band dues">
        <h2>{{ t('membership.dues') }}</h2>
        <dl>
          <div v-for="item in dues" :key="item.title.en">
            <dt>{{ text(item.title) }}</dt>
            <dd>{{ text(item.text) }}</dd>
          </div>
        </dl>
      </section>

      <section class="band team">
        <h2>{{ t('membership.team') }}</h2>
        <div>
          <p class="lead">{{ t('membership.teamText') }}</p>
          <ActionLink :to="joinLink(locale)">{{ t('membership.write') }}</ActionLink>
        </div>
      </section>

      <section class="band questions">
        <h2>{{ t('membership.questions') }}</h2>
        <div>
          <details v-for="(item, i) in questions" :key="i">
            <summary><h3>{{ text(item.question) }}</h3><UIcon name="i-lucide-plus" aria-hidden="true" /></summary>
            <p><LinkedText :text="text(item.answer)" /></p>
          </details>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.opening { display: grid; align-content: end; gap: 1.6rem 5vw; height: 100%; }
.opening::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(to top, #000000f5, #000000c9 38%, #00000000 78%); }
.opening h1 { font-size: clamp(4.4rem, 12.5vw, 12rem); line-height: 0.88; }
.opening h1:lang(zh) { font-size: clamp(3.1rem, 9vw, 8.4rem); line-height: 1.12; }
.opening > div { display: grid; gap: 1.4rem; justify-items: start; }
.opening .lead { max-width: 30rem; }

.how, .dues, .team, .questions { display: grid; gap: 2.4rem 6vw; }
.dues { background: var(--color-pit); }
.how ol { counter-reset: step; }
.how li { display: grid; grid-template-columns: clamp(3.4rem, 7vw, 6.5rem) 1fr; counter-increment: step; padding-block: 1.4rem; border-top: 1px solid var(--color-rail); }
.how li::before { content: counter(step); grid-row: 1 / 3; font-family: var(--font-display); font-weight: 500; font-size: clamp(3.4rem, 6vw, 5.4rem); line-height: 0.9; }
.how h3, .dues dt { font-family: var(--font-display); font-weight: 500; font-size: clamp(1.9rem, 2.8vw, 2.5rem); line-height: 1.15; }
.how p { max-width: 36rem; margin-top: 0.35rem; }
/* The step that nobody should miss */
.how li:last-child p { font-weight: 600; }

.dues dl { display: grid; gap: 2rem 4vw; }
.dues dd { max-width: 26rem; margin-top: 0.3rem; }

.team > div { display: grid; gap: 1.8rem; justify-items: start; max-width: 38rem; }

.questions { border-top: 1px solid var(--color-rail); }
details { border-top: 1px solid var(--color-rail); }
summary { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; padding-block: 1.15rem; cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary h3 { font-size: clamp(1.55rem, 2.1vw, 1.95rem); line-height: 1.2; }
summary :deep(.iconify), summary svg { flex: none; width: 1.5rem; height: 1.5rem; transition: transform 0.25s; }
details[open] summary :deep(.iconify), details[open] summary svg { transform: rotate(45deg); }
details p { max-width: 40rem; padding-bottom: 1.6rem; }
details a { text-underline-offset: 0.25em; }

@media (min-width: 62rem) {
  .opening { grid-template-columns: 1.7fr 1fr; align-items: end; }
  .how, .dues, .team, .questions { grid-template-columns: 5fr 7fr; }
  .dues dl { grid-template-columns: 1fr 1fr; }
  .questions h2, .how h2 { position: sticky; top: calc(var(--bar) + 2rem); align-self: start; transition: top var(--slide); }
}
@media (prefers-reduced-motion: reduce) { summary svg, summary :deep(.iconify) { transition: none; } }
</style>
