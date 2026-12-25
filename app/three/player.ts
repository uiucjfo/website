import { photo } from '~/data/media'
import { type Cue, type LitCue, poseAt } from '~/utils/journey'
import { load, loop } from '~/three/loop'
import { Stage } from '~/three/stage'

export interface PlayerOptions {
  /** The camera only works while a part of this can be seen. Its top is where the scroll position counts from. */
  element: HTMLElement
  canvas: HTMLCanvasElement
  scenes: { cue: Cue, image: HTMLImageElement | null }[]
  /** Address of the site, usually / */
  base: string
  /** The page has a new size. */
  measure?: () => void
  /** Which scenes are lit, `scroll` pixels below the top of the element. */
  light: (scroll: number) => LitCue[]
  onLight?: (lit: LitCue[]) => void
  /** The canvas shows this scene from now on. */
  onReady: (scene: number) => void
  /** The graphics chip gave up. The page has to show its photographs again. */
  onLost: () => void
}

/** Lets the camera follow the page and the pointer. Gives back a way to stop it, or nothing if there is no WebGL. */
export function play(options: PlayerOptions) {
  const { element, canvas, scenes, base } = options
  const small = matchMedia('(max-width: 900px)').matches
  let stage: Stage
  try {
    stage = new Stage(canvas, small ? { pixels: 1_300_000, detail: 170, dust: 60 } : { pixels: 3_200_000, detail: 280, dust: 130 })
  }
  catch {
    return
  }

  let top = 0, position = Number.NaN
  const pointer = { x: 0, y: 0 }, aim = { x: 0, y: 0 }
  const point = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    aim.x = event.clientX / innerWidth * 2 - 1
    aim.y = 1 - event.clientY / innerHeight * 2
  }

  const start = performance.now()
  let slow = 0, lighter = 0
  const rest = loop(element, {
    measure() {
      top = element.getBoundingClientRect().top + scrollY
      stage.resize()
      options.measure?.()
      if (Number.isNaN(position)) position = scrollY - top
    },
    draw(now, step) {
      // A computer that cannot keep up gets a picture with fewer pixels. 30 frames per second are fine, phones that save
      // power draw no more than that.
      slow += ((step > 0.042 ? 1 : 0) - slow) * 0.03
      if (slow > 0.6 && lighter < 3) {
        slow = 0
        lighter++
        stage.lighten()
      }

      // The camera is heavy and follows the page softly. After a jump it is simply there.
      const target = scrollY - top
      position = Math.abs(target - position) > innerHeight * 1.5 ? target : position + (target - position) * (1 - Math.exp(-step * 8))
      pointer.x += (aim.x - pointer.x) * (1 - Math.exp(-step * 2.5))
      pointer.y += (aim.y - pointer.y) * (1 - Math.exp(-step * 2.5))
      // Somebody holds this camera. It begins to breathe slowly, so that nothing jumps when it takes over.
      const time = now / 1000
      const calm = Math.min(1, (now - start) / 4000)
      const hand = { x: pointer.x + Math.sin(time * 0.31) * 0.35 * calm, y: pointer.y + Math.sin(time * 0.23 + 1) * 0.35 * calm }

      const lit = options.light(position)
      options.onLight?.(lit)
      stage.render(lit.map(({ index, progress, light }) => ({ scene: index, light, pose: poseAt(scenes[index]!.cue, progress, hand) })), time)
    },
  })
  addEventListener('pointermove', point, { passive: true })

  let stopped = false
  const stop = () => {
    if (stopped) return
    stopped = true
    rest()
    removeEventListener('pointermove', point)
    canvas.removeEventListener('webglcontextlost', lost)
    stage.dispose()
  }
  function lost(event: Event) {
    event.preventDefault()
    stop()
    options.onLost()
  }
  canvas.addEventListener('webglcontextlost', lost)

  async function prepare(index: number) {
    const { cue, image } = scenes[index]!
    if (!image) return
    image.loading = 'eager'
    try {
      // The picture on the page says how large it is there. The same file on its own says how large it really is.
      const [picture, maps, fill] = await Promise.all([
        image.decode().then(() => load(image.currentSrc)), load(`${base}media/relief/${cue.photo}.webp`), load(`${base}media/fill/${cue.photo}.webp`),
      ])
      if (stopped) return
      const { width, height, focus, color } = photo(cue.photo!)
      stage.add(index, { photo: picture, maps, fill, aspect: width / height, focus: focus as [number, number], relief: cue.relief, haze: cue.haze }, color)
      options.onReady(index)
    }
    catch { /* The photograph stays as it is. */ }
  }

  // Scenes come in the order in which the visitor will need them.
  void (async () => {
    const waiting = new Set(scenes.keys())
    while (waiting.size && !stopped) {
      const here = options.light(scrollY - top)[0]?.index ?? 0
      const next = [...waiting].sort((a, b) => Math.abs(a - here - 0.4) - Math.abs(b - here - 0.4))[0]!
      waiting.delete(next)
      await prepare(next)
      await new Promise(resolve => setTimeout(resolve, 60))
    }
  })()

  return stop
}
