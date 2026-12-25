<script setup lang="ts">
import { divisions } from '~/data/divisions'
import { joinPage, mainPages } from '~/data/navigation'
import { profiles, site } from '~/data/site'

const route = useRoute()
const here = (to: string) => (route.path === to || route.path.startsWith(`${to}/`) ? 'page' : undefined)

const menu = useTemplateRef('menu')
const open = ref(false)
function show() {
  menu.value?.showModal()
  open.value = true
}
// Closing gives the focus back to the button, the browser does that for dialogs.
const hide = () => menu.value?.close()
watch(() => route.fullPath, hide)
</script>

<template>
  <header class="header">
    <NuxtLink to="/" class="logo" aria-label="Jasmine Field Orchestra, home page"><SiteLogo /></NuxtLink>

    <nav class="wide" aria-label="Main">
      <NuxtLink v-for="page in mainPages" :key="page.to" :to="page.to" :aria-current="here(page.to)">{{ page.label }}</NuxtLink>
      <NuxtLink :to="joinPage.to" class="join" :aria-current="here(joinPage.to)">{{ joinPage.label }}</NuxtLink>
    </nav>

    <button type="button" class="open" aria-haspopup="dialog" :aria-expanded="open" @click="show">Menu</button>

    <dialog ref="menu" class="menu" aria-label="Menu" @close="open = false">
      <div class="top">
        <SiteLogo />
        <button type="button" class="close" autofocus @click="hide">Close</button>
      </div>
      <nav aria-label="Menu">
        <ul class="large">
          <li v-for="page in mainPages" :key="page.to"><NuxtLink :to="page.to" :aria-current="here(page.to)" @click="hide">{{ page.label }}</NuxtLink></li>
          <li><NuxtLink :to="joinPage.to" class="flame" :aria-current="here(joinPage.to)" @click="hide">{{ joinPage.label }}</NuxtLink></li>
        </ul>
        <ul class="small">
          <li v-for="division in divisions" :key="division.slug">
            <NuxtLink :to="`/divisions/${division.slug}`" @click="hide">{{ division.name }} <span lang="zh">{{ division.chinese }}</span></NuxtLink>
          </li>
        </ul>
      </nav>
      <p class="reach">
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
        <span class="profiles">
          <a v-for="profile in profiles" :key="profile.name" :href="profile.href" :aria-label="`JFO on ${profile.name}`" rel="noopener"><UIcon :name="profile.icon" /></a>
        </span>
      </p>
    </dialog>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header);
  padding-inline: var(--gutter);
  pointer-events: none;
}
/* The top of every page is a little darker, so that the header can be read over any photograph. */
.header::before {
  content: '';
  position: absolute;
  inset: 0 0 -2.5rem;
  z-index: -1;
  background: linear-gradient(#070708e0, #07070899 45%, #07070800);
}
.header > * { pointer-events: auto; }
.logo img { width: auto; height: 2.9rem; }

.wide { display: none; align-items: center; gap: 2.2rem; }
.wide a { padding-block: 0.6rem; color: var(--color-lit); font-weight: 500; text-decoration: none; }
.wide a:not(.join) { background: linear-gradient(currentColor, currentColor) 0 calc(100% - 0.45rem) / 0 1.5px no-repeat; transition: background-size 0.22s; }
.wide a:not(.join):hover, .wide a:not(.join)[aria-current] { background-size: 100% 1.5px; }
.wide .join { padding: 0.62rem 1.15rem; background: var(--color-ember); color: #0c0302; font-weight: 600; transition: background-color 0.18s; }
.wide .join:hover { background: var(--color-gold); }

.open, .close { min-height: 2.75rem; padding: 0.4rem 0; font-weight: 600; cursor: pointer; }
.open { padding-left: 1.2rem; }

.menu {
  width: 100%;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: 0 var(--gutter) max(1.5rem, env(safe-area-inset-bottom));
  overflow-y: auto;
  background: var(--color-stage);
  color: var(--color-lit);
}
.menu[open] { display: flex; flex-direction: column; animation: up 0.28s ease-out; }
.menu nav { margin-block: auto; padding-block: 1rem; }
.top { display: flex; align-items: center; justify-content: space-between; min-height: var(--header); }
.top img { width: auto; height: 2.9rem; }
.menu a { color: inherit; text-decoration: none; }
.large { font-family: var(--font-display); font-weight: 500; font-size: clamp(3.4rem, min(17vw, 11.5dvh), 6rem); line-height: 1.02; }
.large a[aria-current] { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.14em; }
.flame { color: var(--color-ember); }
.small { display: grid; gap: 0.1rem; margin-top: 1.6rem; font-size: 1.05rem; }
.small a { display: inline-block; padding-block: 0.4rem; }
.small span { margin-left: 0.4rem; color: var(--color-dim); font-family: var(--font-song); }
.reach { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem 2rem; }
.reach > a { padding-block: 0.5rem; }
.profiles { display: flex; gap: 0.35rem; margin-left: -0.6rem; }
.profiles a { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; font-size: 1.35rem; }

@keyframes up { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .menu[open] { animation: none; } }
@media (min-width: 48rem) {
  .wide { display: flex; }
  .open { display: none; }
  .logo img { height: 3.2rem; }
}
</style>
