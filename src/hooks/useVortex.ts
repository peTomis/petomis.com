// External libraries
import { useEffect, type RefObject } from "react"

interface Refs {
  /** The scrolling box whose scroll feeds the sphere. */
  scroller: RefObject<HTMLElement | null>
  /** The real heading inside the scroller: it holds the place of the
   * letters, and stays the text that is read and clicked. */
  place: RefObject<HTMLElement | null>
  /** The layer over the scroller that draws the heading as loose letters
   * (`[data-letter]`), outside its clipping. The `[data-echo]` elements
   * that follow a letter are its copies. */
  letters: RefObject<HTMLElement | null>
  /** An element with the sphere's box; its parent receives
   * `--vortex-flare` (0 to 1) and `data-feeding` while letters fall. */
  sphere: RefObject<HTMLElement | null>
}

interface Letter {
  style: CSSStyleDeclaration
  /** The copies the vortex tears off it, the place they share with it, and
   * whether any of them shows. */
  echoes: CSSStyleDeclaration[]
  home: string
  echoed: boolean
  /** Resting centre, in the layer's coordinates, and half its height. */
  x: number
  y: number
  half: number
  /** How far below the sphere's centre the letter is when the pull starts. */
  capture: number
  /** Its seat on the rim once it has wound around the sphere. */
  lane: number
  seat: number
  /** 0 at rest in its line, 1 inside the sphere. */
  progress: number
}

// The pull starts when a letter's top comes this close to the sphere (in
// radii): near enough to never slide over it, far enough to rest at scroll 0.
const REACH = 1.12
// Scroll distance (in radii) that takes a letter from its line to the centre.
const FALL = 1.2
// How much later the end of a line leaves than its start (a share of FALL).
const LAG = 0.3
// Share of the fall spent winding onto the rim, and the point of the fall
// where the letter starts to sink.
const WIND = 0.3
const SINK = 0.2
// The widest arc (radians, each side of the bottom) a wound line may take:
// longer lines close up, so their start doesn't reach the top too soon.
const ARC = 1.4
// Radians a letter sweeps on its way in, clockwise: two turns.
const SWIRL = Math.PI * 4
// Seconds for the letters to catch up with the scroll: this is what turns a
// flick of the wheel into a fall.
const INERTIA = 0.13
// What the spin does to a letter by the centre: how much longer along its
// orbit, how much flatter, and how far it leans (degrees). `rim` is the
// share of it a letter already shows once wound on the rim.
const WARP = { stretch: 4.2, flatten: 0.66, shear: 68, rim: 0.3 }
// How much further apart along the orbit the letters of a line end up: the
// spin draws out the line as well as its letters.
const DRAW = 1.2
// Once on the rim (from `split`, a point of the fall) the spin tears its
// copies off a letter: each runs further ahead of it than the one before
// (`lead`, a share of the rest of the fall) and is a little fainter
// (`fade`), and all reach the centre with it. They fill the vortex with
// more matter than the heading has letters.
const ECHO = { split: 0.3, lead: 0.13, fade: 0.14 }

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

/**
 * Runs the vortex on a window until the returned function is called. Plain
 * DOM, no React: the design artifacts run this same function.
 */
function startVortex(box: HTMLElement, held: HTMLElement, layer: HTMLElement, orb: HTMLElement) {
  const stage = orb.parentElement
  if (!stage) return () => {}

  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  let items: Letter[] = []
  let centreX = 0
  let centreY = 0
  let radius = 1
  let band = 28
  let ceiling = Infinity
  let flare = 0
  let frame = 0
  let last = 0
  let gone = false

  /** The copies of a letter: the elements marked as such after it. */
  const echoesOf = (element: HTMLElement) => {
    const found: CSSStyleDeclaration[] = []
    let next = element.nextElementSibling
    while (next instanceof HTMLElement && next.hasAttribute("data-echo")) {
      found.push(next.style)
      next = next.nextElementSibling
    }
    return found
  }

  const measure = () => {
    // Same line breaks as the real heading: leave room for a scrollbar,
    // then give the real heading the height the letters take.
    layer.style.right = `${box.offsetWidth - box.clientWidth}px`
    held.style.height = `${layer.firstElementChild?.clientHeight ?? 0}px`

    radius = orb.offsetWidth / 2
    centreX = orb.offsetLeft + radius
    centreY = orb.offsetTop + radius

    const previous = items
    const boxes = Array.from(layer.querySelectorAll<HTMLElement>("[data-letter]"), (element) => ({
      element,
      left: element.offsetLeft,
      top: element.offsetTop,
      x: element.offsetLeft + element.offsetWidth / 2,
      y: element.offsetTop + element.offsetHeight / 2,
      half: element.offsetHeight / 2,
    }))
    const top = Math.min(...boxes.map(({ y, half }) => y - half - centreY))
    const reach = Math.max(radius * 0.6, Math.min(radius * REACH, top - 1))
    // Reduced motion dissolves over the band the content fades in, or
    // over the gap under the sphere if the heading rests closer than that.
    band = Math.max(4, Math.min(28, top - radius - 2))
    items = boxes.map(({ element, left, top: above, x, y, half }, index): Letter => {
      const aside = x - centreX
      // The whole line leaves together, but for its end, which trails.
      const capture = half + reach * (1 - LAG * smooth(Math.max(0, aside) / (reach * 1.6)))
      // The lane keeps the letter's top clear of the rim; its seat keeps
      // the spacing it had in the line, unless the line is too long.
      const lane = radius + 4 + half * 0.8
      const extent = Math.max(
        ...boxes
          .filter((other) => Math.abs(other.y - y) < other.half + half)
          .map((other) => Math.abs(other.x - centreX))
      )
      const squeeze = Math.min(1, (ARC * lane) / extent)
      // Its copies lie on it, out of the line's flow.
      const home = `left:${left}px;top:${above}px;`
      const echoes = echoesOf(element)
      for (const echo of echoes) echo.cssText = home
      return {
        style: element.style,
        echoes,
        home,
        echoed: false,
        x,
        y,
        half,
        capture,
        lane,
        seat: Math.PI / 2 - (aside * squeeze) / lane,
        progress: previous[index]?.style === element.style ? previous[index].progress : -1,
      }
    })
  }

  /** The style of a letter, or of a copy of it, at a point of its fall. */
  const shape = (letter: Letter, progress: number, scroll: number, below: number, shown: number) => {
    // The path starts where the letter stands in its line: the point where
    // the pull began or, when the scroll has gone back past it before the
    // letter is home, wherever its place is now. So a letter always lands
    // on its place, never beside it.
    const aside = letter.x - centreX
    const from = Math.max(letter.capture, below)
    const reach = Math.hypot(aside, from)
    const bearing = Math.atan2(from, aside)
    // Onto the rim, then around it faster and faster, and in.
    const wound = smooth(progress / WIND)
    const sink = clamp((progress - SINK) / (1 - SINK))
    // The spin tears at it, a little on the rim and more the deeper it
    // sinks: it leans, because its inner side turns faster and runs ahead,
    // flattens towards the centre and is drawn out along its orbit, as is
    // the line it came from. --warp also lays a wake behind it
    // (styles/tailwind.css).
    const warp = WARP.rim * wound + (1 - WARP.rim) * sink
    const size = 1 - 0.85 * progress ** 1.2
    const long = size * (1 + WARP.stretch * warp * warp)
    const tall = size * (1 - WARP.flatten * warp)
    const seat = Math.PI / 2 + (letter.seat - Math.PI / 2) * (1 + DRAW * sink)
    const angle = bearing + (seat - bearing) * wound + SWIRL * progress ** 2.2
    let distance = (letter.lane + (reach - letter.lane) * (1 - wound)) * (1 - sink ** 1.1)
    // Over the top it keeps under the edge of the screen, which would cut it.
    const lift = -Math.sin(angle)
    if (lift > 0) distance = Math.min(distance, Math.max(0, (ceiling - 3) / lift - letter.half * tall))
    // The layer scrolls with the content: add the scroll back so the path
    // stays around the sphere.
    const x = centreX + distance * Math.cos(angle) - letter.x
    const y = centreY + distance * Math.sin(angle) + scroll - letter.y
    // Head towards the centre, like text set on a circle.
    const turn = (angle - Math.PI / 2) * wound
    const opacity = shown * smooth((distance / radius - 0.1) / 0.5)
    return (
      `transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${turn.toFixed(3)}rad) ` +
      `skewX(${(WARP.shear * warp).toFixed(1)}deg) scale(${long.toFixed(3)},${tall.toFixed(3)});` +
      `opacity:${opacity.toFixed(3)};` +
      `--heat:${smooth(progress / 0.5).toFixed(2)};--warp:${warp.toFixed(2)}`
    )
  }

  /** Puts a letter's copies back on it, unseen. */
  const gather = (letter: Letter) => {
    if (!letter.echoed) return
    for (const echo of letter.echoes) echo.cssText = letter.home
    letter.echoed = false
  }

  const pose = (letter: Letter, progress: number, scroll: number, below: number) => {
    if (progress <= 0 || progress >= 1) {
      letter.style.cssText = progress <= 0 ? "" : "visibility:hidden"
      gather(letter)
      return
    }
    letter.style.cssText = shape(letter, progress, scroll, below, 1)
    if (progress <= ECHO.split) {
      gather(letter)
      return
    }
    // Each copy runs the same path ahead of its letter: it parts from it
    // on the rim, gains ground, then is caught up as the letter sinks, so
    // all are swallowed together.
    const since = (progress - ECHO.split) / (1 - ECHO.split)
    const ahead = ECHO.lead * smooth(since / 0.3) * (1 - since)
    letter.echoes.forEach((echo, index) => {
      const early = ECHO.split + (1 - ECHO.split) * (since + ahead * (index + 1))
      // It shows once it is clear of its letter, not while it overlaps it.
      const shown = smooth((since - 0.06) / 0.14) * (1 - ECHO.fade * (index + 1))
      echo.cssText = `${letter.home}visibility:visible;${shape(letter, early, scroll, below, shown)}`
    })
    letter.echoed = true
  }

  /** Reduced motion: the letters stay in their line and dissolve where
   * the content does, around the sphere and at the window's top edge. */
  const dissolve = (scroll: number) => {
    for (const letter of items) {
      const below = letter.y - scroll - centreY
      const gap = Math.hypot(letter.x - centreX, below) - letter.half - radius
      const shown = Math.min(smooth((gap - 2) / band), smooth((below - letter.half) / 24))
      letter.style.cssText =
        shown >= 1 ? "" : shown <= 0 ? "visibility:hidden" : `opacity:${shown.toFixed(3)}`
      gather(letter)
      // Back in motion, it starts where the scroll puts it.
      letter.progress = -1
    }
  }

  /** Moves every letter one step towards where the scroll puts it.
   * Returns whether anything is still on its way. */
  const step = (seconds: number) => {
    const scroll = box.scrollTop
    const span = radius * FALL
    const catchUp = 1 - Math.exp(-seconds / INERTIA)
    const disc = orb.getBoundingClientRect()
    let moving = false
    let travelled = 0

    ceiling = disc.top + disc.height / 2
    layer.style.transform = `translate3d(0,${-scroll}px,0)`
    if (media.matches) {
      dissolve(scroll)
      flare = 0
      stage.style.setProperty("--vortex-flare", "0")
      stage.removeAttribute("data-feeding")
      return false
    }
    for (const letter of items) {
      const below = letter.y - scroll - centreY
      const target = clamp((letter.capture - below) / span)
      const from = letter.progress
      // A letter measured for the first time starts where it belongs.
      let progress = from < 0 ? target : from + (target - from) * catchUp
      if (Math.abs(target - progress) < 0.002) progress = target
      if (progress !== target) moving = true
      if (progress !== from || (progress > 0 && progress < 1)) pose(letter, progress, scroll, below)
      if (from >= 0) travelled += Math.abs(progress - from)
      letter.progress = progress
    }

    // The sphere lights up with how fast it is fed, and calms when it stops.
    const speed = items.length ? travelled / items.length / seconds : 0
    flare += (clamp(speed * 1.6) - flare) * (1 - Math.exp(-seconds / 0.24))
    if (flare < 0.004) flare = 0
    stage.style.setProperty("--vortex-flare", flare.toFixed(3))
    stage.toggleAttribute("data-feeding", flare > 0)

    return moving || flare > 0
  }

  const tick = (now: number) => {
    const seconds = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60
    last = now
    frame = step(seconds) ? requestAnimationFrame(tick) : 0
    if (!frame) last = 0
  }
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick)
  }
  const refresh = () => {
    if (gone) return
    measure()
    wake()
  }

  measure()
  step(1 / 60)

  const resized = new ResizeObserver(refresh)
  resized.observe(layer)
  if (layer.firstElementChild) resized.observe(layer.firstElementChild)
  void document.fonts?.ready.then(refresh)
  box.addEventListener("scroll", wake, { passive: true })
  media.addEventListener("change", refresh)

  return () => {
    gone = true
    cancelAnimationFrame(frame)
    resized.disconnect()
    box.removeEventListener("scroll", wake)
    media.removeEventListener("change", refresh)
    for (const letter of items) for (const echo of letter.echoes) echo.cssText = ""
    stage.style.removeProperty("--vortex-flare")
    stage.removeAttribute("data-feeding")
  }
}

/**
 * The sphere of a window swallows the heading that scrolls up to it. A line
 * that comes near winds around its rim like text set on a circle, turns with
 * it and spirals into its centre, shrinking, heating up and torn along its
 * orbit the deeper it goes; the start of a line leads and its end trails. On
 * the rim the spin tears copies off every letter, which run ahead of it into
 * the sphere, so the vortex holds far more matter than the heading has
 * letters. Scrolling back gives everything back.
 *
 * The path depends on the scroll alone, so it is the same forwards and
 * backwards, and nothing moves while the scroll rests. Only the heading is
 * taken: the rest of the content scrolls on and fades before the sphere.
 *
 * With reduced motion nothing flies: the letters keep their line and
 * dissolve near the sphere.
 */
export function useVortex({ scroller, place, letters, sphere }: Refs, text: string) {
  useEffect(() => {
    const box = scroller.current
    const held = place.current
    const layer = letters.current
    const orb = sphere.current
    if (!box || !held || !layer || !orb) return

    return startVortex(box, held, layer, orb)
    // `text` restarts it when the heading's words change (a new language).
  }, [scroller, place, letters, sphere, text])
}
