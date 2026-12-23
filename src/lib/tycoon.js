// Luat tro "Trum nha dat Thuong Hai": sinh don hang, cham dieu kien, tinh tien. Toan ham thuan,
// so ngau nhien truyen vao duoc de script kiem tra chay lai dung mot don.
import { ATTRS, BARGAIN, BUILDINGS, CLIENTS, DAYPARTS, DISTRICTS, HAPPY, HELLOS, KINDS, RANKS, REQUESTS, SPECIALS, TALKS, VISIT, WEEKDAYS } from '../data/tycoon'
import { todayKey } from './date'

export const DAY_LEAVES = 15
export const DAY_XP = 60
const XP_PER_DEAL = 3
export const SHOW_COST = 200
const BASE_FEE = [0, 2, 4, 8, 14]

/* ---------- So: chu Han, phien am, cach noi tieng Viet ---------- */

const DIGITS = [['零', 'líng'], ['一', 'yī'], ['二', 'èr'], ['三', 'sān'], ['四', 'sì'], ['五', 'wǔ'], ['六', 'liù'], ['七', 'qī'], ['八', 'bā'], ['九', 'jiǔ']]
const UNITS = [[1000, '千', 'qiān'], [100, '百', 'bǎi'], [10, '十', 'shí']]

// Doc mot so duoi 10.000. 两 dung truoc 百/千, 一 bien dieu yì truoc 百/千
function readSmall(n, inner = false) {
  let h = ''
  const p = []
  let rest = n
  let gap = false
  for (const [size, uh, up] of UNITS) {
    const d = Math.floor(rest / size)
    rest %= size
    if (!d) {
      gap = gap || h !== ''
      continue
    }
    if (gap) { h += '零'; p.push('líng') }
    gap = false
    if (size === 10 && d === 1 && !h && !inner) { h += '十'; p.push('shí'); continue }
    const two = d === 2 && size >= 100
    const one = d === 1 && size >= 100
    h += (two ? '两' : DIGITS[d][0]) + uh
    p.push((two ? 'liǎng' : one ? 'yì' : DIGITS[d][1]) + up)
  }
  if (rest) {
    if (gap) { h += '零'; p.push('líng') }
    h += DIGITS[rest][0]
    // Hang chuc va hang don vi viet lien: èrshíwǔ, shí'èr
    const last = p.length - 1
    if (last >= 0 && p[last].endsWith('shí')) p[last] += (rest === 2 ? "'" : '') + DIGITS[rest][1]
    else p.push(DIGITS[rest][1])
  }
  return { h, p: p.join(' ') }
}

export function readNumber(n) {
  if (n === 0) return { h: '零', p: 'líng' }
  if (n < 10000) return readSmall(n)
  const big = Math.floor(n / 10000)
  const rest = n % 10000
  const head = big === 2 ? { h: '两', p: 'liǎng' } : big === 1 ? { h: '一', p: 'yí' } : readSmall(big)
  const tail = rest ? readSmall(rest, true) : { h: '', p: '' }
  const zero = rest && rest < 1000
  return { h: `${head.h}万${zero ? '零' : ''}${tail.h}`, p: `${head.p}wàn${zero ? ' líng' : ''}${tail.p ? ` ${tail.p}` : ''}` }
}

const viet = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
// 500万 = 5 trieu: doi san vi day la cho nguoi Viet hay nham nhat
function vietWan(n) {
  if (n < 100) return `${viet(n * 10000)} tệ`
  return `${String(n / 100).replace('.', ',')} triệu tệ`
}

function numberTools(random) {
  const num = (n) => ({ h: String(n), p: readNumber(n).p, v: viet(n) })
  // Loi noi cua khach luc thi viet so A Rap, luc thi viet chu Han de luyen doc ca hai
  const talk = (n) => (random() < 0.45 ? { ...num(n), h: readNumber(n).h } : num(n))
  const wan = (n, spoken = false) => {
    const words = spoken && random() < 0.45
    const r = readNumber(n)
    const one = n === 1 ? 'yí' : n === 2 ? 'liǎng' : r.p
    return { h: `${words ? (n === 2 ? '两' : r.h) : n}万`, p: `${one} wàn`, v: vietWan(n) }
  }
  const count = (n) => (n === 2 ? { h: '两', p: 'liǎng', v: '2' } : { h: readNumber(n).h, p: n === 1 ? 'yí' : readNumber(n).p, v: String(n) })
  const room = (n) => {
    const halls = n >= 3 ? 2 : 1
    return { h: `${count(n).h}室${count(halls).h}厅`, p: `${count(n).p} shì ${halls === 2 ? 'liǎng' : 'yì'} tīng`, v: `${n} phòng ngủ ${halls} phòng khách` }
  }
  const price = (h) => (isBuy(h.kind) ? wan(h.price) : num(h.price))
  return { num, talk, wan, count, room, price }
}

const isBuy = (kind) => kind === 'used' || kind === 'new'

function dice(random) {
  const int = (a, b) => a + Math.floor(random() * (b - a + 1))
  const pick = (list) => list[Math.floor(random() * list.length)]
  // Ngan sach tron so nhu nguoi that noi, khong bao gio duoi gia nha dung
  const roundUp = (n) => {
    const step = n >= 10000 ? 1000 : n >= 2000 ? 500 : n >= 1000 ? 100 : n >= 200 ? 50 : 10
    return Math.ceil(n / step) * step
  }
  const mix = (list) => {
    const out = [...list]
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      ;[out[i], out[j]] = [out[j], out[i]]
    }
    return out
  }
  return { int, pick, roundUp, mix, random }
}

/* ---------- Sinh nha ---------- */

// Cac rang buoc doi thuc: nha cao tang phai co thang may, view song phai o quan ven song va tang cao,
// gia theo don gia tung quan... nguoi trong nghe nhin vao khong thay vo ly
function makeHouse(kind, r, tier) {
  const district = r.pick(DISTRICTS)
  const h = { kind, district: district.key }
  const shop = kind === 'shop'
  h.rooms = r.pick([1, 1, 2, 2, 2, 3, 3, 4])
  const [lo, hi] = shop ? [20, 220] : [[32, 55], [55, 92], [85, 142], [128, 210]][h.rooms - 1]
  h.size = r.int(lo, hi)
  h.total = kind === 'new' ? r.int(11, 33) : r.random() < 0.4 ? r.int(5, 6) : r.int(8, 33)
  h.floor = r.int(1, h.total)
  h.lift = h.total > 6 || r.random() < 0.15
  h.facing = r.pick(tier >= 3 ? ['south', 'both', 'north', 'east', 'west'] : ['south', 'south', 'north', 'east', 'west'])
  h.metro = r.pick([2, 3, 4, 5, 6, 8, 9, 12, 14, 20, 22, 25, 30])
  const ripple = 0.85 + r.random() * 0.3
  if (isBuy(kind)) h.price = Math.round(h.size * district.unit * ripple * (kind === 'new' ? 1.1 : 1))
  else if (shop) h.price = Math.round((h.size * district.unit * 32 * ripple) / 100) * 100
  else h.price = Math.round((h.size * district.unit * 11 * ripple) / 100) * 100
  h.view = district.river && h.floor >= 10 && r.random() < 0.5 ? 'river' : r.pick(['park', 'none'])
  h.service = r.int(2, 9)
  h.ratio = r.int(68, 86)
  for (const [key, a] of Object.entries(ATTRS)) {
    if (!(key in h)) h[key] = r.pick(a.values)
  }
  return h
}

const levelOk = (tier) => (x) => (x[3] ?? 1) <= tier && (x[4] ?? 4) >= tier

function sayAttr(key, house, N, tier, r) {
  const all = ATTRS[key].say(house, key, N)
  const fit = all.filter(levelOk(tier))
  return r.pick(fit.length ? fit : all).slice(0, 3)
}

const HEAD = ['district', 'rooms', 'price']
const NEED_COUNT = [0, 2, 3, 3, 4]
const BODY_COUNT = [0, 3, 4, 4, 5]

function tryDeal(tier, r, N, weak) {
  const kind = tier === 1 ? 'rent' : r.pick(Object.keys(KINDS).filter((k) => KINDS[k].tier <= tier).flatMap((k) => (k === 'rent' ? [k, k] : [k])))
  const target = makeHouse(kind, r, tier)
  const usable = REQUESTS.filter((q) => {
    const a = ATTRS[q.attr]
    return q.tier <= tier && a.tier <= tier && a.kinds.includes(kind) && (!q.kinds || q.kinds.includes(kind))
  })
  // Diem hay sai xuat hien nhieu hon; cau dung bac hien tai duoc uu tien de len bac thay khac han
  const ranked = usable
    .map((q) => ({ q, w: r.random() / (1 + (weak[q.attr] ?? 0) * 0.5 + (q.tier === tier && tier > 1 ? 1 : 0)) }))
    .sort((a, b) => a.w - b.w)
  const needs = []
  for (const { q } of ranked) {
    if (needs.length === NEED_COUNT[tier]) break
    if (needs.some((x) => x.q.attr === q.attr)) continue
    const param = q.pick ? q.pick(target, r) : undefined
    if (param === null || q.test(target, param) !== true) continue
    needs.push({ q, param })
  }
  if (needs.length < NEED_COUNT[tier]) return null
  // Nhieu nhat hai cau o phan dau tin (quan, phong, gia), con lai phai nam trong than tin
  if (needs.filter((x) => HEAD.includes(x.q.attr)).length > 2) return null

  const must = [...new Set(needs.flatMap((x) => [x.q.attr, ...(x.q.needs ?? [])]))].filter((k) => !HEAD.includes(k))
  const spare = r.mix(Object.keys(ATTRS).filter((k) => !HEAD.includes(k) && !must.includes(k) && ATTRS[k].kinds.includes(kind) && ATTRS[k].tier <= tier))
  const body = [...must, ...spare.slice(0, Math.max(0, BODY_COUNT[tier] - must.length))]
  const asked = new Set(needs.flatMap((x) => [x.q.attr, ...(x.q.needs ?? [])]))
  const freeKey = tier >= 2 && r.random() < 0.4 ? body.find((k) => !asked.has(k) && ATTRS[k].free) : null

  // Hai tin con lai: moi tin lech 1-2 dieu kien, va khong tin nao ro rang vo ly hay mo ho
  const others = []
  const missed = new Set()
  for (let i = 0; i < 500 && others.length < 2; i++) {
    const fresh = makeHouse(kind, r, tier)
    const h = { ...fresh }
    // Giu lai phan lon dieu khach can tu nha dung, neu khong tin nha sai se lech het va qua de loai
    const keep = needs.length - (r.random() < 0.7 ? 1 : 2)
    for (const { q } of r.mix(needs).slice(0, keep)) {
      if (q.attr === 'rooms' || q.attr === 'size') { h.rooms = target.rooms; h.size = target.size }
      else if (q.attr === 'district') h.district = target.district
      else if (q.attr === 'floor' || q.attr === 'lift' || q.attr === 'view') { h.floor = target.floor; h.total = target.total; h.lift = target.lift }
      else if (q.attr !== 'price') h[q.attr] = target[q.attr]
    }
    if (!sane(h)) continue
    const marks = needs.map(({ q, param }) => q.test(h, param))
    const wrong = marks.filter((x) => x === false).length
    if (marks.includes(null) || wrong < 1 || wrong > 2) continue
    // Hai tin sai nen sai khac nhau, de khong loai duoc ca hai chi bang mot cau
    const first = needs[marks.indexOf(false)].q.attr
    if (i < 250 && (missed.has(first) || (others.length && wrong === 1 && missed.has(first)))) continue
    if ([target, ...others].some((x) => x.price === h.price)) continue
    missed.add(first)
    others.push(h)
  }
  if (others.length < 2) return null

  const line = needs.map(({ q, param }) => {
    const all = q.say(param, N)
    const fit = all.filter(levelOk(tier))
    return { attr: q.attr, text: r.pick(fit.length ? fit : all).slice(0, 3), q, param }
  })
  const order = r.mix([target, ...others])
  const heads = kind === 'shop' ? ['district', 'price'] : HEAD
  // Chot cach viet mot lan cho moi tin, de loi giai thich trich dung nguyen van cau tren tin
  const words = order.map((h) => Object.fromEntries([...heads, ...body].map((k) => [k, sayAttr(k, h, N, tier, r)])))
  const houses = order.map((h, i) => ({
    raw: h,
    fits: h === target,
    head: heads.map((k) => words[i][k]),
    body: body.map((k) => ({ attr: k, text: words[i][k] })),
    misses: line.filter((x) => x.q.test(h, x.param) === false).map((x) => ({
      need: x.text,
      has: [...new Set([x.attr, ...(x.q.needs ?? [])])].map((k) => words[i][k]),
      attr: x.attr,
      why: x.q.why?.(h, x.param, N) ?? null
    }))
  }))
  return {
    tier,
    kind,
    needs: line.map(({ attr, text }) => ({ attr, text })),
    free: freeKey ? { attr: freeKey, text: ATTRS[freeKey].free } : null,
    houses,
    right: order.indexOf(target),
    shown: body
  }
}

function sane(h) {
  if (h.floor > h.total || (h.total > 6 && !h.lift)) return false
  if (h.view === 'river' && (h.floor < 10 || !DISTRICTS.find((d) => d.key === h.district).river)) return false
  if (h.kind === 'shop') return true
  const [lo, hi] = [[32, 55], [55, 92], [85, 142], [128, 210]][h.rooms - 1]
  return h.size >= lo && h.size <= hi && priceSane(h)
}

// Gia giu nguyen tu nha goc trong khi quan/dien tich co the da doi, nen kiem lai don gia
function priceSane(h) {
  const unit = DISTRICTS.find((d) => d.key === h.district).unit
  const fair = isBuy(h.kind) ? h.size * unit : h.size * unit * 11
  return h.price > fair * 0.7 && h.price < fair * 1.45
}

/* ---------- Buoc hai: tra loi khach / mac ca / hen gio ---------- */

const money = (N, kind, n) => {
  if (isBuy(kind)) return N.wan(n)
  const m = N.num(n)
  return { h: `${m.h}元`, p: `${m.p} yuán`, v: `${m.v} tệ` }
}

function makeAsk(deal, r, N) {
  const house = deal.houses[deal.right]
  const used = new Set(deal.needs.map((x) => x.attr))
  const keys = r.mix(deal.shown.filter((k) => !used.has(k) && (k !== 'floor' || !used.has('lift'))))
  const key = keys[0] ?? deal.shown[0]
  if (!key) return null
  const answer = sayAttr(key, house.raw, N, deal.tier, r)
  const wrongs = []
  const seen = new Set([ATTRS[key].say(house.raw, key, N)[0][0]])
  const push = (text, id, note) => { if (!seen.has(id)) { seen.add(id); wrongs.push({ text, note }) } }
  const NOT_TRUE = 'Trái với tin nhà. Nói sai với khách là mất uy tín.'
  for (let i = 0; i < 30 && wrongs.length < 2; i++) {
    const h = makeHouse(deal.kind, r, deal.tier)
    push(sayAttr(key, h, N, deal.tier, r), ATTRS[key].say(h, key, N)[0][0], NOT_TRUE)
  }
  // Dac diem co/khong chi co mot cau sai, cau thu ba la dieu dung nhung khong tra loi vao cau hoi
  if (wrongs.length < 2 || r.random() < 0.35) {
    const other = r.mix(deal.shown.filter((k) => k !== key))[0]
    if (other) wrongs.splice(1, 1, { text: sayAttr(other, house.raw, N, deal.tier, r), note: 'Điều này đúng, nhưng không trả lời câu khách hỏi.' })
  }
  if (wrongs.length < 2) return null
  return {
    type: 'ask',
    title: 'Khách hỏi thêm về căn này',
    q: ATTRS[key].ask,
    options: r.mix([{ text: answer, right: true }, ...wrongs.slice(0, 2)]),
    why: `Trong tin nhà ghi: ${house.body.find((b) => b.attr === key).text.join(' · ')}`
  }
}

function makeBargain(deal, r, N) {
  const price = deal.houses[deal.right].raw.price
  const m = (n) => money(N, deal.kind, n)
  const buy = isBuy(deal.kind)
  const step = buy ? (price >= 400 ? 10 : 5) : price >= 4000 ? 100 : 50
  const styles = ['floor']
  if (deal.tier >= 2) styles.push('less')
  if (deal.tier >= 3 && Number.isInteger(price * 0.95)) styles.push('off')
  const style = r.pick(styles)
  let floor = price - step * r.int(1, 3)
  let owner
  let why
  if (style === 'off') {
    const d = Number.isInteger(price * 0.9) && r.random() < 0.5 ? [9, '九', 'jiǔ', 90] : [9.5, '九五', 'jiǔwǔ', 95]
    floor = Math.round((price * d[3]) / 100)
    owner = BARGAIN.owner.off({ h: d[1], p: d[2], v: d[3] })
    why = `打${d[1]}折 là trả ${d[3]}% giá (giảm ${100 - d[3]}%): ${m(price).h} → ${m(floor).h}.`
  } else if (style === 'less') {
    owner = BARGAIN.owner.less(m(price - floor))
    why = `便宜${m(price - floor).h} là bớt đi chừng đó: ${m(price).h} → ${m(floor).h}.`
  } else {
    owner = BARGAIN.owner.floor(m(floor))
    why = `最低 là thấp nhất, nên không nhận dưới ${m(floor).h}.`
  }
  const seller = deal.kind === 'new' ? BARGAIN.developer : BARGAIN.landlord
  const offer = floor - step * r.int(1, 2)
  const high = price + step * r.int(1, 2)
  return {
    type: 'bargain',
    title: 'Khách mặc cả',
    seller: seller[2],
    owner,
    price: m(price),
    q: r.pick(BARGAIN.ask)(m(offer)),
    options: r.mix([
      { text: BARGAIN.right(m(floor), seller), right: true },
      { text: (buy ? BARGAIN.low : BARGAIN.lowRent)(m(offer)), note: `${m(offer).h} thấp hơn mức ${seller[2].toLowerCase()} chấp nhận (${m(floor).h}).` },
      { text: BARGAIN.high(m(high)), note: `Khách xin bớt mà lại báo ${m(high).h}, cao hơn cả giá đăng.` }
    ]),
    why
  }
}

function makeVisit(r, N) {
  const day = r.pick(WEEKDAYS)
  const part = r.pick(DAYPARTS)
  const hour = r.pick(part[3])
  const hourWord = (n) => N.count(n)
  const otherDay = r.pick(WEEKDAYS.filter((d) => d !== day))
  const otherHour = r.pick(part[3].filter((x) => x !== hour))
  return {
    type: 'visit',
    title: 'Khách hẹn giờ xem nhà',
    q: VISIT.ask(day, part, hourWord(hour)),
    options: r.mix([
      { text: VISIT.reply(day, part, hourWord(hour)), right: true },
      { text: VISIT.reply(otherDay, part, hourWord(hour)), note: 'Sai ngày rồi, khách sẽ đến mà không gặp ai.' },
      { text: VISIT.reply(day, part, hourWord(otherHour)), note: 'Sai giờ rồi, khách sẽ phải chờ.' }
    ]),
    why: 'Nhắc lại đúng ngày giờ là cách xác nhận lịch hẹn.'
  }
}

function makeTalk(deal, r) {
  const list = TALKS.filter((t) => t.tier <= deal.tier && t.tier >= deal.tier - 1 && (!t.kinds || t.kinds.includes(deal.kind)))
  if (!list.length) return null
  const t = r.pick(list)
  return { type: 'talk', title: 'Khách hỏi bạn', q: t.q, options: r.mix(t.a.map((text, i) => ({ text, right: i === 0 }))), why: t.why }
}

export function makeBonus(deal, random = Math.random) {
  const r = dice(random)
  const N = numberTools(random)
  const roll = r.random()
  const step = roll < 0.38 ? makeAsk(deal, r, N) : roll < 0.68 ? makeBargain(deal, r, N) : roll < 0.8 ? makeVisit(r, N) : makeTalk(deal, r)
  return step ?? makeBargain(deal, r, N)
}

export function makeDeal({ tier = 1, weak = {}, special = null, avoid = null } = {}, random = Math.random) {
  const r = dice(random)
  const N = numberTools(random)
  let deal = null
  while (!deal) deal = tryDeal(tier, r, N, weak)
  const client = special ? SPECIALS.find((s) => s.key === special) : r.pick(CLIENTS.filter((c) => c.emoji !== avoid))
  return {
    ...deal,
    client,
    special,
    hello: special ? client.line : r.pick(HELLOS),
    want: KINDS[deal.kind].want,
    tag: KINDS[deal.kind].tag,
    happy: r.pick(HAPPY),
    // Khoang 2/3 so don co buoc hai, de nhip choi khong deu deu
    bonus: random() < 0.65 ? makeBonus(deal, random) : null
  }
}

/* ---------- Tien trinh ---------- */

export function normalize(saved, day = todayKey()) {
  const s = saved && typeof saved === 'object' ? saved : {}
  const n = (x, d = 0) => (Number.isFinite(x) ? x : d)
  const levels = {}
  for (const b of BUILDINGS) levels[b.key] = Math.min(Math.max(n(s.levels?.[b.key]), b.start ?? 0), b.costs.length + (b.start ?? 0))
  const today = s.day === day
  return {
    money: n(s.money),
    total: n(s.total),
    deals: n(s.deals),
    streak: n(s.streak),
    best: n(s.best),
    levels,
    vip: s.vip ?? {},
    weak: s.weak ?? {},
    quiet: n(s.quiet),
    shows: n(s.shows),
    day,
    right: today ? n(s.right) : 0,
    leaves: today ? n(s.leaves) : 0,
    xp: today ? n(s.xp) : 0,
    rentDay: s.rentDay ?? null
  }
}

export const maxLevel = (b) => b.costs.length + (b.start ?? 0)
export const costOf = (b, levels) => b.costs[levels[b.key] - (b.start ?? 0)] ?? null
export const boostOf = (levels) => BUILDINGS.reduce((sum, b) => sum + (b.bonus ?? 0) * levels[b.key], 0)
export const streakBoost = (streak) => Math.min(streak, 10) * 10
export const rankOf = (total) => RANKS.filter(([min]) => total >= min).pop()

// Muc tieu ke tiep: cong trinh re nhat chua xay xong
export function nextGoal(levels) {
  const open = BUILDINGS.map((b) => ({ building: b, cost: costOf(b, levels) })).filter((x) => x.cost !== null)
  return open.sort((a, b) => a.cost - b.cost)[0] ?? null
}

// Khach quy: cang lau chua gap thi cang de gap, chac chan gap o khach thu 14
export function rollClient(state, random = Math.random) {
  const chance = state.deals < 3 ? 0 : state.quiet >= 13 ? 1 : 0.05 + state.levels.hotel * 0.03 + state.quiet * 0.006
  const fresh = SPECIALS.filter((s) => !state.vip[s.key])
  const pool = fresh.length && random() < 0.7 ? fresh : SPECIALS
  const special = random() < chance ? pool[Math.floor(random() * pool.length)].key : null
  const top = state.levels.office
  // Vua tuot chuoi thi hay gap khach de hon mot bac, de lay lai da
  const easier = top > 1 && random() < (state.streak === 0 && state.deals > 0 ? 0.5 : 0.25)
  return { special, tier: easier ? top - 1 : top }
}

// tries: so lan chon sai truoc khi dung. peeked: da mo phien am/nghia.
export function feeOf(state, deal, { tries = 0, peeked = false } = {}) {
  const parts = [{ label: 'Hoa hồng', value: BASE_FEE[deal.tier] * (deal.special ? deal.client.times : 1) }]
  const base = parts[0].value
  if (tries > 0) return { parts: [{ label: 'Hoa hồng (đã chọn sai 1 lần)', value: base / 2 }], total: Math.max(1, Math.round(base / 2)) }
  const chain = streakBoost(state.streak)
  const boost = boostOf(state.levels)
  if (chain) parts.push({ label: `Chuỗi ${state.streak} khách`, value: (base * chain) / 100 })
  if (boost) parts.push({ label: 'Công trình của bạn', value: (base * boost) / 100 })
  if (!peeked) parts.push({ label: 'Tự đọc, không tra', value: base * 0.3 })
  return { parts, total: Math.max(1, Math.round(parts.reduce((sum, x) => sum + x.value, 0))) }
}

const bump = (weak, attrs, by) => {
  const next = { ...weak }
  for (const a of attrs) {
    const v = Math.min(5, (next[a] ?? 0) + by)
    if (v > 0) next[a] = v
    else delete next[a]
  }
  return next
}

// Chot xong mot khach. La va XP chi tinh khi chon dung ngay lan dau, va co muc toi da moi ngay.
export function closeDeal(raw, deal, how, day = todayKey()) {
  const state = normalize(raw, day)
  const clean = how.tries === 0
  const fee = feeOf(state, deal, how)
  const streak = clean ? state.streak + 1 : state.streak
  const right = state.right + (clean ? 1 : 0)
  const leaves = clean && right % 2 === 0 && state.leaves < DAY_LEAVES ? 1 : 0
  const xp = clean ? Math.min(XP_PER_DEAL, DAY_XP - state.xp) : 0
  const next = {
    ...state,
    money: state.money + fee.total,
    total: state.total + fee.total,
    deals: state.deals + 1,
    streak,
    best: Math.max(state.best, streak),
    weak: clean ? bump(state.weak, deal.needs.map((x) => x.attr), -1) : state.weak,
    vip: deal.special ? { ...state.vip, [deal.special]: (state.vip[deal.special] ?? 0) + 1 } : state.vip,
    quiet: deal.special ? 0 : state.quiet + 1,
    right,
    leaves: state.leaves + leaves,
    xp: state.xp + xp
  }
  return { state: next, fee, leaves, xp, fresh: Boolean(deal.special && !state.vip[deal.special]) }
}

// Chon sai: khong mat tien, chi hut chuoi thang (cong vien giu lai mot phan) va nho diem yeu
export function missDeal(raw, house, day = todayKey()) {
  const state = normalize(raw, day)
  return { ...state, quiet: state.quiet + 1, streak: Math.floor((state.streak * state.levels.park) / 4), weak: bump(state.weak, house.misses.map((m) => m.attr), 1) }
}

export const bonusOf = (fee) => Math.max(1, Math.round(fee * 0.4))
export function addMoney(raw, amount, day = todayKey()) {
  const state = normalize(raw, day)
  return { ...state, money: state.money + amount, total: state.total + amount }
}

export function buy(raw, key, day = todayKey()) {
  const state = normalize(raw, day)
  const cost = costOf(BUILDINGS.find((b) => b.key === key), state.levels)
  if (cost === null || cost > state.money) return null
  return { ...state, money: state.money - cost, levels: { ...state.levels, [key]: state.levels[key] + 1 } }
}

export function fireworks(raw, day = todayKey()) {
  const state = normalize(raw, day)
  return state.money < SHOW_COST ? null : { ...state, money: state.money - SHOW_COST, shows: state.shows + 1 }
}

// Tien thue nha moi ngay mot lan: ly do nho de quay lai, bo qua thi cung khong mat gi
export const rentOf = (levels) => BUILDINGS.reduce((sum, b) => sum + (b.start ? 0 : levels[b.key]), 0) * levels.office
export function collectRent(raw, day = todayKey()) {
  const state = normalize(raw, day)
  const amount = rentOf(state.levels)
  if (state.rentDay === day || !amount) return null
  return { state: { ...addMoney(state, amount, day), rentDay: day }, amount }
}
