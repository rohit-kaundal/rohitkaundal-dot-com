import React from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react'
import { aghori } from '../../data/games'

/*
 * The heart of the game's first mission: gather three Ashen Fragments and the
 * shrine lamp burns again. The walking happens in the 3D courtyard, by tapping
 * the ground or with these buttons.
 */

const STEP = 1.6
const KEYS = [
  ['Walk left', <ArrowLeft key="i" size={18} aria-hidden="true" />, -STEP, 0],
  ['Walk away from you', <ArrowUp key="i" size={18} aria-hidden="true" />, 0, STEP],
  ['Walk towards you', <ArrowDown key="i" size={18} aria-hidden="true" />, 0, -STEP],
  ['Walk right', <ArrowRight key="i" size={18} aria-hidden="true" />, STEP, 0],
]

const EmberWalk = ({ found, onStep, onRestart }) => (
  <div className="hearth p-4 sm:p-6">
    <p className="rune mb-3">{aghori.mission.title}</p>
    <p aria-live="polite" className="text-bone/85 leading-snug min-h-[3.25rem]">
      {found === 3 ? aghori.lore.completion : `Tap the ground to walk. Ashen Fragments: ${found} of 3.`}
    </p>
    <div className="mt-4 flex items-center gap-2">
      {KEYS.map(([label, icon, dx, dz]) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          onClick={() => onStep(dx, dz)}
          className="grid place-items-center w-12 h-12 border border-ash-border text-bone hover:border-ember hover:text-ember-bright active:bg-ash-raise transition-colors duration-200"
        >
          {icon}
        </button>
      ))}
      {found === 3 && (
        <button type="button" onClick={onRestart} className="ml-3 text-sm text-ember-bright hover:underline">
          Again
        </button>
      )}
    </div>
  </div>
)

export default EmberWalk
