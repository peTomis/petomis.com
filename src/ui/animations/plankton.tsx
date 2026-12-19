import { useEffect, useRef } from "react"

// One particle per this many square pixels: about 900 on a 1440×960 screen.
const AREA_PER_PARTICLE = 1500
const MAX_PARTICLES = 1200

interface Particle {
  x: number
  y: number
  /** Brightness (alpha), 0 to .25. */
  b: number
  /** Radius in px. */
  s: number
}

/**
 * The site's dark water: faint blue plankton drifting on a slow current.
 * Fixed to the screen behind the page (at its large-viewport height, so
 * phones' toolbars don't resize it while scrolling), it stays behind every
 * section. With `prefers-reduced-motion` it paints a single still frame (and
 * starts moving if the setting is turned off).
 */
const Plankton = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let raf = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const previousWidth = width
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Mobile browsers resize the viewport while scrolling (the address
      // bar): keep the field unless the width really changed.
      if (width !== previousWidth) {
        const count = Math.min(MAX_PARTICLES, Math.round((width * height) / AREA_PER_PARTICLE))
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          b: Math.random() * 0.25,
          s: 0.4 + Math.random() * 1.4,
        }))
      }
    }

    const draw = (time: number, move: boolean) => {
      ctx.clearRect(0, 0, width, height)
      ctx.globalCompositeOperation = "lighter"
      for (const p of particles) {
        if (move) {
          p.x += Math.sin((p.y + time * 0.02) * 0.006) * 0.25
          p.y += Math.cos((p.x + time * 0.015) * 0.005) * 0.12
          if (p.x < 0) p.x += width
          if (p.x > width) p.x -= width
          if (p.y < 0) p.y += height
          if (p.y > height) p.y -= height
        }
        ctx.fillStyle = `rgba(63,184,255,${p.b.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (time: number) => {
      draw(time, true)
      raf = requestAnimationFrame(loop)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      raf = 0
      if (reduce.matches) draw(0, false)
      else raf = requestAnimationFrame(loop)
    }

    const handleResize = () => {
      resize()
      start()
    }

    resize()
    start()
    reduce.addEventListener("change", start)
    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(raf)
      reduce.removeEventListener("change", start)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[-1] block w-full h-[100lvh] pointer-events-none"
    />
  )
}

export default Plankton
