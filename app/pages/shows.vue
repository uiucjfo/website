<script setup lang="ts">
import { media } from '~/data/media'
import { site } from '~/data/site'
import { shows } from '~/data/shows'
import { formatDate, isoDate, latestFirst } from '~/utils/shows'

const { t, locale } = useI18n()
const text = useText()
usePage({ title: () => t('shows.title'), description: () => t('shows.description'), share: 'shows', path: [{ name: t('pages.shows') }] })

const sorted = latestFirst(shows)
const main = sorted.filter(show => show.kind === 'main')
const small = sorted.filter(show => show.kind === 'small')
const day = (show: { date: string, when?: Record<'en' | 'zh', string> }) => (show.when ? text(show.when) : formatDate(show.date, locale.value))
const ratio = (id: string) => media[id]!.width / media[id]!.height

const { url } = useSiteConfig()
const picture = (id?: string) => id && `${url}/media/photos/${id}-${media[id]!.widths.at(-1)}.webp`
useSchemaOrg(main.map(show => ({
  '@type': 'MusicEvent',
  '@id': `${url}/shows#${show.id}`,
  'name': text(show.title),
  'description': show.line && text(show.line),
  'startDate': isoDate(show),
  'image': picture(show.poster ?? show.cover),
  'eventAttendanceMode': 'https://schema.org/OfflineEventAttendanceMode',
  'eventStatus': 'https://schema.org/EventScheduled',
  'isAccessibleForFree': show.free,
  'location': { '@type': 'Place', 'name': show.venue, 'address': { '@type': 'PostalAddress', 'addressLocality': show.city, 'addressRegion': 'IL', 'addressCountry': 'US' } },
  ...(!show.guest && { organizer: { '@id': `${url}/#identity` } }),
  'performer': { '@id': `${url}/#identity` },
})))
</script>

<template>
  <div class="shows">
    <header class="top">
      <div>
        <h1>{{ t('shows.heading') }}</h1>
        <p class="lead">{{ t('shows.lead') }}</p>
      </div>
      <section class="next" aria-labelledby="next">
        <h2 id="next">{{ t('shows.next') }}</h2>
        <p>{{ t('shows.nextText') }}</p>
        <ActionLink :to="site.events" main>{{ t('shows.upcoming') }}</ActionLink>
      </section>
    </header>

    <h2 class="past">{{ t('shows.past') }}</h2>
    <article v-for="(show, i) in main" :id="show.id" :key="show.id" class="show">
      <ShowPoster v-if="show.poster" :id="show.poster" :priority="!i" class="poster" :class="{ 'lights-up': i }" />
      <SitePicture v-else-if="show.cover" :id="show.cover" class="poster cover lights-up" sizes="(min-width: 62rem) 32vw, 92vw" />
      <div class="facts">
        <p class="when"><time :datetime="isoDate(show)">{{ day(show) }}</time><span v-if="show.series"> · {{ text(show.series) }}</span></p>
        <h3>{{ text(show.title) }}</h3>
        <p class="where"><span lang="en">{{ show.venue }}, {{ show.city }}</span><span v-if="show.free"> · {{ t('shows.free') }}</span></p>
        <p v-if="show.line" class="lead">{{ text(show.line) }}</p>
        <ActionLink v-if="show.video" :to="`https://www.youtube.com/watch?v=${show.video}`"><UIcon name="i-lucide-play" class="play" aria-hidden="true" />{{ t('shows.watch') }}</ActionLink>
      </div>
      <div v-if="show.photos" class="photos">
        <SitePicture v-for="id in show.photos" :id="id" :key="id" class="lights-up" :style="{ flexGrow: ratio(id), aspectRatio: ratio(id) }" sizes="(min-width: 62rem) 24vw, 80vw" />
      </div>
    </article>

    <section class="band small">
      <h2>{{ t('shows.small') }}</h2>
      <ul>
        <li v-for="show in small" :id="show.id" :key="show.id">
          <time :datetime="show.date">{{ day(show) }}</time>
          <span class="title">{{ text(show.title) }}</span>
          <span class="where" lang="en">{{ show.venue }}, {{ show.city }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.top { display: grid; gap: 3rem 6vw; padding: calc(var(--header) + clamp(2rem, 7svh, 5rem)) var(--gutter) clamp(4rem, 9vw, 8rem); }
h1 { font-size: clamp(5.6rem, 17vw, 16rem); line-height: 0.86; }
h1:lang(zh) { font-size: clamp(5rem, 13vw, 12rem); line-height: 1.1; }
.top .lead { max-width: 34rem; margin-top: 1.4rem; }
.next { display: grid; gap: 1rem; align-content: end; justify-items: start; max-width: 28rem; }
.next h2 { font-size: clamp(2.2rem, 3.4vw, 3.2rem); }
.past { padding: 0 var(--gutter) 2.5rem; }

.show { display: grid; gap: 1.8rem 6vw; padding: clamp(2.5rem, 5vw, 4.5rem) var(--gutter); border-top: 1px solid var(--color-rail); }
.cover { align-self: center; }
.cover :deep(img) { width: 100%; height: auto; }
.facts { display: grid; align-content: center; justify-items: start; gap: 0.9rem; }
.when { font-weight: 500; }
.where { color: var(--color-dim); }
h3 { font-size: clamp(3rem, 7vw, 6.6rem); line-height: var(--tight); }
h3:lang(zh) { word-break: keep-all; overflow-wrap: anywhere; }
.facts .lead { max-width: 36rem; }
.play { margin-right: 0.55rem; }
.photos { display: flex; gap: clamp(0.5rem, 1vw, 0.9rem); overflow-x: auto; scroll-snap-type: x proximity; }
.photos picture { flex: 1 0 74%; scroll-snap-align: start; }
.photos :deep(img) { width: 100%; height: 100%; object-fit: cover; }

.small { border-top: 1px solid var(--color-rail); }
.small ul { margin-top: 2rem; }
.small li { display: grid; gap: 0.1rem 2rem; padding-block: 1rem; border-bottom: 1px solid var(--color-rail); }
.small time { color: var(--color-dim); font-variant-numeric: tabular-nums; }
.title { font-family: var(--font-display); font-weight: 500; font-size: 1.7rem; line-height: 1.2; }

@media (min-width: 62rem) {
  .top { grid-template-columns: 7fr 4fr; }
  .show { grid-template-columns: 4fr 7fr; }
  .show:nth-of-type(even) { grid-template-columns: 7fr 4fr; }
  .show:nth-of-type(even) .poster { order: 1; }
  .photos { grid-column: 1 / -1; order: 2; overflow: visible; }
  .photos picture { flex-basis: 0; }
  .small li { grid-template-columns: 13rem 1fr 1fr; align-items: baseline; }
}
</style>
