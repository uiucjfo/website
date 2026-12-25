/**
 * Whether the visitor asked the system for less motion, or the browser to save data. Then there is no film and no 3D.
 * False on the server, and correct before the first effect runs.
 */
export function useStill() {
  const still = ref(false)
  onMounted(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const frugal = !!(navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    const read = () => { still.value = query.matches || frugal }
    read()
    query.addEventListener('change', read)
    onBeforeUnmount(() => query.removeEventListener('change', read))
  })
  return still
}

/** Whether the browser can draw 3D. Asked before the code for it is loaded. */
export function hasWebGL() {
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!context
  }
  catch {
    return false
  }
}

/** Runs something once the page has loaded and the browser has nothing better to do. Gives back a way to call it off. */
export function whenIdle(run: () => void) {
  let handle = 0
  const idle = 'requestIdleCallback' in window
  const wait = () => { handle = idle ? requestIdleCallback(run, { timeout: 2500 }) : window.setTimeout(run, 250) }
  if (document.readyState === 'complete') wait()
  else addEventListener('load', wait, { once: true })
  return () => {
    removeEventListener('load', wait)
    if (idle) cancelIdleCallback(handle)
    else clearTimeout(handle)
  }
}
