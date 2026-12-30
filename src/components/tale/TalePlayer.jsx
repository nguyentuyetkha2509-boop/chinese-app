import { useEffect, useMemo, useRef, useState } from 'react'
import { shotLine } from '../../data/tales'
import { startMusic, stopMusic } from '../../lib/filmMusic'
import { preloadVoices } from '../../lib/recorded'
import { playFilmSound, playPop } from '../../lib/sfx'
import { loadJSON, saveJSON } from '../../lib/storage'
import { stopSpeaking } from '../../lib/tts'
import { speakLine } from '../../lib/voiceLine'
import TalePerson from './people'
import TaleScene from './scenes'

const SUBS_KEY = 'kieuSubs'
const SUBS = ['汉字', '+ Phiên âm', '+ Nghĩa']
const LEAD_MS = 500
const GAP_MS = 1000
const VERSE_MS = 6500
const POEM_GAP_MS = 2200
const EMPTY_SCENE_MS = 1200 // canh vua doi thi cho nguoi xem ngam mot nhip
const readMs = (text) => 1400 + [...text].length * 260
const CAMERA = ['film-zoom', 'film-pan', 'film-zoom-out']
const PLACE = { l: 'left-[-11%] h-[56%]', r: 'right-[-11%] h-[56%]', c: 'inset-x-0 h-[66%]' }

// San khau tai canh `index`, don tu dau tap
function stageAt(shots, index) {
  let s = { scene: null, night: false, on: '', music: null, take: 0 }
  for (const b of shots.slice(0, index + 1)) {
    if (b.scene) s = { ...s, scene: b.scene, night: false, on: '', take: s.take + 1 }
    for (const k of ['night', 'on', 'music']) if (b[k] !== undefined) s[k] = b[k]
  }
  return { ...s, people: s.on.split(' ').filter(Boolean).map((p) => { const [name, at, mood, play] = p.split(':'); return { name, at, mood, play: play === 'play' } }) }
}

// Phim tu chay nhu xem video; cham man hinh la dung lai va hien nghia.
export default function TalePlayer({ film, episode, index: number, onExit, onFinish }) {
  const { shots } = episode
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [talking, setTalking] = useState(false)
  const [subs, setSubs] = useState(() => loadJSON(SUBS_KEY, 0))
  const [take, setTake] = useState(0) // tang len de chieu lai canh hien tai
  const finish = useRef(onFinish)
  finish.current = onFinish
  const shot = shots[index]
  const stage = useMemo(() => stageAt(shots, index), [shots, index])

  useEffect(() => preloadVoices(shots.map((s) => shotLine(film, s)).filter(Boolean)), [film, shots])

  useEffect(() => {
    if (!playing) return undefined
    const { verse, sfx, scene } = shots[index]
    const line = shotLine(film, shots[index])
    let timer = null
    let ended = false
    const advance = (wait) => {
      if (ended) return
      ended = true
      setTalking(false)
      clearTimeout(timer)
      timer = setTimeout(() => (index + 1 < shots.length ? setIndex(index + 1) : finish.current()), wait)
    }
    if (sfx) playFilmSound(sfx)
    if (verse) advance(VERSE_MS)
    else {
      timer = setTimeout(() => {
        // Phong khi giong khong bao da doc xong, phim khong duoc dung hinh
        timer = setTimeout(() => advance(0), readMs(line[1]) * 2.5)
        setTalking(true)
        speakLine(line[0], line[1], { onEnd: () => advance(shots[index].poem ? POEM_GAP_MS : GAP_MS), onError: () => advance(readMs(line[1])) })
      }, scene ? EMPTY_SCENE_MS : LEAD_MS)
    }
    return () => {
      ended = true
      clearTimeout(timer)
      setTalking(false)
      stopSpeaking()
    }
  }, [index, playing, take, film, shots])

  useEffect(() => {
    if (playing) startMusic(stage.music)
    else stopMusic()
  }, [playing, stage.music])
  useEffect(() => stopMusic, [])

  useEffect(() => {
    const hide = () => document.hidden && setPlaying(false)
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  }, [])

  function jump(to) {
    playPop()
    setIndex(Math.min(Math.max(to, 0), shots.length - 1))
    setTake((t) => t + 1)
    setPlaying(true)
  }
  function changeSubs() {
    const next = (subs + 1) % SUBS.length
    setSubs(next)
    saveJSON(SUBS_KEY, next)
  }

  const speaker = film.cast[shot.who]
  const round = 'flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-xl text-white disabled:opacity-40'
  return (
    <div className="fixed inset-0 z-50 mx-auto max-w-md overflow-hidden bg-black" role="dialog" aria-modal="true" aria-label={`Tập ${number + 1}: ${episode.title[2]}`}>
      <div key={stage.take} className="film-fade absolute inset-0">
        <div className={`${CAMERA[stage.take % CAMERA.length]} h-full`}><TaleScene name={stage.scene} night={stage.night} /></div>
      </div>
      {stage.people.map((p) => (
        <div key={`${stage.take}-${p.name}-${p.at}`} className={`film-enter pointer-events-none absolute bottom-[6%] flex justify-center transition duration-500 ${PLACE[p.at]} ${shot.who && shot.who !== p.name ? 'brightness-[0.88]' : ''}`}>
          <TalePerson name={p.name} mood={p.mood} play={p.play} talking={talking && shot.who === p.name} />
        </div>
      ))}

      <button onClick={() => setPlaying(!playing)} aria-label={playing ? 'Tạm dừng' : 'Chiếu tiếp'} className="absolute inset-0 z-10 h-full w-full" />

      {shot.verse && (
        <div key={`v${index}`} className="film-fade pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#0b0820]/65 px-2">
          <p className="film-rise text-center font-serif text-[min(5.4vw,23px)] italic leading-loose text-[#fff3d0]">{shot.verse[0]}<br />{shot.verse[1]}</p>
        </div>
      )}

      {shot.poem && (
        <div key={`p${index}`} className="film-fade pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#0b0820]/65 px-3">
          <div className="film-rise text-center">
            {shot.poem.lines.map((l, i) => (
              <div key={l} className="mb-3">
                <p className="font-serif text-[min(8.4vw,36px)] leading-snug text-[#fff3d0]" lang="zh-CN">{l}</p>
                {(subs >= 1 || !playing) && <p className="text-sm leading-snug text-brand-200">{shot.poem.pinyin[i]}</p>}
              </div>
            ))}
            {(subs >= 2 || !playing) && <p className="text-base leading-snug text-white [text-wrap:balance]">{shot.poem.meaning}</p>}
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 top-0 z-20 flex items-center gap-3 bg-gradient-to-b from-black/50 to-transparent px-3 pb-6 pt-[calc(max(env(safe-area-inset-top),16px)_+_4px)]">
        <button onClick={onExit} aria-label="Quay lại" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/40 text-2xl text-white">←</button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/30" role="progressbar" aria-label="Tiến độ phim" aria-valuemin={0} aria-valuemax={shots.length} aria-valuenow={index + 1}><div className="h-full rounded-full bg-sun-400 transition-all duration-500" style={{ width: `${((index + 1) / shots.length) * 100}%` }} /></div>
        <button onClick={changeSubs} aria-label={`Phụ đề: ${SUBS[subs]}`} className="h-11 min-w-[104px] rounded-full bg-black/40 px-3 text-sm text-white">{SUBS[subs]}</button>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#0b0820] via-[#0b0820]/85 to-transparent px-4 pb-[calc(20px_+_env(safe-area-inset-bottom))] pt-14 text-center">
        {shot.line && (
          <div className="min-h-[72px]">
            {speaker && <span className="mb-1 inline-block rounded-full bg-sun-400 px-3 text-sm leading-6 text-gray-900" lang="zh-CN">{speaker[0]}{(subs === 2 || !playing) && ` · ${speaker[1]}`}</span>}
            <p className="text-2xl leading-snug text-white [text-wrap:balance]" lang="zh-CN">{shot.line[0]}</p>
            {(subs >= 1 || !playing) && <p className="text-sm leading-snug text-brand-200 [text-wrap:balance]">{shot.line[1]}</p>}
            {(subs >= 2 || !playing) && <p className="text-base leading-snug text-white [text-wrap:balance]">{shot.line[2]}</p>}
          </div>
        )}
        {!playing && (
          <div className="pointer-events-auto mt-3 flex items-center justify-center gap-3">
            <button onClick={() => jump(index - 1)} disabled={index === 0} aria-label="Cảnh trước" className={round}>⏮</button>
            <button onClick={() => jump(index)} aria-label="Nghe lại câu này" className={round}>🔁</button>
            <button onClick={() => setPlaying(true)} aria-label="Xem tiếp" className="flex h-14 w-14 items-center justify-center rounded-full bg-sun-400 text-2xl text-gray-900">▶</button>
            <button onClick={() => (index + 1 < shots.length ? jump(index + 1) : onFinish())} aria-label="Cảnh sau" className={round}>⏭</button>
          </div>
        )}
      </div>
    </div>
  )
}
