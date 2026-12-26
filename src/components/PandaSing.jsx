import { useEffect, useMemo, useRef, useState } from 'react'
import { playPop } from '../lib/sfx'
import { atSpeed, layoutSong, oneLine, parseNotes, playSong } from '../lib/songPlayer'
import { splitPinyin } from '../lib/splitPinyin'
import { speakChinese, stopSpeaking } from '../lib/tts'
import PandaPet from './PandaPet'

const IS_HAN = /\p{Script=Han}/u
const SPEEDS = [
  { value: 0.55, label: '🐢 Rất chậm' },
  { value: 0.75, label: 'Chậm' },
  { value: 1, label: 'Thật' }
]
const COUNT_IN = 3
const NO_VOICE_MS = 9000
const STEP = { read: '1. Nghe đọc chậm', tune: '2. Nghe giai điệu', sing: '3. Đến lượt bạn hát!' }

// Tap hat tung cau. May khong hat duoc nen tach ra: doc loi, roi giai dieu, roi go nhip cho nguoi hoc hat.
// Chu dat cao thap theo not nhac de nhin la biet len hay xuong giong.
export default function PandaSing({ song, stage, worn, onDone }) {
  const [index, setIndex] = useState(0)
  const [speed, setSpeed] = useState(SPEEDS[0].value)
  const [step, setStep] = useState(null) // null | read | tune | sing
  const [lit, setLit] = useState(-1) // chu dang hat
  const [count, setCount] = useState(0)
  const job = useRef(null) // { cancel }
  const line = song.lines[index]

  const chars = useMemo(() => {
    const pinyin = splitPinyin(line.pinyin)
    const groups = parseNotes(line.notes)
    const all = groups.flat().map((n) => n.semi)
    const low = Math.min(...all)
    const range = Math.max(...all) - low || 1
    return [...line.hanzi].filter((c) => IS_HAN.test(c)).map((c, i) => ({
      c,
      pinyin: pinyin[i],
      height: (groups[i][0].semi - low) / range,
      beats: groups[i].reduce((sum, n) => sum + n.beats, 0)
    }))
  }, [line])

  function cancel() {
    job.current?.cancel()
    job.current = null
    stopSpeaking()
    setStep(null)
    setLit(-1)
    setCount(0)
  }
  useEffect(() => () => { job.current?.cancel(); stopSpeaking() }, [])
  useEffect(() => {
    const hide = () => document.hidden && cancel()
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  }, [])

  // Chay lan luot cac buoc roi dung lai cho nguoi hoc tu quyet dinh
  function run(steps, at = index, pace = speed) {
    cancel()
    let alive = true
    let player = null
    let frame = 0
    let timer = null
    job.current = {
      cancel() {
        alive = false
        player?.stop()
        cancelAnimationFrame(frame)
        clearTimeout(timer)
      }
    }
    const go = (i) => {
      if (!alive) return
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      setLit(-1)
      setCount(0)
      const now = steps[i]
      setStep(now ?? null)
      if (!now) return
      let done = false
      const next = () => {
        if (done || !alive) return
        done = true
        timer = setTimeout(() => go(i + 1), 500)
      }
      if (now === 'read') {
        timer = setTimeout(next, NO_VOICE_MS)
        if (!speakChinese(song.lines[at].hanzi, { rate: 0.6, onEnd: next, onError: next })) next()
        return
      }
      const lead = now === 'sing' ? COUNT_IN : 0
      const part = atSpeed(oneLine(song, at, lead), pace * beatScale(song))
      const { syllables } = layoutSong(part)
      player = playSong(part, { instrument: 'piano', onEnd: next, onStop: () => alive && cancel() })
      const tick = () => {
        frame = requestAnimationFrame(tick)
        const pos = player.position()
        if (!pos) return
        setLit(syllables.filter((s) => s.at <= pos.beat + 0.02).length - 1)
        setCount(pos.beat < lead ? lead - Math.floor(pos.beat) : 0)
      }
      tick()
    }
    go(0)
  }

  function move(to) {
    setIndex(to)
    run(['read', 'tune', 'sing'], to)
  }

  const last = index === song.lines.length - 1
  return (
    <>
      <div className="flex shrink-0 justify-center gap-2 px-4" role="group" aria-label="Tốc độ">
        {SPEEDS.map((s) => (
          <button key={s.value} onClick={() => { playPop(); cancel(); setSpeed(s.value) }} aria-pressed={speed === s.value} className={`h-11 rounded-full px-4 text-sm ${speed === s.value ? 'bg-sun-400 text-gray-900' : 'bg-white/15 text-white'}`}>{s.label}</button>
        ))}
      </div>
      <div className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-2 py-3 text-center">
        <p className="text-sm text-white/85">Câu {index + 1}/{song.lines.length}</p>
        <p className="mt-1 flex h-8 items-center text-lg text-sun-200" role="status">{count ? `Chuẩn bị… ${count}` : step ? STEP[step] : 'Bấm "Tập câu này" để bắt đầu'}</p>
        <div className="mt-2 flex w-full flex-wrap justify-center gap-y-2">
          {chars.map((x, i) => {
            const now = i === lit
            return (
              <div key={i} className="h-[116px] w-[48px]">
                <div className="transition-transform duration-150" style={{ transform: `translateY(${(1 - x.height) * 44}px) scale(${now ? 1.15 : 1})` }}>
                  <span className={`block text-3xl leading-tight ${now ? 'text-sun-400' : i < lit ? 'text-sun-200' : 'text-white'}`} lang="zh-CN">{x.c}</span>
                  <span className="block text-sm leading-tight text-brand-200">{x.pinyin}</span>
                  {/* Vach dai la chu ngan lau */}
                  <span className={`mx-auto mt-1 block h-1.5 rounded-full ${now ? 'bg-sun-400' : 'bg-white/40'}`} style={{ width: `${Math.min(44, 12 + (x.beats / beatScale(song)) * 14)}px` }} />
                </div>
              </div>
            )
          })}
        </div>
        <p className="mt-2 text-base text-white">{line.meaning}</p>
        <p className="mt-1 text-xs text-white/75 [@media(max-height:620px)]:hidden">Chữ cao thì lên giọng, chữ thấp thì xuống giọng. Vạch dài thì ngân lâu.</p>
        <div className="mt-auto h-24 shrink-0 pt-2 [@media(max-height:620px)]:hidden"><PandaPet stage={stage} worn={{ ...worn, head: 'headphones' }} mood={step === 'sing' ? 'open' : 'happy'} className={`h-full ${step ? 'pet-sway' : ''}`} /></div>
      </div>
      <div className="shrink-0 space-y-2 bg-[#171130] px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-3">
        <div className="grid grid-cols-3 gap-2">
          <button onClick={() => run(['read'])} className="whitespace-nowrap rounded-2xl bg-white/15 px-1 py-3 text-sm text-white [@media(max-width:350px)]:text-xs">🔊 Nghe đọc</button>
          <button onClick={() => run(['tune'])} className="whitespace-nowrap rounded-2xl bg-white/15 px-1 py-3 text-sm text-white [@media(max-width:350px)]:text-xs">🎹 Giai điệu</button>
          <button onClick={() => run(['sing'])} className="whitespace-nowrap rounded-2xl bg-white/15 px-1 py-3 text-sm text-white [@media(max-width:350px)]:text-xs">🎤 Hát lại</button>
        </div>
        <div className="flex gap-2">
          <button onClick={() => move(index - 1)} disabled={index === 0} aria-label="Câu trước" className="w-14 rounded-2xl bg-white/15 text-xl text-white disabled:opacity-40">←</button>
          <button onClick={() => (step ? cancel() : run(['read', 'tune', 'sing']))} className="flex-1 rounded-2xl bg-sun-400 py-3 text-lg text-gray-900">{step ? '⏸ Dừng' : 'Tập câu này'}</button>
          <button onClick={() => { if (!last) return move(index + 1); cancel(); onDone() }} className="rounded-2xl bg-candy-600 px-4 text-base text-white">{last ? 'Hát cả bài' : 'Câu sau →'}</button>
        </div>
      </div>
    </>
  )
}

// Bai nhip nhanh dem phach rat ngan (nhip 6/8, nhip 168), quy ve cung mot nhip de "rat cham" bai nao cung cham that
function beatScale(song) {
  return song.bpm > 150 ? 110 / song.bpm : 1
}
