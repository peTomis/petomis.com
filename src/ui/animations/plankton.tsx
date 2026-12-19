import { useEffect, useRef } from "react"

// One particle per this many square pixels: about 900 on a 1440×960 hero.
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
 * The hero's dark water: faint blue plankton drifting on a slow current.
 * It fills its positioned parent. With `prefers-reduced-motion` it paints a
 * single still frame (and starts moving if the setting is turned off), and
 * it stops drawing while the hero is off screen.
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
    let onScreen = true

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
      else if (onScreen) raf = requestAnimationFrame(loop)
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      start()
    })
    const handleResize = () => {
      resize()
      start()
    }

    resize()
    start()
    observer.observe(canvas)
    reduce.addEventListener("change", start)
    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      reduce.removeEventListener("change", start)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 block w-full h-full pointer-events-none"
    />
  )
}

export default Plankton
