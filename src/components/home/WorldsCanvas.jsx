import React, { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { createWorldsScene } from './worldsScene'

// Mounts the two-worlds board. Runs only while on screen and the tab is
// visible; under reduced motion it draws a single still frame.
const WorldsCanvas = ({ className = '' }) => {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const scene = createWorldsScene(canvas, { still: reduce })
    let visible = true
    const sync = () => (visible && !document.hidden ? scene.start() : scene.stop())
    scene.loaded.then(sync)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    io.observe(canvas)
    const ro = new ResizeObserver(() => scene.resize())
    ro.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', sync)
      scene.destroy()
    }
  }, [reduce])

  return (
    <canvas
      ref={ref}
      className={`block w-full h-full ${className}`}
      role="img"
      aria-label="An isometric board split in two. On the left, the cremation-ground courtyard from my game Aghori: The Path Beyond, where the Aghori walks past a burning dhuni. On the right, the same grid as a wireframe security lattice where signals are allowed, held for approval or blocked at policy gates. Tiles along the seam keep being rebuilt from one world into the other."
    />
  )
}

export default WorldsCanvas
