import React from 'react'
import Reveal from './Reveal'
import Blueprint from './Blueprint'
import { EMAIL, SOCIAL, AIFORTESS_URL } from '../data/site'

// Who this is for. No services, no offers: just people worth talking to.
const audiences = [
  ['Founders', 'Building with AI agents and wondering what they should be allowed to do.'],
  ['Developers', 'Working on security tooling, agent infrastructure or anything in Go, Python or TypeScript.'],
  ['Indie game creators', 'Making isometric worlds, Godot projects, or games that teach something real.'],
  ['Cybersecurity professionals', 'Thinking about AI red teaming, governance or how to make security work less manual.'],
  ['Potential collaborators', 'With an idea that sits somewhere between security, AI and play.'],
]

const Contact = () => (
  <section id="contact" className="relative px-6 lg:px-10 py-28 lg:py-40 border-t border-rahu-border overflow-hidden scroll-mt-16">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
      <Blueprint className="lg:col-span-7" tag="export / contact">
        <div className="label flex items-center gap-4 mb-6">
          <span className="text-varuna">05</span>
          <span className="h-px w-10 bg-rahu-border" aria-hidden="true" />
          <span>Open channel</span>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-veil leading-[1.08] mb-10">
          Have an interesting idea?{' '}
          <span className="voice text-varuna">Let&apos;s build something.</span>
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
          <a href={SOCIAL.twitter} target="_blank" rel="noopener noreferrer" className="link-arrow">Twitter / X <span aria-hidden="true">↗</span></a>
          <a href={AIFORTESS_URL} target="_blank" rel="noopener noreferrer" className="link-arrow">AIFortess <span aria-hidden="true">↗</span></a>
        </div>
      </Blueprint>

      <Reveal className="lg:col-span-5 lg:pt-20" delay={0.08}>
        <p className="label mb-6">Especially if you&apos;re one of these</p>
        <ul className="border-t border-rahu-border">
          {audiences.map(([who, why]) => (
            <li key={who} className="py-4 border-b border-rahu-border">
              <p className="text-veil">{who}</p>
              <p className="text-sm text-saturn leading-relaxed mt-0.5">{why}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
)

export default Contact
