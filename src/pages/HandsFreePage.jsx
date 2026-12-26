import { useEffect, useMemo, useRef, useState } from 'react'
import BackButton from '../components/BackButton'
import PandaPet from '../components/PandaPet'
import { ALL_WORDS, LEVELS } from '../data/levels'
import { todayKey } from '../lib/date'
import { XP_REWARDS } from '../lib/gamification'
import { ladderParts, ladderQueue, pickWords, radioParts, radioQueue, storyParts, storyQueue, wordQueue } from '../lib/handsFree'
import { stageIndex, usePet } from '../lib/pet'
import { playCelebrate, playPop } from '../lib/sfx'
import { loadJSON, saveJSON } from '../lib/storage'
import { hasVietnameseVoice, speakChinese } from '../lib/tts'
import { useHandsFree } from '../lib/useHandsFree'
import { useProgress } from '../store/ProgressContext'

const LOG_KEY = 'handsFreeLog'
const STORY_KEY = 'handsFreeStory'
const OPTIONS_KEY = 'handsFreeOptions'
// Bat roi bo quen ca ngay thi khong nen thanh cach cay diem
const MAX_PAID_MINUTES = 60
const MINUTES = [10, 20, 30]
const GAPS = [
  { value: 2, label: 'Ngắn' },
  { value: 4, label: 'Vừa' },
  { value: 7, label: 'Dài' }
]
const MODES = [
  { key: 'ladder', icon: '🧱', title: 'Ghép câu', note: 'Nói từ câu ngắn đến câu dài', isNew: true },
  { key: 'radio', icon: '📻', title: 'Đài gấu trúc', note: 'Chuyện vui hai người, có câu hỏi', isNew: true },
  { key: 'words', icon: '🗣️', title: 'Ôn từ', note: 'Các từ bạn đã học trong bài' },
  { key: 'story', icon: '📖', title: 'Nghe truyện', note: 'Truyện và hội thoại có trong app' }
]
// Che do nghe theo danh sach bai: bai lay o dau, doc theo kich ban nao
const LISTS = {
  ladder: { parts: ladderParts, queue: ladderQueue, levels: 2 },
  radio: { parts: radioParts, queue: radioQueue, levels: 2 },
  story: { parts: storyParts, queue: storyQueue, levels: LEVELS.length }
}

const clockText = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

function Choice({ label, options, value, onChange }) {
  return (
    <div className="mt-4">
      <p className="mb-2 text-sm font-semibold text-gray-600">{label}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={o.value} onClick={() => { playPop(); onChange(o.value) }} aria-pressed={value === o.value} className={`min-h-11 min-w-[72px] flex-1 rounded-2xl px-3 text-base ${value === o.value ? 'bg-brand-700 text-white' : 'bg-white text-gray-700 shadow-sm'}`}>{o.label}</button>
        ))}
      </div>
    </div>
  )
}

// Hoc luc rua chen, don nha: bam mot lan roi khong dung toi may nua.
export default function HandsFreePage() {
  const { srsState, completedUnits, addXp } = useProgress()
  const [pet] = usePet()
  const myLevel = useMemo(() => {
    const i = LEVELS.findIndex((l) => l.units.some((u) => !completedUnits.includes(`${l.id}:${u.id}`)))
    return i < 0 ? LEVELS.length : i + 1
  }, [completedUnits])
  const [options, setOptions] = useState(() => ({ mode: 'ladder', minutes: 10, gap: 4, ...loadJSON(OPTIONS_KEY, {}) }))
  const [wantRank, setRank] = useState(myLevel)
  const [stage, setStage] = useState('setup') // setup | play | done
  const [heard, setHeard] = useState([]) // muc da nghe tron
  const [xp, setXp] = useState(0)
  const vietnamese = hasVietnameseVoice()
  const { mode, minutes, gap } = options
  const list = LISTS[mode]
  const rank = Math.min(wantRank, list?.levels ?? wantRank)
  // Moi che do nho cho nghe do rieng
  const spot = mode === 'story' ? rank : `${mode}${rank}`
  const parts = useMemo(() => LISTS[mode]?.parts(rank) ?? [], [mode, rank])
  const learned = useMemo(() => ALL_WORDS.filter((w) => srsState[w.id]).length, [srsState])

  const set = (change) => setOptions((prev) => {
    const next = { ...prev, ...change }
    saveJSON(OPTIONS_KEY, next)
    return next
  })

  const player = useHandsFree({
    minutes,
    onItem(item) {
      setHeard((prev) => (prev.some((x) => x.id === item.id) ? prev : [...prev, item]))
      if (item.part) {
        const next = parts[(parts.indexOf(item.part) + 1) % parts.length]
        saveJSON(STORY_KEY, { ...loadJSON(STORY_KEY, {}), [spot]: next.key })
      }
    },
    onMinute() {
      const today = todayKey()
      const log = loadJSON(LOG_KEY, null)
      const before = log?.date === today ? log.minutes : 0
      saveJSON(LOG_KEY, { date: today, minutes: before + 1 })
      if (before >= MAX_PAID_MINUTES) return
      addXp(XP_REWARDS.listenMinute)
      setXp((x) => x + XP_REWARDS.listenMinute)
    },
    onDone() {
      setStage('done')
      playCelebrate()
    }
  })

  function begin() {
    // Danh sach giong co the vua tai xong sau lan ve gan nhat
    const vietnamese = hasVietnameseVoice()
    setHeard([])
    setXp(0)
    setStage('play')
    player.start(mode === 'words' ? wordQueue(pickWords(ALL_WORDS, srsState), { gap, vietnamese }) : list.queue(parts, loadJSON(STORY_KEY, {})[spot], { gap, vietnamese }))
  }

  function finish() {
    player.pause()
    setStage(heard.length || xp ? 'done' : 'setup')
  }

  const main = useRef(null)
  useEffect(() => {
    if (stage === 'play') main.current?.focus()
  }, [stage])

  if (stage === 'play') {
    const { view, shown, playing, waiting, problem } = player
    const hidden = (mode === 'words' || mode === 'ladder') && !shown
    const size = !view ? '' : view.big ? 'text-8xl' : view.hanzi.length <= 2 ? 'text-8xl' : view.hanzi.length <= 4 ? 'text-6xl' : view.hanzi.length <= 8 ? 'text-5xl' : 'text-3xl'
    return (
      <div className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col bg-[#0d0a1a] pt-[calc(max(env(safe-area-inset-top),20px)_+_4px)] text-white" role="dialog" aria-modal="true" aria-label="Đang học rảnh tay">
        <div className="flex shrink-0 items-center justify-between gap-3 px-4 pb-2 text-sm text-white/80">
          <span className="min-w-0 truncate">{player.item?.title}</span>
          <span className="shrink-0">{clockText(player.seconds)} / {minutes}:00</span>
        </div>
        <div className="mx-4 h-1 shrink-0 overflow-hidden rounded-full bg-white/15"><div className="h-full bg-sun-400" style={{ width: `${Math.min(100, (player.seconds / (minutes * 60)) * 100)}%` }} /></div>

        {/* Ca vung giua la mot nut: tay uot thi cham bang khuyu tay cung trung */}
        <button ref={main} onClick={playing ? player.pause : player.resume} aria-label={playing ? 'Tạm dừng' : 'Nghe tiếp'} className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 overflow-hidden px-5 text-center outline-none">
          {problem ? (
            <span className="rounded-2xl bg-white/10 p-4 text-base leading-relaxed">
              {problem === 'voice' ? 'Máy không đọc được tiếng Trung. Bạn kiểm tra âm lượng và giọng đọc tiếng Trung trong Cài đặt máy, rồi chạm để thử lại.' : 'Đã tạm dừng vì màn hình tắt hoặc bạn rời app. Chạm để nghe tiếp.'}
            </span>
          ) : view && (
            <>
              <span className={`${size} leading-tight ${hidden ? 'text-white/25' : 'text-white'}`} lang="zh-CN">{hidden ? '？' : view.hanzi}</span>
              {!hidden && view.pinyin && <span className="text-xl leading-snug text-brand-200">{view.pinyin}</span>}
              <span className="text-xl leading-snug text-white/85">{view.meaning}</span>
              <span className="h-7 text-base text-sun-200" role="status">{playing && hidden && waiting ? 'Bạn nói đi nào…' : ''}</span>
            </>
          )}
          {!playing && !problem && <span className="rounded-full bg-sun-400 px-6 py-3 text-lg text-gray-900">▶ Chạm để nghe tiếp</span>}
        </button>

        <div className="grid shrink-0 grid-cols-3 gap-2 px-4 pb-[calc(16px_+_env(safe-area-inset-bottom))] pt-2">
          <button onClick={player.again} className="h-16 whitespace-nowrap rounded-2xl bg-white/10 text-base [@media(max-width:350px)]:text-sm">🔁 Lại</button>
          <button onClick={finish} className="h-16 whitespace-nowrap rounded-2xl bg-white/10 text-base [@media(max-width:350px)]:text-sm">⏹ Kết thúc</button>
          <button onClick={player.skip} className="h-16 whitespace-nowrap rounded-2xl bg-white/10 text-base [@media(max-width:350px)]:text-sm">⏭ {mode === 'words' ? 'Từ sau' : 'Bài sau'}</button>
        </div>
      </div>
    )
  }

  if (stage === 'done') {
    const words = [...new Map(heard.filter((x) => x.word).map((x) => [x.word.id, x.word])).values()]
    const talks = heard.filter((x) => x.part)
    return (
      <div className="px-4 pt-6 text-center">
        {pet && <div className="pet-jump"><PandaPet mood="love" stage={stageIndex(pet.love)} worn={pet.worn} className="mx-auto h-40" /></div>}
        <h1 className="mt-2 text-2xl text-brand-800">Vừa làm vừa học, giỏi quá!</h1>
        <p className="mt-1 text-base text-gray-700">
          {words.length ? `Đã ôn ${words.length} từ` : `Đã nghe ${talks.length} bài`} trong {clockText(player.seconds)}{xp > 0 && ` · +${xp} XP`}
        </p>
        <button onClick={begin} className="mt-4 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">Nghe thêm {minutes} phút</button>
        <button onClick={() => setStage('setup')} className="mt-2 w-full rounded-2xl bg-white py-3 text-lg text-brand-700 shadow-sm">Xong</button>
        {words.length > 0 && <p className="mb-2 mt-5 text-sm text-gray-600">Chạm từ nào còn quên để nghe lại</p>}
        <div className="mt-3 space-y-2 pb-4 text-left">
          {words.map((w) => (
            <button key={w.id} onClick={() => speakChinese(w.hanzi)} className="flex w-full items-baseline gap-3 rounded-2xl bg-white px-4 py-3 text-left shadow-sm">
              <span className="shrink-0 text-xl text-gray-900" lang="zh-CN">{w.hanzi}</span>
              <span className="shrink-0 text-sm text-brand-700">{w.pinyin}</span>
              <span className="min-w-0 flex-1 text-right text-sm text-gray-600">{w.meaning}</span>
            </button>
          ))}
          {talks.map((t) => <p key={t.id} className="rounded-2xl bg-white px-4 py-3 text-base text-gray-800 shadow-sm">{t.title}</p>)}
        </div>
      </div>
    )
  }

  const next = parts.find((p) => p.key === loadJSON(STORY_KEY, {})[spot]) ?? parts[0]
  return (
    <div className="px-4 pt-6">
      <div className="mb-1 flex items-center gap-2">
        <BackButton />
        <h1 className="text-2xl text-brand-800">Học rảnh tay</h1>
      </div>
      <p className="mb-4 text-sm text-gray-600">Bấm một lần rồi đi rửa chén, dọn nhà. Máy tự đọc, bạn chỉ cần nghe và nói theo.</p>

      <div className="grid grid-cols-2 gap-3">
        {MODES.map((m) => (
          <button key={m.key} onClick={() => { playPop(); set({ mode: m.key }) }} aria-pressed={mode === m.key} className={`rounded-2xl border-2 bg-white p-3 text-left shadow-sm ${mode === m.key ? 'border-brand-700' : 'border-transparent'}`}>
            <span className="flex items-center justify-between text-3xl"><span aria-hidden="true">{m.icon}</span>{m.isNew && <span className="rounded-full bg-candy-600 px-2 py-0.5 text-xs text-white">Mới</span>}</span>
            <span className="mt-1 block text-lg leading-tight text-gray-900">{m.title}</span>
            <span className="mt-1 block text-xs leading-snug text-gray-600">{m.note}</span>
          </button>
        ))}
      </div>

      <button onClick={begin} className="mt-4 w-full rounded-2xl bg-brand-700 py-4 text-xl text-white shadow-md">▶ Bắt đầu nghe {minutes} phút</button>

      <Choice label="Nghe bao lâu" options={MINUTES.map((m) => ({ value: m, label: `${m} phút` }))} value={minutes} onChange={(v) => set({ minutes: v })} />
      {mode !== 'story' && <Choice label="Khoảng chờ để bạn tự nói" options={GAPS} value={gap} onChange={(v) => set({ gap: v })} />}
      {list && <Choice label="Cấp độ" options={LEVELS.slice(0, list.levels).map((l, i) => ({ value: i + 1, label: l.label }))} value={rank} onChange={setRank} />}
      <p className="mt-3 text-sm text-gray-600">
        {list
          ? `${parts.length} bài. Nghe tiếp từ: ${next.icon} ${next.name ?? next.title}`
          : learned >= 10 ? `Lấy từ ${learned} từ bạn đã học, từ hay quên được đọc trước.` : 'Bạn chưa học nhiều từ nên máy đọc 30 từ đầu của HSK1.'}
      </p>

      {!vietnamese && <p className="mt-3 rounded-2xl bg-amber-100 p-3 text-sm text-amber-800">Máy chưa có giọng đọc tiếng Việt nên app chỉ đọc tiếng Trung. Muốn nghe cả nghĩa, bạn thêm giọng Tiếng Việt trong Cài đặt máy, phần Đọc nội dung hoặc Chuyển văn bản thành giọng nói.</p>}
      <p className="mt-3 text-xs leading-relaxed text-gray-600">Để máy ở chỗ khô, tăng âm lượng và <b>đừng tắt màn hình</b> vì tắt là máy ngừng đọc. App tự giữ màn hình sáng{navigator.wakeLock ? '' : ', nhưng máy này không hỗ trợ: bạn vào Cài đặt máy chỉnh Tự động khóa thành Không bao giờ trong lúc nghe'}. Mỗi phút nghe được {XP_REWARDS.listenMinute} XP.</p>
    </div>
  )
}
