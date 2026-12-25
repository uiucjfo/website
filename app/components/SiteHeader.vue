<script setup lang="ts">
import { divisionLinks, mainPages } from '~/data/navigation'
import { profiles, site } from '~/data/site'

const route = useRoute()
const text = useText()
const localePath = usePath()
const here = (to: string) => (route.path === localePath(to) || route.path.startsWith(`${localePath(to)}/`) ? 'page' : undefined)

const menu = useTemplateRef('menu')
const open = ref(false)
// The button also works by itself (`command`) in new browsers, even before this script has arrived.
function show() {
  if (!menu.value?.open) menu.value?.showModal()
  open.value = true
}
onMounted(() => { open.value = !!menu.value?.open })
// Closing gives the focus back to the button, the browser does that for dialogs.
const hide = () => menu.value?.close()
watch(() => route.fullPath, hide)

// On the way down the header leaves the stage to the photographs. On the way up it comes back.
const away = ref(false)
const scrolled = ref(false)
onMounted(() => {
  // Somebody who arrives in the middle of a page came from above.
  let before = 0
  const follow = () => {
    const now = Math.max(0, scrollY)
    scrolled.value = now > 40
    if (Math.abs(now - before) < 6) return
    away.value = now > before && now > 120
    before = now
  }
  follow()
  addEventListener('scroll', follow, { passive: true })
  onBeforeUnmount(() => removeEventListener('scroll', follow))
})
</script>

<template>
  <header class="header" :class="{ away, scrolled }">
    <NuxtLink :to="localePath('/')" class="logo" :aria-label="$t('site.home')"><SiteLogo /></NuxtLink>

    <nav class="wide" :aria-label="$t('site.main')">
      <NuxtLink v-for="page in mainPages" :key="page" :to="localePath(`/${page}`)" class="page" :aria-current="here(`/${page}`)">{{ $t(`pages.${page}`) }}</NuxtLink>
      <LanguageLink class="page" />
      <NuxtLink :to="localePath('/membership')" class="join" :aria-current="here('/membership')">{{ $t('pages.join') }}</NuxtLink>
    </nav>

    <button type="button" class="open" aria-haspopup="dialog" :aria-expanded="open" command="show-modal" commandfor="menu" @click="show">{{ $t('site.menu') }}</button>

    <dialog id="menu" ref="menu" class="menu" :aria-label="$t('site.menu')" @close="open = false">
      <div class="top">
        <SiteLogo />
        <button type="button" class="close" autofocus command="close" commandfor="menu" @click="hide">{{ $t('site.close') }}</button>
      </div>
      <nav :aria-label="$t('site.menu')">
        <ul class="large">
          <li v-for="page in mainPages" :key="page"><NuxtLink :to="localePath(`/${page}`)" :aria-current="here(`/${page}`)" @click="hide">{{ $t(`pages.${page}`) }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('/membership')" class="flame" :aria-current="here('/membership')" @click="hide">{{ $t('pages.join') }}</NuxtLink></li>
        </ul>
        <ul class="small">
          <li v-for="{ to, name } in divisionLinks" :key="to"><NuxtLink :to="localePath(to)" @click="hide">{{ text(name) }}</NuxtLink></li>
        </ul>
      </nav>
      <p class="reach">
        <LanguageLink class="language" @click="hide" />
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
        <span class="profiles">
          <a v-for="profile in profiles" :key="profile.name" :href="profile.href" :aria-label="$t('site.profile', { name: profile.name })" rel="noopener"><UIcon :name="profile.icon" /></a>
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
  transition: transform 0.35s cubic-bezier(0.3, 0, 0.2, 1);
}
.away:not(:focus-within) { transform: translateY(-105%); }
.scrolled { background: #070708eb; backdrop-filter: blur(12px); }
/* The top of every page is a little darker, so that the header can be read over any photograph. */
.header:not(.scrolled)::before {
  content: '';
  position: absolute;
  inset: 0 0 -2.5rem;
  z-index: -1;
  background: linear-gradient(#070708d9, #07070880 45%, #07070800);
  pointer-events: none;
}
.logo img { width: auto; height: 2.9rem; }

.wide { display: none; align-items: center; gap: 2.2rem; }
.wide a { padding-block: 0.6rem; color: var(--color-lit); font-weight: 500; text-decoration: none; }
.wide .page { background: linear-gradient(currentColor, currentColor) 0 calc(100% - 0.45rem) / 0 1.5px no-repeat; transition: background-size 0.22s; }
.wide .page:hover, .wide .page[aria-current] { background-size: 100% 1.5px; }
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
.menu .flame { color: var(--color-ember); }
.small { display: grid; gap: 0.1rem; margin-top: 1.6rem; font-size: 1.05rem; }
.small a { display: inline-block; padding-block: 0.4rem; }
.reach { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem 2rem; }
.reach > a { padding-block: 0.5rem; }
.language { font-weight: 600; text-decoration: underline !important; text-underline-offset: 0.3em; }
.profiles { display: flex; gap: 0.35rem; margin-left: -0.6rem; }
.profiles a { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; font-size: 1.35rem; }

@keyframes up { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .menu[open] { animation: none; }
  .header { transition: none; }
}
@media (min-width: 48rem) {
  .wide { display: flex; }
  .open { display: none; }
  .logo img { height: 3.2rem; }
}
</style>
