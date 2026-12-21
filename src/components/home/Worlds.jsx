import React from 'react'
import Reveal from '../Reveal'
import SpriteStrip from '../games/SpriteStrip'
import { Link } from '../../router'
import { sprites } from '../../data/games'
import { AIFORTESS_URL } from '../../data/site'

/*
 * The two worlds, side by side and the same size. World 01 speaks the lab's
 * language (cold light, blueprint grid, mono); World 02 the game's (firelight,
 * ash ground, serif). Neither is the "main" one.
 */

const security = {
  index: 'World 01',
  name: 'Cybersecurity',
  heading: ['Breaking things. Securing things. Building ', 'better systems.'],
  body: 'Building cybersecurity products, AI security tools, automation systems and infrastructure that solve real-world problems.',
  items: [
    { name: 'AIFortess', note: 'My company: AI agents for security work, approved by the people accountable for it.', href: AIFORTESS_URL, external: true },
    { name: 'Fortess Files', note: 'A browser game where you break an AI system first, then defend it.', href: '/security#fortess' },
    { name: 'AI security experiments', note: 'Vertias: deciding, call by call, what an AI agent is allowed to do.', href: '/security#vertias' },
    { name: 'Security automation & agent infrastructure', note: 'An MCP server that hands agents 48 cloud tools, and a Kubernetes misconfiguration scanner.', href: '/security#experiments' },
  ],
  cta: { label: 'Explore security projects', to: '/security' },
}

const games = {
  index: 'World 02',
  name: 'Game development',
  heading: ['Building worlds worth getting ', 'lost in.'],
  body: 'Exploring indie game development, interactive storytelling, game mechanics and immersive experiences.',
  items: [
    { name: 'Saanp Seedhi: Luck & Choice', note: 'Snakes and ladders with two dice and a choice, online with friends. Out now on the App Store and in the browser.', href: '/games#saanp-seedhi' },
    { name: 'Thela Hustle', note: 'A street-hawker game from Rampur to Old Delhi, newly redrawn. Out now, free to play in the browser.', href: '/games#thela-hustle' },
    { name: 'Aghori: The Path Beyond', note: 'An isometric 2D RPG set on a cremation ground at night. Chapter One has a first playable build.', href: '/games' },
    { name: 'Godot experiments', note: 'One test map running on three art sets, and a shader that blends the ground into one surface.', href: '/games#prototypes' },
    { name: 'Game prototypes', note: 'Turn-based battles with elements, focus and spirits you can bind.', href: '/games#combat' },
    { name: 'Character design & sprites', note: 'The Aghori in eight directions, his battle poses, and four enemies.', href: '/games#characters' },
    { name: 'Mechanics & world-building', note: 'Lore tablets, Ashen Fragments and a shrine lamp to light.', href: '/games#world' },
  ],
  cta: { label: 'Explore games', to: '/games' },
}

const ItemLink = ({ item, className, children }) =>
  item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link to={item.href} className={className}>
      {children}
    </Link>
  )

// World 01 vignette: three signals cross a policy gate.
const LabVignette = () => (
  <div className="relative h-44 sm:h-52 overflow-hidden border-b border-rahu-border bg-rahu-void/60" aria-hidden="true">
    <div className="absolute inset-0 blueprint-grid opacity-90" />
    <div className="absolute inset-x-8 inset-y-0 flex flex-col justify-center gap-10">
      {['lane-allow', 'lane-hold', 'lane-block'].map((lane, i) => (
        <div key={lane} className="relative h-px bg-varuna/20">
          <span className={`lane-dot ${lane}`} style={{ animationDelay: `${i * -1.3}s` }} />
        </div>
      ))}
    </div>
    {/* The gate. */}
    <div className="absolute left-1/2 top-6 bottom-6 -translate-x-1/2 w-10 border border-varuna/50 bg-varuna/5">
      <span className="absolute -top-5 left-1/2 -translate-x-1/2 font-mono text-[0.6rem] tracking-[0.14em] text-varuna/80 whitespace-nowrap">
        policy
      </span>
    </div>
    <div className="absolute bottom-3 right-4 flex gap-4 font-mono text-[0.6rem] tracking-[0.14em] uppercase text-saturn-dim">
      <span className="text-varuna">allow</span>
      <span className="text-signal">escalate</span>
      <span className="text-alarm">block</span>
    </div>
  </div>
)

// World 02 vignette: the Aghori crosses the ash ground past the dhuni.
const EMBERS = [
  [52, 0, 8],
  [55, 0.7, -6],
  [57, 1.5, 12],
  [53, 2.2, -10],
  [56, 2.9, 4],
]

const FireVignette = () => (
  <div
    className="relative h-44 sm:h-52 overflow-hidden border-b border-ash-border"
    style={{ '--lane': '100%' }}
    aria-hidden="true"
  >
    <div
      className="absolute inset-0 opacity-50"
      style={{ backgroundImage: 'url(/builds/aghori/v11/ground_stone.png)', backgroundSize: '256px 128px' }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-ash-void via-ash-void/50 to-ash-void/90" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_70%_at_55%_80%,rgba(232,130,58,0.28),transparent_70%)]" />
    <img
      src="/builds/aghori/v11/prop_dhuni_fire.png"
      alt=""
      className="absolute bottom-5 left-[55%] -translate-x-1/2 w-[92px]"
    />
    {EMBERS.map(([left, delay, dx]) => (
      <span
        key={delay}
        className="ember-rise"
        style={{ left: `${left}%`, bottom: '74px', animationDelay: `${delay}s`, '--dx': `${dx}px` }}
      />
    ))}
    <div className="absolute bottom-3 inset-x-0">
      <div className="walk-across">
        <SpriteStrip sprite={sprites.walkE} scale={1} />
      </div>
    </div>
  </div>
)

const World = ({ world, tone }) => {
  const fire = tone === 'fire'
  return (
    <article
      className={`flex flex-col h-full ${fire ? 'hearth bg-ash-void' : 'panel'}`}
      aria-labelledby={`world-${tone}`}
    >
      {fire ? <FireVignette /> : <LabVignette />}
      <div className="flex flex-col flex-1 p-7 lg:p-10">
        <p className={fire ? 'rune !text-ember mb-5' : 'label !text-varuna mb-5'}>
          {world.index} · {world.name}
        </p>
        <h3
          id={`world-${tone}`}
          className={
            fire
              ? 'font-serif text-[2.1rem] lg:text-[2.75rem] leading-[1.08] text-bone mb-5'
              : 'text-[1.9rem] lg:text-[2.4rem] font-light leading-[1.12] text-veil mb-5'
          }
        >
          {world.heading[0]}
          <span className={fire ? 'italic text-ember-bright' : 'voice text-varuna'}>{world.heading[1]}</span>
        </h3>
        <p className={`text-base leading-relaxed mb-8 ${fire ? 'text-bone/70' : 'text-saturn'}`}>{world.body}</p>

        <ul className={`border-t mb-10 ${fire ? 'border-ash-border' : 'border-rahu-border'}`}>
          {world.items.map((item) => (
            <li key={item.name} className={`border-b ${fire ? 'border-ash-border' : 'border-rahu-border'}`}>
              <ItemLink
                item={item}
                className={`group grid grid-cols-[1fr_auto] gap-x-4 py-4 transition-colors duration-200 ${
                  fire ? 'hover:bg-ash-raise/60' : 'hover:bg-rahu-hover/60'
                }`}
              >
                <span>
                  <span className={`block ${fire ? 'text-bone' : 'text-veil'}`}>{item.name}</span>
                  <span className={`block text-sm mt-0.5 ${fire ? 'text-bone/55' : 'text-saturn-dim'}`}>{item.note}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`self-center transition-transform duration-200 group-hover:translate-x-1 ${fire ? 'text-ember' : 'text-varuna'}`}
                >
                  {item.external ? '↗' : '→'}
                </span>
              </ItemLink>
            </li>
          ))}
        </ul>

        <Link
          to={world.cta.to}
          className={`mt-auto group inline-flex self-start items-center gap-3 px-5 py-3 border font-medium transition-colors duration-200 ${
            fire
              ? 'border-ember/60 text-ember-bright hover:bg-ember hover:text-ash-void'
              : 'border-varuna/60 text-varuna hover:bg-varuna hover:text-rahu-void'
          }`}
        >
          {world.cta.label}
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  )
}

const Worlds = () => (
  <section id="worlds" className="relative px-6 lg:px-10 py-28 lg:py-36">
    <div className="max-w-7xl mx-auto">
      <Reveal className="max-w-3xl mb-14 lg:mb-20">
        <div className="label flex items-center gap-4 mb-6">
          <span className="text-varuna">01</span>
          <span className="h-px w-10 bg-rahu-border" aria-hidden="true" />
          <span>Two worlds</span>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-veil leading-[1.08]">
          I don&apos;t pick <span className="voice text-varuna">one.</span>
        </h2>
        <p className="mt-6 text-lg text-saturn leading-relaxed">
          Some weeks I&apos;m building security products and AI agent
          infrastructure. Others, I&apos;m building a game. Both get the same
          care, and each makes me better at the other.
        </p>
      </Reveal>
      <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
        <Reveal className="h-full">
          <World world={security} tone="lab" />
        </Reveal>
        <Reveal className="h-full" delay={0.08}>
          <World world={games} tone="fire" />
        </Reveal>
      </div>
    </div>
  </section>
)

export default Worlds
