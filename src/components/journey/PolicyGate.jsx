import React, { useEffect, useRef, useState } from 'react'
import { TRAVEL_MS } from './timing'

/*
 * A small simulation of what Vertias does: pick a tool call, see the verdict.
 * An escalated call waits until the visitor, playing the person in the loop,
 * answers it. The 3D scene follows along but is not needed: every result is
 * also written here.
 */

const CALLS = [
  { id: 'read', tool: 'logs.read', target: 'staging', verdict: 'allow', why: 'A policy permits it.' },
  { id: 'scale', tool: 'kubectl.scale', target: 'production', verdict: 'escalate', why: 'No policy permits it, so a person decides.' },
  { id: 'drop', tool: 'db.drop', target: 'production', verdict: 'block', why: 'A policy forbids it.' },
]
const LOOK = {
  allow: ['Allowed', 'text-varuna'],
  block: ['Blocked', 'text-alarm'],
  escalate: ['Waiting for you', 'text-signal'],
}

const PolicyGate = ({ still, onSend, onDecide }) => {
  const [log, setLog] = useState([])
  const [flying, setFlying] = useState(null)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  const waiting = log[0]?.verdict === 'escalate' ? log[0] : null
  const busy = Boolean(flying || waiting)

  const send = (call) => {
    if (busy) return
    onSend(call.verdict)
    const land = () => {
      setFlying(null)
      setLog((l) => [{ ...call, key: Date.now() }, ...l].slice(0, 3))
    }
    if (still) land()
    else {
      setFlying(call.id)
      timer.current = setTimeout(land, TRAVEL_MS)
    }
  }
  const decide = (ok) => {
    onDecide(ok)
    setLog(([first, ...rest]) => [{ ...first, verdict: ok ? 'allow' : 'block', why: ok ? 'You approved it.' : 'You denied it.' }, ...rest])
  }

  return (
    <div className="panel p-4 sm:p-6">
      <p className="label mb-3 lg:mb-4">Simulation · an agent asks to</p>
      <div className="grid gap-2">
        {CALLS.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-disabled={busy}
            onClick={() => send(c)}
            className={`flex items-center justify-between gap-4 border px-4 py-3 text-left font-mono text-sm transition-colors duration-200 ${
              flying === c.id ? 'border-varuna text-varuna' : 'border-rahu-border text-veil'
            } ${busy ? 'opacity-60 cursor-default' : 'hover:border-varuna/60 hover:bg-varuna/10'}`}
          >
            <span>
              {c.tool} <span className="text-saturn">{c.target}</span>
            </span>
            <span aria-hidden="true" className="text-varuna">→</span>
          </button>
        ))}
      </div>

      {waiting && (
        <div className="mt-4 flex items-center gap-3">
          <button type="button" onClick={() => decide(true)} className="flex-1 bg-signal text-rahu-void font-medium px-4 py-2.5 hover:brightness-110">
            Approve
          </button>
          <button type="button" onClick={() => decide(false)} className="flex-1 border border-signal/60 text-signal px-4 py-2.5 hover:bg-signal/10">
            Deny
          </button>
        </div>
      )}

      <ol aria-live="polite" className="mt-5 border-t border-rahu-border pt-4 space-y-2 min-h-[6.5rem] text-sm">
        {log.length === 0 && <li className="text-saturn">Send a call. Nothing gets through unchecked.</li>}
        {log.map((c) => (
          <li key={c.key} className="leading-snug">
            <span className={`font-medium ${LOOK[c.verdict][1]}`}>{LOOK[c.verdict][0]}</span>{' '}
            <span className="font-mono text-veil/80">{c.tool}</span> <span className="text-saturn">{c.why}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default PolicyGate
