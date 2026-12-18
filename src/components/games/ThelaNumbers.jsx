import React, { useState } from 'react'
import Reveal from '../Reveal'
import SpriteStrip from './SpriteStrip'
import { thelaHustle } from '../../data/games'

/*
 * Thela Hustle in numbers: three infographics drawn from the game's own
 * balance files (values in src/data/games.js). Every figure is also reachable
 * without hovering: the target chart has a table, the other two print theirs.
 */

const { cities, customers, produce } = thelaHustle.numbers

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
const days = cities.flatMap((c) => c.days.map((d, i) => ({ ...d, city: c.name, day: i + 1, id: `${c.id}-${i + 1}` })))
const maxTarget = Math.max(...days.map((d) => d.target))
const maxWait = Math.max(...customers.map((c) => c.seconds))
const maxPrice = Math.max(...produce.map((p) => p.sell))

const Title = ({ children, note }) => (
  <div className="mb-8 max-w-2xl">
    <h3 className="font-serif text-3xl lg:text-4xl text-bone leading-tight">{children}</h3>
    <p className="mt-2 text-bone/60 leading-relaxed">{note}</p>
  </div>
)

// One city's days. Bar heights share one scale across the three cities.
const CityDays = ({ city }) => {
  const all = days.filter((d) => d.city === city.name)
  const [active, setActive] = useState(all[all.length - 1].id)
  const picked = all.find((d) => d.id === active)
  return (
    <div className="flex flex-col justify-end">
      <div className="flex items-end pt-6 border-b border-bone/25">
        {all.map((d, i) => {
          const on = d.id === active
          const first = i === 0
          const height = Math.round((d.target / maxTarget) * 150)
          return (
            <button
              key={d.id}
              type="button"
              aria-pressed={on}
              aria-label={`${d.city}, day ${d.day}: ${rupees(d.target)}. ${d.weather}. ${d.event}`}
              onPointerEnter={() => setActive(d.id)}
              onFocus={() => setActive(d.id)}
              onClick={() => setActive(d.id)}
              className="relative flex-1 min-w-0 self-stretch flex flex-col items-center justify-end px-px"
            >
              {(first || i === all.length - 1) && (
                <span
                  className={`absolute text-xs text-bone/80 whitespace-nowrap ${first ? 'left-0' : 'right-0'} ${first && all.length > 7 ? 'hidden xl:inline' : ''}`}
                  style={{ bottom: height + 4 }}
                >
                  {rupees(d.target)}
                </span>
              )}
              <span
                className={`block w-full max-w-[24px] rounded-t transition-colors duration-150 ${on ? 'bg-ember-bright' : 'bg-ember'}`}
                style={{ height }}
              />
            </button>
          )
        })}
      </div>
      <p className="mt-3 text-bone">{city.name}</p>
      <p className="text-sm text-bone/55">{city.note}</p>
      <div className="mt-4 pt-4 border-t border-ash-border min-h-[7rem]">
        <p className="text-2xl text-bone">{rupees(picked.target)}</p>
        <p className="text-sm text-bone/70">
          Day {picked.day} · {picked.weather}
        </p>
        <p className="text-sm text-bone/70">{picked.event}</p>
      </div>
    </div>
  )
}

// Daily targets, one column a day.
const Targets = () => (
  <>
    <div className="grid lg:grid-cols-[7fr_7fr_14fr] gap-x-8 gap-y-8">
      {cities.map((city) => (
        <CityDays key={city.id} city={city} />
      ))}
    </div>

    <details className="mt-4 text-sm text-bone/70">
      <summary className="cursor-pointer text-ember-bright hover:text-bone">All 28 days as a table</summary>
      <div className="overflow-x-auto mt-4">
        <table className="w-full min-w-[34rem] text-left">
          <thead>
            <tr className="text-bone/55">
              {['City', 'Day', 'Target', 'Weather', 'What happens'].map((h) => (
                <th key={h} scope="col" className="font-normal py-2 pr-4">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.id} className="border-t border-ash-border">
                <td className="py-1.5 pr-4">{d.city}</td>
                <td className="py-1.5 pr-4 tabular-nums">{d.day}</td>
                <td className="py-1.5 pr-4 tabular-nums text-bone">{rupees(d.target)}</td>
                <td className="py-1.5 pr-4">{d.weather}</td>
                <td className="py-1.5">{d.event}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  </>
)

// The customers themselves, shortest fuse first.
const Patience = () => (
  <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-x-6 gap-y-10">
    {customers.map((c) => (
      <li key={c.name} className="flex flex-col">
        <div className="h-32 flex items-end">
          <SpriteStrip sprite={c.sprite} style={{ imageRendering: 'pixelated' }} />
        </div>
        <div className="mt-3 h-2 bg-ash-border rounded-r" aria-hidden="true">
          <div className="h-full bg-ember rounded-r" style={{ width: `${(c.seconds / maxWait) * 100}%` }} />
        </div>
        <span className="mt-3 text-2xl text-bone">{c.seconds} s</span>
        <span className="text-bone">{c.name}</span>
        <span className="text-sm text-bone/55">{c.note}</span>
      </li>
    ))}
  </ul>
)

// Selling price split into what Raju pays and what he keeps, plus spoilage.
const Produce = () => (
  <>
    <div className="flex flex-wrap gap-x-6 gap-y-2 mb-6 text-sm text-bone/70">
      <span className="inline-flex items-center gap-2">
        <span className="w-3 h-3 rounded-sm bg-[#7A6753]" aria-hidden="true" /> Raju pays
      </span>
      <span className="inline-flex items-center gap-2">
        <span className="w-3 h-3 rounded-sm bg-ember" aria-hidden="true" /> Raju keeps
      </span>
    </div>
    <table className="w-full text-left">
      <thead>
        <tr className="text-sm text-bone/55">
          <th scope="col" className="font-normal pb-2 pr-3">Produce</th>
          <th scope="col" className="font-normal pb-2 w-[34%] sm:w-1/2">Cost and profit</th>
          <th scope="col" className="font-normal pb-2 pl-3 text-right">Freshness lost per min</th>
        </tr>
      </thead>
      <tbody>
        {produce.map((p) => (
          <tr key={p.name} className="border-t border-ash-border">
            <th scope="row" className="font-normal py-2.5 pr-3">
              <span className="flex items-center gap-2 sm:gap-3">
                <img src={p.src} alt="" width="32" height="32" loading="lazy" className="shrink-0 w-8 max-w-none" style={{ imageRendering: 'pixelated' }} />
                <span>
                  <span className="block text-bone leading-tight whitespace-nowrap">{p.name}</span>
                  <span className="block text-xs text-bone/55">{p.unit}</span>
                </span>
              </span>
            </th>
            <td className="py-2.5">
              <span className="flex gap-[2px] h-3" aria-hidden="true">
                <span className="bg-[#7A6753]" style={{ width: `${(p.buy / maxPrice) * 100}%` }} />
                <span className="bg-ember rounded-r" style={{ width: `${((p.sell - p.buy) / maxPrice) * 100}%` }} />
              </span>
              <span className="block mt-1 text-xs text-bone/70">
                {rupees(p.buy)} → {rupees(p.sell)}
              </span>
            </td>
            <td className="py-2.5 pl-3 text-right tabular-nums text-bone">{p.decay}%</td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
)

const ThelaNumbers = ({ children }) => (
  <>
    <Reveal className="hearth p-6 sm:p-8 lg:p-10 mb-8">
      <Title note="What Raju has to earn each day of the story. Tap a day to see what the street throws at him.">
        From ₹500 a day to ₹4,200
      </Title>
      <Targets />
    </Reveal>

    <Reveal className="hearth p-6 sm:p-8 lg:p-10 mb-8">
      <Title note="Seconds each customer waits before walking off and taking half a star along. Old Delhi and Mumbai shave off 5%.">
        Nobody waits for long
      </Title>
      <Patience />
    </Reveal>

    <div className="grid lg:grid-cols-12 gap-8 mb-8">
      <Reveal className="lg:col-span-7 hearth p-6 sm:p-8">
        <Title note="Spinach has the best markup and spoils the fastest. Rampur prices.">
          What&apos;s on the cart
        </Title>
        <Produce />
      </Reveal>
      {children}
    </div>
  </>
)

export default ThelaNumbers
