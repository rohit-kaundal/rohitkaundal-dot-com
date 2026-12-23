import React, { useEffect, useRef, useState } from 'react'
import { saanpSeedhi } from '../../data/games'
import { HOP_MS, ROLL_MS } from './timing'

/*
 * Saanp Seedhi's tutorial board with the game's own rules: roll two dice, keep
 * one. A double, or a roll where only one die fits, is played for you; the last
 * square needs an exact landing. The 3D board follows along; the words here are
 * enough to play without it.
 */

const { side, ladders, snakes } = saanpSeedhi.tutorial
const LAST = side * side
const LADDER = new Map(ladders)
const SNAKE = new Map(snakes)
const die = () => 1 + Math.floor(Math.random() * 6)

const landing = (at, d) => {
  const to = at + d
  if (to > LAST) return { to, note: 'overshoots', out: true }
  if (LADDER.has(to)) return { to, end: LADDER.get(to), note: `ladder to ${LADDER.get(to)}`, tone: 'text-varuna-bright' }
  if (SNAKE.has(to)) return { to, end: SNAKE.get(to), note: `snake to ${SNAKE.get(to)}`, tone: 'text-alarm' }
  return { to, end: to, note: to === LAST ? 'home' : 'safe' }
}

const DiceBoard = ({ still, onRoll, onHop }) => {
  const [at, setAt] = useState(1)
  const [dice, setDice] = useState(null)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState('Tara is on square 1. Get her to 25.')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const after = (ms, fn) => {
    if (still) fn()
    else timer.current = setTimeout(fn, ms)
  }

  const keep = (from, d) => {
    const { to, end } = landing(from, d)
    const path = Array.from({ length: to - from + 1 }, (_, k) => from + k)
    if (end !== to) path.push(end)
    setDice(null)
    setBusy(true)
    onHop(path)
    after(path.length * HOP_MS, () => {
      setBusy(false)
      setAt(end)
      setNote(
        end === LAST
          ? 'Square 25. She made it.'
          : end > to
            ? `Up the ladder, from ${to} to ${end}.`
            : end < to
              ? `Down the snake, from ${to} to ${end}.`
              : `Tara is on square ${end}.`,
      )
    })
  }

  const roll = () => {
    if (busy || dice) return
    const start = at === LAST ? 1 : at
    if (at === LAST) {
      setAt(1)
      onHop([1])
    }
    const pair = [die(), die()]
    setBusy(true)
    setNote('Rolling.')
    onRoll(...pair)
    after(ROLL_MS, () => {
      const fits = pair.filter((d) => !landing(start, d).out)
      if (!fits.length) {
        setBusy(false)
        setNote(`${pair[0]} and ${pair[1]} both overshoot. Roll again.`)
      } else if (fits.length === 1 || pair[0] === pair[1]) {
        setNote(pair[0] === pair[1] ? `A double: ${pair[0]}.` : `Only the ${fits[0]} fits.`)
        after(500, () => keep(start, fits[0]))
      } else {
        setBusy(false)
        setDice(pair)
        setNote('Keep one.')
      }
    })
  }

  return (
    <div className="hearth p-4 sm:p-6">
      <p className="rune mb-3 lg:mb-4">The tutorial board</p>
      <div className="min-h-[4.75rem]">
        {dice ? (
          <div className="grid grid-cols-2 gap-3">
            {dice.map((d, k) => {
              const l = landing(at, d)
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => keep(at, d)}
                  className="border border-ash-border hover:border-ember hover:bg-ash-raise px-4 py-2.5 text-left transition-colors duration-200"
                >
                  <span className="flex items-baseline gap-2">
                    <span className="text-3xl font-serif text-bone">{d}</span>
                    <span className="text-sm text-bone/60">to {l.to}</span>
                  </span>
                  <span className={`block text-sm ${l.tone || 'text-bone/60'}`}>{l.note}</span>
                </button>
              )
            })}
          </div>
        ) : (
          <button
            type="button"
            aria-disabled={busy}
            onClick={roll}
            className={`w-full bg-ember text-ash-void font-medium px-5 py-3.5 transition-colors duration-200 ${busy ? 'opacity-60 cursor-default' : 'hover:bg-ember-bright'}`}
          >
            {at === LAST ? 'Play again' : 'Roll two dice'}
          </button>
        )}
      </div>
      <p aria-live="polite" className="mt-4 border-t border-ash-border pt-3 text-bone/80 text-sm min-h-[3.25rem]">{note}</p>
    </div>
  )
}

export default DiceBoard
