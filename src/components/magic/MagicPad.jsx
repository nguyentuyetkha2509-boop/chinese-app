import { useRef } from 'react'
import { STROKES } from '../../data/magicStrokes'

const toPath = (points) => (points.length === 1 ? [points[0], points[0]] : points).map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')

export function Ink({ strokes, className = '', width = 5.5 }) {
  return strokes.map((s, i) => (
    <path key={i} d={toPath(s)} className={className} fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
  ))
}

// Khung viet tay. guide la chu dang to theo net mau: net tiep theo tu chay de thay chieu but.
export default function MagicPad({ strokes, guide, disabled, onChange }) {
  const box = useRef(null)
  const pointer = useRef(null)
  const live = useRef([])
  const model = guide ? STROKES[guide] : null

  function pointOf(e) {
    const r = box.current.getBoundingClientRect()
    return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100]
  }

  function down(e) {
    // Chi nhan ngon dau tien, tranh long ban tay cham vao thanh net thua
    if (disabled || pointer.current !== null) return
    e.preventDefault()
    pointer.current = e.pointerId
    box.current.setPointerCapture(e.pointerId)
    live.current = [...strokes, [pointOf(e)]]
    onChange(live.current)
  }

  function move(e) {
    if (e.pointerId !== pointer.current) return
    const p = pointOf(e)
    const last = live.current.at(-1)
    if (Math.hypot(p[0] - last.at(-1)[0], p[1] - last.at(-1)[1]) < 0.8) return
    live.current = [...live.current.slice(0, -1), [...last, p]]
    onChange(live.current)
  }

  function up(e) {
    if (e.pointerId === pointer.current) pointer.current = null
  }

  return (
    <svg
      ref={box}
      viewBox="0 0 100 100"
      role="img"
      aria-label={guide ? 'Khung viết chữ, đang có nét mẫu' : 'Khung viết chữ'}
      data-magic-pad
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
      style={{ touchAction: 'none', WebkitUserSelect: 'none', userSelect: 'none', WebkitTouchCallout: 'none' }}
      className="block h-full w-full cursor-crosshair rounded-2xl border-4 border-gold-400 bg-white text-gray-800"
    >
      <path d="M50 2V98M2 50H98" stroke="#fecaca" strokeWidth="0.6" strokeDasharray="3 2.5" />
      {model && (
        <g className="text-brand-200">
          <Ink strokes={model} width={7} />
          {model[strokes.length] && (
            <g className="text-brand-500">
              <path d={toPath(model[strokes.length])} pathLength="100" className="pet-magic-draw" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={model[strokes.length][0][0]} cy={model[strokes.length][0][1]} r="4" fill="currentColor" />
            </g>
          )}
        </g>
      )}
      <Ink strokes={strokes} />
    </svg>
  )
}
