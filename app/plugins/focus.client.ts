/**
 * After a click on a link the browser keeps the focus where the link was. Somebody who uses the keyboard or a screen
 * reader would go on from there, so the focus moves to where the link led.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const move = (hash: string) => {
    const target = document.getElementById(decodeURIComponent(hash.slice(1)) || 'main') ?? document.getElementById('main')
    if (!target) return
    target.tabIndex = -1
    target.focus({ preventScroll: true })
  }

  useRouter().afterEach((to, from, failure) => {
    // The first page of a visit is left alone.
    if (failure || !from.matched.length) return
    if (to.path !== from.path) nuxtApp.hooks.hookOnce('page:finish', () => move(to.hash))
    else if (to.hash) move(to.hash)
  })
})
