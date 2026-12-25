<script setup lang="ts">
import { divisions } from '~/data/divisions'
import { profiles, site } from '~/data/site'

const { t } = useI18n()
const text = useText()
const localePath = usePath()
const { url } = useSiteConfig()

// Who JFO is, for search engines. A student organization is not part of the university, so nothing here says so.
useSchemaOrg([
  defineOrganization({
    '@type': 'MusicGroup',
    'name': site.name,
    'alternateName': 'JFO',
    'url': url,
    'logo': `${url}/icon-512.png`,
    'image': `${url}/media/share/about-en.jpg`,
    'description': t('nuxtSiteConfig.description'),
    'foundingDate': String(site.founded),
    'email': site.email,
    'address': { addressLocality: 'Urbana', addressRegion: 'IL', addressCountry: 'US' },
    'genre': ['Classical', 'Chinese traditional music', 'Choral music', 'Pop', 'Rock'],
    'sameAs': [...profiles.map(profile => profile.href), site.events],
    'subOrganization': divisions.map(division => ({
      '@type': 'MusicGroup',
      'name': text(division.name),
      'url': url + localePath(`/divisions/${division.slug}`),
    })),
  }),
])

// The language of the page and its address in the other language, for browsers and search engines.
const head = useLocaleHead()
useHead(() => ({
  htmlAttrs: { lang: head.value.htmlAttrs.lang },
  link: head.value.link.filter(link => link.rel === 'alternate'),
}))
</script>

<template>
  <div>
    <!-- Tells screen readers that a new page is there. -->
    <NuxtRouteAnnouncer />
    <a class="skip" href="#main">{{ $t('site.skip') }}</a>
    <SiteHeader />
    <main id="main" tabindex="-1"><slot /></main>
    <SiteFooter />
  </div>
</template>

<style scoped>
main { outline: none; }
.skip {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 60;
  padding: 0.8rem 1.2rem;
  background: var(--color-lit);
  color: var(--color-stage);
  font-weight: 600;
  transform: translateY(-200%);
}
.skip:focus { transform: none; }
</style>
