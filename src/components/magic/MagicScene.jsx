import { infoOf } from '../../lib/magic'
import PandaPet from '../PandaPet'

const SKY_X = [36, 60, 84]
const GROUND_X = [41, 57, 73, 89]
const SCALE = { '-2': 0.4, '-1': 0.65, 0: 1, 1: 1.5, 2: 2 }

// Vai thu khong co emoji dung y, hoac emoji xau (🌉 la anh dem), nen ve tay
const ART = {
  桥: (
    <svg viewBox="0 0 120 60" className="h-[1.3em] w-[2.6em]">
      <path d="M4 44Q60 -8 116 44" fill="none" stroke="#92400e" strokeWidth="5" />
      <path d="M4 56Q60 6 116 56L116 46Q60 -4 4 46Z" fill="#f59e0b" stroke="#92400e" strokeWidth="3" />
      {[22, 41, 60, 79, 98].map((x) => <path key={x} d={`M${x} ${x === 60 ? 32 : x === 41 || x === 79 ? 36 : 46}V${x === 60 ? 14 : x === 41 || x === 79 ? 18 : 28}`} stroke="#92400e" strokeWidth="4" />)}
    </svg>
  ),
  水: (
    <svg viewBox="0 0 100 60" className="h-[1.1em] w-[1.8em]">
      <ellipse cx="50" cy="44" rx="46" ry="13" fill="#60a5fa" stroke="#2563eb" strokeWidth="3" />
      <path d="M24 42q8 -5 16 0t16 0M52 50q7 -4 14 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <path d="M50 4q-11 15 0 20q11 -5 0 -20z" fill="#60a5fa" stroke="#2563eb" strokeWidth="3" />
    </svg>
  ),
  土: (
    <svg viewBox="0 0 100 60" className="h-[1.1em] w-[1.8em]">
      <path d="M4 56Q22 14 50 12Q80 14 96 56Z" fill="#a16207" stroke="#713f12" strokeWidth="3" />
      <path d="M32 38h6M54 28h7M62 46h6" stroke="#713f12" strokeWidth="4" strokeLinecap="round" />
    </svg>
  ),
  泥: (
    <svg viewBox="0 0 100 60" className="h-[1.1em] w-[1.8em]">
      <ellipse cx="50" cy="40" rx="46" ry="17" fill="#92400e" stroke="#5b2c0a" strokeWidth="3" />
      <circle cx="34" cy="36" r="5" fill="#b45309" /><circle cx="60" cy="42" r="7" fill="#b45309" /><path d="M72 18q-6 9 0 12q6 -3 0 -12z" fill="#92400e" />
    </svg>
  )
}

export function Thing({ id }) {
  return ART[id] || <span className="whitespace-nowrap">{infoOf(id).emoji}</span>
}

const T = ({ x, y, size, children, className }) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" className={className}>{children}</text>
)

// Tro ngai cua tung man. way la loi giai vua dung (null khi chua qua) de canh doi theo dung cach do.
const OBSTACLES = {
  river: (way) => (
    <g>
      <path d="M112 172Q124 206 104 240H262Q246 206 252 172Z" fill={way === '冰' ? '#e0f2fe' : way === '土' ? '#c79a5b' : '#60a5fa'} />
      {way !== '冰' && way !== '土' && <path d="M130 190q10 -6 20 0t20 0M176 212q10 -6 20 0t20 0M128 228q10 -6 20 0" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />}
      {way === '冰' && <path d="M140 186l20 14M190 194l26 -8M150 226l24 -8" stroke="#93c5fd" strokeWidth="3" />}
    </g>
  ),
  hungry: (way) => !way && (
    <g className="pet-bubble" style={{ transformOrigin: '170px 60px' }}>
      <circle cx="118" cy="112" r="5" fill="#fff" /><circle cx="130" cy="98" r="8" fill="#fff" />
      <ellipse cx="180" cy="64" rx="50" ry="30" fill="#fff" />
      <T x={180} y={76} size={34}>🍽️</T>
    </g>
  ),
  cave: () => (
    <g fill="#2a2138">
      <path d="M0 0H360V34L330 70L306 30L270 58L240 26L200 62L166 28L130 66L96 30L58 60L30 28L0 56Z" />
      <path d="M190 240L204 176L220 240ZM290 240L302 190L318 240Z" />
    </g>
  ),
  fire: (way) => (!way || ['桥', '飞', '大', '小'].includes(way)) && (
    <g transform={way === '小' ? 'translate(120 134) scale(0.35)' : undefined}>
      {[[140, 214, 62], [184, 222, 86], [230, 214, 62]].map(([x, y, s]) => <T key={x} x={x} y={y} size={s} className="pet-hint">🔥</T>)}
    </g>
  ),
  wall: (way) => (
    <g transform={way === '小' ? 'translate(0 160) scale(1 0.28)' : undefined}>
      <rect x="150" y="50" width="62" height="172" fill="#fb923c" stroke="#9a3412" strokeWidth="3" />
      {[0, 1, 2, 3, 4, 5, 6].map((r) => (
        <path key={r} d={`M150 ${74 + r * 24}H212M${r % 2 ? 166 : 181} ${50 + r * 24}v24${r % 2 ? 'M196 ' + (50 + r * 24) + 'v24' : ''}`} stroke="#9a3412" strokeWidth="2.5" fill="none" />
      ))}
    </g>
  ),
  tiger: (way) => !['肉', '大', '火', '龙'].includes(way) && (
    <g>
      <T x={186} y={206} size={way === '小' ? 34 : 78}>{way === '小' ? '🐱' : '🐯'}</T>
      {!way && <T x={234} y={140} size={30} className="pet-hint">💢</T>}
      {way === '床' && <T x={234} y={140} size={30} className="pet-hint">💤</T>}
      {['猫', '茶'].includes(way) && <T x={234} y={140} size={30}>❤️</T>}
    </g>
  ),
  desert: (way) => (
    <g>
      {!['云', '月', '雨', '雪'].includes(way) && <T x={296} y={way === '小' ? 44 : 78} size={way === '小' ? 22 : 74} className="pet-magic-glow">☀️</T>}
      <T x={318} y={196} size={44}>🌵</T>
    </g>
  ),
  far: () => (
    <g>
      <path d="M40 240Q190 224 232 196T300 160L306 161Q276 178 262 200T170 240Z" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
      <T x={312} y={162} size={30}>🏠</T>
    </g>
  ),
  sleep: () => <T x={318} y={60} size={24} className="pet-twinkle">✨</T>,
  sad: (way) => (
    <g>
      <g transform={way === '飞' ? 'translate(0 -76)' : undefined}><T x={200} y={204} size={66}>🐰</T>{way === '飞' && <T x={240} y={150} size={34}>🎈</T>}</g>
      {way ? <T x={248} y={140} size={30} className="pet-bubble">💕</T> : <T x={228} y={184} size={22} className="pet-hint">💧</T>}
    </g>
  ),
  moon: (way) => (
    <g>
      {[230, 300].map((x) => (
        <g key={x}><path d={`M${x - 36} 152L${x} 124L${x + 36} 152Z`} fill="#7f1d1d" /><rect x={x - 26} y="152" width="52" height="38" fill={way ? '#fde68a' : '#3f3a63'} /></g>
      ))}
      {way === '风' && <circle cx="280" cy="56" r="34" fill="#fef9c3" className="pet-magic-glow" />}
      {way === '火' && <><T x={210} y={70} size={56} className="pet-hint">🎆</T><T x={300} y={84} size={48} className="pet-twinkle">🎇</T></>}
      {!way && <T x={280} y={70} size={56}>☁️</T>}
    </g>
  )
}

// [troi, dat]
const COLORS = {
  garden: ['#bae6fd', '#86efac'], river: ['#bae6fd', '#86efac'], hungry: ['#fde68a', '#a7d98a'], cave: ['#574a72', '#3b2f55'], fire: ['#fed7aa', '#8a6d4b'],
  rain: ['#94a3b8', '#7fae7d'], wall: ['#bae6fd', '#a7d98a'], tiger: ['#a7f3d0', '#5fae74'], desert: ['#fed7aa', '#f2c46d'], snow: ['#cbd5e1', '#f8fafc'],
  far: ['#bae6fd', '#a7d98a'], sleep: ['#312e81', '#3b5b6b'], sad: ['#ddd6fe', '#a7d98a'], moon: ['#1e1b4b', '#3b4a6b']
}
const NIGHT = ['#312e81', '#3f6b63']

const WET = ['雨', '雷雨']
const TIRED = { rain: 1, desert: 1, snow: 1, sleep: 1, hungry: 1 }
const INDOOR_RAIN = ['伞', '木', '车', '门', '山']

function Weather({ kind }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          style={{ left: `${(i * 37) % 100}%`, top: `${(i * 23) % 70}%`, animationDelay: `${-(i * 0.17) % 1.2}s` }}
          className={kind === 'rain' ? 'pet-magic-rain absolute h-6 w-1 rounded bg-sky-500' : 'pet-magic-snow absolute h-2 w-2 rounded-full bg-white shadow-sm'}
        />
      ))}
    </div>
  )
}

// way: loi giai vua dung, move: cach gau di qua. self: phep dang ap len chinh con gau.
export default function MagicScene({ level, world, way, move, self, mood, stage, worn, poof, onTap }) {
  const has = (keys) => world.some((x) => keys.includes(x.key))
  const key = level?.key ?? 'garden'
  const night = !level && has(['月']) && !has(['日', '明亮'])
  const [sky, ground] = night ? NIGHT : key === 'snow' && way === '春天' ? COLORS.garden : COLORS[key]
  const raining = has(WET) || (key === 'rain' && (!way || INDOOR_RAIN.includes(way)))
  const snowing = has(['雪']) || (key === 'snow' && way !== '春天')
  const crossed = way && move !== 'stay'
  const scale = move === 'big' || self === '大' ? 1.7 : move === 'small' || self === '小' ? 0.45 : 1
  const left = crossed ? 80 : 13
  const face = way ? (key === 'sleep' ? 'sleep' : 'love') : mood || (TIRED[key] || level ? 'sad' : 'happy')

  return (
    <div className="relative min-h-0 flex-1 overflow-hidden" style={{ backgroundColor: sky }}>
      <svg viewBox="0 0 360 240" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path d="M0 176Q90 162 180 172T360 168V240H0Z" fill={ground} />
        {(night || key === 'sleep' || key === 'moon') && [[24, 30], [80, 60], [140, 24], [206, 52], [262, 22], [338, 40]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#fff" className="pet-twinkle" />)}
        {OBSTACLES[key]?.(way)}
      </svg>
      {(has(['日', '明亮', '电灯', '灯']) || (key === 'cave' && way)) && <div className="pet-magic-glow absolute inset-0" style={{ background: 'radial-gradient(circle at 60% 20%, rgba(254,240,138,.75), transparent 65%)' }} />}
      {raining && <Weather kind="rain" />}
      {snowing && <Weather kind="snow" />}

      <div
        className={`absolute bottom-[6%] h-[52%] ${way && move === 'fly' ? 'pet-magic-arc' : crossed ? 'pet-walk' : way ? 'pet-jump' : ''} ${self === '飞' ? 'pet-magic-hover' : ''}`}
        style={{ left: `${left}%`, transition: 'left 1.4s ease-in-out' }}
      >
        <div className="h-full" style={{ transform: `translateX(-50%) scale(${scale})`, transformOrigin: '50% 100%', transition: 'transform .5s' }}>
          <PandaPet mood={face} stage={stage} worn={worn} tint={way ? null : key === 'desert' ? 'hot' : key === 'snow' ? 'cold' : null} className="h-full" />
        </div>
      </div>
      {key === 'cave' && !way && <div className="pointer-events-none absolute inset-0 bg-black/60" />}

      {world.map((x, i) => {
        // Lua da duoc dap thi ngon lua nguoi choi viet them cung phai tat theo
        if (key === 'fire' && way && ['火', '大火'].includes(x.key)) return null
        const at = infoOf(x.key).at
        // Vat vua giai duoc man dung ngay cho tro ngai, cho thay ro no lam duoc viec
        const hero = way && i === world.length - 1 && level.solve[x.key]
        const cover = hero && x.key === '伞' // o thi phai che tren dau gau
        const px = cover ? 17 : hero ? (move === 'stay' ? 34 : 52) : (at === 'sky' ? SKY_X : GROUND_X)[x.slot]
        return (
          <button
            key={x.id}
            onClick={() => onTap(x.key)}
            aria-label={`Xem chữ ${x.key}`}
            style={{ left: `${px}%`, [at === 'sky' ? 'top' : 'bottom']: at === 'sky' ? '6%' : cover ? '46%' : '5%' }}
            className="absolute flex min-h-11 min-w-11 -translate-x-1/2 items-end justify-center text-[clamp(2.3rem,6.5vh,3.4rem)] leading-none"
          >
            <span style={{ transform: `scale(${SCALE[x.size] * (hero ? 1.35 : 1)})`, transformOrigin: at === 'sky' ? '50% 0' : '50% 100%', transition: 'transform .4s' }} className="block">
              <span className={`flex items-end ${at === 'sky' ? (x.fly ? 'pet-bubble' : 'pet-sway') : x.fly ? 'pet-magic-hover' : ''}`}>
                <span className="pet-magic-born flex"><Thing id={x.key} /></span>
                {x.fly && <span className="-ml-2 self-start text-2xl">🎈</span>}
              </span>
            </span>
          </button>
        )
      })}
      {poof > 0 && <span key={poof} aria-hidden="true" className="pet-magic-poof pointer-events-none absolute left-1/2 top-1/2 text-7xl">✨</span>}
    </div>
  )
}
