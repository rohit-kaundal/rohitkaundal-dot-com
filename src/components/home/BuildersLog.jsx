import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../Reveal'
import { Link } from '../../router'
import { entries, categories, kinds } from '../../data/lab'
import { NEWSLETTER_URL } from '../../data/site'

// Capitalised aliases: the lint config cannot see lower-case JSX member usage.
const MotionH3 = motion.h3
const MotionDiv = motion.div

// Each category keeps its world's colour; kinds read like console levels.
const CATEGORY_TONE = {
  security: 'text-varuna',
  games: 'text-ember',
  ai: 'text-veil/70',
  independent: 'text-dharma',
}
const KIND_TONE = {
  shipped: 'text-varuna',
  release: 'text-varuna',
  decision: 'text-veil/70',
  milestone: 'text-dharma',
  lesson: 'text-signal',
  failed: 'text-alarm',
}

// Typewriter in discrete steps, like characters landing in a console.
const typed = (t) => Math.floor(t * 28) / 28

const formatDate = (iso) => {
  const monthOnly = iso.length === 7
  return new Date(`${monthOnly ? `${iso}-01` : iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: monthOnly ? undefined : '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

const EntryLink = ({ e }) => {
  const label = e.linkLabel || 'Open'
  if (e.href.startsWith('/')) {
    return (
      <Link to={e.href} className="link-arrow mt-4 text-sm">
        {label} <span aria-hidden="true">→</span>
      </Link>
    )
  }
  return (
    <a href={e.href} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4 text-sm">
      {label} <span aria-hidden="true">↗</span>
    </a>
  )
}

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
    <li className="grid sm:grid-cols-[9rem_1fr] gap-x-8 gap-y-2 py-8 border-b border-rahu-border">
      <div className="font-mono text-xs text-saturn-dim pt-1.5 space-y-1">
        <time dateTime={e.date} className="block">{formatDate(e.date)}</time>
        <span className={`block uppercase tracking-[0.16em] text-[0.625rem] ${CATEGORY_TONE[e.category]}`}>
          {categories[e.category].label}
        </span>
        <span className={`block uppercase tracking-[0.16em] text-[0.625rem] ${KIND_TONE[e.kind] || 'text-saturn'}`}>
          [{kinds[e.kind]}]
        </span>
      </div>
      <div>
        <MotionH3 className="text-xl lg:text-2xl font-light text-veil leading-snug mb-3" {...typing}>
          <span className={`font-mono text-base mr-2 align-middle ${CATEGORY_TONE[e.category]}`} aria-hidden="true">&gt;</span>
          {e.title}
        </MotionH3>
        <MotionDiv {...settle}>
          <p className="text-saturn leading-relaxed max-w-2xl">{e.body}</p>
          {e.href && <EntryLink e={e} />}
        </MotionDiv>
      </div>
    </li>
  )
}

const BuildersLog = () => {
  const [filter, setFilter] = useState('all')
  const reduce = useReducedMotion()
  const shown = filter === 'all' ? entries : entries.filter((e) => e.category === filter)
  const count = (key) => entries.filter((e) => e.category === key).length

  return (
    <section id="log" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-rahu-border scroll-mt-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <Reveal>
            <div className="label flex items-center gap-4 mb-6">
              <span className="text-varuna">03</span>
              <span className="h-px w-10 bg-rahu-border" aria-hidden="true" />
              <span>Builder&apos;s log</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-veil leading-[1.08] mb-8">
              The builder&apos;s <span className="voice text-varuna">log.</span>
            </h2>
            <p className="text-saturn leading-relaxed mb-8">
              Experiments, development notes, lessons, failures and what
              happened behind the scenes. Entries come from the work itself, so
              this only grows when something actually happens.
            </p>
            <div className="flex flex-wrap lg:flex-col gap-2 lg:gap-1" role="group" aria-label="Filter entries by category">
              {[['all', 'All entries', entries.length], ...Object.entries(categories).map(([k, c]) => [k, c.label, count(k)])].map(
                ([key, label, n]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={filter === key}
                    onClick={() => setFilter(key)}
                    className={`flex items-center justify-between gap-6 text-left px-3 py-2 border lg:border-0 lg:border-l transition-colors duration-200 ${
                      filter === key ? 'border-varuna text-veil' : 'border-rahu-border text-saturn hover:text-veil'
                    }`}
                  >
                    <span className="text-sm flex items-center gap-2.5">
                      {key !== 'all' && (
                        <span className={`w-1.5 h-1.5 rounded-full bg-current ${CATEGORY_TONE[key]}`} aria-hidden="true" />
                      )}
                      {label}
                    </span>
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

        <div className="lg:col-span-8" aria-live="polite">
          {shown.length === 0 ? (
            <div className="panel p-8 lg:p-10">
              <p className="label mb-3">{categories[filter].label} · 00 entries</p>
              <p className="text-xl font-light text-veil mb-2">Nothing filed here yet.</p>
              <p className="text-saturn leading-relaxed max-w-lg">
                {categories[filter].note} This shelf is reserved, and it fills
                only with work that actually happened.
              </p>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-4 px-1 pb-3 font-mono text-[0.68rem] text-saturn-dim" aria-hidden="true">
                <span className="flex items-center gap-2">
                  <span className="text-varuna"><span className="pulse-dot" /></span>
                  builders.log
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

export default BuildersLog
