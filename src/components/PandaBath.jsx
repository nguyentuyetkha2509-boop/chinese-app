import { useEffect, useRef, useState } from 'react'
import { BATH_LINES, BATH_PARTS } from '../data/pet'
import { partAt, partSpots } from '../lib/petBath'
import { shuffle } from '../lib/quiz'
import { playCelebrate, playCorrect, playPop, playQuack, playScrub, playWater } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'

const PARTS_PER_BATH = 3
const SCRUB_NEEDED = 260 // tong quang duong ky, theo don vi khung ve
const WRONG_LIMIT = 90 // cham nham mot chut thi bo qua, ky han nham cho moi nhac
const FOAM_GAP = 9
const MAX_FOAM = 110
const RINSE_RADIUS = 27
const SHAKES = 4
const NEXT_MS = 1100
const STEPS = [
  { icon: '🧼', label: 'Kỳ cọ' },
  { icon: '🚿', label: 'Xả nước' },
  { icon: '💦', label: 'Lắc khô' }
]

let nextId = 0
const foamAt = (x, y) => ({
  id: (nextId += 1),
  x: x + (Math.random() - 0.5) * 12,
  y: y + (Math.random() - 0.5) * 12,
  r: 6 + Math.random() * 7
})

function spray() {
  return Array.from({ length: 14 }, () => {
    const angle = Math.random() * Math.PI * 2
    const far = 110 + Math.random() * 90
    return { id: (nextId += 1), dx: `${Math.cos(angle) * far}px`, dy: `${Math.sin(angle) * far}px`, size: 10 + Math.random() * 14 }
  })
}

function Bathroom() {
  return (
    <svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="bath-tile" width="50" height="50" patternUnits="userSpaceOnUse">
          <rect width="50" height="50" fill="#cffafe" />
          <rect x="2" y="2" width="46" height="46" rx="5" fill="#e0fbff" />
        </pattern>
      </defs>
      <rect width="400" height="700" fill="url(#bath-tile)" />
      <rect y="560" width="400" height="140" fill="#a5b4fc" />
      <rect y="556" width="400" height="8" fill="#818cf8" />
    </svg>
  )
}

// Tam gau: ky xa phong dung cho gau nho -> xa voi sen cho het bot -> cham de gau lac kho.
// Chiem toan man hinh vi can keo ngon tay, de trong trang thi keo se thanh cuon trang.
export default function PandaBath({ stage, dirty, onDone, onExit }) {
  const [parts] = useState(() => shuffle(BATH_PARTS).slice(0, PARTS_PER_BATH))
  const [step, setStep] = useState(0)
  const [partIndex, setPartIndex] = useState(0)
  const [line, setLine] = useState(parts[0])
  const [hint, setHint] = useState(false)
  const [progress, setProgress] = useState(0)
  const [foam, setFoam] = useState([])
  const [tool, setTool] = useState(null) // vi tri ngon tay trong khung ve, null khi nha ra
  const [mood, setMood] = useState('happy')
  const [shakes, setShakes] = useState(0)
  const [drops, setDrops] = useState([])
  const [busy, setBusy] = useState(false)
  const area = useRef(null)
  const drag = useRef({ last: null, sinceFoam: 0, sinceSound: 0, scrub: 0, wrong: 0, foamStart: 1 })
  const timer = useRef(null)

  useEffect(() => {
    speakChinese(parts[0].hanzi)
    return () => clearTimeout(timer.current)
  }, [parts])

  const part = parts[partIndex]

  function say(next) {
    setLine(next)
    speakChinese(next.hanzi)
  }

  function later(fn, ms = NEXT_MS) {
    setBusy(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setBusy(false)
      fn()
    }, ms)
  }

  function finishPart() {
    playCorrect(partIndex + 1)
    setProgress(1)
    setMood('love')
    say(BATH_LINES.praise)
    later(() => {
      drag.current.scrub = 0
      drag.current.wrong = 0
      setMood('happy')
      setHint(false)
      setProgress(0)
      if (partIndex + 1 < parts.length) {
        setPartIndex(partIndex + 1)
        say(parts[partIndex + 1])
      } else {
        startRinse(foam)
      }
    })
  }

  function startRinse(current) {
    drag.current.foamStart = Math.max(1, current.length)
    setStep(1)
    setProgress(0)
    say(BATH_LINES.rinse)
  }

  function startShake() {
    setFoam([])
    setTool(null)
    setProgress(0)
    setMood('love')
    setStep(2)
    playCorrect(4)
    say(BATH_LINES.shake)
  }

  function pointOf(e) {
    const box = area.current.getBoundingClientRect()
    return { x: ((e.clientX - box.left) / box.width) * 200, y: ((e.clientY - box.top) / box.height) * 232 - 8 }
  }

  function scrubTo(p, dist) {
    const d = drag.current
    const at = partAt(p.x, p.y, stage)
    if (!at) return
    if (at !== part.key) {
      d.wrong += dist
      if (d.wrong > WRONG_LIMIT) {
        d.wrong = 0
        setHint(true)
        setMood('love')
        setLine(BATH_LINES.tickle)
        speakChinese(BATH_LINES.tickle.hanzi)
        later(() => {
          setMood('happy')
          say(part)
        }, 1500)
      }
      return
    }
    d.wrong = 0
    d.scrub += dist
    d.sinceFoam += dist
    if (d.sinceFoam > FOAM_GAP) {
      d.sinceFoam = 0
      setFoam((f) => [...f.slice(-MAX_FOAM), foamAt(p.x, p.y)])
    }
    setMood('love')
    setProgress(Math.min(1, d.scrub / SCRUB_NEEDED))
    if (d.scrub >= SCRUB_NEEDED) finishPart()
  }

  function rinseAt(p) {
    const left = foam.filter((f) => Math.hypot(f.x - p.x, f.y - p.y) > RINSE_RADIUS)
    if (left.length === foam.length) return
    setFoam(left)
    const done = 1 - left.length / drag.current.foamStart
    setProgress(done)
    // Vai cham bot sot lai rat kho tim, khong bat tim cho het
    if (done >= 0.92) startShake()
  }

  function handleDown(e) {
    if (step === 2) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const p = pointOf(e)
    drag.current.last = p
    setTool(p)
    if (step === 1 && !busy) rinseAt(p)
  }

  function handleMove(e) {
    const d = drag.current
    if (!d.last || step === 2) return
    const p = pointOf(e)
    const dist = Math.hypot(p.x - d.last.x, p.y - d.last.y)
    d.last = p
    setTool(p)
    if (busy) return
    d.sinceSound += dist
    if (d.sinceSound > 45) {
      d.sinceSound = 0
      if (step === 0) playScrub()
      else playWater()
    }
    if (step === 0) scrubTo(p, dist)
    else rinseAt(p)
  }

  function handleUp() {
    drag.current.last = null
    setTool(null)
    if (!busy && step < 2) setMood('happy')
  }

  function shake() {
    if (busy) return
    const n = shakes + 1
    setShakes(n)
    setProgress(n / SHAKES)
    setDrops(spray())
    playWater()
    playPop()
    if (n >= SHAKES) {
      playCelebrate()
      say(BATH_LINES.clean)
      later(onDone, 1500)
    }
  }

  // Loi thoat cho nguoi khong keo duoc ngon tay (tay yeu, dung ban phim)
  function skip() {
    if (busy) return
    if (step === 1) startShake()
    else if (step === 2) shake()
    else {
      const [x, y] = partSpots(part.key, stage)[0]
      setFoam((f) => [...f, ...Array.from({ length: 10 }, () => foamAt(x, y))])
      finishPart()
    }
  }

  const clean = step === 2 && shakes >= SHAKES
  const showMeaning = step > 0 || hint || line !== part

  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md select-none flex-col overflow-hidden" role="dialog" aria-modal="true" aria-label="Tắm cho gấu">
      <Bathroom />

      <div className="relative flex items-center gap-2 px-4 pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]">
        <button onClick={onExit} aria-label="Thoát, không tắm nữa" className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600">
          ✕
        </button>
        <div className="flex flex-1 justify-center gap-2">
          {STEPS.map((s, i) => (
            <span
              key={s.icon}
              aria-current={i === step ? 'step' : undefined}
              className={`flex h-11 items-center gap-1 whitespace-nowrap rounded-full px-3 text-sm ${
                i === step ? 'bg-brand-700 text-white' : 'bg-white/80 text-gray-600'
              }`}
            >
              <span className={i < step ? 'opacity-40' : ''}>{s.icon}</span>
              {i === step && s.label}
            </span>
          ))}
        </div>
        <span className="w-9" />
      </div>

      <button
        onClick={() => speakChinese(line.hanzi)}
        className="relative mx-auto mt-3 min-h-[6rem] min-w-[60%] rounded-2xl bg-white px-5 py-2 text-center shadow-md"
        aria-live="polite"
      >
        <span className="block text-2xl text-gray-800">{line.hanzi}</span>
        <span className="block text-sm text-brand-600">{line.pinyin}</span>
        <span className="block text-sm text-gray-600">{showMeaning ? line.meaning : 'Kỳ chỗ nào đây ta?'}</span>
      </button>

      <div className="relative flex min-h-0 flex-1 items-end justify-center pb-14">
        <div
          ref={area}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          onClick={step === 2 ? shake : undefined}
          data-testid="bath-area"
          className="relative aspect-[200/232] h-[min(42vh,24rem)] touch-none"
        >
          <span key={`${step}-${shakes}`} className={`block h-full ${step === 2 && shakes > 0 ? (clean ? 'pet-fluff' : 'pet-shake') : ''}`}>
            <PandaPet mood={mood} stage={stage} dirty={dirty && step === 0} className="h-full w-full" />
          </span>

          <svg viewBox="0 -8 200 232" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            {step === 0 && hint && !busy &&
              partSpots(part.key, stage).map(([x, y, r]) => (
                <circle key={x} className="pet-hint" cx={x} cy={y} r={r} fill="none" stroke="#ec4899" strokeWidth="4" strokeDasharray="8 6" />
              ))}
            {foam.map((f) => (
              <g key={f.id}>
                <circle cx={f.x} cy={f.y} r={f.r} fill="#fff" stroke="#bae6fd" strokeWidth="1.5" />
                <circle cx={f.x - f.r * 0.3} cy={f.y - f.r * 0.3} r={f.r * 0.25} fill="#e0f2fe" />
              </g>
            ))}
            {step === 1 && tool &&
              [-16, -8, 0, 8, 16].map((dx, i) => (
                <path key={dx} className="bath-water" d={`M${tool.x + dx * 0.6} ${tool.y - 22} l${dx * 0.5} 46`} stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="8 9" style={{ animationDelay: `${i * -0.09}s` }} />
              ))}
            {step === 2 && !clean &&
              [[70, 60], [128, 70], [58, 104], [142, 112], [100, 150], [92, 48]].slice(shakes).map(([x, y]) => (
                <path key={x} d={`M${x} ${y} q8 11 0 15 q-8 -4 0 -15z`} fill="#38bdf8" stroke="#0284c7" strokeWidth="1" />
              ))}
          </svg>

          {tool && step < 2 && (
            <span
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-full text-5xl"
              style={{ left: `${tool.x / 2}%`, top: `${((tool.y + 8) / 232) * 100}%` }}
              aria-hidden="true"
            >
              {STEPS[step].icon}
            </span>
          )}
          {drops.map((d) => (
            <span
              key={d.id}
              className="bath-drop pointer-events-none absolute left-1/2 top-1/2 rounded-full bg-sky-400"
              style={{ width: d.size, height: d.size, '--dx': d.dx, '--dy': d.dy }}
            />
          ))}

          {/* Thanh bon tam che chan gau. Khong nhan cham de van ky duoc tay va bung. */}
          <svg viewBox="0 0 300 90" className="pointer-events-none absolute -bottom-10 left-1/2 w-[165%] max-w-[100vw] -translate-x-1/2" aria-hidden="true">
            <g fill="#fff" stroke="#bae6fd" strokeWidth="2">
              {[24, 50, 80, 112, 190, 222, 250, 278].map((x, i) => <circle key={x} cx={x} cy={19 - (i % 2) * 4} r={12 + (i % 3) * 2} />)}
            </g>
            <path d="M14 22 h272 q-4 60 -50 60 h-172 q-46 0 -50 -60z" fill="#f9a8d4" />
            <rect x="4" y="16" width="292" height="15" rx="7.5" fill="#fbcfe8" />
            <path d="M44 44 q4 22 20 26" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.6" />
          </svg>
          <button
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              playQuack()
              if (!busy) speakChinese(BATH_LINES.duck.hanzi)
            }}
            aria-label="Vịt con 小鸭子"
            className="pet-bubble absolute -bottom-3 -right-8 h-14 w-14 text-4xl"
          >
            <svg viewBox="0 0 60 56" className="h-full w-full">
              <path d="M8 34 q-6 -10 4 -12 q6 6 16 4 q-4 -20 12 -21 q16 1 13 18 q-1 6 -4 9 q3 20 -19 20 q-19 0 -22 -18z" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
              <path d="M51 18 q9 0 8 5 q-3 4 -9 2z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
              <circle cx="43" cy="15" r="3" fill="#33284a" />
              <path d="M17 35 q8 10 18 1" fill="none" stroke="#ca8a04" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative px-6 pb-[calc(16px_+_env(safe-area-inset-bottom))]">
        <p className="text-center text-base text-brand-800">
          {step === 0 && `Chà tay lên chỗ gấu nhờ (${partIndex + 1}/${parts.length})`}
          {step === 1 && 'Kéo vòi sen qua chỗ còn bọt'}
          {step === 2 && (clean ? 'Thơm tho, bông xù!' : 'Chạm vào gấu để bé lắc nước')}
        </p>
        <div role="progressbar" aria-label="Tiến độ tắm" aria-valuenow={Math.round(progress * 100)} className="mt-2 h-4 overflow-hidden rounded-full bg-white">
          <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-candy-500 transition-all" style={{ width: `${progress * 100}%` }} />
        </div>
        <button onClick={skip} className="mx-auto mt-2 block px-4 py-2 text-sm text-brand-800 underline">
          Làm giúp mình bước này
        </button>
      </div>
    </div>
  )
}
