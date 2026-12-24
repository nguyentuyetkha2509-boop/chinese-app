// Cham chu viet tay trong de thi thu. Dung chung bo nhan dang cua tro Chu than, nhung o day da biet
// chu phai viet nen chi can hoi: net muc nay co giong chu do hon moi chu khac khong.
import { unpack } from '../data/magicStrokes'
import { WRITE_STROKES } from '../data/exams/writeStrokes'
import { makeTemplates, rank } from './magicWrite'

let templates = null
const strokesOf = {}
export const modelStrokes = (char) => (WRITE_STROKES[char] ? (strokesOf[char] ??= unpack(WRITE_STROKES[char])) : [])

const LOST = 0.2
const TIE = 1.03
// Thieu hay thua qua nhieu net thi sai du dang chu van gan giong. Noi net thi duoc tha nhieu hon.
const okCount = (mine, need) => mine <= need + 2 && mine >= Math.ceil(need * 0.7)

const cache = new WeakMap()
export function writtenRight(ink, char) {
  if (!ink?.length) return false
  const old = cache.get(ink)
  if (old?.char === char) return old.ok
  templates ??= makeTemplates(Object.fromEntries(Object.keys(WRITE_STROKES).map((c) => [c, modelStrokes(c)])))
  const list = rank(ink, templates)
  const mine = list.find((x) => x.char === char)
  const ok = Boolean(mine) && mine.d < LOST && mine.d <= list[0].d * TIE && okCount(ink.length, modelStrokes(char).length)
  cache.set(ink, { char, ok })
  return ok
}
