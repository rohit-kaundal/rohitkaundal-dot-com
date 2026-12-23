import React, { useState } from 'react'
import { projects } from '../../data/projects'

/*
 * Fortess Files in miniature: break a floor, then defend it. The incident lines
 * are the game's own taglines, and each defence is one its glossary teaches.
 */

const fortess = projects.find((p) => p.id === 'fortess')
const FLOORS = fortess.incidents

const FloorBreach = ({ onFloor }) => {
  const [open, setOpen] = useState(null)
  const [safe, setSafe] = useState([])
  const incident = open === null ? null : FLOORS[open]
  const held = safe.includes(open)

  const breach = (k) => {
    setOpen(k)
    if (!safe.includes(k)) onFloor(k, 'breached')
  }
  const defend = () => {
    setSafe((s) => [...s, open])
    onFloor(open, 'defended')
  }

  return (
    <div className="panel p-4 sm:p-6">
      <p className="label mb-3 lg:mb-4">Break a floor</p>
      <ul className="grid grid-cols-5 lg:grid-cols-1 gap-1.5">
        {FLOORS.map((f, k) => (
          <li key={f.topic}>
            <button
              type="button"
              aria-pressed={open === k}
              onClick={() => breach(k)}
              className={`w-full flex items-baseline justify-center lg:justify-start gap-4 border px-3 py-2.5 lg:py-2 text-left text-sm transition-colors duration-200 ${
                safe.includes(k)
                  ? 'border-varuna/50 text-varuna'
                  : open === k
                    ? 'border-alarm text-alarm'
                    : 'border-rahu-border text-veil hover:border-alarm/60 hover:bg-alarm/10'
              }`}
            >
              <span className="font-mono text-xs lg:opacity-70">F{k + 1}</span>
              <span className="sr-only lg:not-sr-only">{f.topic}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-4 border-t border-rahu-border pt-4 min-h-[8.5rem] text-sm">
        <div aria-live="polite">
          {!incident && <p className="text-saturn">Pick a floor and see what went wrong there.</p>}
          {incident && (
            <p className="leading-snug">
              <span className="lg:hidden block text-veil font-medium">{incident.topic}</span>
              <span className={`font-medium ${held ? 'text-varuna' : 'text-alarm'}`}>{held ? 'Defended' : 'Breached'}</span>{' '}
              <span className="text-veil/85">{held ? `${incident.defence}: ${incident.how}` : incident.tagline}</span>
            </p>
          )}
        </div>
        {incident && !held && (
          <button type="button" onClick={defend} className="mt-4 bg-varuna text-rahu-void font-medium px-4 py-2 hover:bg-varuna-bright transition-colors duration-200">
            Defend it
          </button>
        )}
      </div>
    </div>
  )
}

export default FloorBreach
