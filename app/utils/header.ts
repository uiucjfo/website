export interface HeaderState {
  /** It has left through the top of the window. */
  away: boolean
  /** It has a dark ground. At the top of a page it has none, there it belongs to the picture. */
  solid: boolean
  /** Where the visitor turned around last. */
  turn: number
}

/** Up to here a page is at its top. */
const TOP = 80
/** How far somebody has to scroll in one direction before the header reacts. A hand that trembles moves less. */
const DOWN = 60
const UP = 40

/**
 * On the way down the header leaves the window to the photographs, on the way up it comes back. It never changes its
 * ground while it can be seen in the middle of a page: it leaves as it was and comes back dark.
 */
export function followScroll({ away, solid, turn }: HeaderState, now: number): HeaderState {
  if (now <= TOP) return { away: false, solid: false, turn: Math.max(0, now) }
  if (away) {
    const lowest = Math.max(turn, now)
    return lowest - now > UP ? { away: false, solid: true, turn: now } : { away, solid, turn: lowest }
  }
  const highest = Math.min(turn, now)
  return now - highest > DOWN && now > TOP + DOWN ? { away: true, solid, turn: now } : { away, solid, turn: highest }
}
