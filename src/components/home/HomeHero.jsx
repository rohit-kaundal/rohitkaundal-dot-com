import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import WorldsCanvas from './WorldsCanvas'
import { Link } from '../../router'

// Capitalised aliases: the lint config cannot see lower-case JSX member usage.
const MotionP = motion.p
const MotionH1 = motion.h1
const MotionDiv = motion.div

const HomeHero = () => {
  const reduce = useReducedMotion()
  const enter = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.21, 0.6, 0.35, 1] },
        }

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden">
      {/* Firelight on the left of the board, lab light on the right. */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_58%_62%,rgba(232,130,58,0.10),transparent_70%)]" />
        <div className="absolute inset-0 blueprint-grid opacity-60 lg:left-[55%]" />
      </div>

      <MotionDiv
        className="absolute inset-x-0 top-[34%] bottom-0 lg:top-[4%] lg:bottom-[4%] lg:left-[44%] opacity-60 lg:opacity-100"
        {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.4, delay: 0.3 } })}
      >
        <WorldsCanvas />
        {/* Editor tags naming each half of the board. */}
        <div className="hidden lg:flex absolute inset-x-[10%] top-[12%] justify-between font-mono text-[0.625rem] tracking-[0.14em] pointer-events-none" aria-hidden="true">
          <span className="text-ember/80">world / smashan-bhoomi</span>
          <span className="text-varuna/80">lattice / policy-core</span>
        </div>
      </MotionDiv>
      <div className="hero-veil hero-veil--narrow pointer-events-none absolute inset-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 min-h-[100svh] flex flex-col justify-end lg:justify-center pt-32 pb-14 pointer-events-none">
        <div className="max-w-2xl pointer-events-auto">
          <MotionP className="label flex items-center gap-3 mb-8" {...enter(0)}>
            <span className="text-varuna"><span className="pulse-dot" /></span>
            Rohit Kaundal · Independent technology builder
          </MotionP>

          <MotionH1
            className="text-[2.5rem] leading-[1.06] sm:text-6xl lg:text-[4.3rem] font-light text-veil mb-8"
            {...enter(0.08)}
          >
            I build things at the intersection of technology and{' '}
            <span className="voice text-ember-bright">creativity.</span>
          </MotionH1>

          <MotionP className="text-lg lg:text-xl text-veil/80 leading-relaxed max-w-xl mb-10" {...enter(0.16)}>
            Independent technology builder exploring cybersecurity, AI and indie
            game development. Building products, experimenting with ideas and
            occasionally creating entirely new worlds.
          </MotionP>

          <MotionDiv className="flex flex-wrap items-center gap-x-8 gap-y-4" {...enter(0.24)}>
            <Link
              to="/#building"
              className="group inline-flex items-center gap-3 px-6 py-3 bg-varuna text-rahu-void font-medium hover:bg-varuna-bright transition-colors duration-200"
            >
              Explore what I&apos;m building
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
            </Link>
            <Link to="/#contact" className="link-arrow">
              Get in touch <span aria-hidden="true">→</span>
            </Link>
          </MotionDiv>
        </div>

        <MotionDiv
          className="pointer-events-auto mt-14 lg:mt-0 lg:absolute lg:bottom-10 lg:right-10 lg:text-right max-w-xs lg:max-w-sm"
          {...enter(0.5)}
        >
          <ul className="flex lg:justify-end gap-5 mb-2 flex-wrap" aria-label="What you are looking at">
            <li className="label flex items-center gap-2 !tracking-[0.14em]">
              <span className="w-1.5 h-1.5 rounded-full bg-ember" aria-hidden="true" />
              a game world
            </li>
            <li className="label flex items-center gap-2 !tracking-[0.14em]">
              <span className="w-1.5 h-1.5 rounded-full bg-varuna" aria-hidden="true" />
              a security system
            </li>
          </ul>
          <p className="text-xs text-saturn-dim leading-relaxed">
            Same grid, two worlds. The left half is drawn with real tiles and
            sprites from my game; the right half is the kind of policy lattice
            I build for AI agents.
          </p>
        </MotionDiv>
      </div>
    </section>
  )
}

export default HomeHero
