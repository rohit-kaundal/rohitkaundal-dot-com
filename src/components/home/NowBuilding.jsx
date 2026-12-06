import React from 'react'
import Reveal from '../Reveal'
import SpriteStrip from '../games/SpriteStrip'
import { Link } from '../../router'
import { projects } from '../../data/projects'
import { aghori, sprites } from '../../data/games'
import { AIFORTESS_URL } from '../../data/site'

/*
 * "Currently building": the four things on the bench right now, as an
 * editorial index. Statuses come from the data files; nothing here adds a
 * date, metric or milestone the projects don't already state.
 */

const byId = Object.fromEntries(projects.map((p) => [p.id, p]))

const TONE = {
  live: '!text-varuna',
  build: '!text-signal',
  game: '!text-ember',
}

const rows = [
  {
    id: 'aifortess',
    name: 'AIFortess',
    kind: 'Cybersecurity product ecosystem',
    status: { label: 'Active · Dubai', tone: 'live' },
    body: 'The company I founded in December 2025. It builds AI agents that do cybersecurity work, approved by the people accountable for it, alongside Assessor for ISO/IEC 42001 audits and Fortess Files.',
    link: { label: 'aifortess.com', href: AIFORTESS_URL, external: true },
    asset: 'ecosystem',
  },
  {
    id: 'fortess',
    name: 'Fortess Files',
    kind: 'Interactive AI security learning game',
    status: { label: byId.fortess.status.label, tone: 'live' },
    body: byId.fortess.oneLiner,
    link: { label: 'Play it', href: 'https://fortessfiles.app', external: true },
    more: { label: 'In the security lab', to: '/security#fortess' },
    asset: 'floors',
  },
  {
    id: 'aghori',
    name: 'Aghori: The Path Beyond',
    kind: 'Indie RPG',
    status: { label: aghori.status.label, tone: 'game' },
    body: 'An isometric 2D adventure on a cremation ground at night. Mission one, turn-based battles, saving and a fully synthesized soundtrack are in; items and a party are next.',
    link: { label: 'See the game', to: '/games' },
    asset: 'aghori',
  },
  {
    id: 'experiments',
    name: 'Experimental AI projects',
    kind: 'Research and prototypes',
    status: { label: 'Ongoing', tone: 'build' },
    body: 'Vertias, an authorization layer for AI agents (in build, launch by Feb 2027). Hacker Cam, a computer-vision virtual camera. An MCP server for cloud infrastructure. Handler, a local-first day planner.',
    link: { label: 'See the experiments', to: '/security#experiments' },
    asset: 'hackercam',
  },
]

const Asset = ({ kind }) => {
  if (kind === 'aghori') {
    return (
      <div className="relative h-full min-h-[11rem] overflow-hidden bg-ash-void border border-ash-border flex items-end justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_85%,rgba(232,130,58,0.25),transparent_70%)]" aria-hidden="true" />
        <SpriteStrip sprite={sprites.idleS} scale={1.3} label="The Aghori, idle animation from the game" className="relative mb-2" />
      </div>
    )
  }
  if (kind === 'hackercam') {
    return (
      <img
        src="/builds/hackercam/matrix.jpg"
        alt="A frame from Hacker Cam: matrix-rain effect behind the person on camera"
        loading="lazy"
        className="w-full h-full min-h-[11rem] object-cover border border-rahu-border"
      />
    )
  }
  if (kind === 'floors') {
    return (
      <ol className="h-full min-h-[11rem] border border-rahu-border bg-rahu-abyss/60 p-4 font-mono text-[0.68rem] flex flex-col justify-center gap-1.5">
        {byId.fortess.topics.slice(0, 5).map(([topic, floor]) => (
          <li key={topic} className="flex justify-between gap-3">
            <span className="text-saturn-dim">{floor.replace('Floor ', 'F')}</span>
            <span className="text-veil/80 text-right">{topic}</span>
          </li>
        ))}
        <li className="flex justify-between gap-3 pt-1.5 mt-1 border-t border-rahu-border">
          <span className="text-saturn-dim">+12</span>
          <span className="text-varuna text-right">more incidents</span>
        </li>
      </ol>
    )
  }
  return (
    <ul className="h-full min-h-[11rem] border border-rahu-border bg-rahu-abyss/60 p-4 font-mono text-[0.68rem] flex flex-col justify-center gap-2">
      {['Security agents', 'Assessor · ISO/IEC 42001', 'Vertias AI', 'Fortess Files'].map((p, i) => (
        <li key={p} className="flex items-center gap-2.5 text-veil/80">
          <span className="text-varuna/70" aria-hidden="true">{i === 3 ? '└─' : '├─'}</span>
          {p}
        </li>
      ))}
    </ul>
  )
}

const RowLink = ({ link }) =>
  link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="link-arrow">
      {link.label} <span aria-hidden="true">↗</span>
    </a>
  ) : (
    <Link to={link.to} className="link-arrow">
      {link.label} <span aria-hidden="true">→</span>
    </Link>
  )

const NowBuilding = () => (
  <section id="building" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-rahu-border scroll-mt-16">
    <div className="max-w-7xl mx-auto">
      <Reveal className="grid lg:grid-cols-12 gap-6 mb-14 lg:mb-20 items-end">
        <div className="lg:col-span-7">
          <div className="label flex items-center gap-4 mb-6">
            <span className="text-varuna">02</span>
            <span className="h-px w-10 bg-rahu-border" aria-hidden="true" />
            <span>On the bench</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-veil leading-[1.08]">
            Currently <span className="voice text-varuna">building.</span>
          </h2>
        </div>
        <p className="lg:col-span-5 text-saturn leading-relaxed">
          Four things I&apos;m working on right now, with where each one
          actually stands.
        </p>
      </Reveal>

      <ol className="border-t border-rahu-border">
        {rows.map((row, i) => (
          <Reveal as="li" key={row.id} className="border-b border-rahu-border py-10 lg:py-12">
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
              <div className="lg:col-span-1 font-mono text-sm text-saturn-dim pt-1">{String(i + 1).padStart(2, '0')}</div>
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <h3 className="text-3xl lg:text-4xl font-light text-veil">{row.name}</h3>
                  <span className={`label inline-flex items-center gap-2 ${TONE[row.status.tone]}`}>
                    <span className="pulse-dot" aria-hidden="true" />
                    {row.status.label}
                  </span>
                </div>
                <p className="label">{row.kind}</p>
                <p className="text-saturn leading-relaxed max-w-2xl">{row.body}</p>
                <div className="flex flex-wrap gap-x-7 gap-y-2 pt-1">
                  <RowLink link={row.link} />
                  {row.more && <RowLink link={row.more} />}
                </div>
              </div>
              <div className="lg:col-span-4">
                <Asset kind={row.asset} />
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
)

export default NowBuilding
