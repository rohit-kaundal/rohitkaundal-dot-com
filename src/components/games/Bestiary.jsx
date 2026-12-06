import React, { useState } from 'react'
import { bestiary } from '../../data/games'

/*
 * The four enemies of Chapter One. Each card shows the enemy's idle frame;
 * hover, focus or tap swaps in its attack frame from the battle screen.
 * Stats are the values in the game's data/combat/*.tres files.
 */

const ELEMENT_TONE = {
  Maya: 'text-[#B79CF0]',
  Shila: 'text-[#8FB8D8]',
}

const EnemyCard = ({ e }) => {
  const [acting, setActing] = useState(false)
  return (
    <li className="hearth flex flex-col">
      <button
        type="button"
        onClick={() => setActing((a) => !a)}
        onMouseEnter={() => setActing(true)}
        onMouseLeave={() => setActing(false)}
        onFocus={() => setActing(true)}
        onBlur={() => setActing(false)}
        aria-pressed={acting}
        aria-label={`${e.name}: show ${acting ? 'idle' : 'attack'} frame`}
        className="relative h-56 flex items-end justify-center overflow-hidden border-b border-ash-border cursor-pointer"
      >
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_92%,rgba(232,130,58,0.18),transparent_70%)]" aria-hidden="true" />
        <span className="absolute bottom-5 left-1/2 -translate-x-1/2 w-28 h-3 rounded-[50%] bg-black/60 blur-[2px]" aria-hidden="true" />
        <img
          src={acting ? e.action : e.idle}
          alt=""
          className="relative max-h-[11.5rem] max-w-[85%] object-contain mb-4 drop-shadow-[0_6px_10px_rgba(0,0,0,0.6)]"
          loading="lazy"
        />
        <span className="absolute top-3 right-3 rune !text-[0.6rem]">{acting ? 'attack' : 'idle'}</span>
      </button>
      <div className="p-5 flex-1 flex flex-col">
        <p className="font-serif text-2xl text-bone mb-1">{e.name}</p>
        <p className={`rune !text-[0.625rem] mb-4 ${ELEMENT_TONE[e.element]}`}>{e.element}</p>
        <dl className="grid grid-cols-3 gap-2 font-mono text-xs mb-4">
          <div>
            <dt className="text-bone/40">HP</dt>
            <dd className="text-bone tabular-nums">{e.hp}</dd>
          </div>
          <div>
            <dt className="text-bone/40">Speed</dt>
            <dd className="text-bone tabular-nums">{e.speed}</dd>
          </div>
          <div>
            <dt className="text-bone/40">Fate</dt>
            <dd className={e.fate.startsWith('Bound') ? 'text-ember-bright' : 'text-bone/70'}>{e.fate.replace(' on defeat', '')}</dd>
          </div>
        </dl>
        <p className="mt-auto text-sm text-bone/55">{e.moves.join(' · ')}</p>
      </div>
    </li>
  )
}

const Bestiary = () => (
  <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {bestiary.map((e) => (
      <EnemyCard key={e.id} e={e} />
    ))}
  </ul>
)

export default Bestiary
