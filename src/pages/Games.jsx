import React, { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Reveal from '../components/Reveal'
import SpriteStrip from '../components/games/SpriteStrip'
import Bestiary from '../components/games/Bestiary'
import ThelaNumbers from '../components/games/ThelaNumbers'
import { Link } from '../router'
import { aghori, moves, elements, bestiary, poses, props, sprites, progress, prototypes, saanpSeedhi, thelaHustle } from '../data/games'

/*
 * /games: World 02. A one-person indie studio page. Its own light (the dhuni
 * at night), its own type (serif headlines, rune labels), no blueprint
 * wireframes. Everything shown is real art and real data from the game.
 */

// Capitalised aliases: the lint config cannot see lower-case JSX member usage.
const MotionDiv = motion.div
const MotionH1 = motion.h1
const MotionP = motion.p

const EMBERS = Array.from({ length: 14 }, (_, i) => ({
  left: 44 + ((i * 37) % 22),
  delay: (i * 0.53) % 3.6,
  dx: ((i * 13) % 30) - 15,
  bottom: 30 + ((i * 7) % 12),
}))

const Heading = ({ index, eyebrow, children, lede, className = '' }) => (
  <Reveal className={`mb-14 lg:mb-20 max-w-3xl ${className}`}>
    <div className="rune flex items-center gap-4 mb-6">
      <span className="text-ember">{index}</span>
      <span className="h-px w-10 bg-ash-border" aria-hidden="true" />
      <span>{eyebrow}</span>
    </div>
    <h2 className="font-serif text-[2.6rem] sm:text-6xl lg:text-[4.2rem] leading-[1.02] text-bone">{children}</h2>
    {lede && <p className="mt-6 text-lg text-bone/60 leading-relaxed">{lede}</p>}
  </Reveal>
)

const GamesHero = () => {
  const reduce = useReducedMotion()
  const enter = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.21, 0.6, 0.35, 1] },
        }
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* Night sky, firelight from below, the ground at the bottom. */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_70%_78%,rgba(232,130,58,0.22),transparent_70%)]" />
        <div
          className="absolute inset-x-0 bottom-0 h-[38%] opacity-30"
          style={{
            backgroundImage: 'url(/builds/aghori/v11/ground_stone.png)',
            backgroundSize: '384px 192px',
            maskImage: 'linear-gradient(to top, #000 10%, transparent)',
            WebkitMaskImage: 'linear-gradient(to top, #000 10%, transparent)',
          }}
        />
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            className="absolute w-px h-px bg-bone rounded-full"
            style={{ left: `${(i * 53) % 100}%`, top: `${(i * 29) % 55}%`, opacity: 0.15 + ((i * 7) % 10) / 25 }}
          />
        ))}
      </div>

      {/* The Aghori at the dhuni. */}
      <MotionDiv
        className="absolute right-[4%] lg:right-[9%] bottom-[12%] lg:bottom-[14%] flex items-end gap-2 sm:gap-6 opacity-50 sm:opacity-100"
        {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 1.6, delay: 0.4 } })}
      >
        <SpriteStrip sprite={sprites.idleS} scale={2.4} label="The Aghori standing by the fire" />
        <div className="relative">
          <img src="/builds/aghori/v11/prop_dhuni_fire.png" alt="" className="w-[170px] sm:w-[220px]" />
          {EMBERS.map((e, i) => (
            <span
              key={i}
              className="ember-rise"
              style={{ left: `${e.left}%`, bottom: `${e.bottom}%`, animationDelay: `${e.delay}s`, '--dx': `${e.dx}px` }}
            />
          ))}
        </div>
      </MotionDiv>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 min-h-[100svh] flex flex-col justify-center pt-32 pb-24">
        <div className="max-w-3xl">
          <MotionP className="rune flex items-center gap-3 mb-8" {...enter(0)}>
            <span className="text-ember"><span className="pulse-dot" /></span>
            World 02 · Indie game development
          </MotionP>
          <MotionH1 className="font-serif text-[3rem] sm:text-7xl lg:text-[6rem] leading-[0.98] text-bone mb-8" {...enter(0.08)}>
            Worlds, characters and stories that don&apos;t exist <em className="text-ember-bright">yet.</em>
          </MotionH1>
          <MotionP className="text-lg lg:text-xl text-bone/70 leading-relaxed max-w-xl mb-10" {...enter(0.16)}>
            A one-person indie studio. Right now that means{' '}
            <span className="text-bone">Saanp Seedhi</span>, snakes and
            ladders with a choice, and{' '}
            <span className="text-bone">Thela Hustle</span>, a street-hawker
            game, both out now, and{' '}
            <span className="text-bone">Aghori: The Path Beyond</span>, a 2D
            RPG set on a cremation ground at night, still in the making.
          </MotionP>
          <MotionDiv className="flex flex-wrap items-center gap-x-8 gap-y-4" {...enter(0.24)}>
            <a
              href="#aghori"
              className="group inline-flex items-center gap-3 px-6 py-3 bg-ember text-ash-void font-medium hover:bg-ember-bright transition-colors duration-200"
            >
              Enter Smashan Bhoomi
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
            </a>
            <a href="#teaser" className="inline-flex items-center gap-2 text-ember-bright hover:text-bone transition-colors duration-200">
              Watch the teaser <span aria-hidden="true">▶</span>
            </a>
            <a href="#saanp-seedhi" className="inline-flex items-center gap-2 text-ember-bright hover:text-bone transition-colors duration-200">
              Play a game now <span aria-hidden="true">↓</span>
            </a>
          </MotionDiv>
        </div>
      </div>
    </section>
  )
}

const StoneTablet = () => (
  <figure className="hearth p-7 lg:p-9">
    <p className="rune mb-5">Found in the courtyard · stone tablet</p>
    <p className="text-bone/60 mb-4">{aghori.lore.tablet[0]}</p>
    {aghori.lore.tablet.slice(1).map((line) => (
      <p key={line} className="font-serif italic text-2xl lg:text-[1.75rem] leading-snug text-bone mb-3">
        {line}
      </p>
    ))}
  </figure>
)

const Mission = () => (
  <div className="hearth p-7 lg:p-9">
    <p className="rune !text-ember mb-3">Mission 1</p>
    <p className="font-serif text-3xl text-bone mb-2">{aghori.mission.title}</p>
    <p className="text-bone/60 mb-6">{aghori.mission.brief}</p>
    <ol className="space-y-3">
      {aghori.mission.steps.map((s, i) => (
        <li key={s} className="flex items-center gap-4 text-bone/85">
          <span className="w-6 h-6 grid place-items-center border border-ember/50 font-mono text-[0.68rem] text-ember">{i + 1}</span>
          {s}
        </li>
      ))}
    </ol>
    <p className="mt-6 pt-5 border-t border-ash-border font-serif italic text-bone/70">{aghori.lore.completion}</p>
  </div>
)

const Matchups = () => {
  const [pick, setPick] = useState('agni')
  const foes = bestiary.map((b) => ({ name: b.name, element: b.element }))
  const mult = (el, foe) => (elements[el]?.vs[foe.element] ?? 1)
  return (
    <div className="hearth p-6 lg:p-8">
      <p className="rune mb-5">Element chart · pick a move</p>
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Choose a move">
        {moves
          .filter((m) => m.element !== 'ward')
          .map((m) => {
            const key = m.element || 'none'
            return (
              <button
                key={m.name}
                type="button"
                aria-pressed={pick === key}
                onClick={() => setPick(key)}
                className={`px-3 py-1.5 border text-sm transition-colors duration-200 ${
                  pick === key ? 'border-ember bg-ember/15 text-bone' : 'border-ash-border text-bone/60 hover:text-bone'
                }`}
              >
                {m.name}
              </button>
            )
          })}
      </div>
      <ul className="space-y-2.5" aria-live="polite">
        {foes.map((f) => {
          const m = mult(pick, f)
          const tone = m > 1 ? 'bg-ember' : m < 1 ? 'bg-bone/25' : 'bg-bone/50'
          return (
            <li key={f.name} className="grid grid-cols-[9.5rem_1fr_3.5rem] items-center gap-4 text-sm">
              <span className="text-bone/80">{f.name}</span>
              <span className="h-1.5 bg-ash-border relative overflow-hidden" aria-hidden="true">
                <span className={`absolute inset-y-0 left-0 transition-[width] duration-500 ${tone}`} style={{ width: `${(m / 1.5) * 100}%` }} />
              </span>
              <span className={`font-mono text-xs tabular-nums text-right ${m > 1 ? 'text-ember-bright' : 'text-bone/60'}`}>×{m}</span>
            </li>
          )
        })}
      </ul>
      <p className="mt-5 text-xs text-bone/45">
        Damage multipliers straight from the game&apos;s battle rules. Fire burns
        away illusions; sacred sound cracks stone.
      </p>
    </div>
  )
}

const STATE = {
  done: ['Done', 'text-ember-bright border-ember/60'],
  partial: ['Partly', 'text-signal border-signal/50'],
  next: ['Next', 'text-bone/50 border-ash-border'],
}

const Prototype = ({ p, open, onToggle }) => (
  <li className="border-b border-ash-border">
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={`proto-${p.id}`}
      className="w-full grid grid-cols-[1fr_auto] sm:grid-cols-[12rem_1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 text-left group"
    >
      <span className="rune !text-ember/90 order-2 sm:order-1 col-span-2 sm:col-span-1">{p.tag}</span>
      <span className="font-serif text-2xl lg:text-3xl text-bone group-hover:text-ember-bright transition-colors duration-200 order-1 sm:order-2">
        {p.title}
      </span>
      <span className="font-mono text-ember order-1 sm:order-3" aria-hidden="true">{open ? '−' : '+'}</span>
    </button>
    {open && (
      <div id={`proto-${p.id}`} className="grid lg:grid-cols-12 gap-8 pb-10">
        <div className="lg:col-span-6 lg:col-start-1 sm:pl-[13.5rem] lg:pl-0">
          <p className="text-bone/70 leading-relaxed mb-5">{p.body}</p>
          <ul className="flex flex-wrap gap-2 mb-5">
            {p.detail.map((d) => (
              <li key={d} className="font-mono text-[0.68rem] text-bone/60 border border-ash-border px-2 py-1">{d}</li>
            ))}
          </ul>
          {p.href && (
            <Link to={p.href} className="inline-flex items-center gap-2 text-ember-bright hover:text-bone transition-colors duration-200">
              {p.linkLabel} <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        {p.image && (
          <div className="lg:col-span-6">
            <img src={p.image} alt={`${p.title}: from the game's files`} loading="lazy" className="w-full border border-ash-border" />
          </div>
        )}
      </div>
    )}
  </li>
)

const Prototypes = () => {
  const [open, setOpen] = useState(prototypes[0].id)
  return (
    <ul className="border-t border-ash-border">
      {prototypes.map((p) => (
        <Prototype key={p.id} p={p} open={open === p.id} onToggle={() => setOpen(open === p.id ? null : p.id)} />
      ))}
    </ul>
  )
}

const Games = () => (
  <div className="bg-ash-void text-bone">
    <GamesHero />

    {/* 01 · Saanp Seedhi (released) */}
    <section id="saanp-seedhi" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-ash-border scroll-mt-16">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_40%_at_75%_30%,rgba(246,166,35,0.10),transparent_70%)]" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto">
        <Heading index="01" eyebrow={`Out now · ${saanpSeedhi.kind} · ${saanpSeedhi.engine}`}>
          Saanp Seedhi: <em className="text-ember-bright">Luck &amp; Choice.</em>
        </Heading>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16">
          <Reveal className="lg:col-span-5 space-y-6">
            <span className="rune inline-flex items-center gap-2 !text-ember-bright">
              <span className="pulse-dot" aria-hidden="true" />
              {saanpSeedhi.status.label}
            </span>
            <p className="text-xl lg:text-2xl font-light text-bone/90 leading-snug">{saanpSeedhi.pitch}</p>
            <p className="text-bone/60 leading-relaxed">{saanpSeedhi.loop}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              <a
                href={saanpSeedhi.play}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-6 py-3 bg-ember text-ash-void font-medium hover:bg-ember-bright transition-colors duration-200"
              >
                Play free in your browser
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
              <a href={saanpSeedhi.about} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ember-bright hover:text-bone transition-colors duration-200">
                About the game <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <figure className="hearth p-2">
              <img src={saanpSeedhi.cover.src} alt="Saanp Seedhi: a board of 64 squares by the river at dusk, with two dice to choose from" width="1600" height="900" className="w-full" />
              <figcaption className="px-2 pt-3 pb-1 rune !text-[0.6rem]">{saanpSeedhi.cover.caption}</figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 mb-8">
          <Reveal className="lg:col-span-7 hearth p-7 flex flex-col">
            <p className="rune mb-6">The cast · art from the game</p>
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-6 my-auto">
              {saanpSeedhi.cast.map((c) => (
                <li key={c.name} className="flex flex-col items-center text-center">
                  <img src={c.src} alt="" width="128" height="128" loading="lazy" className="w-full max-w-[9rem] h-auto" />
                  <span className="text-sm text-bone mt-2">{c.name}</span>
                  <span className="rune !text-[0.6rem]">{c.note}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="lg:col-span-5 hearth p-7" delay={0.08}>
            <p className="rune mb-5">What&apos;s in it</p>
            <ul className="space-y-2.5 mb-6">
              {saanpSeedhi.facts.map((f) => (
                <li key={f} className="flex gap-3 text-bone/80">
                  <span className="text-ember" aria-hidden="true">✦</span>
                  {f}
                </li>
              ))}
            </ul>
            <p className="rune mb-3">How it was made</p>
            <ul className="space-y-2">
              {saanpSeedhi.craft.map((f) => (
                <li key={f} className="text-sm text-bone/55 border-l border-ash-border pl-4">{f}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="grid sm:grid-cols-2 gap-6">
          {saanpSeedhi.boards.map((b) => (
            <figure key={b.src} className="hearth p-2">
              <img src={b.src} alt={`Saanp Seedhi board: ${b.caption}`} width="1600" height="900" loading="lazy" className="w-full" />
              <figcaption className="px-2 pt-3 pb-1 text-sm text-bone/60">{b.caption}</figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>

    {/* 02 · Thela Hustle (released) */}
    <section id="thela-hustle" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-ash-border scroll-mt-16">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_55%_40%_at_75%_30%,rgba(246,166,35,0.10),transparent_70%)]" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto">
        <Heading index="02" eyebrow={`Out now · ${thelaHustle.kind} · ${thelaHustle.engine}`}>
          Thela <em className="text-ember-bright">Hustle.</em>
        </Heading>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16">
          <Reveal className="lg:col-span-5 space-y-6">
            <span className="rune inline-flex items-center gap-2 !text-ember-bright">
              <span className="pulse-dot" aria-hidden="true" />
              {thelaHustle.status.label}
            </span>
            <p className="text-xl lg:text-2xl font-light text-bone/90 leading-snug">{thelaHustle.pitch}</p>
            <p className="text-bone/60 leading-relaxed">{thelaHustle.loop}</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2">
              <a
                href={thelaHustle.play}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-6 py-3 bg-ember text-ash-void font-medium hover:bg-ember-bright transition-colors duration-200"
              >
                Play free on itch.io
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>
              <a href="#thela-trailer" className="inline-flex items-center gap-2 text-ember-bright hover:text-bone transition-colors duration-200">
                Watch the trailer <span aria-hidden="true">▶</span>
              </a>
              <a href={thelaHustle.about} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-ember-bright hover:text-bone transition-colors duration-200">
                About the game <span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
          <Reveal id="thela-trailer" className="lg:col-span-7 scroll-mt-24" delay={0.08}>
            <figure className="hearth p-2">
              <video
                className="w-full aspect-video bg-black"
                controls
                preload="none"
                playsInline
                poster={thelaHustle.trailer.poster}
              >
                <source src={thelaHustle.trailer.src} type="video/mp4" />
              </video>
              <figcaption className="flex justify-between gap-4 px-2 pt-3 pb-1 rune !text-[0.6rem]">
                <span>Trailer · recorded in the game</span>
                <span className="tabular-nums">{thelaHustle.trailer.length}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal className="grid sm:grid-cols-2 gap-6 mb-16">
          {thelaHustle.screens.map((p) => (
            <figure key={p.src} className="hearth p-2">
              <img src={p.src} alt={`Thela Hustle: ${p.caption}`} width="1600" height="900" loading="lazy" className="w-full" />
              <figcaption className="px-2 pt-3 pb-1 text-sm text-bone/60">{p.caption}</figcaption>
            </figure>
          ))}
        </Reveal>

        <ThelaNumbers>
          <Reveal className="lg:col-span-5 hearth p-6 sm:p-8" delay={0.08}>
            <p className="rune mb-5">What&apos;s in it</p>
            <ul className="space-y-2.5 mb-8">
              {thelaHustle.facts.map((f) => (
                <li key={f} className="flex gap-3 text-bone/80">
                  <span className="text-ember" aria-hidden="true">✦</span>
                  {f}
                </li>
              ))}
            </ul>
            <p className="rune mb-3">How it was made</p>
            <ul className="space-y-2">
              {thelaHustle.craft.map((f) => (
                <li key={f} className="text-sm text-bone/55 border-l border-ash-border pl-4">{f}</li>
              ))}
            </ul>
          </Reveal>
        </ThelaNumbers>

        <Reveal className="hearth p-6 sm:p-8 mb-8">
          <p className="rune mb-6">Also on the street · sprites from the game</p>
          <ul className="flex items-end justify-between gap-8 overflow-x-auto pb-2">
            {thelaHustle.cast.map((c) => (
              <li key={c.name} className="flex flex-col items-center shrink-0 text-center">
                <SpriteStrip
                  sprite={c.sprite}
                  label={`${c.name}, animated sprite from Thela Hustle`}
                  style={{ imageRendering: 'pixelated' }}
                />
                <span className="text-sm text-bone mt-3">{c.name}</span>
                <span className="text-xs text-bone/55">{c.note}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="ol" className="grid sm:grid-cols-3 gap-6">
          {thelaHustle.story.map((p, i) => (
            <li key={p.src}>
              <figure className="hearth p-2">
                <img
                  src={p.src}
                  alt={`Thela Hustle story panel ${i + 1}: ${p.caption}`}
                  loading="lazy"
                  className="w-full"
                  style={{ imageRendering: 'pixelated' }}
                />
                <figcaption className="px-2 pt-3 pb-1 text-sm text-bone/60">
                  <span className="rune !text-[0.6rem] mr-2">{i + 1}</span>
                  {p.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </Reveal>
      </div>
    </section>

    {/* 03 · Aghori */}
    <section id="aghori" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-ash-border scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <Heading index="03" eyebrow={`${aghori.kind} · ${aghori.engine}`}>
          Aghori: <em className="text-ember-bright">The Path Beyond</em>
        </Heading>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-20">
          <Reveal className="lg:col-span-5 space-y-6">
            <span className="rune inline-flex items-center gap-2 !text-signal">
              <span className="pulse-dot" aria-hidden="true" />
              {aghori.status.label}
            </span>
            <p className="text-xl lg:text-2xl font-light text-bone/90 leading-snug">{aghori.pitch}</p>
            <p className="text-bone/60 leading-relaxed">
              {aghori.chapter}. Explore the courtyard, read what was left behind,
              gather what the fire scattered, and fight on a side-on battle
              screen. Built in Godot with typed GDScript, for desktop, web and
              mobile.
            </p>
            <p className="text-sm text-bone/40 border-l border-ash-border pl-4">{aghori.disclaimer}</p>
          </Reveal>
          <Reveal id="teaser" className="lg:col-span-7 scroll-mt-24" delay={0.08}>
            <figure className="hearth p-2">
              <video
                className="w-full aspect-video bg-black"
                controls
                preload="none"
                playsInline
                poster={aghori.teaser.poster}
              >
                <source src={aghori.teaser.src} type="video/mp4" />
              </video>
              <figcaption className="flex justify-between gap-4 px-2 pt-3 pb-1 rune !text-[0.6rem]">
                <span>Coming-soon teaser</span>
                <span className="tabular-nums">0:{aghori.teaser.seconds}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div id="world" className="grid lg:grid-cols-2 gap-8 scroll-mt-24">
          <Reveal>
            <StoneTablet />
          </Reveal>
          <Reveal delay={0.08}>
            <Mission />
          </Reveal>
        </div>
      </div>
    </section>

    {/* 04 · The world */}
    <section className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-ash-border">
      <div className="max-w-7xl mx-auto">
        <Heading
          index="04"
          eyebrow="Environments · Smashan Bhoomi"
          lede="A cremation ground by a river, at night. Banyans with prayer threads, a dhuni that never goes out, a bell gateway, ruined pillars, clay pots, and a shrine lamp gone cold."
        >
          The <em className="text-ember-bright">world.</em>
        </Heading>
        <Reveal as="ul" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-ash-border border border-ash-border">
          {props.map((p) => (
            <li key={p.name} className="relative bg-ash-void h-44 flex flex-col items-center justify-end p-4">
              <span className="absolute inset-0 bg-[radial-gradient(ellipse_50%_35%_at_50%_80%,rgba(232,130,58,0.10),transparent_70%)]" aria-hidden="true" />
              <img src={p.src} alt={p.name} loading="lazy" className="relative max-h-24 max-w-full object-contain mb-3" />
              <span className="relative rune !text-[0.6rem] text-center">{p.name}</span>
            </li>
          ))}
          <li className="bg-ash-void h-44 flex items-center justify-center p-4">
            <span className="font-serif italic text-bone/40 text-center">More with every chapter</span>
          </li>
        </Reveal>
      </div>
    </section>

    {/* 05 · Characters */}
    <section id="characters" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-ash-border scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <Heading
          index="05"
          eyebrow="Characters · sprites · animation"
          lede="One ascetic with a trishul, ash and saffron. He walks in eight directions on the map and has his own poses for battle. His enemies are spirits that can be bound, and constructs that can only be broken."
        >
          One ascetic. <em className="text-ember-bright">Many spirits.</em>
        </Heading>

        <div className="grid lg:grid-cols-12 gap-8 mb-20">
          <Reveal className="lg:col-span-5 hearth p-7 flex flex-col">
            <p className="rune mb-6">The Aghori · walk cycle and idle</p>
            <div className="flex-1 flex items-end justify-around gap-6 min-h-[16rem] bg-[radial-gradient(ellipse_60%_30%_at_50%_92%,rgba(232,130,58,0.16),transparent_70%)]">
              <div className="text-center">
                <SpriteStrip sprite={sprites.walkE} scale={1.8} label="Eight-frame walk cycle" />
                <p className="rune !text-[0.6rem] mt-2">Walk · 8 frames</p>
              </div>
              <div className="text-center">
                <SpriteStrip sprite={sprites.idleS} scale={1.8} label="Four-frame idle" />
                <p className="rune !text-[0.6rem] mt-2">Idle · 4 frames</p>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 hearth p-7" delay={0.08}>
            <p className="rune mb-6">Battle poses</p>
            <ul className="flex items-end justify-between gap-3 min-h-[16rem] overflow-x-auto">
              {poses.map((p) => (
                <li key={p.label} className="flex flex-col items-center shrink-0">
                  <img src={p.src} alt={`The Aghori: ${p.label.toLowerCase()} pose`} loading="lazy" className="max-h-52 w-auto" />
                  <span className="rune !text-[0.6rem] mt-2">{p.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="lg:col-span-12 hearth p-7 grid md:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <p className="rune mb-3">Where he started · art set v0.1</p>
              <p className="text-bone/65 leading-relaxed max-w-xl">
                The first Aghori was drawn in code by my own generator, in all
                eight directions. He is still in the game: launch it with the
                v0.1 art set and he walks the same map.
              </p>
            </div>
            <img
              src="/builds/aghori/v01/player_aghori_dir8_reference.png"
              alt="The v0.1 Aghori in eight directions: south, south-west, west, north-west, north, north-east, east, south-east"
              loading="lazy"
              className="w-full max-w-[34rem] md:w-[34rem]"
            />
          </Reveal>
        </div>

        <Reveal className="flex items-baseline justify-between gap-6 mb-8">
          <p className="font-serif text-3xl text-bone">Bestiary · Chapter One</p>
          <p className="rune hidden sm:block">Hover or tap a card to see it attack</p>
        </Reveal>
        <Bestiary />
      </div>
    </section>

    {/* 06 · Combat */}
    <section id="combat" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-ash-border scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <Heading
          index="06"
          eyebrow="Gameplay · turn-based battles"
          lede="Walk into an enemy and the scene cuts to a side-on battle. Turns go by speed. Focus is the resource: strong moves cost it, the trishul doesn't. Defeated spirits are bound to the Aghori; constructs crumble. Lose, and you wake at the dhuni."
        >
          Fire burns illusions. <em className="text-ember-bright">Sound breaks stone.</em>
        </Heading>
        <div className="grid lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-6">
            <ul className="border-t border-ash-border">
              {moves.map((m) => (
                <li key={m.name} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 border-b border-ash-border">
                  <p className="font-serif text-2xl text-bone">{m.name}</p>
                  <p className="font-mono text-xs text-bone/50 text-right self-center">
                    {m.focus ? `${m.focus} focus` : 'free'}
                  </p>
                  <p className="text-sm text-bone/60 col-span-2">{m.note}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.08}>
            <Matchups />
          </Reveal>
        </div>
      </div>
    </section>

    {/* 07 · Progress */}
    <section id="progress" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-ash-border scroll-mt-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <Heading index="07" eyebrow="Development progress" className="!mb-8">
            Where it <em className="text-ember-bright">stands.</em>
          </Heading>
          <Reveal>
            <p className="text-bone/60 leading-relaxed">
              Straight from the project&apos;s status file. Nothing here is
              marked done until it runs and is tested. There is no release date
              yet.
            </p>
          </Reveal>
        </div>
        <Reveal as="ol" className="lg:col-span-8 border-t border-ash-border">
          {progress.map((p) => (
            <li key={p.area} className="grid grid-cols-[1fr_auto] sm:grid-cols-[14rem_1fr_auto] gap-x-6 gap-y-1 py-5 border-b border-ash-border items-baseline">
              <span className="text-bone">{p.area}</span>
              <span className="text-sm text-bone/55 col-span-2 sm:col-span-1 order-3 sm:order-2">{p.note}</span>
              <span className={`rune !text-[0.6rem] border px-2 py-0.5 order-2 sm:order-3 justify-self-end ${STATE[p.state][1]}`}>
                {STATE[p.state][0]}
              </span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>

    {/* 08 · Prototypes */}
    <section id="prototypes" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-ash-border scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <Heading
          index="08"
          eyebrow="Experiments and prototypes"
          lede="The pieces underneath: art pipelines, Godot experiments, shaders, mechanics and sound. Open any of them for the details."
        >
          The <em className="text-ember-bright">workshop.</em>
        </Heading>
        <Reveal>
          <Prototypes />
        </Reveal>
      </div>
    </section>

    <section className="px-6 lg:px-10 py-24 border-t border-ash-border">
      <Reveal className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <p className="font-serif text-4xl lg:text-5xl text-bone max-w-2xl leading-tight">
          Making a game, or curious about this one? <em className="text-ember-bright">Write to me.</em>
        </p>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Link to="/#contact" className="inline-flex items-center gap-2 text-ember-bright hover:text-bone transition-colors duration-200">
            Get in touch <span aria-hidden="true">→</span>
          </Link>
          <Link to="/security" className="link-arrow">
            Visit World 01: security <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Reveal>
    </section>
  </div>
)

export default Games
