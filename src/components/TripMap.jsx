import { useEffect, useMemo, useRef, useState } from 'react'
import { ADVENTURES } from '../data/adventures'
import { TRIP_MILESTONE } from '../lib/gamification'
import { tripState } from '../lib/pet'
import { playFlip, playPop } from '../lib/sfx'
import { artX, heightOf, isLeft, MAP_W, roadPath, stopAt, walkAt, walkTime } from '../lib/tripMap'
import Landmark, { Bamboo, Cactus, Fir, PandaHome, Tree } from './map/landmarks'
import PandaPet from './PandaPet'

// So noi ke tiep cho xem truoc, xa hon nua thi may che
const PREVIEW = 4

const LANDS = {
  green: ['#c4eaa6', '#d8f2bd'],
  sea: ['#a9e2f0', '#c4eaa6'],
  snow: ['#e9f4fb', '#f8fcff'],
  city: ['#dcd9ef', '#ebe8f8'],
  night: ['#5b5296', '#6d62ab'],
  sand: ['#f6d79a', '#fae6ba'],
  space: ['#2a2758', '#3a3570']
}
const LAND_OF = {
  beach: 'sea', snow: 'snow', hotspring: 'snow', harbin: 'snow', lijiang: 'green', dunhuang: 'sand', terracotta: 'sand', wuxiainn: 'sand', dragonpalace: 'sea', dragonboat: 'sea',
  nightmarket: 'night', bund: 'night', midautumn: 'night', camping: 'night', robotcity: 'night', timeshop: 'night', changan: 'night', moon: 'space', dreampost: 'space',
  airport: 'city', salesoffice: 'city', hotel: 'city', showflat: 'city', subway: 'city', office: 'city', bank: 'city', contract: 'city', housingfair: 'city', propertymgmt: 'city'
}
const landOf = (i) => LAND_OF[ADVENTURES[i]?.key] ?? 'green'

// Cay coi ven duong theo tung vung, xep theo so thu tu nen lan nao mo cung y nhu cu
function Wayside({ i, height }) {
  const { x, y } = stopAt(i, height)
  const edge = isLeft(i) ? 24 : 336
  const inner = isLeft(i) ? 172 : 188
  const land = landOf(i)
  if (land === 'space' || land === 'night') {
    return <g fill="#fff">{[[edge, -40], [inner, 22], [edge + (isLeft(i) ? 12 : -12), 40], [x + 40, -66]].map(([sx, dy], k) => <path key={k} transform={`translate(${sx} ${y + dy})`} d="M0 -5 L1.4 -1.4 L5 0 L1.4 1.4 L0 5 L-1.4 1.4 L-5 0 L-1.4 -1.4z" opacity={k % 2 ? 0.6 : 0.95} />)}{land === 'night' && <Fir x={edge} y={y + 16} s={0.9} />}</g>
  }
  const Plant = land === 'snow' ? Fir : land === 'sand' ? Cactus : i % 5 === 1 ? Bamboo : i % 3 === 0 ? Fir : Tree
  return (
    <>
      <Plant x={edge} y={y + 12} s={0.95} snow={land === 'snow' ? 'on' : undefined} />
      {i % 2 === 0 && <Plant x={edge + (isLeft(i) ? 10 : -10)} y={y + 52} s={0.7} snow={land === 'snow' ? 'on' : undefined} />}
      {land === 'green' && [[inner, 34], [inner + 10, 42], [edge, 72]].map(([fx, dy], k) => <g key={k} transform={`translate(${fx} ${y + dy})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 3} cy={Math.sin((a * Math.PI) / 180) * 3} r="2.2" fill={['#f9a8d4', '#fff', '#fca5a5'][(i + k) % 3]} />)}<circle r="1.8" fill="#ffd95e" /></g>)}
    </>
  )
}

function Stone({ i, state, height }) {
  const { x, y } = stopAt(i, height)
  const fill = state === 'done' ? '#ffd95e' : state === 'open' ? '#a855f7' : '#cfc9dc'
  return (
    <g transform={`translate(${x} ${y})`}>
      {state === 'open' && <ellipse className="pet-hint" cx="0" cy="2" rx="38" ry="23" fill="#fff" opacity="0.8" />}
      <ellipse cx="0" cy="5" rx="27" ry="16" fill="#33284a" opacity="0.35" />
      <ellipse cx="0" cy="0" rx="26" ry="15.5" fill={fill} stroke="#33284a" strokeWidth="2.2" />
      <ellipse cx="0" cy="-1" rx="19" ry="10.5" fill="#fff" opacity="0.45" />
      <text x="0" y="5" textAnchor="middle" fontSize="15" fontWeight="800" fill="#33284a">{state === 'done' || state === 'open' ? i + 1 : '🔒'}</text>
    </g>
  )
}

// at: noi gau dang dung (-1 la o nha). onArrive(trip, i) goi khi gau di toi noi.
export default function TripMap({ pet, dailyXp, stage, worn, at, onArrive, onExit }) {
  const scroller = useRef(null)
  const panda = useRef(null)
  const frame = useRef(0)
  const pos = useRef(at)
  const [going, setGoing] = useState(null)
  const [facing, setFacing] = useState(null)
  const [tip, setTip] = useState(null)
  const [away, setAway] = useState(false)

  const found = ADVENTURES.findIndex((a) => pet.trips?.[a.key] === undefined)
  const nextIndex = found === -1 ? ADVENTURES.length : found
  const lastDone = ADVENTURES.reduce((last, a, i) => (pet.trips?.[a.key] !== undefined ? i : last), -1)
  const count = Math.min(ADVENTURES.length, Math.max(nextIndex, lastDone) + 1 + PREVIEW)
  const hidden = ADVENTURES.length - count
  const doneCount = ADVENTURES.filter((a) => pet.trips?.[a.key] !== undefined).length
  const height = heightOf(count)
  const states = ADVENTURES.slice(0, count).map((_, i) => tripState(pet, i, ADVENTURES, dailyXp))

  // Dat gau thang vao trang chu khong qua state: 60 lan moi giay ma ve lai ca ban do thi giat
  function place(t, center) {
    const p = walkAt(t, height)
    const box = scroller.current
    if (!box || !panda.current) return
    const scale = box.clientWidth / MAP_W
    pos.current = t
    panda.current.style.transform = `translate(${p.x * scale}px, ${p.y * scale}px)`
    if (center) box.scrollTop = p.y * scale - box.clientHeight * 0.58
  }

  useEffect(() => {
    place(at, true)
    const fit = () => place(pos.current, true)
    window.addEventListener('resize', fit)
    return () => { window.removeEventListener('resize', fit); cancelAnimationFrame(frame.current) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  function watchPanda() {
    const box = scroller.current
    const y = (walkAt(pos.current, height).y * box.clientWidth) / MAP_W - box.scrollTop
    setAway(y < 0 || y > box.clientHeight + 40)
  }

  function pick(i) {
    const trip = ADVENTURES[i]
    const state = states[i]
    if (state !== 'done' && state !== 'open') {
      playFlip()
      setTip(state === 'tomorrow' ? `Mai mở ${trip.meaning} nhé!` : state === 'earn' ? `Học đủ ${TRIP_MILESTONE} XP hôm nay thì mở ${trip.meaning}, hoặc đợi mai nhé!` : `Đi hết các nơi phía trước mới tới ${trip.meaning}.`)
      return
    }
    // Cham lan nua khi gau dang di la muon toi ngay
    if (going === i) return arrive(i)
    if (going !== null) return
    playPop()
    setTip(null)
    const from = pos.current
    if (from === i || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return arrive(i)
    setGoing(i)
    const time = walkTime(from, i)
    let start = null
    let side = null
    const step = (now) => {
      start ??= now
      const k = Math.min(1, (now - start) / time)
      const x = walkAt(pos.current, height).x
      place(from + (i - from) * k, true)
      const look = Math.sign(Math.round((walkAt(pos.current, height).x - x) * 10))
      if (look && look !== side) { side = look; setFacing(look) }
      if (k < 1) frame.current = requestAnimationFrame(step)
      else arrive(i)
    }
    frame.current = requestAnimationFrame(step)
  }

  function arrive(i) {
    cancelAnimationFrame(frame.current)
    place(i, false)
    onArrive(ADVENTURES[i], i)
  }

  // Canh ve khong doi trong luc gau di nen chi ve mot lan
  const scenery = useMemo(() => {
    const stops = Array.from({ length: count + 1 }, (_, k) => k - 1)
    const offset = (i) => `${(stopAt(i, height).y / height) * 100}%`
    // Doan loi nho tu cua nha ra duong lon
    const home = stopAt(-1, height)
    const lane = `M${artX(-1) + 4} ${home.y + 24} Q${home.x - 30} ${home.y + 62} ${home.x} ${home.y}`
    const paws = []
    for (let t = -0.82; t < nextIndex - 1; t += 0.16) {
      const p = walkAt(t, height)
      const q = walkAt(t + 0.02, height)
      paws.push({ ...p, a: (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI + 90, k: paws.length })
    }
    return (
      <svg viewBox={`0 0 ${MAP_W} ${height}`} className="block w-full" aria-hidden="true">
        <defs><linearGradient id="trip-land" x1="0" y1="0" x2="0" y2="1">{[...stops].reverse().map((i) => <stop key={i} offset={offset(i)} stopColor={LANDS[landOf(i)][0]} />)}</linearGradient></defs>
        <rect width={MAP_W} height={height} fill="url(#trip-land)" />
        {/* Go dat tron ben duoi moi dia danh */}
        {stops.map((i) => <ellipse key={i} cx={artX(i)} cy={stopAt(i, height).y + 22} rx="92" ry="44" fill={LANDS[landOf(i)][1]} opacity="0.85" />)}
        <path d={`${lane} ${roadPath(-1, count - 1, height)}`} fill="none" stroke="#33284a" strokeWidth="35" strokeLinecap="round" opacity="0.85" />
        <path d={`${lane} ${roadPath(-1, count - 1, height)}`} fill="none" stroke="#efe3cf" strokeWidth="30" strokeLinecap="round" />
        <path d={roadPath(-1, count - 1, height)} fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="10 12" strokeLinecap="round" />
        {nextIndex > 0 && <path d={`${lane} ${roadPath(-1, nextIndex - 1, height)}`} fill="none" stroke="#ffd58a" strokeWidth="30" strokeLinecap="round" />}
        {paws.map((p) => <g key={p.k} transform={`translate(${p.x} ${p.y}) rotate(${p.a}) translate(${p.k % 2 ? 5 : -5} 0)`} fill="#b07a3c" opacity="0.75"><ellipse cx="0" cy="1.5" rx="3" ry="2.6" /><circle cx="-3" cy="-2.2" r="1.2" /><circle cx="0" cy="-3.4" r="1.2" /><circle cx="3" cy="-2.2" r="1.2" /></g>)}
        {stops.map((i) => i >= 0 && <Wayside key={i} i={i} height={height} />)}
        <g transform={`translate(${artX(-1)} ${stopAt(-1, height).y + 22})`}><PandaHome /></g>
        {ADVENTURES.slice(0, count).map((a, i) => (
          <g key={a.key}>
            <Stone i={i} state={states[i]} height={height} />
            <g transform={`translate(${artX(i)} ${stopAt(i, height).y + 22})`} opacity={i <= nextIndex || states[i] === 'done' ? 1 : 0.55}><Landmark trip={a} /></g>
          </g>
        ))}
        {hidden > 0
          ? <g fill="#fff">{[[20, 62, 62], [100, 40, 74], [190, 56, 70], [270, 38, 72], [345, 60, 62], [150, 10, 90], [300, 0, 80], [40, 0, 80]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.62} opacity="0.96" />)}</g>
          : <g transform={`translate(180 104)`}><path d="M-90 0 A90 90 0 0 1 90 0" fill="none" stroke="#ef4444" strokeWidth="9" /><path d="M-80 0 A80 80 0 0 1 80 0" fill="none" stroke="#ffd95e" strokeWidth="9" /><path d="M-70 0 A70 70 0 0 1 70 0" fill="none" stroke="#5aa9ff" strokeWidth="9" /></g>}
      </svg>
    )
  }, [count, height, hidden, nextIndex, states.join()]) // eslint-disable-line react-hooks/exhaustive-deps

  const pct = (v, all) => `${(v / all) * 100}%`
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center gap-2 px-4 pb-1">
        <button onClick={onExit} aria-label="Đóng bản đồ" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl text-gray-600">✕</button>
        <h2 className="flex-1 whitespace-nowrap text-lg text-brand-800">Bản đồ phiêu lưu</h2>
        <span className="text-sm text-gray-600">{doneCount}/{ADVENTURES.length} nơi</span>
      </div>
      <div className="relative min-h-0 flex-1">
        <div ref={scroller} onScroll={watchPanda} className="h-full overflow-y-auto overflow-x-hidden">
          <div className="relative">
            {scenery}
            <div className="pointer-events-none absolute -translate-x-1/2 rounded-full bg-white/95 px-3 py-1 text-center text-sm text-gray-800 shadow-sm" style={{ left: pct(artX(-1), MAP_W), top: pct(stopAt(-1, height).y + 28, height) }}>🏡 Nhà {pet.name}</div>
            {hidden > 0 && <p className="absolute inset-x-0 top-3 text-center text-base text-brand-700">❓ Còn {hidden} nơi sau mây</p>}
            {hidden === 0 && <p className="absolute inset-x-0 text-center text-base text-brand-800" style={{ top: pct(78, height) }}>🏁 终点<br />Đích đến</p>}
            <ol>
              {ADVENTURES.slice(0, count).map((a, i) => {
                const state = states[i]
                const shut = state !== 'done' && state !== 'open'
                return (
                  <li key={a.key}>
                    {/* Ca hang la vung cham: vua de bam vua khong phai canh trung hon da */}
                    <button onClick={() => pick(i)} aria-disabled={shut} className="absolute inset-x-0" style={{ top: pct(stopAt(i, height).y - 58, height), height: pct(130, height) }}>
                      <span className={`absolute w-[46%] ${isLeft(i) ? 'right-[3%]' : 'left-[3%]'} flex justify-center`} style={{ top: '65%' }}>
                        <span className={`max-w-full rounded-2xl px-2.5 py-1 text-center shadow-sm ${state === 'open' ? 'bg-brand-700 text-white' : shut ? 'bg-white/80 text-gray-600' : 'bg-white/95 text-gray-800'}`}>
                          <span className="block text-base leading-tight" lang="zh-CN">{a.hanzi}{a.hanzi.length < 5 && <span className="text-xs"> {state === 'done' ? `⭐${pet.trips[a.key]}` : a.level}</span>}</span>
                          <span className="block truncate text-xs leading-tight">{state === 'done' ? `${a.souvenir.emoji} ${a.meaning}` : state === 'open' ? `${a.meaning} · Đi!` : state === 'tomorrow' ? `${a.meaning} · mai mở` : a.meaning}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
            <div ref={panda} className="pointer-events-none absolute left-0 top-0 z-10 will-change-transform">
              <div className="absolute -left-10 -top-[74px] h-20 w-20">
                <div className={`h-full ${going !== null ? 'pet-walk' : ''}`}>
                  <PandaPet mood="happy" stage={stage} worn={worn} look={facing && going !== null ? { x: facing, y: 0 } : undefined} className="h-full w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
        {away && <button onClick={() => { playPop(); place(pos.current, true) }} aria-label="Tìm gấu trên bản đồ" className="absolute right-3 top-3 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-2xl shadow-lg">🐼</button>}
        {tip
          ? <button onClick={() => setTip(null)} role="status" className="animate-pop-in absolute inset-x-4 bottom-[calc(16px_+_env(safe-area-inset-bottom))] z-20 rounded-2xl bg-white p-3 text-center text-base text-gray-800 shadow-lg">{tip}</button>
          : going === null && doneCount < 3 && <p className="pointer-events-none absolute inset-x-8 bottom-[calc(12px_+_env(safe-area-inset-bottom))] z-20 rounded-full bg-white/90 px-3 py-1.5 text-center text-sm text-gray-700 shadow-sm">Chạm một nơi, {pet.name} sẽ đi tới đó</p>}
      </div>
    </div>
  )
}
