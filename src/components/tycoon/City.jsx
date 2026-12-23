import { BUILDINGS } from '../../data/tycoon'
import { costOf } from '../../lib/tycoon'

const INK = '#33284a'
const EDGE = { stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' }
const THIN = { stroke: INK, strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' }

// Tam x, mat dat y, be rong o dat tren khung 360 x 334. Ben tren la Pho Dong, ben duoi la Pho Tay.
const LOTS = {
  mall: [46, 150, 80], tv: [132, 150, 74], tower: [218, 150, 72], hotel: [308, 150, 88],
  bund: [62, 252, 112], office: [180, 252, 88], school: [298, 252, 108],
  home: [50, 318, 92], shop: [138, 318, 70], park: [222, 318, 86], metro: [314, 318, 84]
}
const SKIES = [
  ['#8ed0ff', '#e6f6ff'],
  ['#f59f7d', '#ffe3c2'],
  ['#1b1f4b', '#5a4a99']
]
const VIEW_W = 360
const VIEW_H = 334

function Windows({ x, y, cols, rows, dx = 9, dy = 10, w = 5, h = 6, night, fill = '#d7ecff' }) {
  return Array.from({ length: cols * rows }, (_, i) => (
    <rect key={i} x={x + (i % cols) * dx} y={y + Math.floor(i / cols) * dy} width={w} height={h} rx="1" fill={night ? (i % 4 === 1 ? '#5b5488' : '#ffd968') : fill} />
  ))
}

const Tree = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-1.5" y="-8" width="3" height="8" fill="#8a5a3c" />
    <circle cx="0" cy="-14" r="8" fill="#4caf6e" {...THIN} />
  </g>
)

// Moi hinh ve quanh goc (0,0) o giua day nha, y am la len cao; lv lon dan thi them tang, them khoi
const ART = {
  mall: (lv, n) => {
    const h = [0, 34, 56, 78][lv]
    return (
      <>
        {lv > 1 && <><rect x="-32" y={-h} width="24" height={h} rx="3" fill="#8ec5f4" {...EDGE} /><Windows x={-28} y={-h + 7} cols={2} rows={Math.floor((h - 34) / 10)} dx={9} night={n} fill="#e4f4ff" /></>}
        {lv > 2 && <><path d={`M8 0 V${-h - 14} L30 ${-h - 4} V0z`} fill="#6fb1ea" {...EDGE} /><Windows x={12} y={-h + 4} cols={2} rows={4} night={n} fill="#e4f4ff" /></>}
        <rect x="-36" y="-32" width="72" height="32" rx="4" fill="#f9a8d4" {...EDGE} />
        <rect x="-30" y="-20" width="60" height="20" fill={n ? '#ffe08a' : '#fff'} {...THIN} />
        <path d="M-10 0 V-14 H10 V0 M0 0 V-14" fill="none" {...THIN} />
        <text x="0" y="-22.5" textAnchor="middle" fontSize="8" fontWeight="800" fill={INK}>商场</text>
      </>
    )
  },
  tv: (lv, n) => {
    const top = [0, 58, 92, 124][lv]
    const ball = n ? '#ff7ab8' : '#f06ba8'
    return (
      <>
        <path d={`M-16 0 L-3 ${-top * 0.45} M16 0 L3 ${-top * 0.45}`} fill="none" stroke={INK} strokeWidth="4" />
        <rect x="-4" y={-top * 0.86} width="8" height={top * 0.86} fill="#e8d9f2" {...EDGE} />
        <circle cx="0" cy={-top * 0.3} r="13" fill={ball} {...EDGE} />
        <circle cx="-4" cy={-top * 0.3 - 4} r="3.4" fill="#fff" opacity="0.7" />
        {lv > 1 && <circle cx="0" cy={-top * 0.66} r="10" fill={ball} {...EDGE} />}
        {lv > 2 && <circle cx="0" cy={-top * 0.86} r="5" fill={ball} {...EDGE} />}
        <path d={`M0 ${-top * 0.86 - 4} V${-top}`} stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        {n && <circle className="pet-twinkle" cx="0" cy={-top} r="2.6" fill="#ff4d4d" />}
      </>
    )
  },
  tower: (lv, n) => {
    const h = [0, 62, 104, 142][lv]
    return (
      <>
        {lv > 1 && <><path d={`M14 0 V${-h * 0.62} L20 ${-h * 0.7} L32 ${-h * 0.62} V0z`} fill="#bcd3ea" {...EDGE} /><Windows x={19} y={-h * 0.58} cols={2} rows={Math.floor((h * 0.55) / 10)} dx={6} w={3.5} night={n} /></>}
        <path d={`M-18 0 Q-20 ${-h * 0.5} -9 ${-h} L7 ${-h + 7} Q16 ${-h * 0.5} 15 0z`} fill={n ? '#5f7fd0' : '#7cc3ee'} {...EDGE} />
        <path d={`M-9 ${-h} Q12 ${-h * 0.6} -4 0`} fill="none" stroke="#fff" strokeWidth="3" opacity="0.75" />
        {Array.from({ length: Math.floor(h / 13) }, (_, i) => <path key={i} d={`M${-15 + i * 0.4} ${-8 - i * 12} H${12 - i * 0.4}`} stroke={n ? '#ffd968' : INK} strokeWidth="1" opacity={n ? 0.9 : 0.35} />)}
      </>
    )
  },
  hotel: (lv, n) => {
    const h = [0, 40, 62, 88][lv]
    return (
      <>
        {lv > 1 && <><rect x="-40" y={-h * 0.62} width="22" height={h * 0.62} rx="2" fill="#e9b872" {...EDGE} /><Windows x={-36} y={-h * 0.62 + 6} cols={2} rows={Math.floor((h * 0.5) / 10)} dx={8} night={n} /></>}
        <rect x="-20" y={-h} width="40" height={h} rx="3" fill="#f6cf8f" {...EDGE} />
        <Windows x={-14.5} y={-h + 9} cols={4} rows={Math.floor((h - 24) / 10)} dx={8} night={n} />
        {lv > 2 && <><rect x="18" y={-h * 0.72} width="20" height={h * 0.72} rx="2" fill="#e9b872" {...EDGE} /><Windows x={22} y={-h * 0.72 + 7} cols={2} rows={5} dx={8} night={n} /></>}
        <path d="M-12 0 V-11 H12 V0z" fill="#b4413c" {...THIN} />
        <text x="0" y={-h - 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={n ? '#ffd968' : '#b4413c'}>{'★'.repeat(lv + 2)}</text>
      </>
    )
  },
  bund: (lv, n) => {
    const block = (x, w, h, roof) => (
      <g key={x}>
        <rect x={x} y={-h} width={w} height={h} fill="#ead9b8" {...EDGE} />
        <Windows x={x + 4} y={-h + 6} cols={Math.floor((w - 4) / 8)} rows={Math.floor((h - 12) / 10)} dx={8} w={4} night={n} fill="#8b7355" />
        {roof === 'dome' && <><path d={`M${x + w / 2 - 9} ${-h} q9 -19 18 0z`} fill="#6bab90" {...EDGE} /><path d={`M${x + w / 2} ${-h - 10} v-6`} {...THIN} /></>}
        {roof === 'peak' && <path d={`M${x + 3} ${-h} L${x + w / 2} ${-h - 20} L${x + w - 3} ${-h}z`} fill="#4fa284" {...EDGE} />}
        {roof === 'clock' && <><rect x={x + w / 2 - 7} y={-h - 20} width="14" height="20" fill="#ead9b8" {...EDGE} /><circle cx={x + w / 2} cy={-h - 11} r="4.6" fill="#fff" {...THIN} /><path d={`M${x + w / 2} ${-h - 11} v-3 m0 3 h2.4`} {...THIN} strokeWidth="1" /></>}
      </g>
    )
    return (
      <>
        {lv > 2 && block(20, 32, 40, 'peak')}
        {block(-52, 36, 32, 'dome')}
        {lv > 1 && block(-16, 36, 36, 'clock')}
        {lv === 1 && <Tree x={-4} y={0} />}
      </>
    )
  },
  office: (lv, n) => {
    const h = [0, 30, 44, 60, 78][lv]
    return (
      <>
        <rect x="-28" y={-h} width="56" height={h} rx="3" fill="#c79bf2" {...EDGE} />
        {lv === 1 && <path d={`M-33 ${-h} L0 ${-h - 17} L33 ${-h}z`} fill="#8b3fd1" {...EDGE} />}
        {lv > 1 && <Windows x={-22} y={-h + 6} cols={5} rows={Math.floor((h - 32) / 10)} dx={10} night={n} />}
        {lv > 3 && <><path d={`M0 ${-h} v-18`} {...EDGE} /><path d={`M0 ${-h - 18} l15 5 l-15 5z`} fill="#fbbf24" {...THIN} /></>}
        <rect x="-25" y="-25" width="50" height="12" rx="3" fill="#6b21a8" />
        <text x="0" y="-15.6" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">房产中介</text>
        <path d="M-6 0 V-11 H6 V0z" fill={n ? '#ffd968' : '#fff'} {...THIN} />
        <rect x="-22" y="-10" width="11" height="7" fill={n ? '#ffd968' : '#d7ecff'} {...THIN} />
        <rect x="11" y="-10" width="11" height="7" fill={n ? '#ffd968' : '#d7ecff'} {...THIN} />
      </>
    )
  },
  school: (lv, n) => (
    <>
      {lv > 1 && <><rect x="-48" y="-30" width="34" height="30" fill="#ffe2a8" {...EDGE} /><Windows x={-43} y={-24} cols={3} rows={2} dx={9} dy={11} night={n} /></>}
      {lv > 2 && <><rect x="14" y="-30" width="34" height="30" fill="#ffe2a8" {...EDGE} /><Windows x={20} y={-24} cols={3} rows={2} dx={9} dy={11} night={n} /></>}
      <rect x="-19" y="-36" width="38" height="36" fill="#ffcf70" {...EDGE} />
      <path d="M-23 -36 L0 -52 L23 -36z" fill="#e4572e" {...EDGE} />
      <circle cx="0" cy="-41" r="4.4" fill="#fff" {...THIN} />
      <text x="0" y="-21" textAnchor="middle" fontSize="10" fontWeight="800" fill={INK}>小学</text>
      <path d="M-6 0 V-13 H6 V0z" fill="#a5562f" {...THIN} />
      {lv === 1 && <><Tree x={-32} y={0} s={0.9} /><Tree x={32} y={0} s={0.9} /></>}
    </>
  ),
  home: (lv, n) => {
    const tall = [0, 0, 32, 46][lv]
    if (lv === 1) {
      return [-24, 10].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect x="-13" y="-18" width="28" height="18" fill={i ? '#ffd9b8' : '#fff1d6'} {...EDGE} />
          <path d="M-17 -18 L1 -32 L19 -18z" fill={i ? '#4b9cd3' : '#e4572e'} {...EDGE} />
          <rect x="-8" y="-13" width="7" height="6" fill={n ? '#ffd968' : '#bfe3ff'} {...THIN} />
          <path d="M4 0 v-11 h7 V0z" fill="#a5562f" {...THIN} />
        </g>
      ))
    }
    return [-28, 0, 28].slice(0, lv).map((x, i) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <rect x="-12" y={-tall - (i === 1 ? 8 : 0)} width="24" height={tall + (i === 1 ? 8 : 0)} rx="2" fill={['#ffd9b8', '#ffc3a0', '#ffe8c9'][i]} {...EDGE} />
        <Windows x={-8} y={-tall + 4 - (i === 1 ? 8 : 0)} cols={2} rows={Math.floor(tall / 10)} dx={10} w={6} night={n} />
      </g>
    ))
  },
  shop: (lv, n) => (
    <>
      {lv > 1 && <><rect x="-24" y={lv > 2 ? -50 : -38} width="48" height={lv > 2 ? 28 : 16} fill="#d8f3e4" {...EDGE} /><Windows x={-18} y={lv > 2 ? -45 : -33} cols={4} rows={lv > 2 ? 2 : 1} dx={10} night={n} /></>}
      <rect x="-27" y="-24" width="54" height="24" fill="#fff" {...EDGE} />
      <path d="M-30 -24 h60 l3 8 h-66z" fill="#22b07d" {...EDGE} />
      {[-20, -4, 12].map((x) => <path key={x} d={`M${x} -24 h8 l1 8 h-9z`} fill="#fff" opacity="0.85" />)}
      <rect x="-22" y="-12" width="22" height="9" fill={n ? '#ffd968' : '#bfe3ff'} {...THIN} />
      <path d="M8 0 v-13 h11 V0z" fill={n ? '#ffe9a8' : '#d7ecff'} {...THIN} />
      <text x="-11" y="-4.4" textAnchor="middle" fontSize="7" fontWeight="800" fill={INK}>24h</text>
    </>
  ),
  park: (lv) => (
    <>
      <ellipse cx="0" cy="-3" rx="42" ry="8" fill="#8fd694" {...THIN} />
      <Tree x={-28} y={-2} s={1.15} />
      <Tree x={-10} y={-5} s={0.9} />
      {lv > 1 && <><ellipse cx="14" cy="-1.5" rx="17" ry="4" fill="#7cc8f5" {...THIN} /><Tree x={35} y={-3} s={1.2} /></>}
      {lv > 2 && (
        <g transform="translate(13 -5)">
          <path d="M-9 0 v-15 M9 0 v-15" stroke="#b4413c" strokeWidth="3" />
          <path d="M-17 -14 Q-6 -17 0 -28 Q6 -17 17 -14z" fill="#e4572e" {...EDGE} />
        </g>
      )}
    </>
  ),
  metro: (lv, n) => (
    <>
      {lv > 1 && <><path d="M-38 -34 H38" stroke={INK} strokeWidth="4" /><path d="M-26 -34 V0 M26 -34 V0" stroke="#9aa3b5" strokeWidth="5" /></>}
      {lv > 1 && (
        <g className="pet-sway">
          <rect x={lv > 2 ? -34 : -20} y="-48" width={lv > 2 ? 66 : 40} height="13" rx="5" fill="#e5484d" {...EDGE} />
          <Windows x={lv > 2 ? -29 : -15} y={-45} cols={lv > 2 ? 6 : 4} rows={1} dx={10} w={6} h={5} night={n} fill="#fff" />
        </g>
      )}
      <path d="M-22 0 V-16 Q0 -30 22 -16 V0z" fill="#8fc9f0" {...EDGE} />
      <path d="M-9 0 V-11 H9 V0z" fill={n ? '#ffd968' : '#3e4c6d'} {...THIN} />
      <circle cx="0" cy="-17" r="5.4" fill="#e5484d" {...THIN} />
      <text x="0" y="-14.2" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#fff">M</text>
    </>
  )
}

const FAR = [[4, 34], [22, 52], [84, 60], [100, 38], [166, 70], [182, 46], [254, 58], [270, 40], [334, 48]]
const BURSTS = [[70, 40, '#ff7ab8'], [176, 22, '#ffd968'], [280, 46, '#7ee0ff'], [120, 78, '#a5f28f'], [236, 84, '#ffa36b']]

function Fireworks() {
  return BURSTS.map(([x, y, color], i) => (
    <g key={x} className="pet-twinkle" style={{ animationDelay: `${i * 0.35}s`, animationDuration: '1.1s' }}>
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k * Math.PI) / 6
        return <path key={k} d={`M${x + Math.cos(a) * 7} ${y + Math.sin(a) * 7} L${x + Math.cos(a) * 23} ${y + Math.sin(a) * 23}`} stroke={color} strokeWidth="3" strokeLinecap="round" />
      })}
    </g>
  ))
}

// phase 0 sang, 1 chieu, 2 dem. grown: cong trinh vua xay (moc len tu dat). onPick: cham vao o dat.
export default function City({ levels, money, phase = 0, grown, party, onPick }) {
  const night = phase === 2
  const [top, bottom] = SKIES[phase]
  const busy = Object.values(levels).reduce((a, b) => a + b, 0)
  return (
    <div className="relative min-h-0 flex-1 overflow-hidden" style={{ background: `linear-gradient(${top}, ${bottom} 75%)` }}>
      <div className="absolute inset-x-0 bottom-0" style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}>
        <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="block h-full w-full overflow-visible" aria-hidden="true">
          {night
            ? <><circle cx="318" cy="4" r="13" fill="#fff6d0" />{[[30, 12], [84, 0], [160, -10], [246, 14], [276, -18], [104, 34]].map(([x, y]) => <circle key={x} className="pet-twinkle" cx={x} cy={y} r="1.8" fill="#fff" />)}</>
            : <><circle cx="44" cy={phase ? 62 : 8} r="15" fill={phase ? '#ff7d5c' : '#ffd84d'} />
              <g className="pet-drift" fill="#fff" opacity="0.9"><path d="M246 26 a9 9 0 0 1 17 -4 a8 8 0 0 1 12 9 h-31 a6 6 0 0 1 2 -5z" /><path d="M96 4 a7 7 0 0 1 13 -3 a6 6 0 0 1 9 7 h-24 a5 5 0 0 1 2 -4z" /></g></>}
          {FAR.map(([x, h]) => <rect key={x} x={x} y={150 - h} width="17" height={h} fill={night ? '#373a78' : phase ? '#d99a94' : '#b4d9f2'} />)}

          <rect x="-4" y="149" width="368" height="18" fill={night ? '#4a6b5d' : '#a6d9a0'} />
          <rect x="-4" y="165" width="368" height="34" fill={night ? '#2b3f86' : phase ? '#c98fa6' : '#69b7ee'} />
          {[176, 187].map((y, i) => <path key={y} className="pet-sway" d={`M${10 + i * 30} ${y} h26 M${120 + i * 24} ${y} h34 M${240 + i * 20} ${y} h26`} stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />)}
          <g className="pet-drift">
            <path d="M88 180 h42 l-6 9 h-31z" fill="#fff" {...EDGE} />
            <rect x="98" y="172" width="20" height="8" rx="2" fill="#fbbf24" {...THIN} />
          </g>
          {busy > 8 && <g className="pet-drift" style={{ animationDuration: '13s' }}><path d="M252 183 h30 l-5 8 h-20z" fill="#b4413c" {...EDGE} /><path d="M266 183 v-16 q12 6 0 14z" fill="#f59e0b" {...THIN} /></g>}

          <rect x="-4" y="197" width="368" height="140" fill={night ? '#6f6a8f' : '#efe2cc'} />
          <rect x="-4" y="265" width="368" height="13" fill={night ? '#3b3860' : '#8b8799'} />
          <path d="M0 271.5 H360" stroke="#fff" strokeWidth="1.2" strokeDasharray="9 8" opacity="0.8" />

          {BUILDINGS.map(({ key }) => {
            const [x, y, w] = LOTS[key]
            const lv = levels[key]
            return (
              <g key={key} transform={`translate(${x} ${y})`}>
                {lv === 0 ? (
                  <>
                    <rect x={-w / 2 + 6} y="-17" width={w - 12} height="17" rx="4" fill={night ? '#5a5580' : '#d9c39c'} stroke={night ? '#a9a3cf' : '#a5835a'} strokeWidth="1.6" strokeDasharray="5 4" />
                    <text x="0" y="-5" textAnchor="middle" fontSize="10" fontWeight="800" fill={night ? '#e8e4ff' : '#7a5a34'}>空地</text>
                  </>
                ) : (
                  <g key={lv} className={grown === key ? 'pet-peek' : ''} style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}>{ART[key](lv, night)}</g>
                )}
                {lv > 0 && <text x="0" y="11.5" textAnchor="middle" fontSize="11" fontWeight="800" fill={night ? '#fff' : INK} stroke={night ? '#33305c' : '#fff'} strokeWidth="2.6" paintOrder="stroke">{BUILDINGS.find((b) => b.key === key).name[0].slice(0, 4)}</text>}
              </g>
            )
          })}
          {[['#e5484d', 30], ['#3b82f6', 150], ['#fbbf24', 262], ['#22b07d', 206]].slice(0, Math.min(4, 1 + Math.floor(busy / 6))).map(([color, x], i) => (
            <g key={x} className="pet-drift" style={{ animationDuration: `${5 + i * 1.5}s` }}>
              <path d={`M${x} 274 v-5 h5 l3 -5 h9 l3 5 h5 v5z`} fill={color} {...THIN} />
              <circle cx={x + 6} cy="274.5" r="2.4" fill={INK} /><circle cx={x + 19} cy="274.5" r="2.4" fill={INK} />
            </g>
          ))}
          {party && <Fireworks />}
        </svg>
        {BUILDINGS.map((b) => {
          const [x, y, w] = LOTS[b.key]
          const cost = costOf(b, levels)
          const ready = cost !== null && cost <= money
          const tall = Math.max(54, b.key === 'tower' || b.key === 'tv' ? 110 : 54)
          return (
            <button
              key={b.key}
              onClick={() => onPick(b.key)}
              aria-label={`${b.name[2]}, ${levels[b.key] ? `cấp ${levels[b.key]}` : 'chưa xây'}${ready ? ', đủ tiền xây' : ''}`}
              className="absolute flex items-start justify-end rounded-xl"
              style={{ left: `${((x - w / 2) / VIEW_W) * 100}%`, width: `${(w / VIEW_W) * 100}%`, top: `${((y - tall) / VIEW_H) * 100}%`, height: `${((tall + 12) / VIEW_H) * 100}%` }}
            >
              {ready && <span className="pet-bubble flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-teal-600 text-sm leading-none text-white shadow-lg" aria-hidden="true">↑</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}
