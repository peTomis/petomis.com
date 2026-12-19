// External libraries
import { useEffect, useState } from "react"

/** How far the page must move before it counts as scrolled. */
const SCROLL_THRESHOLD = 8

/**
 * Whether the page has left its very top. The header tightens and the hero's
 * scroll cue fades on the same 8px, so both read it from here.
 */
const useScrolled = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SCROLL_THRESHOLD)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  return scrolled
}

export default useScrolled
