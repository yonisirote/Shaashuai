/**
 * Tiny WebAudio sound engine — no audio files to manage, no assets to load.
 * Every sound is synthesised, which also means it starts instantly on a tablet.
 */

let ctx: AudioContext | null = null
let muted = false

export function setMuted(next: boolean) {
  muted = next
}

function audio(): AudioContext | null {
  if (muted) return null
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return null
    try {
      ctx = new Ctor()
    } catch {
      // Audio can be unavailable (autoplay policy, too many contexts). Sound is
      // a nice-to-have: never let it break the game.
      return null
    }
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

interface ToneOptions {
  freq: number
  at: number
  dur: number
  type?: OscillatorType
  vol?: number
  slideTo?: number
}

function tone({ freq, at, dur, type = 'sine', vol = 0.15, slideTo }: ToneOptions) {
  const c = audio()
  if (!c) return
  try {
    const t0 = c.currentTime + at
    const osc = c.createOscillator()
    const gain = c.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, t0)
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)

    // Quick attack, exponential tail: reads as "chime" rather than "beep".
    gain.gain.setValueAtTime(0.0001, t0)
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)

    osc.connect(gain).connect(c.destination)
    osc.start(t0)
    osc.stop(t0 + dur + 0.05)
  } catch {
    // Never let a sound glitch interrupt gameplay.
  }
}

export const sfx = {
  /** Soft tick when an object is picked up. */
  pick() {
    tone({ freq: 900, at: 0, dur: 0.06, vol: 0.05 })
  },
  /** Rising major arpeggio — the "you got it" sound. */
  correct() {
    ;[523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      tone({ freq, at: i * 0.065, dur: 0.3, vol: 0.16 })
    })
  },
  /** Gentle descending two-note "nope" — never harsh, never a buzzer. */
  wrong() {
    tone({ freq: 262, at: 0, dur: 0.18, type: 'triangle', vol: 0.14, slideTo: 196 })
    tone({ freq: 175, at: 0.14, dur: 0.28, type: 'triangle', vol: 0.11 })
  },
  /** Neutral "not there" hint. */
  hint() {
    tone({ freq: 587, at: 0, dur: 0.12, vol: 0.1 })
    tone({ freq: 698, at: 0.1, dur: 0.16, vol: 0.09 })
  },
  win() {
    ;[523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
      tone({ freq, at: i * 0.11, dur: 0.55, vol: 0.15 })
    })
  },
}
