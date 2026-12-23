import { ALL_GEAR, GOODS, STAGES, START_GOODS } from '../../data/shop'

const INK = '#33284a'
const EDGE = { stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' }
const THIN = { stroke: INK, strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' }
const GROUND = 232

// Kich thuoc va mau cua tiem o tung chang: moi chang phai to hon va khac han chang truoc
const LOOKS = [
  { w: 150, h: 92, wall: '#fde9c9', sign: '#e85d5d', stripe: '#ff8f8f', sky: ['#aee0ff', '#eef9ff'], far: 0 },
  { w: 210, h: 108, wall: '#eaf7ef', sign: '#1f9d6b', stripe: '#63c99b', sky: ['#9fd8ff', '#eaf7ff'], far: 1 },
  { w: 250, h: 118, wall: '#e6eefc', sign: '#3b6fd4', stripe: '#86aef2', sky: ['#1d2157', '#6555a6'], far: 2, night: true },
  { w: 300, h: 138, wall: '#fff3df', sign: '#e8792b', stripe: '#ffb56b', sky: ['#8ed0ff', '#e6f6ff'], far: 2 },
  { w: 336, h: 172, wall: '#f4ecff', sign: '#7c3aed', stripe: '#b794f6', sky: ['#ffb27d', '#ffe9cf'], far: 3 }
]

const Tree = ({ x, s = 1 }) => (
  <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
    <rect x="-3" y="-16" width="6" height="16" fill="#8a5a3c" {...THIN} />
    <circle cx="0" cy="-28" r="16" fill="#4caf6e" {...EDGE} />
    <circle cx="-5" cy="-33" r="4" fill="#8fd6a4" />
  </g>
)

// Hang bay trong cua kinh lay tu ke da mua, nen mua ke nao la thay ngay ke do
function Shelves({ x, y, w, h, gear }) {
  const owned = ALL_GEAR.filter((g) => gear.includes(g.key))
  const groups = [START_GOODS, ...owned.map((g) => g.goods)]
  const rows = h > 80 ? 4 : h > 50 ? 3 : 2
  const cols = Math.floor(w / 19)
  const row = h / rows
  const goods = groups.flat()
  // Kho nhieu hon cho bay: moi ke gop mot mon truoc, roi moi quay lai mon thu hai
  const spread = [0, 1, 2, 3, 4, 5].flatMap((i) => groups.map((list) => list[i]).filter(Boolean))
  const shown = (goods.length > rows * cols ? spread : goods).slice(0, rows * cols)
  return (
    <>
      {Array.from({ length: rows }, (_, r) => <rect key={r} x={x} y={y + (r + 1) * row - 4} width={w} height="4" fill="#c99a63" />)}
      {shown.map((k, i) => (
        <text key={k} x={x + 10 + (i % cols) * 19} y={y + (Math.floor(i / cols) + 1) * row - 6} textAnchor="middle" fontSize="13">{GOODS[k].emoji}</text>
      ))}
    </>
  )
}

export default function Storefront({ stage, gear, branches = 0, grown }) {
  const look = LOOKS[stage]
  const x0 = 180 - look.w / 2
  const top = GROUND - look.h
  const door = stage < 1 ? 0 : 46
  const glassTop = top + 46
  const glassH = GROUND - glassTop - 14
  const glassW = look.w - 24 - (door ? door + 8 : 0)
  const scallops = Math.round(look.w / 20)
  const sw = look.w / scallops
  const title = STAGES[stage].name[0]
  return (
    <svg viewBox="0 0 360 280" preserveAspectRatio="xMidYMax meet" className="block h-full w-full overflow-visible" role="img" aria-label={`${STAGES[stage].name[2]}, có ${gear.length} kệ hàng`}>
      <defs><linearGradient id="shop-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={look.sky[0]} /><stop offset="1" stopColor={look.sky[1]} /></linearGradient></defs>
      <rect x="-200" y="-400" width="760" height="720" fill={look.sky[0]} />
      <rect x="-200" y="0" width="760" height="240" fill="url(#shop-sky)" />
      {look.night
        ? <><circle cx="306" cy="34" r="16" fill="#fff3b8" /><circle cx="299" cy="30" r="14" fill={look.sky[0]} />{[[40, 24], [90, 48], [150, 20], [210, 38], [256, 16], [24, 70]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" fill="#fff" />)}</>
        : <><circle cx="312" cy="36" r="17" fill="#ffd95e" /><g fill="#fff" opacity="0.9"><ellipse cx="66" cy="38" rx="24" ry="9" /><ellipse cx="82" cy="31" rx="15" ry="9" /></g></>}
      {/* Pho xa dong dan theo quy mo cua tiem */}
      <g fill={look.night ? '#3a3678' : '#b9d6ee'} opacity="0.75">
        {[[-10, 60], [30, 92], [62, 70], [270, 80], [304, 104], [336, 66]].slice(0, look.far * 2).map(([x, h]) => <rect key={x} x={x} y={GROUND - h - 60} width="30" height={h + 60} rx="3" />)}
      </g>
      <rect x="-200" y={GROUND} width="760" height="120" fill={look.night ? '#4a4670' : '#d9cfc0'} />
      <rect x="-200" y={GROUND + 26} width="760" height="120" fill={look.night ? '#2d2a4d' : '#8b8699'} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 66 + 6} y={GROUND + 40} width="34" height="4" rx="2" fill="#fff" opacity="0.7" />)}
      {stage < 3 && <><Tree x={26} s={1.1} /><Tree x={338} s={0.9} /></>}

      <g key={`${stage}-${grown ?? ''}`} className={grown ? 'animate-pop-in' : ''} style={{ transformOrigin: `180px ${GROUND}px` }}>
        {stage === 4 && <><rect x={x0 + 22} y={top - 34} width={look.w - 44} height="40" fill="#e3d4fb" {...EDGE} />{Array.from({ length: 11 }, (_, i) => <rect key={i} x={x0 + 34 + i * 25} y={top - 26} width="15" height="18" rx="2" fill="#bfe3ff" {...THIN} />)}</>}
        <rect x={x0} y={top} width={look.w} height={look.h} rx="6" fill={look.wall} {...EDGE} />
        <rect x={x0 + 6} y={top + 5} width={look.w - 12} height="23" rx="5" fill={look.sign} {...EDGE} />
        <text x="180" y={top + 22} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">🐼 {title}</text>
        <rect x={x0 + 12} y={glassTop} width={glassW} height={glassH} rx="3" fill={look.night ? '#fff2c4' : '#f3fbff'} {...EDGE} />
        <Shelves x={x0 + 14} y={glassTop} w={glassW - 4} h={glassH} gear={gear} />
        <rect x={x0 + 12} y={glassTop} width={glassW} height={glassH} rx="3" fill="none" {...EDGE} />
        {door > 0 && (
          <g transform={`translate(${x0 + look.w - 12 - door} 0)`}>
            <rect x="0" y={glassTop} width={door} height={GROUND - glassTop} rx="3" fill={look.night ? '#ffe08a' : '#cfeaff'} {...EDGE} />
            <path d={`M${door / 2} ${glassTop} V${GROUND}`} {...THIN} />
            <path d={`M${door / 2 - 5} ${GROUND - 34} v14 M${door / 2 + 5} ${GROUND - 34} v14`} {...THIN} />
            {stage === 2 && <text x={door / 2} y={glassTop + 15} textAnchor="middle" fontSize="11" fontWeight="800" fill="#c2410c">24h</text>}
          </g>
        )}
        {/* Mai hien dat sau cung de che mep tren cua kinh */}
        {Array.from({ length: scallops }, (_, i) => (
          <path key={i} d={`M${x0 + i * sw} ${top + 31} h${sw} v10 a${sw / 2} 7 0 0 1 ${-sw} 0z`} fill={i % 2 ? '#fff' : look.stripe} {...THIN} />
        ))}
        {stage === 0 && <rect x={x0 + 6} y={GROUND - 15} width={look.w - 12} height="15" fill="#c98b52" {...EDGE} />}
        {stage > 2 && [[x0 + 8, '🛒'], [x0 + 28, '🛒']].map(([x, e]) => <text key={x} x={x} y={GROUND + 18} fontSize="20">{e}</text>)}
        {branches > 0 && <g><rect x={x0 + look.w - 86} y={top - 20} width="78" height="22" rx="11" fill="#ffd95e" {...EDGE} /><text x={x0 + look.w - 47} y={top - 4.5} textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>分店 × {branches}</text></g>}
      </g>
      {stage > 1 && <text x="318" y={GROUND + 52} fontSize="24">{stage > 3 ? '🚚' : '🛵'}</text>}
    </svg>
  )
}
