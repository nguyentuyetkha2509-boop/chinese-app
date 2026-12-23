// Luat cua tro "Ghep chu no combo" (拼字爆爆): ham thuan, khong dung DOM, de kiem tra bang script.
import { MERGE_CHARS, PART_NAMES } from '../data/mergeChars'

export const SIZE = 5
export const START_MS = 90000
export const CLOCK_MS = 6000
export const HINT_MS = 6000
const MIN_WAYS = 2
const MAX_SPECIALS = 2
const MAX_SAME = 2
const SPECIAL_RATE = 0.05
const SPECIALS = ['wild', 'bomb', 'clock']
// Chu cap thap roi nhieu hon, chu cap 5-6 thinh thoang moi gap
const LEVEL_WEIGHT = [0, 6, 5, 4, 2, 1, 1]

// Cap 7 la chu ngoai HSK1-6: ghep ra van tinh, nhung khong bao gio dung de ra de hay dam bao nuoc di
const PLAYABLE = MERGE_CHARS.filter((r) => r.level < 7)
const BY_CHAR = new Map(MERGE_CHARS.map((r) => [r.char, r]))
const pairKey = (a, b) => (a < b ? a + b : b + a)

const BY_PAIR = new Map()
for (const r of MERGE_CHARS) {
  const key = pairKey(r.a, r.b)
  BY_PAIR.set(key, [...(BY_PAIR.get(key) || []), r])
}
const BY_PART = new Map()
for (const r of PLAYABLE) {
  for (const p of new Set([r.a, r.b])) BY_PART.set(p, [...(BY_PART.get(p) || []), r])
}
const PARTS = [...BY_PART.keys()]

// O tren bang hep nen chi lay nghia dau tien
export const partName = (part) => PART_NAMES[part] || BY_CHAR.get(part)?.meaning.split(/[,;(]/)[0].trim() || ''
// Ghep xong ma chu con ghep tiep duoc (木+木=林, 林+木=森) thi giu lai lam mot manh moi
export const canStack = (char) => BY_PART.has(char)
// De bai chi cho nghia, nen bo phan mo ngoac co chu Han keo lo dap an
export const targetMeaning = (recipe) => recipe.meaning.replace(/\s*\([^)]*\p{Script=Han}[^)]*\)/u, '')

function pickWeighted(list, weight, rand) {
  let total = 0
  for (const x of list) total += weight(x)
  let left = rand() * total
  for (const x of list) {
    left -= weight(x)
    if (left < 0) return x
  }
  return list[list.length - 1]
}

const isPart = (t) => t.type === 'part'

// Moi chu HSK1-6 ghep duoc ngay tren bang, kem mot cap o de ghep ra no
export function findWays(tiles) {
  const byPart = new Map()
  for (const t of tiles) if (isPart(t)) byPart.set(t.part, [...(byPart.get(t.part) || []), t.id])
  const ways = []
  for (const [part, ids] of byPart) {
    for (const r of BY_PART.get(part) || []) {
      if (r.a !== part) continue
      const other = r.a === r.b ? ids[1] : byPart.get(r.b)?.[0]
      if (other !== undefined) ways.push({ recipe: r, ids: [ids[0], other] })
    }
  }
  return ways
}

function pickTarget(tiles, made, rand) {
  const ways = findWays(tiles).map((w) => w.recipe)
  const fresh = ways.filter((r) => !made.includes(r.char))
  return pickWeighted(fresh.length ? fresh : ways, (r) => LEVEL_WEIGHT[r.level] ** 2, rand)
}

// Uu tien manh ghep duoc voi thu dang co tren bang, de bang luon "sap no" chu khong rac
function pickPart(tiles, made, rand) {
  const plain = tiles.filter(isPart)
  const count = (p) => plain.filter((t) => t.part === p).length
  for (let i = 0; i < 8; i++) {
    const near = plain.length && rand() < 0.7 ? plain[Math.floor(rand() * plain.length)].part : null
    const recipe = pickWeighted(
      (near && BY_PART.get(near)) || PLAYABLE,
      (r) => LEVEL_WEIGHT[r.level] * (made.includes(r.char) ? 0.3 : 1),
      rand
    )
    const part = near ? (recipe.a === near ? recipe.b : recipe.a) : rand() < 0.5 ? recipe.a : recipe.b
    if (count(part) < MAX_SAME) return part
  }
  return PARTS[Math.floor(rand() * PARTS.length)]
}

function missingParts(tiles, target) {
  if (!target) return []
  const have = tiles.filter(isPart).map((t) => t.part)
  return [target.a, target.b].filter((p) => {
    const i = have.indexOf(p)
    if (i >= 0) have.splice(i, 1)
    return i < 0
  })
}

// Don cac o con lai xuong day, tha o moi vao cho trong phia tren. Bao dam hai dieu:
// chu muc tieu van ghep duoc, va bang co it nhat MIN_WAYS chu HSK ghep duoc.
function refill(game, kept, { special = false } = {}, rand = Math.random) {
  let nextId = game.nextId
  const tiles = []
  const holes = []
  for (let col = 0; col < SIZE; col++) {
    const column = kept.filter((t) => t.col === col).sort((a, b) => b.row - a.row)
    column.forEach((t, i) => tiles.push({ ...t, row: SIZE - 1 - i }))
    for (let row = SIZE - 1 - column.length; row >= 0; row--) holes.push({ col, row })
  }
  // Xao cho trong, neu khong manh con thieu cua muc tieu luon roi o cot ben trai
  for (let i = holes.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[holes[i], holes[j]] = [holes[j], holes[i]]
  }

  const needed = missingParts(tiles, game.target)
  let specialDue = special
  for (const hole of holes) {
    const tile = { id: nextId++, ...hole, type: 'part', fresh: game.turn }
    const specials = tiles.filter((t) => !isPart(t)).length
    if (needed.length) tile.part = needed.pop()
    else if (specials < MAX_SPECIALS && game.nextId > 0 && (specialDue || rand() < SPECIAL_RATE)) {
      tile.type = SPECIALS[Math.floor(rand() * SPECIALS.length)]
      specialDue = false
    } else tile.part = pickPart(tiles, game.made, rand)
    tiles.push(tile)
  }

  // Muc tieu ma khong the bu du manh (chi khi thieu cho) thi doi muc tieu khac
  let target = game.target && missingParts(tiles, game.target).length === 0 ? game.target : null
  let ways = findWays(tiles)
  while (ways.length < MIN_WAYS) {
    // Giu lai cac o dang tao thanh nuoc di, chi thay o khac; uu tien thay o vua roi xuong
    const locked = new Set(ways.flatMap((w) => w.ids))
    const swappable = tiles.filter((t) => isPart(t) && !locked.has(t.id))
    const slot = swappable.find((t) => t.fresh === game.turn) || swappable[Math.floor(rand() * swappable.length)]
    const rest = tiles.filter((t) => t !== slot)
    const options = PARTS.filter((p) => findWays([...rest, { ...slot, part: p }]).length > ways.length)
    tiles[tiles.indexOf(slot)] = {
      ...slot,
      id: nextId++,
      part: options[Math.floor(rand() * options.length)],
      fresh: game.turn
    }
    ways = findWays(tiles)
  }
  target ||= pickTarget(tiles, game.made, rand)
  return { ...game, tiles, target, nextId }
}

export function createGame(rand = Math.random) {
  return refill({ tiles: [], target: null, made: [], nextId: 0, turn: 0 }, [], {}, rand)
}

// Tat ca chu ghep duoc tu hai o. O 万能 dong vai bat ky manh nao, nen chi tinh chu HSK1-6.
function matches(a, b) {
  if (a.type === 'wild' && b.type === 'wild') return PLAYABLE.filter((r) => r.level <= 4)
  if (a.type === 'wild') return BY_PART.get(b.part) || []
  if (b.type === 'wild') return BY_PART.get(a.part) || []
  return BY_PAIR.get(pairKey(a.part, b.part)) || []
}

// Ghep o a vao o b. Hai manh co the ra nhieu chu (口+十 = 古, 叶): lay chu muc tieu truoc,
// roi den chu chua ghep trong van; cac chu con lai tra ve o `also` de hien cho nguoi choi biet.
export function mergeTiles(game, idA, idB, options = {}, rand = Math.random) {
  const a = game.tiles.find((t) => t.id === idA)
  const b = game.tiles.find((t) => t.id === idB)
  const mergeable = (t) => t && (isPart(t) || t.type === 'wild')
  if (idA === idB || !mergeable(a) || !mergeable(b)) return null
  const found = matches(a, b)
  if (!found.length) return null

  const hitTarget = found.includes(game.target)
  const fresh = found.filter((r) => !game.made.includes(r.char))
  const recipe = hitTarget
    ? game.target
    : pickWeighted(fresh.length ? fresh : found, (r) => LEVEL_WEIGHT[r.level] || 0.5, rand)
  const wild = a.type === 'wild' || b.type === 'wild'
  const stacked = canStack(recipe.char)
  const kept = game.tiles.filter((t) => t !== a && t !== b)
  if (stacked) kept.push({ ...b, id: game.nextId, type: 'part', part: recipe.char, merged: true })
  const next = refill(
    {
      ...game,
      nextId: game.nextId + 1,
      turn: game.turn + 1,
      made: [...game.made, recipe.char],
      target: hitTarget ? null : game.target
    },
    kept,
    options,
    rand
  )
  return { game: next, recipe, also: wild ? [] : found.filter((r) => r !== recipe), hitTarget, stacked, at: b }
}

// Bom quet 3x3 quanh no; dong ho chi mat chinh no (component cong gio)
export function triggerSpecial(game, id, rand = Math.random) {
  const tile = game.tiles.find((t) => t.id === id)
  if (!tile || (tile.type !== 'bomb' && tile.type !== 'clock')) return null
  const near = (t) => Math.abs(t.col - tile.col) <= 1 && Math.abs(t.row - tile.row) <= 1
  const kept = game.tiles.filter((t) => (tile.type === 'bomb' ? !near(t) : t !== tile))
  return {
    game: refill({ ...game, turn: game.turn + 1 }, kept, {}, rand),
    cleared: game.tiles.length - kept.length,
    at: tile
  }
}

// Goi y chu muc tieu truoc, vi do la chu nguoi choi dang tim
export function hintIds(game) {
  const ways = findWays(game.tiles)
  return (ways.find((w) => w.recipe === game.target) || ways[0]).ids
}

// Cang ve cuoi van gio thuong cang it, de van ket thuc quanh hai phut thay vi keo dai mai
export const timeBonus = (madeCount) => Math.max(400, 2000 - madeCount * 80)
// Combo cang cao cua so cang hep, nhung van du de doc mot chu
export const comboWindow = (combo) => Math.max(3500, 6500 - combo * 300)
export const comboPoints = (combo, hitTarget) => 10 + Math.min(combo, 10) * 5 + (hitTarget ? 50 : 0)
