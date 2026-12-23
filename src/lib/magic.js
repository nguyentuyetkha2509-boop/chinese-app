import { CHARS, LEVELS, PRODUCTS, REACTIONS } from '../data/magic.js'

// Luat cua tro Chu than, toan ham thuan. "world" la mang vat dang co trong canh:
// { id, key, slot, size, fly }. key la chu trong CHARS hoac PRODUCTS.

export const LEVEL_REWARD = { leaves: 5, xp: 10 }
export const FIND_REWARD = { leaves: 1, xp: 2 }
export const SLOTS = { sky: 3, ground: 4 }
const SIZE_LIMIT = 2

export const infoOf = (key) => CHARS[key] || PRODUCTS[key]
export const CHAR_LIST = Object.keys(CHARS)
export const recipeKey = (r) => r[0] + r[1]

const BY_PAIR = new Map()
for (const r of REACTIONS) {
  BY_PAIR.set(r[0] + '|' + r[1], r)
  BY_PAIR.set(r[1] + '|' + r[0], r)
}

const EMPTY = { v: 1, ways: {}, found: [], wrote: '', garden: [] }

// Trang thai luu co the la ban cu, thieu truong hoac con chu da bi go khoi noi dung
export function loadMagic(saved) {
  const s = { ...EMPTY, ...saved }
  const known = new Set(REACTIONS.map(recipeKey))
  return {
    v: 1,
    ways: Object.fromEntries(LEVELS.filter((l) => s.ways[l.key]?.length).map((l) => [l.key, s.ways[l.key].filter((w) => l.solve[w])])),
    found: s.found.filter((k) => known.has(k)),
    wrote: [...s.wrote].filter((c) => CHARS[c]).join(''),
    garden: s.garden.filter(([key]) => infoOf(key))
  }
}

// Vuon luu gon thanh [khoa, o, co, bay]
export const packGarden = (world) => world.map((x) => [x.key, x.slot, x.size, x.fly ? 1 : 0])
export const unpackGarden = (garden) => garden.map(([key, slot, size, fly], i) => ({ id: i + 1, key, slot, size, fly: !!fly }))

const nextId = (world) => world.reduce((max, x) => Math.max(max, x.id), 0) + 1

// Dat vat vao o trong cung loai. Het o thi vat cu nhat nhuong cho, nho vay canh khong bao gio day.
function place(world, key) {
  const at = infoOf(key).at
  const same = world.filter((x) => infoOf(x.key).at === at)
  const used = new Set(same.map((x) => x.slot))
  const free = Array.from({ length: SLOTS[at] }, (_, i) => i).find((i) => !used.has(i))
  const id = nextId(world)
  if (free !== undefined) return [...world, { id, key, slot: free, size: 0, fly: false }]
  return [...world.filter((x) => x.id !== same[0].id), { id, key, slot: same[0].slot, size: 0, fly: false }]
}

function findReaction(world, base, char) {
  for (const item of [...world].reverse()) {
    const r = BY_PAIR.get(char + '|' + item.key)
    if (r) return { r, item }
  }
  for (const key of base) {
    const r = BY_PAIR.get(char + '|' + key)
    if (r) return { r, item: null }
  }
  return null
}

function react(world, { r, item }) {
  const product = r[2]
  const rest = item ? world.filter((x) => x.id !== item.id) : world
  // Giu dung cho cu neu cung loai, de mat nhin thay chinh vat do bien hinh
  if (item && infoOf(product).at === infoOf(item.key).at) {
    return [...rest, { id: nextId(world), key: product, slot: item.slot, size: 0, fly: false }]
  }
  return place(rest, product)
}

function transform(world, char) {
  const last = world.at(-1)
  if (!last) return { world, target: null }
  const next = { ...last }
  if (char === '大') next.size = Math.min(SIZE_LIMIT, last.size + 1)
  if (char === '小') next.size = Math.max(-SIZE_LIMIT, last.size - 1)
  if (char === '飞') next.fly = true
  return { world: [...world.slice(0, -1), next], target: last.key }
}

// Viet mot chu vao canh. level = null la vuon tu do. Tra ve:
//   world   canh sau khi bien
//   kind    solved | reaction | add | change | self (phep ap vao chinh con gau vi canh dang trong)
//   way     loi giai (khi solved), recipe: phan ung vua xay ra neu co, text: cau ke chuyen
// Thu tu uu tien: phan ung ra loi giai bi mat > loi giai thang > phan ung thuong > dat vat xuong.
export function cast(world, char, level = null) {
  const hit = findReaction(world, level?.base ?? [], char)
  const product = hit?.r[2]
  if (level && product && level.solve[product]) {
    return { kind: 'solved', way: product, recipe: hit.r, world: react(world, hit), text: hit.r[3] }
  }
  if (level?.solve[char]) {
    const spell = CHARS[char].at === 'spell'
    return { kind: 'solved', way: char, recipe: null, world: spell ? world : place(world, char), text: null }
  }
  if (hit) return { kind: 'reaction', recipe: hit.r, world: react(world, hit), text: (!hit.item && level.funny[char]) || hit.r[3] }
  const text = level?.funny[char] || CHARS[char].quip
  if (CHARS[char].at === 'spell') {
    const { world: next, target } = transform(world, char)
    return { kind: target ? 'change' : 'self', target, recipe: null, world: next, text }
  }
  return { kind: 'add', recipe: null, world: place(world, char), text }
}

// Ghi ket qua mot lan viet vao trang thai luu, kem phan thuong. Chi thuong dieu moi:
// qua man lan dau va phan ung lan dau thay.
export function record(state, result, { level = null, char, unaided = false } = {}) {
  let next = state
  let leaves = 0
  let xp = 0
  const newFind = Boolean(result.recipe) && !state.found.includes(recipeKey(result.recipe))
  if (newFind) {
    next = { ...next, found: [...next.found, recipeKey(result.recipe)] }
    leaves += FIND_REWARD.leaves
    xp += FIND_REWARD.xp
  }
  let newWay = false
  let firstPass = false
  if (level && result.kind === 'solved') {
    const ways = state.ways[level.key] ?? []
    firstPass = ways.length === 0
    newWay = !ways.includes(result.way)
    if (newWay) next = { ...next, ways: { ...next.ways, [level.key]: [...ways, result.way] } }
    if (firstPass) {
      leaves += LEVEL_REWARD.leaves
      xp += LEVEL_REWARD.xp
    }
  }
  const newWrote = unaided && !state.wrote.includes(char)
  if (newWrote) next = { ...next, wrote: next.wrote + char }
  if (!level) next = { ...next, garden: packGarden(result.world) }
  return { state: next, leaves, xp, newFind, newWay, firstPass, newWrote }
}

export const starsOf = (state, level) => Math.min(3, state.ways[level.key]?.length ?? 0)
export const isOpen = (state, index) => index === 0 || (state.ways[LEVELS[index - 1].key]?.length ?? 0) > 0

// Goi y mot dieu chua tim ra: { char } la viet thang chu nay, { recipe } la cho hai thu gap nhau.
// Man choi uu tien chu viet thang duoc; vuon thi goi y phan ung dau tien con thieu.
export function hintFor(state, level) {
  if (!level) {
    const recipe = REACTIONS.find((r) => !state.found.includes(recipeKey(r)))
    return recipe ? { recipe } : null
  }
  const done = state.ways[level.key] ?? []
  const left = Object.keys(level.solve).filter((w) => !done.includes(w))
  const char = left.find((w) => CHARS[w])
  if (char) return { char }
  return left.length ? { recipe: REACTIONS.find((r) => r[2] === left[0]) } : null
}
