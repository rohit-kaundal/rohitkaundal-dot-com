import React from 'react'
import { motion, useTransform } from 'framer-motion'

/*
 * The career as a level-select map: an orthogonal route over a tile grid, one
 * checkpoint per phase. The marker is bound to scroll progress through the
 * phases (no scroll-jacking: it only follows). Each checkpoint carries the
 * phase's "carried forward" idea as a gold item, collected once passed.
 */

// Capitalised aliases: the lint config cannot see lower-case JSX member usage.
const MotionPath = motion.path
const MotionG = motion.g

const W = 400
const H = 150
const PAD = 26
const TILE = 12.5

function layout(n) {
  const points = Array.from({ length: n }, (_, i) => [
    PAD + (i * (W - PAD * 2)) / Math.max(1, n - 1),
    i % 2 ? H - 42 : 42,
  ])
  // Each leg: across to the midpoint, up or down, then across to the next stop.
  const legs = []
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i]
    const [x1, y1] = points[i + 1]
    const mx = (x0 + x1) / 2
    legs.push([
      [x0, y0],
      [mx, y0],
      [mx, y1],
      [x1, y1],
    ])
  }
  const d = legs
    .map((leg, i) => leg.map(([x, y], j) => `${i === 0 && j === 0 ? 'M' : 'L'}${x} ${y}`).join(' '))
    .join(' ')
  return { points, legs, d }
}

// Point along the route where progress v (0..1) reaches checkpoint i at i/(n-1).
function pointAt(legs, v) {
  if (!legs.length) return [PAD, 42]
  const seg = Math.min(legs.length - 1e-6, Math.max(0, v) * legs.length)
  const leg = legs[Math.floor(seg)]
  const lens = [0]
  for (let j = 1; j < leg.length; j++) {
    lens.push(lens[j - 1] + Math.hypot(leg[j][0] - leg[j - 1][0], leg[j][1] - leg[j - 1][1]))
  }
  const target = (seg - Math.floor(seg)) * lens[lens.length - 1]
  for (let j = 1; j < leg.length; j++) {
    if (target <= lens[j]) {
      const k = (target - lens[j - 1]) / (lens[j] - lens[j - 1] || 1)
      return [leg[j - 1][0] + (leg[j][0] - leg[j - 1][0]) * k, leg[j - 1][1] + (leg[j][1] - leg[j - 1][1]) * k]
    }
  }
  return leg[leg.length - 1]
}

const WorldRoute = ({ phases, active, progress, reduce }) => {
  const { points, legs, d } = layout(phases.length)
  const step = 1 / Math.max(1, phases.length - 1)
  const mx = useTransform(progress, (v) => pointAt(legs, v)[0])
  const my = useTransform(progress, (v) => pointAt(legs, v)[1])
  const drawn = useTransform(progress, (v) => Math.min(1, Math.max(0, v)))
  // Reduced motion: no scroll binding, the marker sits on the active checkpoint.
  const fixed = active * step
  const [sx, sy] = pointAt(legs, fixed)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={`Career map, at ${phases[active].word}`}>
      <defs>
        <pattern id="route-tiles" width={TILE} height={TILE} patternUnits="userSpaceOnUse">
          <path d={`M ${TILE} 0 L 0 0 0 ${TILE}`} fill="none" stroke="rgba(132,148,176,0.09)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#route-tiles)" />

      {/* The full route, then the travelled part over it. */}
      <path d={d} fill="none" stroke="rgba(132,148,176,0.35)" strokeWidth="1.2" strokeDasharray="3 4" />
      <MotionPath d={d} fill="none" stroke="#3FC5C9" strokeWidth="1.6" style={{ pathLength: reduce ? fixed : drawn }} />

      {points.map(([x, y], i) => {
        const passed = i <= active
        const below = i % 2 === 1
        return (
          <g key={phases[i].id}>
            {/* Checkpoint tile */}
            <rect
              x={x - 6}
              y={y - 6}
              width="12"
              height="12"
              fill={passed ? '#3FC5C9' : '#0A0E16'}
              stroke={passed ? '#3FC5C9' : 'rgba(132,148,176,0.6)'}
              strokeWidth="1"
              style={{ transition: 'fill 400ms, stroke 400ms' }}
            />
            {/* The carried-forward idea: a gold item, collected once passed. */}
            <rect
              x={x - 3.5}
              y={(below ? y + 20 : y - 20) - 3.5}
              width="7"
              height="7"
              transform={`rotate(45 ${x} ${below ? y + 20 : y - 20})`}
              fill={passed ? '#C9A76A' : 'none'}
              stroke="#C9A76A"
              strokeOpacity={passed ? 1 : 0.45}
              strokeWidth="1"
              style={{ transition: 'fill 400ms, stroke-opacity 400ms' }}
            />
            <text
              x={x}
              y={below ? y + 40 : y - 32}
              textAnchor="middle"
              className="font-mono"
              fontSize="7.5"
              letterSpacing="1"
              fill={i === active ? '#E7EBF2' : '#5E6C86'}
              style={{ transition: 'fill 400ms' }}
            >
              {phases[i].word.toUpperCase()}
            </text>
          </g>
        )
      })}

      {/* Marker */}
      <MotionG style={reduce ? { x: sx, y: sy } : { x: mx, y: my }}>
        <circle r="9" fill="none" stroke="#3FC5C9" strokeOpacity="0.35" />
        <circle r="3.5" fill="#E7EBF2" />
      </MotionG>
    </svg>
  )
}

export default WorldRoute
