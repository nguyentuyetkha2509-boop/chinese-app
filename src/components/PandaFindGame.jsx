import { useEffect, useRef, useState } from 'react'
import { buildFind } from '../lib/readingGames'
import { playCelebrate, playCorrect, playWrong } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'
import ReadingGameShell from './ReadingGameShell'

const ROUNDS = 8
const FOUND_MS = 1900

// Doc loi ta de tim dung ban gau. Khong doc to len truoc khi tra loi: day la tro luyen doc, khong phai nghe.
export default function PandaFindGame({ stage, worn, best, onAgain, onEnd }) {
  const [round, setRound] = useState(0)
  const [puzzle, setPuzzle] = useState(() => buildFind(0))
  const [wrong, setWrong] = useState([])
  const [help, setHelp] = useState(false)
  const [found, setFound] = useState(false)
  const [score, setScore] = useState(0)
  const [over, setOver] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  function choose(panda) {
    if (found || wrong.includes(panda)) return
    if (panda !== puzzle.target) {
      playWrong()
      setWrong([...wrong, panda])
      setHelp(true)
      return
    }
    setFound(true)
    if (wrong.length === 0) setScore(score + 1)
    playCorrect(round + 1)
    speakChinese(puzzle.clues.map((c) => c.hanzi).join(''))
    timer.current = setTimeout(() => {
      if (round + 1 >= ROUNDS) {
        setOver(true)
        playCelebrate()
        return
      }
      setRound(round + 1)
      setPuzzle(buildFind(round + 1))
      setWrong([])
      setHelp(false)
      setFound(false)
    }, FOUND_MS)
  }

  return (
    <ReadingGameShell
      label="Tìm bạn"
      room="garden"
      status={`Bạn ${round + 1}/${ROUNDS}`}
      score={score}
      over={over}
      title={`Tìm trúng ngay ${score}/${ROUNDS} bạn!`}
      record={score > best}
      stage={stage}
      worn={worn}
      onAgain={onAgain}
      onEnd={onEnd}
    >
      <button onClick={() => setHelp(true)} className="relative mx-4 mt-2 rounded-2xl bg-white/95 px-4 py-2 text-center shadow-md" aria-live="polite">
        <span className="block text-xs text-gray-500">{help ? 'Bạn của gấu là ai nào?' : 'Tìm bạn này. Chạm để xem phiên âm'}</span>
        {puzzle.clues.map((c) => (
          <span key={c.hanzi} className="block">
            <span className="block text-xl leading-snug text-gray-800 [@media(max-height:620px)]:text-lg [@media(max-height:620px)]:leading-tight">{c.hanzi}</span>
            {help && (
              <span className="block text-xs leading-tight text-brand-600">
                {/* May thap: co nghia roi thi bo phien am, de loi ta khong day gau ra khoi man hinh */}
                <span className={wrong.length > 0 || found ? '[@media(max-height:620px)]:hidden' : ''}>{c.pinyin} </span>
                {(wrong.length > 0 || found) && <span className="text-gray-600">{c.meaning}</span>}
              </span>
            )}
          </span>
        ))}
      </button>
      <div className={`relative my-auto grid max-h-[24rem] min-h-0 flex-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-2 px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2 ${puzzle.pandas.length > 4 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {puzzle.pandas.map((panda, i) => {
          const out = wrong.includes(panda)
          const here = found && panda === puzzle.target
          return (
            <button
              key={`${round}-${i}`}
              onClick={() => choose(panda)}
              aria-label={`Bạn gấu ${i + 1}`}
              className={`min-h-0 rounded-3xl border-4 p-1 transition active:scale-95 ${here ? 'border-gold-400 bg-gold-100' : out ? 'border-transparent bg-white/40 opacity-40' : 'border-transparent bg-white/85'}`}
            >
              <span className={`block h-full ${here ? 'pet-jump' : ''}`}>
                <PandaPet mood={here ? 'love' : 'happy'} stage={3} worn={panda} className="mx-auto h-full w-full" />
              </span>
            </button>
          )
        })}
      </div>
    </ReadingGameShell>
  )
}
