import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CLOCK_MS,
  HINT_MS,
  SIZE,
  START_MS,
  comboPoints,
  comboWindow,
  createGame,
  hintIds,
  mergeTiles,
  partName,
  targetMeaning,
  timeBonus,
  triggerSpecial
} from '../lib/mergeGame'
import { playCelebrate, playNote, playPop, playScrub, playWrong } from '../lib/sfx'
import { loadJSON, saveJSON } from '../lib/storage'
import { speakChinese, stopSpeaking } from '../lib/tts'
import PandaPet from './PandaPet'
import PetGameOver from './PetGameOver'

const TICK_MS = 100
const SEEN_KEY = 'mergeSeen'
// Thang ngu cung: ghep nhanh lien tay thi nghe thanh giai dieu chu khong choi tai
const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760]
const LAYOUTS = { lr: 'trái – phải', tb: 'trên – dưới', in: 'ngoài – trong', over: 'lồng vào nhau' }
const PRAISES = [
  { from: 12, hanzi: '无敌！', pinyin: 'wúdí', meaning: 'Vô địch!' },
  { from: 8, hanzi: '太厉害了！', pinyin: 'tài lìhai le', meaning: 'Siêu quá!' },
  { from: 5, hanzi: '真棒！', pinyin: 'zhēn bàng', meaning: 'Tuyệt vời!' },
  { from: 3, hanzi: '不错！', pinyin: 'búcuò', meaning: 'Khá lắm!' },
  { from: 2, hanzi: '好！', pinyin: 'hǎo', meaning: 'Tốt!' }
]
const SPECIAL = {
  wild: { face: '万能', name: 'Ô vạn năng, ghép với mọi mảnh', look: 'border-candy-500 bg-candy-100 text-candy-700' },
  bomb: { face: '💣', name: 'Bom, chạm để nổ các ô xung quanh', look: 'border-gray-500 bg-gray-200' },
  clock: { face: '⏱️', name: 'Đồng hồ, chạm để thêm 6 giây', look: 'border-sky-500 bg-sky-100' }
}
const SPARK_COLORS = ['bg-gold-400', 'bg-candy-400', 'bg-teal-400', 'bg-sky-400', 'bg-sun-400']

// Chuyen dong rieng cua tro nay. --t la canh mot o, tinh theo ca chieu cao de bang vua iPhone SE.
const STYLE = `
.merge-board { --t: min(calc((min(100vw, 448px) - 24px) / ${SIZE}), calc((100dvh - 306px) / ${SIZE})); width: calc(var(--t) * ${SIZE}); height: calc(var(--t) * ${SIZE}); }
.merge-tile { width: var(--t); height: var(--t); transition: top .24s cubic-bezier(.4,1.5,.6,1); }
.merge-glyph { font-size: calc(var(--t) * .46); line-height: 1.1; }
.merge-glyph-sm { font-size: calc(var(--t) * .29); line-height: 1.1; }
.merge-name { font-size: 11px; line-height: 1.15; }
.merge-drop { animation: merge-drop .34s cubic-bezier(.3,1.35,.6,1) both; }
@keyframes merge-drop { from { transform: translateY(-160%); opacity: 0; } }
.merge-born { animation: merge-born .4s cubic-bezier(.3,1.6,.6,1) both; }
@keyframes merge-born { from { transform: scale(.2) rotate(-20deg); } }
.merge-hint { animation: merge-hint 1s ease-in-out infinite; }
@keyframes merge-hint { 50% { transform: translateY(-4px) rotate(3deg); } }
.merge-pop { animation: merge-pop .95s ease-out both; }
@keyframes merge-pop { 0% { transform: translate(-50%,-50%) scale(.3); opacity: 0; } 22% { transform: translate(-50%,-50%) scale(1.15); opacity: 1; } 65% { transform: translate(-50%,-62%) scale(1); opacity: 1; } 100% { transform: translate(-50%,-110%) scale(.9); opacity: 0; } }
.merge-spark { animation: merge-spark .65s ease-out both; }
@keyframes merge-spark { from { transform: translate(-50%,-50%) scale(1.2); opacity: 1; } to { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(.2); opacity: 0; } }
.merge-quake { animation: merge-quake .3s linear; }
@keyframes merge-quake { 20%, 60% { transform: translate(-4px,2px); } 40%, 80% { transform: translate(4px,-2px); } }
@media (prefers-reduced-motion: reduce) {
  .merge-spark { display: none; }
  .merge-quake, .merge-hint, .merge-drop, .merge-born { animation: none; }
  .merge-tile { transition: none; }
}
`

const cellCenter = (n) => `${((n + 0.5) / SIZE) * 100}%`

function Burst({ burst, onDone }) {
  const count = 8 + Math.min(burst.power, 10) * 2
  return (
    <div
      className="pointer-events-none absolute z-20"
      style={{ left: cellCenter(burst.col), top: cellCenter(burst.row) }}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2
        const reach = 45 + burst.power * 7 + (i % 3) * 14
        return (
          <span
            key={i}
            className={`merge-spark absolute h-3 w-3 rounded-full ${SPARK_COLORS[i % SPARK_COLORS.length]}`}
            style={{ '--dx': `${Math.cos(angle) * reach}px`, '--dy': `${Math.sin(angle) * reach}px` }}
          />
        )
      })}
      <span
        onAnimationEnd={onDone}
        className="merge-pop absolute whitespace-nowrap rounded-2xl border-4 border-gold-400 bg-white px-3 py-1 text-brand-700 shadow-lg"
        style={{ fontSize: `${Math.min(2.2 + burst.power * 0.12, 3.4)}rem`, lineHeight: 1.15 }}
      >
        {burst.text}
      </span>
    </div>
  )
}

function Tile({ tile, turn, selected, hinted, shaking, drag }) {
  const special = SPECIAL[tile.type]
  // Chi o vua sinh ra moi co hoat hinh roi/no ra; o cu truot xuong bang transition top
  const born = tile.merged ? 'merge-born' : tile.fresh === turn ? 'merge-drop' : ''
  const look = selected
    ? 'border-brand-600 bg-brand-200 text-brand-800'
    : special
      ? special.look
      : tile.merged
        ? 'border-gold-400 bg-gold-100 text-gray-800'
        : 'border-brand-200 bg-white text-gray-800'
  return (
    <button
      data-tile={tile.id}
      aria-label={special ? special.name : `Mảnh ${tile.part}, ${partName(tile.part)}`}
      aria-pressed={selected}
      className={`merge-tile absolute select-none p-0.5 ${drag ? 'pointer-events-none z-10' : ''}`}
      style={{
        left: `${(tile.col / SIZE) * 100}%`,
        top: `${(tile.row / SIZE) * 100}%`,
        transform: drag ? `translate(${drag.dx}px, ${drag.dy}px) scale(1.12)` : undefined
      }}
    >
      <span className={`block h-full w-full ${born}`}>
        <span
          className={`flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 shadow-sm ${look} ${
            shaking ? 'animate-shake' : hinted ? 'merge-hint ring-4 ring-gold-400' : ''
          }`}
        >
          {special ? (
            <span className={tile.type === 'wild' ? 'merge-glyph-sm' : 'merge-glyph'}>{special.face}</span>
          ) : (
            <>
              {/* 囗 va 口 gan giong nhau: ve khung to han len de khong nham */}
              <span lang="zh-CN" className="merge-glyph" style={tile.part === '囗' ? { transform: 'scale(1.3)' } : undefined}>
                {tile.part}
              </span>
              <span className="merge-name w-full truncate px-0.5 text-center text-gray-600">{partName(tile.part)}</span>
            </>
          )}
        </span>
      </span>
    </button>
  )
}

// Ghep chu no combo (拼字爆爆): cham hoac keo hai manh de ghep thanh chu that.
// Diem gui ve trang gau la so chu ghep duoc; diem combo chi de vui trong van.
export default function PandaMergeGame({ stage, worn, best, onAgain, onEnd }) {
  const [game, setGame] = useState(() => createGame())
  // Chup lai luc vao van de cuoi van biet chu nao la moi, du da luu ngay khi ghep
  const [seenBefore] = useState(() => new Set(loadJSON(SEEN_KEY, [])))
  const [started, setStarted] = useState(seenBefore.size > 0)
  const [over, setOver] = useState(false)
  const [selected, setSelected] = useState(null)
  const [drag, setDrag] = useState(null) // { id, dx, dy }
  const [shaking, setShaking] = useState([])
  const [bursts, setBursts] = useState([])
  const [note, setNote] = useState(null) // chu vua ghep, hoac cau nhac
  const [points, setPoints] = useState(0)
  const [combo, setCombo] = useState(0)
  const [maxCombo, setMaxCombo] = useState(0)
  const [quake, setQuake] = useState(0)
  const [view, setView] = useState({ left: START_MS, comboPct: 0, hint: false })
  const [made, setMade] = useState([]) // cac cong thuc da ghep, theo thu tu
  const clock = useRef({ left: START_MS, comboLeft: 0, comboMax: 1, idle: 0 })
  const press = useRef(null)
  const board = useRef(null)
  const shakeTimer = useRef(null)
  const burstId = useRef(0)

  const running = started && !over

  useEffect(() => {
    if (!running) return undefined
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      // Trinh duyet ghim timer khi an tab: chan moi nhip o 300ms de roi app khong bi mat gio
      const dt = Math.min(now - last, 300)
      last = now
      const c = clock.current
      c.left -= dt
      c.idle += dt
      if (c.comboLeft > 0) {
        c.comboLeft -= dt
        if (c.comboLeft <= 0) setCombo(0)
      }
      if (c.left <= 0) {
        setOver(true)
        playCelebrate()
      }
      setView({
        left: Math.max(0, c.left),
        comboPct: Math.max(0, (c.comboLeft / c.comboMax) * 100),
        hint: c.idle >= HINT_MS
      })
    }, TICK_MS)
    return () => clearInterval(id)
  }, [running])

  useEffect(
    () => () => {
      clearTimeout(shakeTimer.current)
      stopSpeaking()
    },
    []
  )

  const hinted = useMemo(() => (view.hint && running ? hintIds(game) : []), [view.hint, running, game])

  const addBurst = (at, text, power) => {
    const id = ++burstId.current
    // Giu toi da 3 vu no de may yeu khong giat khi ghep lien tay
    setBursts((list) => [...list.slice(-2), { id, col: at.col, row: at.row, text, power }])
  }
  const addTime = (ms) => {
    clock.current.left = Math.min(START_MS, clock.current.left + ms)
  }

  function fail(ids) {
    playWrong()
    setShaking(ids)
    clearTimeout(shakeTimer.current)
    shakeTimer.current = setTimeout(() => setShaking([]), 320)
    setSelected(null)
    setCombo(0)
    clock.current.comboLeft = 0
    const [a, b] = ids.map((id) => game.tiles.find((t) => t.id === id).part)
    setNote({ kind: 'miss', text: `${a} và ${b} chưa ghép được thành chữ` })
  }

  function merge(idA, idB) {
    const nextCombo = combo + 1
    // Cu 5 combo lai duoc tha mot o dac biet: co dich gan de co giu nhip
    const result = mergeTiles(game, idA, idB, { special: nextCombo % 5 === 0 })
    if (!result) {
      fail([idA, idB])
      return
    }
    const { recipe, hitTarget } = result
    const c = clock.current
    c.idle = 0
    c.comboMax = comboWindow(nextCombo)
    c.comboLeft = c.comboMax
    addTime(timeBonus(made.length))
    setView((v) => ({ ...v, hint: false }))
    setGame(result.game)
    setSelected(null)
    setCombo(nextCombo)
    setMaxCombo((m) => Math.max(m, nextCombo))
    setPoints((p) => p + comboPoints(nextCombo, hitTarget))
    setMade((list) => [...list, recipe])
    setNote({ kind: 'made', recipe, also: result.also, hitTarget, stacked: result.stacked, isNew: !seenBefore.has(recipe.char) })
    addBurst(result.at, recipe.char, nextCombo + (hitTarget ? 3 : 0))
    if (nextCombo >= 4 || hitTarget) setQuake((q) => q + 1)
    const seen = loadJSON(SEEN_KEY, [])
    if (!seen.includes(recipe.char)) saveJSON(SEEN_KEY, [...seen, recipe.char])
    const step = Math.min(nextCombo - 1, SCALE.length - 1)
    playPop()
    playNote(SCALE[step])
    if (nextCombo >= 3) playNote(SCALE[step] * 1.5)
    if (hitTarget) playNote(SCALE[step] * 2)
    speakChinese(recipe.char)
  }

  function tap(id) {
    const tile = game.tiles.find((t) => t.id === id)
    if (!tile || !running) return
    if (tile.type === 'bomb' || tile.type === 'clock') {
      const result = triggerSpecial(game, id)
      if (tile.type === 'clock') addTime(CLOCK_MS)
      clock.current.idle = 0
      // No bom khong phai ghep chu nen khong tang combo, nhung cho them thoi gian de noi tiep
      if (combo > 0) clock.current.comboLeft = clock.current.comboMax
      setView((v) => ({ ...v, hint: false }))
      setGame(result.game)
      setSelected(null)
      addBurst(result.at, tile.type === 'bomb' ? '💥' : '+6s', tile.type === 'bomb' ? 8 : 2)
      if (tile.type === 'bomb') {
        setQuake((q) => q + 1)
        playNote(98)
        playScrub()
      } else playNote(1319)
      return
    }
    if (selected === null || selected === id) {
      setSelected(selected === id ? null : id)
      playPop()
      return
    }
    merge(selected, id)
  }

  function onPointerDown(e) {
    const el = e.target.closest('[data-tile]')
    if (!el || !running || press.current) return
    press.current = { id: Number(el.dataset.tile), pointer: e.pointerId, x: e.clientX, y: e.clientY, moved: false }
    board.current.setPointerCapture(e.pointerId)
  }
  function onPointerMove(e) {
    const p = press.current
    if (!p || p.pointer !== e.pointerId) return
    const dx = e.clientX - p.x
    const dy = e.clientY - p.y
    if (!p.moved && Math.hypot(dx, dy) < 10) return
    p.moved = true
    setDrag({ id: p.id, dx, dy })
  }
  function onPointerUp(e) {
    const p = press.current
    if (!p || p.pointer !== e.pointerId) return
    press.current = null
    setDrag(null)
    if (!p.moved) {
      tap(p.id)
      return
    }
    const box = board.current.getBoundingClientRect()
    const col = Math.floor(((e.clientX - box.left) / box.width) * SIZE)
    const row = Math.floor(((e.clientY - box.top) / box.height) * SIZE)
    const from = game.tiles.find((t) => t.id === p.id)
    const to = game.tiles.find((t) => t.col === col && t.row === row)
    if (!from || !to || !running) return
    // Truot tay ngay tren mot o thi van la cham
    if (from === to) tap(from.id)
    else if ([from, to].some((t) => t.type === 'bomb' || t.type === 'clock')) return
    else merge(from.id, to.id)
  }
  function cancelPress() {
    press.current = null
    setDrag(null)
  }

  const praise = PRAISES.find((p) => combo >= p.from)
  const seconds = Math.ceil(view.left / 1000)
  const urgent = seconds <= 10
  const review = useMemo(() => {
    const unique = [...new Map(made.map((r) => [r.char, r])).values()]
    const isNew = (r) => !seenBefore.has(r.char)
    return [...unique.filter(isNew), ...unique.filter((r) => !isNew(r))]
  }, [made, seenBefore])
  const newCount = review.filter((r) => !seenBefore.has(r.char)).length

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ghép chữ"
      className={`fixed inset-0 z-40 mx-auto flex max-w-md flex-col overflow-hidden pt-[calc(max(env(safe-area-inset-top),20px)_+_4px)] transition-colors duration-500 ${
        combo >= 5 && !over ? 'bg-gradient-to-b from-gold-200 to-candy-200' : 'bg-gradient-to-b from-brand-100 to-sky-100'
      }`}
    >
      <style>{STYLE}</style>
      <div className="flex shrink-0 items-center justify-between px-4">
        <button
          onClick={() => onEnd(made.length)}
          aria-label="Thoát trò chơi"
          className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600"
        >
          ✕
        </button>
        <span className="text-base text-brand-700">
          💥 {made.length} chữ <span className="ml-2 text-gold-700">⭐ {points}</span>
        </span>
        <span className={`w-14 text-right text-lg ${urgent && !over ? 'text-red-600' : 'text-gray-700'}`} aria-label={`Còn ${seconds} giây`}>
          {seconds}s
        </span>
      </div>

      {!over && (
        <>
          <div className="mx-4 h-2 shrink-0 overflow-hidden rounded-full bg-white">
            <div
              className={`h-full rounded-full transition-all duration-200 ${urgent ? 'bg-red-500' : 'bg-teal-500'}`}
              style={{ width: `${(view.left / START_MS) * 100}%` }}
            />
          </div>

          <div className="mx-3 mt-1.5 flex h-11 shrink-0 items-center gap-2 rounded-xl bg-brand-700 px-3 text-white">
            <span className="shrink-0 text-xs text-brand-100">🎯 Tìm chữ</span>
            <span key={game.target.char} className="animate-pop-in line-clamp-2 min-w-0 flex-1 text-sm leading-tight">
              {targetMeaning(game.target)}
            </span>
            <span className="shrink-0 text-xs text-gold-200">+50</span>
          </div>

          <div className="mx-3 mt-1.5 flex h-14 shrink-0 items-center justify-center rounded-xl bg-white px-3" aria-live="polite">
            {!note && <p className="text-center text-xs text-gray-600">Chạm hoặc kéo hai mảnh vào nhau để ghép thành chữ</p>}
            {note?.kind === 'miss' && <p className="text-center text-sm text-gray-600">{note.text}</p>}
            {note?.kind === 'made' && (
              <button
                key={made.length}
                onClick={() => speakChinese(note.recipe.char)}
                className="animate-pop-in flex h-full w-full min-w-0 items-center gap-3 text-left"
              >
                <span lang="zh-CN" className="shrink-0 text-3xl text-brand-700">
                  {note.recipe.char}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm leading-tight text-gray-800">
                    <span className="text-brand-600">{note.recipe.pinyin}</span> · {note.recipe.meaning}
                  </span>
                  <span className="block truncate text-xs leading-tight text-gray-600">
                    {note.also.length > 0
                      ? `Cũng ghép được ${note.also.map((r) => `${r.char} ${r.pinyin}`).join(', ')}`
                      : note.stacked
                        ? `${note.recipe.char} còn ghép tiếp được!`
                        : `${note.recipe.a} + ${note.recipe.b}, ${LAYOUTS[note.recipe.layout]}`}
                  </span>
                </span>
                {(note.hitTarget || note.isNew) && (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${
                      note.hitTarget ? 'bg-gold-200 text-gold-700' : 'bg-teal-100 text-teal-700'
                    }`}
                  >
                    {note.hitTarget ? '🎯 Trúng' : 'Mới'}
                  </span>
                )}
              </button>
            )}
          </div>

          <Quake count={quake}>
            <div
              ref={board}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={cancelPress}
              // Ban phim va trinh doc man hinh ban ra click co detail = 0, khong qua pointer
              onClick={(e) => {
                const el = e.target.closest('[data-tile]')
                if (e.detail === 0 && el) tap(Number(el.dataset.tile))
              }}
              className="merge-board relative mx-auto touch-none"
            >
              {game.tiles.map((t) => (
                <Tile
                  key={t.id}
                  tile={t}
                  turn={game.turn}
                  selected={selected === t.id}
                  hinted={hinted.includes(t.id)}
                  shaking={shaking.includes(t.id)}
                  drag={drag?.id === t.id ? drag : null}
                />
              ))}
              {bursts.map((b) => (
                <Burst key={b.id} burst={b} onDone={() => setBursts((list) => list.filter((x) => x.id !== b.id))} />
              ))}
            </div>
          </Quake>

          <div className="flex min-h-0 flex-1 items-center justify-center gap-3 px-4 pb-[env(safe-area-inset-bottom)]">
            <div key={made.length} className={`h-full max-h-36 shrink-0 py-1 ${combo > 0 ? 'pet-jump' : ''}`}>
              <PandaPet mood={combo >= 3 ? 'love' : 'happy'} stage={stage} worn={worn} className="h-full" />
            </div>
            <div className="w-40">
              {combo >= 2 ? (
                <div key={combo} className="animate-pop-in">
                  <p className="text-xl leading-tight text-sun-700">Combo x{combo}</p>
                  <p className="truncate text-xs text-gray-700">
                    <span className="text-brand-700">{praise.hanzi}</span> {praise.meaning}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-gray-600">Ghép nhanh liên tiếp để nổ combo</p>
              )}
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-sun-500" style={{ width: `${view.comboPct}%` }} />
              </div>
            </div>
          </div>
        </>
      )}

      {!started && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/50 px-5">
          <div className="animate-pop-in w-full rounded-3xl bg-white p-5 text-center">
            <p className="text-2xl text-brand-800">拼字爆爆</p>
            <p className="text-xs text-gray-600">pīn zì bào bào · Ghép chữ nổ combo</p>
            <p className="mt-3 text-3xl text-gray-800">
              女 + 子 = <span className="text-brand-700">好</span>
            </p>
            <ul className="mt-3 space-y-1.5 text-left text-sm text-gray-700">
              <li>👆 Chạm hai mảnh, hoặc kéo mảnh này vào mảnh kia</li>
              <li>🔥 Ghép liên tiếp thật nhanh để tăng combo</li>
              <li>✨ 万能 ghép với mọi mảnh, 💣 dọn chỗ, ⏱️ thêm giờ</li>
            </ul>
            <button
              onClick={() => {
                playPop()
                setStarted(true)
              }}
              className="mt-4 w-full rounded-2xl bg-brand-700 py-3 text-lg text-white"
            >
              Bắt đầu
            </button>
          </div>
        </div>
      )}

      {over && (
        <PetGameOver
          title={`Ghép được ${made.length} chữ!`}
          record={made.length > best}
          stage={stage}
          worn={worn}
          onAgain={() => onAgain(made.length)}
          onEnd={() => onEnd(made.length)}
        >
          <p className="mt-1 text-sm text-gray-700">
            ⭐ {points} điểm · 🔥 Combo cao nhất x{maxCombo}
          </p>
          {review.length > 0 && (
            <div className="mt-4 rounded-2xl bg-white p-3 shadow-sm">
              <p className="mb-2 text-sm text-gray-600">
                {newCount > 0 ? `Có ${newCount} chữ mới gặp lần đầu. ` : ''}Chạm để nghe lại
              </p>
              <div className="grid grid-cols-2 gap-2">
                {review.map((r) => (
                  <button
                    key={r.char}
                    onClick={() => speakChinese(r.char)}
                    className={`relative rounded-xl p-2 ${seenBefore.has(r.char) ? 'bg-brand-50' : 'bg-gold-100'}`}
                  >
                    {!seenBefore.has(r.char) && (
                      <span className="absolute right-1 top-1 rounded-full bg-teal-600 px-1.5 text-xs text-white">Mới</span>
                    )}
                    <span className="block text-3xl text-gray-800">{r.char}</span>
                    <span className="block text-xs text-brand-600">
                      {r.pinyin} · {r.a} + {r.b}
                    </span>
                    <span className="block text-xs text-gray-700">{r.meaning}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </PetGameOver>
      )}
    </div>
  )
}

// Rung ca bang khi no to. Go roi gan lai lop thay vi doi key, vi doi key se dung lai toan bo o
// va lam dut hoat hinh roi.
function Quake({ count, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!count || !el) return
    el.classList.remove('merge-quake')
    // Doc kich thuoc de trinh duyet ghi nhan da go lop, neu khong hoat hinh khong chay lai
    void el.offsetWidth
    el.classList.add('merge-quake')
  }, [count])
  return (
    <div ref={ref} className="mt-1.5 shrink-0">
      {children}
    </div>
  )
}
