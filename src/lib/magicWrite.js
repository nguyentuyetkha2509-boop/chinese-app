import { STROKES } from '../data/magicStrokes.js'

// Nhan dang chu viet tay cho tro Chu than. So hai "dam diem" co huong net voi nhau thay vi so
// tung net theo thu tu, nen viet sai thu tu, viet nguoc net hay noi hai net lien deu van nhan ra.

const POINTS = 64
const CLOSE = 0.04 // so voi co chu: diem gan hon the nay la do tay run, bo bot
const ANGLE_WEIGHT = 0.22
const COUNT_WEIGHT = 0.004
const STROKE_POINTS = 8
const STROKE_SHARE = 0.3
const JOIN_COST = 0.012
const SHORTLIST = 10

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])
const lengthOf = (stroke) => stroke.reduce((sum, p, i) => sum + (i ? dist(p, stroke[i - 1]) : 0), 0)

// Dua ve cung mot khung. Chi keo gian mot nua do lech ngang doc: viet hoi bet hay hoi cao
// van khop, ma net don that su dai hay ngan khong bi bop thanh o vuong.
function fit(strokes) {
  const all = strokes.flat()
  const xs = all.map((p) => p[0])
  const ys = all.map((p) => p[1])
  const [left, top] = [Math.min(...xs), Math.min(...ys)]
  const w = Math.max(Math.max(...xs) - left, 1e-3)
  const h = Math.max(Math.max(...ys) - top, 1e-3)
  const big = Math.max(w, h)
  const kx = Math.max(Math.sqrt(w / big), 0.25) / w
  const ky = Math.max(Math.sqrt(h / big), 0.25) / h
  return strokes.map((s) => s.map(([x, y]) => [(x - left - w / 2) * kx, (y - top - h / 2) * ky]))
}

// Rai diem deu theo do dai muc, moi diem kem huong net
function toCloud(strokes) {
  const fitted = fit(strokes)
  const total = fitted.reduce((sum, s) => sum + lengthOf(s), 0) || 1
  const step = total / POINTS
  const cloud = []
  for (const stroke of fitted) {
    let next = step / 2
    let walked = 0
    const before = cloud.length
    for (let i = 1; i < stroke.length; i++) {
      const [a, b] = [stroke[i - 1], stroke[i]]
      const len = dist(a, b)
      if (!len) continue
      const angle = Math.atan2(b[1] - a[1], b[0] - a[0])
      while (next <= walked + len) {
        const t = (next - walked) / len
        cloud.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, angle])
        next += step
      }
      walked += len
    }
    // Net cham ngan hon mot buoc van phai co mat, neu khong 火 va 人 se nhu nhau
    if (cloud.length === before) cloud.push([...stroke[Math.floor(stroke.length / 2)], angleOf(stroke)])
  }
  return cloud
}

const angleOf = (stroke) => Math.atan2(stroke.at(-1)[1] - stroke[0][1], stroke.at(-1)[0] - stroke[0][0])

// Khoang cach trung binh tu moi diem cua a den diem gan nhat cua b. Goc lay theo sin nen
// viet nguoc chieu khong bi tinh la sai.
function oneWay(a, b) {
  let sum = 0
  for (const p of a) {
    let best = Infinity
    for (const q of b) {
      const dx = p[0] - q[0]
      const dy = p[1] - q[1]
      const turn = Math.sin(p[2] - q[2]) * ANGLE_WEIGHT
      const d = dx * dx + dy * dy + turn * turn
      if (d < best) best = d
    }
    sum += Math.sqrt(best)
  }
  return sum / a.length
}

// Tay run tao ra nhieu doan cuc ngan huong lung tung: bo bot diem sat nhau truoc khi tinh huong
export function smooth(stroke, gap) {
  const out = [stroke[0]]
  for (const p of stroke) if (dist(p, out.at(-1)) >= gap) out.push(p)
  if (out.length > 1 && out.at(-1) !== stroke.at(-1)) out[out.length - 1] = stroke.at(-1)
  return out.length > 1 ? out : [stroke[0], stroke.at(-1)]
}

// Rut net ve so diem co dinh de so hai net voi nhau
function resample(stroke) {
  const total = lengthOf(stroke)
  if (!total) return Array(STROKE_POINTS).fill(stroke[0])
  const out = []
  let i = 1
  let walked = 0
  for (let k = 0; k < STROKE_POINTS; k++) {
    const goal = (total * k) / (STROKE_POINTS - 1)
    while (i < stroke.length - 1 && walked + dist(stroke[i - 1], stroke[i]) < goal) walked += dist(stroke[i - 1], stroke[i++])
    const t = Math.min(1, (goal - walked) / (dist(stroke[i - 1], stroke[i]) || 1))
    out.push([0, 1].map((c) => stroke[i - 1][c] + (stroke[i][c] - stroke[i - 1][c]) * t))
  }
  return out
}

function strokeGap(a, b) {
  let ahead = 0
  let back = 0
  for (let i = 0; i < STROKE_POINTS; i++) {
    ahead += dist(a[i], b[i])
    back += dist(a[i], b[STROKE_POINTS - 1 - i])
  }
  return Math.min(ahead, back) / STROKE_POINTS
}

// Ghep net viet voi net mau theo cap gan nhau nhat, khong can biet thu tu
function pairUp(mine, theirs) {
  const pairs = []
  mine.forEach((a, i) => theirs.forEach((b, j) => pairs.push([strokeGap(a.points, b.points), i, j])))
  pairs.sort((x, y) => x[0] - y[0])
  const usedA = new Set()
  const usedB = new Set()
  let sum = 0
  let weight = 0
  for (const [gap, i, j] of pairs) {
    if (usedA.has(i) || usedB.has(j)) continue
    usedA.add(i)
    usedB.add(j)
    // Net ngan van phai co tieng noi: 火 va 人, 水 va 冰 chi khac nhau o vai cham
    const w = 0.15 + (mine[i].length + theirs[j].length) / 2
    sum += gap * w
    weight += w
  }
  const lost = Math.abs(mine.length - theirs.length)
  return (sum + lost * 0.05) / weight
}

const pack = (raw) => ({ raw, points: resample(raw), length: lengthOf(raw) })

// Ben nao nhieu net hon thi thu noi hai net lien nhau, vi viet nhanh hay keo mot net thanh hai chu
function strokeScore(mine, theirs) {
  let [many, few] = mine.length > theirs.length ? [mine, theirs] : [theirs, mine]
  let best = pairUp(many, few)
  for (let round = 0; round < 3 && many.length > few.length; round++) {
    let pick = null
    for (let i = 0; i + 1 < many.length; i++) {
      const joined = [...many.slice(0, i), pack([...many[i].raw, ...many[i + 1].raw]), ...many.slice(i + 2)]
      const score = pairUp(joined, few) + (round + 1) * JOIN_COST
      if (!pick || score < pick.score) pick = { score, joined }
    }
    best = Math.min(best, pick.score)
    many = pick.joined
  }
  return best
}

export const makeTemplates = (strokesByChar) => Object.entries(strokesByChar).map(([char, strokes]) => ({ char, count: strokes.length, cloud: toCloud(strokes), strokes: fit(strokes).map((s) => pack(s)) }))
const TEMPLATES = makeTemplates(STROKES)

// strokes: [[[x, y], ...], ...] don vi nao cung duoc. Tra ve cac chu xep tu giong nhat, d cang nho cang giong.
export function rank(strokes, templates = TEMPLATES) {
  const ink = strokes.filter((s) => s.length > 0)
  if (!ink.length) return []
  const all = ink.flat()
  const size = Math.max(...[0, 1].map((k) => Math.max(...all.map((p) => p[k])) - Math.min(...all.map((p) => p[k]))))
  const clean = ink.map((s) => smooth(s, size * CLOSE))
  const cloud = toCloud(clean)
  const mine = fit(clean).map(pack)
  // So dam diem truoc de loc, roi moi so tung net vi buoc nay cham hon
  return templates.map((t) => ({ t, near: (oneWay(cloud, t.cloud) + oneWay(t.cloud, cloud)) / 2 + Math.abs(t.count - ink.length) * COUNT_WEIGHT }))
    .sort((a, b) => a.near - b.near)
    .slice(0, SHORTLIST)
    .map(({ t, near }) => ({ char: t.char, near, d: near * (1 - STROKE_SHARE) + strokeScore(mine, t.strokes) * STROKE_SHARE }))
    .sort((a, b) => a.d - b.d)
}

const SURE = 0.125
const LOST = 0.2
const GAP = 1.08

// status: sure (hoa phep luon) | unsure (hoi lai voi 3 chu gan nhat) | lost (khong giong chu nao) | empty
export function read(strokes) {
  const list = rank(strokes)
  if (!list.length) return { status: 'empty', top: [] }
  const top = list.slice(0, 3).map((x) => x.char)
  const [first, second] = list
  if (first.d > LOST) return { status: 'lost', top }
  return { status: first.d < SURE && second.d > first.d * GAP ? 'sure' : 'unsure', top }
}
