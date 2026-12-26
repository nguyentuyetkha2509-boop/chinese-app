// Gop tien do cua hai may thanh mot, khong may nao mat gi. Toan ham thuan.
//
// Truoc day khi hai ben deu co du lieu thi app bat nguoi hoc chon "Tai ve" hay "Day len",
// chon ben nao cung mat ben kia, va chua chon thi viec sao luu bi khoa ma khong bao gi.
//
// Quy uoc: a la ban tren may chu, b la ban tren may nay. Bang nhau thi lay a va mang thi
// giu thu tu cua a, de khi b khong co gi moi thi ket qua giong het a va khong phai ghi lai.
const num = (x) => (Number.isFinite(x) ? x : 0)
const max = (a, b) => Math.max(num(a), num(b))
const union = (a, b) => [...new Set([...(a ?? []), ...(b ?? [])])]

function mergeMap(a, b, pick) {
  const out = { ...a }
  for (const [k, v] of Object.entries(b ?? {})) out[k] = k in out ? pick(out[k], v) : v
  return out
}
const maxMap = (a, b) => mergeMap(a, b, max)

// So dem theo ngay: ngay moi hon thang, cung ngay thi lay so lon hon tung truong.
function byDay(a, b, field = 'date') {
  if (!a || !b) return a ?? b
  if (a[field] === b[field]) return mergeMap(a, b, (x, y) => (typeof x === 'number' && typeof y === 'number' ? Math.max(x, y) : x ?? y))
  return (b[field] ?? '') > (a[field] ?? '') ? b : a
}

const newerCard = (a, b) => {
  if (num(a.updatedAt) !== num(b.updatedAt)) return num(b.updatedAt) > num(a.updatedAt) ? b : a
  return num(b.due) > num(a.due) ? b : a
}

const mergeExam = (a, b) => ({
  ...((b.date ?? '') > (a.date ?? '') ? { ...a, ...b } : { ...b, ...a }),
  ...(a.best === undefined && b.best === undefined ? {} : { best: max(a.best, b.best) }),
  done: Boolean(a.done || b.done),
  ...(a.passed === undefined && b.passed === undefined ? {} : { passed: Boolean(a.passed || b.passed) })
})

// Tro lon la mot trang thai lien ket (von, kho hang, cong trinh), tron hai ban se ra so lieu
// vo ly. Lay nguyen ban di xa hon, bang nhau thi theo ban choi gan nhat.
function furtherGame(a, b, base, score) {
  if (!a || !b) return a ?? b ?? null
  const [x, y] = [score(a), score(b)]
  return x === y ? base : x > y ? a : b
}
const income = (s) => num(s.total)
const spells = (s) => (s.found?.length ?? 0) + (s.wrote?.length ?? 0) + Object.values(s.ways ?? {}).flat().length

function mergePlayed(a, b, base) {
  if (!a?.byGame || !b?.byGame || a.date !== b.date) return a && b ? ((b.date ?? '') > (a.date ?? '') ? b : a) : base
  return { date: a.date, byGame: maxMap(a.byGame, b.byGame) }
}

export function mergePet(a, b) {
  if (!a || !b) return a ?? b ?? null
  // Cung startXp la cung mot con gau. Khac nhau la moi may nhan nuoi mot con: giu con than
  // hon, con do dac va thanh tich thi gop het.
  const same = a.startXp === b.startXp
  const later = num(b.at) > num(a.at) ? b : a
  const base = same || num(a.love) === num(b.love) ? later : num(b.love) > num(a.love) ? b : a
  const out = {
    ...base,
    love: max(a.love, b.love),
    owned: union(a.owned, b.owned),
    tasted: union(a.tasted, b.tasted),
    petted: byDay(a.petted, b.petted),
    played: mergePlayed(a.played, b.played, base.played),
    giftCount: byDay(a.giftCount, b.giftCount) ?? null,
    tripCount: byDay(a.tripCount, b.tripCount) ?? null,
    tycoon: furtherGame(a.tycoon, b.tycoon, base.tycoon, income),
    shop: furtherGame(a.shop, b.shop, base.shop, income),
    magic: furtherGame(a.magic, b.magic, base.magic, spells)
  }
  for (const k of ['best', 'trips', 'school', 'aloud', 'cases', 'films', 'songs']) out[k] = maxMap(a[k], b[k])
  // La truc tinh tu startXp, spent, bonus nen ba so nay phai di cung mot con gau
  if (same) Object.assign(out, { spent: max(a.spent, b.spent), bonus: max(a.bonus, b.bonus) })
  return out
}

const longerStats = (a, b) => (num(b.total) > num(a.total) ? b : a)

const RULES = {
  srs: (a, b) => mergeMap(a, b, newerCard),
  streak: (a, b) => byDay(a, b, 'lastDay'),
  toneStats: longerStats,
  toneStatsByLevel: (a, b) => mergeMap(a, b, longerStats),
  writingStats: (a, b) => ({ ...a, practiced: union(a.practiced, b.practiced) }),
  writingPerfectCount: max,
  xp: max,
  dailyXp: byDay,
  newWordsToday: byDay,
  reviewsToday: byDay,
  dailyCombo: byDay,
  lessonStages: (a, b) => mergeMap(a, b, (x, y) => (num(y.done) > num(x.done) ? y : x)),
  journeyProgress: (a, b) => ({ roleplayDone: union(a.roleplayDone, b.roleplayDone), claimed: union(a.claimed, b.claimed) }),
  pandaPet: mergePet,
  examResults: (a, b) => mergeMap(a, b, mergeExam),
  seriesProgress: (a, b) => mergeMap(a, b, (x, y) => ({ done: maxMap(x.done, y.done) }))
}

export function mergeProgress(a, b) {
  return Object.fromEntries(
    union(Object.keys(a), Object.keys(b)).map((k) => {
      if (a[k] === undefined || a[k] === null) return [k, b[k] ?? null]
      if (b[k] === undefined || b[k] === null) return [k, a[k]]
      if (RULES[k]) return [k, RULES[k](a[k], b[k])]
      // Con lai la cac danh sach "da xong" (completed...)
      return [k, Array.isArray(a[k]) && Array.isArray(b[k]) ? union(a[k], b[k]) : a[k]]
    })
  )
}

// So sanh khong phu thuoc thu tu khoa
export function sameData(a, b) {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every((k) => k in b && sameData(a[k], b[k]))
}
