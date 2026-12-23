// Sinh de cho hai tro luyen doc cua gau (Tim ban, Don phong). Ham thuan de kiem tra duoc bang script.
import { FIND_SLOTS, TIDY_PLACES, TIDY_THINGS } from '../data/school'
import { shuffle } from './quiz'

const pick = (list) => list[Math.floor(Math.random() * list.length)]
const capital = (s) => s[0].toUpperCase() + s.slice(1)

// So dac diem moi con gau va so con trong tung van: cang ve sau cang giong nhau nen phai doc het cau.
const findSetup = (round) => (round < 2 ? { slots: 2, count: 4 } : round < 5 ? { slots: 3, count: 6 } : { slots: 4, count: 6 })

const join = (slot, form, key) => {
  const [h, p, m] = FIND_SLOTS[slot][form]
  const [ih, ip, im] = FIND_SLOTS[slot].items[key]
  return { hanzi: `${h}${ih}。`, pinyin: `${p} ${ip}.`, meaning: `${m} ${im}.` }
}

const same = (a, b) => Object.keys(a).every((slot) => a[slot] === b[slot])

export function buildFind(round) {
  const { slots, count } = findSetup(round)
  const names = shuffle(Object.keys(FIND_SLOTS)).slice(0, slots)
  // null la khong mang gi o vi tri do
  const roll = (slot, except) => pick([...Object.keys(FIND_SLOTS[slot].items), null].filter((k) => k !== except))
  const target = Object.fromEntries(names.map((s) => [s, roll(s)]))
  const pandas = [target]
  while (pandas.length < count) {
    // Doi mot hai dac diem cua con dung de con sai nao cung khop mot phan loi ta
    const other = { ...target }
    for (const s of shuffle(names).slice(0, 1 + Math.floor(Math.random() * 2))) other[s] = roll(s, target[s])
    if (!pandas.some((p) => same(p, other))) pandas.push(other)
  }

  const facts = []
  for (const slot of names) {
    if (target[slot] === null) {
      const [hanzi, pinyin, meaning] = FIND_SLOTS[slot].none
      facts.push({ slot, clue: { hanzi, pinyin, meaning }, fits: (p) => p[slot] === null })
      continue
    }
    facts.push({ slot, clue: join(slot, 'wear', target[slot]), fits: (p) => p[slot] === target[slot] })
    // Loi ta phu dinh, chi dung ve sau va khi co con khac dang mang mon do
    const rival = pandas.find((p) => p[slot] !== null && p[slot] !== target[slot])
    if (round >= 4 && rival) facts.push({ slot, clue: join(slot, 'not', rival[slot]), fits: (p) => p[slot] !== null && p[slot] !== rival[slot] })
  }

  let left = pandas
  const clues = []
  for (const fact of shuffle(facts)) {
    const next = left.filter(fact.fits)
    if (next.length === left.length) continue
    clues.push(fact.clue)
    left = next
    if (left.length === 1) break
  }
  return { target, pandas: shuffle(pandas), clues }
}

const TIDY_THING_COUNT = 5

export function buildTidy(round) {
  const things = shuffle(TIDY_THINGS).slice(0, TIDY_THING_COUNT)
  const places = shuffle(TIDY_PLACES)
  const spots = shuffle(places.flatMap((p) => p.spots.map((s, i) => ({ ...s, id: `${p.key}${i}` }))))
  // Van 1-2 goi ten, van 3-5 ta vat, tu van 6 hai viec lien tiep
  const steps = Array.from({ length: round < 5 ? 1 : 2 }, (_, i) => ({ thing: things[i], spot: spots[i], hinted: round >= 2 && (round < 5 || i === 0) }))
  const parts = steps.map(({ thing, spot, hinted }) => {
    const [h, p, m] = hinted ? thing.hint : thing.name
    const [sh, sp, sm] = spot.text
    return { hanzi: `把${h}放在${sh}`, pinyin: `bǎ ${p} fàng zài ${sp}`, meaning: `đặt ${m} ${sm}` }
  })
  const [a, b] = parts
  const order = b
    ? { hanzi: `先${a.hanzi}，再${b.hanzi}。`, pinyin: `Xiān ${a.pinyin}, zài ${b.pinyin}.`, meaning: `Trước tiên ${a.meaning}, rồi ${b.meaning}.` }
    : { hanzi: `请${a.hanzi}。`, pinyin: `Qǐng ${a.pinyin}.`, meaning: `${capital(a.meaning)} nhé.` }
  return { things: shuffle(things), places, steps, order }
}
