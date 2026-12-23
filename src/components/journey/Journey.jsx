import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useReducedMotion } from 'framer-motion'
import PolicyGate from './PolicyGate'
import FloorBreach from './FloorBreach'
import DiceBoard from './DiceBoard'
import EmberWalk from './EmberWalk'
import { Link } from '../../router'
import { projects } from '../../data/projects'
import { phases, skills } from '../../data/evolution'
import { aghori, saanpSeedhi, thelaHustle } from '../../data/games'
import { EMAIL } from '../../data/site'
import { getStatus, subscribe, turnOn } from '../../ambience'

/*
 * The home page's journey through both worlds. The words are ordinary page
 * text; the Babylon.js world sits behind them, loads after they are on screen,
 * and follows the scroll. The data-stop sections match STOPS in world.js, in
 * order. Without WebGL, or with data saving on, a still picture takes the
 * scene's place, and everything but the walk still works.
 */

const by = Object.fromEntries(projects.map((p) => [p.id, p]))
const play = (p) => p.links.find((l) => l.label === 'Play it').href

const Out = ({ href, fire, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-3 px-5 py-3 font-medium transition-colors duration-200 ${
      fire ? 'bg-ember text-ash-void hover:bg-ember-bright' : 'bg-varuna text-rahu-void hover:bg-varuna-bright'
    }`}
  >
    {children} <span aria-hidden="true">↗</span>
  </a>
)

const More = ({ to, fire, children }) => (
  <Link to={to} className={fire ? 'text-ember-bright hover:underline underline-offset-4' : 'link-arrow'}>
    {children} <span aria-hidden="true">→</span>
  </Link>
)

// One stop: text low on a phone, left on a wide screen, the subject in the rest.
// `play` marks a stop with a card: on short screens its description moves below.
const Stop = ({ wide, play: card, bright, children }) => (
  <section data-stop className={`${card ? 'journey-play ' : ''}min-h-[135svh] flex items-end lg:items-center px-6 lg:px-10 pt-[30svh] pb-[21svh] lg:py-24`}>
    <div className="max-w-7xl w-full mx-auto">
      <div className={`journey-ink pointer-events-auto ${bright ? 'journey-bright ' : ''}${wide ? 'max-w-xl' : 'max-w-md'}`}>{children}</div>
    </div>
  </section>
)

const Status = ({ fire, tone, children }) => (
  <p className={`${fire ? 'rune !text-ember-bright' : `label ${tone === 'build' ? '!text-signal' : '!text-varuna'}`} mb-3 lg:mb-4`}>{children}</p>
)
const Name = ({ fire, children }) => (
  <h2 className={fire ? 'font-serif text-5xl lg:text-7xl leading-[1.02] text-bone mb-3 lg:mb-4' : 'text-4xl lg:text-6xl font-light leading-[1.08] text-veil mb-3 lg:mb-4'}>{children}</h2>
)

const Journey = () => {
  const still = Boolean(useReducedMotion())
  const canvas = useRef(null)
  const root = useRef(null)
  const world = useRef(null)
  const [scene, setScene] = useState('loading') // loading | ready | none
  const [found, setFound] = useState(0)
  const music = useSyncExternalStore(subscribe, getStatus)

  // Browsers allow sound only after a click or a tap, and scrolling is neither,
  // so the opening offers a way in that starts the music and the journey.
  const begin = () => {
    turnOn()
    const r = root.current.querySelectorAll('[data-stop]')[1].getBoundingClientRect()
    window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - window.innerHeight / 2, behavior: still ? 'instant' : 'smooth' })
  }

  useEffect(() => {
    let gone = false
    const stops = [...root.current.querySelectorAll('[data-stop]')]
    // Which stop is at the middle of the screen, with the fraction between two.
    const follow = () => {
      if (!world.current) return
      const mid = window.innerHeight / 2
      const at = stops.map((el) => {
        const r = el.getBoundingClientRect()
        return r.top + r.height / 2
      })
      let k = 0
      while (k < at.length - 2 && at[k + 1] < mid) k++
      const u = (mid - at[k]) / (at[k + 1] - at[k])
      world.current.setStop(k + Math.min(1, Math.max(0, u)))
    }
    const point = (e) => e.pointerType === 'mouse' && world.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
    const resize = () => {
      world.current?.resize()
      follow()
    }
    let onScreen = true
    const wake = () => (onScreen && !document.hidden ? world.current?.start() : world.current?.stop())
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      wake()
    })
    io.observe(root.current)
    // Phones resize the window as their toolbar hides; the canvas knows its own size.
    const ro = new ResizeObserver(resize)
    ro.observe(canvas.current)
    window.addEventListener('scroll', follow, { passive: true })
    window.addEventListener('pointermove', point, { passive: true })
    document.addEventListener('visibilitychange', wake)

    // The words come first; the engine loads once they have painted.
    const load = async () => {
      try {
        if (navigator.connection?.saveData) throw new Error('data saving is on')
        const { createWorld } = await import('./world')
        if (gone) return
        const w = await createWorld(canvas.current, { still, onEvent: (_, n) => setFound(n) })
        if (gone) {
          w.destroy()
          return
        }
        world.current = w
        if (import.meta.env.DEV) window.__world = w
        follow()
        wake()
        setScene('ready')
      } catch (err) {
        console.info('Showing a still picture instead of the 3D scene:', err.message || err)
        if (!gone) setScene('none')
      }
    }
    const later = setTimeout(load, 60)
    return () => {
      gone = true
      clearTimeout(later)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', follow)
      window.removeEventListener('pointermove', point)
      document.removeEventListener('visibilitychange', wake)
      world.current?.destroy()
      world.current = null
    }
  }, [still])

  // A tap on the ground walks the Aghori there. The canvas is stuck to the
  // window, so window coordinates are canvas coordinates once offset.
  const tap = (e) => {
    const r = canvas.current.getBoundingClientRect()
    world.current?.tap(e.clientX - r.left, e.clientY - r.top)
  }

  return (
    <div ref={root} id="home" className="relative">
      <div
        className="sticky top-0 h-[100svh] overflow-hidden bg-[radial-gradient(ellipse_50%_60%_at_25%_60%,rgba(232,130,58,0.16),transparent_70%),radial-gradient(ellipse_50%_60%_at_78%_50%,rgba(63,197,201,0.14),transparent_70%)]"
        aria-hidden="true"
      >
        {scene === 'none' && (
          <picture>
            <source media="(orientation: portrait)" srcSet="/journey/poster-tall.webp" />
            <img src="/journey/poster.webp" alt="" className="absolute inset-0 w-full h-full object-cover opacity-60" />
          </picture>
        )}
        <canvas
          ref={canvas}
          onClick={tap}
          tabIndex={-1}
          className={`absolute inset-0 w-full h-full outline-none transition-opacity duration-700 ${scene === 'ready' ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>

      <div className="relative -mt-[100svh] pointer-events-none">
        <section data-stop className="min-h-[100svh] flex items-end lg:items-center justify-center text-center px-6 pb-20 lg:pb-32">
          <div className="journey-ink">
            <p className="label mb-6 !text-veil/80">Rohit Kaundal · Independent technology builder</p>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-light leading-[1.05] text-veil">
              Two worlds.
              <br />
              One <span className="voice text-ember-bright">builder.</span>
            </h1>
            <button
              type="button"
              onClick={begin}
              className="pointer-events-auto mt-8 inline-flex items-center gap-3 border border-veil/40 bg-rahu-void/60 px-6 py-3 text-veil hover:border-ember-bright hover:text-ember-bright transition-colors duration-200"
            >
              {music === 'on' || music === 'loading' ? 'Begin' : 'Begin with music'} <span aria-hidden="true">↓</span>
            </button>
          </div>
        </section>

        <section data-stop className="min-h-[135svh] flex items-end lg:items-center px-6 lg:px-10 pb-[27svh] lg:pb-0">
          <p className="journey-ink max-w-6xl mx-auto text-3xl sm:text-5xl lg:text-6xl font-light leading-[1.1] text-veil lg:text-center">
            I build things at the intersection of technology and <span className="voice text-ember-bright">creativity.</span>
          </p>
        </section>

        <Stop wide>
          <Name>Software to security to worlds.</Name>
          <p className="text-lg text-veil/85 leading-relaxed mb-6">{phases[phases.length - 1].carried}</p>
          <ul className="flex flex-wrap gap-2 mb-6" aria-label="Skills">
            {skills.map((name) => (
              <li key={name} className={`border px-3 py-1.5 text-sm bg-rahu-void/70 ${name === 'Game development' ? 'border-ember/50 text-ember-bright' : 'border-varuna/40 text-veil'}`}>
                {name}
              </li>
            ))}
          </ul>
          <More to="/security#background">The road here</More>
        </Stop>

        <div className="relative">
          {/* "Building" in the menu lands with the first product centred. */}
          <div id="building" className="absolute inset-x-0 top-[17svh] bottom-0" />

          <Stop wide>
            <Status>{by.assessor.status.label}</Status>
            <Name>{by.assessor.name}</Name>
            <p className="text-lg text-veil/85 leading-relaxed mb-6">{by.assessor.oneLiner}</p>
            <p className="text-saturn mb-6">
              <span className="text-varuna-bright">38 Annex A controls</span>, with linked evidence, gap analysis and an owner for every fix.
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <Out href={by.assessor.links[0].href}>{by.assessor.links[0].label}</Out>
              <More to="/security#assessor">How it works</More>
            </div>
          </Stop>

          <Stop play>
            <Status tone="build">{by.vertias.status.label}</Status>
            <Name>{by.vertias.name}</Name>
            <p className="journey-pitch text-veil/85 leading-snug lg:leading-relaxed mb-4 lg:mb-6">{by.vertias.oneLiner}</p>
            <PolicyGate still={still} onSend={(v) => world.current?.send(v)} onDecide={(ok) => world.current?.decide(ok)} />
            <p className="mt-5"><More to="/security#vertias">More about Vertias</More></p>
          </Stop>

          <Stop play>
            <Status>{by.fortess.status.label}</Status>
            <Name>{by.fortess.name}</Name>
            <p className="journey-pitch text-veil/85 leading-snug lg:leading-relaxed mb-4 lg:mb-6">{by.fortess.oneLiner}</p>
            <FloorBreach onFloor={(k, state) => world.current?.setFloor(k, state)} />
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Out href={play(by.fortess)}>Play it</Out>
              <More to="/security#fortess">In the security lab</More>
            </div>
          </Stop>

          <section data-stop className="min-h-[135svh] flex items-end lg:items-center justify-center text-center px-6 pb-[27svh] lg:pb-0">
            <div className="journey-ink max-w-2xl">
              <h2 className="text-4xl lg:text-7xl font-light leading-[1.08] text-veil mb-5">
                I don&apos;t pick <span className="voice text-ember-bright">one.</span>
              </h2>
              <p className="text-lg lg:text-xl text-veil/85">Some weeks it&apos;s security products. Others, it&apos;s a game.</p>
            </div>
          </section>

          <Stop play>
            <Status fire>{saanpSeedhi.status.label.split(' · ')[0]}</Status>
            <Name fire>Saanp Seedhi</Name>
            <p className="journey-pitch text-bone/85 leading-snug lg:leading-relaxed mb-4 lg:mb-6">{saanpSeedhi.pitch.split('. ')[0]}.</p>
            <DiceBoard still={still} onRoll={(a, b) => world.current?.roll(a, b)} onHop={(path) => world.current?.hop(path)} />
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Out fire href={saanpSeedhi.play}>Play it</Out>
              <More fire to="/games#saanp-seedhi">More about it</More>
            </div>
          </Stop>

          <Stop bright>
            <Status fire>{thelaHustle.status.label}</Status>
            <Name fire>{thelaHustle.name}</Name>
            <p className="text-bone/85 leading-snug lg:leading-relaxed mb-4 lg:mb-6">{thelaHustle.pitch}</p>
            <figure className="hidden lg:block hearth p-2 mb-5">
              <img src={thelaHustle.screens[1].src} alt="Thela Hustle in Mumbai: Raju behind the counter of his fruit shop, with customers queueing in the road" width="1600" height="900" loading="lazy" className="w-full h-auto" />
              <figcaption className="px-2 pt-2 pb-1 text-sm text-bone/60">{thelaHustle.screens[1].caption}</figcaption>
            </figure>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <Out fire href={thelaHustle.play}>Play it</Out>
              <More fire to="/games#thela-hustle">More about it</More>
            </div>
          </Stop>

          <Stop play>
            <Status fire>{aghori.status.label}</Status>
            <Name fire>
              Aghori <em className="block text-3xl lg:text-4xl text-ember-bright">The Path Beyond</em>
            </Name>
            <p className="journey-pitch text-bone/85 leading-snug lg:leading-relaxed mb-4 lg:mb-6">{aghori.pitch.split('. ')[1]}</p>
            {scene === 'ready' && (
              <EmberWalk
                found={found}
                onStep={(dx, dz) => world.current?.step(dx, dz)}
                onRestart={() => {
                  world.current?.restart()
                  setFound(0)
                }}
              />
            )}
            <p className="mt-5"><More fire to="/games#aghori">See the game</More></p>
            <p className="mt-4 text-sm text-bone/60">{aghori.disclaimer}</p>
          </Stop>
        </div>

        <section data-stop className="min-h-[135svh] flex items-end lg:items-center justify-center text-center px-6 pb-[24svh] lg:pb-0">
          <div className="journey-ink max-w-3xl pointer-events-auto">
            <h2 className="text-4xl lg:text-7xl font-light leading-[1.08] text-veil mb-6">
              I don&apos;t need to choose <span className="voice text-ember-bright">between them.</span>
            </h2>
            <p className="text-lg text-veil/85 mb-8">
              Have an idea that sits somewhere between security, AI and play?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <a href={`mailto:${EMAIL}`} className="inline-flex px-6 py-3 bg-varuna text-rahu-void font-medium hover:bg-varuna-bright transition-colors duration-200">
                {EMAIL}
              </a>
              <More to="/security#experiments">Smaller experiments</More>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Journey
