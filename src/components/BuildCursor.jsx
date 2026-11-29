import React, { useEffect, useRef, useState } from 'react'

/*
 * A grid-snap crosshair that follows the pointer, like the placement cursor
 * in a level editor. The system cursor stays as it is; this only draws a
 * faint 24px cell (the same grid as the blueprint layer) under it, with the
 * cell's coordinates.
 *
 * Only on devices with a fine pointer that can hover, never under reduced
 * motion, and hidden while the pointer is over something interactive, so it
 * never competes with links, buttons or the instruments.
 */

const CELL = 24

const BuildCursor = () => {
  const [enabled, setEnabled] = useState(false)
  const boxRef = useRef(null)
  const coordRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(fine.matches && !calm.matches)
    update()
    fine.addEventListener('change', update)
    calm.addEventListener('change', update)
    return () => {
      fine.removeEventListener('change', update)
      calm.removeEventListener('change', update)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return undefined
    const box = boxRef.current
    let raf = 0
    let last = null

    const paint = () => {
      raf = 0
      if (!last) return
      const { x, y, over } = last
      const cx = Math.floor(x / CELL) * CELL
      const cy = Math.floor(y / CELL) * CELL
      box.style.transform = `translate(${cx}px, ${cy}px)`
      box.style.opacity = over ? '0' : '1'
      if (coordRef.current) {
        coordRef.current.textContent = `${String(cx / CELL).padStart(3, '0')}·${String(cy / CELL).padStart(3, '0')}`
      }
    }
    const onMove = (e) => {
      const over = !!e.target.closest?.('a, button, input, select, textarea, [role="tab"], canvas, .panel')
      last = { x: e.clientX, y: e.clientY, over }
      if (!raf) raf = requestAnimationFrame(paint)
    }
    const onLeave = () => {
      box.style.opacity = '0'
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[55] opacity-0 transition-opacity duration-200"
      style={{ width: CELL, height: CELL }}
    >
      <span className="absolute inset-0 border border-varuna/35 bg-varuna/[0.04]" />
      <span className="absolute top-1/2 -left-2 w-1.5 h-px bg-varuna/50" />
      <span className="absolute top-1/2 -right-2 w-1.5 h-px bg-varuna/50" />
      <span className="absolute left-1/2 -top-2 h-1.5 w-px bg-varuna/50" />
      <span className="absolute left-1/2 -bottom-2 h-1.5 w-px bg-varuna/50" />
      <span ref={coordRef} className="absolute left-full top-full ml-1.5 mt-0.5 font-mono text-[0.55rem] text-varuna/50 tabular-nums whitespace-nowrap" />
    </div>
  )
}

export default BuildCursor
