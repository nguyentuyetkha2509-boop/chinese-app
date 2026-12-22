import { useEffect, useRef, useState } from 'react'
import { DANCE_PADS } from '../data/pet'
import { playCelebrate, playNote, playWrong } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import PandaPet from './PandaPet'
import PetGameOver from './PetGameOver'

const LIVES = 3
// Tu nhip nay tro di nut khong sang nua, phai doc chu mau tren bong noi cua gau
const READ_ONLY_FROM = 5
const randomPad = () => Math.floor(Math.random() * DANCE_PADS.length)
const beatMs = (length) => Math.max(420, 760 - length * 30)

// Gau nhay mot chuoi dong tac, moi dong tac mot mau. Nguoi choi cham lai dung thu tu, dung het thi
// chuoi dai them mot nhip. Khong co diem dung nen choi lau tuy thich.
export default function PandaDanceGame({ stage, worn, best, onAgain, onEnd }) {
  const [sequence, setSequence] = useState(() => [randomPad(), randomPad()])
  const [turn, setTurn] = useState(0) // tang len de gau nhay lai chuoi hien tai
  const [phase, setPhase] = useState('show') // show | input | good | bad | over
  const [beat, setBeat] = useState(null) // { pad, id }
  const [position, setPosition] = useState(0)
  const [lives, setLives] = useState(LIVES)
  const [score, setScore] = useState(0)
  const timer = useRef(null)
  const beatId = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const readOnly = sequence.length >= READ_ONLY_FROM

  function hit(pad) {
    beatId.current += 1
    setBeat({ pad, id: beatId.current })
    playNote(DANCE_PADS[pad].note)
  }

  useEffect(() => {
    if (phase !== 'show') return undefined
    const ms = beatMs(sequence.length)
    const ids = sequence.map((pad, i) => setTimeout(() => hit(pad), 700 + i * ms))
    ids.push(
      setTimeout(() => {
        setBeat(null)
        setPosition(0)
        setPhase('input')
      }, 700 + sequence.length * ms)
    )
    return () => ids.forEach(clearTimeout)
  }, [phase, sequence, turn])

  function press(pad) {
    if (phase !== 'input') return
    if (pad !== sequence[position]) {
      const left = lives - 1
      playWrong()
      setLives(left)
      setPhase('bad')
      speakChinese(DANCE_PADS[sequence[position]].hanzi + '色')
      timer.current = setTimeout(() => {
        if (left === 0) {
          setPhase('over')
          playCelebrate()
        } else {
          setTurn((t) => t + 1)
          setPhase('show')
        }
      }, 1500)
      return
    }
    hit(pad)
    if (position + 1 < sequence.length) {
      setPosition(position + 1)
      return
    }
    setScore(sequence.length)
    setPhase('good')
    timer.current = setTimeout(() => {
      setBeat(null)
      setSequence([...sequence, randomPad()])
      setPhase('show')
    }, 1000)
  }

  const showing = phase === 'show' && beat ? DANCE_PADS[beat.pad] : null
  const wanted = phase === 'bad' ? DANCE_PADS[sequence[position]] : null
  const bubble = wanted || showing

  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-hidden bg-gradient-to-b from-brand-800 via-brand-600 to-candy-600" role="dialog" aria-modal="true" aria-label="Nhảy theo gấu">
      <div className="flex items-center justify-between px-4 pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)] text-white">
        <button onClick={() => onEnd(score)} aria-label="Thoát trò chơi" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl">
          ✕
        </button>
        <span className="text-base">🎵 {score} nhịp</span>
        <span aria-label={`Còn ${lives} mạng`}>{'❤️'.repeat(lives)}{'🤍'.repeat(LIVES - lives)}</span>
      </div>

      {phase === 'over' ? (
        <div className="mt-3 flex flex-1 flex-col overflow-hidden rounded-t-3xl bg-canvas pt-4">
          <PetGameOver
            title={score > 0 ? `Nhớ được ${score} nhịp liền!` : 'Thử lại lần nữa nhé!'}
            record={score > best}
            stage={stage}
            worn={worn}
            onAgain={() => onAgain(score)}
            onEnd={() => onEnd(score)}
          />
        </div>
      ) : (
        <>
          <div className="mx-auto mt-2 flex h-20 min-w-[60%] flex-col items-center justify-center rounded-2xl bg-white px-5 text-center shadow-md" aria-live="polite">
            {bubble ? (
              <>
                <span className="text-3xl leading-tight text-gray-800">{bubble.hanzi}色</span>
                <span className="text-sm text-brand-600">
                  {bubble.pinyin}sè{(wanted || !readOnly) && ` · ${bubble.meaning}`}
                </span>
              </>
            ) : (
              <span className="text-lg text-gray-800">
                {phase === 'input' ? 'Tới lượt bạn!' : phase === 'good' ? '跳得真好！' : readOnly ? 'Đọc chữ màu nhé!' : 'Nhìn mình nhảy nè!'}
              </span>
            )}
          </div>

          <div className="relative flex min-h-0 flex-1 items-end justify-center pb-3">
            <div className="absolute bottom-0 h-16 w-72 rounded-[50%] bg-white/20" />
            {/* key doi moi nhip de dong tac chay lai tu dau, ke ca hai nhip giong nhau */}
            <div key={beat?.id ?? 'idle'} className={`relative h-full max-h-64 ${beat ? DANCE_PADS[beat.pad].trick : ''}`}>
              <PandaPet mood={phase === 'bad' ? 'sad' : beat ? 'love' : 'happy'} stage={stage} worn={worn} className="h-full" />
            </div>
          </div>

          <div className="mb-2 flex h-4 justify-center gap-1.5" aria-label={`Nhịp ${position}/${sequence.length}`}>
            {sequence.slice(0, 18).map((_, i) => (
              <span
                key={i}
                className={`h-3 w-3 rounded-full ${phase === 'good' || (phase === 'input' && i < position) ? 'bg-gold-400' : 'bg-white/35'}`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 px-5 pb-[calc(20px_+_env(safe-area-inset-bottom))]">
            {DANCE_PADS.map((pad, i) => {
              const lit = (beat?.pad === i && !(phase === 'show' && readOnly)) || wanted === pad
              return (
                <button
                  key={pad.key}
                  onClick={() => press(i)}
                  aria-disabled={phase !== 'input'}
                  aria-label={`Màu ${pad.meaning}`}
                  className={`h-24 rounded-3xl border-4 text-3xl text-white shadow-lg transition active:scale-95 ${pad.color} ${
                    lit ? 'scale-105 border-white brightness-125' : `border-transparent ${phase === 'input' ? '' : 'opacity-60'}`
                  }`}
                >
                  {pad.hanzi}
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
