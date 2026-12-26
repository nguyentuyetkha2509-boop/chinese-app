import { BODY_SCALE, headShift } from '../lib/petShape'
import { BODY_ITEMS, HAND_ITEMS, PAL_ITEMS } from './petArt/body'
import { HEAD_ITEMS } from './petArt/head'
import { MORE_ITEMS } from './petArt/moreOutfits'
import { BACK_ITEMS, FACE_ITEMS, NECK_ITEMS } from './petArt/wear'

const INK = '#33284a'
const AHEAD = { x: 0, y: 0 }
const TINTS = { hot: '#ef4444', cold: '#38bdf8' }
const LINE = { fill: 'none', stroke: INK, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round' }

function Eyes({ mood, look }) {
  if (mood === 'love' || mood === 'eat') {
    return <path d="M66 90 q9 -12 18 0 M116 90 q9 -12 18 0" {...LINE} stroke="#fff" />
  }
  if (mood === 'sleep') return <path d="M66 87 q9 9 18 0 M116 87 q9 9 18 0" {...LINE} stroke="#fff" />
  return (
    <g className="pet-blink">
      {[76, 124].map((x) => (
        <g key={x}>
          <circle cx={x} cy="87" r="10" fill="#fff" />
          <g transform={`translate(${look.x * 3} ${look.y * 3})`}>
            <circle cx={x} cy="88" r="7.5" fill={INK} />
            <circle cx={x + 3} cy="84.5" r="3" fill="#fff" />
            <circle cx={x - 3} cy="91" r="1.6" fill="#fff" />
          </g>
        </g>
      ))}
      {mood === 'sad' && <path d="M60 64 l16 -5 M140 64 l-16 -5" {...LINE} />}
    </g>
  )
}

function Mouth({ mood }) {
  if (mood === 'eat') return <ellipse className="pet-chew" cx="100" cy="119" rx="9" ry="8" fill="#e0567a" stroke={INK} strokeWidth="3" />
  if (mood === 'open') return <ellipse cx="100" cy="121" rx="13" ry="12" fill="#e0567a" stroke={INK} strokeWidth="3" />
  if (mood === 'love') {
    return <path d="M88 113 q12 5 24 0 q-2 17 -12 17 q-10 0 -12 -17z" fill="#e0567a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
  }
  if (mood === 'sad') return <path d="M91 122 q9 -8 18 0" {...LINE} strokeWidth="3.5" />
  if (mood === 'sleep') return <circle cx="100" cy="118" r="4" fill="#e0567a" stroke={INK} strokeWidth="2.5" />
  return <path d="M88 113 q6 8 12 0 q6 8 12 0" {...LINE} strokeWidth="3.5" />
}

// Gau truc ve bang SVG de doi net mat, mac do va lon len duoc (anh tinh khong lam duoc).
// mood: happy | love | eat | open | sad | sleep. look: huong mat nhin, moi truc -1 den 1.
// tint: hot (mat do vi cay, nong) | cold (mat xanh vi lanh). stage 0-4: be thi dau to than nho.
export default function PandaPet({ mood = 'happy', stage = 0, worn = {}, dirty = false, look = AHEAD, tint = null, className = '' }) {
  const body = BODY_SCALE[stage]
  return (
    <svg viewBox="0 -8 200 232" className={className} role="img" aria-label="Gấu trúc">
      <ellipse cx="100" cy="214" rx={62 * body} ry="7" fill={INK} opacity="0.15" />
      <g className="pet-breathe">
        <g transform={`translate(100 212) scale(${body}) translate(-100 -212)`}>
          {BACK_ITEMS[worn.back] || MORE_ITEMS[worn.back]}
          {stage === 4 && !worn.back && (
            <path className="pet-cape" d="M62 138 q-34 34 -36 70 q34 -12 74 -6 q40 -6 74 6 q-2 -36 -36 -70z" fill="#dc2626" stroke="#991b1b" strokeWidth="3" />
          )}
          <ellipse cx="100" cy="168" rx="50" ry="43" fill="#fff" stroke={INK} strokeWidth="4" />
          <path d="M56 146 q44 -26 88 0 q-6 -16 -44 -18 q-38 2 -44 18z" fill={INK} />
          {BODY_ITEMS[worn.body] || MORE_ITEMS[worn.body]}
          <g className="pet-arm-l"><ellipse cx="56" cy="165" rx="14" ry="25" transform="rotate(24 56 165)" fill={INK} /></g>
          <g className={`pet-arm-r ${worn.hand ? 'pet-arm-hold' : ''}`}><ellipse cx="144" cy="165" rx="14" ry="25" transform="rotate(-24 144 165)" fill={INK} />{HAND_ITEMS[worn.hand] || MORE_ITEMS[worn.hand]}</g>
          {[68, 132].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="200" rx="22" ry="17" fill={INK} />
              <ellipse cx={x} cy="203" rx="9" ry="7" fill="#f9a8d4" />
              {[-10, 0, 10].map((d) => <circle key={d} cx={x + d} cy={d ? 192 : 189} r="3.4" fill="#f9a8d4" />)}
            </g>
          ))}
        </g>
        <g transform={`translate(0 ${headShift(stage)})`}>
          {NECK_ITEMS[worn.neck] || MORE_ITEMS[worn.neck]}
          <g className="pet-ears">
            {[50, 150].map((x) => (
              <g key={x}>
                <circle cx={x} cy="46" r="21" fill={INK} />
                <circle cx={x} cy="47" r="10" fill="#6b5a8a" />
              </g>
            ))}
          </g>
          <ellipse cx="100" cy="88" rx="66" ry="56" fill="#fff" stroke={INK} strokeWidth="4" />
          {tint && <ellipse className="animate-pop-in" cx="100" cy="88" rx="64" ry="54" fill={TINTS[tint]} opacity="0.45" />}
          <ellipse cx="74" cy="88" rx="17" ry="21" transform="rotate(24 74 88)" fill={INK} />
          <ellipse cx="126" cy="88" rx="17" ry="21" transform="rotate(-24 126 88)" fill={INK} />
          <Eyes mood={mood} look={look} />
          <ellipse cx="54" cy="110" rx="10" ry="6.5" fill="#f9a8d4" opacity="0.85" />
          <ellipse cx="146" cy="110" rx="10" ry="6.5" fill="#f9a8d4" opacity="0.85" />
          <path d="M92 103 q8 -5 16 0 q-1 8 -8 9 q-7 -1 -8 -9z" fill={INK} />
          <Mouth mood={mood} />
          {stage === 0 && !worn.head && <path d="M100 34 q-12 -16 2 -22 q-3 9 8 9 M100 34 q4 -10 13 -8" {...LINE} />}
          {stage === 4 && !worn.head && (
            <g fill="#dc2626" stroke="#991b1b" strokeWidth="2">
              <path d="M46 54 q54 -28 108 0 l3 11 q-57 -28 -114 0z" />
              <circle cx="100" cy="46" r="8" fill="#fbbf24" />
            </g>
          )}
          {FACE_ITEMS[worn.face] || MORE_ITEMS[worn.face]}
          {HEAD_ITEMS[worn.head] || MORE_ITEMS[worn.head]}
          {dirty && (
            <g fill="#a16207" opacity="0.55">
              <path d="M124 52 q12 -6 16 4 q4 10 -8 9 q-13 0 -8 -13z" />
              <path d="M58 122 q10 -4 12 4 q0 8 -9 6 q-8 -3 -3 -10z" />
              <ellipse cx="112" cy="170" rx="10" ry="6" />
            </g>
          )}
        </g>
      </g>
      {PAL_ITEMS[worn.pal] || MORE_ITEMS[worn.pal]}
    </svg>
  )
}
