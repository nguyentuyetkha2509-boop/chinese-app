import { useEffect, useMemo, useRef, useState } from 'react'
import { shuffle } from '../lib/quiz'
import { playCelebrate, playCorrect, playWrong } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'

const ROUNDS = 15
const LIVES = 3
const PAUSE_MS = 700

function buildRounds(words) {
  return shuffle(words)
    .slice(0, ROUNDS)
    .map((word) => {
      const others = []
      for (const w of shuffle(words)) {
        if ([word, ...others].some((x) => x.hanzi === w.hanzi || x.meaning === w.meaning)) continue
        others.push(w)
        if (others.length === 2) break
      }
      return { word, options: shuffle([word, ...others]) }
    })
}

// Hung truc: ba la bua chu Han roi xuong, cham dung chu theo nghia de gau hung duoc truc.
// words phai co it nhat ROUNDS tu (trang goi da bu tu HSK1 neu nguoi hoc moi bat dau).
export default function PandaCatchGame({ words, stage, worn, onEnd }) {
  const rounds = useMemo(() => buildRounds(words), [words])
  const [index, setIndex] = useState(0)
  const [lives, setLives] = useState(LIVES)
  const [correct, setCorrect] = useState(0)
  const [picked, setPicked] = useState(null) // { id, right } | { id: null } khi de roi mat
  const [lane, setLane] = useState(1)
  const [over, setOver] = useState(false)
  const missed = useRef([])
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const round = rounds[index]
  // Nhanh dan cho hoi hop, nhung van du doc ba chu
  const fallSeconds = Math.max(4, 7 - index * 0.2)

  function resolve(id, column) {
    if (picked || over) return
    const right = id === round.word.id
    setPicked({ id, right })
    if (column !== undefined) setLane(column)
    const nextLives = right ? lives : lives - 1
    if (right) {
      setCorrect((c) => c + 1)
      playCorrect(correct + 1)
      speakChinese(round.word.hanzi)
    } else {
      setLives(nextLives)
      missed.current.push(round.word)
      playWrong()
    }
    timer.current = setTimeout(
      () => {
        if (nextLives === 0 || index + 1 >= rounds.length) {
          setOver(true)
          playCelebrate()
          return
        }
        setPicked(null)
        setIndex(index + 1)
      },
      right ? PAUSE_MS : PAUSE_MS * 2
    )
  }

  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col bg-gradient-to-b from-sky-100 to-teal-100 pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]">
      <div className="flex items-center justify-between px-4">
        <button
          onClick={() => onEnd(correct)}
          aria-label="Thoát trò chơi"
          className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600"
        >
          ✕
        </button>
        <span className="text-base text-teal-700">🎋 {correct}</span>
        <span aria-label={`Còn ${lives} mạng`}>{'❤️'.repeat(lives)}{'🤍'.repeat(LIVES - lives)}</span>
      </div>

      {!over && (
        <>
          <div className="mx-4 mt-2 rounded-2xl bg-white p-3 text-center shadow-sm">
            <p className="text-xs text-gray-500">Hứng giúp gấu chữ có nghĩa là</p>
            <p className="text-xl text-brand-700">{round.word.meaning}</p>
          </div>
          <div className="relative flex-1 overflow-hidden">
            {round.options.map((w, i) => {
              const isRight = w.id === round.word.id
              return (
                <button
                  key={`${index}:${w.id}`}
                  onClick={() => resolve(w.id, i)}
                  onAnimationEnd={(e) => {
                    if (e.animationName === 'catch-fall' && isRight) resolve(null)
                  }}
                  style={{
                    left: `${i * 33.33 + 1.5}%`,
                    animationDuration: `${fallSeconds}s`,
                    animationPlayState: picked ? 'paused' : 'running'
                  }}
                  className={`catch-fall absolute flex h-20 w-[30%] flex-col items-center justify-center rounded-2xl border-4 shadow-md ${
                    picked && isRight
                      ? 'border-teal-500 bg-teal-100 text-teal-700'
                      : picked?.id === w.id
                        ? 'border-red-400 bg-red-50 text-red-600'
                        : 'border-emerald-500 bg-white text-gray-800'
                  }`}
                >
                  <span className="text-2xl leading-tight">{w.hanzi}</span>
                  {picked && <span className="text-xs">{w.pinyin}</span>}
                </button>
              )
            })}
            {/* Bo lo (picked.id null) thi la bua da roi khoi man hinh, phai hien lai dap an */}
            {picked && picked.id === null && (
              <div className="animate-pop-in absolute inset-x-8 top-1/3 rounded-2xl bg-white p-3 text-center shadow-md">
                <p className="text-2xl text-gray-800">{round.word.hanzi}</p>
                <p className="text-sm text-brand-600">{round.word.pinyin}</p>
              </div>
            )}
          </div>
          <div className="relative h-32 shrink-0 bg-emerald-400">
            <div
              className="absolute -top-14 w-1/3 transition-all duration-300"
              style={{ left: `${lane * 33.33}%` }}
            >
              <div key={index} className={picked?.right ? 'pet-jump' : ''}>
                <PandaPet
                  mood={!picked ? 'happy' : picked.right ? 'love' : 'sad'}
                  stage={stage}
                  worn={worn}
                  className="mx-auto h-36"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {over && (
        <div className="flex-1 overflow-y-auto px-4 pb-8 text-center">
          <div className="pet-jump">
            <PandaPet mood="love" stage={stage} worn={worn} className="mx-auto h-56" />
          </div>
          <p className="mt-2 text-2xl text-brand-800">Hứng được {correct} cây trúc!</p>
          {missed.current.length > 0 && (
            <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm">
              <p className="mb-2 text-sm text-gray-500">Mấy từ này khó, chạm để nghe lại nhé</p>
              <div className="flex flex-wrap justify-center gap-2">
                {missed.current.map((w) => (
                  <button key={w.id} onClick={() => speakChinese(w.hanzi)} className="rounded-xl bg-sun-100 px-3 py-2">
                    <span className="block text-lg text-gray-800">{w.hanzi}</span>
                    <span className="block text-xs text-gray-600">{w.meaning}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <button onClick={() => onEnd(correct)} className="mt-5 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
            Mang trúc về
          </button>
        </div>
      )}
    </div>
  )
}
