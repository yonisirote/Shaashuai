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
   * Al HaNissim, looping softly under the whole game. This is Dov Frimer's
   * 1975 melody — the one everyone sings. The notes, rhythm and swing are
   * not written by hand: they are a measured transcription, pitch-tracked
   * from a recording (semitone energy bank, melody voice separated from the
   * piano chords), replayed at its real timings. It is still under
   * copyright: fine at home, but the game needs a licence before it is
   * distributed anywhere public.
   */
  alHaNissim() {
    // [midi, startSec, durSec] — midi 69 = A4.
    // A section: "Al hanisim v'al hapurkan v'al hagvurot v'al hatshu'ot
    //             v'al hamilchamot, she'asita la'avoteinu,
    //             bayamim hahem bazman hazeh"
    const A: [number, number, number][] = [
      [69, 0.00, 0.19], [69, 0.24, 0.72], [76, 0.96, 0.48],
      [69, 1.59, 0.35], [62, 1.94, 0.72],
      [69, 2.90, 0.47], [71, 3.36, 0.50],
      [72, 4.19, 0.17], [72, 4.61, 0.23], [62, 4.83, 0.30], [72, 5.13, 0.18], [72, 5.58, 0.21],
      [76, 5.79, 0.99],
      [76, 7.01, 0.48], [76, 7.53, 0.21], [69, 7.74, 0.68],
      [69, 8.46, 0.23], [76, 8.69, 0.27], [76, 9.00, 0.18], [62, 9.18, 0.23], [69, 9.41, 0.30], [62, 9.71, 0.72],
      [69, 10.64, 0.47], [71, 11.10, 0.50],
      [72, 11.93, 0.17], [72, 12.32, 0.26], [62, 12.57, 0.26],
      [71, 12.89, 0.09], [71, 13.04, 0.33], [67, 13.37, 0.17],
      [69, 13.53, 0.42], [69, 14.00, 0.56],
    ]
    // B section: the syncopated second half with the D5 lifts
    const B: [number, number, number][] = [
      [69, 16.20, 0.33], [69, 16.58, 0.90],
      [71, 17.48, 0.38], [69, 17.85, 0.12], [72, 17.97, 0.29],
      [69, 18.32, 0.06], [72, 18.38, 0.11], [69, 18.48, 0.47],
      [74, 18.90, 0.23], [74, 19.17, 0.08], [67, 19.24, 0.17], [74, 19.41, 0.15],
      [72, 19.60, 0.27], [71, 19.87, 0.38], [71, 20.29, 0.06], [67, 20.35, 0.72],
      [76, 21.07, 0.26], [67, 21.33, 0.17], [69, 21.54, 0.24], [71, 21.78, 0.51],
      [67, 22.29, 0.24], [76, 22.53, 0.23], [69, 22.75, 0.24], [69, 23.04, 0.44],
      [71, 23.47, 0.18], [72, 23.65, 0.45], [72, 24.15, 0.09],
      [69, 24.24, 0.20], [76, 24.43, 0.27], [69, 24.70, 0.74],
      [71, 25.44, 0.23], [72, 25.66, 0.47], [69, 26.13, 0.50],
      [74, 26.62, 0.29], [67, 26.91, 0.21], [74, 27.12, 0.26],
      [72, 27.37, 0.26], [71, 27.63, 0.29], [67, 27.91, 0.27],
      [62, 28.18, 0.11], [67, 28.29, 0.57],
      [76, 28.86, 0.17], [67, 29.02, 0.32], [76, 29.34, 0.21], [67, 29.55, 0.23],
      [69, 29.77, 0.24], [71, 30.01, 0.26], [76, 30.27, 0.26],
      [69, 30.52, 0.95],
    ]
    for (const [m, t, d] of [...A, ...B]) {
      bgTone({ freq: 440 * Math.pow(2, (m - 69) / 12), at: t, dur: d * 0.95 })
    }
    // a soft pedal under the two section openings
    bgTone({ freq: 110, at: 0, dur: 6, vol: 0.03 })
    bgTone({ freq: 110, at: 16.2, dur: 6, vol: 0.03 })
    return 31.5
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
