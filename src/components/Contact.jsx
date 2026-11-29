import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from './Reveal'
import Blueprint from './Blueprint'
import { EMAIL, SOCIAL, AIFORTESS_URL } from '../data/site'

const reasons = [
  'You are building with AI agents and want to talk about what they should be allowed to do.',
  'You want to be an early user or design partner for Vertias or Assessor.',
  'You are working on security tooling and want to compare notes or collaborate.',
  'You want a technical talk on AI security, agent authorization or governance that isn’t a sales pitch.',
]

// Capitalised aliases: the lint config cannot see lower-case JSX member usage.
const MotionOl = motion.ol
const MotionLi = motion.li

// The site's story as a pipeline: design the system, build it, defend it, then
// ship. Contact is the last step, so the stages tick over as it comes into view.
const STAGES = ['Design', 'Build', 'Defend', 'Ship']

const Pipeline = () => {
  const reduce = useReducedMotion()
  const motionProps = reduce
    ? {}
    : { initial: 'off', whileInView: 'on', viewport: { once: true, margin: '-80px' }, variants: { on: { transition: { staggerChildren: 0.28 } } } }
  return (
    <MotionOl className="flex flex-wrap items-center gap-2 mb-10 font-mono text-[0.68rem] tracking-[0.14em] uppercase" aria-label="Pipeline" {...motionProps}>
      {STAGES.map((stage, i) => {
        const last = i === STAGES.length - 1
        return (
          <MotionLi
            key={stage}
            className="flex items-center gap-2"
            variants={reduce ? undefined : { off: { opacity: 0.25 }, on: { opacity: 1 } }}
          >
            <span
              className={`px-2.5 py-1 border ${last ? 'border-varuna bg-varuna text-rahu-void' : 'border-rahu-border text-saturn'}`}
            >
              {last ? '▶ ' : '✓ '}
              {stage}
            </span>
            {!last && <span className="text-saturn-dim" aria-hidden="true">→</span>}
          </MotionLi>
        )
      })}
    </MotionOl>
  )
}

const Contact = () => (
  <section id="contact" className="relative px-6 lg:px-10 py-28 lg:py-40 border-t border-rahu-border overflow-hidden">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
      <Blueprint className="lg:col-span-7" tag="export / contact">
        <Pipeline />
        <div className="label flex items-center gap-4 mb-6">
          <span className="text-varuna">05</span>
          <span className="h-px w-10 bg-rahu-border" aria-hidden="true" />
          <span>Open channel</span>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-veil leading-[1.08] mb-10">
          Building something at the edge of AI and security?{' '}
          <span className="voice text-varuna">Write to me.</span>
        </h2>
        <a
          href={`mailto:${EMAIL}`}
          className="group inline-flex items-baseline gap-4 text-2xl sm:text-3xl lg:text-4xl font-light text-varuna hover:text-varuna-bright transition-colors duration-200 break-all"
        >
          {EMAIL}
          <span aria-hidden="true" className="text-xl transition-transform duration-200 group-hover:translate-x-1">→</span>
        </a>
        <p className="mt-5 text-saturn">It reaches me directly. No form, no assistant.</p>

        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="link-arrow">GitHub <span aria-hidden="true">↗</span></a>
          <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="link-arrow">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href={AIFORTESS_URL} target="_blank" rel="noopener noreferrer" className="link-arrow">AIFortess <span aria-hidden="true">↗</span></a>
        </div>
      </Blueprint>

      <Reveal className="lg:col-span-5 lg:pt-20" delay={0.08}>
        <p className="label mb-6">Good reasons to get in touch</p>
        <ul className="space-y-5">
          {reasons.map((r, i) => (
            <li key={r} className="flex gap-4 text-saturn leading-relaxed">
              <span className="font-mono text-xs text-varuna/70 pt-1.5">{String(i + 1).padStart(2, '0')}</span>
              {r}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
)

export default Contact
