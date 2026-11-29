import React, { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/*
 * A chapter "loads like a level": a mono line and a thin bar that fills the
 * first time the chapter scrolls into view, then settles to LOADED.
 * Decorative: the project name is already the chapter's heading.
 */
const LevelLoad = ({ index, name }) => {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const seen = useInView(ref, { once: true, margin: '-120px' })
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!seen || reduce) return undefined
    const t = window.setTimeout(() => setLoaded(true), 950)
    return () => window.clearTimeout(t)
  }, [seen, reduce])

  const done = loaded || reduce
  return (
    <div ref={ref} className="col-span-full flex items-center gap-4" aria-hidden="true">
      <span className={`label !text-[0.625rem] whitespace-nowrap transition-colors duration-300 ${done ? '!text-varuna' : '!text-signal'}`}>
        {done ? 'Loaded' : 'Loading'} {index} · {name}
      </span>
      <span className="relative h-px flex-1 bg-rahu-border overflow-hidden">
        <span
          className="absolute inset-y-0 left-0 bg-varuna transition-[width] ease-out"
          style={{ width: seen || reduce ? '100%' : '0%', transitionDuration: reduce ? '0ms' : '900ms' }}
        />
      </span>
      <span className="font-mono text-[0.625rem] text-saturn-dim tabular-nums">{done ? '100%' : '···'}</span>
    </div>
  )
}

export default LevelLoad
