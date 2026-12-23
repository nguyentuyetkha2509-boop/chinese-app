// Luat tro "Gau mo tiem": sinh yeu cau cua khach, cham gio hang, tinh tien, nang cap.
// Toan ham thuan, so ngau nhien truyen vao duoc de script kiem tra chay lai dung mot khach.
import { ALL_GEAR, BUILDS, CLIENTS, GOODS, HELLOS, NEWS, RIDDLES, STAGES, START_GOODS } from '../data/shop'
import { todayKey } from './date'
import { readNumber } from './tycoon'

export const DAY_LEAVES = 15
export const DAY_XP = 60
export const SHIFT = 6
export const BRANCH_COST = 2000
export const STAGE_LEAVES = 10
// Khoi nghiep: von it, ke trong, phai tu nhap hang dau tien
export const START_MONEY = 30
export const CASE = 5
const XP_PER_CLIENT = 3
const KNOWN = 2

export function normalize(saved, day = todayKey()) {
  const s = saved && typeof saved === 'object' ? saved : {}
  const n = (x) => (Number.isFinite(x) ? x : 0)
  const today = s.day === day
  return {
    v: 1,
    stage: Math.min(Math.max(n(s.stage), 0), STAGES.length - 1),
    gear: ALL_GEAR.filter((x) => s.gear?.includes(x.key)).map((x) => x.key),
    builds: BUILDS.filter((x) => s.builds?.includes(x.key)).map((x) => x.key),
    stock: Object.fromEntries(Object.keys(GOODS).filter((k) => n(s.stock?.[k]) > 0).map((k) => [k, s.stock[k]])),
    money: Number.isFinite(s.money) ? s.money : START_MONEY,
    total: n(s.total),
    served: n(s.served),
    shifts: n(s.shifts),
    streak: n(s.streak),
    best: n(s.best),
    branches: n(s.branches),
    known: s.known ?? {},
    day,
    right: today ? n(s.right) : 0,
    leaves: today ? n(s.leaves) : 0,
    xp: today ? n(s.xp) : 0
  }
}

export const goodsOf = (state) => [...START_GOODS, ...ALL_GEAR.filter((x) => state.gear.includes(x.key)).flatMap((x) => x.goods)]
export const isKnown = (state, key) => (state.known[key] ?? 0) >= KNOWN

/* ---------- Kho hang: mua si, ban le ---------- */

export const stockOf = (state, key) => state.stock[key] ?? 0
export const unitCost = (key) => Math.max(1, Math.round(GOODS[key].price * 0.6))
export const caseCost = (key) => unitCost(key) * CASE
const gain = (state, field) => BUILDS.reduce((sum, b) => sum + (state.builds.includes(b.key) ? b[field] ?? 0 : 0), 0)
export const roomOf = (state) => 10 + gain(state, 'room')
export const shiftSize = (state) => SHIFT + gain(state, 'clients')
export const inStock = (state) => goodsOf(state).filter((k) => stockOf(state, k) > 0)
export const canStock = (state, key) => stockOf(state, key) + CASE <= roomOf(state) && state.money >= caseCost(key)

export function restock(raw, key, day = todayKey()) {
  const state = normalize(raw, day)
  if (!canStock(state, key)) return null
  return { ...state, money: state.money - caseCost(key), stock: { ...state.stock, [key]: stockOf(state, key) + CASE } }
}

// Nhap nhanh: mon nao sap het thi them mot thung, re truoc de von it van bay duoc nhieu mon
export function restockAll(raw, day = todayKey()) {
  let state = normalize(raw, day)
  const low = goodsOf(state).filter((k) => stockOf(state, k) < CASE).sort((a, b) => stockOf(state, a) - stockOf(state, b) || caseCost(a) - caseCost(b))
  const spent = state.money
  for (const k of low) state = restock(state, k, day) ?? state
  return spent === state.money ? null : { state, spent: spent - state.money }
}

// Lo tieu het von ma ke trong thi co nguoi gop von, khong bao gio bi ket
export const LOAN = 30
export const isBroke = (state) => !inStock(state).length && !goodsOf(state).some((k) => canStock(state, k))
export const borrow = (raw, day = todayKey()) => { const s = normalize(raw, day); return { ...s, money: s.money + LOAN } }

// Tong tai san: tien mat, hang trong kho va moi thu da xay
export function worthOf(state) {
  const goods = Object.entries(state.stock).reduce((sum, [k, n]) => sum + unitCost(k) * n, 0)
  const gear = ALL_GEAR.filter((x) => state.gear.includes(x.key)).reduce((sum, x) => sum + x.cost, 0)
  const builds = BUILDS.filter((x) => state.builds.includes(x.key)).reduce((sum, x) => sum + x.cost, 0)
  const ups = STAGES.slice(0, state.stage).reduce((sum, x) => sum + x.up, 0)
  return state.money + goods + gear + builds + ups + state.branches * BRANCH_COST
}

/* ---------- Nang cap ---------- */

// Moi thu dang mua duoc, nguoi choi tu chon dau tu cai nao truoc
export function plansOf(state) {
  const here = STAGES[state.stage]
  const left = here.gear.filter((x) => !state.gear.includes(x.key))
  const plans = [
    ...left.map((x) => ({ kind: 'gear', key: x.key, emoji: x.emoji, name: x.name, cost: x.cost, goods: x.goods })),
    ...BUILDS.filter((x) => x.stage <= state.stage && !state.builds.includes(x.key)).map((x) => ({ ...x, kind: 'build' }))
  ]
  const up = STAGES[state.stage + 1]
  if (up) plans.push({ kind: 'stage', key: up.key, emoji: '🏗️', name: up.name, cost: here.up, locked: left.length })
  else if (!left.length) plans.push({ kind: 'branch', key: 'branch', emoji: '🏪', name: ['开分店', 'kāi fēndiàn', 'Mở chi nhánh mới'], cost: BRANCH_COST })
  return plans
}

// Muc tieu goi y: ke hang con thieu, roi len chang
export const nextGoal = (state) => plansOf(state).find((p) => p.kind !== 'build' && !p.locked)

export function invest(raw, key, day = todayKey()) {
  const state = normalize(raw, day)
  const plan = plansOf(state).find((p) => p.key === key)
  if (!plan || plan.locked || state.money < plan.cost) return null
  const next = { ...state, money: state.money - plan.cost }
  if (plan.kind === 'gear') {
    next.gear = [...state.gear, plan.key]
    // Ke moi ve kem san mot it hang de ban thu ngay
    next.stock = { ...state.stock, ...Object.fromEntries(plan.goods.map((k) => [k, 3])) }
  }
  if (plan.kind === 'build') next.builds = [...state.builds, plan.key]
  if (plan.kind === 'stage') next.stage = state.stage + 1
  if (plan.kind === 'branch') next.branches = state.branches + 1
  return { state: next, plan, leaves: plan.kind === 'stage' ? STAGE_LEAVES : 0 }
}

/* ---------- Cau noi cua khach ---------- */

const pickOf = (list, random) => list[Math.floor(random() * list.length)]
function sample(list, count, random) {
  const pool = [...list]
  return Array.from({ length: Math.min(count, pool.length) }, () => pool.splice(Math.floor(random() * pool.length), 1)[0])
}
const HAN = ['', '一', '两', '三', '四', '五', '六', '七', '八', '九']
const PIN = ['', 'yì', 'liǎng', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ']

// 一 doc yí truoc luong tu thanh 4, con lai doc yì
export function count(n, good) {
  const p = n === 1 && /[àèìòùǜ]/.test(good.mp) ? 'yí' : PIN[n]
  return [`${HAN[n]}${good.m}`, `${p} ${good.mp}`, `${n} ${good.mv}`]
}
export function amount(n, good) {
  const c = count(n, good)
  return [c[0] + good.h, `${c[1]} ${good.p}`, `${c[2]} ${good.v}`]
}
const cap = (s) => s[0].toUpperCase() + s.slice(1)

// Lay hang yeu/moi truoc de nguoi choi gap lai cho den khi nho
function choose(state, count_, random) {
  const all = inStock(state)
  const fresh = all.filter((k) => !isKnown(state, k))
  // Mon hot trong tin buoi sang thi khach hoi nhieu hon
  if (state.hot && all.includes(state.hot) && random() < 0.4) return [state.hot, ...sample(all.filter((k) => k !== state.hot), count_ - 1, random)]
  const first = fresh.length && random() < 0.6 ? [pickOf(fresh, random)] : []
  return [...first, ...sample(all.filter((k) => !first.includes(k)), count_ - first.length, random)]
}

const few = (random, max = 3) => 1 + Math.floor(random() * max)

const MAKERS = {
  // Ke mon va so luong
  list(state, random) {
    const keys = choose(state, state.stage === 0 ? few(random, 2) : 2 + (random() < 0.4 ? 1 : 0), random)
    const parts = keys.map((k) => [k, few(random, state.stage === 0 ? 2 : 4)])
    const t = parts.map(([k, n]) => amount(n, GOODS[k]))
    const glue = (i, sep) => t.map((x) => x[i]).reduce((a, x, j) => (j === 0 ? x : j === t.length - 1 ? `${a}${sep[1]}${x}` : `${a}${sep[0]}${x}`), '')
    return { need: Object.fromEntries(parts), say: [`我要${glue(0, ['、', '和'])}。`, `Wǒ yào ${glue(1, [', ', ' hé '])}.`, `Cho mình ${glue(2, [', ', ' và '])}.`] }
  },
  // Doi y giua chung
  swap(state, random) {
    const [a, b] = choose(state, 2, random)
    if (!b) return null
    const n = few(random, 2)
    const x = amount(n, GOODS[a])
    const y = amount(n, GOODS[b])
    return { need: { [b]: n }, say: [`我要${x[0]}。啊，不对，我要的是${GOODS[b].h}，不是${GOODS[a].h}！`, `Wǒ yào ${x[1]}. À, bú duì, wǒ yào de shì ${GOODS[b].p}, bú shì ${GOODS[a].p}!`, `Cho mình ${x[2]}. À nhầm, mình cần ${GOODS[b].v}, không phải ${GOODS[a].v}! (${y[2]})`] }
  },
  // Bot hoac them so voi luc dau
  change(state, random) {
    const [a] = choose(state, 1, random)
    const good = GOODS[a]
    const n = 2 + Math.floor(random() * 3)
    const more = random() < 0.5
    const x = amount(n, good)
    const one = count(1, good)
    return {
      need: { [a]: more ? n + 1 : n - 1 },
      say: more
        ? [`给我${x[0]}。等一下，再加${one[0]}吧。`, `Gěi wǒ ${x[1]}. Děng yíxià, zài jiā ${one[1]} ba.`, `Cho mình ${x[2]}. Khoan, thêm ${one[2]} nữa nhé.`]
        : [`给我${x[0]}。等一下，太多了，少要${one[0]}吧。`, `Gěi wǒ ${x[1]}. Děng yíxià, tài duō le, shǎo yào ${one[1]} ba.`, `Cho mình ${x[2]}. Khoan, nhiều quá, bớt đi ${one[2]} nhé.`]
    }
  },
  riddle(state, random) {
    const have = inStock(state)
    const pool = RIDDLES.filter((r) => r.stage <= state.stage && r.ok.some((k) => have.includes(k)))
    const fresh = pool.filter((r) => r.stage === state.stage)
    const r = pickOf(fresh.length && random() < 0.6 ? fresh : pool, random)
    if (!r) return null
    return { any: r.ok.filter((k) => have.includes(k)), say: r.say }
  },
  // So sanh: B nhieu hon A may cai
  compare(state, random) {
    const a = choose(state, 1, random)[0]
    // Cung luong tu moi so sanh nhieu hon, it hon duoc
    const mates = inStock(state).filter((k) => k !== a && GOODS[k].m === GOODS[a].m)
    if (!mates.length) return null
    const b = pickOf(mates, random)
    const n = 2 + Math.floor(random() * 2)
    const more = random() < 0.5
    const x = amount(n, GOODS[a])
    const one = count(1, GOODS[a])
    return {
      need: { [a]: n, [b]: more ? n + 1 : n - 1 },
      say: [
        `我要${x[0]}，还要${GOODS[b].h}。${GOODS[b].h}比${GOODS[a].h}${more ? '多' : '少'}${one[0]}。`,
        `Wǒ yào ${x[1]}, hái yào ${GOODS[b].p}. ${cap(GOODS[b].p)} bǐ ${GOODS[a].p} ${more ? 'duō' : 'shǎo'} ${one[1]}.`,
        `Mình muốn ${x[2]}, thêm ${GOODS[b].v} nữa. Số ${GOODS[b].v} ${more ? 'nhiều' : 'ít'} hơn ${GOODS[a].v} ${one[2]}.`
      ]
    }
  },
  // Chia theo dau nguoi
  family(state, random) {
    const [a, b] = choose(state, 2, random)
    if (!b) return null
    const n = 3 + Math.floor(random() * 3)
    const each = count(1, GOODS[a])
    const y = amount(1, GOODS[b])
    return {
      need: { [a]: n, [b]: 1 },
      say: [`我们一共${HAN[n]}个人，每人${each[0]}${GOODS[a].h}，再来${y[0]}。`, `Wǒmen yígòng ${PIN[n]} gè rén, měi rén ${each[1]} ${GOODS[a].p}, zài lái ${y[1]}.`, `Bọn mình có tất cả ${n} người, mỗi người ${each[2]} ${GOODS[a].v}, thêm ${y[2]}.`]
    }
  },
  // Tru ngay trong kho: nha con roi
  minus(state, random) {
    const [a] = choose(state, 1, random)
    const n = 4 + Math.floor(random() * 3)
    const had = 1 + Math.floor(random() * 2)
    const x = amount(n, GOODS[a])
    const y = count(had, GOODS[a])
    return { need: { [a]: n - had }, say: [`我需要${x[0]}，不过家里还剩${y[0]}，你看着给吧。`, `Wǒ xūyào ${x[1]}, búguò jiā lǐ hái shèng ${y[1]}, nǐ kànzhe gěi ba.`, `Mình cần ${x[2]}, nhưng ở nhà còn ${y[2]}, bạn tính rồi đưa giúp nhé.`] }
  },
  // Khach hoi duong toi ke hang
  where(state, random) {
    const shelves = ALL_GEAR.filter((x) => state.gear.includes(x.key))
    if (shelves.length < 4) return null
    const shelf = pickOf(shelves, random)
    const good = GOODS[pickOf(shelf.goods, random)]
    return { aisle: shelf.key, aisles: sample([shelf.key, ...sample(shelves.map((x) => x.key).filter((k) => k !== shelf.key), 3, random)], 4, random), say: [`请问，${good.h}在哪儿？`, `Qǐngwèn, ${good.p} zài nǎr?`, `Cho hỏi, ${good.v} ở đâu?`] }
  }
}

const MENU = [
  ['list', 'list', 'list', 'riddle', 'swap'],
  ['list', 'list', 'riddle', 'riddle', 'swap', 'change'],
  ['list', 'riddle', 'riddle', 'swap', 'change', 'change', 'where'],
  ['list', 'riddle', 'riddle', 'change', 'compare', 'family', 'where'],
  ['list', 'riddle', 'riddle', 'compare', 'compare', 'family', 'minus', 'minus', 'where']
]

const priceOf = (need) => Object.entries(need).reduce((sum, [k, n]) => sum + GOODS[k].price * n, 0)

export function makeClient(raw, last = {}, random = Math.random) {
  const state = { ...normalize(raw), hot: last.hot }
  if (!inStock(state).length) return null
  const kinds = MENU[state.stage].filter((k) => k !== last.kind || k === 'list')
  let kind = state.served === 0 ? 'list' : pickOf(kinds, random)
  let order = null
  // Khach chi hoi so hang con trong kho; kho can qua thi mua dung mot mon mot cai
  for (let i = 0; i < 12 && !order; i++) {
    const made = MAKERS[kind](state, random)
    if (made && (made.say[0] !== last.say || i > 8) && Object.entries(made.need ?? {}).every(([k, n]) => stockOf(state, k) >= n)) order = made
    else if (i > 4) kind = 'list'
  }
  if (!order) {
    kind = 'list'
    const k = pickOf(inStock(state), random)
    const t = amount(1, GOODS[k])
    order = { need: { [k]: 1 }, say: [`我要${t[0]}。`, `Wǒ yào ${t[1]}.`, `Cho mình ${t[2]}.`] }
  }
  const [face, name] = pickOf(CLIENTS.filter((c) => c[0] !== last.face), random)
  const hello = pickOf(HELLOS, random)
  // Ke bay: mon can, mon cung ke de gay nhieu, roi mon bat ky
  const wanted = order.any ?? Object.keys(order.need ?? {})
  const have = goodsOf(state).sort((a, b) => Number(stockOf(state, b) > 0) - Number(stockOf(state, a) > 0))
  const size = state.gear.length < 2 ? 6 : state.stage < 2 ? 9 : 12
  const said = have.filter((k) => !wanted.includes(k) && order.say[0].includes(GOODS[k].h))
  const mates = ALL_GEAR.filter((x) => x.goods.some((k) => wanted.includes(k))).flatMap((x) => x.goods)
  const near = have.filter((k) => !wanted.includes(k) && !said.includes(k) && mates.includes(k))
  const rest = have.filter((k) => !wanted.includes(k) && !said.includes(k) && !near.includes(k))
  const shelf = [...new Set([...wanted, ...said, ...sample(near, 3, random), ...sample(rest, size, random)])].slice(0, Math.max(size, wanted.length))
  return { ...order, kind, face, name, hello, shelf: sample(shelf, shelf.length, random) }
}

export function checkBasket(order, basket) {
  const put = Object.entries(basket).filter(([, n]) => n > 0)
  if (order.any) return put.length === 1 && put[0][1] === 1 && order.any.includes(put[0][0])
  const need = Object.entries(order.need)
  return put.length === need.length && need.every(([k, n]) => basket[k] === n)
}

// Loi goi y sau khi dua sai: noi sai o dau chu khong noi dap an
export function whyWrong(order, basket) {
  const put = Object.entries(basket).filter(([, n]) => n > 0)
  if (order.any) return put.length > 1 || put.some(([, n]) => n > 1) ? 'Khách chỉ cần đúng một món thôi.' : 'Khách kể chuyện đấy, thử nghĩ xem họ đang cần gì.'
  const extra = put.find(([k]) => !order.need[k])
  if (extra) return `Khách không lấy ${GOODS[extra[0]].emoji}.`
  if (Object.keys(order.need).some((k) => !basket[k])) return 'Còn thiếu món.'
  return 'Đúng món rồi nhưng số lượng chưa khớp.'
}

/* ---------- Tien ---------- */

export const billOf = (order, basket) => (order.aisle ? 5 : priceOf(order.need ?? basket))

const NOTES = [10, 20, 50, 100, 200, 300, 500, 1000]
const yuan = (n) => {
  const r = readNumber(n)
  return n === 2 ? ['两块', 'liǎng kuài'] : n === 1 ? ['一块', 'yí kuài'] : [`${r.h}块`, `${r.p} kuài`]
}

// Thu tien va thoi lai: 3 cau noi khac nhau dung mot con so, phai doc so bang chu Han
export function makeChange(bill, random = Math.random) {
  const paid = NOTES.filter((n) => n > bill)[0]
  if (!paid) return null
  const back = paid - bill
  const line = (n) => [`一共${yuan(bill)[0]}，找您${yuan(n)[0]}。`, `Yígòng ${yuan(bill)[1]}, zhǎo nín ${yuan(n)[1]}.`, `Tất cả ${bill} tệ, thối lại bạn ${n} tệ.`]
  const near = [back + 10, back - 10, back + 1, back - 1, back + 2, back * 10, back + 5].filter((n) => n > 0 && n !== back && n < 1000)
  const options = [back, ...sample([...new Set(near)], 2, random)]
  return { bill, paid, back, say: [`给你${yuan(paid)[0]}。`, `Gěi nǐ ${yuan(paid)[1]}.`, `Gửi bạn ${paid} tệ.`], options: sample(options, 3, random).map((n) => ({ n, say: line(n) })) }
}

export const streakBoost = (streak) => Math.min(streak, 10) * 5

function learn(known, keys, right) {
  const next = { ...known }
  for (const k of keys) next[k] = right ? Math.min((next[k] ?? 0) + 1, 5) : 0
  return next
}

// Xong mot khach. how: { tries, peeked, change: true | false | null, special }
export function serveClient(raw, order, basket, how, day = todayKey()) {
  const state = normalize(raw, day)
  const clean = how.tries === 0 && !how.peeked
  const bill = billOf(order, basket)
  const streak = how.tries === 0 ? state.streak + 1 : 0
  const base = bill
  const tip = clean ? Math.max(1, Math.round((bill * (20 + streakBoost(state.streak) + gain(state, 'tip'))) / 100)) : 0
  const extra = how.change ? Math.max(1, Math.round(bill * 0.2)) : 0
  const special = how.special ? Math.max(1, Math.round(bill * 0.3)) : 0
  const branch = Math.round((bill * Math.min(state.branches, 20) * 5) / 100)
  const total = base + tip + extra + special + branch
  const right = state.right + (clean ? 1 : 0)
  const leaves = clean && right % 2 === 0 && state.leaves < DAY_LEAVES ? 1 : 0
  const xp = clean ? Math.max(0, Math.min(XP_PER_CLIENT, DAY_XP - state.xp)) : 0
  const sold = order.aisle ? [] : Object.entries(basket).filter(([, n]) => n > 0)
  const cost = sold.reduce((sum, [k, n]) => sum + unitCost(k) * n, 0)
  const stock = { ...state.stock }
  for (const [k, n] of sold) stock[k] = Math.max(0, stockOf(state, k) - n)
  const keys = order.any ? Object.keys(basket).filter((k) => basket[k] > 0) : Object.keys(order.need ?? {})
  return {
    fee: { base, tip, extra, special, branch, total },
    cost,
    leaves,
    xp,
    state: {
      ...state,
      stock,
      money: state.money + total,
      total: state.total + total,
      served: state.served + 1,
      streak,
      best: Math.max(state.best, streak),
      known: clean ? learn(state.known, keys, true) : how.tries ? learn(state.known, keys, false) : state.known,
      right,
      leaves: state.leaves + leaves,
      xp: state.xp + xp
    }
  }
}

/* ---------- Tin buoi sang ---------- */

export function makeNews(raw, last = null, random = Math.random) {
  const have = goodsOf(normalize(raw))
  const pool = NEWS.filter((n) => n.ok.some((k) => have.includes(k)))
  const fresh = pool.filter((n) => n.say[0] !== last)
  const news = pickOf(fresh.length ? fresh : pool, random)
  const good = pickOf(news.ok.filter((k) => have.includes(k)), random)
  const others = sample(have.filter((k) => !news.ok.includes(k)), 3, random)
  return { ...news, good, options: sample([good, ...others], 4, random) }
}
