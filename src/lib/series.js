// Luat phim bo: trai kich ban thanh mot dai canh theo lua chon, dung san khau, luu tien do. Ham thuan.
export const SERIES_KEY = 'seriesProgress'
export const DRAFT_KEY = 'seriesDraft'

// Trai cac canh theo lua chon da chon (picks: thu tu canh chon -> 0/1). Gap cho chua chon thi dung o do,
// nho vay vi tri trong phim chi la mot so dem.
export function unroll(beats, picks, flags = {}) {
  const out = []
  const now = { ...flags }
  const shown = (b) => !b.if || now[b.if]
  for (const [at, beat] of beats.entries()) {
    if (!shown(beat)) continue
    out.push({ ...beat, at })
    if (!beat.choice) continue
    if (picks[at] === undefined) break
    const { line, set, then } = beat.choice[picks[at]]
    if (set) now[set] = true
    out.push({ who: 'me', line }, ...then.filter(shown))
  }
  return out
}

// San khau tai canh `index`: doi canh thi nguoi va do vat tu mat
export function setting(list, index) {
  let s = { scene: null, on: null, prop: null, dark: false }
  for (const b of list.slice(0, index + 1)) {
    if (b.scene) s = { scene: b.scene, on: null, prop: null, dark: false }
    for (const k of ['on', 'prop', 'dark']) if (b[k] !== undefined) s[k] = b[k]
  }
  return s
}

export const starsFor = (misses) => (misses === 0 ? 3 : misses <= 2 ? 2 : 1)
export const doneOf = (all, series) => all?.[series.key]?.done ?? {}

// Tap dang mo: tap dau tien chua xem xong
export const nextEpisode = (all, series) => series.episodes.findIndex((_, i) => doneOf(all, series)[i + 1] === undefined)

export function finishEpisode(all, series, index, stars) {
  const done = doneOf(all, series)
  const first = done[index + 1] === undefined
  return { first, all: { ...all, [series.key]: { done: { ...done, [index + 1]: Math.max(done[index + 1] ?? 0, stars) } } } }
}
