// May phat nhac tong hop bang Web Audio: khong can file, choi duoc khi mat mang.
import { getAudio } from './sfx'

const SCALE = { 1: 0, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 11 }
const CHORDS = { C: [0, 4, 7], F: [5, 9, 12], G: [-5, -1, 2] }
const ROUNDS = 2
// Len lich truoc tung doan ngan, de dung hay doi nhac cu thi khong phai huy ca bai
const AHEAD = 1.2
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
  let beat = 0
  song.lines.forEach((line, index) => {
    parseNotes(line.notes).forEach((group, char) => {
      syllables.push({ line: index, char, at: beat })
      for (const n of group) {
        notes.push({ at: beat, beats: n.beats, midi: song.root + n.semi })
        beat += n.beats
      }
    })
  })
  const backing = song.chords.split(' ').flatMap((name, i) => {
    const at = (song.pickup ?? 0) + i * song.step
    const [low, ...rest] = CHORDS[name]
    // Bai lay da thi hop am cuoi co the dai qua het bai, cat o cuoi vong
    const arp = [low, ...rest, rest[0]].map((semi, k) => ({ at: at + (k * song.step) / 4, midi: song.root - 12 + semi, soft: k > 0 }))
    return arp.filter((n) => n.at < beat - 0.01)
  })
  return { notes, syllables, backing, beats: beat }
}

function voice(ctx, out, kind, midi, at, length, level) {
  const add = (type, freq, gain, attack, end, shape) => {
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, at)
    shape?.(osc)
    g.gain.setValueAtTime(0.0001, at)
    g.gain.linearRampToValueAtTime(level * gain, at + attack)
    g.gain.exponentialRampToValueAtTime(0.0008, at + end)
    osc.connect(g)
    g.connect(out)
    osc.start(at)
    osc.stop(at + end + 0.02)
    return g
  }
  const f = hz(midi)
  if (kind === 'box') {
    add('sine', f * 2, 0.8, 0.004, Math.max(0.9, length))
    add('sine', f * 4, 0.22, 0.003, 0.35)
  } else if (kind === 'zheng') {
    // Day dan bat len hoi cao roi ve dung cao do
    const pluck = (osc) => { osc.frequency.setValueAtTime(osc.frequency.value * 1.02, at); osc.frequency.exponentialRampToValueAtTime(osc.frequency.value, at + 0.05) }
    add('triangle', f, 1, 0.003, Math.max(0.8, length * 1.2), pluck)
    add('sawtooth', f, 0.16, 0.003, 0.3)
    add('sine', f * 3, 0.2, 0.003, 0.25)
  } else if (kind === 'flute') {
    const g = add('sine', f * 2, 0.7, 0.06, length + 0.08)
    g.gain.cancelScheduledValues(at)
    g.gain.setValueAtTime(0.0001, at)
    g.gain.linearRampToValueAtTime(level * 0.7, at + 0.06)
    g.gain.setValueAtTime(level * 0.6, at + Math.max(0.07, length * 0.8))
    g.gain.linearRampToValueAtTime(0.0001, at + length + 0.06)
    add('triangle', f * 2, 0.12, 0.05, length)
  } else if (kind === 'pixel') {
    add('square', f, 0.32, 0.004, Math.max(0.12, length * 0.9))
  } else {
    add('triangle', f, 0.95, 0.005, Math.max(0.6, length * 1.3))
    add('sine', f * 2, 0.35, 0.005, 0.5)
    add('sine', f * 3, 0.12, 0.004, 0.25)
  }
}

// Phat mot bai, tra ve { stop, position, setInstrument }. position(): { beat, round } dang vang, null khi chua bat dau.
export function playSong(song, { instrument = 'box', onEnd } = {}) {
  const plan = layoutSong(song)
  const sec = 60 / song.bpm
  const events = [...plan.notes.map((n) => ({ ...n, lead: true })), ...plan.backing].sort((a, b) => a.at - b.at)
  let kind = instrument
  let stopped = false
  let timer = null
  let start = null
  let index = 0
  let round = 0
  const audio = getAudio()
  if (!audio) {
    return { stop() {}, position: () => null, setInstrument() {} }
  }
  const { ctx } = audio
  const out = ctx.createGain()
  out.gain.value = 0.9
  out.connect(audio.out)

  function pump() {
    if (stopped) return
    const now = ctx.currentTime
    while (round < ROUNDS) {
      const e = events[index]
      const at = start + (round * plan.beats + e.at) * sec
      if (at > now + AHEAD) break
      // Trinh duyet ngu lau (khoa man hinh) thi bo not da qua, khong don lai keu mot luc
      if (at > now - 0.05) voice(ctx, out, e.lead ? kind : 'piano', e.midi, Math.max(at, now), (e.beats ?? 1) * sec, e.lead ? 0.24 : e.soft ? 0.05 : 0.09)
      index += 1
      if (index === events.length) { index = 0; round += 1 }
    }
    if (round >= ROUNDS && now > start + ROUNDS * plan.beats * sec + 0.6) {
      handle.stop()
      onEnd?.()
      return
    }
    timer = setTimeout(pump, 200)
  }

  const handle = {
    stop() {
      if (stopped) return
      stopped = true
      clearTimeout(timer)
      out.gain.setTargetAtTime(0, ctx.currentTime, 0.03)
      setTimeout(() => out.disconnect(), 300)
    },
    position() {
      if (start === null || stopped) return null
      const beat = (ctx.currentTime - start) / sec
      if (beat < 0) return null
      const at = Math.min(ROUNDS - 1, Math.floor(beat / plan.beats))
      return { round: at, beat: beat - at * plan.beats, share: Math.min(1, beat / (plan.beats * ROUNDS)) }
    },
    setInstrument(next) {
      kind = next
    }
  }
  const begin = () => {
    if (stopped) return
    start = ctx.currentTime + 0.25
    pump()
  }
  if (ctx.state === 'running') begin()
  else ctx.resume().then(begin).catch(() => {})
  return handle
}
