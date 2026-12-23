import React, { useEffect, useRef, useSyncExternalStore } from 'react'
import { usePath } from '../router'
import { AMBIENCE } from '../data/site'
import { getStatus, hold, subscribe, turnOff, turnOn, isWanted } from '../ambience'

const BARS = [0.45, 0.9, 0.6, 0.75]

/*
 * The music switch in the toolbar. On by default: it starts at the first
 * click or key press (browsers do not allow sound before one), unless the
 * visitor turned it off, which is remembered. It goes quiet for trailers and hidden tabs.
 */
const AmbienceToggle = () => {
  const path = usePath()
  const status = useSyncExternalStore(subscribe, getStatus)
  const button = useRef(null)
  const fire = path === '/games'
  const active = status === 'on' || status === 'loading'

  useEffect(() => {
    if (!isWanted()) return undefined
    // A tap on plain ground makes no click on iPhones, so listen for its touchend.
    const events = ['click', 'keydown', 'touchend']
    const stop = () => events.forEach((e) => window.removeEventListener(e, start, true))
    const start = (e) => {
      // Some keys (Escape, for one) do not unlock sound: wait for one that does.
      // A touchend that finished a scroll does not either.
      const unlocked = navigator.userActivation?.hasBeenActive
      if (e.type === 'touchend' ? !unlocked : unlocked === false) return
      stop()
      // A press on the switch itself is handled by the switch.
      if (!button.current?.contains(e.target)) turnOn()
    }
    events.forEach((e) => window.addEventListener(e, start, true))
    return stop
  }, [])

  useEffect(() => {
    const onVisibility = () => hold('hidden', document.hidden)
    // Media events do not bubble, so listen in the capture phase.
    const onMedia = () => hold('video', [...document.querySelectorAll('video')].some((v) => !v.paused && !v.ended && !v.muted))
    const media = ['play', 'pause', 'ended', 'volumechange']
    document.addEventListener('visibilitychange', onVisibility)
    media.forEach((e) => document.addEventListener(e, onMedia, true))
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      media.forEach((e) => document.removeEventListener(e, onMedia, true))
    }
  }, [])

  // Leaving a page removes its videos without a pause event reaching us.
  useEffect(() => hold('video', false), [path])

  const tone = fire
    ? `border-ash-border hover:text-ember ${active ? 'text-ember' : 'text-saturn'}`
    : `border-rahu-border hover:text-varuna ${active ? 'text-varuna' : 'text-saturn'}`

  return (
    <button
      ref={button}
      type="button"
      onClick={() => (active ? turnOff() : turnOn())}
      aria-pressed={active}
      aria-label="Background music"
      title={status === 'error' ? 'The music could not load. Press to try again.' : `${AMBIENCE.title} · made with Suno`}
      className={`flex items-center gap-2 h-10 px-3 border transition-colors duration-200 ${tone}`}
    >
      <span aria-hidden="true" className={`eq ${status === 'on' ? 'eq--on' : ''} ${status === 'loading' ? 'opacity-50' : ''}`}>
        {BARS.map((h, i) => (
          <span key={h} style={{ '--h': h, animationDelay: `${i * -0.37}s` }} />
        ))}
      </span>
      <span aria-hidden="true" className="hidden lg:inline font-mono text-[0.625rem] uppercase tracking-[0.14em]">
        {status === 'error' ? 'Retry' : 'Music'}
      </span>
    </button>
  )
}

export default AmbienceToggle
