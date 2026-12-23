import { useEffect, useMemo, useState } from 'react'
import { CASES, SEASONS } from '../data/cases'
import { shuffle } from '../lib/quiz'
import { playCelebrate, playCorrect, playFlip, playPop, playWrong } from '../lib/sfx'
import { loadJSON, saveJSON } from '../lib/storage'
import { speakChinese, stopSpeaking } from '../lib/tts'
import PandaPet from './PandaPet'
import PetScene from './PetScene'

// Vu dang do luu rieng tren may, de bi goi dien giua chung thi khong mat cong tim manh moi
const DRAFT_KEY = 'caseDraft'
const SEASON_KEY = 'caseSeason'
const FRESH = { phase: 'intro', step: 0, found: [], broken: [], asked: 0, slips: 0 }
const SPOTS = ['left-[5%] top-[12%]', 'left-[38%] top-[5%]', 'right-[6%] top-[16%]', 'left-[8%] bottom-[7%]', 'right-[5%] bottom-[8%]']
// Cap bac theo so vu da pha, moc cuoi la pha het cac mua
const RANKS = [[0, 'Thám tử tập sự'], [1, 'Thám tử nhí'], [3, 'Thám tử nhanh mắt'], [6, 'Thám tử có tiếng'], [10, 'Thám tử lừng danh'], [15, 'Cao thủ phá án'], [21, 'Bậc thầy suy luận'], [30, 'Huyền thoại phá án']]
const STEPS = [
  { key: 'search', icon: '🔍', label: 'Tìm manh mối' },
  { key: 'question', icon: '💬', label: 'Đối chất' },
  { key: 'solve', icon: '💡', label: 'Phá án' }
]

const starsFor = (slips) => (slips <= 1 ? 3 : slips <= 4 ? 2 : 1)
const starsText = (n) => '⭐'.repeat(n) + '☆'.repeat(3 - n)

// Chi hien chu Han, cham vao moi doc to va mo phien am, giong bai doc o truong
function Line({ line, big = false, className = 'text-gray-800' }) {
  const [help, setHelp] = useState(false)
  const [hanzi, pinyin, meaning] = line
  return (
    <button
      onClick={() => {
        speakChinese(hanzi)
        setHelp(!help)
      }}
      aria-expanded={help}
      className={`block w-full text-left ${className}`}
    >
      <span className={`block leading-snug ${big ? 'text-2xl' : 'text-lg'}`}>{hanzi}</span>
      {help && (
        <span className="block opacity-80">
          <span className="block text-sm">{pinyin}</span>
          <span className="block text-sm">{meaning}</span>
        </span>
      )}
    </button>
  )
}

// Doc truyen tung cau mot: cau moi hien ra thi doc to, cham de xem nghia
function Telling({ lines, step, onNext, last, children }) {
  useEffect(() => {
    speakChinese(lines[step][0])
  }, [lines, step])
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        <div key={step} className="animate-pop-in rounded-2xl bg-white p-4 shadow-sm">
          <Line line={lines[step]} big />
        </div>
        <p className="mt-2 text-center text-sm text-gray-600">Chạm vào câu để xem phiên âm và nghĩa</p>
        {children}
      </div>
      <div className="shrink-0 px-4 pb-[calc(16px_+_env(safe-area-inset-bottom))] pt-2">
        <button onClick={onNext} className="w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
          {step + 1 < lines.length ? 'Tiếp →' : last}
        </button>
      </div>
    </div>
  )
}

function ClueCard({ clue, onShow }) {
  return (
    <div className="rounded-2xl bg-white p-3 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-3xl">{clue.emoji}</span>
        <div className="min-w-0 flex-1">
          <Line line={clue.name} className="text-brand-700" />
        </div>
        {onShow && (
          <button onClick={onShow} aria-label={`Đưa ra ${clue.name[2]}`} className="shrink-0 rounded-full bg-brand-700 px-4 py-2 text-base text-white">
            出示 !
          </button>
        )}
      </div>
      <div className="mt-2 space-y-1.5 border-t border-gray-100 pt-2">
        {clue.lines.map((l) => <Line key={l[0]} line={l} />)}
      </div>
    </div>
  )
}

function Sheet({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 mx-auto flex max-w-md flex-col justify-end bg-gray-900/60" role="dialog" aria-modal="true" aria-label={title}>
      <button onClick={onClose} aria-label="Đóng" className="min-h-[12vh] flex-1" />
      <div className="animate-pop-in flex max-h-[82vh] flex-col rounded-t-3xl bg-canvas pt-3">
        <div className="flex items-center gap-2 px-4 pb-2">
          <h3 className="min-w-0 flex-1 text-lg text-brand-800">{title}</h3>
          <button onClick={onClose} className="rounded-full bg-white px-4 py-2 text-sm text-gray-700 shadow-sm">Đóng</button>
        </div>
        <div className="space-y-2 overflow-y-auto px-4 pb-[calc(16px_+_env(safe-area-inset-bottom))]">{children}</div>
      </div>
    </div>
  )
}

function Case({ data, season, stage, worn, onSolved, onExit }) {
  const [run, setRun] = useState(() => {
    const draft = loadJSON(DRAFT_KEY, null)
    return draft?.key === data.key ? draft : { ...FRESH, key: data.key }
  })
  const [clueOpen, setClueOpen] = useState(null)
  const [book, setBook] = useState(false)
  const [who, setWho] = useState(0)
  const [doubt, setDoubt] = useState(null) // vi tri cau dang bi nghi ngo
  const [reply, setReply] = useState(null) // { text, good }
  const [hint, setHint] = useState(0)
  const [tried, setTried] = useState([])
  const [won, setWon] = useState(false)
  const [result, setResult] = useState(null)
  const orders = useMemo(() => data.solve.map((q) => shuffle(q.options.map((_, i) => i))), [data])
  useEffect(() => stopSpeaking, [])

  function update(changes) {
    const next = { ...run, ...changes }
    setRun(next)
    saveJSON(DRAFT_KEY, next)
  }

  const suspect = data.suspects[who]
  const openLie = data.lies.find((l) => !run.broken.includes(`${l.suspect}${l.say}`))
  const quiz = data.solve[run.asked]
  const phaseIndex = STEPS.findIndex((s) => s.key === run.phase)
  const mood = run.phase === 'truth' || reply?.good || won ? 'love' : 'happy'

  function inspect(clue) {
    playFlip()
    speakChinese(clue.name[0])
    setClueOpen(clue)
    if (!run.found.includes(clue.key)) update({ found: [...run.found, clue.key] })
  }

  function present(clue) {
    const lie = data.lies.find((l) => l.suspect === suspect.key && l.say === doubt)
    setDoubt(null)
    if (lie?.clues.includes(clue.key)) {
      const broken = [...run.broken, `${lie.suspect}${lie.say}`]
      update({ broken })
      setReply({ line: lie.reply, good: true })
      setHint(0)
      playCorrect(broken.length)
      speakChinese(lie.reply[0])
      return
    }
    playWrong()
    update({ slips: run.slips + 1 })
    setReply({ good: false })
  }

  function askHint() {
    playPop()
    const index = data.suspects.findIndex((s) => s.key === openLie.suspect)
    setHint(Math.min(hint + 1, 2))
    setReply(null)
    if (hint < 2) update({ slips: run.slips + 1 })
    setWho(index)
  }

  function choose(i) {
    if (won || tried.includes(i)) return
    if (i !== 0) {
      playWrong()
      setTried([...tried, i])
      update({ slips: run.slips + 1 })
      return
    }
    setWon(true)
    playCorrect(run.asked + 1)
    speakChinese(quiz.options[0][0])
  }

  function nextQuestion() {
    setWon(false)
    setTried([])
    if (run.asked + 1 < data.solve.length) update({ asked: run.asked + 1 })
    else update({ phase: 'truth', step: 0 })
  }

  function finish() {
    stopSpeaking()
    const stars = starsFor(run.slips)
    saveJSON(DRAFT_KEY, null)
    setResult({ stars, ...onSolved(data.key, stars) })
    playCelebrate()
  }

  if (result) {
    return (
      <div className="flex-1 overflow-y-auto px-4 pb-8 text-center">
        <div className="pet-jump mt-10">
          <PandaPet mood="love" stage={stage} worn={worn} className="mx-auto h-[min(12rem,27vh)]" />
        </div>
        <p className="mt-2 text-2xl text-brand-800">破案了！</p>
        <p className="text-base text-gray-600">Pò àn le! Phá án rồi!</p>
        <p className="mt-2 text-3xl" aria-label={`${result.stars} trên 3 sao`}>{starsText(result.stars)}</p>
        <div className="animate-pop-in mx-auto mt-4 flex h-32 w-24 flex-col items-center justify-center rounded-2xl border-4 border-gold-200 bg-white shadow-lg">
          <span className="text-5xl text-red-600">{data.card}</span>
          <span className="mt-1 text-xs text-gray-600">{season.who}</span>
        </div>
        <p className="mt-2 text-sm text-gray-600">Bạn nhặt được tấm thẻ “{data.card}” của {season.whoMeaning}</p>
        {result.first && <p className="mt-3 text-base text-teal-700">Mang về {result.leaves} lá trúc 🎋 và {result.xp} XP</p>}
        <button onClick={onExit} className="mt-4 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">Về văn phòng</button>
      </div>
    )
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-1 px-4 pb-1">
        <button onClick={onExit} aria-label="Rời vụ án" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">✕</button>
        <div className="flex flex-1 justify-center gap-1.5">
          {phaseIndex < 0 ? (
            <h2 className="text-lg text-brand-800">{data.title[0]}</h2>
          ) : (
            STEPS.map((s, i) => (
              <span key={s.key} className={`whitespace-nowrap rounded-full px-2 py-1 text-xs ${i === phaseIndex ? 'bg-brand-700 text-white' : i < phaseIndex ? 'bg-teal-100 text-teal-700' : 'bg-gray-200 text-gray-600'}`}>
                {s.icon}{i === phaseIndex && ` ${s.label}`}
              </span>
            ))
          )}
        </div>
        {phaseIndex > 0 ? (
          <button onClick={() => { playFlip(); setBook(true) }} aria-label="Mở sổ manh mối" className="flex h-11 w-11 items-center justify-center text-3xl">📒</button>
        ) : <span className="w-11" />}
      </div>

      <div className={`relative shrink-0 overflow-hidden ${run.phase === 'search' ? 'h-[46vh]' : `h-[min(12rem,23vh)] ${phaseIndex > 0 ? '[@media(max-height:620px)]:h-[16vh]' : ''}`}`}>
        <PetScene room={data.room} />
        <div className="absolute inset-0 bg-gray-900/30" />
        {run.phase === 'search' && data.clues.map((c, i) => {
          const seen = run.found.includes(c.key)
          return (
            <button
              key={c.key}
              onClick={() => inspect(c)}
              aria-label={`${seen ? 'Xem lại' : 'Xem xét'} ${c.name[2]}`}
              className={`absolute ${SPOTS[i]} flex h-16 w-16 items-center justify-center rounded-full text-4xl shadow-lg ${seen ? 'bg-teal-100' : 'bg-white/90'}`}
            >
              <span className={seen ? '' : 'pet-bubble'}>{c.emoji}</span>
              {seen && <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-teal-500 text-sm text-white">✓</span>}
            </button>
          )
        })}
        <div className={`absolute bottom-1 ${run.phase === 'search' ? 'inset-x-0 mx-auto h-[58%] w-fit' : 'left-[8%] h-[88%]'}`}>
          <PandaPet mood={mood} stage={stage} worn={worn} look={run.phase === 'question' ? { x: 1, y: 0 } : undefined} className="h-full" />
        </div>
        {run.phase === 'question' && (
          <span key={`${who}${reply?.good}${run.slips}`} className={`absolute bottom-2 right-[12%] text-8xl [@media(max-height:620px)]:text-6xl ${reply?.good ? 'pet-shiver' : 'pet-peek'}`} aria-hidden="true">{suspect.emoji}</span>
        )}
        {(run.phase === 'intro' || run.phase === 'truth') && <span className="pet-peek absolute bottom-3 right-[14%] text-7xl" aria-hidden="true">{data.emoji}</span>}
        {run.phase === 'solve' && <span className="pet-bubble absolute right-[16%] top-[22%] text-6xl" aria-hidden="true">💡</span>}
      </div>

      {run.phase === 'intro' && (
        <Telling lines={data.intro} step={run.step} last="Bắt đầu điều tra 🔍" onNext={() => { playPop(); update(run.step + 1 < data.intro.length ? { step: run.step + 1 } : { phase: 'search' }) }} />
      )}

      {run.phase === 'search' && (
        <div className="flex min-h-0 flex-1 flex-col justify-between px-4 pb-[calc(16px_+_env(safe-area-inset-bottom))] pt-4 text-center">
          <div>
            <p className="text-lg text-gray-800">Manh mối {run.found.length}/{data.clues.length}</p>
            <p className="mt-1 text-sm text-gray-600">Chạm từng món đồ và đọc thật kỹ. Lát nữa bạn sẽ cần chúng để vạch lời nói dối.</p>
          </div>
          <button onClick={() => { playPop(); update({ phase: 'question' }) }} disabled={run.found.length < data.clues.length} className="w-full rounded-2xl bg-brand-700 py-3 text-lg text-white disabled:opacity-40">
            Gặp nghi phạm 💬
          </button>
        </div>
      )}

      {run.phase === 'question' && (
        <>
          <div className="grid shrink-0 grid-cols-3 gap-2 px-4 pt-3" role="group" aria-label="Chọn nghi phạm">
            {data.suspects.map((s, i) => (
              <button key={s.key} onClick={() => { playPop(); setWho(i); setReply(null) }} aria-pressed={i === who} aria-label={s.name[2]} className={`rounded-2xl px-1 py-1.5 text-center ${i === who ? 'bg-brand-700 text-white' : 'bg-white text-gray-700 shadow-sm'}`}>
                <span className="block truncate text-base leading-tight">{s.emoji} {s.name[0]}</span>
                <span className="block text-xs leading-tight opacity-80">{s.name[2]}</span>
              </button>
            ))}
          </div>
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-3">
            {reply && (
              <div role="status" className={`animate-pop-in rounded-2xl p-3 ${reply.good ? 'bg-teal-100 text-teal-700' : 'bg-sun-100 text-sun-700'}`}>
                {reply.good ? <><p className="text-sm">Bạn đã vạch được lời nói dối!</p><Line line={reply.line} className="mt-1 text-teal-700" /></> : <p className="text-sm">Hai điều này không mâu thuẫn. Đọc lại manh mối trong sổ 📒 nhé.</p>}
              </div>
            )}
            {hint > 0 && openLie && (
              <p className="rounded-2xl bg-gold-100 p-3 text-sm text-gray-800">
                💡 {data.suspects.find((s) => s.key === openLie.suspect).name[2]} đang nói dối{hint > 1 ? `. Xem lại “${data.clues.find((c) => c.key === openLie.clues[0]).name[0]}”.` : ' một câu. Câu nào nhỉ?'}
              </p>
            )}
            {suspect.says.map((s, i) => {
              const caught = run.broken.includes(`${suspect.key}${i}`)
              return (
                <div key={s[0]} className={`flex items-center gap-2 rounded-2xl p-3 shadow-sm ${caught ? 'bg-red-100' : 'bg-white'}`}>
                  <div className="min-w-0 flex-1">
                    <Line line={s} className={caught ? 'text-red-600 line-through' : 'text-gray-800'} />
                  </div>
                  {caught ? (
                    <span className="shrink-0 text-sm text-red-600">Nói dối</span>
                  ) : openLie && (
                    <button onClick={() => { playPop(); setReply(null); setDoubt(i) }} aria-label={`Nghi ngờ câu ${i + 1}`} className="shrink-0 rounded-full bg-sun-100 px-3 py-2 text-base text-sun-700">不对！</button>
                  )}
                </div>
              )
            })}
          </div>
          <div className="shrink-0 px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2">
            {openLie ? (
              <div className="flex items-center gap-2">
                <p className="min-w-0 flex-1 text-sm text-gray-600">Vạch lời nói dối: {run.broken.length}/{data.lies.length}. Thấy câu nào sai thì bấm 不对！</p>
                <button onClick={askHint} className="shrink-0 rounded-2xl bg-white px-4 py-3 text-sm text-brand-700 shadow-sm">💡 Gợi ý</button>
              </div>
            ) : (
              <button onClick={() => { playPop(); update({ phase: 'solve' }) }} className="w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">Mình biết rồi! Phá án 💡</button>
            )}
          </div>
        </>
      )}

      {run.phase === 'solve' && (
        <>
          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-3">
            <Line key={quiz.q[0]} line={quiz.q} big className="pb-1 text-brand-800" />
            {orders[run.asked].map((i) => {
              const [hanzi, pinyin, meaning] = quiz.options[i]
              const right = won && i === 0
              const wrong = tried.includes(i)
              return (
                <button key={hanzi} onClick={() => choose(i)} className={`block w-full rounded-2xl border-2 p-3 text-left ${right ? 'border-teal-500 bg-teal-100' : wrong ? 'border-red-300 bg-red-50' : 'border-transparent bg-white shadow-sm'}`}>
                  <span className="block text-lg leading-snug text-gray-800">{hanzi}</span>
                  {(right || wrong) && <span className="block text-sm text-gray-600">{pinyin}<br />{meaning}</span>}
                </button>
              )
            })}
            {tried.length > 0 && !won && (
              <p role="status" className="rounded-2xl bg-sun-100 p-3 text-sm text-sun-700">Chưa đúng. Xem lại “{data.clues.find((c) => c.key === quiz.clue).name[0]}” trong sổ 📒 nhé.</p>
            )}
          </div>
          {won && (
            <div className="shrink-0 px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2">
              <button onClick={nextQuestion} className="w-full rounded-2xl bg-brand-700 py-3 text-lg text-white">
                {run.asked + 1 < data.solve.length ? 'Tiếp →' : 'Sự thật là... 🎬'}
              </button>
            </div>
          )}
        </>
      )}

      {run.phase === 'truth' && (
        <Telling lines={data.truth} step={run.step} last="Khép lại vụ án 📁" onNext={() => { playPop(); if (run.step + 1 < data.truth.length) update({ step: run.step + 1 }); else finish() }} />
      )}

      {clueOpen && (
        <Sheet title="Bạn tìm thấy" onClose={() => setClueOpen(null)}>
          <ClueCard clue={clueOpen} />
          <p className="pt-1 text-center text-sm text-gray-600">Chạm vào câu để nghe, xem phiên âm và nghĩa</p>
        </Sheet>
      )}
      {(book || doubt !== null) && (
        <Sheet title={doubt !== null ? 'Manh mối nào chứng minh câu này sai?' : 'Sổ manh mối'} onClose={() => { setBook(false); setDoubt(null) }}>
          {doubt !== null && <div className="rounded-2xl bg-sun-100 p-3"><Line line={suspect.says[doubt]} className="text-sun-700" /></div>}
          {data.clues.map((c) => <ClueCard key={c.key} clue={c} onShow={doubt !== null ? () => present(c) : undefined} />)}
        </Sheet>
      )}
    </div>
  )
}

function Office({ pet, stage, worn, onPick, onExit }) {
  const [seasonKey, setSeasonKey] = useState(() => loadJSON(SEASON_KEY, SEASONS[0].key))
  const season = SEASONS.find((x) => x.key === seasonKey) || SEASONS[0]
  const solved = pet.cases ?? {}
  const total = CASES.filter((c) => solved[c.key]).length
  const done = season.cases.every((c) => solved[c.key])
  const next = season.cases.findIndex((c) => !solved[c.key])
  const draft = loadJSON(DRAFT_KEY, null)
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-2 px-4 pb-1">
        <button onClick={onExit} aria-label="Rời văn phòng thám tử" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">✕</button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg leading-tight text-brand-800">Thám tử {pet.name}</h2>
          <p className="text-xs text-gray-600">{RANKS.filter(([min]) => total >= min).pop()[1]} · {total}/{CASES.length} vụ</p>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pb-8">
        <div className="relative h-[min(13rem,28vh)] overflow-hidden">
          <PetScene room="study" />
          <div className="absolute inset-0 bg-brand-800/25" />
          <div className="absolute inset-x-0 bottom-1 mx-auto h-[88%] w-fit"><PandaPet stage={stage} worn={worn} className="h-full" /></div>
        </div>
        <div className="flex gap-2 overflow-x-auto px-4 pt-3" role="group" aria-label="Chọn mùa">
          {SEASONS.map((x) => (
            <button
              key={x.key}
              onClick={() => { playPop(); setSeasonKey(x.key); saveJSON(SEASON_KEY, x.key) }}
              aria-pressed={x === season}
              className={`shrink-0 rounded-2xl px-3 py-2 text-center ${x === season ? 'bg-brand-700 text-white' : 'bg-white text-gray-700 shadow-sm'}`}
            >
              <span className="block whitespace-nowrap text-base leading-tight">{x.emoji} {x.name}</span>
              <span className="block text-xs opacity-80">{x.level} · {x.cases.filter((c) => solved[c.key]).length}/{x.cases.length}</span>
            </button>
          ))}
        </div>
        <section className="mx-4 mt-3 rounded-2xl bg-white p-3 text-center shadow-sm">
          <p className="text-sm text-gray-600">Những tấm thẻ của {season.who} ({season.whoMeaning})</p>
          <div className="mt-2 flex justify-center gap-1.5">
            {season.cases.map((c) => (
              <span key={c.key} className={`flex h-14 w-11 items-center justify-center rounded-lg border-2 text-2xl ${solved[c.key] ? 'border-gold-200 bg-white text-red-600' : 'border-dashed border-gray-300 text-gray-400'}`}>
                {solved[c.key] ? c.card : '?'}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-600">{done ? `Bí ẩn ${season.whoMeaning} đã được giải!` : `Phá án để gom đủ thẻ và tìm ra ${season.whoMeaning} là ai`}</p>
        </section>
        <ul className="space-y-2 px-4 pt-3">
          {season.cases.map((c, i) => {
            const locked = next >= 0 && i > next
            const open = i === next
            return (
              <li key={c.key}>
                <button onClick={() => onPick(c)} disabled={locked} className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left ${open ? 'bg-brand-700 text-white shadow-sm' : locked ? 'bg-gray-100 text-gray-600' : 'bg-white text-gray-800 shadow-sm'}`}>
                  <span className="text-3xl">{locked ? '🔒' : c.emoji}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg leading-tight">{locked ? `Vụ án số ${i + 1}` : c.title[0]}</span>
                    <span className="block text-sm opacity-80">{locked ? 'Phá vụ trước để mở' : `${c.title[2]} · ${c.level}`}</span>
                  </span>
                  <span className="shrink-0 text-sm">{solved[c.key] ? starsText(solved[c.key]) : open ? (draft?.key === c.key ? 'Làm tiếp →' : 'Điều tra →') : ''}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default function PandaDetective({ pet, stage, worn, onSolved, onExit }) {
  const [data, setData] = useState(null)
  // Do nghe chi thay vao cho con trong, khong lot do nguoi choi da chon
  const dressed = { ...worn, head: worn.head || 'beret', face: worn.face || 'monocle' }
  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-hidden bg-canvas pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]" role="dialog" aria-modal="true" aria-label="Thám tử gấu">
      {data ? (
        <Case key={data.key} data={data} season={SEASONS.find((x) => x.cases.includes(data))} stage={stage} worn={dressed} onSolved={onSolved} onExit={() => { playPop(); setData(null) }} />
      ) : (
        <Office pet={pet} stage={stage} worn={dressed} onPick={(c) => { playPop(); setData(c) }} onExit={onExit} />
      )}
    </div>
  )
}
