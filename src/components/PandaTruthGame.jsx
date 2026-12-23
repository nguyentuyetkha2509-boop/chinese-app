import { useEffect, useMemo, useState } from 'react'
import { TRUTHS } from '../data/school'
import { shuffle } from '../lib/quiz'
import { playCelebrate, playCorrect, playWrong } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'
import ReadingGameShell from './ReadingGameShell'

const SECONDS = 60
const TICK_MS = 100
const PER_LEVEL = 6

// Moi cap lay vai cau roi len cap kho hon; het bon cap thi dung tiep phan con lai.
function buildDeck() {
  const levels = TRUTHS.map((list) => shuffle(list))
  return [...levels.flatMap((list) => list.slice(0, PER_LEVEL)), ...shuffle(levels.flatMap((list) => list.slice(PER_LEVEL)))]
}

// Doc nhanh roi phan xu dung hay vo ly. Dong ho dung lai khi xem giai thich de khong bi thuc ep luc dang hoc.
export default function PandaTruthGame({ stage, worn, best, onAgain, onEnd }) {
  const deck = useMemo(buildDeck, [])
  const [index, setIndex] = useState(0)
  const [left, setLeft] = useState(SECONDS * 1000)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [missed, setMissed] = useState(false)
  const over = left <= 0 || index >= deck.length

  useEffect(() => {
    if (over || missed) return undefined
    const id = setInterval(() => setLeft((ms) => ms - TICK_MS), TICK_MS)
    return () => clearInterval(id)
  }, [over, missed])

  useEffect(() => {
    if (over) playCelebrate()
  }, [over])

  const [hanzi, pinyin, meaning, isTrue] = deck[Math.min(index, deck.length - 1)]

  function answer(value) {
    if (missed || over) return
    if (value === isTrue) {
      setScore(score + 1)
      setStreak(streak + 1)
      playCorrect(streak + 1)
      setIndex(index + 1)
      return
    }
    playWrong()
    setStreak(0)
    setMissed(true)
    speakChinese(hanzi)
  }

  return (
    <ReadingGameShell
      label="Đúng hay sai"
      room="classroom"
      status={`⏱ ${Math.max(0, Math.ceil(left / 1000))}`}
      score={score}
      over={over}
      title={`Đọc đúng ${score} câu trong ${SECONDS} giây!`}
      record={score > best}
      stage={stage}
      worn={worn}
      onAgain={onAgain}
      onEnd={onEnd}
    >
      <div className="relative mx-4 mt-3 h-3 overflow-hidden rounded-full bg-white/80">
        <div className="h-full rounded-full bg-sun-500" style={{ width: `${(left / SECONDS / 1000) * 100}%` }} />
      </div>
      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-evenly px-4">
        <div key={index} className="animate-pop-in w-full rounded-3xl bg-white/95 px-4 py-5 text-center shadow-md" aria-live="polite">
          <p className="text-3xl leading-snug text-gray-800 [@media(max-height:620px)]:text-2xl">{hanzi}</p>
          {missed && (
            <>
              <p className="mt-1 text-base text-brand-600">{pinyin}</p>
              <p className="text-base text-gray-600">{meaning}</p>
              <p className="mt-1 text-base text-teal-700">Câu này {isTrue ? 'đúng ✅' : 'sai ❌'}</p>
            </>
          )}
        </div>
        <div className="flex items-end">
          <span key={`${score}-${missed}`} className={`block ${missed ? 'pet-shake' : score ? 'pet-jump' : ''}`}>
            <PandaPet mood={missed ? 'sad' : streak >= 3 ? 'love' : 'happy'} stage={stage} worn={worn} className={missed ? 'h-[min(10rem,17vh)]' : 'h-[min(12rem,24vh)]'} />
          </span>
          {streak >= 3 && <span className="animate-pop-in mb-4 text-xl text-sun-700">🔥 {streak}</span>}
        </div>
      </div>
      <div className="relative px-4 pb-[calc(16px_+_env(safe-area-inset-bottom))]">
        {missed ? (
          <button
            onClick={() => {
              setMissed(false)
              setIndex(index + 1)
            }}
            className="h-20 w-full rounded-3xl bg-brand-700 text-xl text-white"
          >
            Hiểu rồi, tiếp nào
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => answer(true)} className="h-20 rounded-3xl bg-emerald-600 text-white transition active:scale-95">
              <span className="block text-3xl leading-tight">对</span>
              <span className="block text-sm">Đúng</span>
            </button>
            <button onClick={() => answer(false)} className="h-20 rounded-3xl bg-red-500 text-white transition active:scale-95">
              <span className="block text-3xl leading-tight">错</span>
              <span className="block text-sm">Sai</span>
            </button>
          </div>
        )}
      </div>
    </ReadingGameShell>
  )
}
