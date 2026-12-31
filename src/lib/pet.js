// Trang thai gau truc. Toan ham thuan nhan `now` de kiem tra duoc bang script.
//
// La truc (tien trong tro choi) KHONG luu thanh so du ma suy tu XP: cu 5 XP hoc duoc ke tu
// ngay nhan nuoi la 1 la. Nho vay moi phan hoc trong app tu dong nuoi duoc gau, khong
// phai gan them ma vao tung trang.
//
// Chi so giam cham va dung o MIN_NEED: gau chi buon chu khong bao gio chet hay bo di,
// de nguoi hoc nghi vai ngay quay lai thay nho nhau chu khong thay co loi.
import { useCallback, useEffect, useState } from 'react'
import { FOODS, GAMES, STAGES } from '../data/pet'
import { loadJSON, saveJSON } from './storage'
import { DAILY_MILESTONES, TRIP_MILESTONE } from './gamification'
import { todayKey } from './date'

export const PET_KEY = 'pandaPet'
const HOUR_MS = 60 * 60 * 1000
const START_LEAVES = 30
const XP_PER_LEAF = 5
const MIN_NEED = 15
const DECAY_PER_HOUR = { food: 2.5, joy: 2, clean: 1.2 }
const PET_LOVE_PER_DAY = 10
const LOW = 45

const clamp = (n) => Math.max(0, Math.min(100, n))

export function adoptPet(name, xp, now = Date.now()) {
  return {
    name,
    startXp: xp,
    spent: 0,
    bonus: 0,
    love: 0,
    needs: { food: 60, joy: 70, clean: 80 },
    at: now,
    owned: ['forest'],
    worn: { room: 'forest' },
    giftCount: null,
    petted: { date: null, count: 0 },
    played: { date: null, byGame: {} },
    best: {},
    tasted: [],
    trips: {},
    tripCount: null,
    school: {},
    aloud: {},
    cases: {},
    films: {},
    songs: {},
    tycoon: null,
    magic: null,
    shop: null
  }
}

export function leavesOf(pet, xp) {
  return Math.max(0, START_LEAVES + Math.floor(Math.max(0, xp - pet.startXp) / XP_PER_LEAF) + pet.bonus - pet.spent)
}

export function settle(pet, now = Date.now()) {
  const hours = Math.max(0, now - pet.at) / HOUR_MS
  const needs = {}
  for (const k of Object.keys(DECAY_PER_HOUR)) {
    needs[k] = Math.max(Math.min(pet.needs[k], MIN_NEED), pet.needs[k] - hours * DECAY_PER_HOUR[k])
  }
  return { ...pet, needs, at: now }
}

export function stageIndex(love) {
  let i = 0
  while (i + 1 < STAGES.length && love >= STAGES[i + 1].min) i += 1
  return i
}

// Nhu cau dang can nhat, null neu gau dang on.
export function topNeed({ food, joy, clean }) {
  const [key, value] = [['food', food], ['clean', clean], ['joy', joy]].sort((a, b) => a[1] - b[1])[0]
  return value < LOW ? key : null
}

// Mon them trong ngay: doi theo ngay, giong nhau tren moi may, khong lay truc mien phi.
export function cravingOf(day = todayKey()) {
  const paid = FOODS.filter((f) => f.cost > 0)
  const n = [...day].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) % 9973, 7)
  return paid[n % paid.length]
}

export const isFull = (pet) => pet.needs.food >= 95

// Tra ve { pet, result } trong do result: 'ok' | 'favorite' | 'full' | 'poor'
// wishKey: mon gau dang doi. Mac dinh la mon them cua ngay.
export function feed(raw, food, xp, now = Date.now(), wishKey = cravingOf(todayKey(new Date(now))).key) {
  const pet = settle(raw, now)
  if (isFull(pet)) return { pet, result: 'full' }
  if (leavesOf(pet, xp) < food.cost) return { pet, result: 'poor' }
  const favorite = wishKey === food.key
  return {
    result: favorite ? 'favorite' : 'ok',
    pet: {
      ...pet,
      spent: pet.spent + food.cost,
      love: pet.love + food.love * (favorite ? 2 : 1),
      needs: { ...pet.needs, food: clamp(pet.needs.food + food.fill), joy: clamp(pet.needs.joy + food.love) },
      tasted: pet.tasted.includes(food.key) ? pet.tasted : [...pet.tasted, food.key]
    }
  }
}

export function cuddle(raw, now = Date.now()) {
  const pet = settle(raw, now)
  const day = todayKey(new Date(now))
  const count = pet.petted.date === day ? pet.petted.count : 0
  return {
    ...pet,
    love: pet.love + (count < PET_LOVE_PER_DAY ? 1 : 0),
    petted: { date: day, count: count + 1 },
    needs: { ...pet.needs, joy: clamp(pet.needs.joy + 2) }
  }
}

export function bathe(raw, now = Date.now()) {
  const pet = settle(raw, now)
  return { ...pet, love: pet.love + (pet.needs.clean < 80 ? 3 : 0), needs: { ...pet.needs, clean: 100 } }
}

// Ban dau chi co tro Hung truc nen luu mot so `leaves` chung; doc lai no nhu cua 'catch'.
function playedToday(pet, day) {
  if (pet.played.date !== day) return {}
  return pet.played.byGame ?? { catch: pet.played.leaves }
}

export function gameLeavesLeft(pet, gameKey, day = todayKey()) {
  const game = GAMES.find((g) => g.key === gameKey)
  return Math.max(0, game.leaves - (playedToday(pet, day)[gameKey] ?? 0))
}

export function rewardGame(raw, gameKey, score, now = Date.now()) {
  const pet = settle(raw, now)
  const day = todayKey(new Date(now))
  const leaves = Math.min(score, gameLeavesLeft(pet, gameKey, day))
  const today = playedToday(pet, day)
  return {
    leaves,
    pet: {
      ...pet,
      bonus: pet.bonus + leaves,
      love: pet.love + Math.floor(leaves / 3),
      played: { date: day, byGame: { ...today, [gameKey]: (today[gameKey] ?? 0) + leaves } },
      best: { ...pet.best, [gameKey]: Math.max(pet.best?.[gameKey] ?? 0, score) },
      needs: { ...pet.needs, joy: clamp(pet.needs.joy + score * 4) }
    }
  }
}

const xpOn = (dailyXp, day) => (dailyXp?.date === day ? dailyXp.amount : 0)

// Ban truoc chi luu ngay (tripDate, giftDate) vi moi ngay co mot lan; doc lai nhu da dung mot lan.
const countOn = (counter, oldDate, day) => (counter?.date === day ? counter.count : oldDate === day ? 1 : 0)

// Moi ngay mo mot chuyen MOI theo thu tu, dat TRIP_MILESTONE thi them mot chuyen nua.
// Chuyen da di thi luc nao cung di lai duoc. 'earn': con chuyen thu hai neu hoc them.
export function tripState(pet, index, adventures, dailyXp, day = todayKey()) {
  const trips = pet.trips ?? {}
  if (trips[adventures[index].key] !== undefined) return 'done'
  const next = adventures.findIndex((a) => trips[a.key] === undefined)
  if (index !== next) return 'locked'
  const used = countOn(pet.tripCount, pet.tripDate, day)
  const bonus = xpOn(dailyXp, day) >= TRIP_MILESTONE
  if (used < (bonus ? 2 : 1)) return 'open'
  return bonus ? 'tomorrow' : 'earn'
}

export function finishTrip(raw, key, stars, now = Date.now()) {
  const pet = settle(raw, now)
  const trips = pet.trips ?? {}
  const first = trips[key] === undefined
  const day = todayKey(new Date(now))
  const leaves = first ? 5 + stars : 0
  return {
    leaves,
    first,
    pet: {
      ...pet,
      bonus: pet.bonus + leaves,
      love: pet.love + (first ? 6 : 0),
      needs: { ...pet.needs, joy: clamp(pet.needs.joy + 30) },
      trips: { ...trips, [key]: Math.max(trips[key] ?? 0, stars) },
      tripCount: first ? { date: day, count: countOn(pet.tripCount, pet.tripDate, day) + 1 } : pet.tripCount ?? null
    }
  }
}

// Hoc xong mot bai doc. flowers: so cau tra loi dung ngay lan dau. Hoc lai chi giu so hoa cao nhat.
export function finishLesson(raw, key, flowers, now = Date.now()) {
  const pet = settle(raw, now)
  const school = pet.school ?? {}
  const first = school[key] === undefined
  const leaves = first ? 5 + flowers : 0
  return {
    leaves,
    first,
    pet: {
      ...pet,
      bonus: pet.bonus + leaves,
      love: pet.love + (first ? 5 : 0),
      needs: { ...pet.needs, joy: clamp(pet.needs.joy + 15) },
      school: { ...school, [key]: Math.max(school[key] ?? 0, flowers) }
    }
  }
}

// Doc to xong mot bai. score 0-100, bang 0 khi chi thu am tu nghe (khong co may cham).
export function finishAloud(raw, key, score, now = Date.now()) {
  const pet = settle(raw, now)
  const aloud = pet.aloud ?? {}
  const first = aloud[key] === undefined
  const leaves = first ? 5 : 0
  return {
    leaves,
    first,
    pet: {
      ...pet,
      bonus: pet.bonus + leaves,
      love: pet.love + (first ? 5 : 0),
      needs: { ...pet.needs, joy: clamp(pet.needs.joy + 15) },
      aloud: { ...aloud, [key]: Math.max(aloud[key] ?? 0, score) }
    }
  }
}

// Xem xong phim (shelf 'films') hoac thuoc loi bai hat (shelf 'songs'). correct: so cau tra loi dung.
export function finishShow(raw, shelf, key, correct, now = Date.now()) {
  const pet = settle(raw, now)
  const done = pet[shelf] ?? {}
  const first = done[key] === undefined
  const leaves = first ? 5 + correct : 0
  return {
    leaves,
    first,
    pet: {
      ...pet,
      bonus: pet.bonus + leaves,
      love: pet.love + (first ? 5 : 1),
      needs: { ...pet.needs, joy: clamp(pet.needs.joy + 25) },
      [shelf]: { ...done, [key]: Math.max(done[key] ?? 0, correct) }
    }
  }
}

// Pha xong mot vu an, stars 1-3. Choi lai chi de nang sao, khong cay la.
export function finishCase(raw, key, stars, now = Date.now()) {
  const pet = settle(raw, now)
  const cases = pet.cases ?? {}
  const first = cases[key] === undefined
  const leaves = first ? 8 + stars * 4 : 0
  return {
    leaves,
    first,
    pet: {
      ...pet,
      bonus: pet.bonus + leaves,
      love: pet.love + (first ? 10 : 0),
      needs: { ...pet.needs, joy: clamp(pet.needs.joy + 20) },
      cases: { ...cases, [key]: Math.max(cases[key] ?? 0, stars) }
    }
  }
}

// Tro lon tu giu tien trinh rieng (pet.tycoon, pet.magic, pet.shop). Nap tien trinh va thuong trong MOT lan
// luu, vi hai lan lien nhau thi lan sau se ghi de lan truoc.
export function saveBigGame(raw, key, state, leaves = 0, now = Date.now()) {
  const pet = settle(raw, now)
  return {
    ...pet,
    bonus: pet.bonus + leaves,
    love: pet.love + (leaves > 0 ? 3 : 0),
    needs: { ...pet.needs, joy: clamp(pet.needs.joy + (leaves > 0 ? 10 : 0)) },
    [key]: state
  }
}

// So hop qua dang cho mo: moi moc XP trong ngay mot hop.
export function giftsReady(pet, dailyXp, day = todayKey()) {
  const reached = DAILY_MILESTONES.filter((m) => xpOn(dailyXp, day) >= m).length
  return Math.max(0, reached - countOn(pet.giftCount, pet.giftDate, day))
}

// Hop cua moc cao thi nhieu la hon.
export function openGift(raw, now = Date.now(), random = Math.random) {
  const pet = settle(raw, now)
  const day = todayKey(new Date(now))
  const opened = countOn(pet.giftCount, pet.giftDate, day)
  const leaves = 15 + opened * 5 + Math.floor(random() * 16)
  return { leaves, pet: { ...pet, bonus: pet.bonus + leaves, giftCount: { date: day, count: opened + 1 } } }
}

// Cham mon chua co: mua va mac luon. Cham mon da co: mac hoac cat di (khung canh thi luon co mot).
export function applyItem(raw, item, xp, now = Date.now()) {
  const pet = settle(raw, now)
  const owned = pet.owned.includes(item.key)
  if (!owned && leavesOf(pet, xp) < item.cost) return { pet, result: 'poor' }
  const takeOff = owned && pet.worn[item.slot] === item.key && item.slot !== 'room'
  return {
    result: owned ? (takeOff ? 'off' : 'on') : 'bought',
    pet: {
      ...pet,
      spent: pet.spent + (owned ? 0 : item.cost),
      love: pet.love + (owned ? 0 : 5),
      owned: owned ? pet.owned : [...pet.owned, item.key],
      worn: { ...pet.worn, [item.slot]: takeOff ? null : item.key }
    }
  }
}

// Mac tron mot bo: mua nhung mon con thieu roi thay het do dang deo, khung canh cung doi theo bo.
export function applySet(raw, items, xp, now = Date.now()) {
  const pet = settle(raw, now)
  const missing = items.filter((it) => !pet.owned.includes(it.key))
  const cost = missing.reduce((sum, it) => sum + it.cost, 0)
  if (leavesOf(pet, xp) < cost) return { pet, result: 'poor' }
  return {
    result: missing.length > 0 ? 'bought' : 'on',
    pet: {
      ...pet,
      spent: pet.spent + cost,
      love: pet.love + missing.length * 5,
      owned: [...pet.owned, ...missing.map((it) => it.key)],
      worn: { room: pet.worn.room, ...Object.fromEntries(items.map((it) => [it.slot, it.key])) }
    }
  }
}

export function isNight(now = new Date()) {
  const h = now.getHours()
  return h >= 22 || h < 6
}

export function usePet() {
  const [pet, setPet] = useState(() => {
    const saved = loadJSON(PET_KEY, null)
    return saved ? settle(saved) : null
  })
  const save = useCallback((next) => {
    saveJSON(PET_KEY, next)
    setPet(next)
  }, [])
  // De trang mo lau thi chi so van tut dan
  useEffect(() => {
    const id = setInterval(() => setPet((p) => (p ? settle(p) : p)), 60 * 1000)
    return () => clearInterval(id)
  }, [])
  return [pet, save]
}
