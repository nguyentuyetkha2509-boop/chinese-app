import { useEffect, useMemo, useRef, useState } from 'react'
import { shuffle } from '../lib/quiz'
import { playCorrect, playWrong } from '../lib/sfx'
import { speakChinese } from '../lib/tts'

const WRONG_FLASH_MS = 500

// Noi chu Han voi nghia. Khac trang Ghep cap (lat the, do tri nho vi tri): o day moi
// the deu ngua san, vi muc dich la nho nghia cua tu vua hoc.
export default function PairMatch({ words, onDone }) {
  const left = useMemo(() => shuffle(words), [words])
  const right = useMemo(() => shuffle(words), [words])
  const [picked, setPicked] = useState({ hanzi: null, meaning: null })
  const [matched, setMatched] = useState([])
  const [wrong, setWrong] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function pick(side, id) {
    if (wrong || matched.includes(id)) return
    if (side === 'hanzi') speakChinese(words.find((w) => w.id === id).hanzi)
    const next = { ...picked, [side]: id }
    setPicked(next)
    if (next.hanzi === null || next.meaning === null) return

    if (next.hanzi === next.meaning) {
      const nextMatched = [...matched, id]
      setMatched(nextMatched)
      setPicked({ hanzi: null, meaning: null })
      playCorrect(nextMatched.length)
      if (nextMatched.length === words.length) timer.current = setTimeout(onDone, 600)
      return
    }
    setWrong(true)
    playWrong()
    timer.current = setTimeout(() => {
      setPicked({ hanzi: null, meaning: null })
      setWrong(false)
    }, WRONG_FLASH_MS)
  }

  function cardClass(side, id) {
    if (matched.includes(id)) return 'border-teal-200 bg-teal-100 text-teal-700 opacity-60'
    if (picked[side] === id) {
      return wrong ? 'animate-shake border-red-400 bg-red-50 text-red-600' : 'border-brand-500 bg-brand-50 text-brand-700'
    }
    return 'border-gray-200 bg-white text-gray-800'
  }

  const column = (side, list) => (
    <div className="space-y-2">
      {list.map((w) => (
        <button
          key={w.id}
          onClick={() => pick(side, w.id)}
          disabled={matched.includes(w.id)}
          aria-pressed={picked[side] === w.id}
          className={`flex h-20 w-full items-center justify-center overflow-hidden rounded-2xl border-2 p-2 text-center transition ${cardClass(side, w.id)}`}
        >
          {side === 'hanzi' ? (
            <span className="text-2xl">{w.hanzi}</span>
          ) : (
            <span className="line-clamp-3 text-sm leading-tight">{w.meaning}</span>
          )}
        </button>
      ))}
    </div>
  )

  return (
    <div className="animate-quiz-in">
      <p className="mb-3 text-center text-base text-gray-700">Nối chữ Hán với nghĩa</p>
      <div className="grid grid-cols-2 gap-3">
        {column('hanzi', left)}
        {column('meaning', right)}
      </div>
    </div>
  )
}
