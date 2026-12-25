<script setup lang="ts">
import { site } from '~/data/site'
import { shows } from '~/data/shows'
import { textAt } from '~/utils/peel'
import { formatDate, latestFirst } from '~/utils/shows'

/** Height of one step, in heights of the window. */
const STEP = 0.8
const latest = latestFirst(shows).filter(show => show.poster && show.kind === 'main').slice(0, 6)

const { t, locale } = useI18n()
const text = useText()
const localePath = usePath()

const root = useTemplateRef('root')
const canvas = useTemplateRef('canvas')
const live = ref(false)
/** Which text can be seen, for the links in it. */
const current = ref(0)

/** How many posters are behind us. */
const steps = () => (root.value ? Math.min(latest.length, Math.max(0, -root.value.getBoundingClientRect().top / (innerHeight * STEP))) : 0)

function follow() {
  const items = root.value?.querySelectorAll<HTMLElement>('.show')
  if (!items) return
  const now = steps()
  for (const [i, item] of items.entries()) item.style.setProperty('--on', textAt(i, now, latest.length).toFixed(3))
  current.value = Math.round(now)
}

/** Somebody who walks through the links with the keyboard gets to see where they are. */
function show(index: number) {
  if (!root.value || getComputedStyle(root.value.firstElementChild!).position !== 'sticky' || index === current.value) return
  scrollTo({ top: root.value.getBoundingClientRect().top + scrollY + innerHeight * STEP * (index + 0.1), behavior: 'instant' })
}

let stop: (() => void) | undefined
let near: IntersectionObserver | undefined
const still = useStill()
function end() {
  stop?.()
  stop = undefined
  live.value = false
}

onMounted(() => {
  follow()
  // Somebody was faster than this script and is already on one of the links.
  const items = [...root.value!.querySelectorAll('.show')]
  const reached = items.findIndex(item => item.contains(document.activeElement))
  if (reached >= 0) show(reached)
  addEventListener('scroll', follow, { passive: true })
  addEventListener('resize', follow)
  // The posters are only prepared when the visitor comes close.
  near = new IntersectionObserver(async ([entry]) => {
    if (!entry!.isIntersecting || still.value) return
    near!.disconnect()
    if (!hasWebGL()) return
    const { hangPosters } = await import('~/three/posters')
    if (!root.value || !canvas.value) return
    try {
      stop = await hangPosters({
        element: root.value,
        canvas: canvas.value,
        images: [...root.value.querySelectorAll<HTMLImageElement>('.poster img')],
        steps,
        onReady: () => { live.value = true },
        onLost: end,
      })
      if (!root.value) end()
    }
    catch { /* No WebGL. The pictures of the page stay and change places by themselves. */ }
  }, { rootMargin: '120% 0px' })
  near.observe(root.value!)
})
onBeforeUnmount(() => {
  removeEventListener('scroll', follow)
  removeEventListener('resize', follow)
  near?.disconnect()
  end()
})
watch(still, value => value && end())
</script>

<template>
  <section id="shows" ref="root" class="board" :class="{ live }" :style="{ '--steps': latest.length * STEP }" aria-labelledby="missed">
    <div class="wall">
      <h2 id="missed">{{ t('home.missed.title') }}</h2>
      <ol>
        <li v-for="(one, i) in latest" :key="one.id" class="show" :class="{ current: current === i }" @focusin="show(i)">
          <div class="facts">
            <p class="when"><time :datetime="one.date">{{ one.when ? text(one.when) : formatDate(one.date, locale) }}</time><span v-if="one.series"> · {{ text(one.series) }}</span></p>
            <h3><NuxtLink :to="localePath(`/shows#${one.id}`)">{{ text(one.title) }}</NuxtLink></h3>
            <p class="where" lang="en">{{ one.venue }}, {{ one.city }}</p>
            <p v-if="one.line" class="line">{{ text(one.line) }}</p>
          </div>
          <SitePicture :id="one.poster!" class="poster" sizes="(min-width: 62rem) 40vw, 80vw" />
        </li>
        <li class="show next" :class="{ current: current === latest.length }" @focusin="show(latest.length)">
          <div class="facts">
            <h3>{{ t('home.missed.next') }}</h3>
            <p class="lead">{{ t('home.missed.text') }}</p>
            <div class="actions">
              <ActionLink :to="site.events" main>{{ t('shows.upcoming') }}</ActionLink>
              <ActionLink to="/shows">{{ t('home.missed.all') }}</ActionLink>
            </div>
          </div>
          <div class="poster blank" aria-hidden="true" />
        </li>
      </ol>
      <canvas ref="canvas" aria-hidden="true" />
    </div>
  </section>
</template>

<style scoped>
.board { position: relative; background: var(--color-stage); }
.wall { position: relative; padding: clamp(3.5rem, 9svh, 6rem) var(--gutter); background: radial-gradient(60% 70% at 70% 42%, #2a2a2f, #131316 48%, #070708 82%); }
canvas { display: none; }
ol { display: grid; gap: 5rem; margin-top: 2.5rem; }
.show { display: grid; gap: 1.8rem 5vw; align-items: center; }
.facts { display: grid; gap: 0.8rem; justify-items: start; }
.when { font-weight: 500; }
.where { color: var(--color-dim); }
.line { display: none; max-width: 30rem; font-size: 1.15rem; }
h3 { font-size: clamp(2.7rem, 6vw, 6rem); line-height: var(--tight); }
h3 a { color: inherit; text-decoration: none; }
h3 a:hover { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.12em; }
.actions { display: flex; flex-wrap: wrap; gap: 0.8rem; margin-top: 0.8rem; }
.poster { display: block; }
.poster :deep(img) { width: auto; max-width: 100%; height: auto; max-height: 74svh; }

/* The free place, with the tape already up */
.blank { position: relative; width: min(100%, 53svh); aspect-ratio: 0.707; }
.blank::before, .blank::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#d8d4c6, #c9c4b3) var(--at, 0 0) / 4.6rem 1.35rem no-repeat; transform: rotate(-1deg); }
.blank::before { --at: 0 0; background-image: linear-gradient(#d8d4c6, #c9c4b3), linear-gradient(#cfcabb, #c2bdac); background-position: 0 0, 100% 0; background-size: 4.6rem 1.35rem, 4.6rem 1.35rem; }
.blank::after { background-image: linear-gradient(#cfcabb, #c2bdac), linear-gradient(#d8d4c6, #c9c4b3); background-position: 0 100%, 100% 100%; background-size: 4.6rem 1.35rem, 4.6rem 1.35rem; }

@media (min-width: 62rem) {
  .show { grid-template-columns: 1fr 1fr; }
  .poster { justify-self: center; }
  .line { display: block; }
}

/* With motion, all shows hang in the same place, and scrolling tears one after the other off the wall. */
@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
  .board { height: calc((1 + var(--steps)) * 100svh); }
  .wall { position: sticky; top: 0; display: grid; grid-template-rows: auto minmax(0, 1fr); height: 100svh; padding-block: clamp(1.4rem, 5svh, 3.5rem); overflow: clip; }
  ol { grid-template-rows: minmax(0, 1fr); gap: 0; min-height: 0; margin-top: clamp(1rem, 2.5svh, 2rem); }
  .show { grid-area: 1 / 1; grid-template-rows: minmax(0, 1fr) auto; min-height: 0; pointer-events: none; }
  .show.current { pointer-events: auto; }
  .show:not(:first-child) { --on: 0; }
  .facts { opacity: var(--on, 1); transform: translateY(calc((1 - var(--on, 1)) * 1.2rem)); }
  .poster { display: grid; grid-row: 1; grid-template: minmax(0, 1fr) / minmax(0, 1fr); place-items: center; height: 100%; min-height: 0; }
  /* The <source> elements beside it would take the first rows. */
  .poster :deep(img) { grid-area: 1 / 1; max-height: 100%; opacity: var(--on, 1); }
  .poster:not(.blank) { overflow: visible; }
  .blank { width: auto; height: min(100%, 74svh); justify-self: center; align-self: center; }
  .live .poster :deep(img), .live canvas { visibility: visible; opacity: 1; }
  .live .poster :deep(img) { visibility: hidden; }
  canvas { display: block; position: absolute; inset: 0; width: 100%; height: 100%; visibility: hidden; pointer-events: none; }

  @media (min-width: 62rem) {
    .show { grid-template: minmax(0, 1fr) / 1fr 1fr; }
    .facts { align-self: end; padding-bottom: 6svh; }
    .poster { grid-column: 2; }
  }
}
</style>
