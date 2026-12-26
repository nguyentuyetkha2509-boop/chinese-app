import { useEffect, useRef, useState } from 'react'
import { FILMS } from '../data/films'
import { filmVoice } from '../data/voiceCast'
import { playCelebrate, playPop, playTryAgain } from '../lib/sfx'
import { preloadVoices, unlockVoices } from '../lib/recorded'
import { stopSpeaking } from '../lib/tts'
import { speakLine } from '../lib/voiceLine'
import FilmStage from './film/FilmStage'
import PandaPet from './PandaPet'
import PetScene from './PetScene'
import ShowQuiz from './ShowQuiz'
import ShowResult from './ShowResult'

const COUNT = ['三', '二', '一']
const COUNT_MS = 800
const GAP_MS = 900
// Chi dung khi khong co ban thu
const PITCH = { panda: 1.1, bunny: 1.45, puppy: 1.25, kitten: 1.5, duckling: 1.6, penguin: 1.3, snowman: 0.8, robot: 0.6, babydragon: 0.9, hedgehog: 1.35, redpanda: 1.2, owl: 0.7 }
const SUBS = ['汉字', '+ Phiên âm', '+ Nghĩa']
const readMs = (text) => 1400 + [...text].length * 260
const STARS = (n) => '⭐'.repeat(n) || '✓'

function Player({ film, stage, worn, onFinish }) {
  const [index, setIndex] = useState(-1) // -1: dang dem nguoc
  const [count, setCount] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [subs, setSubs] = useState(0)
  const [peek, setPeek] = useState(false) // xem nghia rieng cau nay
  const [take, setTake] = useState(0) // tang len de doc lai cau hien tai
  const mute = useRef(false) // da biet may khong co giong doc thi khoi cho them moi canh
  const shot = film.shots[Math.max(index, 0)]
  const last = index === film.shots.length - 1

  useEffect(() => preloadVoices(film.shots.map((s) => [filmVoice(film, s.who), s.line[0]])), [film])

  useEffect(() => {
    if (index >= 0) return undefined
    playPop()
    const t = setTimeout(() => (count + 1 < COUNT.length ? setCount(count + 1) : setIndex(0)), COUNT_MS)
    return () => clearTimeout(t)
  }, [index, count])

  useEffect(() => {
    if (index < 0 || !playing) return undefined
    const { line, who } = film.shots[index]
    let timer = null
    let ended = false
    const advance = (wait) => {
      if (ended) return
      ended = true
      clearTimeout(timer)
      timer = setTimeout(() => (index + 1 < film.shots.length ? setIndex(index + 1) : onFinish()), wait)
    }
    // May khong doc duoc thi van chieu tiep theo toc do doc phu de, phim khong bi dung hinh
    timer = setTimeout(() => {
      const silent = () => { mute.current = true; advance(readMs(line[0])) }
      if (mute.current) return silent()
      timer = setTimeout(() => advance(0), readMs(line[0]) * 2.5)
      speakLine(filmVoice(film, who), line[0], { pitch: PITCH[film.cast[who]?.art] ?? 1, onEnd: () => advance(GAP_MS), onError: silent })
    }, 500)
    return () => {
      ended = true
      clearTimeout(timer)
      stopSpeaking()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, playing, take, film])

  useEffect(() => {
    setPeek(false)
  }, [index])

  useEffect(() => {
    const hide = () => document.hidden && setPlaying(false)
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  }, [])

  function jump(to) {
    playPop()
    mute.current = false
    setIndex(Math.min(Math.max(to, 0), film.shots.length - 1))
    setTake((t) => t + 1)
  }

  if (index < 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center bg-[#171130]" aria-live="off">
        <div key={count} className="animate-pop-in flex h-44 w-44 items-center justify-center rounded-full border-8 border-white/80 text-8xl text-white">{COUNT[count]}</div>
        <p className="mt-5 text-lg text-white">Phim sắp chiếu…</p>
      </div>
    )
  }

  const who = film.cast[shot.who]?.name
  const showPinyin = subs >= 1 || peek
  const showMeaning = subs >= 2 || peek
  return (
    <>
      <FilmStage film={film} index={index} />
      <div className="h-1.5 shrink-0 bg-white/20" role="progressbar" aria-label="Tiến độ phim" aria-valuenow={index + 1} aria-valuemax={film.shots.length}>
        <div className="h-full bg-sun-400 transition-all duration-500" style={{ width: `${((index + 1) / film.shots.length) * 100}%` }} />
      </div>
      <button onClick={() => { setPeek(true); setPlaying(false) }} aria-label="Phụ đề, chạm để dừng và xem nghĩa" className="min-h-[104px] shrink-0 px-4 pt-2 text-center">
        <span className="block text-sm text-sun-200" lang="zh-CN">{who ? who[0] : '旁白'}{showMeaning && ` · ${who ? who[2] : 'Lời dẫn'}`}</span>
        <span className="block text-2xl leading-snug text-white" lang="zh-CN">{shot.line[0]}</span>
        {showPinyin && <span className="block text-sm leading-snug text-brand-200">{shot.line[1]}</span>}
        {showMeaning && <span className="block text-sm leading-snug text-white">{shot.line[2]}</span>}
      </button>
      <div className="relative flex min-h-[56px] flex-1 items-start justify-center overflow-hidden" aria-hidden="true">
        <div className="absolute bottom-0 h-1/2 w-44 rounded-t-[40px] bg-[#8f1d3f]" />
        {/* Man hinh thap thi cat phan than, van thay ro mat gau */}
        <div className="relative h-full min-h-[104px] shrink-0"><PandaPet stage={stage} worn={worn} mood={shot.feel ?? 'happy'} className="h-full" /></div>
        <span className="absolute bottom-1 left-1/2 ml-9 text-4xl">🍿</span>
      </div>
      <div className="z-10 flex shrink-0 items-center justify-center gap-2 bg-[#171130] px-3 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-3">
        <button onClick={() => { playPop(); setSubs((subs + 1) % SUBS.length) }} aria-label={`Phụ đề: ${SUBS[subs]}`} className="h-12 w-28 rounded-full bg-white/15 text-sm text-white">{SUBS[subs]}</button>
        <button onClick={() => jump(index - 1)} disabled={index === 0} aria-label="Cảnh trước" className="h-12 w-12 rounded-full bg-white/15 text-xl text-white disabled:opacity-40">⏮</button>
        <button onClick={() => { playPop(); setPlaying(!playing) }} aria-label={playing ? 'Tạm dừng' : 'Chiếu tiếp'} className="h-14 w-14 rounded-full bg-sun-400 text-2xl text-gray-900">{playing ? '⏸' : '▶'}</button>
        <button onClick={() => (last ? onFinish() : jump(index + 1))} aria-label="Cảnh sau" className="h-12 w-12 rounded-full bg-white/15 text-xl text-white">⏭</button>
        <button onClick={() => { setPlaying(true); jump(index) }} aria-label="Nghe lại câu này" className="h-12 w-12 rounded-full bg-white/15 text-xl text-white">🔁</button>
      </div>
    </>
  )
}

// Rap phim: chon phim, gau ngoi xem cung, het phim tra loi 3 cau.
// onDone(key, correct) luu va tra ve { first, leaves, xp }.
export default function PandaCinema({ pet, stage, worn, onDone, onExit }) {
  const [film, setFilm] = useState(null)
  const [view, setView] = useState('list') // list | play | quiz | result
  const [result, setResult] = useState(null)

  function back() {
    stopSpeaking()
    if (view === 'list') return onExit()
    setView('list')
  }

  function finish(correct) {
    setResult({ ...onDone(film.key, correct), correct, total: film.quiz.length })
    setView('result')
    if (correct >= 2) playCelebrate()
    else playTryAgain()
  }

  const seen = pet.films ?? {}
  return (
    <div className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col overflow-hidden bg-[#171130] pt-[calc(max(env(safe-area-inset-top),20px)_+_4px)]" role="dialog" aria-modal="true" aria-label="Rạp phim gấu trúc">
      <div className="flex shrink-0 items-center gap-2 px-4 pb-2 text-white">
        <button onClick={back} aria-label="Quay lại" className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl">←</button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg leading-tight" lang="zh-CN">{view === 'list' ? '熊猫电影院' : film.title[0]}</h2>
          <p className="truncate text-sm text-white/85">{view === 'list' ? `Rạp phim · đã xem ${Object.keys(seen).length}/${FILMS.length}` : film.title[2]}</p>
        </div>
      </div>

      {view === 'list' && (
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-[calc(24px_+_env(safe-area-inset-bottom))]">
          <div className="relative mb-3 h-28 overflow-hidden rounded-3xl bg-[#8f1d3f]">
            <PandaPet stage={stage} worn={worn} mood="love" className="absolute bottom-0 left-3 h-28" />
            <span className="absolute bottom-1 left-20 text-3xl" aria-hidden="true">🍿</span>
            <p className="absolute right-4 top-1/2 w-[46%] -translate-y-1/2 text-base text-white"><span className="block text-xl" lang="zh-CN">看什么电影？</span>Hôm nay xem phim gì?</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {FILMS.map((f) => (
              <button key={f.key} onClick={() => { playPop(); unlockVoices(); setFilm(f); setView('play') }} className="overflow-hidden rounded-2xl bg-white text-center shadow-md transition active:scale-95">
                <span className="relative block h-28 overflow-hidden">
                  <PetScene room={f.shots[0].room} />
                  <span className="absolute inset-0 flex items-center justify-center text-6xl">{f.cover}</span>
                  <span className="absolute left-2 top-2 rounded-full bg-brand-700 px-2 py-0.5 text-xs text-white">HSK{f.level}</span>
                  {seen[f.key] !== undefined && <span className="absolute right-2 top-2 rounded-full bg-white px-2 py-0.5 text-xs text-gray-800">{STARS(seen[f.key])}</span>}
                </span>
                <span className="block px-1 pt-2 text-lg leading-tight text-gray-900" lang="zh-CN">{f.title[0]}</span>
                <span className="block px-1 text-xs text-brand-700">{f.title[1]}</span>
                <span className="block px-1 pb-2 text-xs text-gray-600">{f.title[2]}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {view === 'play' && <Player film={film} stage={stage} worn={worn} onFinish={() => { stopSpeaking(); setView('quiz') }} />}
      {view === 'quiz' && <ShowQuiz questions={film.quiz} onDone={finish} />}
      {view === 'result' && <ShowResult result={result} stage={stage} worn={worn} again="Xem lại phim" onAgain={() => setView('play')} onExit={() => setView('list')} />}
    </div>
  )
}
