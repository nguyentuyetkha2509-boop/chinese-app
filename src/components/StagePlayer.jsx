import { useEffect, useRef, useState } from 'react'
import { speakChinese } from '../lib/tts'
import { playCorrect, playWrong } from '../lib/sfx'
import { XP_REWARDS } from '../lib/gamification'
import { buildStageSteps, insertRetry } from '../lib/lessonGame'
import { VolumeIcon } from './Icons'
import PictographIcon, { PICTOGRAPH_HINTS, hasPictograph } from './PictographIcon'
import { getRadicalHint, getRadicalSymbol, hasRadicalHint } from '../lib/radicals'
import QuizQuestion from './QuizQuestion'
import PairMatch from './PairMatch'

const CORRECT_DELAY_MS = 750

// Loi khen bang tieng Trung de nguoi hoc quen luon cach khen that
function praiseFor(combo) {
  if (combo >= 8) return { hanzi: '你真厉害！', pinyin: 'Nǐ zhēn lìhai!' }
  if (combo >= 5) return { hanzi: '太棒了！', pinyin: 'Tài bàng le!' }
  if (combo >= 3) return { hanzi: '很好！', pinyin: 'Hěn hǎo!' }
  return null
}

function IntroCard({ word, onNext }) {
  // Tu doc khi the hien ra: nghe am cung luc voi nhin chu
  useEffect(() => {
    speakChinese(word.hanzi)
  }, [word.hanzi])

  return (
    <div className="animate-quiz-in">
      <p className="mb-2 text-sm font-semibold text-brand-600">Từ mới</p>
      <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
        <button onClick={() => speakChinese(word.hanzi)} className="w-full">
          <span className="block text-5xl leading-tight text-gray-800">{word.hanzi}</span>
          <span className="mt-2 flex items-center justify-center gap-2 text-lg text-brand-600">
            {word.pinyin}
            <VolumeIcon width={22} height={22} />
          </span>
          <span className="mt-1 block text-lg text-gray-700">{word.meaning}</span>
        </button>

        {hasPictograph(word.hanzi) ? (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-sun-100 p-2.5 text-left">
            <PictographIcon char={word.hanzi} className="h-9 w-9 shrink-0 text-sun-700" />
            <p className="text-xs text-gray-700">💡 {PICTOGRAPH_HINTS[word.hanzi]}</p>
          </div>
        ) : (
          hasRadicalHint(word.hanzi) && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-teal-100 p-2.5 text-left">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg text-teal-700">
                {getRadicalSymbol(word.hanzi)}
              </span>
              <p className="text-xs text-gray-700">🧩 {getRadicalHint(word.hanzi)}</p>
            </div>
          )
        )}

        {word.example && (
          <button
            onClick={() => speakChinese(word.example.hanzi)}
            className="mt-4 w-full rounded-xl bg-brand-50 p-3 text-left"
          >
            <span className="block text-base text-gray-800">{word.example.hanzi}</span>
            <span className="block text-xs text-brand-600">{word.example.pinyin}</span>
            <span className="block text-xs text-gray-600">{word.example.meaning}</span>
          </button>
        )}
      </div>
      <button onClick={onNext} className="mt-5 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
        Nhớ rồi, tiếp →
      </button>
    </div>
  )
}

// Choi het mot chang. onFinish nhan { correct, total, bestCombo, xp, missed }, trong do
// correct/total chi tinh LAN TRA LOI DAU cua moi cau, cau hoi lai khong duoc tinh.
//
// Chiem toan man hinh, de len thanh dieu huong: cau hoi 4 dap an cao hon phan con lai
// cua dien thoai nho, de thanh dieu huong thi dap an cuoi bi che va cham nham sang trang khac.
export default function StagePlayer({ words, pool, addXp, onFinish, onExit }) {
  const [steps, setSteps] = useState(() => buildStageSteps(words, pool))
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [isWrong, setIsWrong] = useState(false)
  const [combo, setCombo] = useState(0)
  const stats = useRef({ correct: 0, total: 0, bestCombo: 0, xp: 0, missed: [] })
  const timer = useRef(null)
  const screen = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const step = steps[index]

  function next() {
    setSelected(null)
    setIsWrong(false)
    if (index + 1 < steps.length) {
      setIndex(index + 1)
      screen.current?.scrollTo(0, 0)
    } else {
      onFinish(stats.current)
    }
  }

  function gainXp(amount) {
    addXp(amount)
    stats.current.xp += amount
  }

  function answer(value) {
    if (selected !== null) return
    const { question, first } = step
    const right = question.type === 'truefalse' ? value === question.isTrue : value.id === question.word.id
    setSelected(value)
    const s = stats.current
    if (first) s.total += 1

    if (right) {
      const nextCombo = combo + 1
      setCombo(nextCombo)
      s.bestCombo = Math.max(s.bestCombo, nextCombo)
      if (first) {
        s.correct += 1
        gainXp(XP_REWARDS.quizCorrect)
      }
      playCorrect(nextCombo)
      timer.current = setTimeout(next, CORRECT_DELAY_MS)
      return
    }
    setCombo(0)
    setIsWrong(true)
    playWrong()
    if (!s.missed.some((w) => w.id === question.word.id)) s.missed.push(question.word)
    setSteps(insertRetry(steps, index, pool))
  }

  function finishMatch() {
    gainXp(XP_REWARDS.memoryMatchDone)
    next()
  }

  const praise = selected !== null && !isWrong ? praiseFor(combo) : null

  return (
    <div
      ref={screen}
      className={`fixed inset-0 z-40 mx-auto max-w-md overflow-y-auto bg-canvas px-4 pt-[calc(max(env(safe-area-inset-top),20px)_+_12px)] ${
        isWrong ? 'pb-56' : 'pb-[calc(24px_+_env(safe-area-inset-bottom))]'
      }`}
    >
      <div className="mb-4 flex items-center gap-3">
        <button
          onClick={onExit}
          aria-label="Thoát lượt chơi"
          className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-500"
        >
          ✕
        </button>
        <div
          role="progressbar"
          aria-label="Tiến độ chặng"
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={index}
          className="h-3 flex-1 overflow-hidden rounded-full bg-gray-200"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-candy-500 transition-all duration-300"
            style={{ width: `${Math.round((index / steps.length) * 100)}%` }}
          />
        </div>
        <span
          key={combo}
          className={`w-14 text-right text-sm ${combo >= 3 ? 'animate-pop-in text-sun-600' : 'text-gray-400'}`}
          aria-label={`${combo} câu đúng liên tiếp`}
        >
          🔥 {combo}
        </span>
      </div>

      {step.kind === 'intro' && <IntroCard key={step.id} word={step.word} onNext={next} />}
      {step.kind === 'match' && <PairMatch key={step.id} words={step.words} onDone={finishMatch} />}
      {step.kind === 'quiz' && (
        <QuizQuestion key={step.id} question={step.question} selected={selected} onAnswer={answer} />
      )}

      {/* Phan hoi dat co dinh o day man hinh: neu nam cuoi trang thi voi cau hoi 4 dap an,
          nut Tiep tuc bi khuat va nguoi hoc tuong app bi dung. */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md">
        {praise && (
          <p className="animate-pop-in mx-4 mb-[calc(16px_+_env(safe-area-inset-bottom))] rounded-2xl bg-teal-100 py-2 text-center text-lg text-teal-700 shadow-md">
            {praise.hanzi} <span className="text-sm">{praise.pinyin}</span>
          </p>
        )}
        {isWrong && (
          <div className="animate-quiz-in pointer-events-auto rounded-t-3xl bg-sun-100 p-4 pb-[calc(16px_+_env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.15)]">
            <p className="text-xl text-gray-800">
              {step.question.word.hanzi}{' '}
              <span className="text-sm text-sun-700">{step.question.word.pinyin}</span>
            </p>
            <p className="text-sm text-gray-700">{step.question.word.meaning}</p>
            <p className="mt-1 text-xs text-gray-600">Lát nữa mình gặp lại từ này nhé.</p>
            <button onClick={next} className="mt-3 w-full rounded-xl bg-brand-700 py-3 text-base text-white">
              Tiếp tục
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
