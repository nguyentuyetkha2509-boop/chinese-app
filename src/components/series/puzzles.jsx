import { useMemo, useState } from 'react'
import { shuffle } from '../../lib/quiz'
import { playCorrect, playPop, playWrong } from '../../lib/sfx'
import { SPOTS } from './scenes'

const SOLVED_MS = 900

// Khoa so: so nam trong cau vua nghe
export function CodeLock({ beat, onMiss, onSolved }) {
  const [typed, setTyped] = useState('')
  const [state, setState] = useState('') // '' | bad | good
  function press(d) {
    if (state) return
    playPop()
    const next = d === '⌫' ? typed.slice(0, -1) : typed + d
    setTyped(next)
    if (next.length < beat.code.length) return
    const good = next === beat.code
    setState(good ? 'good' : 'bad')
    if (good) playCorrect()
    else { playWrong(); onMiss() }
    setTimeout(() => (good ? onSolved() : (setTyped(''), setState(''))), SOLVED_MS)
  }
  return (
    <div>
      <div className={`flex items-end justify-center gap-4 ${state === 'bad' ? 'animate-shake-x' : ''}`} role="status" aria-label={`Mã đã nhập: ${typed || 'chưa có'}`}>
        {beat.hint.map((label, h) => (
          <div key={label} className="flex items-end gap-1.5">
            {[0, 1].map((k) => (
              <span key={k} className={`flex h-12 w-10 items-center justify-center rounded-xl text-2xl ${state === 'good' ? 'bg-emerald-400 text-gray-900' : state === 'bad' ? 'bg-red-400 text-gray-900' : 'bg-white text-gray-900'}`}>{typed[h * 2 + k] ?? ''}</span>
            ))}
            <span className="pb-2 text-lg text-white" lang="zh-CN">{label}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-6 gap-2">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '⌫'].map((d) => (
          <button key={d} onClick={() => press(d)} disabled={d === '⌫' && !typed} aria-label={d === '⌫' ? 'Xóa' : d} className={`h-11 rounded-xl bg-white/20 text-xl text-white active:bg-white/40 disabled:opacity-40 ${d === '⌫' ? 'col-span-2' : ''}`}>{d}</button>
        ))}
      </div>
    </div>
  )
}

// Xep cac manh chu thanh cau
export function OrderWords({ beat, onMiss, onSolved }) {
  const tiles = useMemo(() => {
    const mixed = shuffle(beat.order.map((_, i) => i))
    return mixed.every((x, i) => x === i) ? mixed.reverse() : mixed
  }, [beat])
  const [picked, setPicked] = useState([])
  const [state, setState] = useState('')
  function press(i) {
    if (state) return
    playPop()
    if (picked.includes(i)) return setPicked(picked.filter((x) => x !== i))
    const next = [...picked, i]
    setPicked(next)
    if (next.length < tiles.length) return undefined
    const good = next.every((x, k) => x === k)
    setState(good ? 'good' : 'bad')
    if (good) playCorrect()
    else { playWrong(); onMiss() }
    setTimeout(() => (good ? onSolved() : (setPicked([]), setState(''))), SOLVED_MS)
    return undefined
  }
  const tile = (i, on) => <button key={i} onClick={() => press(i)} lang="zh-CN" className={`h-12 rounded-xl px-3 text-xl text-gray-900 ${on && state === 'good' ? 'bg-emerald-400' : on && state === 'bad' ? 'bg-red-400' : 'bg-[#f3e2bd]'}`}>{beat.order[i]}</button>
  return (
    <div>
      <div className={`flex min-h-[64px] flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-white/50 p-2 ${state === 'bad' ? 'animate-shake-x' : ''}`}>{picked.map((i) => tile(i, true))}</div>
      <div className="mt-3 flex min-h-[48px] flex-wrap justify-center gap-2">{tiles.filter((i) => !picked.includes(i)).map((i) => tile(i))}</div>
    </div>
  )
}

const SPOT_NAMES = { window: 'Cửa sổ', chair: 'Ghế', table: 'Bàn', shelf: 'Kệ sách', left3: 'Nhà bên trái, ba đèn', right3: 'Nhà bên phải, ba đèn', right1: 'Nhà bên phải, một đèn', bridge: 'Cây cầu', lady1: 'Áo đỏ, túi xách', lady2: 'Áo xanh, có hoa', lady3: 'Áo đỏ, có hoa', lady4: 'Áo vàng, đội mũ', coffeeman: 'Người cầm cà phê', teaman: 'Người cầm trà', fish: 'Cá', tea: 'Ấm trà', bun: 'Đĩa thứ ba', apple: 'Táo' }

// Cham dung cho trong canh. Ve ngay trong svg cua canh de toa do luon khop du man rong hay hep.
export function FindSpot({ beat, scene, onMiss, onSolved }) {
  const [hit, setHit] = useState(null)
  function press(key) {
    if (hit) return
    setHit(key)
    const good = key === beat.find
    if (good) playCorrect()
    else { playWrong(); onMiss() }
    setTimeout(() => (good ? onSolved() : setHit(null)), SOLVED_MS)
  }
  return SPOTS[scene].map(([key, x, y, w, h], i) => {
    const color = hit !== key ? '#ffffff' : key === beat.find ? '#34d399' : '#f87171'
    return (
      <g key={key} role="button" tabIndex={0} aria-label={SPOT_NAMES[key] ?? `Cửa số ${i + 1}`} onClick={() => press(key)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && press(key)} className="cursor-pointer outline-none">
        <rect x={x} y={y} width={w} height={h} rx="16" fill={color} fillOpacity={hit === key ? 0.35 : 0.07} stroke={color} strokeWidth={hit === key ? 5 : 2.5} strokeDasharray={hit === key ? undefined : '3 9'} strokeLinecap="round" className={hit === key ? '' : 'film-twinkle'} />
      </g>
    )
  })
}
