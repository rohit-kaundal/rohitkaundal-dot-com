import React from 'react'
import Reveal from '../Reveal'
import Blueprint from '../Blueprint'
import { Link } from '../../router'
import { phases } from '../../data/evolution'

const About = () => (
  <section id="about" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-rahu-border scroll-mt-16">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
      <div className="lg:col-span-7">
        <Blueprint tag="about / rohit">
          <div className="label flex items-center gap-4 mb-6">
            <span className="text-varuna">04</span>
            <span className="h-px w-10 bg-rahu-border" aria-hidden="true" />
            <span>About</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-veil leading-[1.08] mb-12">
            <span className="voice text-varuna">Curiosity</span> has always been my operating system.
          </h2>
        </Blueprint>
        <Reveal className="space-y-6 text-lg lg:text-xl font-light text-veil/85 leading-relaxed max-w-2xl">
          <p>
            I&apos;m Rohit, an independent technology builder with a background in
            cybersecurity, cloud infrastructure, offensive security and software
            engineering.
          </p>
          <p>
            Over the years, I&apos;ve worked across different areas of technology,
            from offensive and defensive security to cloud architecture and AI.
          </p>
          <p>Today, I&apos;m exploring a different approach: building things independently.</p>
          <p>
            <span className="text-varuna">Cybersecurity</span> allows me to solve
            complex technical problems and create tools that protect systems.
          </p>
          <p>
            <span className="text-ember-bright">Game development</span> allows me to
            explore creativity, storytelling and interactive experiences.
          </p>
          <p className="text-veil">
            I enjoy both. And I don&apos;t believe I need to choose between them.
          </p>
        </Reveal>
      </div>

      {/* The road here, one word per phase. Details live on the security page. */}
      <Reveal className="lg:col-span-5 lg:pt-28" delay={0.08}>
        <p className="label mb-6">The road here</p>
        <ol className="border-l border-rahu-border">
          {phases.map((p, i) => (
            <li key={p.id} className="relative pl-6 pb-7 last:pb-0">
              <span
                className={`absolute -left-[4px] top-2 w-[7px] h-[7px] rounded-full border ${
                  i === phases.length - 1 ? 'bg-varuna border-varuna' : 'bg-rahu-void border-saturn-dim'
                }`}
                aria-hidden="true"
              />
              <p className="font-mono text-xs text-saturn-dim">{p.years}</p>
              <p className="text-xl font-light text-veil">{p.word}</p>
              <p className="text-sm text-saturn">{p.title}</p>
            </li>
          ))}
          <li className="relative pl-6 pt-2">
            <span className="absolute -left-[4px] top-4 w-[7px] h-[7px] rounded-full bg-ember border border-ember" aria-hidden="true" />
            <p className="font-mono text-xs text-saturn-dim">2026 — now</p>
            <p className="text-xl font-light text-veil">Worlds</p>
            <p className="text-sm text-saturn">Building games alongside the security work</p>
          </li>
        </ol>
        <Link to="/security#background" className="link-arrow mt-10 text-sm">
          The full story and credentials <span aria-hidden="true">→</span>
        </Link>
      </Reveal>
    </div>
  </section>
)

export default About
