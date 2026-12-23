import { useEffect, useState } from 'react'
import { CHARS, LEVELS, REACTIONS } from '../data/magic'
import { CHAR_LIST, cast, hintFor, infoOf, isOpen, loadMagic, recipeKey, record, starsOf, unpackGarden } from '../lib/magic'
import { read } from '../lib/magicWrite'
import { playCelebrate, playCorrect, playFlip, playPop, playQuack, playWater } from '../lib/sfx'
import { speakChinese, stopSpeaking } from '../lib/tts'
import MagicPad, { Ink } from './magic/MagicPad'
import MagicScene, { Thing } from './magic/MagicScene'
import PandaPet from './PandaPet'

const FLY_MS = 480
const ENDING_MS = 1900

// Ten lop bat dau bang pet- de quy tac prefers-reduced-motion trong index.css tat duoc luon
const CSS = `
@keyframes pet-magic-ink { to { transform: translateY(-46vh) scale(.25) rotate(20deg); opacity: .2 } }
.pet-magic-ink { animation: pet-magic-ink ${FLY_MS}ms ease-in both }
@keyframes pet-magic-born { 0% { transform: scale(0) rotate(-25deg) } 65% { transform: scale(1.35) rotate(6deg) } 100% { transform: none } }
.pet-magic-born { transform-origin: 50% 80%; animation: pet-magic-born .5s ease-out }
@keyframes pet-magic-poof { from { transform: translate(-50%,-50%) scale(.3); opacity: 1 } to { transform: translate(-50%,-50%) scale(2.2); opacity: 0 } }
.pet-magic-poof { opacity: 0; animation: pet-magic-poof .7s ease-out }
@keyframes pet-magic-draw { 0% { stroke-dashoffset: 100 } 70%, 100% { stroke-dashoffset: 0 } }
.pet-magic-draw { stroke-dasharray: 100; animation: pet-magic-draw 1.4s ease-in-out infinite }
@keyframes pet-magic-arc { 50% { transform: translateY(-75%) rotate(8deg) } }
.pet-magic-arc { animation: pet-magic-arc 1.4s ease-in-out }
@keyframes pet-magic-hover { 0%, 100% { transform: translateY(-30%) } 50% { transform: translateY(-48%) } }
.pet-magic-hover { transform: translateY(-30%); animation: pet-magic-hover 2s ease-in-out infinite }
@keyframes pet-magic-rain { from { transform: translateY(-60px) } to { transform: translateY(180px); opacity: .2 } }
.pet-magic-rain { animation: pet-magic-rain .7s linear infinite }
@keyframes pet-magic-snow { from { transform: translate(0,-50px) } to { transform: translate(18px,170px); opacity: .3 } }
.pet-magic-snow { animation: pet-magic-snow 2.8s linear infinite }
@keyframes pet-magic-glow { 50% { opacity: .65 } }
.pet-magic-glow { animation: pet-magic-glow 2.4s ease-in-out infinite }
@keyframes pet-magic-ready { 50% { transform: scale(1.05) } }
.pet-magic-ready { animation: pet-magic-ready .8s ease-in-out infinite }
`

const stars = (n) => '⭐'.repeat(n) + '☆'.repeat(3 - n)

function soundOf(key) {
  if ('水雨雪冰茶鱼'.includes(key)) return playWater()
  if (key === '鸟') return playQuack()
  return playPop()
}

function Sheet({ title, onClose, children }) {
  return (
    <div className="absolute inset-0 z-30 flex flex-col justify-end bg-black/40" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} className="animate-quiz-in flex max-h-[88%] flex-col rounded-t-3xl bg-canvas pb-[env(safe-area-inset-bottom)]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-2 px-4 pt-2">
          <h3 className="min-w-0 flex-1 text-lg leading-tight text-brand-800">{title}</h3>
          <button onClick={onClose} aria-label="Đóng" className="flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">✕</button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-2">{children}</div>
      </div>
    </div>
  )
}

// Bang chu xep theo nghia: nguoi choi tim THU minh can, net chu chi hien khi da tung viet thuoc
function CharSheet({ state, onPick, onClose }) {
  return (
    <Sheet title="Bút thần biết những chữ này" onClose={onClose}>
      <p className="pb-3 text-sm text-gray-600">Chạm vào thứ bạn muốn để xem nét mẫu và tô theo. Viết không cần mẫu thì chữ được đánh dấu ✍️ ({state.wrote.length}/{CHAR_LIST.length}).</p>
      <div className="grid grid-cols-3 gap-2">
        {CHAR_LIST.map((c) => {
          const known = state.wrote.includes(c)
          return (
            <button key={c} onClick={() => onPick(c)} className={`flex min-h-24 flex-col items-center justify-center rounded-2xl p-1 text-center shadow-sm ${known ? 'bg-teal-100' : 'bg-white'}`}>
              <span className="flex h-10 items-center text-3xl leading-none"><Thing id={c} /></span>
              <span className="mt-1 text-sm leading-tight text-gray-800">{CHARS[c].meaning}</span>
              {known && <span className="text-sm leading-tight text-teal-700">✍️ {c}</span>}
            </button>
          )
        })}
      </div>
    </Sheet>
  )
}

function BookSheet({ state, onClose }) {
  const [clue, setClue] = useState(null)
  return (
    <Sheet title={`Sổ khám phá · ${state.found.length}/${REACTIONS.length}`} onClose={onClose}>
      <p className="pb-3 text-sm text-gray-600">Hai thứ gặp nhau thì thành thứ mới. Chạm ô còn tối để xem một nửa công thức.</p>
      <div className="grid grid-cols-2 gap-2">
        {REACTIONS.map((r) => {
          const id = recipeKey(r)
          const known = state.found.includes(id)
          const info = infoOf(r[2])
          return (
            <button
              key={id}
              onClick={() => { playFlip(); if (known) speakChinese(r[2]); else setClue(id) }}
              aria-label={known ? `${r[0]} cộng ${r[1]} thành ${r[2]}` : 'Công thức chưa tìm ra, chạm để xem gợi ý'}
              className={`min-h-24 rounded-2xl p-2 text-center shadow-sm ${known ? 'bg-white' : 'bg-gray-200'}`}
            >
              <span className={`flex h-9 items-center justify-center text-2xl leading-none ${known ? '' : 'opacity-60 brightness-0'}`}><Thing id={r[2]} /></span>
              {known ? (
                <>
                  <span className="mt-1 block text-base leading-tight text-gray-800">{r[0]} + {r[1]} = {r[2]}</span>
                  <span className="block text-xs text-gray-600">{info.pinyin} · {info.meaning}</span>
                </>
              ) : (
                <span className="mt-1 block text-base leading-tight text-gray-700">{clue === id ? CHARS[r[0]] ? r[0] : r[1] : '?'} + ? = ?</span>
              )}
            </button>
          )
        })}
      </div>
    </Sheet>
  )
}

// Cau tieng Trung hien chu truoc; cham de nghe va xem phien am, nghia
function ChineseLine({ line, open, onOpen, className = '' }) {
  return (
    <button onClick={() => { onOpen(); speakChinese(line[0]) }} className={`block w-full text-left ${className}`}>
      <span className="block text-lg leading-snug text-brand-800">{line[0]}</span>
      <span className="block text-sm leading-snug text-gray-600">{open ? <>{line[1]}<br />{line[2]}</> : '🔊 Chạm để nghe và xem nghĩa'}</span>
    </button>
  )
}

function Play({ level, state, stage, worn, onCommit, onNext, onExit }) {
  const [world, setWorld] = useState(() => (level ? [] : unpackGarden(state.garden)))
  const [strokes, setStrokes] = useState([])
  const [guide, setGuide] = useState(null)
  const [helped, setHelped] = useState(false) // da mo net mau tu lan viet truoc chua
  const [asking, setAsking] = useState(null) // { status, top } khi but than doc chua chac
  const [flight, setFlight] = useState(null) // { char, strokes, unaided } net muc dang bay len canh
  const [last, setLast] = useState(null) // ket qua lan viet gan nhat
  const [solved, setSolved] = useState(null)
  const [ending, setEnding] = useState(false)
  const [sheet, setSheet] = useState(null)
  const [hint, setHint] = useState(null)
  const [open, setOpen] = useState(false)
  const [poof, setPoof] = useState(0)
  const [round, setRound] = useState(0) // doi khoa canh de gau ve cho cu ngay, khong di giat lui

  useEffect(() => {
    if (!flight) return undefined
    const timer = setTimeout(() => {
      const { char, unaided } = flight
      const result = cast(world, char, level)
      const log = record(state, result, { level, char, unaided })
      setFlight(null)
      setWorld(result.world)
      setPoof((n) => n + 1)
      setOpen(false)
      setLast({ ...result, char, ...log })
      if (log.state !== state) onCommit(log.state, log.leaves, log.xp)
      if (result.kind === 'solved') {
        setSolved({ ...log, way: result.way })
        playCelebrate()
        speakChinese(level.solve[result.way][1])
      } else {
        if (log.newFind) playCorrect(3)
        else soundOf(char)
        speakChinese(result.recipe ? result.recipe[2] : char)
      }
    }, FLY_MS)
    return () => clearTimeout(timer)
  }, [flight, world, level, state, onCommit])

  // Cho xem het canh gau vuot qua roi moi hien bang ket qua
  useEffect(() => {
    if (!solved) return undefined
    const timer = setTimeout(() => setEnding(true), ENDING_MS)
    return () => clearTimeout(timer)
  }, [solved])

  const busy = Boolean(flight || solved)

  function send(char, sure) {
    playFlip()
    setAsking(null)
    setFlight({ char, strokes, unaided: sure && !helped })
    setStrokes([])
    setGuide(null)
    setHelped(false)
    setHint(null)
  }

  function submit() {
    if (busy || !strokes.length) return
    const result = read(strokes)
    if (result.status === 'sure') send(result.top[0], true)
    else {
      playPop()
      setAsking(result)
    }
  }

  function showGuide(char) {
    playPop()
    setSheet(null)
    setHint(null)
    setGuide(char)
    setHelped(true)
    setStrokes([])
  }

  function again() {
    playPop()
    setRound(round + 1)
    setWorld([])
    setSolved(null)
    setEnding(false)
    setLast(null)
    setOpen(false)
  }

  const index = level ? LEVELS.indexOf(level) : -1
  const total = level ? Object.keys(level.solve).length : 0
  const way = solved?.way ?? null
  const product = last?.recipe?.[2]
  const ways = level ? state.ways[level.key] ?? [] : []

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-1 px-3">
        <button onClick={onExit} aria-label="Về bản đồ" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600">✕</button>
        <h2 className="min-w-0 flex-1 text-base leading-tight text-brand-800">{level ? level.name : 'Vườn phép'}</h2>
        {level ? (
          <span className="shrink-0 rounded-full bg-gold-100 px-2 py-1 text-sm text-gold-700">{ways.length}/{total} cách</span>
        ) : (
          <button onClick={() => { playPop(); setWorld([]); setLast(null); onCommit({ ...state, garden: [] }) }} disabled={busy || !world.length} aria-label="Dọn sạch vườn" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl disabled:opacity-40">🧹</button>
        )}
        <button onClick={() => { playPop(); setSheet('book') }} aria-label="Sổ khám phá" className="flex h-11 shrink-0 items-center rounded-full px-2 text-base text-brand-700">📒 {state.found.length}</button>
      </div>

      <MagicScene
        key={round}
        level={level}
        world={world}
        way={way}
        move={way ? level.solve[way][0] : null}
        self={last?.kind === 'self' ? last.char : null}
        mood={last && !way ? 'open' : null}
        stage={stage}
        worn={worn}
        poof={poof}
        onTap={(key) => { speakChinese(key); if (!busy) setLast({ kind: 'look', char: key, text: 'Chạm vào chữ để nghe lại.' }) }}
      />

      {ending ? (
        <div className="animate-quiz-in flex max-h-[68%] shrink-0 flex-col px-4 pb-[calc(12px_+_env(safe-area-inset-bottom))] pt-2" role="status">
          <div className="min-h-0 flex-1 overflow-y-auto">
            <div className="flex items-center gap-3">
              <span className="shrink-0 text-4xl leading-none text-gray-800">{way}</span>
              <span className="min-w-0 text-sm text-gray-600">{infoOf(way).pinyin}<br />{infoOf(way).meaning}</span>
              <span className="ml-auto shrink-0 text-xl" aria-label={`${starsOf(state, level)} trên 3 sao`}>{stars(starsOf(state, level))}</span>
            </div>
            <ChineseLine line={level.solve[way].slice(1)} open onOpen={() => {}} className="mt-2 rounded-2xl bg-white p-3 shadow-sm" />
            <p className="pt-2 text-base leading-snug text-gray-800">
              {solved.firstPass ? 'Qua màn rồi!' : solved.newWay ? 'Bạn tìm ra cách mới!' : 'Cách này bạn tìm ra rồi.'}
              {solved.leaves > 0 && <span className="text-teal-700"> +{solved.leaves} 🍃 +{solved.xp} XP</span>}
            </p>
            <div className="flex flex-wrap gap-1.5 py-2" aria-label={`Đã tìm ${ways.length} trên ${total} cách`}>
              {Object.keys(level.solve).map((w) => (
                <span key={w} className={`flex h-8 min-w-8 items-center justify-center rounded-lg px-1 text-base ${ways.includes(w) ? 'bg-gold-100 text-gold-700' : 'border-2 border-dashed border-gray-300 text-gray-500'}`}>{ways.includes(w) ? w : '?'}</span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 gap-2 pt-1">
            {ways.length < total && <button onClick={again} className="min-h-12 flex-1 rounded-2xl bg-white px-2 text-base leading-tight text-brand-700 shadow-sm">Cách khác</button>}
            <button onClick={onNext} className="min-h-12 flex-1 rounded-2xl bg-brand-700 px-2 text-base text-white">{index + 1 < LEVELS.length ? 'Màn tiếp →' : 'Vườn phép →'}</button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex h-[5.75rem] shrink-0 items-center gap-3 overflow-y-auto bg-white px-4 py-1.5 shadow-sm" role="status">
            {hint ? (
              <>
                <p className="min-w-0 flex-1 text-base leading-snug text-gray-800">
                  💡 {hint.char ? <>Thử viết chữ “{CHARS[hint.char].meaning}” xem sao?</> : <>Thử cho “{infoOf(hint.recipe[0]).meaning}” gặp “{infoOf(hint.recipe[1]).meaning}” xem!</>}
                </p>
                <button onClick={() => showGuide(hint.char || hint.recipe.find((k) => CHARS[k]))} className="min-h-11 shrink-0 rounded-2xl bg-brand-100 px-3 text-sm text-brand-700">Xem nét</button>
              </>
            ) : last ? (
              <>
                <button onClick={() => speakChinese(product || last.char)} aria-label={`Nghe ${product || last.char}`} className="max-w-[45%] shrink-0 text-center">
                  <span className="block whitespace-nowrap text-2xl leading-tight text-brand-800">{product || last.char}</span>
                  <span className="block text-xs leading-tight text-gray-600">{infoOf(product || last.char).pinyin}<br />{infoOf(product || last.char).meaning}</span>
                </button>
                <p className="min-w-0 flex-1 text-sm leading-snug text-gray-800">
                  {last.recipe && <span className="block text-brand-700">{last.recipe[0]} + {last.recipe[1]} = {product}{last.newFind && <span className="text-teal-700"> · Mới! +1 🍃</span>}</span>}
                  {last.text || (way && <span className="text-lg text-brand-800">{level.solve[way][1]}</span>)}
                </p>
              </>
            ) : level ? (
              <ChineseLine line={level.say} open={open} onOpen={() => setOpen(true)} />
            ) : (
              <p className="text-base leading-snug text-gray-800">Viết gì hiện nấy! Cho hai thứ gặp nhau xem chuyện gì xảy ra.</p>
            )}
          </div>

          <div className="mx-auto flex w-full shrink-0 justify-center gap-2 px-3 pb-[calc(10px_+_env(safe-area-inset-bottom))] pt-2">
            <div className="relative aspect-square w-[min(60vw,15.5rem,40vh)] shrink-0">
              <MagicPad strokes={strokes} guide={guide} disabled={busy} onChange={setStrokes} />
              {!strokes.length && !guide && !busy && <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-gray-500">✍️ Viết chữ vào đây</p>}
              {guide && (
                <button onClick={() => { setGuide(null); setStrokes([]) }} className="absolute -top-1 left-1 min-h-11 text-sm" aria-label="Cất nét mẫu">
                  <span className="rounded-full bg-brand-700 px-2.5 py-1 text-white">{CHARS[guide].meaning} ✕</span>
                </button>
              )}
              {flight && (
                <svg viewBox="0 0 100 100" className="pet-magic-ink pointer-events-none absolute inset-0 z-20 h-full w-full text-gold-500" aria-hidden="true"><Ink strokes={flight.strokes} width={7} /></svg>
              )}
            </div>
            <div className="flex min-w-0 max-w-32 flex-1 flex-col gap-1.5">
              <button onClick={submit} disabled={busy || !strokes.length} className={`min-h-11 flex-1 rounded-2xl text-lg leading-tight text-white ${strokes.length ? 'bg-brand-700 pet-magic-ready' : 'bg-brand-700 opacity-50'}`}>✨<br />Hô biến</button>
              <div className="flex gap-1.5">
                <button onClick={() => { playFlip(); setStrokes(strokes.slice(0, -1)) }} disabled={busy || !strokes.length} aria-label="Bỏ nét vừa viết" className="h-11 min-w-0 flex-1 rounded-xl bg-white text-xl text-gray-700 shadow-sm disabled:opacity-50">↶</button>
                <button onClick={() => { playFlip(); setStrokes([]) }} disabled={busy || !strokes.length} aria-label="Xóa hết để viết lại" className="h-11 min-w-0 flex-1 rounded-xl bg-white text-xl text-gray-700 shadow-sm disabled:opacity-50">🗑️</button>
              </div>
              <div className="flex gap-1.5">
                <button onClick={() => { playPop(); setSheet('chars') }} disabled={busy} aria-label="Bảng chữ và nét mẫu" className="h-11 min-w-0 flex-1 rounded-xl bg-white text-xl shadow-sm">📖</button>
                <button onClick={() => { playPop(); setHint(hintFor(state, level)) }} disabled={busy} aria-label="Gợi ý" className="h-11 min-w-0 flex-1 rounded-xl bg-white text-xl shadow-sm">💡</button>
              </div>
            </div>
          </div>
        </>
      )}

      {asking && (
        <Sheet title={asking.status === 'lost' ? 'Bút thần chưa đọc ra chữ này' : 'Bạn vừa viết chữ nào?'} onClose={() => setAsking(null)}>
          <div className="flex items-center gap-3 pb-3">
            <svg viewBox="0 0 100 100" className="h-20 w-20 shrink-0 rounded-xl bg-white text-gray-800" aria-hidden="true"><Ink strokes={strokes} /></svg>
            <p className="text-sm text-gray-600">{asking.status === 'lost' ? 'Có phải một trong ba chữ này không? Nếu không, mở 📖 để xem nét mẫu nhé.' : 'Ba chữ này trông giống nhất, chọn đúng chữ của bạn nhé.'}</p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {asking.top.map((c) => <button key={c} onClick={() => send(c, false)} className="h-20 rounded-2xl bg-white text-4xl text-gray-800 shadow-sm">{c}</button>)}
          </div>
          <button onClick={() => { setAsking(null); setStrokes([]) }} className="mt-3 min-h-12 w-full rounded-2xl bg-brand-100 text-base text-brand-700">Không phải, để mình viết lại</button>
        </Sheet>
      )}
      {sheet === 'chars' && <CharSheet state={state} onPick={showGuide} onClose={() => setSheet(null)} />}
      {sheet === 'book' && <BookSheet state={state} onClose={() => setSheet(null)} />}
    </div>
  )
}

function Home({ pet, state, stage, worn, onPick, onExit }) {
  const passed = LEVELS.filter((l) => state.ways[l.key]).length
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-2 px-4 pb-1">
        <button onClick={onExit} aria-label="Thoát trò chơi" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">✕</button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg leading-tight text-brand-800">神笔熊猫 · Chữ thần</h2>
          <p className="text-xs text-gray-600">Qua {passed}/{LEVELS.length} màn · thuộc {state.wrote.length}/{CHAR_LIST.length} chữ</p>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-8">
        <div className="flex items-center gap-2 rounded-2xl bg-gold-100 p-3">
          <PandaPet stage={stage} worn={worn} className="h-28 shrink-0" />
          <p className="min-w-0 text-base leading-snug text-gold-700">{passed ? `Cây bút của ${pet.name} vẫn còn đầy mực. Viết gì tiếp đây?` : `${pet.name} nhặt được cây bút thần. Viết chữ gì, thứ đó hiện ra thật!`}</p>
        </div>
        <button onClick={() => onPick('garden')} className="mt-3 flex w-full items-center gap-3 rounded-2xl bg-teal-600 p-3 text-left text-white shadow-sm">
          <span className="text-4xl leading-none">🌈</span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg leading-tight">Vườn phép</span>
            <span className="block text-sm">Đã tìm {state.found.length}/{REACTIONS.length} phản ứng</span>
          </span>
          <span className="text-xl">→</span>
        </button>
        <h3 className="pb-2 pt-4 text-base text-gray-700">Hành trình cây bút thần</h3>
        <div className="grid grid-cols-3 gap-2">
          {LEVELS.map((l, i) => {
            const unlocked = isOpen(state, i)
            const done = state.ways[l.key]
            return (
              <button key={l.key} onClick={() => onPick(l)} disabled={!unlocked} className={`flex min-h-28 flex-col items-center justify-center rounded-2xl p-1 text-center ${!unlocked ? 'bg-gray-200 text-gray-600' : done ? 'bg-white text-gray-800 shadow-sm' : 'bg-brand-700 text-white shadow-sm'}`}>
                <span className="text-3xl leading-none">{unlocked ? l.emoji : '🔒'}</span>
                <span className="mt-1.5 text-sm leading-tight">{i + 1}. {l.name}</span>
                {done && <span className="text-xs leading-tight" aria-label={`${starsOf(state, l)} trên 3 sao`}>{stars(starsOf(state, l))}</span>}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Tro Chu than: viet tay chu nao thi thu do hien ra. saved la trang thai da luu (hoac null),
// onSave(state, leaves, xp) luu va thuong trong mot lan goi.
export default function PandaMagic({ pet, stage, worn, saved, onSave, onExit }) {
  const [state, setState] = useState(() => loadMagic(saved))
  const [view, setView] = useState(null) // null | 'garden' | mot man trong LEVELS
  useEffect(() => () => stopSpeaking(), [])

  function commit(next, leaves = 0, xp = 0) {
    setState(next)
    onSave(next, leaves, xp)
  }

  const level = view && view !== 'garden' ? view : null
  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-hidden bg-canvas pt-[calc(max(env(safe-area-inset-top),20px)_+_8px)]" role="dialog" aria-modal="true" aria-label="Chữ thần">
      <style>{CSS}</style>
      {view ? (
        <Play
          key={level?.key ?? 'garden'}
          level={level}
          state={state}
          stage={stage}
          worn={worn}
          onCommit={commit}
          onNext={() => { playPop(); setView(LEVELS[LEVELS.indexOf(level) + 1] ?? 'garden') }}
          onExit={() => { playPop(); stopSpeaking(); setView(null) }}
        />
      ) : (
        <Home pet={pet} state={state} stage={stage} worn={worn} onPick={(v) => { playPop(); setView(v) }} onExit={onExit} />
      )}
    </div>
  )
}
