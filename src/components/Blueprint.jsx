import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/*
 * The shared "unbuilt → built" reveal. When the block first scrolls into view
 * a hairline wireframe box and corner ticks draw around it, then the content
 * fills in and the wireframe fades back to nothing. Fires once. Under reduced
 * motion the content is simply there. (The outline draws as a solid hairline:
 * pathLength animation owns the dash pattern, so it cannot also be dashed.)
 *
 * `tag` puts a small mono label on the wireframe, like an object name in an
 * editor viewport (e.g. "panel / vertias-gateway").
 */

// Capitalised aliases: the lint config cannot see lower-case JSX member usage.
const MotionDiv = motion.div
const MotionRect = motion.rect
const MotionSpan = motion.span

const EASE = [0.21, 0.6, 0.35, 1]

const Blueprint = ({ children, className = '', delay = 0, tag, as = 'div' }) => {
  const reduce = useReducedMotion()
  const Tag = as

  if (reduce) return <Tag className={className}>{children}</Tag>

  const MotionTag = motion[as] || MotionDiv

  return (
    <MotionTag
      className={`relative ${className}`}
      initial="draft"
      whileInView="built"
      viewport={{ once: true, margin: '-80px' }}
    >
      {/* Wireframe: draws, holds, then dissolves as the content lands. */}
      <svg className="pointer-events-none absolute -inset-2 w-[calc(100%+1rem)] h-[calc(100%+1rem)]" aria-hidden="true">
        <MotionRect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="none"
          stroke="rgba(63,197,201,0.45)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          variants={{
            draft: { pathLength: 0, opacity: 0 },
            built: {
              pathLength: 1,
              opacity: [0, 1, 1, 0],
              transition: {
                pathLength: { duration: 0.7, delay, ease: EASE },
                opacity: { duration: 1.5, delay, times: [0, 0.1, 0.6, 1] },
              },
            },
          }}
        />
      </svg>
      {[
        'top-[-0.5rem] left-[-0.5rem] border-t border-l',
        'top-[-0.5rem] right-[-0.5rem] border-t border-r',
        'bottom-[-0.5rem] left-[-0.5rem] border-b border-l',
        'bottom-[-0.5rem] right-[-0.5rem] border-b border-r',
      ].map((pos) => (
        <MotionSpan
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute w-2.5 h-2.5 border-varuna ${pos}`}
          variants={{
            draft: { opacity: 0, scale: 1.8 },
            built: {
              opacity: [0, 1, 1, 0],
              scale: 1,
              transition: { duration: 1.5, delay, times: [0, 0.15, 0.6, 1], scale: { duration: 0.35, delay, ease: EASE } },
            },
          }}
        />
      ))}
      {tag && (
        <MotionSpan
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 left-[-0.5rem] font-mono text-[0.625rem] tracking-[0.12em] text-varuna/80 whitespace-nowrap"
          variants={{
            draft: { opacity: 0 },
            built: { opacity: [0, 1, 1, 0], transition: { duration: 1.6, delay, times: [0, 0.1, 0.65, 1] } },
          }}
        >
          {tag}
        </MotionSpan>
      )}
      <MotionDiv
        variants={{
          draft: { opacity: 0, y: 10, filter: 'blur(3px)' },
          built: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, delay: delay + 0.35, ease: EASE } },
        }}
      >
        {children}
      </MotionDiv>
    </MotionTag>
  )
}

export default Blueprint
