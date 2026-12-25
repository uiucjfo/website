<script setup lang="ts">
import { bands, type Division, divisions } from '~/data/divisions'
import { journey, type CueId } from '~/data/journey'
import { site } from '~/data/site'
import { type Cue, cueAt } from '~/utils/journey'

const cues = Object.values(journey) as Cue[]
const indexOf = (id: string) => cues.findIndex(cue => cue.id === id)
/** How long each scene lasts, in heights of the window. */
const length = (id: string) => ({ 'house': 1.2, 'seats': 1.75, 'view-from-stage': 1.6 }[id] ?? (id.endsWith('-wide') ? 1.6 : 1.45))
const style = (id: string) => ({ minHeight: `${length(id) * 100}svh` })

const base = useRuntimeConfig().app.baseURL
const root = useTemplateRef('root')
const canvas = useTemplateRef('canvas')
/** Whether the visitor wants the film, and whether any of it can be seen. */
const filmWanted = ref(false)
const filmShown = ref(true)
const mounted = ref(false)

/** Whether the camera moves at all. If not, every scene is a photograph that stays while its text passes. */
const live = ref(false)
/** Scenes that the canvas can show already. All others show their photograph. */
const ready = ref<boolean[]>(cues.map(() => false))

let stop: (() => void) | undefined
let calledOff = () => {}
let opening: IntersectionObserver | undefined
const still = useStill()
onMounted(() => {
  mounted.value = true
  opening = new IntersectionObserver(([entry]) => { filmShown.value = entry!.isIntersecting })
  opening.observe(root.value!.querySelector('.cue')!)
  calledOff = whenIdle(() => { if (!still.value) start() })
})
onBeforeUnmount(() => { calledOff(); opening?.disconnect(); stop?.() })
watch(still, value => value && end())

function end() {
  stop?.()
  stop = undefined
  live.value = false
  ready.value = cues.map(() => false)
  root.value?.style.removeProperty('--film')
  for (const article of root.value?.querySelectorAll<HTMLElement>('.cue') ?? []) article.style.removeProperty('--light')
}

async function start() {
  if (!hasWebGL()) return
  const { play } = await import('~/three/player')
  const element = root.value
  if (!element || !canvas.value) return
  const articles = [...element.querySelectorAll<HTMLElement>('.cue')]
  const lights = cues.map(() => -1)
  let starts: number[] = [], lengths: number[] = []
  stop = play({
    element,
    canvas: canvas.value,
    base,
    scenes: cues.map((cue, i) => ({ cue, image: articles[i]!.querySelector('img') })),
    measure() {
      starts = articles.map(article => article.offsetTop)
      lengths = articles.map(article => article.offsetHeight)
    },
    light: scroll => cueAt(scroll, starts, lengths, innerHeight),
    onLight(lit) {
      for (const [i, article] of articles.entries()) {
        const light = Math.round((lit.find(cue => cue.index === i)?.light ?? 0) * 200) / 200
        if (light === lights[i]) continue
        article.style.setProperty('--light', String(lights[i] = light))
        if (!i) element.style.setProperty('--film', String(light))
      }
    },
    onReady: (scene) => { ready.value[scene] = true },
    onLost: end,
  })
  live.value = !!stop
}

const { locale } = useI18n()
const text = useText()
const chinese = computed(() => locale.value === 'zh')
const isChinese = (name: string) => /[\u4e00-\u9fff]/.test(name)

/** What is played in a division, or which bands there are. English names of instruments lose their Chinese part and capitals. */
function namesOf(division: Division) {
  if (division.slug === 'live-bands') return bands.map(band => (chinese.value && band.chinese) || band.name)
  if (chinese.value) return division.plays.map(text)
  return division.plays.map(({ en }, i) => { const name = en.replace(/ [^\x00-\x7F]+$/, ''); return i ? name.toLowerCase() : name })
}

/** The four divisions, each with a wide view and a close one. The text changes sides. */
const acts = divisions.map((division, i) => ({ division, wide: division.wide as CueId, close: division.close as CueId, side: i % 2 ? 'right' as const : 'left' as const }))
</script>

<template>
  <section ref="root" class="journey" :class="{ live, chinese }" :aria-label="$t('home.journey')">
    <div class="stage">
      <HomeFilm v-model="filmWanted" :shown="filmShown" class="film" />
      <canvas ref="canvas" aria-hidden="true" />
    </div>

    <article class="cue" :style="style('house')">
      <div class="frame opening">
        <div>
          <h1 lang="en">{{ site.name }}</h1>
          <p class="tagline">{{ text(site.tagline) }}</p>
        </div>
        <div class="foot">
          <p class="lead">{{ $t('home.lead') }}</p>
          <div class="actions">
            <ActionLink to="/membership" main>{{ $t('pages.join') }}</ActionLink>
            <ActionLink to="#shows">{{ $t('home.toShows') }}</ActionLink>
            <!-- Takes its place from the start, so that nothing moves when it can be used. -->
            <button type="button" class="pause" :class="{ waiting: !mounted }" @click="filmWanted = !filmWanted">
              <UIcon :name="filmWanted ? 'i-lucide-pause' : 'i-lucide-play'" aria-hidden="true" />{{ filmWanted ? $t('home.pause') : $t('home.play') }}
            </button>
          </div>
        </div>
      </div>
    </article>

    <article class="cue" :class="{ ready: ready[indexOf('seats')] }" :style="style('seats')">
      <SitePicture id="seats" class="scene full-photo" sizes="(max-aspect-ratio: 3/4) 60vh, max(100vw, 150vh)" />
      <div class="frame high">
        <div class="words">
          <h2>{{ $t('home.seats.title') }}</h2>
          <p>{{ $t('home.seats.text') }}</p>
        </div>
      </div>
    </article>

    <template v-for="{ division, wide, close, side } in acts" :key="division.slug">
      <article class="cue" :class="{ ready: ready[indexOf(wide)] }" :style="style(wide)">
        <SitePicture :id="wide" class="scene full-photo" sizes="(max-aspect-ratio: 3/4) 60vh, max(100vw, 150vh)" />
        <div class="frame name" :class="side">
          <DivisionTitle :name="division.name" :side="side" />
          <p class="summary">{{ text(division.summary) }}</p>
        </div>
      </article>

      <article class="cue" :class="{ ready: ready[indexOf(close)] }" :style="style(close)">
        <SitePicture :id="close" class="scene full-photo" sizes="(max-aspect-ratio: 3/4) 60vh, max(100vw, 150vh)" />
        <div class="frame low" :class="side">
          <div class="words">
            <p class="plays">
              <template v-for="(name, i) in namesOf(division)" :key="name"><span class="whole" :lang="isChinese(name) === chinese ? undefined : chinese ? 'en' : 'zh-Hans'">{{ name }}{{ i === namesOf(division).length - 1 ? '' : chinese ? '、' : ',' }}</span>{{ chinese ? '' : ' ' }}<wbr></template>
            </p>
            <ActionLink :to="`/divisions/${division.slug}`">{{ division.slug === 'live-bands' ? $t('home.meetBands') : $t('home.meet', { division: text(division.called ?? division.name) }) }}</ActionLink>
          </div>
        </div>
      </article>
    </template>

    <article class="cue" :class="{ ready: ready[indexOf('view-from-stage')] }" :style="style('view-from-stage')">
      <SitePicture id="view-from-stage" class="scene full-photo" sizes="(max-aspect-ratio: 3/4) 60vh, max(100vw, 150vh)" />
      <div class="frame low">
        <div class="words">
          <h2>{{ $t('home.stage.title') }}</h2>
          <p>{{ $t('home.stage.text') }}</p>
          <ActionLink to="/membership" main>{{ $t('pages.join') }}</ActionLink>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
.journey { position: relative; overflow: clip; background: #000; }

/*
 * Without the camera, the film simply opens the page and scrolls away. Pictures are as high as the window without the
 * address bar of a phone (lvh), so that nothing stays empty when it slides away. Texts fit into the window with it (svh).
 */
.stage { position: absolute; inset: 0 0 auto; z-index: 1; height: 100lvh; overflow: clip; pointer-events: none; }
.stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.live .stage { position: sticky; top: 0; margin-bottom: -100lvh; }
.film { opacity: var(--film, 1); }

.cue { position: relative; }
/* Without motion the film scrolls away at once, so its scene is as high as the film. */
@media (prefers-reduced-motion: reduce), (scripting: none) {
  .cue:first-of-type { min-height: 100svh !important; }
  .stage { height: 100svh; }
}
.scene { position: sticky; top: 0; display: block; height: 100lvh; margin-bottom: -100lvh; overflow: clip; }
.live .ready .scene { visibility: hidden; }

/* The text stands still while the scene plays, and goes dark with it. */
.frame {
  position: sticky;
  top: 0;
  z-index: 2;
  display: grid;
  min-height: 100svh;
  padding: calc(var(--header) + 1.5svh) var(--gutter) max(2.25rem, 4.5svh);
  opacity: var(--light, 1);
}
/* Somebody who reaches a link with the keyboard has to see it, whatever the light does. */
.frame:focus-within { opacity: 1; }
/*
 * The shade behind the text. It goes on above and below the window, so that no edge shows when the text comes or goes.
 * Without the camera it must not reach the photographs before and after, so each scene cuts it off. It always has the
 * same size, because browsers count anything that grows as a jump of the page.
 */
.frame { --more: 70svh; }
.journey:not(.live) .cue { overflow: clip; }
.frame::before { content: ''; position: absolute; inset: calc(var(--more) * -1) 0; z-index: -1; pointer-events: none; }

.opening { row-gap: 1.4rem; align-content: space-between; }
.opening::before { background: linear-gradient(to top, #000000b8 var(--more), #00000000 calc(var(--more) + 46svh)); }
h1 { max-width: 6em; font-size: min(22.8vw, 14svh); line-height: 0.96; }
.tagline { margin-top: 0.9rem; font-size: clamp(1.1rem, 1.6vw, 1.45rem); font-weight: 500; }
.foot { display: grid; gap: 1.4rem; }
.lead { max-width: 33rem; font-size: clamp(1.06rem, 1.35vw, 1.25rem); line-height: 1.45; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem; }
.pause { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 3.25rem; padding-inline: 0.7rem; font-weight: 500; cursor: pointer; }
.waiting { visibility: hidden; }
.pause:hover { text-decoration: underline; text-underline-offset: 0.3em; }

.low { align-content: end; }
.low::before { background: linear-gradient(to top, #000000eb var(--more), #000000b3 calc(var(--more) + 40svh), #00000000 calc(var(--more) + 78svh)); }
.high::before { background: linear-gradient(#000000e0 var(--more), #000000d1 calc(var(--more) + 64svh), #00000000 calc(var(--more) + 100svh)); }
.whole { white-space: nowrap; }
.words { max-width: 39rem; }
.words h2 { font-size: clamp(3.4rem, 8vw, 7rem); line-height: 0.94; }
.words p:not(.plays) { max-width: 34rem; margin-top: 1.1rem; font-size: clamp(1.06rem, 1.3vw, 1.22rem); }
.words .action { margin-top: 1.7rem; }
.plays { font-family: var(--font-display); font-weight: 500; font-size: clamp(2.1rem, 4.1vw, 3.7rem); line-height: 1.06; text-wrap: balance; }

.name { row-gap: 1.2rem; align-content: space-between; }
.name::before { background: linear-gradient(#000000bf var(--more), #00000000 calc(var(--more) + 52svh)), linear-gradient(to top, #000000d9 var(--more), #00000000 calc(var(--more) + 40svh)); }
.summary { max-width: 31rem; font-size: clamp(1.06rem, 1.3vw, 1.25rem); line-height: 1.45; text-wrap: balance; }

/* The name of JFO is English on both pages. On the Chinese one the line below it speaks louder. */
.chinese .tagline { margin-top: 1.4rem; font-family: var(--font-display); font-size: clamp(1.75rem, 3.3vw, 3.2rem); line-height: 1.2; letter-spacing: 0.06em; }
.chinese .words h2 { font-size: clamp(3rem, 6vw, 5.6rem); line-height: 1.12; }

@media (max-width: 47.99rem) {
  /* The upright names reach further down than the English ones. */
  .chinese .name::before { background: linear-gradient(#000000bf var(--more), #00000000 calc(var(--more) + 52svh)), linear-gradient(90deg, #0000009e, #00000000 46%), linear-gradient(to top, #000000d9 var(--more), #00000000 calc(var(--more) + 40svh)); }
}
@media (min-width: 48rem) {
  h1 { font-size: min(15.2vw, 25svh); line-height: 0.93; letter-spacing: -0.018em; }
  .foot { grid-template-columns: 1fr auto; align-items: end; }
  .right.name .summary { justify-self: end; text-align: right; }
  .right.low .words { justify-self: end; text-align: right; }
  /* There is room beside the text. The other side stays as bright as it was. */
  .low::before { background: radial-gradient(115% 125svh at 0% calc(var(--more) + 100svh), #000000e6, #000000bd 34%, #00000000 68%); }
  .right.low::before { background: radial-gradient(115% 125svh at 100% calc(var(--more) + 100svh), #000000e6, #000000bd 34%, #00000000 68%); }
  .high::before { background: radial-gradient(112% 134svh at 0% calc(var(--more) + 14svh), #000000e6, #000000c9 38%, #00000000 68%); }
}
/* In a low window, such as a phone on its side, the text covers most of the picture. */
@media (max-height: 34rem) {
  .frame:not(.opening)::before { background: #000000a3; }
  .opening::before { background: linear-gradient(#0000005c, #0000008f); }
}
</style>
