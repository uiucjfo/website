<script setup lang="ts">
import { divisionLinks, morePages } from '~/data/navigation'
import { profiles, site } from '~/data/site'

const text = useText()
const localePath = usePath()
const { year } = useRuntimeConfig().public
</script>

<template>
  <footer class="footer">
    <div class="reach">
      <SiteLogo class="logo" loading="lazy" />
      <p><a class="mail" :href="`mailto:${site.email}`">{{ site.email }}</a></p>
      <ul class="profiles">
        <li v-for="profile in profiles" :key="profile.name">
          <a :href="profile.href" rel="noopener"><UIcon :name="profile.icon" aria-hidden="true" />{{ profile.name }}</a>
        </li>
        <li class="wechat"><UIcon name="i-simple-icons-wechat" aria-hidden="true" />{{ $t('site.wechat', { name: site.wechat }) }}</li>
      </ul>
    </div>

    <nav class="pages" :aria-label="$t('site.pages')">
      <div>
        <h2>{{ $t('pages.divisions') }}</h2>
        <ul>
          <li v-for="{ to, name } in divisionLinks" :key="to"><NuxtLink :to="localePath(to)">{{ text(name) }}</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h2>JFO</h2>
        <ul>
          <li v-for="page in morePages" :key="page"><NuxtLink :to="localePath(`/${page}`)">{{ $t(`pages.${page}`) }}</NuxtLink></li>
          <li><a :href="site.events">{{ $t('pages.events') }}</a></li>
          <li><LanguageLink /></li>
        </ul>
      </div>
    </nav>

    <div class="legal">
      <p>{{ $t('site.status') }}</p>
      <div class="copyright">
        <p>© {{ site.founded }}–{{ year }} {{ site.name }}</p>
        <i18n-t keypath="site.made" tag="p" scope="global">
          <template #name><a :href="site.maker.href" rel="noopener">{{ site.maker.name }}</a></template>
        </i18n-t>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  z-index: 2;
  display: grid;
  gap: 3.5rem;
  padding: clamp(4rem, 9vw, 7rem) var(--gutter) max(2rem, env(safe-area-inset-bottom));
  border-top: 1px solid var(--color-rail);
  background: var(--color-stage);
}
a { color: inherit; text-decoration: none; }
a:hover { text-decoration: underline; text-underline-offset: 0.25em; }
.logo { width: auto; height: 5.2rem; margin-left: -0.2rem; }
.mail { display: inline-block; margin-top: 1.6rem; font-family: var(--font-display); font-size: clamp(1.9rem, 4vw, 2.7rem); line-height: 1.2; }
.profiles { display: flex; flex-wrap: wrap; gap: 0.2rem 1.6rem; margin-top: 1.1rem; }
.profiles a, .wechat { display: inline-flex; align-items: center; gap: 0.55rem; min-height: 2.75rem; }
.pages { display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 2rem; }
.pages h2 { margin-bottom: 0.5rem; font-size: 1.6rem; }
.pages a { display: inline-block; padding-block: 0.35rem; color: var(--color-dim); }
.pages a:hover { color: var(--color-lit); }
.legal { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.6rem 3rem; color: var(--color-dim); font-size: 0.92rem; }
.legal > p { max-width: 46rem; }
.legal a { color: var(--color-lit); text-decoration: underline; text-underline-offset: 0.25em; }
@media (min-width: 62rem) {
  .copyright { text-align: right; }
  .footer { grid-template-columns: 1.2fr 1fr; }
  .legal { grid-column: 1 / -1; }
}
</style>
