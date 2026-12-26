import { useState } from 'react'
import SeriesPlayer from '../components/series/SeriesPlayer'
import SeriesScene from '../components/series/scenes'
import { SERIES } from '../data/series'
import { NARRATOR, seriesVoice } from '../data/voiceCast'
import { XP_REWARDS } from '../lib/gamification'
import { unlockVoices } from '../lib/recorded'
import { doneOf, DRAFT_KEY, finishEpisode, nextEpisode, SERIES_KEY, starsFor } from '../lib/series'
import { playCelebrate, playPop } from '../lib/sfx'
import { loadJSON, saveJSON } from '../lib/storage'
import { stopSpeaking } from '../lib/tts'
import { speakLine } from '../lib/voiceLine'
import { useProgress } from '../store/ProgressContext'

const ME_KEY = 'seriesMe'
const ME_LABELS = [['female', '👩 Nữ'], ['male', '👦 Nam']]

function EndCard({ index, result, onNext, onExit }) {
  const episode = SERIES.episodes[index]
  const following = SERIES.episodes[index + 1]
  const [open, setOpen] = useState(null)
  return (
    <div className="fixed inset-0 z-50 mx-auto max-w-md overflow-y-auto bg-[#120f38] text-center text-white">
      <div className="relative h-[42%] min-h-[240px] overflow-hidden">
        <SeriesScene name={following?.cover ?? episode.cover} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120f38] to-transparent" />
        <div className="absolute inset-x-0 bottom-2"><p className="text-3xl" lang="zh-CN">{following ? '未完待续……' : '第一季 · 完'}</p><p className="text-base">{following ? 'Còn tiếp' : 'Hết phần 1'}</p></div>
      </div>
      <div className="px-4 pb-[calc(24px_+_env(safe-area-inset-bottom))]">
        <p className="mt-2 text-3xl" aria-label={`${result.stars} sao`}>{'⭐'.repeat(result.stars)}</p>
        {result.xp > 0 && <p className="mt-1 text-lg text-sun-200">+{result.xp} XP</p>}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {episode.words.map((w) => (
            <button key={w[0]} onClick={() => { speakLine(NARRATOR, w[0]); setOpen(open === w[0] ? null : w[0]) }} className="min-h-[72px] rounded-2xl bg-white/15 px-1 py-2">
              <span className="block text-xl" lang="zh-CN">{w[0]}</span>
              {open === w[0] && <><span className="block text-xs text-brand-200">{w[1]}</span><span className="block text-xs">{w[2]}</span></>}
            </button>
          ))}
        </div>
        {following && <button onClick={onNext} className="mt-5 w-full rounded-2xl bg-sun-400 py-3.5 text-lg text-gray-900">▶ Tập {index + 2}: {following.title[2]}</button>}
        <button onClick={onExit} className="mt-2.5 w-full rounded-2xl bg-white/15 py-3.5 text-lg">Danh sách tập</button>
      </div>
    </div>
  )
}

export default function SeriesPage() {
  const { addXp } = useProgress()
  const [all, setAll] = useState(() => loadJSON(SERIES_KEY, {}))
  const [playing, setPlaying] = useState(null)
  const [result, setResult] = useState(null)
  const [me, setMe] = useState(() => (loadJSON(ME_KEY, null) === 'male' ? 'male' : 'female'))
  const done = doneOf(all, SERIES)
  const next = nextEpisode(all, SERIES)
  const draft = loadJSON(DRAFT_KEY, null)

  function play(index) {
    playPop()
    stopSpeaking()
    unlockVoices()
    setResult(null)
    setPlaying(index)
  }
  function finish(misses) {
    const stars = starsFor(misses)
    const { first, all: saved } = finishEpisode(all, SERIES, playing, stars)
    const xp = first ? XP_REWARDS.episodeWatched + stars * XP_REWARDS.episodeStar : 0
    saveJSON(SERIES_KEY, saved)
    setAll(saved)
    if (xp) addXp(xp)
    playCelebrate()
    setResult({ stars, xp })
  }
  function exit() {
    setResult(null)
    setPlaying(null)
  }

  if (result) return <EndCard index={playing} result={result} onNext={() => play(playing + 1)} onExit={exit} />
  if (playing !== null) return <SeriesPlayer key={playing} series={SERIES} episode={SERIES.episodes[playing]} index={playing} me={me} onExit={exit} onFinish={finish} />
  return (
    <div className="pb-6">
      <div className="relative h-72 overflow-hidden">
        <SeriesScene name="town" className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120f38] via-transparent to-transparent" />
        <div className="absolute inset-x-4 bottom-4 text-white">
          <h1 className="text-4xl" lang="zh-CN">{SERIES.title[0]}</h1>
          <p className="text-lg">{SERIES.title[2]}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 px-4 pt-4" role="group" aria-label="Giọng của bạn">
        <span className="mr-auto text-base text-gray-700">Giọng của bạn</span>
        {ME_LABELS.map(([key, label]) => (
          <button key={key} onClick={() => { setMe(key); saveJSON(ME_KEY, key); speakLine(seriesVoice('me', key), '你好！') }} aria-pressed={me === key} className={`h-11 rounded-full px-4 text-base ${me === key ? 'bg-brand-700 text-white' : 'bg-white text-gray-700 shadow-sm'}`}>{label}</button>
        ))}
      </div>
      <div className="grid gap-3 px-4 pt-4">
        {SERIES.episodes.map((e, i) => {
          const locked = next !== -1 && i > next
          return (
            <button key={e.title[0]} onClick={() => play(i)} disabled={locked} className="flex items-stretch overflow-hidden rounded-2xl bg-white text-left shadow-sm">
              <span className="relative block h-28 w-28 shrink-0 overflow-hidden">
                <SeriesScene name={e.cover} className={`absolute inset-0 ${locked ? 'blur-[3px] brightness-50' : ''}`} />
                <span className="absolute inset-0 flex items-center justify-center text-3xl" aria-hidden="true">{locked ? '🔒' : <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sun-400 text-lg text-gray-900">▶</span>}</span>
              </span>
              <span className="flex min-w-0 flex-1 flex-col justify-center p-3">
                <span className="text-sm text-brand-700">Tập {i + 1}{locked ? ' · chưa mở' : draft?.episode === i && draft.at > 0 ? ' · đang xem dở' : ''}</span>
                <span className="text-xl leading-tight text-gray-900" lang="zh-CN">{e.title[0]}</span>
                <span className="text-sm text-gray-600">{e.title[2]}</span>
                {done[i + 1] && <span className="text-sm" aria-label={`${done[i + 1]} sao`}>{'⭐'.repeat(done[i + 1])}</span>}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
