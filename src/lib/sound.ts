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

interface NoiseOptions {
  at: number
  dur: number
  vol?: number
  /** Band-pass centre frequency: high reads as a scratch, low as a whoosh. */
  freq?: number
  q?: number
}

/** Filtered white noise — used for the match strike and the flame's crackle. */
function noise({ at, dur, vol = 0.12, freq = 1200, q = 1 }: NoiseOptions) {
  const c = audio()
  if (!c) return
  try {
    const t0 = c.currentTime + at
    const frames = Math.max(1, Math.floor(c.sampleRate * dur))
    const buf = c.createBuffer(1, frames, c.sampleRate)
    const data = buf.getChannelData(0)
    for (let i = 0; i < frames; i++) data[i] = Math.random() * 2 - 1
    const src = c.createBufferSource()
    src.buffer = buf
    const filter = c.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = freq
    filter.Q.value = q
    const gain = c.createGain()
    gain.gain.setValueAtTime(0.0001, t0)
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.014)
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
    src.connect(filter).connect(gain).connect(c.destination)
    src.start(t0)
    src.stop(t0 + dur + 0.05)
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

  // ------------------------------------------------------------ Hanukkah

  /** A candle drops into its socket: a soft wooden "tok". */
  candleSeat() {
    tone({ freq: 340, at: 0, dur: 0.07, type: 'triangle', vol: 0.12 })
    tone({ freq: 1200, at: 0.04, dur: 0.09, vol: 0.06 })
  },
  /** The match scrapes and flares as you pick it up. */
  matchStrike() {
    noise({ freq: 2400, at: 0, dur: 0.16, vol: 0.18, q: 0.8 })
    tone({ freq: 780, at: 0.05, dur: 0.06, type: 'square', vol: 0.04 })
  },
  /** A wick catches: a soft "foom" and a crackle. */
  flameCatch() {
    tone({ freq: 420, at: 0, dur: 0.3, vol: 0.09, slideTo: 150 })
    noise({ freq: 700, at: 0.04, dur: 0.28, vol: 0.05, q: 0.6 })
  },
  /** One night's candles are all lit: a short happy climb. */
  nightDone() {
    ;[587.33, 659.25, 739.99, 880].forEach((freq, i) => {
      tone({ freq, at: i * 0.09, dur: 0.4, vol: 0.12, type: 'triangle' })
    })
  },

  /**
   * Maoz Tzur, the traditional Ashkenazi melody — the whole first verse,
   * synthesised. Notes and rhythm transcribed from a published score (D major,
   * 4/4). The full verse runs ~40s of gentle music while the street looks in.
   */
  maozTzur() {
    const D5 = 587.33
    const A4 = 440
    const G5 = 783.99
    const FS5 = 739.99
    const E5 = 659.25
    const A5 = 880
    const B5 = 987.77
    const CS5 = 554.37
    const CS6 = 1108.73
    const D6 = 1174.66
    const D3 = 146.83
    const A2 = 110

    const beat = 0.5
    // [freq, startBeat, beats]
    const phrase: [number, number, number][] = [
      // "Ma-oz tzur ye-shu-a-ti" — the famous octave dip on "Ma-oz"
      [D5, 0, 1], [A4, 1, 1], [D5, 2, 1], [G5, 3, 1], [FS5, 4, 1], [E5, 5, 1], [D5, 6, 1.9],
      // "le-cha na-eh le-sha-bei-ach"
      [A5, 8, 1], [B5, 9, 1], [E5, 10, 1], [FS5, 11, 1], [G5, 11.5, 0.5], [FS5, 12, 1], [E5, 13, 1], [D5, 14, 1.9],
    ]
    const melody: [number, number, number][] = [
      ...phrase,
      // "Ti-kon beit te-fi-la-ti / v'sham to-da n'za-bei-ach" — same tune
      ...phrase.map(([f, t, d]) => [f, t + 16, d] as [number, number, number]),
      // "L'eit ta-chin mat-bei-ach" — the climb to the top
      [D5, 32, 1.5], [A5, 33.5, 0.5], [B5, 34, 1], [CS6, 35, 1], [D6, 36, 2], [A5, 38, 2],
      [D6, 40, 1], [CS6, 41, 1], [B5, 42, 1], [A5, 43, 1],
      // "A-z eg-mor b'shir miz-mor" (and its repeat)
      [A5, 44, 0.5], [G5, 44.5, 0.5], [FS5, 45, 0.5], [G5, 45.5, 0.5], [E5, 46, 2],
      [FS5, 48, 1.5], [G5, 49.5, 0.5], [A5, 50, 1.5], [E5, 52, 1.5],
      [FS5, 53.5, 0.5], [G5, 54, 1.5], [G5, 55.5, 0.5], [FS5, 56, 1], [CS5, 57, 1],
      [D5, 58, 1], [G5, 59, 1], [FS5, 60, 1], [G5, 61, 1], [A5, 62, 2],
      [FS5, 64, 1.5], [G5, 65.5, 0.5], [A5, 66, 1.5], [E5, 68, 1.5],
      [FS5, 69.5, 0.5], [G5, 70, 1.5], [G5, 71.5, 0.5], [FS5, 72, 1], [CS5, 73, 1],
      [D5, 74, 1], [G5, 75, 1], [FS5, 76, 1], [E5, 77, 1], [D5, 78, 3],
    ]
    melody.forEach(([f, t, d]) => {
      tone({ freq: f, at: t * beat, dur: d * beat * 0.92, type: 'triangle', vol: 0.12 })
    })
    // A soft drone under the phrase starts and the final cadence.
    ;[D3, A2, D3, A2, D3, D3].forEach((f, i) => {
      const t = [0, 8, 16, 24, 32, 74][i]
      tone({ freq: f, at: t * beat, dur: 3.4, type: 'triangle', vol: 0.05 })
    })
  },

  // ------------------------------------------------------------ background music

  /**
   * Al HaNissim, looping softly under the whole game — Dov Frimer's 1975
   * melody, the one everyone sings (confirmed against the family's own
   * recording: Benny Friedman's). The tune is kept exactly as measured from
   * a clean solo-piano tutorial, but the arrangement is simplified: the
   * ornaments and rubato are folded away, and every note sits on a steady
   * eighth-note grid at a gentle walking tempo — like someone quietly
   * singing the tune, not a piano roll. Still under copyright: fine at
   * home, needs a licence before public distribution.
   */
  alHaNissim() {
    // D minor. [midi, startSec, durSec]; midi 62 = D4. Eighth = 0.33s.
    const MEL: [number, number, number][] = [
      // "al ha-ni-sim, v'al ha-pur-kan"
      [74, 0.00, 0.33], [69, 0.33, 0.33], [72, 0.66, 0.66], [69, 1.32, 0.66],
      [65, 1.98, 0.33], [65, 2.31, 0.33], [71, 2.64, 0.66], [67, 3.30, 0.33], [71, 3.63, 0.33],
      // "v'al ha-g'vu-rot" — home to D
      [62, 3.96, 0.66],
      // "v'al ha-t'shu-ot" — the long klezmer B-flat
      [76, 4.62, 0.66], [70, 5.28, 1.32], [67, 6.60, 0.66], [65, 7.26, 0.33],
      // "v'al ha-mil-cha-mot"
      [76, 7.59, 0.33], [69, 7.92, 0.33], [67, 8.25, 0.33], [69, 8.58, 1.32], [70, 9.90, 0.66], [69, 10.56, 0.66],
      // "she-a-si-ta la-a-vo-tei-nu"
      [74, 11.22, 1.32], [72, 12.54, 0.33], [69, 12.87, 0.66], [65, 13.53, 0.33],
      [65, 13.86, 0.33], [71, 14.19, 0.66], [67, 14.85, 0.33], [71, 15.18, 0.33], [67, 15.51, 0.33], [71, 15.84, 0.33],
      // "ba-ya-mim ha-hem" — and the B-flat again
      [62, 16.17, 0.66], [76, 16.83, 0.66], [70, 17.49, 1.32], [69, 18.81, 0.66],
      // "ba-z'man ha-zeh" — the little turn and the long held note
      [76, 19.47, 0.33], [62, 19.80, 0.33], [60, 20.13, 0.33],
      [69, 20.46, 0.33], [62, 20.79, 0.33], [72, 21.12, 0.33], [69, 21.45, 1.98],
    ]
    for (const [m, t, d] of MEL) {
      bgTone({ freq: 440 * Math.pow(2, (m - 69) / 12), at: t, dur: d * 0.95 })
    }
    // a soft D pedal under the opening, the second half, and the ending
    bgTone({ freq: 146.83, at: 0, dur: 4, vol: 0.03 })
    bgTone({ freq: 146.83, at: 11.22, dur: 4, vol: 0.03 })
    bgTone({ freq: 146.83, at: 19.47, dur: 4, vol: 0.03 })
    return 23.5
  },
}

/** Live background voices, so the loop can be faded out cleanly. */
const bgVoices = new Set<{ osc: OscillatorNode; gain: GainNode }>()

/** A background note: quieter than any effect, and stoppable as a set. */
function bgTone({ freq, at, dur, type = 'triangle', vol = 0.055 }: ToneOptions) {
  const c = audio()
  if (!c) return
  try {
    const t0 = c.currentTime + at
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, t0)
    gain.gain.setValueAtTime(0.0001, t0)
    gain.gain.linearRampToValueAtTime(vol, t0 + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
    osc.connect(gain).connect(c.destination)
    osc.start(t0)
    osc.stop(t0 + dur + 0.05)
    const voice = { osc, gain }
    bgVoices.add(voice)
    osc.onended = () => bgVoices.delete(voice)
  } catch {
    // Never let a sound glitch interrupt gameplay.
  }
}

let bgTimer: number | null = null

/** Al HaNissim through the whole game, gently looping until stopped.
 *  It waits politely for the first gesture to wake the audio context. */
export function startAlHaNissimLoop() {
  if (bgTimer !== null) return
  const loop = () => {
    const c = audio()
    if (!c || c.state !== 'running' || muted) {
      // no gesture yet, or muted: try again shortly
      bgTimer = window.setTimeout(loop, 1500)
      return
    }
    const dur = sfx.alHaNissim()
    bgTimer = window.setTimeout(loop, (dur + 2.5) * 1000)
  }
  loop()
}

/** Fade the background music out over half a second, e.g. for the finale. */
export function stopAlHaNissimLoop() {
  if (bgTimer !== null) {
    window.clearTimeout(bgTimer)
    bgTimer = null
  }
  const c = ctx
  if (!c) return
  try {
    const now = c.currentTime
    for (const v of bgVoices) {
      v.gain.gain.cancelScheduledValues(now)
      v.gain.gain.setValueAtTime(Math.max(v.gain.gain.value, 0.0001), now)
      v.gain.gain.linearRampToValueAtTime(0.0001, now + 0.6)
      v.osc.stop(now + 0.7)
    }
  } catch {
    // Never let a sound glitch interrupt gameplay.
  }
}
