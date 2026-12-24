import { useEffect, useRef, useState } from 'react'
import { playPop } from '../lib/sfx'
import { speakChinese } from '../lib/tts'
import { Fir, Tree } from './map/landmarks'
import ParkArt from './map/parkArt'
import PandaPet from './PandaPet'

const W = 360
const WALK_MS = 650
const BIG_TOP = 132
const BIG_STEP = 172
const SMALL_STEP = 140
const SMALL_X = [68, 180, 290]

// big: nha lon, hai ben con duong. Con lai la goc choi nhanh, ba goc mot hang.
function layout(places) {
  const big = places.filter((p) => p.big)
  const small = places.filter((p) => !p.big)
  const plaza = BIG_TOP + Math.ceil(big.length / 2) * BIG_STEP - 26
  const spots = [
    ...big.map((p, i) => ({ ...p, x: i % 2 ? 272 : 88, y: BIG_TOP + Math.floor(i / 2) * BIG_STEP, w: 168, stand: 180 })),
    ...small.map((p, i) => {
      // Hang cuoi thieu goc thi don vao giua cho can
      const row = Math.floor(i / 3)
      const alone = small.length - row * 3
      const x = alone === 1 ? 180 : SMALL_X[i % 3]
      return { ...p, x, y: plaza + 128 + row * SMALL_STEP, w: 114, stand: x }
    })
  ]
  return { spots, big, plaza, height: plaza + 128 + Math.ceil(small.length / 3) * SMALL_STEP - 10 }
}

// Khu vui choi: moi tro la mot cong trinh, cham vao thi gau chay toi roi moi mo tro.
// places: [{ key, big, hanzi, meaning, note, hot, run }]
export default function PandaPark({ pet, stage, worn, places, leavesLeft, notice, onNoticeEnd, onExit }) {
  const { spots, big, plaza, height } = layout(places)
  const [at, setAt] = useState(null)
  const [going, setGoing] = useState(false)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const noticeEnd = useRef(onNoticeEnd)
  noticeEnd.current = onNoticeEnd
  useEffect(() => {
    if (!notice) return undefined
    const t = setTimeout(() => noticeEnd.current(), 3500)
    return () => clearTimeout(t)
  }, [notice])

  const here = spots.find((s) => s.key === at)
  const panda = here ? { x: here.stand, y: here.y + (here.big ? 24 : 8) } : { x: 180, y: 112 }

  function enter(spot) {
    if (going) return
    playPop()
    speakChinese(spot.hanzi)
    const still = at === spot.key || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setAt(spot.key)
    if (still) return spot.run()
    setGoing(true)
    timer.current = setTimeout(() => { setGoing(false); spot.run() }, WALK_MS + 80)
  }

  const pct = (v, all) => `${(v / all) * 100}%`
  const rows = Math.ceil(big.length / 2)
  return (
    <div className="fixed inset-0 z-40 mx-auto flex max-w-md flex-col bg-canvas pt-[calc(max(env(safe-area-inset-top),20px)_+_4px)]" role="dialog" aria-modal="true" aria-label="Khu vui chơi">
      <div className="flex shrink-0 items-center gap-2 px-4 pb-1">
        <button onClick={onExit} aria-label={`Về nhà với ${pet.name}`} className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-2xl text-gray-600">←</button>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg leading-tight text-brand-800">Khu vui chơi</h2>
          <p className="truncate text-xs text-gray-600">{leavesLeft > 0 ? `Hôm nay còn ${leavesLeft} lá để nhặt` : 'Đã nhặt đủ lá, chơi cho vui'}</p>
        </div>
      </div>
      <div className="relative z-20 h-0">
        {notice && <p role="status" className="animate-pop-in pointer-events-none absolute inset-x-4 top-2 rounded-2xl bg-sun-100 p-3 text-center text-base text-gray-800 shadow-lg">{notice}</p>}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden bg-[#c4eaa6]">
        <div className="relative pb-[env(safe-area-inset-bottom)]">
          <svg viewBox={`0 0 ${W} ${height}`} className="block w-full" aria-hidden="true">
            <defs><linearGradient id="park-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#aee0ff" /><stop offset="1" stopColor="#c4eaa6" /></linearGradient></defs>
            <rect width={W} height={height} fill="#c4eaa6" />
            <rect width={W} height="84" fill="url(#park-sky)" />
            {spots.map((s) => <ellipse key={s.key} cx={s.x} cy={s.y + 6} rx={s.big ? 82 : 52} ry={s.big ? 40 : 34} fill="#d8f2bd" />)}
            {/* Duong chinh va loi re vao tung nha, ket thuc o san choi */}
            {[['#33284a', 36, 24], ['#f3e6cf', 31, 19]].map(([c, w, w2]) => (
              <g key={c} fill="none" stroke={c} strokeLinecap="round">
                {Array.from({ length: rows }, (_, r) => <path key={r} d={`M88 ${BIG_TOP + r * BIG_STEP + 12} Q180 ${BIG_TOP + r * BIG_STEP + 34} 272 ${BIG_TOP + r * BIG_STEP + 12}`} strokeWidth={w2} />)}
                <path d={`M180 62 V${plaza + 40}`} strokeWidth={w} />
              </g>
            ))}
            <rect x="10" y={plaza + 18} width={W - 20} height={height - plaza - 30} rx="28" fill="#fdeccb" stroke="#33284a" strokeWidth="2.5" />
            <rect x="17" y={plaza + 25} width={W - 34} height={height - plaza - 44} rx="23" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="9 9" />
            <rect x="166" y={plaza + 12} width="28" height="14" fill="#f3e6cf" />
            {/* Cong chao */}
            <g stroke="#33284a" strokeWidth="2.2" strokeLinejoin="round"><rect x="98" y="16" width="12" height="54" fill="#6cc070" /><rect x="250" y="16" width="12" height="54" fill="#6cc070" /><path d="M86 12 Q180 -10 274 12 V38 Q180 16 86 38z" fill="#ef4444" /></g>
            <text x="180" y="25" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">熊猫乐园</text>
            <Tree x={30} y={62} s={1.1} /><Fir x={332} y={62} s={1.1} />
            {Array.from({ length: rows - 1 }, (_, r) => <g key={r}><Tree x={14} y={BIG_TOP + r * BIG_STEP + 78} s={0.75} c="#7cc46a" /><Fir x={347} y={BIG_TOP + r * BIG_STEP + 80} s={0.75} /></g>)}
            {spots.map((s) => <g key={s.key} transform={`translate(${s.x} ${s.y})`}><ParkArt name={s.key} /></g>)}
            <g transform={`translate(180 ${plaza + 42})`}><rect x="-78" y="-14" width="156" height="27" rx="13" fill="#ffd95e" stroke="#33284a" strokeWidth="2" /><text x="0" y="5" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#33284a">玩一玩 · Chơi nhanh</text></g>
          </svg>

          <div className="pointer-events-none absolute z-10 h-16 w-16 -translate-x-1/2 -translate-y-full ease-in-out" style={{ left: pct(panda.x, W), top: pct(panda.y, height), transition: `left ${WALK_MS}ms, top ${WALK_MS}ms` }}>
            <div className={`h-full ${going ? 'pet-walk' : ''}`}><PandaPet mood={going ? 'love' : 'happy'} stage={stage} worn={worn} className="h-full w-full" /></div>
          </div>

          {spots.map((s) => (
            <button key={s.key} onClick={() => enter(s)} className="absolute -translate-x-1/2 transition active:scale-95" style={{ left: pct(s.x, W), top: pct(s.y - (s.big ? 90 : 66), height), width: pct(s.w, W), height: pct(s.big ? 150 : 124, height) }}>
              {/* Nhan bat dau ngay duoi chan nha */}
              <span className="absolute inset-x-0 flex justify-center" style={{ top: s.big ? '63%' : '56%' }}>
                <span className="relative max-w-full rounded-2xl bg-white/95 px-2.5 py-1 text-center shadow-sm">
                  <span className="block whitespace-nowrap text-base leading-tight text-gray-800" lang="zh-CN">{s.hanzi}</span>
                  <span className="block whitespace-nowrap text-xs leading-tight text-gray-700">{s.meaning}</span>
                  {s.note && <span className="block whitespace-nowrap text-xs leading-tight text-teal-700">{s.note}</span>}
                  {s.hot && <span className="pet-bubble absolute -right-2 -top-3 flex h-6 w-6 items-center justify-center rounded-full bg-candy-600 text-sm text-white">!</span>}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
