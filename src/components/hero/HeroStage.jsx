import React, { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import HeroLattice from './HeroLattice'

/*
 * The hero stage: an editor viewport in which the lattice is built live.
 *
 * First paint is a CSS blueprint grid only. The editor scene (Phaser) is
 * imported after that, in its own chunk, and draws the build on top. If the
 * import fails, the plain-canvas lattice takes over; under reduced motion that
 * lattice renders a single still frame and the editor is never loaded.
 */

const TOOLS = [
  { id: 'blueprint', glyph: '◇', label: 'Draft' },
  { id: 'build', glyph: '✛', label: 'Place' },
  { id: 'play', glyph: '▶', label: 'Play' },
]

const STATUS = {
  boot: 'Loading scene',
  blueprint: 'Drafting guides',
  build: 'Placing nodes',
  play: 'Policy core live',
}

const HeroStage = ({ anchors }) => {
  const reduce = useReducedMotion()
  const [fallback, setFallback] = useState(false)
  const [phase, setPhase] = useState('boot')
  const mountRef = useRef(null)
  const wrapRef = useRef(null)
  const detailRef = useRef(null)
  const anchorRefs = useRef([])
  const hoverRef = useRef(false)

  useEffect(() => {
    if (reduce || fallback) return undefined
    let editor = null
    let cancelled = false
    let io = null
    let ro = null

    const onStatus = (next, detail) => {
      setPhase(next)
      if (detailRef.current) detailRef.current.textContent = detail
    }
    const onAnchors = (points) => {
      for (let i = 0; i < points.length; i++) {
        const el = anchorRefs.current[i]
        if (!el) continue
        const p = points[i]
        el.style.transform = `translate(${p.x}px, ${p.y}px)`
        el.style.opacity = String(p.placed * (0.35 + p.depth * 0.65))
        el.style.visibility = p.placed > 0 ? 'visible' : 'hidden'
      }
    }

    const boot = () =>
      import('./EditorScene')
        .then(({ createEditor }) => {
          if (cancelled) return
          editor = createEditor(mountRef.current, { anchors, onStatus, onAnchors, hoverRef })
          ro = new ResizeObserver(() => editor.resize())
          ro.observe(mountRef.current)
          io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? editor.wake() : editor.sleep()))
          io.observe(wrapRef.current)
        })
        .catch(() => !cancelled && setFallback(true))

    // Let the page paint and settle before pulling in the editor.
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(boot, { timeout: 900 })
      : window.setTimeout(boot, 200)

    return () => {
      cancelled = true
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      io?.disconnect()
      ro?.disconnect()
      editor?.destroy()
    }
  }, [anchors, reduce, fallback])

  if (reduce || fallback) {
    return (
      <div className="absolute inset-0">
        <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
        <HeroLattice anchors={anchors} />
      </div>
    )
  }

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <div className={`blueprint-grid absolute inset-0 transition-opacity duration-1000 ${phase === 'play' ? 'opacity-60' : ''}`} aria-hidden="true" />
      <div ref={mountRef} className="absolute inset-0 [&>canvas]:block" aria-hidden="true" />

      {/* Editor chrome: a tool strip and a status line that follow the build. */}
      <div className="absolute top-24 right-6 lg:right-10 hidden lg:flex flex-col items-end gap-3 pointer-events-none" aria-hidden="true">
        <ol className="flex border border-rahu-border bg-rahu-void/60 backdrop-blur-sm">
          {TOOLS.map((tool, i) => {
            const on = tool.id === phase
            return (
              <li
                key={tool.id}
                className={`label !tracking-[0.14em] flex items-center gap-2 px-3 py-1.5 transition-colors duration-300 ${
                  i ? 'border-l border-rahu-border' : ''
                } ${on ? '!text-rahu-void bg-varuna' : ''}`}
              >
                <span className="font-sans not-italic">{tool.glyph}</span>
                {tool.label}
              </li>
            )
          })}
        </ol>
        <p className="label !text-[0.625rem] !text-saturn-dim flex items-center gap-2">
          <span className={phase === 'play' ? 'text-varuna' : 'text-signal'}>
            <span className="pulse-dot" />
          </span>
          scene / policy-core · {STATUS[phase]}
          <span ref={detailRef} className="tabular-nums text-veil/70" />
        </p>
      </div>

      <ul className="absolute inset-0 hidden lg:block" aria-label="Projects in the lattice">
        {anchors.map((a, i) => (
          <li
            key={a.id}
            ref={(el) => (anchorRefs.current[i] = el)}
            className="absolute left-0 top-0 will-change-transform"
            style={{ visibility: 'hidden' }}
          >
            <a
              href={a.href}
              onMouseEnter={() => (hoverRef.current = true)}
              onMouseLeave={() => (hoverRef.current = false)}
              onFocus={() => (hoverRef.current = true)}
              onBlur={() => (hoverRef.current = false)}
              className="group absolute -translate-y-1/2 left-3 whitespace-nowrap py-2 pl-3 pr-2 flex items-center gap-2"
            >
              <span className="h-px w-5 bg-varuna/50 transition-all duration-200 group-hover:w-8 group-hover:bg-varuna" />
              <span className="label !text-veil/80 group-hover:!text-varuna transition-colors duration-200">{a.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default HeroStage
