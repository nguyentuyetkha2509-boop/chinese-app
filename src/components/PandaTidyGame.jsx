import { useEffect, useRef, useState } from 'react'
import { buildTidy } from '../lib/readingGames'
import { playCelebrate, playCorrect, playPop, playWrong } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'
import ReadingGameShell from './ReadingGameShell'

const ROUNDS = 8
const DONE_MS = 2100

const WOOD = { fill: '#d6a26a', stroke: '#92400e', strokeWidth: 3, strokeLinejoin: 'round' }
const FURNITURE = {
  table: <g {...WOOD}><path d="M28 60 h10 v54 h-10z M122 60 h10 v54 h-10z" /><rect x="14" y="48" width="132" height="13" rx="5" /></g>,
  chair: <g {...WOOD}><path d="M104 6 h11 v108 h-11z M34 66 h10 v48 h-10z" /><path d="M96 10 h24 v34 h-24z" fill="#fbbf24" /><rect x="28" y="56" width="92" height="13" rx="5" /></g>,
  bed: <g strokeWidth="3" strokeLinejoin="round"><path d="M8 22 h12 v92 h-12z M142 48 h10 v66 h-10z" fill="#d6a26a" stroke="#92400e" /><rect x="20" y="52" width="122" height="24" rx="6" fill="#93c5fd" stroke="#1d4ed8" /><rect x="22" y="38" width="36" height="17" rx="7" fill="#fff" stroke="#93a3b8" /></g>,
  box: <g strokeLinejoin="round" stroke="#92400e" strokeWidth="3"><path d="M12 40 h80 v24 h-80z" fill="#92400e" /><path d="M12 40 l-10 -16 h24 l8 16z M92 40 l10 -16 h-24 l-8 16z" fill="#fcd34d" /><path d="M12 62 h80 v52 h-80z" fill="#fbbf24" /><path d="M44 62 h16 v18 h-16z" fill="#fef3c7" stroke="none" /></g>
}

// Doc loi nho cua gau roi dat do vao dung cho: cham mon do, sau do cham cho dat.
export default function PandaTidyGame({ stage, worn, best, onAgain, onEnd }) {
  const [round, setRound] = useState(0)
  const [task, setTask] = useState(() => buildTidy(0))
  const [step, setStep] = useState(0)
  const [held, setHeld] = useState(null)
  const [misses, setMisses] = useState(0)
  const [help, setHelp] = useState(false)
  const [score, setScore] = useState(0)
  const [over, setOver] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const done = step >= task.steps.length
  const placed = task.steps.slice(0, step)

  function drop(spotId) {
    if (done || placed.some((s) => s.spot.id === spotId)) return
    if (!held) {
      setHelp(true)
      return
    }
    const goal = task.steps[step]
    if (held !== goal.thing || spotId !== goal.spot.id) {
      playWrong()
      setMisses(misses + 1)
      setHeld(null)
      setHelp(true)
      return
    }
    setHeld(null)
    setStep(step + 1)
    if (step + 1 < task.steps.length) {
      playPop()
      return
    }
    if (misses === 0) setScore(score + 1)
    playCorrect(round + 1)
    speakChinese(task.order.hanzi)
    timer.current = setTimeout(() => {
      if (round + 1 >= ROUNDS) {
        setOver(true)
        playCelebrate()
        return
      }
      setRound(round + 1)
      setTask(buildTidy(round + 1))
      setStep(0)
      setMisses(0)
      setHelp(false)
    }, DONE_MS)
  }

  return (
    <ReadingGameShell
      label="Dọn phòng"
      room="bedroom"
      status={`Việc ${round + 1}/${ROUNDS}`}
      score={score}
      over={over}
      title={`Làm đúng ngay ${score}/${ROUNDS} việc!`}
      record={score > best}
      stage={stage}
      worn={worn}
      onAgain={onAgain}
      onEnd={onEnd}
    >
      <div className="relative flex items-center gap-2 px-3 pt-1">
        <span key={`${round}-${misses}-${done}`} className={`block shrink-0 ${done ? 'pet-jump' : misses ? 'pet-wiggle' : ''}`}>
          <PandaPet mood={done ? 'love' : misses ? 'sad' : 'happy'} stage={stage} worn={worn} className="h-[min(7rem,15vh)]" />
        </span>
        <button onClick={() => setHelp(true)} className="min-w-0 flex-1 rounded-2xl bg-white/95 px-3 py-2 text-left shadow-md" aria-live="polite">
          <span className="block text-xl leading-snug text-gray-800 [@media(max-height:620px)]:text-lg [@media(max-height:620px)]:leading-tight">{task.order.hanzi}</span>
          {help || done ? (
            <span className={`block text-xs leading-tight text-brand-600 ${misses > 0 || done ? '[@media(max-height:620px)]:hidden' : ''}`}>{task.order.pinyin}</span>
          ) : (
            <span className="block text-xs text-gray-500">Chạm để xem phiên âm</span>
          )}
          {(misses > 0 || done) && <span className="block text-xs leading-tight text-gray-600">{task.order.meaning}</span>}
        </button>
      </div>

      <div className="relative my-auto grid max-h-[22rem] min-h-0 flex-1 grid-cols-2 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-2 px-3 py-2">
        {task.places.map((place) => (
          <div key={place.key} className="flex min-h-0 items-center justify-center rounded-2xl bg-white/80 p-1">
            <div className="relative aspect-[4/3] h-[min(8.5rem,19vh)] max-h-full">
              <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">{FURNITURE[place.key]}</svg>
              {place.spots.map((spot, i) => {
                const id = `${place.key}${i}`
                const here = placed.find((s) => s.spot.id === id)
                return (
                  <button
                    key={id}
                    onClick={() => drop(id)}
                    aria-label={`Đặt ${spot.text[2]}`}
                    className={`absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-3xl ${
                      here ? 'animate-pop-in' : held ? 'pet-hint border-2 border-dashed border-brand-500 bg-white/70' : 'border-2 border-dashed border-brand-200 bg-white/50'
                    }`}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  >
                    {here?.thing.emoji}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="relative rounded-t-3xl bg-white/95 px-3 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2">
        <p className="text-center text-xs text-gray-600">{held ? 'Giờ chạm vào chỗ muốn đặt' : 'Chạm món đồ để cầm lên'}</p>
        <div className="mt-1 grid grid-cols-5 gap-2">
          {task.things.map((thing) => {
            const used = placed.some((s) => s.thing === thing)
            return (
              <button
                key={thing.emoji}
                onClick={() => {
                  playPop()
                  setHeld(thing)
                }}
                disabled={used || done}
                aria-label={thing.name[2]}
                aria-pressed={held === thing}
                className={`h-14 rounded-2xl border-2 text-4xl transition ${held === thing ? '-translate-y-1 border-brand-500 bg-brand-50' : 'border-transparent bg-gray-50'} ${used ? 'opacity-0' : ''}`}
              >
                {thing.emoji}
              </button>
            )
          })}
        </div>
      </div>
    </ReadingGameShell>
  )
}
