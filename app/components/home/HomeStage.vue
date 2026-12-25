<script setup lang="ts">
import type { Stage } from '~/three/stage'
import { bands, type Division, divisions } from '~/data/divisions'
import { journey, type CueId } from '~/data/journey'
import { photo } from '~/data/media'
import { site } from '~/data/site'
import { type Cue, cueAt, poseAt } from '~/utils/journey'

const cues = Object.values(journey) as Cue[]
const indexOf = (id: string) => cues.findIndex(cue => cue.id === id)
/** How long each scene lasts, in heights of the window. */
const length = (id: string) => ({ 'house': 1.2, 'seats': 1.75, 'view-from-stage': 1.6 }[id] ?? (id.endsWith('-wide') ? 1.6 : 1.45))
const style = (id: string) => ({ minHeight: `${length(id) * 100}svh` })

const base = useRuntimeConfig().app.baseURL
const root = useTemplateRef('root')
const canvas = useTemplateRef('canvas')
const film = useTemplateRef('film')
const filmPlays = ref(false)
const mounted = ref(false)

/** Whether the camera moves at all. If not, every scene is a photograph that stays while its text passes. */
const live = ref(false)
/** Scenes that the canvas can show already. All others show their photograph. */
const ready = ref<boolean[]>(cues.map(() => false))

let stop = () => {}
let calledOff = () => {}
const still = useStill()
onMounted(() => {
  mounted.value = true
  calledOff = whenIdle(() => { if (!still.value) start() })
})
onBeforeUnmount(() => { calledOff(); stop() })
watch(still, (value) => { if (value) stop() })

async function start() {
  const { Stage } = await import('~/three/stage')
  const element = root.value, picture = canvas.value
  if (!element || !picture) return
  const narrow = matchMedia('(max-width: 900px)').matches
  let stage: Stage
  try {
    stage = new Stage(picture, narrow ? { pixels: 1_300_000, detail: 170, dust: 60 } : { pixels: 3_200_000, detail: 280, dust: 130 })
  }
  catch {
    return // No WebGL. The photographs stay.
  }

  const articles = [...element.querySelectorAll<HTMLElement>('.cue')]
  let starts: number[] = [], lengths: number[] = [], top = 0
  const measure = () => {
    top = element.getBoundingClientRect().top + scrollY
    starts = articles.map(article => article.offsetTop)
    lengths = articles.map(article => article.offsetHeight)
    stage.resize()
  }

  const pointer = { x: 0, y: 0 }, aim = { x: 0, y: 0 }
  const point = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    aim.x = event.clientX / innerWidth * 2 - 1
    aim.y = 1 - event.clientY / innerHeight * 2
  }

  let position = scrollY, before = 0, frame = 0
  const lights = cues.map(() => -1)
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw)
    const step = Math.min(0.1, (now - before) / 1000)
    before = now
    const target = scrollY - top
    // The camera is heavy and follows the page softly. After a jump it is simply there.
    position = Math.abs(target - position) > innerHeight * 1.5 ? target : position + (target - position) * (1 - Math.exp(-step * 8))
    pointer.x += (aim.x - pointer.x) * (1 - Math.exp(-step * 2.5))
    pointer.y += (aim.y - pointer.y) * (1 - Math.exp(-step * 2.5))
    const time = now / 1000
    const breath = { x: pointer.x + Math.sin(time * 0.31) * 0.35, y: pointer.y + Math.sin(time * 0.23 + 1) * 0.35 }
    const lit = cueAt(position, starts, lengths, innerHeight)
    for (const [i, article] of articles.entries()) {
      const light = Math.round((lit.find(cue => cue.index === i)?.light ?? 0) * 200) / 200
      if (light !== lights[i]) article.style.setProperty('--light', String(lights[i] = light))
    }
    element.style.setProperty('--film', String(lights[0]))
    stage.render(lit.map(({ index, progress, light }) => ({ scene: index, light, pose: poseAt(cues[index]!, progress, breath) })), time)
  }

  measure()
  position = scrollY - top
  live.value = true

  // Only draws while somebody can see it.
  const visible = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    if (entry!.isIntersecting) { before = performance.now(); frame = requestAnimationFrame(draw) }
  })
  visible.observe(element)
  const resized = new ResizeObserver(measure)
  resized.observe(element)
  resized.observe(document.body)
  addEventListener('pointermove', point, { passive: true })
  const lost = (event: Event) => { event.preventDefault(); stop() }
  picture.addEventListener('webglcontextlost', lost)

  let stopped = false
  stop = () => {
    stop = () => {}
    stopped = true
    cancelAnimationFrame(frame)
    visible.disconnect()
    resized.disconnect()
    removeEventListener('pointermove', point)
    picture.removeEventListener('webglcontextlost', lost)
    stage.dispose()
    live.value = false
    ready.value = cues.map(() => false)
    element.style.removeProperty('--film')
    for (const article of articles) article.style.removeProperty('--light')
  }

  // The scenes come in the order in which the visitor will need them.
  const load = (src: string) => { const image = new Image(); image.src = src; return image.decode().then(() => image) }
  const waiting = new Set(cues.keys())
  waiting.delete(0)
  while (waiting.size && !stopped) {
    const here = cueAt(scrollY - top, starts, lengths, innerHeight)[0]!.index
    const next = [...waiting].sort((a, b) => Math.abs(a - here - 0.4) - Math.abs(b - here - 0.4))[0]!
    waiting.delete(next)
    const cue = cues[next]!
    const image = articles[next]!.querySelector('img')!
    image.loading = 'eager'
    try {
      // The picture on the page says how large it is there. The same file on its own says how large it really is.
      const [picture, maps, fill] = await Promise.all([
        image.decode().then(() => load(image.currentSrc)), load(`${base}media/relief/${cue.photo}.webp`), load(`${base}media/fill/${cue.photo}.webp`),
      ])
      if (stopped) return
      const { width, height, focus, color } = photo(cue.photo!)
      stage.add(next, { photo: picture, maps, fill, aspect: width / height, focus: focus as [number, number], relief: cue.relief, haze: cue.haze }, color)
      ready.value[next] = true
    }
    catch { /* The photograph stays as it is. */ }
    await new Promise(resolve => setTimeout(resolve, 60))
  }
}

const isChinese = (text: string) => /[\u4e00-\u9fff]/.test(text)
/** What is played in a division, or who. */
function namesOf(division: Division) {
  if (division.slug === 'live-bands') return bands.map(band => band.name)
  return division.voices ?? division.plays.map((name, i) => { const plain = name.replace(/ [^\x00-\x7F]+$/, ''); return i ? plain.toLowerCase() : plain })
}

/** The four divisions, each with a wide view and a close one. The text changes sides. */
const acts = divisions.map((division, i) => ({ division, wide: division.wide as CueId, close: division.close as CueId, side: i % 2 ? 'right' : 'left' }))
</script>

<template>
  <section ref="root" class="journey" :class="{ live }" aria-label="From the seats to the stage">
    <div class="stage">
      <HomeFilm ref="film" v-model:plays="filmPlays" class="film" />
      <canvas ref="canvas" aria-hidden="true" />
    </div>

    <article class="cue" :style="style('house')">
      <div class="frame opening">
        <div>
          <h1>Jasmine Field Orchestra</h1>
          <p class="tagline">{{ site.tagline }}</p>
        </div>
        <div class="foot">
          <p class="lead">Symphony, modern Chinese orchestra, choir and live bands: the student-led music community of the {{ site.university }}.</p>
          <div class="actions">
            <ActionLink to="/membership" main>Join JFO</ActionLink>
            <ActionLink to="#shows">See the shows</ActionLink>
            <button v-if="mounted" type="button" class="pause" @click="film?.toggle()">
              <UIcon :name="filmPlays ? 'i-lucide-pause' : 'i-lucide-play'" aria-hidden="true" />{{ filmPlays ? 'Pause film' : 'Play film' }}
            </button>
          </div>
        </div>
      </div>
    </article>

    <article class="cue" :class="{ ready: ready[indexOf('seats')] }" :style="style('seats')">
      <SitePicture id="seats" class="scene" sizes="(max-aspect-ratio: 3/4) 60vh, max(100vw, 150vh)" />
      <div class="frame high">
        <div class="words">
          <h2>You know this view.</h2>
          <p>Founded in {{ site.founded }} at the {{ site.university }}, the Jasmine Field Orchestra (JFO) is a vibrant, student-led music community. We are built on a foundation of inclusivity and a shared passion for music, connecting diverse cultures and people.</p>
        </div>
      </div>
    </article>

    <template v-for="{ division, wide, close, side } in acts" :key="division.slug">
      <article class="cue" :class="{ ready: ready[indexOf(wide)] }" :style="style(wide)">
        <SitePicture :id="wide" class="scene" sizes="(max-aspect-ratio: 3/4) 60vh, max(100vw, 150vh)" />
        <div class="frame name" :class="side">
          <h2>{{ division.name }}</h2>
          <p class="song" lang="zh">{{ division.chinese }}</p>
          <p class="summary">{{ division.summary }}</p>
        </div>
      </article>

      <article class="cue" :class="{ ready: ready[indexOf(close)] }" :style="style(close)">
        <SitePicture :id="close" class="scene" sizes="(max-aspect-ratio: 3/4) 60vh, max(100vw, 150vh)" />
        <div class="frame low" :class="side">
          <div class="words">
            <p class="plays">
              <template v-for="(name, i) in namesOf(division)" :key="name"><span class="whole" :lang="isChinese(name) ? 'zh' : undefined">{{ name }}{{ i < namesOf(division).length - 1 ? ',' : '' }}</span>{{ ' ' }}</template>
            </p>
            <ActionLink :to="`/divisions/${division.slug}`">{{ division.slug === 'live-bands' ? 'Meet the bands' : `Meet the ${division.name}` }}</ActionLink>
          </div>
        </div>
      </article>
    </template>

    <article class="cue" :class="{ ready: ready[indexOf('view-from-stage')] }" :style="style('view-from-stage')">
      <SitePicture id="view-from-stage" class="scene" sizes="(max-aspect-ratio: 3/4) 60vh, max(100vw, 150vh)" />
      <div class="frame low">
        <div class="words">
          <h2>Now see it from up here.</h2>
          <p>JFO welcomes all students with a passion for music, regardless of experience. If you are ready to share your musical journey, we invite you to join our family.</p>
          <ActionLink to="/membership" main>Join JFO</ActionLink>
        </div>
      </div>
    </article>
  </section>
</template>

<style scoped>
.journey { position: relative; background: #000; }

/* Without the camera, the film simply opens the page and scrolls away. */
.stage { position: absolute; inset: 0 0 auto; z-index: 1; height: 100svh; overflow: clip; pointer-events: none; }
.stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.live .stage { position: sticky; top: 0; margin-bottom: -100svh; }
.film { opacity: var(--film, 1); }

.cue { position: relative; }
.scene { position: sticky; top: 0; display: block; height: 100svh; margin-bottom: -100svh; }
.scene :deep(img) { width: 100%; height: 100%; object-fit: cover; }
.live .ready .scene { visibility: hidden; }

/* The text stands still while the scene plays, and goes dark with it. */
.frame {
  position: sticky;
  top: 0;
  z-index: 2;
  display: grid;
  height: 100svh;
  padding: calc(var(--header) + 1.5svh) var(--gutter) max(2.25rem, 4.5svh);
  opacity: var(--light, 1);
}
.frame::before { content: ''; position: absolute; inset: 0; z-index: -1; }

.opening { align-content: space-between; }
.opening::before { background: linear-gradient(to top, #000000b8, #00000000 46%); }
h1 { max-width: 6em; font-size: min(22.8vw, 14svh); line-height: 0.96; }
.tagline { margin-top: 0.9rem; font-size: clamp(1.1rem, 1.6vw, 1.45rem); font-weight: 500; }
.foot { display: grid; gap: 1.4rem; }
.lead { max-width: 33rem; font-size: clamp(1.06rem, 1.35vw, 1.25rem); line-height: 1.45; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem; }
.pause { display: inline-flex; align-items: center; gap: 0.5rem; min-height: 3.25rem; padding-inline: 0.7rem; font-weight: 500; cursor: pointer; }
.pause:hover { text-decoration: underline; text-underline-offset: 0.3em; }

.low { align-content: end; }
.low::before { background: linear-gradient(to top, #000000eb, #000000b3 30%, #00000000 66%); }
.high::before { background: linear-gradient(#000000d9, #000000a6 42%, #00000000 72%); }
.whole { white-space: nowrap; }
.words { max-width: 39rem; }
.words h2 { font-size: clamp(3.4rem, 8vw, 7rem); line-height: 0.94; }
.words p:not(.plays) { margin-top: 1.1rem; font-size: clamp(1.06rem, 1.3vw, 1.22rem); }
.words .action { margin-top: 1.7rem; }
.plays { font-family: var(--font-display); font-weight: 500; font-size: clamp(2.1rem, 4.1vw, 3.7rem); line-height: 1.06; text-wrap: balance; }

.name { grid-template: auto 1fr auto / 1fr auto; column-gap: 1rem; }
.name::before { background: linear-gradient(#000000bf, #00000000 52%), linear-gradient(to top, #000000d9, #00000000 40%); }
.name h2 { max-width: 6.2em; font-size: clamp(4rem, min(19vw, 13svh), 6.4rem); line-height: 0.9; }
.song { grid-row: 1 / 3; grid-column: 2; writing-mode: vertical-rl; font-family: var(--font-song); font-size: clamp(2.3rem, 5.6vw, 5.4rem); line-height: 1; letter-spacing: 0.08em; }
.summary { grid-row: 3; grid-column: 1 / -1; max-width: 31rem; font-size: clamp(1.06rem, 1.3vw, 1.25rem); line-height: 1.45; }

@media (min-width: 48rem) {
  h1 { font-size: min(15.2vw, 25svh); line-height: 0.93; letter-spacing: -0.018em; }
  .foot { grid-template-columns: 1fr auto; align-items: end; }
  .name h2 { font-size: min(11.5vw, 21svh); line-height: 0.88; letter-spacing: -0.018em; }
  .right.name { grid-template-columns: auto 1fr; }
  .right.name h2 { grid-column: 2; justify-self: end; text-align: right; }
  .right.name .song { grid-column: 1; }
  .right.name .summary { justify-self: end; text-align: right; }
  .right.low .words { justify-self: end; text-align: right; }
  /* There is room beside the text. The other side stays as bright as it was. */
  .low::before { background: radial-gradient(115% 125% at 0% 100%, #000000e6, #000000bd 34%, #00000000 68%); }
  .right.low::before { background: radial-gradient(115% 125% at 100% 100%, #000000e6, #000000bd 34%, #00000000 68%); }
  .high::before { background: radial-gradient(110% 130% at 0% 12%, #000000d9, #000000a6 36%, #00000000 66%); }
}
</style>
