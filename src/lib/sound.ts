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
   * recording: Benny Friedman's). No hand-written rhythm this time: the
   * notes, timings and ornaments are a measured transcription of a clean
   * solo-piano tutorial of the tune, replayed as played — including the
   * klezmer B-flat and the little turn at the end of "ba-zman ha-zeh".
   * Still under copyright: fine at home, needs a licence before public
   * distribution.
   */
  alHaNissim() {
    // D minor. [midi, startSec, durSec]; midi 62 = D4.
    const MEL: [number, number, number][] = [
      // "al ha-ni-sim, v'al ha-pur-kan"
      [74, 0.00, 0.35], [69, 0.35, 0.35], [72, 0.69, 0.68], [69, 1.37, 0.66], [65, 2.03, 0.47],
      [65, 2.51, 0.18], [71, 2.69, 0.39], [67, 3.08, 0.35], [71, 3.42, 0.33], [65, 3.75, 0.06], [71, 3.81, 0.18],
      // "v'al ha-g'vu-rot" — home to D
      [62, 4.01, 0.68],
      // "v'al ha-t'shu-ot" — the klezmer B-flat with its ornament
      [76, 4.68, 0.69], [70, 5.37, 1.04], [65, 6.41, 0.11], [70, 6.51, 0.08], [70, 6.59, 0.08], [67, 6.68, 0.68], [65, 7.35, 0.47],
      // "v'al ha-mil-cha-mot"
      [76, 7.82, 0.18], [69, 8.07, 0.14], [67, 8.21, 0.15], [69, 8.36, 1.02], [70, 9.38, 0.66], [69, 10.04, 0.65],
      // "she-a-si-ta la-a-vo-tei-nu"
      [74, 10.68, 1.02], [72, 11.70, 0.36], [69, 12.06, 0.63], [65, 12.69, 0.32],
      [65, 13.05, 0.30], [71, 13.35, 0.39], [67, 13.74, 0.27], [71, 14.01, 0.20], [67, 14.21, 0.27], [71, 14.46, 0.21],
      // "ba-ya-mim ha-hem" — and the B-flat again
      [62, 14.66, 0.68], [76, 15.36, 0.68], [70, 16.04, 1.01], [69, 17.04, 0.66],
      // "ba-z'man ha-zeh" — the final turn and the long held note
      [76, 17.70, 0.35], [62, 18.05, 0.35], [60, 18.39, 0.30], [69, 18.69, 0.12], [62, 18.81, 0.15], [72, 19.01, 0.06], [69, 19.07, 1.79],
    ]
    for (const [m, t, d] of MEL) {
      bgTone({ freq: 440 * Math.pow(2, (m - 69) / 12), at: t, dur: d * 0.95 })
    }
    // a soft D pedal under the two phrase groups and the ending
    bgTone({ freq: 146.83, at: 0, dur: 4, vol: 0.03 })
    bgTone({ freq: 146.83, at: 10.68, dur: 4.2, vol: 0.03 })
    bgTone({ freq: 146.83, at: 17.7, dur: 3.2, vol: 0.03 })
    return 21.2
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
