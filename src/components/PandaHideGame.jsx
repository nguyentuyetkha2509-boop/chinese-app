import { useEffect, useRef, useState } from 'react'
import { HIDE_SPOTS, SURPRISES } from '../data/pet'
import { shuffle } from '../lib/quiz'
import { playCelebrate, playCorrect, playPop, playWrong } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'
import PetGameOver from './PetGameOver'
import PetScene from './PetScene'

const ROUNDS = 8
const COUNT_MS = 550
const FOUND_MS = 1700
const COUNTS = ['一', '二', '三']
// Them cho tron dan de van sau kho hon van truoc
const spotCount = (round) => (round < 2 ? 4 : 6)

function buildRound(round, lastHanzi) {
  const spots = shuffle(HIDE_SPOTS).slice(0, spotCount(round))
  const candidates = spots.filter((s) => s.hanzi !== lastHanzi)
  return {
    spots,
    answer: candidates[Math.floor(Math.random() * candidates.length)],
    guests: shuffle(SURPRISES)
  }
}

export default function PandaHideGame({ stage, worn, best, onAgain, onEnd }) {
  const [round, setRound] = useState(0)
  const [setup, setSetup] = useState(() => buildRound(0))
  const [count, setCount] = useState(0) // 0-2 dang dem, 3 la bat dau tim
  const [opened, setOpened] = useState([]) // chu Han cac cho da mo nham
  const [found, setFound] = useState(false)
  const [score, setScore] = useState(0)
  const [over, setOver] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const { spots, answer, guests } = setup
  const clue = `我在${answer.hanzi}${answer.at.hanzi}！`
  const cluePinyin = `Wǒ zài ${answer.pinyin} ${answer.at.pinyin}!`

  // Gau dem mot hai ba roi moi mach
  useEffect(() => {
    if (over || count >= COUNTS.length) return undefined
    playPop()
    const id = setTimeout(() => {
      if (count + 1 === COUNTS.length) speakChinese(clue)
      setCount(count + 1)
    }, COUNT_MS)
    return () => clearTimeout(id)
  }, [count, over, clue])

  function open(spot) {
    if (found || count < COUNTS.length || opened.includes(spot.hanzi)) return
    if (spot !== answer) {
      const guest = guests[opened.length]
      setOpened([...opened, spot.hanzi])
      playWrong()
      speakChinese(guest.hanzi)
      return
    }
    setFound(true)
    const firstTry = opened.length === 0
    if (firstTry) setScore(score + 1)
    playCorrect(score + 1)
    speakChinese('找到了！')
    timer.current = setTimeout(() => {
      if (round + 1 >= ROUNDS) {
        setOver(true)
        playCelebrate()
        return
      }
      setRound(round + 1)
      setSetup(buildRound(round + 1, answer.hanzi))
      setOpened([])
      setFound(false)
      setCount(0)
    }, FOUND_MS)
  }

  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-hidden" role="dialog" aria-modal="true" aria-label="Trốn tìm">
      <PetScene room="forest" />
      <div className="relative flex items-center justify-between px-4 pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]">
        <button onClick={() => onEnd(score)} aria-label="Thoát trò chơi" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-2xl text-gray-600">
          ✕
        </button>
        <span className="rounded-full bg-white/90 px-4 py-1.5 text-base text-teal-700">
          {over ? '' : `Lần ${round + 1}/${ROUNDS} · `}⭐ {score}
        </span>
      </div>

      {over ? (
        <div className="relative flex flex-1 flex-col overflow-hidden bg-white/70">
          <PetGameOver
            title={`Tìm trúng ngay ${score}/${ROUNDS} lần!`}
            record={score > best}
            stage={stage}
            worn={worn}
            onAgain={() => onAgain(score)}
            onEnd={() => onEnd(score)}
          />
        </div>
      ) : count < COUNTS.length ? (
        <div className="relative flex flex-1 flex-col items-center justify-center pb-10">
          <p className="rounded-2xl bg-white/95 px-5 py-2 text-lg text-gray-800">Nhắm mắt lại, mình trốn đây!</p>
          <PandaPet mood="sleep" stage={stage} worn={worn} className="mt-4 h-52" />
          <p key={count} className="animate-pop-in mt-2 text-5xl text-brand-800">{COUNTS[count]}</p>
        </div>
      ) : (
        <>
          <button onClick={() => speakChinese(clue)} className="relative mx-auto mt-3 rounded-2xl bg-white/95 px-5 py-2 text-center shadow-md" aria-live="polite">
            <span className="block text-2xl text-gray-800">{found ? '找到了！' : clue}</span>
            <span className="block text-sm text-brand-600">{found ? 'Zhǎodào le!' : cluePinyin}</span>
            {/* Mo nham mot lan moi hien nghia: thu doan truoc thi nho lau hon */}
            <span className="block text-sm text-gray-600">
              {found
                ? 'Tìm thấy rồi!'
                : opened.length > 0
                  ? `Mình ở ${answer.at.meaning} ${answer.meaning}!`
                  : 'Mình trốn ở đâu nào? 🔊'}
            </span>
          </button>

          <div className="relative grid min-h-0 flex-1 grid-cols-2 content-center gap-[min(0.75rem,1.6vh)] px-5 pb-[calc(16px_+_env(safe-area-inset-bottom))]">
            {spots.map((spot) => {
              const guest = opened.includes(spot.hanzi) ? guests[opened.indexOf(spot.hanzi)] : null
              const here = found && spot === answer
              return (
                <button
                  key={spot.hanzi}
                  onClick={() => open(spot)}
                  aria-label={here ? 'Gấu đây rồi' : spot.meaning}
                  className={`relative flex h-[min(8rem,18vh)] flex-col items-center justify-end overflow-hidden rounded-3xl pb-1 transition active:scale-95 ${
                    here ? 'bg-gold-200' : 'bg-white/75'
                  } ${opened.length >= 2 && spot === answer && !found ? 'pet-wiggle-loop' : ''}`}
                >
                  {here && (
                    <span className="pet-peek absolute inset-x-0 top-0">
                      <PandaPet mood="love" stage={stage} worn={worn} className="mx-auto h-[min(7rem,15vh)]" />
                    </span>
                  )}
                  {guest && <span className="pet-peek absolute inset-x-0 top-1 text-4xl">{guest.emoji}</span>}
                  <span className={`relative leading-none transition-all ${here || guest ? 'text-4xl' : 'text-6xl'}`}>{spot.emoji}</span>
                  <span className="relative mt-1 min-h-[1.25rem] whitespace-nowrap text-xs text-gray-700">
                    {here ? `${spot.hanzi} ${spot.pinyin}` : guest ? `${guest.hanzi} ${guest.pinyin}` : ''}
                  </span>
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
