import { useEffect, useMemo, useRef, useState } from 'react'
import { SONGS } from '../data/songs'
import { playCelebrate, playPop, playTryAgain } from '../lib/sfx'
import { atSpeed, INSTRUMENTS, layoutSong, playSong } from '../lib/songPlayer'
import { loadJSON, saveJSON } from '../lib/storage'
import { speakChinese, stopSpeaking } from '../lib/tts'
import PandaPet from './PandaPet'
import PandaSing from './PandaSing'
import PetScene from './PetScene'
import ShowQuiz from './ShowQuiz'
import ShowResult from './ShowResult'

const INSTRUMENT_KEY = 'musicInstrument'
const IS_HAN = /\p{Script=Han}/u
const NOTES = ['🎵', '🎶', '🎵', '✨']
// Moi cau hat gau doi mot kieu nhay, moi phach doi ben
const MOVES = [
  (odd) => `rotate(${odd ? 8 : -8}deg)`,
  (odd) => `translateY(${odd ? -14 : 0}px) scale(${odd ? '0.97, 1.05' : '1.05, 0.95'})`,
  (odd) => `translateX(${odd ? 26 : -26}px) rotate(${odd ? 5 : -5}deg)`,
  (odd) => `scaleX(${odd ? 1 : -1}) translateY(${odd ? 0 : -8}px)`
]
// Nhip nhanh hoac nhip 6/8 thi nhay thua ra cho de thuong
const beatsPerMove = (song) => (song.step === 6 ? 3 : song.bpm > 150 ? 2 : 1)

const gapQuestions = (song) =>
  song.gaps.map(([i, right, ...wrong]) => {
    const { hanzi, pinyin, meaning } = song.lines[i]
    return { q: [hanzi.replace(right, '＿＿'), null, meaning], options: [right, ...wrong].map((w) => [w]), after: [hanzi, pinyin, meaning] }
  })

function Lyric({ text, sung }) {
  let n = -1
  return (
    <span className="text-3xl leading-snug" lang="zh-CN">
      {[...text].map((c, i) => {
        if (IS_HAN.test(c)) n += 1
        return <span key={i} className={n <= sung ? 'text-sun-400' : 'text-white'}>{c}</span>
      })}
    </span>
  )
}

function Player({ song, room, stage, worn, loop, onLoop, slow, onSlow, onSkip, onQuiz, onSing }) {
  const [instrument, setInstrument] = useState(() => loadJSON(INSTRUMENT_KEY, 'box'))
  const [playing, setPlaying] = useState(true)
  const [spot, setSpot] = useState(null) // { line, char, move, share }
  const [meaning, setMeaning] = useState(false)
  const player = useRef(null)
  const plan = useMemo(() => layoutSong(song), [song])
  const latest = useRef({})
  latest.current = { instrument, loop, onSkip }

  useEffect(() => {
    if (!playing) return undefined
    stopSpeaking()
    const now = playSong(atSpeed(song, slow ? 0.7 : 1), {
      instrument: latest.current.instrument,
      onStop: () => setPlaying(false),
      onEnd: () => (latest.current.loop ? latest.current.onSkip(1) : setPlaying(false))
    })
    player.current = now
    const every = beatsPerMove(song)
    let frame = 0
    let before = ''
    const tick = () => {
      frame = requestAnimationFrame(tick)
      const at = now.position()
      if (!at) return
      const sung = plan.syllables.filter((s) => s.at <= at.beat + 0.02).at(-1)
      const move = Math.floor(at.beat / every)
      const id = `${at.round}.${sung.line}.${sung.char}.${move}`
      if (id === before) return
      before = id
      setSpot({ line: sung.line, char: sung.char, move, share: at.share })
    }
    tick()
    return () => {
      cancelAnimationFrame(frame)
      now.stop()
      player.current = null
      setSpot(null)
    }
  }, [playing, song, plan, slow])

  useEffect(() => {
    const hide = () => document.hidden && setPlaying(false)
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  }, [])

  function choose(key) {
    setInstrument(key)
    saveJSON(INSTRUMENT_KEY, key)
    player.current?.setInstrument(key)
    if (!playing) {
      playPop()
      speakChinese(INSTRUMENTS.find((x) => x.key === key).hanzi)
    }
  }

  const line = song.lines[spot?.line ?? 0]
  return (
    <>
      <div className="relative h-48 shrink-0 overflow-hidden [@media(max-height:620px)]:h-36">
        <PetScene room={room} />
        <div className="absolute inset-0 bg-[#171130]/45" />
        {[-24, 0, 24].map((deg, i) => <div key={deg} className="pet-twinkle absolute left-1/2 top-0 h-full w-24 origin-top" style={{ transform: `translateX(-50%) rotate(${deg}deg)`, clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', background: ['#f472b6', '#fde047', '#38bdf8'][i], opacity: 0.35, animationDelay: `${-i * 0.8}s` }} />)}
        <div className="absolute inset-x-0 bottom-1 mx-auto h-[86%] w-44 transition-transform duration-200 ease-out" style={{ transformOrigin: '50% 100%', transform: spot ? MOVES[spot.line % MOVES.length](spot.move % 2 === 1) : 'none' }}>
          <PandaPet stage={stage} worn={worn} mood={spot ? 'love' : 'happy'} className="mx-auto h-full" />
        </div>
        {spot && NOTES.map((n, i) => <span key={i} className="pet-bubble absolute text-3xl" style={{ left: `${[8, 20, 74, 88][i]}%`, top: `${[46, 14, 16, 48][i]}%`, animationDelay: `${-i * 0.45}s` }} aria-hidden="true">{n}</span>)}
      </div>
      <div className="h-1.5 shrink-0 bg-white/20"><div className="h-full bg-sun-400 transition-all duration-300" style={{ width: `${(spot?.share ?? 0) * 100}%` }} /></div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3 text-center">
        {playing ? (
          <div className="flex min-h-full flex-col items-center justify-center">
            <Lyric text={line.hanzi} sung={spot?.char ?? -1} />
            <p className="mt-1 text-base text-brand-200">{line.pinyin}</p>
            {meaning && <p className="text-base text-white">{line.meaning}</p>}
            <p className="mt-3 text-lg text-white/70" lang="zh-CN">{song.lines[(spot?.line ?? 0) + 1]?.hanzi ?? ''}</p>
          </div>
        ) : (
          <>
            <p className="mb-2 text-sm text-white/85">Chạm một câu để nghe đọc</p>
            <div className="space-y-2">
              {song.lines.map((l, i) => (
                <button key={i} onClick={() => speakChinese(l.hanzi)} className="block w-full rounded-2xl bg-white/10 px-3 py-2">
                  <span className="block text-xl text-white" lang="zh-CN">{l.hanzi}</span>
                  <span className="block text-sm text-brand-200">{l.pinyin}</span>
                  {meaning && <span className="block text-sm text-white">{l.meaning}</span>}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-white/75">{song.tune}. Lời do app tự đặt.</p>
          </>
        )}
      </div>

      <div className="shrink-0 bg-[#171130] pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2">
        <div className="flex gap-2 overflow-x-auto px-4 pb-2" role="group" aria-label="Nhạc cụ">
          {INSTRUMENTS.map((x) => (
            <button key={x.key} onClick={() => choose(x.key)} aria-pressed={instrument === x.key} className={`shrink-0 rounded-2xl px-3 py-1.5 text-center ${instrument === x.key ? 'bg-sun-400 text-gray-900' : 'bg-white/15 text-white'}`}>
              <span className="block whitespace-nowrap text-base leading-tight" lang="zh-CN">{x.emoji} {x.hanzi}</span>
              <span className="block whitespace-nowrap text-xs leading-tight">{x.meaning}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center justify-center gap-1.5 px-2">
          <button onClick={() => setMeaning(!meaning)} aria-pressed={meaning} className={`h-12 rounded-full px-4 text-sm ${meaning ? 'bg-white text-gray-900' : 'bg-white/15 text-white'}`}>Nghĩa</button>
          <button onClick={() => onSlow(!slow)} aria-pressed={slow} aria-label="Phát chậm" className={`h-12 w-12 rounded-full text-xl ${slow ? 'bg-white' : 'bg-white/15'}`}>🐢</button>
          <button onClick={() => onSkip(-1)} aria-label="Bài trước" className="h-12 w-12 rounded-full bg-white/15 text-xl text-white">⏮</button>
          <button onClick={() => { stopSpeaking(); setPlaying(!playing) }} aria-label={playing ? 'Dừng nhạc' : 'Phát nhạc'} className="h-14 w-14 rounded-full bg-sun-400 text-2xl text-gray-900">{playing ? '⏸' : '▶'}</button>
          <button onClick={() => onSkip(1)} aria-label="Bài sau" className="h-12 w-12 rounded-full bg-white/15 text-xl text-white">⏭</button>
          <button onClick={() => { playPop(); onLoop(!loop) }} aria-pressed={loop} aria-label="Phát liên tục cả danh sách" className={`h-12 w-12 rounded-full text-xl ${loop ? 'bg-white' : 'bg-white/15'}`}>🔁</button>
        </div>
        <div className="grid grid-cols-2 gap-2 px-4 pt-2">
          <button onClick={onSing} className="rounded-2xl bg-candy-600 py-2.5 text-base text-white">🎤 Tập hát</button>
          <button onClick={onQuiz} className="rounded-2xl bg-white/15 py-2.5 text-base text-white">✍️ Điền lời</button>
        </div>
      </div>
    </>
  )
}

// Phong nhac: nghe nhac, chu sang theo nhip, gau nhay theo, roi dien tu con thieu.
// onDone(key, correct) luu va tra ve { first, leaves, xp }.
export default function PandaMusic({ pet, stage, worn, onDone, onExit }) {
  const [index, setIndex] = useState(0)
  const [view, setView] = useState('list') // list | play | sing | quiz | result
  const [loop, setLoop] = useState(false)
  const [slow, setSlow] = useState(false)
  const [result, setResult] = useState(null)
  const song = SONGS[index]
  const questions = useMemo(() => gapQuestions(song), [song])

  function back() {
    stopSpeaking()
    if (view === 'list') return onExit()
    setView(view === 'quiz' || view === 'sing' ? 'play' : 'list')
  }

  function finish(correct) {
    setResult({ ...onDone(song.key, correct), correct, total: questions.length })
    setView('result')
    if (correct * 2 > questions.length) playCelebrate()
    else playTryAgain()
  }

  const learned = pet.songs ?? {}
  return (
    <div className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col overflow-hidden bg-[#2a1a52] pt-[calc(max(env(safe-area-inset-top),20px)_+_4px)]" role="dialog" aria-modal="true" aria-label="Phòng nhạc gấu trúc">
      <div className="flex shrink-0 items-center gap-2 px-4 pb-2 text-white">
        <button onClick={back} aria-label="Quay lại" className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl">←</button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg leading-tight" lang="zh-CN">{view === 'list' ? '熊猫音乐房' : song.title[0]}</h2>
          <p className="truncate text-sm text-white/85">{view === 'list' ? `Phòng nhạc · đã học ${Object.keys(learned).length}/${SONGS.length} bài` : song.title[2]}</p>
        </div>
      </div>

      {view === 'list' && (
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-[calc(24px_+_env(safe-area-inset-bottom))]">
          <div className="relative mb-3 h-28 overflow-hidden rounded-3xl bg-candy-600">
            <PandaPet stage={stage} worn={{ ...worn, head: 'headphones' }} mood="love" className="pet-wiggle absolute bottom-0 left-3 h-28" />
            <p className="absolute right-3 top-1/2 w-[55%] -translate-y-1/2 text-sm text-white"><span className="block whitespace-nowrap text-lg" lang="zh-CN">我们听音乐吧！</span>Mình nghe nhạc nhé!</p>
          </div>
          <div className="space-y-2">
            {SONGS.map((s, i) => (
              <button key={s.key} onClick={() => { setIndex(i); setView('play') }} className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-md transition active:scale-[0.98]">
                <span className="text-4xl" aria-hidden="true">{s.cover}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg leading-tight text-gray-900" lang="zh-CN">{s.title[0]}</span>
                  <span className="block truncate text-sm text-brand-700">{s.title[1]}</span>
                  <span className="block truncate text-sm text-gray-600">{s.title[2]}</span>
                </span>
                <span className="shrink-0 text-right text-xs text-gray-600">HSK{s.level}{learned[s.key] !== undefined && <span className="block text-sm">{'⭐'.repeat(learned[s.key]) || '✓'}</span>}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {view === 'play' && <Player key={song.key} song={song} room={worn.room} stage={stage} worn={worn} loop={loop} onLoop={setLoop} slow={slow} onSlow={setSlow} onSing={() => setView('sing')} onSkip={(d) => setIndex((i) => (i + d + SONGS.length) % SONGS.length)} onQuiz={() => setView('quiz')} />}
      {view === 'sing' && <PandaSing song={song} stage={stage} worn={worn} onDone={() => setView('play')} />}
      {view === 'quiz' && <ShowQuiz questions={questions} onDone={finish} />}
      {view === 'result' && <ShowResult result={result} stage={stage} worn={worn} again="Nghe lại bài này" onAgain={() => setView('play')} onExit={() => setView('list')} />}
    </div>
  )
}
