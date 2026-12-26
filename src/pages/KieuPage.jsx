import { useState } from 'react'
import BackButton from '../components/BackButton'
import KieuPlayer from '../components/kieu/KieuPlayer'
import KieuPerson from '../components/kieu/people'
import KieuScene from '../components/kieu/scenes'
import ShowQuiz from '../components/ShowQuiz'
import { KIEU } from '../data/kieu'
import { startMusic, stopMusic } from '../lib/filmMusic'
import { XP_REWARDS } from '../lib/gamification'
import { unlockVoices } from '../lib/recorded'
import { doneOf, finishEpisode, SERIES_KEY } from '../lib/series'
import { playCelebrate, playPop } from '../lib/sfx'
import { loadJSON, saveJSON } from '../lib/storage'
import { stopSpeaking } from '../lib/tts'
import { useProgress } from '../store/ProgressContext'

export default function KieuPage() {
  const { addXp } = useProgress()
  const [all, setAll] = useState(() => loadJSON(SERIES_KEY, {}))
  const [at, setAt] = useState(0)
  const [view, setView] = useState('list') // list | play | quiz | result
  const [result, setResult] = useState(null)
  const done = doneOf(all, KIEU)
  const episode = KIEU.episodes[at]
  const following = KIEU.episodes[at + 1]

  function play(index) {
    playPop()
    stopSpeaking()
    // Mo khoa ca giong lan nhac ngay trong lan cham nay
    unlockVoices()
    startMusic(KIEU.episodes[index].shots.find((s) => s.music)?.music)
    setAt(index)
    setView('play')
  }
  function finish(correct) {
    const stars = Math.max(1, correct)
    const { first, all: saved } = finishEpisode(all, KIEU, at, stars)
    const xp = first ? XP_REWARDS.episodeWatched + stars * XP_REWARDS.episodeStar : 0
    saveJSON(SERIES_KEY, saved)
    setAll(saved)
    if (xp) addXp(xp)
    playCelebrate()
    setResult({ stars, xp })
    setView('result')
  }
  function toList() {
    stopSpeaking()
    stopMusic()
    setView('list')
  }

  if (view === 'play') return <KieuPlayer key={at} film={KIEU} episode={episode} index={at} onExit={toList} onFinish={() => { stopSpeaking(); stopMusic(); setView('quiz') }} />
  if (view === 'quiz') {
    return (
      <div className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col overflow-hidden bg-[#1a1038]" role="dialog" aria-modal="true" aria-label="Câu hỏi sau phim">
        <div className="relative h-[24%] shrink-0"><KieuScene name={episode.cover} /><button onClick={toList} aria-label="Quay lại" className="absolute left-3 top-[calc(max(env(safe-area-inset-top),16px)_+_4px)] flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-2xl text-white">←</button></div>
        <ShowQuiz questions={episode.quiz} onDone={finish} />
      </div>
    )
  }
  if (view === 'result') {
    return (
      <div className="fixed inset-0 z-50 mx-auto max-w-md overflow-hidden bg-[#1a1038] text-center text-white" role="dialog" aria-modal="true" aria-label="Kết quả">
        <div className="absolute inset-0"><KieuScene name={(following ?? episode).cover} /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#120a2c] via-[#120a2c]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-5 pb-[calc(28px_+_env(safe-area-inset-bottom))]">
          <p className="text-4xl" lang="zh-CN">{following ? '未完待续……' : '完'}</p>
          <p className="mt-3 text-4xl" aria-label={`${result.stars} sao`}>{'⭐'.repeat(result.stars)}</p>
          {result.xp > 0 && <p className="mt-1 text-lg text-sun-200">+{result.xp} XP</p>}
          {following && <button onClick={() => play(at + 1)} className="mt-5 w-full rounded-2xl bg-sun-400 py-3.5 text-lg text-gray-900">▶ Tập {at + 2}: {following.title[2]}</button>}
          <button onClick={toList} className="mt-2.5 w-full rounded-2xl bg-white/20 py-3.5 text-lg">Danh sách tập</button>
        </div>
      </div>
    )
  }
  return (
    <div className="pb-6">
      <div className="relative h-80 overflow-hidden">
        <div className="absolute inset-0"><KieuScene name="garden" /></div>
        <div className="absolute inset-x-0 bottom-0 flex h-[78%] justify-center"><KieuPerson name="kieu" mood="calm" play /></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#120f38] via-transparent to-transparent" />
        <div className="absolute left-3 top-3"><BackButton /></div>
        <div className="absolute inset-x-4 bottom-4 text-white"><h1 className="text-4xl">{KIEU.title[2]}</h1><p className="text-lg" lang="zh-CN">{KIEU.title[0]}</p></div>
      </div>
      <div className="grid grid-cols-2 gap-3 px-4 pt-4">
        {KIEU.episodes.map((e, i) => (
          <button key={e.title[0]} onClick={() => play(i)} className="overflow-hidden rounded-2xl bg-white text-left shadow-sm">
            <span className="relative block h-28 overflow-hidden"><KieuScene name={e.cover} /><span className="absolute inset-0 flex items-center justify-center" aria-hidden="true"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-sun-400 text-lg text-gray-900">▶</span></span></span>
            <span className="block p-3">
              <span className="block text-sm text-brand-700">Tập {i + 1}{done[i + 1] && <span aria-label={`${done[i + 1]} sao`}> {'⭐'.repeat(done[i + 1])}</span>}</span>
              <span className="block text-lg leading-tight text-gray-900" lang="zh-CN">{e.title[0]}</span>
              <span className="block text-sm text-gray-600">{e.title[2]}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
