import { AMBIENCE } from './data/site'

/*
 * The site's background music: one looping track, on by default.
 *
 * Web Audio rather than <audio loop>, which leaves a gap at the seam and whose
 * volume cannot be faded on iOS. Nothing is fetched until it starts,
 * which browsers only allow after the visitor's first click or key press.
 *
 *   status   'off' | 'loading' | 'on' | 'error'
 *   holds    reasons to be silent while on: 'hidden' (tab), 'video' (a trailer)
 */

const KEY = 'ambience'
const FADE_IN = 2.5
const FADE_OUT = 0.6

let status = 'off'
let ctx
let gain
let loading
let suspendTimer
const holds = new Set()
const listeners = new Set()

const setStatus = (next) => {
  status = next
  listeners.forEach((fn) => fn())
}

const remember = (on) => {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    // Storage blocked: the choice lasts for this visit only.
  }
}

// On unless the visitor has turned it off.
export const isWanted = () => {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

const load = async () => {
  const res = await fetch(AMBIENCE.src)
  if (!res.ok) throw new Error(`Music: HTTP ${res.status}`)
  const source = ctx.createBufferSource()
  source.buffer = await ctx.decodeAudioData(await res.arrayBuffer())
  source.loop = true
  source.loopStart = AMBIENCE.loopStart
  source.loopEnd = AMBIENCE.loopEnd
  source.connect(gain)
  source.start(0, AMBIENCE.loopStart)
}

// Fade to where the current status and holds say the volume should be.
const settle = () => {
  if (!ctx) return
  const audible = status === 'on' && holds.size === 0
  const now = ctx.currentTime
  clearTimeout(suspendTimer)
  if (audible) ctx.resume().catch(() => {})
  gain.gain.cancelScheduledValues(now)
  gain.gain.setTargetAtTime(audible ? AMBIENCE.volume : 0, now, (audible ? FADE_IN : FADE_OUT) / 4)
  // Once silent, stop the clock: no CPU, and the track resumes where it left.
  if (!audible && status !== 'loading') suspendTimer = setTimeout(() => ctx.suspend().catch(() => {}), FADE_OUT * 1500)
}

// Must be called from a user gesture, or the browser keeps the context silent.
export const turnOn = async () => {
  if (status === 'on' || status === 'loading') return
  remember(true)
  setStatus('loading')
  try {
    if (!ctx) {
      ctx = new AudioContext()
      gain = ctx.createGain()
      gain.gain.value = 0
      gain.connect(ctx.destination)
    }
    clearTimeout(suspendTimer)
    ctx.resume().catch(() => {})
    loading ??= load()
    await loading
    if (status !== 'loading') return // turned off while it loaded
    setStatus('on')
    settle()
  } catch (err) {
    loading = undefined // let the next press try again
    console.error(err)
    if (status === 'loading') setStatus('error')
  }
}

export const turnOff = () => {
  remember(false)
  setStatus('off')
  settle()
}

export const hold = (reason, on) => {
  if (holds.has(reason) === on) return
  if (on) holds.add(reason)
  else holds.delete(reason)
  settle()
}

export const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export const getStatus = () => status
