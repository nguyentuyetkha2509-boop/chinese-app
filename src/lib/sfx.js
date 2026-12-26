// Hieu ung am thanh ngan, tu tong hop bang Web Audio API (khong can file mp3,
// khong lo ban quyen) - tao cam giac vui ve, hung thu khi lam bai/on tap.
// Dang tong hop nen hoat dong on dinh hon nhieu so voi giong doc TTS (khong
// phu thuoc giong noi co san tren may).
import { enablePlaybackAudio } from './audioSession'

let ctx = null

function getCtx() {
  if (typeof window === 'undefined') return null
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return null
  // Tren iPhone: xin Safari doi xu am thanh nay nhu nhac/phim, neu khong thi
  // cong tac Im lang se tat het tieng game.
  enablePlaybackAudio()
  if (!ctx) ctx = new AudioContextClass()
  return ctx
}

// Moi am di qua mot bus chung (master gain + compressor) de tieng dung, sai,
// chuc mung, lat the co cung do to, va khi cac am chong nhau (vd on tap lien
// tuc) khong bi vo tieng.
let bus = null

function getBus(audioCtx) {
  if (bus && bus.context === audioCtx) return bus
  const master = audioCtx.createGain()
  master.gain.value = 1
  const comp = audioCtx.createDynamicsCompressor()
  comp.threshold.value = -18
  comp.knee.value = 12
  comp.ratio.value = 6
  comp.attack.value = 0.003
  comp.release.value = 0.15
  master.connect(comp)
  comp.connect(audioCtx.destination)
  bus = master
  return bus
}

// "level" la muc to MONG MUON (cung don vi cho moi loai song), khong phai bien
// do dinh. Song sin co RMS chi bang ~0,71 bien do dinh, song vuong bang 1,0 -
// truoc day dat cung kieu "gain" nen am dung (sin, 0,18) va am sai (vuong, 0,1)
// to nho khac han nhau. Quy ve RMS de nghe deu nhau.
const PEAK_FOR_RMS = { sine: Math.SQRT2, triangle: Math.sqrt(3), square: 1, sawtooth: Math.sqrt(3) }
const BASE_LEVEL = 0.12

function tone(audioCtx, freq, startTime, duration, { type = 'sine', level = BASE_LEVEL } = {}) {
  const osc = audioCtx.createOscillator()
  const g = audioCtx.createGain()
  const peak = level * (PEAK_FOR_RMS[type] ?? 1)
  osc.type = type
  osc.frequency.value = freq
  g.gain.setValueAtTime(0, startTime)
  g.gain.linearRampToValueAtTime(peak, startTime + 0.01)
  g.gain.exponentialRampToValueAtTime(0.001, startTime + duration)
  osc.connect(g)
  g.connect(getBus(audioCtx))
  osc.start(startTime)
  osc.stop(startTime + duration)
}

// Trinh duyet tao AudioContext o trang thai "suspended" cho den khi co tuong
// tac cua nguoi dung, va co the tu suspend lai sau mot luc khong dung den
// (Safari kha nang cao). resume() la bat dong bo - goi roi phat luon ngay sau
// (nhu code cu) khi context chua thuc su resume xong se bi "nuot" tieng ma
// khong bao loi gi ca, tao cam giac "bai nay khong co am". Cho resume() xong
// hoac chay ngay neu context da o trang thai running.
function playScheduled(schedule) {
  const audioCtx = getCtx()
  if (!audioCtx) return
  const run = () => schedule(audioCtx, audioCtx.currentTime)
  if (audioCtx.state === 'running') run()
  else audioCtx.resume().then(run).catch(() => {})
}

// Tieng dung va tieng sai la MOT CAP: cung nhac cu, cung do dai, cung do to, chi khac huong di (dung di
// len, sai di xuong) de vua nghe la biet. Moi bai, moi tro deu goi hai ham nay, khong doi cao do theo
// chuoi dung hay tu lay tieng khac thay vao, neu khong nguoi hoc nghe moi noi mot kieu.
//
// Hoa am bac 2 va 3 giup loa nho cua dien thoai phat ro ca not thap ma khong gat nhu song vuong.
function chime(notes, level = BASE_LEVEL) {
  playScheduled((audioCtx, now) => {
    notes.forEach((freq, i) => {
      const at = now + i * 0.11
      const long = i === notes.length - 1 ? 0.3 : 0.16
      tone(audioCtx, freq, at, long, { type: 'triangle', level })
      tone(audioCtx, freq * 2, at, long * 0.8, { level: level * 0.45 })
      tone(audioCtx, freq * 3, at, long * 0.5, { level: level * 0.25 })
    })
  })
}

// Thoi gian (ms) tieng dung/sai vang het, de tieng khac noi vao sau ma khong de len nhau
export const ANSWER_MS = 380

export function playCorrect() {
  chime([783.99, 1174.66], BASE_LEVEL * 0.85)
}

// Rung may khi bao sai. Chi dien thoai Android moi ho tro (Safari tren iPhone
// khong co API nay), nen rung chi la them chu khong thay duoc am thanh: goi vao
// may khong ho tro thi lang le bo qua, khong bao loi.
// Kieu rung [rung, nghi, rung] nhip 2 lan cho khop voi 2 not nhac di xuong.
function vibrate(pattern) {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return
  try {
    navigator.vibrate(pattern)
  } catch {
    // Vai trinh duyet chan API nay khi trang khong phai do nguoi dung tu mo -
    // khong co gi phai xu ly, am thanh van bao sai binh thuong.
  }
}

// Tai nghe kem nhay hon o not thap nen tieng sai dat cao hon tieng dung de nghe ngang nhau (da do bang loc A).
export function playWrong() {
  vibrate([45, 60, 90])
  chime([622.25, 415.3], BASE_LEVEL * 1.4)
}

// Het bai ma chua dat: khong dung tieng sai, vi cau cuoi co the vua dung, nghe hai tieng nguoc nhau rat roi.
export function playTryAgain() {
  chime([523.25, 523.25], BASE_LEVEL * 0.8)
}

export function playCelebrate(delayMs = 0) {
  playScheduled((audioCtx, start) => {
    const now = start + delayMs / 1000
    const notes = [523.25, 659.25, 783.99, 1046.5] // Do-Mi-Sol-Do (hop am vui)
    notes.forEach((freq, i) => tone(audioCtx, freq, now + i * 0.1, 0.25))
  })
}

export function playFlip() {
  playScheduled((audioCtx, now) => {
    tone(audioCtx, 600, now, 0.06, { level: BASE_LEVEL * 0.6 })
  })
}

export function playPop() {
  playScheduled((audioCtx, now) => {
    tone(audioCtx, 520 + Math.random() * 380, now, 0.08, { level: BASE_LEVEL * 0.8 })
  })
}

// Xu vang roi vao tui: moi dong xu la hai tieng kim loai lech nhau (chuong khong dung quang tam
// nen nghe ra kim loai chu khong ra not nhac), cuoi cung la tieng "bup" cua mieng tui.
export function playCoins(count = 5, delayMs = 0) {
  playScheduled((audioCtx, start) => {
    const now = start + delayMs / 1000
    const n = Math.min(12, Math.max(3, count))
    for (let i = 0; i < n; i++) {
      const at = now + i * 0.075 + Math.random() * 0.02
      const f = 1900 + Math.random() * 900
      tone(audioCtx, f, at, 0.22, { type: 'triangle', level: BASE_LEVEL * 0.7 })
      tone(audioCtx, f * 1.49, at + 0.012, 0.28, { level: BASE_LEVEL * 0.55 })
      tone(audioCtx, f * 2.32, at + 0.004, 0.09, { level: BASE_LEVEL * 0.3 })
    }
    tone(audioCtx, 190, now + n * 0.075 + 0.03, 0.14, { level: BASE_LEVEL * 1.1 })
  })
}

export function playMunch() {
  playScheduled((audioCtx, now) => {
    for (let i = 0; i < 4; i++) tone(audioCtx, i % 2 ? 260 : 330, now + i * 0.17, 0.07, { type: 'triangle' })
  })
}

// Tieng nuoc va tieng ky co: tieng on trang loc qua mot dai tan, not nhac khong gia duoc.
function noise(duration, freq, level) {
  playScheduled((audioCtx, now) => {
    const buffer = audioCtx.createBuffer(1, Math.ceil(audioCtx.sampleRate * duration), audioCtx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    const src = audioCtx.createBufferSource()
    const filter = audioCtx.createBiquadFilter()
    const g = audioCtx.createGain()
    src.buffer = buffer
    filter.type = 'bandpass'
    filter.frequency.value = freq
    g.gain.setValueAtTime(0, now)
    g.gain.linearRampToValueAtTime(level, now + duration * 0.2)
    g.gain.linearRampToValueAtTime(0, now + duration)
    src.connect(filter)
    filter.connect(g)
    g.connect(getBus(audioCtx))
    src.start(now)
  })
}

export const playScrub = () => noise(0.12, 2600, 0.25)
export const playWater = () => noise(0.35, 1200, 0.3)

export function playQuack() {
  playScheduled((audioCtx, now) => {
    tone(audioCtx, 420, now, 0.1, { type: 'sawtooth' })
    tone(audioCtx, 350, now + 0.13, 0.16, { type: 'sawtooth' })
  })
}

export function playNote(freq) {
  playScheduled((audioCtx, now) => {
    tone(audioCtx, freq, now, 0.32, { type: 'triangle' })
  })
}

export function playBurp() {
  playScheduled((audioCtx, now) => {
    ;[150, 130, 118, 105].forEach((f, i) => tone(audioCtx, f, now + i * 0.07, 0.1, { type: 'sawtooth', level: BASE_LEVEL * 1.3 }))
  })
}

// Tieng dong trong phim bo
const FILM_SOUNDS = {
  rain: () => noise(1.6, 3200, 0.12),
  thunder: () => { noise(1.3, 90, 0.9); noise(0.35, 700, 0.18) },
  knock: () => playScheduled((audioCtx, now) => [0, 0.22, 0.44].forEach((t) => { tone(audioCtx, 150, now + t, 0.09, { type: 'triangle', level: 0.3 }); tone(audioCtx, 95, now + t, 0.12, { level: 0.3 }) })),
  heart: () => playScheduled((audioCtx, now) => [0, 0.2, 0.8, 1].forEach((t) => { tone(audioCtx, 72, now + t, 0.16, { level: 0.35 }); tone(audioCtx, 144, now + t, 0.1, { level: 0.14 }) })),
  door: () => { noise(0.5, 420, 0.2); noise(0.12, 160, 0.6) },
  ring: () => playScheduled((audioCtx, now) => [0, 0.12, 0.24, 0.36, 0.8, 0.92, 1.04, 1.16].forEach((t, i) => tone(audioCtx, i % 2 ? 1175 : 988, now + t, 0.11, { level: 0.08 }))),
  magic: () => playScheduled((audioCtx, now) => [784, 988, 1175, 1568, 1976].forEach((f, i) => tone(audioCtx, f, now + i * 0.08, 0.4, { level: 0.07 })))
}
export const playFilmSound = (name) => FILM_SOUNDS[name]?.()
