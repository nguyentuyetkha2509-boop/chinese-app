import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import BackButton from '../components/BackButton'
import PandaPet from '../components/PandaPet'
import PetCloset from '../components/PetCloset'
import PetScene from '../components/PetScene'
import PandaAdventure from '../components/PandaAdventure'
import PandaBath from '../components/PandaBath'
import PandaCatchGame from '../components/PandaCatchGame'
import PandaMagic from '../components/PandaMagic'
import PandaMergeGame from '../components/PandaMergeGame'
import PandaMeal from '../components/PandaMeal'
import PandaDetective from '../components/PandaDetective'
import PandaCinema from '../components/PandaCinema'
import PandaDanceGame from '../components/PandaDanceGame'
import PandaFindGame from '../components/PandaFindGame'
import PandaMusic from '../components/PandaMusic'
import PandaPark from '../components/PandaPark'
import ParkArt from '../components/map/parkArt'
import PandaHideGame from '../components/PandaHideGame'
import PandaSchool from '../components/PandaSchool'
import PandaShop from '../components/PandaShop'
// Doi ten vi trang nay da co STAGES la cac tuoi cua gau
import { STAGES as STAGES_OF_SHOP } from '../data/shop'
import PandaTycoon from '../components/PandaTycoon'
import PandaTidyGame from '../components/PandaTidyGame'
import PandaTruthGame from '../components/PandaTruthGame'
import { ALL_WORDS, getLevel } from '../data/levels'
import { ADVENTURES } from '../data/adventures'
import { GAMES, LINES, STAGES } from '../data/pet'
import { CASES } from '../data/cases'
import { FILMS } from '../data/films'
import { SONGS } from '../data/songs'
import { GRADES } from '../data/school'
import { useProgress } from '../store/ProgressContext'
import { todayKey } from '../lib/date'
import { DAILY_MILESTONES, XP_REWARDS } from '../lib/gamification'
import { shuffle } from '../lib/quiz'
import { playCelebrate, playPop } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import {
  adoptPet,
  applyItem,
  bathe,
  cravingOf,
  cuddle,
  feed,
  finishAloud,
  finishCase,
  finishLesson,
  finishShow,
  finishTrip,
  gameLeavesLeft,
  giftsReady,
  isNight,
  leavesOf,
  openGift,
  rewardGame,
  saveBigGame,
  stageIndex,
  topNeed,
  tripState,
  usePet
} from '../lib/pet'

const NEEDS = [
  { key: 'food', label: 'No bụng', icon: '🍚', bar: 'bg-sun-500' },
  { key: 'joy', label: 'Vui vẻ', icon: '🎈', bar: 'bg-candy-500' },
  { key: 'clean', label: 'Sạch sẽ', icon: '🫧', bar: 'bg-sky-500' }
]
const NEED_LINE = { food: 'hungry', clean: 'dirty', joy: 'bored' }
const TRICKS = ['pet-jump', 'pet-wiggle', 'pet-spin']
const NAMES = ['Trúc Trúc', 'Bánh Bao', 'Mập Mập', 'Đậu Đậu']
const GAME_COMPONENTS = { merge: PandaMergeGame, catch: PandaCatchGame, hide: PandaHideGame, dance: PandaDanceGame, find: PandaFindGame, tidy: PandaTidyGame, truth: PandaTruthGame }
const BIG_GAMES = { tycoon: PandaTycoon, magic: PandaMagic, shop: PandaShop }
const LESSON_COUNT = GRADES.reduce((sum, g) => sum + g.lessons.length, 0)
const MIN_GAME_WORDS = 20

const pick = (list) => list[Math.floor(Math.random() * list.length)]

// Uu tien tu da hoc de tro choi cung la on tap; nguoi moi hoc thi bu bang tu HSK1.
function gameWords(srsState) {
  const fits = (w) => w.hanzi.length <= 3 && w.meaning.length <= 24
  const learned = ALL_WORDS.filter((w) => srsState[w.id] && fits(w))
  if (learned.length >= MIN_GAME_WORDS) return learned
  const ids = new Set(learned.map((w) => w.id))
  const extra = shuffle(getLevel('hsk1').words.filter((w) => fits(w) && !ids.has(w.id)))
  return [...learned, ...extra.slice(0, MIN_GAME_WORDS - learned.length)]
}

function Adopt({ onAdopt }) {
  const [name, setName] = useState('')
  const finalName = name.trim() || NAMES[0]
  return (
    <div className="px-4 pt-6">
      <div className="mb-3 flex items-center gap-2">
        <BackButton />
        <h1 className="text-xl text-brand-800">Nuôi gấu trúc</h1>
      </div>
      <div className="relative overflow-hidden rounded-3xl shadow-lg">
        <PetScene room="forest" />
        <PandaPet className="pet-jump relative mx-auto h-64" />
      </div>
      <p className="mt-4 text-center text-lg text-gray-800">Bé gấu này muốn về nhà với bạn. Đặt tên cho bé nhé!</p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onAdopt(finalName)
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={14}
          placeholder={NAMES[0]}
          aria-label="Tên gấu trúc"
          className="mt-3 w-full rounded-2xl border-2 border-brand-200 bg-white p-3 text-center text-lg text-gray-800 outline-none focus:border-brand-500"
        />
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {NAMES.map((n) => (
            <button key={n} type="button" onClick={() => setName(n)} className="rounded-full bg-white px-4 py-2 text-sm text-brand-700 shadow-sm">
              {n}
            </button>
          ))}
        </div>
        <button className="mt-5 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">Đón {finalName} về nhà</button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-500">Học bài để kiếm lá trúc nuôi bé: cứ 5 XP được 1 lá.</p>
    </div>
  )
}

export default function PandaPage() {
  const { xp, dailyXp, srsState, addXp } = useProgress()
  const [pet, save] = usePet()
  const [tab, setTab] = useState(null) // null | closet
  const [line, setLine] = useState(null)
  const [act, setAct] = useState(null) // { mood, trick }
  const [hearts, setHearts] = useState([])
  const [bath, setBath] = useState(false)
  const [meal, setMeal] = useState(false)
  const [park, setPark] = useState(false)
  const [adventure, setAdventure] = useState(false)
  const [school, setSchool] = useState(false)
  const [detective, setDetective] = useState(false)
  const [show, setShow] = useState(null) // films | songs
  const [bigGame, setBigGame] = useState(null) // tycoon | magic | shop
  const [game, setGame] = useState(null) // { key, id, words } khi dang choi
  const [notice, setNotice] = useState(null)
  const [fitting, setFitting] = useState(null) // mon dang mac thu, chua mua
  const [grown, setGrown] = useState(null)
  const actTimer = useRef(null)
  const heartId = useRef(0)
  const craving = useMemo(() => cravingOf(), [])

  useEffect(() => () => clearTimeout(actTimer.current), [])

  if (!pet) {
    return (
      <Adopt
        onAdopt={(name) => {
          save(adoptPet(name, xp))
          window.scrollTo(0, 0)
          setLine(LINES.hello[0])
          speakChinese(LINES.hello[0].hanzi)
          playCelebrate()
        }}
      />
    )
  }

  const leaves = leavesOf(pet, xp)
  const stage = stageIndex(pet.love)
  const nextStage = STAGES[stage + 1]
  const need = topNeed(pet.needs)
  const night = isNight()
  const gifts = giftsReady(pet, dailyXp)
  const todayXp = dailyXp.date === todayKey() ? dailyXp.amount : 0
  const nextMilestone = DAILY_MILESTONES.find((m) => todayXp < m)
  const idleMood = need ? 'sad' : night ? 'sleep' : 'happy'

  function say(next) {
    setLine(next)
    speakChinese(next.hanzi)
  }

  function perform(next, ms = 1600) {
    clearTimeout(actTimer.current)
    setAct({ ...next, id: Date.now() })
    actTimer.current = setTimeout(() => setAct(null), ms)
  }

  function burst(emoji, count = 5) {
    const items = Array.from({ length: count }, () => ({
      id: (heartId.current += 1),
      emoji,
      left: 25 + Math.random() * 50,
      delay: Math.random() * 0.4
    }))
    setHearts((h) => [...h.slice(-10), ...items])
  }

  // Moi thay doi di qua day de khong bo sot luc gau lon len
  function commit(next) {
    if (stageIndex(next.love) > stage) {
      setGrown(stageIndex(next.love))
      playCelebrate()
    }
    save(next)
  }

  function openTab(next) {
    setTab(tab === next ? null : next)
    setFitting(null)
  }

  function handlePet() {
    commit(cuddle(pet))
    perform({ mood: 'love', trick: pick(TRICKS) }, 1100)
    burst('💗', 3)
    playPop()
    say(need ? LINES[NEED_LINE[need]][0] : pick(night ? LINES.sleepy : LINES.happy))
  }

  function handleFeed(food, wishKey) {
    const { pet: next, result } = feed(pet, food, xp, Date.now(), wishKey)
    if (result === 'ok' || result === 'favorite') commit(next)
  }

  function handleTrip(key, stars) {
    const { pet: next, leaves: got, first } = finishTrip(pet, key, stars)
    commit(next)
    return { leaves: got, first }
  }

  // XP chi tinh lan dau, hoc lai de luyen chu khong de cay diem
  function handleLesson(key, flowers) {
    const { pet: next, leaves: got, first } = finishLesson(pet, key, flowers)
    commit(next)
    const gained = first ? XP_REWARDS.storyComplete + flowers * XP_REWARDS.storyQuizCorrect : 0
    if (gained) addXp(gained)
    return { leaves: got, first, xp: gained }
  }

  function handleAloud(key, score) {
    const { pet: next, leaves: got, first } = finishAloud(pet, key, score)
    commit(next)
    if (first) addXp(XP_REWARDS.readAloud)
    return { leaves: got, first, xp: XP_REWARDS.readAloud }
  }

  function handleCase(key, stars) {
    const { pet: next, leaves: got, first } = finishCase(pet, key, stars)
    commit(next)
    const gained = first ? XP_REWARDS.caseSolved + stars * XP_REWARDS.caseStar : 0
    if (gained) addXp(gained)
    return { leaves: got, first, xp: gained }
  }

  function handleShow(key, correct) {
    const { pet: next, leaves: got, first } = finishShow(pet, show, key, correct)
    commit(next)
    const gained = first ? (show === 'films' ? XP_REWARDS.storyComplete : XP_REWARDS.songLearned) + correct * XP_REWARDS.storyQuizCorrect : 0
    if (gained) addXp(gained)
    return { leaves: got, first, xp: gained }
  }

  // Tro lon tu tinh thuong, o day chi ghi tien trinh kem thuong trong mot lan luu
  function saveBig(state, gotLeaves = 0, gotXp = 0) {
    commit(saveBigGame(pet, bigGame, state, gotLeaves))
    if (gotXp > 0) addXp(gotXp)
  }

  function endBath() {
    setBath(false)
    commit(bathe(pet))
    perform({ mood: 'love', trick: 'pet-spin' }, 1500)
    burst('✨', 9)
    setLine(LINES.bath[0])
  }

  function handleGift() {
    const { pet: next, leaves: got } = openGift(pet)
    commit(next)
    setNotice(`Hộp quà có ${got} lá trúc!`)
    perform({ mood: 'love', trick: 'pet-jump' })
    burst('🎋', 9)
    playCelebrate()
    say(LINES.gift[0])
  }

  // Do chua co thi mac thu truoc, mua la mot nut rieng: cham nham mon dat khong mat la.
  function handlePick(item) {
    setNotice(null)
    speakChinese(item.hanzi)
    if (pet.owned.includes(item.key)) {
      setFitting(null)
      const { pet: next, result } = applyItem(pet, item, xp)
      commit(next)
      playPop()
      if (result === 'on') {
        perform({ mood: 'love', trick: 'pet-spin' }, 1200)
        setLine(LINES.wear[0])
      }
      return
    }
    setFitting(item)
    playPop()
    perform({ mood: 'love', trick: 'pet-jump' }, 1100)
    setLine({ hanzi: item.hanzi, pinyin: item.pinyin, meaning: item.meaning })
  }

  function handleBuy() {
    const { pet: next, result } = applyItem(pet, fitting, xp)
    if (result !== 'bought') return
    commit(next)
    setFitting(null)
    perform({ mood: 'love', trick: 'pet-spin' }, 1200)
    burst('✨', 7)
    playCelebrate()
    setLine(LINES.wear[0])
    speakChinese(LINES.wear[0].hanzi)
  }

  function startGame(key) {
    setNotice(null)
    // id doi moi van de React dung lai tro choi tu dau khi bam Choi lai
    setGame((g) => ({ key, id: (g?.id ?? 0) + 1, words: key === 'catch' ? gameWords(srsState) : null }))
  }

  function claimGame(score) {
    if (score === 0) return 0
    const { pet: next, leaves: got } = rewardGame(pet, game.key, score)
    commit(next)
    return got
  }

  function playAgain(score) {
    claimGame(score)
    startGame(game.key)
  }

  function endGame(score) {
    const got = claimGame(score)
    setGame(null)
    if (score === 0) return
    setNotice(got > 0 ? `Mang về ${got} lá trúc!` : 'Trò này hôm nay đã đủ lá trúc, chơi thêm cho vui thôi nhé!')
    perform({ mood: 'love', trick: 'pet-jump' })
    burst('🎋', 6)
    say(LINES.play[0])
  }

  const cravingLine = { hanzi: `我想吃${craving.hanzi}！`, pinyin: `Wǒ xiǎng chī ${craving.pinyin}!`, meaning: null }
  const openTrip = ADVENTURES.find((_, i) => tripState(pet, i, ADVENTURES, dailyXp) === 'open')
  const souvenirs = ADVENTURES.filter((a) => pet.trips?.[a.key] !== undefined).map((a) => a.souvenir)
  const dressed = fitting ? { ...pet.worn, [fitting.slot]: fitting.key } : pet.worn
  const BigGame = BIG_GAMES[bigGame]
  const Game = game && GAME_COMPONENTS[game.key]
  const places = [
    { key: 'adventure', big: true, hanzi: '去冒险', meaning: 'Phiêu lưu', note: openTrip ? 'Có nơi mới!' : `${souvenirs.length}/${ADVENTURES.length} nơi`, hot: Boolean(openTrip), run: () => setAdventure(true) },
    { key: 'school', big: true, hanzi: '去上学', meaning: 'Đi học', note: `${Object.keys(pet.school ?? {}).length}/${LESSON_COUNT} bài`, run: () => setSchool(true) },
    { key: 'cinema', big: true, hanzi: '看电影', meaning: 'Rạp phim', note: `${Object.keys(pet.films ?? {}).length}/${FILMS.length} phim`, run: () => setShow('films') },
    { key: 'music', big: true, hanzi: '听音乐', meaning: 'Phòng nhạc', note: `${Object.keys(pet.songs ?? {}).length}/${SONGS.length} bài`, run: () => setShow('songs') },
    { key: 'shop', big: true, hanzi: '熊猫商店', meaning: 'Gấu mở tiệm', note: STAGES_OF_SHOP[pet.shop?.stage ?? 0].name[2], run: () => setBigGame('shop') },
    { key: 'tycoon', big: true, hanzi: '房产大亨', meaning: 'Trùm nhà đất', note: `${pet.tycoon?.deals ?? 0} khách`, run: () => setBigGame('tycoon') },
    { key: 'detective', big: true, hanzi: '去破案', meaning: 'Thám tử', note: `${Object.keys(pet.cases ?? {}).length}/${CASES.length} vụ`, run: () => setDetective(true) },
    { key: 'magic', big: true, hanzi: '神笔熊猫', meaning: 'Chữ thần', note: `${Object.keys(pet.magic?.ways ?? {}).length} màn`, run: () => setBigGame('magic') },
    ...GAMES.map((g) => ({ key: g.key, hanzi: g.hanzi, meaning: g.meaning, note: pet.best?.[g.key] ? `🏆 ${pet.best[g.key]} ${g.unit}` : null, run: () => startGame(g.key) }))
  ].map((p) => ({ ...p, run: () => { setNotice(null); p.run() } }))
  const leavesLeft = GAMES.reduce((sum, g) => sum + gameLeavesLeft(pet, g.key), 0)
  const shown = line || (need ? LINES[NEED_LINE[need]][0] : night ? LINES.sleepy[0] : cravingLine)

  return (
    <div className="px-4 pt-6">
      <div className="mb-3 flex items-center gap-2">
        <BackButton />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-xl leading-tight text-brand-800">{pet.name}</h1>
          <p className="text-xs text-gray-500">{STAGES[stage].name}</p>
        </div>
        <span className="rounded-full bg-teal-100 px-4 py-2 text-base text-teal-700" aria-label={`${leaves} lá trúc`}>
          🎋 {leaves}
        </span>
      </div>

      <div className="relative h-64 overflow-hidden rounded-3xl shadow-lg [@media(max-height:620px)]:h-52">
        <PetScene room={dressed.room} />
        {night && <div className="absolute inset-0 bg-brand-800/25" />}

        <button
          onClick={() => say(shown)}
          className={`absolute top-2 z-10 rounded-2xl bg-white/95 py-1.5 text-center shadow-md ${
            fitting ? 'left-2 max-w-[34%] px-2' : 'left-1/2 max-w-[70%] -translate-x-1/2 px-4'
          }`}
        >
          <span className="block whitespace-nowrap text-lg leading-tight text-gray-800">{shown.hanzi}</span>
          <span className="block text-xs text-brand-600">{shown.pinyin}</span>
          {shown.meaning && <span className="block text-xs text-gray-600">{shown.meaning}</span>}
        </button>

        <button onClick={handlePet} aria-label={`Vuốt ve ${pet.name}`} className="absolute inset-x-0 bottom-1 mx-auto h-44 w-48 [@media(max-height:620px)]:h-36">
          <span key={act?.id} className={`block h-full ${act?.trick || ''}`}>
            <PandaPet
              mood={act?.mood || idleMood}
              stage={stage}
              worn={dressed}
              dirty={pet.needs.clean < 45}
              className="mx-auto h-full"
            />
          </span>
          {!act && idleMood === 'sleep' && (
            <span className="pet-bubble pointer-events-none absolute right-4 top-2 text-3xl" aria-hidden="true">💤</span>
          )}
        </button>

        {hearts.map((h) => (
          <span
            key={h.id}
            onAnimationEnd={() => setHearts((list) => list.filter((x) => x.id !== h.id))}
            className="pet-float pointer-events-none absolute bottom-24 text-2xl"
            style={{ left: `${h.left}%`, animationDelay: `${h.delay}s` }}
            aria-hidden="true"
          >
            {h.emoji}
          </span>
        ))}

        {gifts > 0 && (
          <button onClick={handleGift} aria-label={`Mở hộp quà, còn ${gifts} hộp`} className="absolute bottom-3 right-3 z-10 h-16 w-16 text-5xl">
            <span className="pet-gift block">🎁</span>
            {gifts > 1 && (
              <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-candy-500 text-sm text-white">{gifts}</span>
            )}
          </button>
        )}
      </div>

      {notice && (
        <p role="status" className="animate-pop-in mt-3 rounded-2xl bg-sun-100 p-3 text-center text-sm text-sun-700">
          {notice}
        </p>
      )}

      {fitting && (
        <div className="animate-pop-in mt-3 flex items-center gap-2 rounded-2xl bg-sun-100 p-2 pl-4">
          <p className="min-w-0 flex-1 text-sm text-sun-700">
            {leaves >= fitting.cost ? 'Đang mặc thử' : `Mặc thử, còn thiếu ${fitting.cost - leaves} lá`}
          </p>
          <button onClick={() => setFitting(null)} className="shrink-0 rounded-full bg-white px-3 py-2 text-sm text-gray-700">
            Thôi
          </button>
          {leaves >= fitting.cost && (
            <button onClick={handleBuy} className="shrink-0 rounded-full bg-brand-700 px-4 py-2 text-sm text-white">
              Mua 🎋 {fitting.cost}
            </button>
          )}
        </div>
      )}

      {/* Chi so nam sat gau: day la thu can liec thay dau tien de biet nen cham gi */}
      <div className="mt-2 grid grid-cols-3 gap-3 rounded-2xl bg-white px-3 py-2 shadow-sm">
        {NEEDS.map((n) => (
          <div key={n.key} className="text-center">
            <p className="whitespace-nowrap text-xs text-gray-600">{n.icon} {n.label}</p>
            <div role="progressbar" aria-label={n.label} aria-valuenow={Math.round(pet.needs[n.key])} className="mt-1 h-2 overflow-hidden rounded-full bg-gray-100">
              <div className={`h-full rounded-full transition-all duration-500 ${n.bar}`} style={{ width: `${pet.needs[n.key]}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-3 gap-2">
        {[
          { key: 'food', icon: '🍚', label: 'Cho ăn', on: false, run: () => setMeal(true) },
          { key: 'bath', icon: '🛁', label: 'Tắm', on: false, run: () => setBath(true) },
          { key: 'closet', icon: '👕', label: 'Tủ đồ', on: tab === 'closet', run: () => openTab('closet') }
        ].map((b) => (
          <button
            key={b.key}
            onClick={b.run}
            aria-pressed={b.on}
            className={`flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl px-1 text-center shadow-sm transition active:scale-95 ${b.on ? 'bg-brand-700 text-white' : 'bg-white text-gray-700'}`}
          >
            <span className="text-2xl">{b.icon}</span>
            <span className="whitespace-nowrap text-sm">{b.label}</span>
          </button>
        ))}
      </div>

      {/* Tu do nam ngay duoi gau, de thay do xong thay gau phan ung ma khong phai cuon len */}
      {tab === 'closet' ? (
        <PetCloset pet={pet} stage={stage} leaves={leaves} fitting={fitting} onPick={handlePick} />
      ) : (
        <button onClick={() => { setNotice(null); setPark(true) }} className="relative mt-2 block h-24 w-full overflow-hidden rounded-2xl border-2 border-teal-600 bg-[#c4eaa6] text-left shadow-md transition active:scale-[0.98] [@media(max-height:620px)]:h-20">
          <svg viewBox="0 0 210 96" preserveAspectRatio="xMaxYMax meet" className="absolute bottom-0 right-0 h-full" aria-hidden="true">
            <ellipse cx="120" cy="100" rx="130" ry="30" fill="#8fd07a" />
            {[['shop', 52, 90, 0.62], ['adventure', 112, 88, 0.86], ['magic', 170, 90, 0.72]].map(([k, x, y, z]) => <g key={k} transform={`translate(${x} ${y}) scale(${z})`}><ParkArt name={k} /></g>)}
          </svg>
          <span className="absolute left-3 top-1/2 -translate-y-1/2">
            <span className="block text-xl leading-tight text-gray-900" lang="zh-CN">熊猫乐园</span>
            <span className="block text-base leading-tight text-gray-800">Khu vui chơi</span>
            <span className="mt-1 inline-block rounded-full bg-teal-700 px-2.5 py-0.5 text-xs text-white">{openTrip ? 'Có nơi mới!' : `${places.length} trò chơi`} →</span>
          </span>
        </button>
      )}

      <div className="mt-3 rounded-2xl bg-white p-3 shadow-sm">
        <p className="flex justify-between text-xs text-gray-600">
          <span>💗 Thân thiết {pet.love}</span>
          <span>{nextStage ? `Còn ${nextStage.min - pet.love} nữa là lớn` : 'Đã lớn hết cỡ!'}</span>
        </p>
        <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-candy-400 to-brand-500 transition-all duration-500"
            style={{ width: nextStage ? `${((pet.love - STAGES[stage].min) / (nextStage.min - STAGES[stage].min)) * 100}%` : '100%' }}
          />
        </div>
      </div>

      {souvenirs.length > 0 && (
        <section className="mt-3 rounded-2xl bg-white p-3 shadow-sm">
          <p className="mb-2 text-xs text-gray-600">Kệ kỷ niệm ({souvenirs.length}/{ADVENTURES.length})</p>
          <div className="flex max-h-44 flex-wrap gap-2 overflow-y-auto">
            {souvenirs.map((s, i) => (
              <button
                key={i}
                onClick={() => say({ hanzi: s.hanzi, pinyin: s.pinyin, meaning: s.meaning })}
                aria-label={`${s.hanzi} ${s.meaning}`}
                className="h-12 w-12 rounded-xl bg-gold-100 text-3xl"
              >
                {s.emoji}
              </button>
            ))}
          </div>
        </section>
      )}

      <Link to="/hoc-hom-nay" className="mt-3 block rounded-2xl bg-brand-100 p-4 text-center text-brand-800">
        <span className="block text-base">Học để kiếm thêm lá trúc →</span>
        <span className="block text-xs">
          {nextMilestone ? `Còn ${nextMilestone - todayXp} XP nữa là có hộp quà 🎁` : 'Đã đạt hết mốc quà hôm nay, cứ 5 XP vẫn được 1 lá'}
        </span>
      </Link>

      {meal && (
        <PandaMeal pet={pet} leaves={leaves} stage={stage} worn={pet.worn} onFeed={handleFeed} onExit={() => setMeal(false)} />
      )}
      {/* Dung truoc cac tro trong trang de tro mo ra nam de len tren, thoat tro la ve lai khu vui choi */}
      {park && <PandaPark pet={pet} stage={stage} worn={pet.worn} places={places} leavesLeft={leavesLeft} notice={notice} onNoticeEnd={() => setNotice(null)} onExit={() => { setPark(false); window.scrollTo(0, 0) }} />}
      {adventure && (
        <PandaAdventure pet={pet} dailyXp={dailyXp} stage={stage} worn={pet.worn} onFinish={handleTrip} onExit={() => setAdventure(false)} />
      )}
      {school && (
        <PandaSchool pet={pet} stage={stage} worn={pet.worn} notice={notice} onFinish={handleLesson} onAloud={handleAloud} onGame={startGame} onExit={() => { setSchool(false); say(LINES.study[0]) }} />
      )}
      {detective && (
        <PandaDetective pet={pet} stage={stage} worn={pet.worn} onSolved={handleCase} onExit={() => setDetective(false)} />
      )}
      {show === 'films' && <PandaCinema pet={pet} stage={stage} worn={pet.worn} onDone={handleShow} onExit={() => setShow(null)} />}
      {show === 'songs' && <PandaMusic pet={pet} stage={stage} worn={pet.worn} onDone={handleShow} onExit={() => setShow(null)} />}
      {BigGame && (
        <BigGame pet={pet} stage={stage} worn={pet.worn} saved={pet[bigGame] ?? null} onSave={saveBig} onExit={() => setBigGame(null)} />
      )}
      {bath && (
        <PandaBath stage={stage} dirty={pet.needs.clean < 45} onDone={endBath} onExit={() => setBath(false)} />
      )}
      {game && (
        <Game
          key={game.id}
          words={game.words}
          stage={stage}
          worn={pet.worn}
          best={pet.best?.[game.key] ?? 0}
          onAgain={playAgain}
          onEnd={endGame}
        />
      )}

      {grown !== null && (
        <div className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col items-center justify-center bg-gradient-to-br from-brand-600 via-candy-500 to-sky-500 px-6 text-center text-white" role="dialog" aria-modal="true" aria-label="Gấu lớn lên">
          <div className="pet-jump">
            <PandaPet mood="love" stage={grown} worn={pet.worn} className="mx-auto h-64" />
          </div>
          <p className="mt-3 text-2xl">{LINES.grow[0].hanzi}</p>
          <p className="text-sm text-white/90">{LINES.grow[0].pinyin}</p>
          <p className="mt-3 text-lg">
            {pet.name} đã thành {STAGES[grown].name}!
          </p>
          <button
            onClick={() => {
              setGrown(null)
              say(LINES.grow[0])
            }}
            className="mt-6 w-full rounded-2xl bg-white py-3 text-lg text-brand-700"
          >
            Ôm một cái 💗
          </button>
        </div>
      )}
    </div>
  )
}
