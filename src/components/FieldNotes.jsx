import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { entries, types } from '../data/lab'
import { NEWSLETTER_URL } from '../data/site'

// Capitalised aliases: the lint config cannot see lower-case JSX member usage.
const MotionH3 = motion.h3
const MotionDiv = motion.div

// Log levels: the entry types, coloured like a build console.
const LEVEL = {
  build: 'text-varuna',
  design: 'text-veil/70',
  oss: 'text-varuna',
  research: 'text-signal',
  failed: 'text-alarm',
}

// Typewriter in discrete steps, like characters landing in a console.
const typed = (t) => Math.floor(t * 28) / 28

// One log entry. The title types in, then the body settles under it. The
// full text is in the DOM from the start; only its clip animates.
const LogEntry = ({ e, reduce }) => {
  const typing = reduce
    ? {}
    : {
        initial: { clipPath: 'inset(0 100% 0 0)' },
        whileInView: { clipPath: 'inset(0 0% 0 0)' },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: Math.min(1.1, 0.25 + e.title.length * 0.012), ease: typed },
      }
  const settle = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 6 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-60px' },
        transition: { duration: 0.5, delay: 0.35 },
      }
  return (
    <li className="group grid sm:grid-cols-[8.5rem_1fr] gap-x-8 gap-y-2 py-8 border-b border-rahu-border">
      <div className="font-mono text-xs text-saturn-dim pt-1.5 space-y-1">
        <time dateTime={e.date} className="block">{formatDate(e.date)}</time>
        <span className={`block uppercase tracking-[0.16em] text-[0.625rem] ${LEVEL[e.type] || 'text-varuna/80'}`}>
          [{types[e.type].label}]
        </span>
      </div>
      <div>
        <MotionH3 className="text-xl lg:text-2xl font-light text-veil leading-snug mb-3" {...typing}>
          <span className="font-mono text-varuna/70 text-base mr-2 align-middle" aria-hidden="true">&gt;</span>
          {e.title}
        </MotionH3>
        <MotionDiv {...settle}>
          <p className="text-saturn leading-relaxed max-w-2xl">{e.body}</p>
          {e.href && (
            <a href={e.href} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4 text-sm">
              {e.linkLabel || 'Open'} <span aria-hidden="true">↗</span>
            </a>
          )}
        </MotionDiv>
      </div>
    </li>
  )
}

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' })

const FieldNotes = () => {
  const [filter, setFilter] = useState('all')
  const reduce = useReducedMotion()
  const shown = filter === 'all' ? entries : entries.filter((e) => e.type === filter)
  const count = (key) => entries.filter((e) => e.type === key).length

  return (
    <section id="notes" className="relative px-6 lg:px-10 py-28 lg:py-40 border-t border-rahu-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading number="02" eyebrow="Field notes" className="!mb-10" tag="log / field-notes">
            The engineering <span className="voice text-varuna">log.</span>
          </SectionHeading>
          <Reveal>
            <p className="text-saturn leading-relaxed mb-8">
              A running record of what got built, decided, released, and what
              didn&apos;t work. Entries come from the work itself, so this grows
              as the lab does.
            </p>
            <div className="flex flex-wrap lg:flex-col gap-2 lg:gap-1" role="tablist" aria-label="Filter entries">
              {[['all', 'All entries', entries.length], ...Object.entries(types).map(([k, t]) => [k, t.label, count(k)])].map(
                ([key, label, n]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={filter === key}
                    onClick={() => setFilter(key)}
                    className={`group flex items-center justify-between gap-6 text-left px-3 py-2 border lg:border-0 lg:border-l transition-colors duration-200 ${
                      filter === key ? 'border-varuna text-veil' : 'border-rahu-border text-saturn hover:text-veil'
                    }`}
                  >
                    <span className="text-sm">{label}</span>
                    <span className="font-mono text-xs text-saturn-dim tabular-nums">{String(n).padStart(2, '0')}</span>
                  </button>
                ),
              )}
            </div>
            <a href={NEWSLETTER_URL} target="_blank" rel="noopener noreferrer" className="link-arrow mt-10 text-sm">
              Longer write-ups: The Cyber Operating System <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          {shown.length === 0 ? (
            <div className="panel p-8 lg:p-10">
              <p className="label mb-3">{types[filter].label} · 00 entries</p>
              <p className="text-xl font-light text-veil mb-2">Nothing filed here yet.</p>
              <p className="text-saturn leading-relaxed max-w-lg">
                {types[filter].note} This shelf is reserved, and it fills only
                with work that actually happened.
              </p>
            </div>
          ) : (
            <div>
              {/* Console header: the log reads like a build output. */}
              <div className="flex items-center justify-between gap-4 px-1 pb-3 font-mono text-[0.68rem] text-saturn-dim" aria-hidden="true">
                <span className="flex items-center gap-2">
                  <span className="text-varuna"><span className="pulse-dot" /></span>
                  field-notes.log
                </span>
                <span className="tabular-nums">
                  {String(shown.length).padStart(2, '0')} {shown.length === 1 ? 'entry' : 'entries'} · newest first
                </span>
              </div>
              <ol className="border-t border-rahu-border">
                {shown.map((e) => (
                  <LogEntry key={e.date + e.title} e={e} reduce={reduce} />
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default FieldNotes
