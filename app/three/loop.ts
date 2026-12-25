interface LoopOptions {
  /** Called when the page has a new size, or one of the elements in `parts`. */
  measure: () => void
  draw: (now: number, step: number) => void
  parts?: Element[]
}

/** Draws again and again, but only while some of the element can be seen. Gives back a way to stop it. */
export function loop(element: HTMLElement, options: LoopOptions) {
  let frame = 0, before = 0
  const draw = (now: number) => {
    frame = requestAnimationFrame(draw)
    const step = Math.min(0.1, Math.max(0, now - before) / 1000)
    before = now
    options.draw(now, step)
  }

  options.measure()
  const visible = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame)
    if (!entry!.isIntersecting) return
    before = performance.now()
    frame = requestAnimationFrame(draw)
  })
  visible.observe(element)
  const resized = new ResizeObserver(options.measure)
  for (const part of [element, document.body, ...(options.parts ?? [])]) resized.observe(part)

  return () => {
    cancelAnimationFrame(frame)
    visible.disconnect()
    resized.disconnect()
  }
}

/** A picture of the page as the graphics chip needs it: with its real size and not the one it has on the page. */
export function load(src: string) {
  const image = new Image()
  image.src = src
  return image.decode().then(() => image)
}
