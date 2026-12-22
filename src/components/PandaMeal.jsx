import { useEffect, useMemo, useRef, useState } from 'react'
import { FOODS, FOOD_REACTIONS, LINES, MEAL_LINES } from '../data/pet'
import { cravingOf, isFull } from '../lib/pet'
import { headShift } from '../lib/petShape'
import { playBurp, playCorrect, playMunch, playPop, playWrong } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'

const PLATE = { x: 100, y: 196 }
const BITES = 3
const BITE_MS = 480
const REACT_MS = 1900
const EAT_RADIUS = 26
const OPEN_RADIUS = 80
const TEASE_RADIUS = 65
const TAP_SLOP = 6

const wishLine = (food) => ({ hanzi: `我想吃${food.hanzi}！`, pinyin: `Wǒ xiǎng chī ${food.pinyin}!`, meaning: null })

// Lan dau gau doi mon them cua ngay, sau do doi mon khac trong tam tien
function nextWish(leaves, lastKey) {
  const list = FOODS.filter((f) => f.cost <= leaves && f.key !== lastKey)
  return list[Math.floor(Math.random() * list.length)] ?? FOODS[0]
}

// Bua an: chon mon o khay, mon hien tren dia, keo vao mieng (hoac cham) thi gau can tung mieng.
// onFeed(food, wishKey) moi tru la truc va cong chi so, goi khi gau an XONG nen thoat giua chung khong mat gi.
export default function PandaMeal({ pet, leaves, stage, worn, onFeed, onExit }) {
  const [wish, setWish] = useState(() => cravingOf())
  const [line, setLine] = useState(() => (isFull(pet) ? LINES.full[0] : wishLine(cravingOf())))
  const [food, setFood] = useState(null)
  const [pos, setPos] = useState(PLATE)
  const [phase, setPhase] = useState('pick') // pick | hold | fly | bite | react
  const [bites, setBites] = useState(0)
  const [reaction, setReaction] = useState(null) // { fx, tint, favorite }
  const [trick, setTrick] = useState(null) // { name, id }
  const area = useRef(null)
  const drag = useRef(null)
  const wasNear = useRef(false)
  const timer = useRef(null)
  const mouth = useMemo(() => ({ x: 100, y: 119 + headShift(stage) }), [stage])
  const full = isFull(pet)

  useEffect(() => () => clearTimeout(timer.current), [])

  function say(next) {
    setLine(next)
    speakChinese(next.hanzi)
  }

  function later(fn, ms) {
    clearTimeout(timer.current)
    timer.current = setTimeout(fn, ms)
  }

  function doTrick(name) {
    setTrick((t) => ({ name, id: (t?.id ?? 0) + 1 }))
  }

  function choose(next) {
    if (phase !== 'pick' && phase !== 'hold') return
    if (full) {
      doTrick('pet-wiggle')
      say(LINES.full[0])
      return
    }
    if (next.cost > leaves) {
      playWrong()
      setLine({ hanzi: next.hanzi, pinyin: next.pinyin, meaning: `Còn thiếu ${next.cost - leaves} lá trúc cho ${next.meaning}` })
      return
    }
    playPop()
    speakChinese(next.hanzi)
    setFood(next)
    setPos(PLATE)
    setBites(0)
    setPhase('hold')
  }

  function pointOf(e) {
    const box = area.current.getBoundingClientRect()
    return { x: ((e.clientX - box.left) / box.width) * 200, y: ((e.clientY - box.top) / box.height) * 232 - 8 }
  }

  const distToMouth = (p) => Math.hypot(p.x - mouth.x, p.y - mouth.y)

  function handleDown(e) {
    if (phase !== 'hold') return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { start: pointOf(e), moved: 0 }
    wasNear.current = false
  }

  function handleMove(e) {
    if (!drag.current || phase !== 'hold') return
    const p = pointOf(e)
    drag.current.moved = Math.max(drag.current.moved, Math.hypot(p.x - drag.current.start.x, p.y - drag.current.start.y))
    if (drag.current.moved < TAP_SLOP) return
    setPos(p)
    const d = distToMouth(p)
    if (d < EAT_RADIUS) {
      drag.current = null
      eat()
    } else if (d < EAT_RADIUS * 2) {
      wasNear.current = true
    } else if (d > TEASE_RADIUS && wasNear.current) {
      // Dua toi mieng roi rut ra: gau xin
      wasNear.current = false
      say(MEAL_LINES.tease)
    }
  }

  function handleUp() {
    const d = drag.current
    drag.current = null
    if (!d || phase !== 'hold') return
    if (d.moved < TAP_SLOP) flyToMouth()
    else setPos(PLATE)
  }

  function flyToMouth() {
    if (phase !== 'hold') return
    setPhase('fly')
    setPos(mouth)
    later(eat, 380)
  }

  function eat() {
    setPhase('bite')
    setPos(mouth)
    bite(1)
  }

  function bite(n) {
    playMunch()
    setBites(n)
    later(() => (n < BITES ? bite(n + 1) : finish()), BITE_MS)
  }

  function finish() {
    const favorite = food.key === wish.key
    const react = FOOD_REACTIONS[food.key]
    onFeed(food, wish.key)
    setPhase('react')
    setReaction({ ...react, favorite })
    doTrick(react.tint ? 'pet-shiver' : favorite ? 'pet-spin' : 'pet-jump')
    playCorrect(favorite ? 5 : 1)
    say(react)
  }

  // Het phan ung thi gau doi mon moi. Dat trong effect vi can biet `full` va `leaves`
  // SAU khi trang ngoai da cong chi so cua mon vua an.
  useEffect(() => {
    if (phase !== 'react') return undefined
    const id = setTimeout(() => {
      setReaction(null)
      setFood(null)
      setPhase('pick')
      if (full) {
        playBurp()
        doTrick('pet-wiggle')
        say(MEAL_LINES.burp)
        return
      }
      const w = nextWish(leaves, wish.key)
      setWish(w)
      say(wishLine(w))
    }, REACT_MS)
    return () => clearTimeout(id)
  }, [phase, full, leaves, wish.key])

  function tickle() {
    if (phase !== 'pick') return
    doTrick('pet-wiggle')
    if (full) {
      playBurp()
      say(MEAL_LINES.burp)
    } else {
      playPop()
      say(line)
    }
  }

  const holding = phase === 'hold'
  const near = holding && distToMouth(pos) < OPEN_RADIUS
  const mood =
    phase === 'bite' ? 'eat' : phase === 'react' ? (reaction?.tint ? 'open' : 'love') : phase === 'fly' || near ? 'open' : full ? 'love' : 'happy'
  const look = holding ? { x: Math.max(-1, Math.min(1, (pos.x - 100) / 60)), y: Math.max(-1, Math.min(1, (pos.y - mouth.y + 30) / 60)) } : undefined

  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md select-none flex-col overflow-hidden bg-gradient-to-b from-sun-100 via-gold-100 to-sun-200" role="dialog" aria-modal="true" aria-label="Cho gấu ăn">
      <div className="flex items-center gap-3 px-4 pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]">
        <button onClick={onExit} aria-label="Thoát bữa ăn" className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600">
          ✕
        </button>
        <div className="flex-1">
          <p className="text-xs text-gray-600">No bụng</p>
          <div role="progressbar" aria-label="No bụng" aria-valuenow={Math.round(pet.needs.food)} className="mt-0.5 h-3 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-sun-500 transition-all duration-500" style={{ width: `${pet.needs.food}%` }} />
          </div>
        </div>
        <span className="rounded-full bg-white px-3 py-1.5 text-base text-teal-700" aria-label={`${leaves} lá trúc`}>🎋 {leaves}</span>
      </div>

      <button onClick={() => speakChinese(line.hanzi)} aria-live="polite" className="mx-auto mt-2 flex min-h-[5.5rem] min-w-[60%] max-w-[90%] flex-col justify-center rounded-2xl bg-white px-5 py-2 text-center shadow-md">
        <span className="block text-2xl text-gray-800">{line.hanzi}</span>
        <span className="block text-sm text-brand-600">{line.pinyin}</span>
        <span className="block text-xs text-gray-600">{line.meaning || 'Đúng món thì gấu vui gấp đôi'}</span>
      </button>

      <div className="relative flex min-h-0 flex-1 items-end justify-center">
        <div ref={area} data-testid="meal-area" className="relative aspect-[200/232] h-[min(100%,21rem)]">
          <button onClick={tickle} aria-label="Chạm vào gấu" className="block h-full w-full">
            <span key={trick?.id} className={`block h-full ${trick?.name ?? ''}`}>
              <PandaPet mood={mood} look={look} tint={reaction?.tint} stage={stage} worn={worn} className="h-full w-full" />
            </span>
          </button>

          <svg viewBox="0 0 400 90" className="pointer-events-none absolute -bottom-3 left-1/2 w-[100vw] max-w-md -translate-x-1/2" aria-hidden="true">
            <rect y="34" width="400" height="60" fill="#d97706" />
            <rect y="28" width="400" height="14" rx="4" fill="#f59e0b" />
            <ellipse cx="200" cy="36" rx="62" ry="13" fill="#fff" stroke="#e5e7eb" strokeWidth="3" />
            <ellipse cx="200" cy="34" rx="42" ry="7" fill="#f3f4f6" />
          </svg>

          {food && phase !== 'react' && (
            <button
              onPointerDown={handleDown}
              onPointerMove={handleMove}
              onPointerUp={handleUp}
              onPointerCancel={handleUp}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  flyToMouth()
                }
              }}
              aria-label={`Đút ${food.meaning}`}
              className={`absolute flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 touch-none items-center justify-center text-6xl ${
                phase === 'fly' ? 'transition-all duration-300' : ''
              } ${phase === 'bite' ? 'pointer-events-none' : ''}`}
              style={{ left: `${pos.x / 2}%`, top: `${((pos.y + 8) / 232) * 100}%` }}
            >
              {/* Moi mieng can an mat mot phan mon an va thu nho lai */}
              <span
                className={`block transition-transform duration-150 ${holding && pos === PLATE ? 'pet-bubble' : ''}`}
                style={{
                  transform: phase === 'bite' ? `scale(${[1, 0.75, 0.55, 0.32][bites]})` : undefined,
                  clipPath: phase === 'bite' ? `inset(${bites * 12}% ${bites * 14}% 0 0 round 40%)` : undefined
                }}
              >
                {food.emoji}
              </span>
            </button>
          )}

          {phase === 'bite' &&
            [-46, -20, 14, 40].map((dx) => (
              <span
                key={`${bites}:${dx}`}
                className="pet-crumb pointer-events-none absolute left-1/2 h-2 w-2 rounded-full bg-sun-600"
                style={{ top: `${((mouth.y + 14) / 232) * 100}%`, '--dx': `${dx}px` }}
              />
            ))}

          {reaction &&
            Array.from({ length: reaction.favorite ? 9 : 5 }, (_, i) => (
              <span
                key={i}
                className="pet-float pointer-events-none absolute text-3xl"
                style={{ left: `${8 + ((i * 37) % 80)}%`, top: `${30 + ((i * 23) % 30)}%`, animationDelay: `${i * 0.1}s` }}
                aria-hidden="true"
              >
                {reaction.favorite && i % 2 ? '💖' : reaction.fx}
              </span>
            ))}
        </div>
      </div>

      <div className="relative bg-sun-600 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2">
        <p className="mb-2 text-center text-sm text-white">
          {phase === 'hold' ? 'Kéo món ăn vào miệng gấu' : phase === 'fly' || phase === 'bite' ? 'Măm măm măm...' : full ? 'Gấu no căng rồi, chạm vào bụng bé thử xem' : 'Chọn món cho gấu'}
        </p>
        <div className="flex gap-2 overflow-x-auto px-4">
          {FOODS.map((f) => (
            <button
              key={f.key}
              onClick={() => choose(f)}
              aria-label={`${f.hanzi} ${f.meaning}, ${f.cost ? `${f.cost} lá trúc` : 'miễn phí'}`}
              className={`w-24 shrink-0 rounded-2xl border-2 bg-white p-1.5 text-center transition active:scale-95 ${
                food?.key === f.key ? 'border-brand-500' : 'border-transparent'
              } ${full || f.cost > leaves ? 'opacity-60' : ''}`}
            >
              <span className="block text-3xl">{f.emoji}</span>
              <span className="block text-base leading-tight text-gray-800">{f.hanzi}</span>
              <span className="block truncate text-xs text-brand-600">{f.pinyin}</span>
              {/* Nghia chi hien khi da tung an: mon moi thi phai thu moi biet */}
              <span className="block truncate text-xs text-gray-600">{pet.tasted.includes(f.key) ? f.meaning : '???'}</span>
              <span className="block text-xs text-teal-700">{f.cost ? `🎋 ${f.cost}` : 'Miễn phí'}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
