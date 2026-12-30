// Cau de sap xep va nghe chep theo cap: HSK1 soan tay, cac cap sau cat tu cau vi du cua tu vung.
import { LEVELS } from '../data/levels'
import { SENTENCES } from '../data/sentenceBuilder'
import { splitPinyin } from './splitPinyin'

const MIN_CHUNKS = 4
const MAX_CHUNKS = 8
const HAN = /[\u4e00-\u9fff]/
const ERHUA = /^(?!er$).+r$/i // nǎr la hai chu

// Phien am viet lien theo tu nen dem am tiet la biet cat chu Han o dau; lech so am thi bo cau do
function cut({ hanzi, pinyin, meaning }) {
  const chars = [...hanzi]
  const chunks = []
  let at = 0
  for (const word of pinyin.split(/\s+/)) {
    let need = splitPinyin(word).reduce((n, syllable) => n + (ERHUA.test(syllable.normalize('NFD').replace(/[\u0300-\u036f]/g, '')) ? 2 : 1), 0)
    if (!need) return null
    let chunk = ''
    while (need > 0 && at < chars.length) {
      if (HAN.test(chars[at])) need -= 1
      chunk += chars[at++]
    }
    while (at < chars.length && !HAN.test(chars[at])) chunk += chars[at++]
    if (need) return null
    chunks.push(chunk)
  }
  return at === chars.length ? { chunks, pinyin, meaning } : null
}

const cache = new Map()

export function sentencesOf(rank) {
  if (rank <= 1) return SENTENCES
  if (!cache.has(rank)) {
    const list = (LEVELS[rank - 1]?.words ?? [])
      // Cau hai ve doi cho van dung, khong cham duoc
      .filter((w) => w.example && !/[，；：、“]/.test(w.example.hanzi))
      .map((w) => cut(w.example))
      .filter((s) => s && s.chunks.length >= MIN_CHUNKS && s.chunks.length <= MAX_CHUNKS)
      // "Hom nay toi" va "Toi hom nay" deu dung: dan san hai khoi dau de chi con mot cach xep
      .map((s) => (s.chunks.length > MIN_CHUNKS ? { ...s, chunks: [s.chunks[0] + s.chunks[1], ...s.chunks.slice(2)] } : s))
    cache.set(rank, list)
  }
  return cache.get(rank)
}
