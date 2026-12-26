// May phat nhac: dung san ca bai thanh file WAV ngay tren may roi phat bang the <audio>, nen khong can
// tai file va choi duoc khi mat mang.
//
// Khong phat truc tiep bang Web Audio: tren iPhone, sau khi giong doc chay thi Safari hay ngat luong do,
// dong ho van chay (chu van sang) ma khong co tieng. The <audio> duoc doi xu nhu trinh nghe nhac nen khong bi.
import { enablePlaybackAudio } from './audioSession'

const SCALE = { 1: 0, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11 }
const CHORDS = { C: [0, 4, 7], F: [5, 9, 12], G: [-5, -1, 2] }
const RATE = 32000
const LEAD_IN = 0.1
const TAIL = 1.2
const KEEP = 4 // so ban da dung giu lai, moi ban vai MB
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12)

export const INSTRUMENTS = [
  { key: 'box', emoji: '🎠', hanzi: '八音盒', pinyin: 'bāyīnhé', meaning: 'hộp nhạc' },
  { key: 'piano', emoji: '🎹', hanzi: '钢琴', pinyin: 'gāngqín', meaning: 'đàn piano' },
  { key: 'zheng', emoji: '🪕', hanzi: '古筝', pinyin: 'gǔzhēng', meaning: 'đàn tranh' },
  { key: 'flute', emoji: '🎋', hanzi: '笛子', pinyin: 'dízi', meaning: 'sáo trúc' },
  { key: 'pixel', emoji: '👾', hanzi: '游戏机', pinyin: 'yóuxìjī', meaning: 'máy chơi game' }
]

// "3:.5~5:.5 1':1" -> moi chu mot nhom not [{ semi, beats }]
export function parseNotes(text) {
  return text.split(' ').map((syllable) =>
    syllable.split('~').map((token) => {
      const [name, beats] = token.split(':')
      const octave = name.endsWith("'") ? 12 : name.endsWith(',') ? -12 : 0
      return { semi: SCALE[name[0]] + octave, beats: Number(beats) }
    })
  )
}

// Trai bai hat thanh danh sach su kien theo phach. syllables dung de to mau loi hat.
export function layoutSong(song) {
  const notes = []
  const syllables = []
  let beat = song.countIn ?? 0
  song.lines.forEach((line, index) => {
    parseNotes(line.notes).forEach((group, char) => {
      syllables.push({ line: index, char, at: beat })
      for (const n of group) {
        notes.push({ at: beat, beats: n.beats, midi: song.root + n.semi })
        beat += n.beats
      }
    })
  })
  // Go nhip lay da, chi co o phan tap hat
  const ticks = Array.from({ length: song.countIn ?? 0 }, (_, i) => ({ at: i, midi: 84 }))
  const chords = song.chords ? song.chords.split(' ') : []
  const backing = chords.flatMap((name, i) => {
    const at = (song.pickup ?? 0) + i * song.step
    const [low, ...rest] = CHORDS[name]
    // Bai lay da thi hop am cuoi co the dai qua het bai, cat o cuoi vong
    const arp = [low, ...rest, rest[0]].map((semi, k) => ({ at: at + (k * song.step) / 4, midi: song.root - 12 + semi, soft: k > 0 }))
    return arp.filter((n) => n.at < beat - 0.01)
  })
  return { notes, syllables, backing: [...ticks, ...backing], beats: beat, rounds: song.rounds ?? 2 }
}

const WAVES = {
  sine: (p) => Math.sin(2 * Math.PI * p),
  triangle: (p) => 1 - 4 * Math.abs(((p + 0.25) % 1) - 0.5),
  square: (p) => (p % 1 < 0.5 ? 1 : -1),
  sawtooth: (p) => 2 * (p % 1) - 1
}

// Cong mot am vao buf. hold: giu do to den gan het not (sao), khong thi tat dan nhu go, gay (dan, hop nhac).
function add(buf, type, freq, at, level, attack, length, { hold = false, bend = 0 } = {}) {
  const wave = WAVES[type]
  const from = Math.round(at * RATE)
  const count = Math.min(Math.round(length * RATE), buf.length - from)
  const rise = attack * RATE
  const release = 0.06 * RATE
  const fade = Math.exp(-7 / (length * RATE))
  let env = level
  let phase = 0
  for (let i = 0; i < count; i += 1) {
    // Day dan bat len hoi cao roi ve dung cao do
    phase += (freq * (bend ? 1 + bend * Math.max(0, 1 - i / (0.05 * RATE)) : 1)) / RATE
    if (!hold) env *= fade
    buf[from + i] += wave(phase) * env * Math.min(1, i / rise, (count - i) / release)
  }
}

function voice(buf, kind, midi, at, length, level) {
  const f = hz(midi)
  if (kind === 'box') {
    add(buf, 'sine', f * 2, at, level * 0.8, 0.004, Math.max(1.2, length))
    add(buf, 'sine', f * 4, at, level * 0.22, 0.003, 0.4)
  } else if (kind === 'zheng') {
    add(buf, 'triangle', f, at, level, 0.003, Math.max(1, length * 1.4), { bend: 0.02 })
    add(buf, 'sawtooth', f, at, level * 0.16, 0.003, 0.35)
    add(buf, 'sine', f * 3, at, level * 0.2, 0.003, 0.3)
  } else if (kind === 'flute') {
    add(buf, 'sine', f * 2, at, level * 0.6, 0.06, length + 0.04, { hold: true })
    add(buf, 'triangle', f * 2, at, level * 0.12, 0.05, length)
  } else if (kind === 'pixel') {
    add(buf, 'square', f, at, level * 0.5, 0.004, Math.max(0.2, length * 1.2))
  } else {
    add(buf, 'triangle', f, at, level * 0.95, 0.005, Math.max(0.8, length * 1.6))
    add(buf, 'sine', f * 2, at, level * 0.35, 0.005, 0.6)
    add(buf, 'sine', f * 3, at, level * 0.12, 0.004, 0.3)
  }
}

// Doi toc do ca bai. Khoa phai khac de khong lay nham ban da dung.
export const atSpeed = (song, speed) => (speed === 1 ? song : { ...song, key: `${song.key}@${speed}`, bpm: song.bpm * speed })

// Cat rieng mot cau de tap: khong dem hop am cho de nghe giai dieu, countIn la so phach go lay da.
export function oneLine(song, index, countIn) {
  return { key: `${song.key}#${index}+${countIn}`, bpm: song.bpm, root: song.root, step: song.step, rounds: 1, countIn, lines: [song.lines[index]] }
}

// Mau 16 bit mot kenh. Can theo do to trung binh de nhac cu nao cung nghe ngang nhau, dinh khong qua nguong vo tieng.
function toWav(samples) {
  let peak = 0.001
  let power = 0
  for (const v of samples) {
    peak = Math.max(peak, Math.abs(v))
    power += v * v
  }
  const scale = Math.min(0.95 / peak, 0.16 / Math.sqrt(power / samples.length + 1e-9)) * 32767
  const view = new DataView(new ArrayBuffer(44 + samples.length * 2))
  const text = (at, word) => [...word].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)))
  text(0, 'RIFF')
  view.setUint32(4, 36 + samples.length * 2, true)
  text(8, 'WAVEfmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, RATE, true)
  view.setUint32(28, RATE * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  text(36, 'data')
  view.setUint32(40, samples.length * 2, true)
  samples.forEach((v, i) => view.setInt16(44 + i * 2, v * scale, true))
  return URL.createObjectURL(new Blob([view], { type: 'audio/wav' }))
}

// Tu tinh song am chu khong nho OfflineAudioContext: cach do mat vai giay va bat dong bo, dung xong thi
// Safari da coi nhu het lan cham nen khong cho phat.
function render(song, kind) {
  const { notes, backing, beats, rounds } = layoutSong(song)
  const sec = 60 / song.bpm
  const once = new Float32Array(Math.ceil((LEAD_IN + beats * sec + TAIL) * RATE))
  for (const n of notes) voice(once, kind, n.midi, LEAD_IN + n.at * sec, n.beats * sec, 0.24)
  for (const n of backing) voice(once, 'piano', n.midi, LEAD_IN + n.at * sec, sec, n.soft ? 0.05 : 0.09)
  const shift = Math.round(beats * sec * RATE)
  const all = new Float32Array(once.length + shift * (rounds - 1))
  for (let round = 0; round < rounds; round += 1) once.forEach((v, i) => { all[round * shift + i] += v })
  return toWav(all)
}

const ready = new Map() // 'bai|nhac cu' -> URL
function prepare(song, kind) {
  const id = `${song.key}|${kind}`
  const url = ready.get(id) ?? render(song, kind)
  ready.delete(id)
  ready.set(id, url)
  while (ready.size > KEEP) {
    const [oldest, old] = ready.entries().next().value
    ready.delete(oldest)
    URL.revokeObjectURL(old)
  }
  return url
}

// Mot the audio dung chung: da duoc phep phat trong mot lan cham thi cac bai sau tu phat duoc
let audio = null

// Phat mot bai, tra ve { stop, position, setInstrument }. position(): { beat, round, share }, null khi chua keu.
// PHAI goi ngay trong lan cham. onStop: may khong cho phat hoac bi ngat giua chung (co cuoc goi den...).
export function playSong(song, { instrument = 'box', onEnd, onStop } = {}) {
  const { beats, rounds } = layoutSong(song)
  const sec = 60 / song.bpm
  const length = rounds * beats
  let stopped = false
  let sounding = false
  let turn = 0
  enablePlaybackAudio()
  audio ??= new Audio()
  const player = audio
  const events = new AbortController()
  const on = (name, run) => player.addEventListener(name, run, { signal: events.signal })

  const handle = {
    stop() {
      if (stopped) return
      stopped = true
      events.abort()
      player.pause()
    },
    position() {
      if (!sounding || stopped) return null
      const beat = (player.currentTime - LEAD_IN) / sec
      if (beat < 0) return null
      const round = Math.min(rounds - 1, Math.floor(beat / beats))
      return { round, beat: beat - round * beats, share: Math.min(1, beat / length) }
    },
    setInstrument(next) {
      load(next)
    }
  }
  const fail = () => {
    if (stopped) return
    handle.stop()
    onStop?.()
  }

  async function load(kind) {
    const mine = ++turn
    try {
      const url = prepare(song, kind)
      const from = sounding ? player.currentTime : 0
      sounding = false
      player.src = url
      if (from) player.currentTime = from
      await player.play()
      if (!stopped && mine === turn) sounding = true
    } catch {
      if (mine === turn) fail()
    }
  }

  on('ended', () => {
    if (!sounding) return
    handle.stop()
    onEnd?.()
  })
  on('pause', () => {
    if (sounding && !player.ended) fail()
  })
  load(instrument)
  return handle
}
