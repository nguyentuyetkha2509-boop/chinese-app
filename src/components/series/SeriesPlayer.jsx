import { useEffect, useMemo, useRef, useState } from 'react'
import { seriesVoice } from '../../data/voiceCast'
import { playFilmSound, playPop } from '../../lib/sfx'
import { DRAFT_KEY, setting, unroll } from '../../lib/series'
import { loadJSON, saveJSON } from '../../lib/storage'
import { preloadVoices } from '../../lib/recorded'
import { stopSpeaking } from '../../lib/tts'
import { speakLine } from '../../lib/voiceLine'
import SeriesPerson from './people'
import SeriesProp from './props'
import { CodeLock, FindSpot, OrderWords } from './puzzles'
import SeriesScene, { SeriesFront } from './scenes'

// Chi dung khi khong co ban thu
const PITCH = { granny: 1.25, man: 0.55, yu: 1.4, chen: 0.75, bro: 0.65, dad: 0.6, aunt: 1.15 }
// Tieng dong vang truoc, loi noi vao sau mot nhip
const SFX_LEAD_MS = 650

export default function SeriesPlayer({ series, episode, index, me, onExit, onFinish }) {
  const saved = useRef(loadJSON(DRAFT_KEY, null))
  const start = saved.current?.series === series.key && saved.current.episode === index ? saved.current : { picks: {}, at: 0, misses: 0 }
  const [picks, setPicks] = useState(start.picks)
  const [at, setAt] = useState(start.at)
  const [misses, setMisses] = useState(start.misses)
  const [help, setHelp] = useState(false)
  const [talking, setTalking] = useState(false)
  const list = useMemo(() => unroll(episode.beats, picks), [episode, picks])
  const i = Math.min(at, list.length - 1)
  const beat = list[i]
  const { scene, on, prop, dark } = setting(list, i)
  const puzzle = beat.code || beat.find || beat.order
  const waiting = beat.choice || puzzle

  useEffect(() => {
    saveJSON(DRAFT_KEY, { series: series.key, episode: index, picks, at, misses })
  }, [series, index, picks, at, misses])

  function speak(b) {
    setTalking(true)
    const quiet = () => setTalking(false)
    speakLine(seriesVoice(b.who, me), b.line[0], { pitch: PITCH[b.who] ?? 1, onEnd: quiet, onError: quiet })
  }

  useEffect(() => {
    const voices = (b) => [
      ...(b.line ? [[seriesVoice(b.who, me), b.line[0]]] : []),
      ...(b.choice ?? []).flatMap((c) => [[seriesVoice('me', me), c.line[0]], ...c.then.flatMap(voices)])
    ]
    return preloadVoices(episode.beats.flatMap(voices))
  }, [episode, me])

  useEffect(() => {
    setHelp(false)
    setTalking(false)
    if (beat.sfx) playFilmSound(beat.sfx)
    // Cau do xep chu ma doc luon dap an thi het do
    const t = beat.line && !beat.order ? setTimeout(() => speak(beat), beat.sfx ? SFX_LEAD_MS : 60) : null
    return () => {
      clearTimeout(t)
      stopSpeaking()
    }
    // Chi chay khi sang canh moi
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at])

  useEffect(() => {
    const hide = () => document.hidden && stopSpeaking()
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  }, [])

  function next() {
    if (at + 1 < list.length) return setAt(at + 1)
    saveJSON(DRAFT_KEY, null)
    return onFinish(misses)
  }
  function choose(k) {
    playPop()
    setPicks({ ...picks, [beat.at]: k })
    setAt(at + 1)
  }
  const miss = () => setMisses((m) => m + 1)
  const speaker = beat.who === 'me' ? ['我', 'Bạn'] : series.cast[beat.who]
  const mood = beat.mood ?? 'calm'

  return (
    <div className="fixed inset-0 z-50 mx-auto max-w-md overflow-hidden bg-black" role="dialog" aria-modal="true" aria-label={`Tập ${index + 1}: ${episode.title[2]}`}>
      <div key={scene} className="film-fade absolute inset-0"><div className={beat.find ? 'h-full' : 'film-zoom h-full'}><SeriesScene name={scene} dark={dark}>{beat.find && <FindSpot key={i} beat={beat} scene={scene} onMiss={miss} onSolved={next} />}</SeriesScene></div></div>
      {!beat.find && (
        <>
          {on && !puzzle && <div key={`${scene}-${on}`} className={`film-enter pointer-events-none absolute inset-x-0 bottom-[8%] flex h-[70%] justify-center transition ${prop ? 'brightness-50' : ''}`}><SeriesPerson name={on} mood={mood} talking={talking && beat.who === on} /></div>}
          <div className={`pointer-events-none absolute inset-0 ${dark ? 'brightness-[0.15]' : ''}`}><SeriesFront name={scene} /></div>
          {prop && <div key={prop} className={`pointer-events-none absolute inset-x-0 z-10 mx-auto animate-pop-in ${puzzle ? 'top-[13%] w-[54%]' : 'top-[17%] w-[70%]'}`}><SeriesProp name={prop} /></div>}
          {!waiting && <button onClick={next} className="absolute inset-0 z-10 h-full w-full" aria-label="Chạm để xem tiếp" />}
        </>
      )}

      <div className="absolute inset-x-0 top-0 z-20 flex items-center gap-3 bg-gradient-to-b from-black/60 to-transparent px-3 pb-6 pt-[calc(max(env(safe-area-inset-top),16px)_+_4px)]">
        <button onClick={() => { stopSpeaking(); onExit() }} aria-label="Quay lại" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/40 text-2xl text-white">←</button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/30" role="progressbar" aria-label="Tiến độ tập phim" aria-valuemin={0} aria-valuemax={episode.beats.length} aria-valuenow={beat.at ?? i}><div className="h-full rounded-full bg-sun-400 transition-all duration-500" style={{ width: `${Math.min(100, ((i + 1) / Math.max(list.length, episode.beats.length)) * 100)}%` }} /></div>
        <span className="pr-1 text-sm text-white">Tập {index + 1}</span>
      </div>

      <div className={`absolute inset-x-0 bottom-0 z-20 px-4 pb-[calc(16px_+_env(safe-area-inset-bottom))] ${beat.code || beat.order ? 'rounded-t-3xl bg-[#0b0820]/95 pt-4' : 'bg-gradient-to-t from-[#0b0820] via-[#0b0820]/90 to-transparent pt-12'}`}>
        {beat.choice ? (
          <div className="grid gap-2.5">
            {beat.choice.map((c, k) => (
              <div key={c.line[0]} className="flex items-stretch overflow-hidden rounded-2xl bg-white/95">
                <button onClick={() => choose(k)} className="min-h-[60px] flex-1 px-4 py-2 text-left"><span className="block text-xl text-gray-900" lang="zh-CN">{c.line[0]}</span>{help && <><span className="block text-sm text-brand-700">{c.line[1]}</span><span className="block text-sm text-gray-600">{c.line[2]}</span></>}</button>
                <button onClick={() => speakLine(seriesVoice('me', me), c.line[0])} aria-label={`Nghe ${c.line[0]}`} className="w-14 border-l border-gray-200 text-xl">🔊</button>
              </div>
            ))}
            <button onClick={() => { playPop(); setHelp(!help) }} aria-pressed={help} className="mx-auto h-11 rounded-full bg-white/20 px-5 text-base text-white">Nghĩa</button>
          </div>
        ) : (
          <div>
            {speaker && <span className="mb-1.5 inline-block rounded-full bg-sun-400 px-3 py-0.5 text-base text-gray-900" lang="zh-CN">{speaker[0]}{help && ` · ${speaker[1]}`}</span>}
            {!beat.order && <p className={`text-[26px] leading-snug text-white ${beat.who || puzzle ? '' : 'text-center'}`} lang="zh-CN">{beat.line[0]}</p>}
            {help && <div className="animate-quiz-in">{!beat.order && <p className="text-base text-brand-200">{beat.line[1]}</p>}<p className="text-base text-white">{beat.line[2]}</p></div>}
            <div className="mt-3 flex items-center gap-2">
              <button onClick={() => { playPop(); setHelp(!help) }} aria-pressed={help} className={`h-12 rounded-full px-5 text-base ${help ? 'bg-white text-brand-800' : 'bg-white/20 text-white'}`}>Nghĩa</button>
              {!beat.order && <button onClick={() => speak(beat)} aria-label="Nghe lại" className="h-12 w-12 rounded-full bg-white/20 text-xl text-white">🔊</button>}
              {!waiting && <button onClick={next} className="ml-auto h-12 rounded-full bg-sun-400 px-7 text-lg text-gray-900">Tiếp ▸</button>}
            </div>
            {beat.code && <div className="mt-4"><CodeLock key={i} beat={beat} onMiss={miss} onSolved={next} /></div>}
            {beat.order && <div className="mt-4"><OrderWords key={i} beat={beat} onMiss={miss} onSolved={next} /></div>}
          </div>
        )}
      </div>
    </div>
  )
}
