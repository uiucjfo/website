<script setup lang="ts">
import { divisionLinks, mainPages } from '~/data/navigation'
import { profiles, site } from '~/data/site'
import { followScroll, type HeaderState } from '~/utils/header'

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

// Leaves on the way down and comes back on the way up, see `followScroll`.
const state = ref<HeaderState>({ away: false, solid: false, turn: 0 })
const follow = () => {
  const next = followScroll(state.value, scrollY)
  if (next.away !== state.value.away || next.solid !== state.value.solid) state.value = next
  else state.value.turn = next.turn
}
onMounted(() => {
  follow()
  addEventListener('scroll', follow, { passive: true })
})
onBeforeUnmount(() => removeEventListener('scroll', follow))

/** Somebody who chooses the page they are on wants to go back to its beginning. */
const still = useStill()
function again(to: string) {
  if (route.path === localePath(to)) scrollTo({ top: 0, behavior: still.value ? 'instant' : 'smooth' })
}
</script>

<template>
  <header class="header" :class="{ away: state.away, solid: state.solid }">
    <NuxtLink :to="localePath('/')" class="logo" :aria-label="$t('site.home')" @click="again('/')"><SiteLogo /></NuxtLink>

    <nav class="wide" :aria-label="$t('site.main')">
      <NuxtLink v-for="page in mainPages" :key="page" :to="localePath(`/${page}`)" class="page" :aria-current="here(`/${page}`)" @click="again(`/${page}`)">{{ $t(`pages.${page}`) }}</NuxtLink>
      <LanguageLink class="page" />
      <NuxtLink :to="localePath('/membership')" class="join" :aria-current="here('/membership')" @click="again('/membership')">{{ $t('pages.join') }}</NuxtLink>
    </nav>

    <button type="button" class="open" aria-haspopup="dialog" :aria-expanded="open" command="show-modal" commandfor="menu" @click="show">{{ $t('site.menu') }}</button>

    <dialog id="menu" ref="menu" class="menu" :aria-label="$t('site.menu')" @close="open = false">
      <div class="top">
        <SiteLogo />
        <button type="button" class="close" autofocus command="close" commandfor="menu" @click="hide">{{ $t('site.close') }}</button>
      </div>
      <nav :aria-label="$t('site.menu')">
        <ul class="large">
          <li v-for="page in mainPages" :key="page"><NuxtLink :to="localePath(`/${page}`)" :aria-current="here(`/${page}`)" @click="hide(), again(`/${page}`)">{{ $t(`pages.${page}`) }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('/membership')" class="flame" :aria-current="here('/membership')" @click="hide(), again('/membership')">{{ $t('pages.join') }}</NuxtLink></li>
        </ul>
        <ul class="small">
          <li v-for="{ to, name } in divisionLinks" :key="to"><NuxtLink :to="localePath(to)" @click="hide(), again(to)">{{ text(name) }}</NuxtLink></li>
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
  transition: transform var(--slide) cubic-bezier(0.3, 0, 0.2, 1);
}
/* Whoever walks through the links with the keyboard has to see them. A click with the mouse does not hold it. */
.away:not(:has(:focus-visible)) { transform: translateY(-105%); }
/*
 * Its two grounds fade into each other. At the top of a page: a shade that belongs to the photograph. Everywhere else: a
 * dark bar, through which the page can be guessed.
 */
.header::before, .header::after { content: ''; position: absolute; inset: 0; z-index: -1; transition: opacity 0.3s; pointer-events: none; }
.header::before { bottom: -2.5rem; background: linear-gradient(#070708d9, #07070880 45%, #07070800); }
.header::after { background: #070708eb; backdrop-filter: blur(12px); opacity: 0; }
.solid::before { opacity: 0; }
.solid::after { opacity: 1; }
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
  overscroll-behavior: contain;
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
  .header::before, .header::after { transition: none; }
}
@media (min-width: 48rem) {
  .wide { display: flex; }
  .open { display: none; }
  .logo img { height: 3.2rem; }
}
</style>
