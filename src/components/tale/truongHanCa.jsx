// Hinh cho phim Truong han ca. Y phuc nha Duong: nu vay cao ngang nguc, khan lua, bui toc cao; nam ao co tron, mu phoc dau. Than ve rieng (Tang), chi dung chung net mat.
import { Face } from '../series/people'
import { Glow, Grad, Lantern } from '../series/scenes'
import { Flower, GOLD, HAIR } from './peopleKit'
import { Birds, Cloud, Mist, Moon, Petals, range, Stars, Willow } from './sceneKit'

const sway = (x, y, wait = 0) => ({ className: 'film-sway', style: { transformOrigin: `${x}px ${y}px`, animationDelay: `${-wait}s` } })

/* ---------- Do vat ---------- */
// Mau don nhieu lop canh
const Peony = ({ x, y, r = 20, c = ['#d42a63', '#ff6f9c', '#ffc0d4'] }) => (
  <g transform={`translate(${x} ${y})`}>
    {[[8, 0.62, 0.52, 0], [7, 0.42, 0.42, 1], [5, 0.22, 0.32, 2]].map(([n, d, s, k]) => <g key={k} fill={c[k]}>{range(n).map((i) => <ellipse key={i} cy={-r * d} rx={r * s * 0.82} ry={r * s} transform={`rotate(${(i * 360) / n + k * 24})`} />)}</g>)}
    <circle r={r * 0.17} fill="#ffd75e" /><path d={`M${-r * 0.7} ${-r * 0.5}q${r * 0.3}-${r * 0.4} ${r * 0.7}-${r * 0.36}`} fill="none" stroke="#fff" strokeWidth={r * 0.07} strokeLinecap="round" opacity="0.6" />
  </g>
)
const Lychee = ({ x, y, r = 12 }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#d8304a" /><circle cx={-r * 0.25} cy={-r * 0.25} r={r * 0.62} fill="#f4607a" /><g fill="#a81b35">{[[-5, 2], [1, 6], [6, 0], [1, -4], [-3, -7]].map(([a, b]) => <circle key={a + b * 9} cx={(a * r) / 12} cy={(b * r) / 12} r={r * 0.11} />)}</g></g>
const Leaf = ({ x, y, a = 0, s = 1, fill = '#4f9a4c' }) => <path d="M0 0Q18-14 40 0 18 12 0 0Z" fill={fill} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} />
const LycheeBowl = () => <g transform="translate(138 366)"><Leaf x={-26} y={-24} a={-150} fill="#3f8f4a" /><Leaf x={26} y={-26} a={-34} fill="#5fb05a" />{[[-28, -8], [0, -8], [28, -8], [-15, -28], [15, -28], [0, -46]].map(([x, y]) => <Lychee key={`${x}${y}`} x={x} y={y} r={16} />)}<path d="M-54-2h108q-6 40-40 42h-28q-34-2-40-42Z" fill="#e9fbf4" stroke="#58b89a" strokeWidth="4" /><path d="M-42 14q14-10 28 0t28 0 28 0" fill="none" stroke="#58b89a" strokeWidth="4" /></g>
// Tram vang hinh phuong; half: nua chiec, dang phat sang
const Hairpin = ({ half }) => (
  <g transform="translate(142 330)"><circle r="78" fill="url(#th-pin)" className="film-glow" />
    <g transform="rotate(-24)" stroke="#b47a1c" strokeWidth="2.4" strokeLinejoin="round">
      {(half ? [1] : [-1, 1]).map((k) => <g key={k} transform={`scale(1 ${k})`}><path d="M0 4h74l10 3-10 3H0Z" fill="#ffe08a" /><path d="M4 2q-14 30-42 28 6-8 2-14-14 6-26-2 10-4 12-12Z" fill={GOLD} /><path d="M-10 6q-10 14-26 16M-22 6q-6 6-14 8" fill="none" stroke="#fff6cf" /></g>)}
      <circle r="10" fill="#e2314d" stroke="#fff0b8" strokeWidth="3" />
    </g>
    <g fill="#fff">{[[-44, -30, 4], [50, -38, 5], [56, 26, 3.6], [-30, 46, 4]].map(([x, y, r], i) => <path key={x} className="film-twinkle" style={{ animationDelay: `${-i * 0.6}s` }} d={`M${x} ${y - r * 2.4}L${x + r * 0.6} ${y}L${x} ${y + r * 2.4}L${x - r * 0.6} ${y}Z`} />)}</g>
  </g>
)
const Whisk = ({ c = '#fff' }) => <g><path d="M176 436L226 306" stroke="#7a3f22" strokeWidth="10" strokeLinecap="round" /><path d="M222 316l8-20" stroke={GOLD} strokeWidth="14" strokeLinecap="round" /><g {...sway(230, 294)}><path d="M224 292q14-40 38-34 26 10 22 70-2 40 8 66-24-14-32-50-6-34-18-48-8 2-18-4Z" fill={c} /><path d="M236 284q26-20 36 30 2 40 8 58M232 290q22-6 28 34 2 24 8 36" fill="none" stroke="#c3cad8" strokeWidth="2.6" /></g></g>
const LotusLamp = () => <g transform="translate(150 350)"><circle r="60" fill="url(#th-pin)" className="film-glow" /><path d="M0 20v76" stroke="#4f9a6a" strokeWidth="7" strokeLinecap="round" /><g fill="#ff9fc4">{[-64, -34, 34, 64].map((a) => <path key={a} d="M0 24Q-18 0 0-32 18 0 0 24Z" transform={`rotate(${a} 0 24)`} />)}</g><path d="M0 24Q-20-4 0-40 20-4 0 24Z" fill="#ffe0ec" /></g>
// Rong cuon trong vong tron, theu tren long bao
const DragonBadge = ({ x, y, r = 40, fill = '#d8402c' }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 40})`}><circle r="40" fill="#ffe9a0" stroke={GOLD} strokeWidth="4" />
    <path d="M-18 20Q-34 2-18-14T14-18Q32-8 22 10T-4 18" fill="none" stroke={fill} strokeWidth="11" strokeLinecap="round" /><path d="M-18 20Q-34 2-18-14T14-18Q32-8 22 10T-4 18" fill="none" stroke="#ffd36b" strokeWidth="3" strokeDasharray="3 5" />
    <path d="M-16 8q12-10 22 2-2 14-16 14-10-4-6-16Z" fill={fill} /><path d="M-10 6l-4-12M0 4l6-10" stroke={fill} strokeWidth="3.4" strokeLinecap="round" /><circle cx="-5" cy="13" r="2.6" fill="#fff" /><path d="M-24-12l-8-8M16-24l4-9M26 6l9 4" stroke={fill} strokeWidth="4" strokeLinecap="round" /><circle cx="1" cy="-2" r="4.5" fill="#fff6d0" />
  </g>
)

/* ---------- Toc, mu, rau ---------- */
const manBack = (c) => <path d="M94 172c-10-70 14-98 56-98s66 28 56 98l-10 22h-92Z" fill={c} />
const ladyBack = (c) => <path d="M150 66c-54 0-70 44-66 98 2 34 14 54 24 62h84c10-8 22-28 24-62 4-54-12-98-66-98Z" fill={c} />
const SideHair = ({ c }) => <path d="M93 154c-4-44 16-66 57-66s61 22 57 66c-5-18-11-28-19-36h-76c-8 8-14 18-19 36Z" fill={c} />
// Toc mai chai phong kieu Duong, ria toc om lay mat
const TangHair = ({ c }) => <><path d="M90 170C76 98 102 68 150 68s74 30 60 102C208 130 190 102 150 96 110 102 92 130 90 170Z" fill={c} /><path d="M104 104Q120 80 150 80M196 104Q184 84 166 80" fill="none" stroke="#6a4a66" strokeWidth="3.4" strokeLinecap="round" opacity="0.8" /></>
const Drop = ({ x, y, c = '#ff6b8a', wait = 0 }) => <g {...sway(x, y, wait)}><path d={`M${x} ${y}v46`} stroke={GOLD} strokeWidth="2.4" /><path d={`M${x - 8} ${y + 4}q8-10 16 0-2 8-8 8t-8-8Z`} fill={GOLD} />{[20, 31, 42].map((d) => <circle key={d} cx={x} cy={y + d} r="4" fill="#fff4e2" />)}<circle cx={x} cy={y + 52} r="5.6" fill={c} /></g>
// Phoc dau: mu den hai tang, hai canh mem ru xuong
const Futou = ({ c = '#1d1726', wing = '#2c2438', jewel }) => (
  <>
    <g fill={wing} stroke={jewel ? GOLD : '#4a4058'} strokeWidth="2.4"><path {...sway(96, 100)} d="M98 98Q58 84 30 112q-4 14 8 18 26-22 58-16Z" /><path {...sway(204, 100, 1)} d="M202 98q40-14 68 14 4 14-8 18-26-22-58-16Z" /></g>
    <path d="M110 74Q108 26 150 24t40 50q-40 14-80 0Z" fill={c} /><path d="M150 26v44" stroke={wing} strokeWidth="5" /><path d="M88 118Q84 70 112 66q38 14 76 0 28 4 24 52-62-24-124 0Z" fill={c} /><path d="M122 42q8-10 20-10M98 100q4-16 16-24" fill="none" stroke="#7a6f92" strokeWidth="4" strokeLinecap="round" />
    <path d="M88 118q62-26 124 0v-13q-62-26-124 0Z" fill={jewel ? GOLD : '#3d3450'} />
    {jewel && <><path d="M112 68q38 14 76 0" stroke={GOLD} strokeWidth="4" fill="none" /><path d="M150 56l14 10 12-8-6 26h-40l-6-26 12 8Z" fill={GOLD} stroke="#b47a1c" strokeWidth="2" /><circle cx="150" cy="73" r="7" fill="#e2314d" /></>}
  </>
)
const Beard = ({ c, long, line = '#c9ced9' }) => <g><path d={long ? 'M114 200q36 26 72 0 16 66-12 116-12 26-24 38-12-12-24-38-28-50-12-116Z' : 'M130 214q20 12 40 0 4 26-8 38-6 10-12 14-6-4-12-14-12-12-8-38Z'} fill={c} /><path d={long ? 'M134 226q-4 46 10 90M166 226q4 46-10 90M150 224v110' : 'M143 226q0 14 4 24M157 226q0 14-4 24'} fill="none" stroke={line} strokeWidth="2.6" strokeLinecap="round" /><path d="M118 194q17-15 32-4 15-11 32 4-17 7-32 0-15 7-32 0Z" fill={c} /></g>
const Wrinkles = () => <g fill="none" stroke="#c08a6a" strokeWidth="2.4" strokeLinecap="round" opacity="0.75"><path d="M130 117q20-6 40 0M103 168l-7-4M103 174h-8M197 168l7-4M197 174h8" /></g>
const Huadian = ({ c = '#e2314d' }) => <g transform="translate(150 116)" fill={c}>{[0, 90, 180, 270].map((a) => <path key={a} d="M0 0Q-4-5 0-10 4-5 0 0Z" transform={`rotate(${a + 45})`} />)}<path d="M0-3V-15" stroke={c} strokeWidth="3" strokeLinecap="round" /><circle r="2.4" fill="#ffe08a" /></g>

/* ---------- Nguoi ---------- */
const PhiHair = ({ c }) => (
  <>
    <path d="M104 88Q82 48 114 24q36-26 72-2 34 24 10 66-46-20-92 0Z" fill={c} /><path d="M150 14q-30-22-46 6 4 22 30 24ZM168 14q32-14 38 14-8 18-30 14Z" fill={c} />
    <path d="M118 74q-10-32 16-48M182 74q10-28-8-46M150 70q-4-30 4-50" fill="none" stroke="#6a4a66" strokeWidth="4" strokeLinecap="round" /><TangHair c={c} />
    <path d="M104 86q46-24 92 0" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" /><path d="M104 86q46-24 92 0" fill="none" stroke="#e2314d" strokeWidth="6" strokeDasharray="0 15" strokeLinecap="round" />
    <path d="M62 60L104 74M238 60L196 74" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />{[[62, 60], [238, 60]].map(([x, y]) => <path key={x} d={`M${x} ${y - 13}l5 8 9 3-8 6 1 10-7-6-8 5 2-9-7-6 9-3Z`} fill={GOLD} />)}<Drop x={70} y={72} /><Drop x={230} y={72} wait={1.6} />
    <Peony x={150} y={44} r={36} /><Leaf x={118} y={62} a={170} fill="#4f9a5c" s={0.8} /><Leaf x={182} y={62} a={10} fill="#4f9a5c" s={0.8} /><Huadian />
  </>
)
const PHI = {
  robe: ['#ff7d8e', '#c2264e'], skirt: ['#ff5f6e', '#a3143c'], band: '#ffcf5a', shawl: ['#ffe08a', '#ffb35a'], blouse: ['#fff0dc', '#ffc9b0'], motif: '#ffd36b', peony: true,
  back: ladyBack, lip: '#d3143c', blush: '#ff5a7a', front: (c) => <PhiHair c={c} />
}
const WHO = {
  'th-vua': {
    man: true, robe: ['#ffd84a', '#dc8f1c'], trim: '#fff1b8', edge: '#c8542a', belt: '#a3182c', dragon: true, back: manBack, face: '#b3594c',
    front: (c) => <><SideHair c={c} /><Futou jewel /></>, over: () => <Beard c="#241a26" line="#5a4a5c" />
  },
  // Vua luc ve gia: ao mau tro, toc rau bac
  'th-gia': {
    man: true, robe: ['#d9c290', '#8f7446'], trim: '#f6ead0', edge: '#7a5a34', belt: '#4a3a5a', dragon: 'pale', back: manBack, hair: '#dfe3ea', brow: '#c3c9d4', skin: ['#fbe0c8', '#dfae8a'], Prop: Hairpin,
    front: (c) => <><SideHair c={c} /><path d="M90 116Q92 68 150 66t60 50q-60-24-120 0Z" fill={c} /><path d="M112 84q16-12 36-12M188 86q-10-10-22-12" fill="none" stroke="#b4bbc8" strokeWidth="3" strokeLinecap="round" /><ellipse cx="150" cy="48" rx="23" ry="22" fill={c} /><path d="M124 62q26 12 52 0l-6-26q-20-12-40 0Z" fill={GOLD} stroke="#b47a1c" strokeWidth="2.4" /><circle cx="150" cy="50" r="6" fill="#58b89a" /><path d="M108 54l84-10" stroke="#e9c878" strokeWidth="5" strokeLinecap="round" /></>,
    over: () => <><Wrinkles /><Beard long c="#eef1f6" /></>
  },
  'th-phi': PHI,
  'th-an': { ...PHI, Prop: LycheeBowl, always: true },
  'th-tien': {
    robe: ['#f6fbff', '#9cc4ee'], skirt: ['#ffffff', '#8fb8ec'], band: '#8fd8e8', shawl: ['#e6d4ff', '#a8e4f4'], blouse: ['#ffffff', '#d6e8ff'], motif: '#bfe0ff', glow: '#e0f4ff', float: true, back: (c) => <><path d="M150 62c-60 0-78 48-74 100 2 62-18 130-10 206h168c8-76-12-144-10-206 4-52-14-100-74-100Z" fill={c} /><path d="M92 230q-10 70-6 130M208 230q10 70 6 130" stroke="#5a4a72" strokeWidth="4" fill="none" /></>, lip: '#d8506a', Prop: () => <Hairpin half />,
    // Hai vong toc bay cua tien nu
    front: (c) => <><g fill="none" stroke={c} strokeWidth="15"><path d="M132 66Q74 52 90 8q34-20 50 48M168 66q58-14 42-58-34-20-50 48" /></g><g fill="none" stroke="#6a5a86" strokeWidth="3"><path d="M128 62Q82 48 94 14M172 62q46-14 34-48" /></g><ellipse cx="150" cy="60" rx="28" ry="22" fill={c} /><TangHair c={c} /><path d="M106 84q44-22 88 0" fill="none" stroke="#dff2ff" strokeWidth="6" strokeLinecap="round" /><path d="M150 26l10 20 20-6-12 24h-36l-12-24 20 6Z" fill="#dff6ff" stroke="#8fc4e8" strokeWidth="3" strokeLinejoin="round" /><circle cx="150" cy="54" r="6" fill="#7fd8e8" /><Flower x={112} y={78} r={12} fill="#fff" /><Flower x={188} y={78} r={12} fill="#fff" /><Flower x={98} y={94} r={8} fill="#fff" /><Drop x={204} y={86} c="#8fd8e8" /><Huadian c="#5aa8e0" /></>
  },
  'th-tieu': {
    robe: ['#a6ecc4', '#3fa88a'], skirt: ['#ffd0e2', '#f07aa8'], band: '#fff0b0', shawl: ['#ffe6f0', '#ffd08a'], blouse: ['#f2fff6', '#c2f0d4'], motif: '#fff', small: 0.86, back: ladyBack, blush: '#ff6a8a', Prop: LotusLamp, always: true, eye: '#3f5a3a',
    front: (c) => <>{[92, 208].map((x, i) => <g key={x}><circle cx={x} cy="58" r="22" fill="none" stroke={c} strokeWidth="14" /><path d={`M${x - 14} 84q14 10 28 0`} stroke="#ff7da8" strokeWidth="8" fill="none" strokeLinecap="round" /><path {...sway(x, 86, i)} d={`M${x} 86q${i ? 12 : -12} 26 0 50`} stroke="#ff7da8" strokeWidth="6" fill="none" strokeLinecap="round" /></g>)}<TangHair c={c} /><path d="M122 106q4 14 0 22M136 102q4 14 1 22M150 101v22M164 102q-4 14-1 22M178 106q-4 14 0 22" stroke={c} strokeWidth="12" fill="none" strokeLinecap="round" /><Flower x={150} y={78} r={13} fill="#ffb0cc" /></>
  },
  'th-cao': {
    man: true, robe: ['#5cc0a8', '#1f6a6a'], trim: '#c8f4e4', edge: '#134a4c', belt: '#5a2f7a', badge: true, small: 0.95, blush: '#ff6a6a', back: manBack, wideFace: true, skin: ['#ffe9d8', '#f4bfa0'], under: () => <Whisk />, face: '#c84a5a',
    front: (c) => <><SideHair c={c} /><path d="M100 96Q100 14 150 12t50 84q-50-18-100 0Z" fill="#231b2e" /><path d="M88 118Q84 76 104 72q46-16 92 0 20 4 16 46-62-26-124 0Z" fill="#231b2e" /><path d="M88 118q62-26 124 0v-13q-62-26-124 0Z" fill="#c8325a" /><path d="M118 34q10-12 26-12M98 98q2-10 10-16" fill="none" stroke="#7a6f92" strokeWidth="4" strokeLinecap="round" /><rect x="136" y="50" width="28" height="34" rx="7" fill="#58b89a" stroke={GOLD} strokeWidth="4" /></>,
    over: () => <><path d="M126 222q24 16 48 0" fill="none" stroke="#e0a080" strokeWidth="3" strokeLinecap="round" />{[92, 208].map((x) => <path key={x} {...sway(x, 116)} d={`M${x} 112q${x < 150 ? -8 : 8} 70 0 130`} stroke="#c8325a" strokeWidth="5" fill="none" strokeLinecap="round" />)}</>
  },
  'th-tuong': {
    man: true, robe: ['#b03a34', '#5a1a26'], trim: '#ffcf6a', edge: '#3a1220', belt: '#4a2a1a', armor: true, small: 1.05, skin: ['#eab489', '#bd7c52'], brow: '#1a1216', eye: '#3a2418', back: manBack, blush: '#d8603a',
    front: (c) => <><SideHair c={c} /><g {...sway(150, 20)}><path d="M150 26Q120-20 164-40q-4 16 14 24 16 16-8 42Z" fill="#e2314d" /><path d="M152 20q-8-24 10-40" stroke="#ff8a7a" strokeWidth="4" fill="none" /></g><path d="M80 128Q70 190 92 214q14-30 10-80ZM220 128q10 62-12 86-14-30-10-80Z" fill="#8a94a8" stroke="#3a4356" strokeWidth="3" />{[150, 168, 186].map((y) => <path key={y} d={`M82 ${y}h18M200 ${y}h18`} stroke="#3a4356" strokeWidth="2.6" />)}<path d="M80 128Q76 44 150 32q74 12 70 96-70-30-140 0Z" fill="#a8b2c4" stroke="#3a4356" strokeWidth="3" /><path d="M150 32v74M112 50q-10 24-8 62M188 50q10 24 8 62" stroke="#6b768c" strokeWidth="4" fill="none" /><path d="M100 70q14-24 34-28" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.7" /><path d="M78 130q72-34 144 0v-16q-72-34-144 0Z" fill={GOLD} stroke="#b47a1c" strokeWidth="2" /><path d="M150 62l16 22-16 20-16-20Z" fill="#e2314d" stroke={GOLD} strokeWidth="4" /><circle cx="150" cy="26" r="9" fill={GOLD} /></>,
    over: ({ talking }) => <><path d="M98 170q2 66 52 84 50-18 52-84-8 24-28 22-12-10-24-3-12-7-24 3-20 2-28-22Zm38 35q14-9 28 0 0 14-14 14t-14-14Z" fill="#241a20" fillRule="evenodd" />{talking && <ellipse className="film-talk" style={{ transformOrigin: '150px 207px' }} cx="150" cy="207" rx="12" ry="8" fill="#7d2337" />}</>
  },
  'th-dao': {
    man: true, robe: ['#6f8fe0', '#33408f'], trim: '#e8eeff', edge: '#fff', belt: '#2a2f60', taiji: true, hair: '#f6f8fc', brow: '#fff', skin: ['#ffe2c8', '#eeb08c'], back: (c) => <path d="M150 70c-52 0-66 42-60 98 4 50-6 100-12 150h144c-6-50-16-100-12-150 6-56-8-98-60-98Z" fill={c} />, under: () => <Whisk />, blush: '#ff7a5a',
    front: (c) => <><SideHair c={c} /><path d="M90 116Q92 68 150 66t60 50q-60-26-120 0Z" fill={c} /><ellipse cx="150" cy="50" rx="24" ry="22" fill={c} /><path d="M120 66q-10-20-2-36 12 6 14 14 4-18 18-28 14 10 18 28 2-8 14-14 8 16-2 36-30 12-60 0Z" fill="#5a78d8" stroke={GOLD} strokeWidth="3.4" strokeLinejoin="round" /><path d="M106 54l88-10" stroke="#a5703c" strokeWidth="5" strokeLinecap="round" /></>,
    over: () => <><Wrinkles /><Beard long c="#fff" /><path d="M108 132q-14 8-18 26M192 132q14 8 18 26" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /></>
  }
}

const SLEEVE = 'M88 298q-46 30-56 130-4 44 22 60 44 12 92-26l-10-36q-22 6-32-10 6-60-16-118Z'
function ManBody({ id, p }) {
  return (
    <>
      <path d="M62 520q2-150 18-212 26-30 70-36 44 6 70 36 16 62 18 212Z" fill={`url(#${id}-r)`} /><path d="M150 292q-14 110-10 228" stroke={p.edge} strokeWidth="4" fill="none" opacity="0.45" />
      {/* Co tron ao bao */}
      <path d="M118 266q32 34 64 0l12 10q-44 50-88 0Z" fill={p.trim} stroke={p.edge} strokeWidth="3" /><circle cx="186" cy="290" r="5" fill={GOLD} />
      {p.dragon && <g opacity={p.dragon === 'pale' ? 0.75 : 1}><DragonBadge x={150} y={352} r={38} fill={p.dragon === 'pale' ? '#8a5f34' : '#d8402c'} /></g>}
      {p.badge && <g><rect x="116" y="320" width="68" height="66" rx="8" fill="#17484a" stroke={GOLD} strokeWidth="4" /><path d="M150 330q22 14 14 34 14-6 14 4-14 14-28 10-14 4-28-10 0-10 14-4-8-20 14-34Z" fill="#fff" /><circle cx="150" cy="346" r="3" fill="#e2314d" /></g>}
      {p.taiji && <><path d="M116 270q-6 130 6 250M184 270q6 130-6 250" stroke="#fff" strokeWidth="15" fill="none" /><g transform="translate(150 362)"><circle r="31" fill="#fff" stroke={GOLD} strokeWidth="4" /><path d="M0-28A28 28 0 0 1 0 28 14 14 0 0 1 0 0 14 14 0 0 0 0-28Z" fill="#26305f" /><circle cy="-14" r="4.4" fill="#26305f" /><circle cy="14" r="4.4" fill="#fff" /></g></>}
      {p.armor && <g stroke="#3a4356" strokeWidth="3"><path d="M92 296q58-34 116 0l4 98q-62 20-124 0Z" fill="#8a94a8" />{range(4).map((r) => <path key={r} d={range(8).map((i) => `M${94 + i * 14} ${318 + r * 20}q7 10 14 0`).join('')} fill="none" />)}{[121, 179].map((x) => <g key={x}><circle cx={x} cy="336" r="25" fill="#e6c46a" /><circle cx={x} cy="336" r="16" fill="#fff0b8" /><path d={`M${x - 9} 330q6-8 14-7`} stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /></g>)}<path d="M150 286v110" stroke={GOLD} strokeWidth="6" /></g>}
      <path d="M72 404q78 22 156 0v28q-78 22-156 0Z" fill={p.belt} />{[90, 116, 184, 210].map((x) => <rect key={x} x={x - 8} y="412" width="16" height="17" rx="4" fill={GOLD} />)}<rect x="134" y="412" width="32" height="24" rx="6" fill="#58b89a" stroke={GOLD} strokeWidth="4" />
    </>
  )
}
function LadyBody({ id, p }) {
  return (
    <>
      <path d="M88 306q12-38 62-48 50 10 62 48l-8 66H96Z" fill={`url(#${id}-b)`} />
      <path d="M116 262q34 10 68 0l8 8q-6 30-42 46-36-16-42-46Z" fill={`url(#${id}-s)`} /><path d="M108 266q6 36 42 54 36-18 42-54" fill="none" stroke={p.robe[1]} strokeWidth="10" strokeLinecap="round" /><path d="M108 266q6 36 42 54 36-18 42-54" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
      {/* Chuoi ngoc */}
      <path d="M127 246q23 12 46 0" fill="none" stroke="#fff6e6" strokeWidth="6" strokeDasharray="0 7" strokeLinecap="round" /><path d="M118 264q32 40 64 0" fill="none" stroke="#fff6e6" strokeWidth="6" strokeDasharray="0 8" strokeLinecap="round" /><circle cx="150" cy="286" r="6.5" fill="#58b89a" stroke={GOLD} strokeWidth="2.6" />
      <path d="M100 344q50 14 100 0 44 90 52 176H48q8-86 52-176Z" fill={`url(#${id}-k)`} /><g fill="none" stroke={p.skirt[1]} strokeWidth="3" opacity="0.45">{[-62, -38, -14, 14, 38, 62].map((d) => <path key={d} d={`M${150 + d * 0.5} 366q${d * 0.5} 70 ${d * 0.78} 154`} />)}</g>
      <g fill={p.motif} opacity="0.75">{[[92, 470], [208, 470], [150, 486], [118, 424], [182, 424]].map(([x, y]) => <g key={x}>{[0, 60, 120].map((a) => <ellipse key={a} cx={x} cy={y} rx="11" ry="3.6" transform={`rotate(${a} ${x} ${y})`} />)}</g>)}</g>
      <path d="M96 336q54 18 108 0l4 24q-58 18-116 0Z" fill={p.band} stroke={p.robe[1]} strokeWidth="2.6" /><path d="M100 350q50 14 100 0" stroke={p.robe[1]} strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" fill="none" />
      {p.peony ? <Peony x={150} y={356} r={20} c={['#a3143c', '#ffcf5a', '#fff0b8']} /> : <Flower x={150} y={354} r={14} fill="#fff" />}<path {...sway(150, 370)} d="M144 370q-14 60-8 120h12q-8-60 4-120ZM156 370q18 50 14 108h-12q4-56-10-106Z" fill={p.band} opacity="0.95" />
    </>
  )
}
// Tay ao dai khi mua Nghe Thuong: mot tay vut len, mot tay buong ra
const DanceArms = ({ id, light }) => (
  <g strokeLinejoin="round">
    <path {...sway(262, 170)} d="M250 176Q292 116 262 60 300 40 330 76q30 44 8 116-10 40 14 84-46-16-52-74-4-34-28-20Z" fill={`url(#${id}-r)`} opacity="0.95" /><path {...sway(262, 170)} d="M282 76q38 20 24 92-6 36 12 70" fill="none" stroke={GOLD} strokeWidth="4" />
    <path d="M196 296q52-20 50-116l30-2q14 112-60 166Z" fill={`url(#${id}-r)`} /><path d="M246 182l30-4" stroke={GOLD} strokeWidth="6" /><ellipse cx="260" cy="168" rx="12" ry="15" fill={light} /><path d="M256 158q-10-16-2-24M263 156q0-14 8-20" stroke={light} strokeWidth="6" strokeLinecap="round" fill="none" />
    <path {...sway(28, 340, 1)} d="M34 326Q-22 340-30 400q-6 50-40 70 54 20 76-32 12-44 44-60Z" fill={`url(#${id}-r)`} opacity="0.95" /><path {...sway(28, 340, 1)} d="M10 360q-24 30-28 64-6 24-24 38" fill="none" stroke={GOLD} strokeWidth="4" />
    <path d="M104 296q-24 40-74 32l2 34q70 16 88-22Z" fill={`url(#${id}-r)`} /><path d="M32 326v36" stroke={GOLD} strokeWidth="6" /><ellipse cx="22" cy="344" rx="14" ry="11" fill={light} />
  </g>
)

function Tang({ name, mood, talking, play }) {
  const p = WHO[name]
  const id = name
  const [light, dark] = p.skin ?? ['#ffeade', '#f9cdb6']
  const hair = p.hair ?? HAIR
  const dance = play && p.peony && !p.Prop
  const cloud = name === 'th-dao' && play
  const s = p.small ?? 1
  const flip = 'matrix(-1 0 0 1 300 0)'
  return (
    <g transform={`translate(${150 - 150 * s} ${520 - 520 * s}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-r`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.robe[0]} /><stop offset="1" stopColor={p.robe[1]} /></linearGradient>
        <Grad id={`${id}-s`} stops={[[0, light], [1, dark]]} />{p.skirt && <Grad id={`${id}-k`} stops={[[0, p.skirt[0]], [1, p.skirt[1]]]} />}{p.blouse && <Grad id={`${id}-b`} stops={[[0, p.blouse[0]], [1, p.blouse[1]]]} />}
        {p.shawl && <Grad id={`${id}-w`} stops={[[0, p.shawl[0], 0.95], [1, p.shawl[1], 0.7]]} />}<Glow id={`${id}-g`} color={p.glow ?? '#fff'} /><Glow id="th-pin" color="#fff0a0" />
      </defs>
      {p.glow && <><circle cx="150" cy="200" r="240" fill={`url(#${id}-g)`} className="film-glow" /><circle cx="150" cy="140" r="118" fill="none" stroke="#fff" strokeWidth="4" opacity="0.7" /><circle cx="150" cy="140" r="130" fill="none" stroke="#cfeaff" strokeWidth="3" strokeDasharray="3 14" strokeLinecap="round" /></>}
      {/* Khan lua vong sau lung */}
      {p.shawl && <g fill="none" stroke={`url(#${id}-w)`} strokeWidth="17" strokeLinecap="round"><path {...sway(90, 300)} d={p.float ? 'M88 300Q-30 220 0 110T-10 -10' : 'M88 310Q-6 280 6 380T-4 516'} /><path {...sway(210, 300, 1.4)} d={p.float ? 'M212 300q118-80 88-190t10-120' : 'M212 310q94-30 82 70t10 136'} /></g>}
      {p.back(hair)}<path d="M129 222h42v54q-21 20-42 0Z" fill={dark} />
      {p.man ? <ManBody id={id} p={p} /> : <LadyBody id={id} p={p} />}
      {p.under?.()}
      {dance ? <DanceArms id={id} light={light} /> : [1, -1].map((k) => (
        <g key={k} transform={k < 0 ? flip : undefined}><path d={SLEEVE} fill={`url(#${id}-r)`} /><path d="M54 488q44 12 92-26" stroke={p.man ? p.trim : GOLD} strokeWidth={p.man ? 9 : 6} fill="none" /><path d="M68 340q-16 46-16 98M84 330q-8 40-6 78" stroke={p.robe[1]} strokeWidth="4" fill="none" opacity="0.55" strokeLinecap="round" />
          {p.armor && <path d="M60 340Q64 300 104 288l4 44q-20 10-26 36Z" fill="#a8b2c4" stroke="#3a4356" strokeWidth="3" />}{p.dragon === true && <circle cx="72" cy="396" r="16" fill="none" stroke="#c8542a" strokeWidth="5" strokeDasharray="8 5" opacity="0.7" />}</g>
      ))}
      {!dance && <><ellipse cx="142" cy="444" rx="15" ry="12" fill={light} /><ellipse cx="161" cy="446" rx="15" ry="12" fill={dark} /></>}
      {p.Prop && (p.always || play) && <p.Prop />}
      {p.man && <g fill={dark}><ellipse cx="95" cy="162" rx="9" ry="14" /><ellipse cx="205" cy="162" rx="9" ry="14" /></g>}
      <path d={p.wideFace ? 'M94 146c0-44 24-64 56-64s56 20 56 64c4 54-22 92-56 92s-60-38-56-92Z' : 'M96 146c0-44 24-64 54-64s54 20 54 64c0 52-26 90-54 90s-54-38-54-90Z'} fill={`url(#${id}-s)`} />
      <Face id={id} mood={mood} talking={talking} eye={p.eye ?? '#5b3524'} brow={p.brow ?? HAIR} lip={p.lip ?? p.face ?? '#b3594c'} blush={p.blush} />
      {p.over?.({ talking })}{p.front(hair)}
      {!p.man && <g fill={GOLD}>{[95, 205].map((x) => <g key={x}><circle cx={x} cy="188" r="4.6" /><path d={`M${x} 192v14`} stroke={GOLD} strokeWidth="2.4" /><circle cx={x} cy="209" r="4.6" fill="#58b89a" /></g>)}</g>}
      {cloud && <g fill="#fff"><path d="M-40 520q-6-46 40-50 10-40 56-30 30-30 70-6 44-26 74 8 50-14 64 32 44 4 40 46Z" /><path d="M-10 506q10-20 36-14M70 480q20-20 48-8M190 488q22-20 46 0" fill="none" stroke="#a8c4ee" strokeWidth="6" strokeLinecap="round" /></g>}
    </g>
  )
}

/* ---------- Nguoi linh phi ngua cho vai ---------- */
function Rider({ mood, talking }) {
  return (
    <>
      <defs><Grad id="th-hs" stops={[[0, '#c9753c'], [1, '#7a3a20']]} /><Grad id="th-rs" stops={[[0, '#f6cfa4'], [1, '#d99a6c']]} /></defs>
      <g className="film-steam" fill="#fff2d0" opacity="0.7"><circle cx="270" cy="500" r="22" /><circle cx="312" cy="488" r="16" /><circle cx="230" cy="512" r="15" /></g>
      <path {...sway(262, 330)} d="M256 326q54-20 76 34 8 34 34 44-44 18-66-22-14-30-46-22Z" fill="#3a1c18" />
      <g fill="none" stroke="#6a301c" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"><path d="M112 392L70 430 34 416M236 396l34 40-8 46" /></g>
      <path d="M250 392q40-60 6-88-30-20-80-14t-86 0q-34 40-14 84 24 38 80 34t94-16Z" fill="url(#th-hs)" />
      <g fill="none" stroke="#a85a30" strokeWidth="25" strokeLinecap="round" strokeLinejoin="round"><path d="M94 390L52 398 22 446M218 400l58 22 32 48" /></g><g stroke="#2a1614" strokeWidth="25" strokeLinecap="round"><path d="M24 442l-4 8M306 468l4 7M36 416l-6-2M262 480v6" /></g>
      {/* Co va dau ngua */}
      <path d="M124 380Q72 350 62 262l44-34q50 34 62 90Z" fill="url(#th-hs)" /><path d="M64 270q-34 6-60 44-14 24 2 36 16 8 30-10 26-8 48-22 24-20 22-52-10-30-42 4Z" fill="#c9753c" /><path d="M4 314q-14 24 2 36 16 8 30-10-14-22-32-26Z" fill="#8a4a30" />
      <path d="M72 254l-4-32 22 16M92 236l8-30 16 24" fill="#c9753c" stroke="#7a3a20" strokeWidth="3" strokeLinejoin="round" /><path {...sway(110, 240)} d="M82 246q20-30 46-14 40 28 48 78-26-6-34-26-4 10-16 8 2-14-10-22-6 6-14 0 2-14-20-24Z" fill="#3a1c18" /><path d="M56 268l22 66M46 306q20 14 40 8" stroke="#e2314d" strokeWidth="6" fill="none" /><path d="M84 312q40 40 88 26" stroke="#e2314d" strokeWidth="5" fill="none" /><circle cx="84" cy="314" r="7" fill={GOLD} />
      <g className="film-blink" style={{ transformOrigin: '52px 292px' }}><circle cx="52" cy="292" r="9" fill="#fff" /><circle cx="50" cy="293" r="6" fill="#1a1216" /><circle cx="48" cy="290" r="2" fill="#fff" /></g><ellipse cx="12" cy="332" rx="4" ry="3" fill="#2a1614" />{mood === 'sad' ? <><path d="M18 350q10-8 20-6" stroke="#2a1614" strokeWidth="3.4" fill="none" strokeLinecap="round" /><path d="M16 350q-2 18 8 18t8-20Z" fill="#ff8d9c" /></> : <path d="M14 348q12 6 24-6" stroke="#2a1614" strokeWidth="3.4" fill="none" strokeLinecap="round" />}
      {/* Yen va gio vai */}
      <path d="M150 294h84q16 40 2 70h-80q-16-30-6-70Z" fill="#c2264e" stroke={GOLD} strokeWidth="4" />
      <g transform="translate(246 292)"><Leaf x={-14} y={-24} a={-140} /><Leaf x={16} y={-24} a={-30} fill="#6fb04a" />{[[-22, -8], [0, -10], [22, -8], [-11, -26], [12, -27]].map(([x, y]) => <Lychee key={`${x}${y}`} x={x} y={y} r={13} />)}<path d="M-40-4h80l-8 52h-64Z" fill="#d9a657" stroke="#8a5a2a" strokeWidth="3" /><path d="M-38 12h76M-35 30h70M-20-4l4 52M0-4v52M20-4l-4 52" stroke="#8a5a2a" strokeWidth="2.6" /></g>
      {/* Nguoi */}
      <path d="M160 300q-12 50 0 82 6 14 22 10-2-40 16-86Z" fill="#3a3f5e" /><path d="M156 378q-10 26 12 28h22l-4-28Z" fill="#1f1722" /><path d="M140 306q-6-74 40-88 48 10 44 88-40 20-84 0Z" fill="#4f7fd0" /><path d="M150 232q30 34 66 0l4 34q-36 24-72 0Z" fill="#8a94a8" stroke="#3a4356" strokeWidth="3" /><path d="M140 292q44 16 84 0v14q-44 18-84 0Z" fill="#e2414a" /><path d="M208 244q-20 60-78 72" fill="none" stroke="#3a62ac" strokeWidth="26" strokeLinecap="round" /><circle cx="124" cy="318" r="12" fill="#f0c090" />
      <g transform="translate(76 52) scale(0.7)"><path d="M94 172c-10-70 14-98 56-98s66 28 56 98l-10 22h-92Z" fill={HAIR} /><path d="M130 222h40v50h-40Z" fill="#d99a6c" /><path d="M96 146c0-44 24-64 54-64s54 20 54 64c0 52-26 90-54 90s-54-38-54-90Z" fill="url(#th-rs)" /><Face id="th-linh" mood={mood} talking={talking} eye="#4a2c1c" brow={HAIR} lip="#b3594c" /><SideHair c={HAIR} />
        <path d="M86 118Q84 56 150 54t64 64q-62-26-128 0Z" fill="#e2414a" /><path d="M86 118q64-28 128 0v-13q-64-28-128 0Z" fill="#ffcf5a" /><path {...sway(208, 104)} d="M206 104q50-20 90 10-34-2-48 18-20-4-42-14Z" fill="#e2414a" /><path d="M104 88q18-22 44-22" stroke="#ff9a8a" strokeWidth="5" fill="none" strokeLinecap="round" /><path className="film-tear" d="M222 130q-8 14 0 18 8-4 0-18Z" fill="#8fd3ff" /></g>
    </>
  )
}

/* ---------- Chim lien canh: moi con mot canh, bay sat ben nhau ---------- */
const Half = ({ id, c, mood, talking }) => (
  <g>
    {/* Duoi dai */}
    {[[0, 0], [16, 1], [32, 2]].map(([d, i]) => <g key={d} {...sway(136, 320, i)}><path d={`M136 316Q${104 - d * 1.4} 390 ${120 - d * 2} 440T${86 - d * 2.4} ${530 - d}`} fill="none" stroke={i % 2 ? c.gold : c.a} strokeWidth={13 - i * 2} strokeLinecap="round" /><circle cx={86 - d * 2.4} cy={530 - d} r="15" fill={c.b} /><circle cx={86 - d * 2.4} cy={530 - d} r="8" fill={c.gold} /><circle cx={86 - d * 2.4} cy={530 - d} r="3.6" fill={c.d} /></g>)}
    {/* Canh lon */}
    <g {...sway(116, 250)}><path d="M126 226Q70 160 4 146-50 130-84 74q-10 60 16 96-26 2-38-12 6 46 46 62-20 8-34 0 20 36 60 38-12 12-26 10 40 28 86 14 60-8 100 22Z" fill={`url(#${id}-w)`} /><path d="M118 236Q66 190 10 180-28 170-58 138M116 252Q60 214 0 214q-26-2-46-12M112 268Q70 244 18 250" fill="none" stroke={c.gold} strokeWidth="5" strokeLinecap="round" /><path d="M124 230Q88 184 40 168" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.65" /></g>
    <path d="M150 152q-52 6-52 76 0 70 40 104 8 6 12 6Z" fill={`url(#${id}-b)`} /><path d="M150 214q-28 6-28 48t28 62Z" fill={c.belly} /><g fill="none" stroke={c.a} strokeWidth="3" opacity="0.7"><path d="M130 250q8 8 18 0M130 270q8 8 18 0M134 290q6 8 14 0" /></g>
    {/* Dau nghieng vao nhau */}
    <g transform="rotate(8 118 160)"><path d="M92 122Q60 96 66 58M100 112Q84 70 104 40M112 108q0-40 26-58" fill="none" stroke={c.gold} strokeWidth="5" strokeLinecap="round" /><g fill={c.b}><circle cx="66" cy="56" r="9" /><circle cx="104" cy="38" r="9" /><circle cx="139" cy="48" r="9" /></g>
      <circle cx="108" cy="152" r="45" fill={`url(#${id}-b)`} /><ellipse cx="116" cy="164" rx="30" ry="27" fill={c.belly} />
      {mood === 'happy' && !talking ? <g fill="none" stroke="#241a26" strokeWidth="5" strokeLinecap="round"><path d="M86 152q8-11 17 0M118 152q8-11 17 0" /></g> : [95, 127].map((x) => <g key={x} className="film-blink" style={{ transformOrigin: `${x}px 150px` }}><circle cx={x} cy="150" r={mood === 'shock' ? 10 : 8} fill="#241a26" /><circle cx={x + 3} cy="147" r="3" fill="#fff" /></g>)}
      <path d="M102 163q9-6 18 0l-9 14Z" fill="#ffb02e" stroke="#d9822a" strokeWidth="2" strokeLinejoin="round" />{talking && <path className="film-talk" style={{ transformOrigin: '111px 172px' }} d="M104 172h14l-7 14Z" fill="#a3283c" />}{mood === 'sad' && <path className="film-tear" d="M94 162q-7 11 0 14 7-3 0-14Z" fill="#8fd3ff" />}<g fill="#ff7d92" opacity="0.6"><circle cx="82" cy="168" r="8" /><circle cx="138" cy="168" r="8" /></g></g>
  </g>
)
const BLUE = { a: '#2f8fd0', b: '#6fe0e0', d: '#1f4f9a', gold: '#ffd86b', belly: '#eafcff' }
const ROSE = { a: '#e2466e', b: '#ff9ab0', d: '#a3183c', gold: '#ffd86b', belly: '#fff0ec' }
function Lovebirds(q) {
  return (
    <>
      <defs>{[['th-c1', BLUE], ['th-c2', ROSE]].map(([id, c]) => <g key={id}><Grad id={`${id}-w`} h stops={[[0, c.b], [0.5, c.a], [1, c.d]]} /><Grad id={`${id}-b`} stops={[[0, c.b], [1, c.a]]} /></g>)}<Glow id="th-cg" color="#fff3c0" /></defs>
      <circle cx="150" cy="230" r="250" fill="url(#th-cg)" className="film-glow" /><g transform="translate(0 -48)"><Half id="th-c1" c={BLUE} {...q} /><g transform="matrix(-1 0 0 1 300 0)"><Half id="th-c2" c={ROSE} {...q} /></g>
      <path d="M150 238q-14-18-24-6-6 12 24 32 30-20 24-32-10-12-24 6Z" fill="#ff5f7a" stroke="#fff" strokeWidth="4" className="film-glow" /></g><g fill="#fff">{range(10).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={(i * 71) % 300} cy={60 + ((i * 97) % 420)} r="3" />)}</g>
    </>
  )
}

const human = (name) => ({ Art: (q) => <Tang name={name} {...q} /> })
export const people = { ...Object.fromEntries(Object.keys(WHO).map((k) => [k, human(k)])), 'th-linh': { Art: Rider }, 'th-chim': { Art: Lovebirds } }

/* ---------- Kien truc ---------- */
// Mai cong nha Duong: ngoi vang, bo noc, dau dao vut len
const TangRoof = ({ x, y, w, h, c }) => (
  <g>
    <path d={`M${x - w / 2 - 30} ${y - 12}q34 10 ${w * 0.18 + 30}-${h - 12}h${w * 0.64}q${w * 0.18 - 4} ${h - 2} ${w * 0.18 + 30} ${h - 12}-8 14-30 16H${x - w / 2}q-22-2-30-16Z`} fill={`url(#${c.id})`} />
    <g stroke={c.line} strokeWidth="2" opacity="0.55">{range(Math.floor(w / 13)).map((i) => { const k = i - (Math.floor(w / 13) - 1) / 2; return <path key={i} d={`M${x + k * 13} ${y}Q${x + k * 10} ${y - h * 0.4} ${x + k * 8.6} ${y - h}`} fill="none" /> })}</g>
    <path d={`M${x - w / 2 - 30} ${y - 12}q8 14 30 16h${w}q22-2 30-16`} fill="none" stroke={c.edge} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${x - w * 0.33} ${y - h}h${w * 0.66}`} stroke={c.edge} strokeWidth="9" strokeLinecap="round" />
    {[-1, 1].map((k) => <path key={k} d={`M${x + k * w * 0.33} ${y - h + 4}q${k * 4}-16 ${k * -9}-22 ${k * 18}-6 ${k * 20} 12 0 10-${k * 0} 12Z`} fill={c.edge} />)}
  </g>
)
const Hall = ({ x, y, s = 1, c, lit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-128-92h256v92h-256Z" fill={c.wall} />{[-120, -72, -24, 24, 72, 120].map((k) => <path key={k} d={`M${k - 6}-92h12V0h-12Z`} fill={c.col} />)}
    {[-96, -48, 48, 96].map((k) => <g key={k}><path d={`M${k - 15}-68h30v52h-30Z`} fill={lit} /><path d={`M${k - 15}-68h30v52h-30ZM${k - 5}-68v52M${k + 5}-68v52M${k - 15}-42h30`} fill="none" stroke={c.col} strokeWidth="2.6" /></g>)}<path d="M-18-74h36V0h-36Z" fill={c.door} /><path d="M-18-74h36V0h-36ZM0-74V0" fill="none" stroke={GOLD} strokeWidth="2.6" />
    <path d="M-134-104h268v14h-268Z" fill={c.beam} /><path d="M-128-97h256" stroke={GOLD} strokeWidth="4" strokeDasharray="4 9" /><TangRoof x={0} y={-104} w={270} h={42} c={c} />
    <path d="M-80-178h160v34h-160Z" fill={c.col} />{[-60, -30, 0, 30, 60].map((k) => <path key={k} d={`M${k - 9}-172h18v24h-18Z`} fill={lit} />)}<TangRoof x={0} y={-176} w={176} h={52} c={c} />
  </g>
)

/* ---------- Boi canh ---------- */
const PINK = ['#d42a63', '#ff6f9c', '#ffc0d4']
const RED = ['#a3102c', '#e2314d', '#ff8a8a']
const WHITE = ['#f2c0d0', '#ffe6ee', '#ffffff']
const VIO = ['#8a3fa8', '#c47ae0', '#f0d0ff']
const PeonyBush = ({ x, y, s = 1, cs, leaf = ['#2f7f4a', '#4fa85c'] }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-76 60q-22-40 12-58 0-34 40-30 26-28 56 0 40-6 42 32 30 20 8 56Z" fill={leaf[0]} />{range(11).map((i) => <Leaf key={i} x={-62 + i * 11} y={14 + ((i * 17) % 34)} a={-150 + i * 26} fill={leaf[1]} s={0.8} />)}{[[-44, 4, 21], [-6, -22, 25], [38, -2, 22], [-20, 26, 19], [22, 30, 18]].map(([a, b, r], i) => <Peony key={a} x={a} y={b} r={r} c={cs[i % cs.length]} />)}</g>

function Palace() {
  const c = { id: 'th-pr', edge: '#ffe08a', line: '#a8641a', wall: '#fbe6c0', col: '#c02a30', beam: '#2f7f78', door: '#8f1d2c' }
  return (
    <>
      <defs><Grad id="th-pa" stops={[[0, '#58b8f0'], [0.3, '#ffe0b8'], [0.55, '#fff3c8']]} /><Grad id="th-pr" stops={[[0, '#ffd24a'], [1, '#d98a1c']]} /><Glow id="th-ps" color="#fff6c0" /><Grad id="th-pc" stops={[[0, '#c8243c'], [1, '#e84a50']]} /></defs>
      <rect width="400" height="720" fill="url(#th-pa)" /><circle cx="200" cy="230" r="230" fill="url(#th-ps)" className="film-glow" /><g className="film-drift"><Cloud x={-10} y={150} s={1.1} /><Cloud x={270} y={120} s={1} /><Cloud x={150} y={190} s={0.7} o={0.6} /></g><Birds stroke="#a5605c" />
      <path d="M0 350q60-60 120-24t140-16 140 10v90H0Z" fill="#c4dcb0" /><g opacity="0.75"><Hall x={42} y={390} s={0.5} c={c} lit="#ffd98a" /><Hall x={358} y={390} s={0.5} c={c} lit="#ffd98a" /></g>
      {[[92, 380], [308, 380]].map(([x, y]) => <g key={x} {...sway(x, y)}><path d={`M${x} ${y - 100}q26 40 16 100h-32q-10-60 16-100Z`} fill="#4f9a6a" /><path d={`M${x} ${y - 100}q-6 50 0 100h-16q-10-60 16-100Z`} fill="#7cc488" opacity="0.6" /></g>)}
      <Hall x={200} y={398} s={0.98} c={c} lit="#ffd27a" /><g><rect x="172" y="268" width="56" height="24" rx="3" fill="#17487a" stroke={GOLD} strokeWidth="3" transform="translate(0 28)" /><text x="200" y="315" textAnchor="middle" fontSize="18" fill="#ffe9a8" lang="zh-CN">长安</text></g>
      {/* Tham cam thach */}
      <path d="M44 396h312l16 24H28Z" fill="#fffaf0" /><path d="M28 420h344l20 30H8Z" fill="#eadfce" /><g stroke="#cbb99e" strokeWidth="5" strokeLinecap="round">{range(8).map((i) => <path key={i} d={`M${48 + i * 14} 396v-16M${352 - i * 14} 396v-16`} />)}</g><path d="M44 380h108M248 380h108" stroke="#fffaf0" strokeWidth="7" strokeLinecap="round" /><path d="M0 448q200-14 400 0v272H0Z" fill="#f0d8ac" />
      <path d="M170 396h60l84 324H86Z" fill="url(#th-pc)" /><path d="M174 396L96 720M226 396l78 324" stroke={GOLD} strokeWidth="4" /><g stroke="#8f1428" strokeWidth="3" opacity="0.4"><path d="M166 410h68M162 424h76M157 440h86" /></g>
      {[[128, 440], [272, 440]].map(([x, y]) => <g key={x}><path d={`M${x - 20} ${y}h40l-5 26h-30Z`} fill="#c98a2a" stroke="#ffe08a" strokeWidth="3" /><path d={`M${x - 14} ${y + 26}l-3 12M${x + 14} ${y + 26}l3 12`} stroke="#8a5a1a" strokeWidth="6" strokeLinecap="round" /><g className="film-steam" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"><path d={`M${x} ${y - 8}q-12-16 0-32t0-30`} /></g></g>)}
      <PeonyBush x={46} y={500} s={1.05} cs={[PINK, WHITE, RED]} /><PeonyBush x={356} y={502} s={1.05} cs={[WHITE, PINK, VIO]} /><PeonyBush x={16} y={590} s={1.2} cs={[RED, VIO, PINK]} /><PeonyBush x={388} y={592} s={1.2} cs={[PINK, RED, WHITE]} /><Petals n={14} fill="#ff9fbe" />
    </>
  )
}

const Candle = ({ x, y }) => <g><circle cx={x} cy={y - 30} r="34" fill="url(#s-lamp)" className="film-glow" /><path d={`M${x - 5} ${y - 24}h10V${y}h-10Z`} fill="#fff0e0" /><path d={`M${x - 14} ${y}h28l-6 8h-16Z`} fill={GOLD} /><path className="film-talk" style={{ transformOrigin: `${x}px ${y - 24}px`, animationDuration: '1.3s' }} d={`M${x} ${y - 46}q9 12 0 22-9-10 0-22Z`} fill="#ffd45a" /></g>
function Feast() {
  const c = { id: 'th-fr', edge: '#ffcf6a', line: '#3a1a30', wall: '#6a2a4a', col: '#a3243c', beam: '#2a4a7a', door: '#4a1430' }
  return (
    <>
      <defs><Grad id="th-fe" stops={[[0, '#120c3a'], [0.35, '#3a2274'], [0.6, '#8a3f80']]} /><Grad id="th-fr" stops={[[0, '#c8862a'], [1, '#6a3420']]} /><Glow id="th-fm" color="#fff2c0" /><Glow id="s-lamp" color="#ffb25a" a={0.8} /><Grad id="th-ff" stops={[[0, '#7a2440'], [1, '#2a0f2c']]} /><Grad id="th-fd" stops={[[0, '#ff5f6e'], [1, '#a31c4a']]} /></defs>
      <rect width="400" height="720" fill="url(#th-fe)" /><Stars n={44} h={300} /><Moon x={200} y={176} r={52} id="th-fm" /><g className="film-drift"><Cloud x={40} y={214} s={1.1} fill="#d0a8f0" o={0.4} /><Cloud x={226} y={150} s={1} fill="#d0a8f0" o={0.35} /></g>
      <Hall x={200} y={416} s={0.86} c={c} lit="#ffc45a" /><circle cx="200" cy="380" r="170" fill="url(#s-lamp)" className="film-glow" opacity="0.6" />
      <path d="M0 412h400v308H0Z" fill="url(#th-ff)" />{/* San mua hinh hoa sen */}
      <ellipse cx="200" cy="500" rx="190" ry="66" fill="#c98a2a" /><ellipse cx="200" cy="496" rx="180" ry="60" fill="#a3183c" /><ellipse cx="200" cy="496" rx="150" ry="48" fill="none" stroke={GOLD} strokeWidth="4" /><g fill="#e8566a" stroke={GOLD} strokeWidth="2">{range(12).map((i) => <path key={i} d="M0 0Q-16-40 0-84 16-40 0 0Z" transform={`translate(200 496) scale(1.3 0.42) rotate(${i * 30})`} />)}</g><ellipse cx="200" cy="470" rx="110" ry="24" fill="#ffd98a" opacity="0.3" className="film-shimmer" />
      {/* Ban tiec */}
      {[[70, 446], [330, 446]].map(([x, y]) => <g key={x}><path d={`M${x - 46} ${y}h92v10h-92Z`} fill="#5a1f2c" /><path d={`M${x - 46} ${y}h92`} stroke={GOLD} strokeWidth="4" /><path d={`M${x - 38} ${y + 10}l-4 26M${x + 38} ${y + 10}l4 26`} stroke="#5a1f2c" strokeWidth="8" /><Lychee x={x - 12} y={y - 12} r={7} /><Lychee x={x + 2} y={y - 12} r={7} /><Lychee x={x - 5} y={y - 23} r={7} /><path d={`M${x - 24} ${y - 7}h38l-6 7h-26Z`} fill="#e9fbf4" /><path d={`M${x + 24} ${y}q-10-10-2-20l-2-10h12l-2 10q8 10-2 20Z`} fill="#58b89a" /></g>)}<Candle x={34} y={445} /><Candle x={366} y={445} />
      {/* Cot son, man lua, day den long */}
      {[14, 386].map((x) => <g key={x}><path d={`M${x - 16} 60h32v500h-32Z`} fill="#b0243a" /><path d={`M${x - 10} 60v500`} stroke="#e86a6a" strokeWidth="5" opacity="0.6" /><path d={`M${x - 20} 540h40v24h-40Z`} fill="#e8d6b0" /><path d={`M${x - 18} 118h36M${x - 18} 134h36`} stroke={GOLD} strokeWidth="6" /></g>)}
      <path d="M0 0h400v86q-50 34-100 0t-100 0-100 0T0 86Z" fill="url(#th-fd)" /><path d="M0 86q50 34 100 0t100 0 100 0 100 0" fill="none" stroke={GOLD} strokeWidth="6" />{[[1, 34], [-1, 366]].map(([k, x]) => <path key={x} {...sway(x, 80)} d={`M${x - 34 * k} 80h${70 * k}q-6 130 ${-34 * k} 240 ${-10 * k} 60 ${-30 * k} 100Z`} fill="url(#th-fd)" opacity="0.94" />)}{[[36, 260], [364, 260]].map(([x, y]) => <path key={x} d={`M${x - 26} ${y}q26 14 52 0`} stroke={GOLD} strokeWidth="8" fill="none" strokeLinecap="round" />)}
      {[[100, 136, 0], [152, 112, 1.2], [248, 112, 2.1], [300, 136, 0.6], [78, 232, 1.8], [322, 232, 2.6]].map(([x, y, w]) => <Lantern key={x} x={x} y={y} r={15} wait={w} />)}<g fill="#ffe08a">{range(14).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.8}s` }} cx={50 + ((i * 83) % 300)} cy={250 + ((i * 47) % 250)} r="2.8" />)}</g>
    </>
  )
}

// Duong cho vai: nang dep, cay vai sai qua
const LycheeTree = ({ x, y, k = 1 }) => <g transform={`translate(${x} ${y}) scale(${k} 1)`}><path d="M-16 330Q4 200-10 110l26-6q8 100 14 226Z" fill="#7a5236" /><path d="M0 170q30-30 60-34" stroke="#7a5236" strokeWidth="13" fill="none" strokeLinecap="round" /><g {...sway(0, 160)}>{[[-40, 80, 60, '#2f7f4a'], [30, 50, 66, '#3a9152'], [84, 100, 46, '#2f7f4a'], [6, 110, 56, '#4fa85c'], [60, 74, 40, '#5fb865']].map(([a, b, r, f]) => <circle key={a} cx={a} cy={b} r={r} fill={f} />)}{range(14).map((i) => <Leaf key={i} x={-60 + ((i * 41) % 160)} y={20 + ((i * 29) % 120)} a={i * 47} fill="#7cc86a" s={0.7} />)}{[[70, 128], [18, 146], [-30, 124], [100, 92], [40, 66]].map(([a, b]) => <g key={a}>{[[0, 0], [15, 4], [-13, 8], [4, 18], [17, 21], [-6, 26]].map(([p, q]) => <Lychee key={`${p}${q}`} x={a + p} y={b + q} r={10} />)}</g>)}</g></g>
function SunnyRoad() {
  return (
    <>
      <defs><Grad id="th-rd" stops={[[0, '#3aa4e8'], [0.36, '#b4e8f4'], [0.6, '#fff0c0']]} /><Glow id="th-rds" color="#fffbd0" /></defs>
      <rect width="400" height="720" fill="url(#th-rd)" /><circle cx="250" cy="150" r="130" fill="url(#th-rds)" className="film-glow" /><circle cx="250" cy="150" r="30" fill="#fffbe0" /><g className="film-drift"><Cloud x={120} y={220} s={1.1} /><Cloud x={-20} y={150} /><Cloud x={300} y={250} s={0.8} o={0.7} /></g><Birds />
      <path d="M20 400Q60 250 96 260t40 60q30-110 62-100t40 90q30-70 54-60t80 150Z" fill="#8fc8d0" /><path d="M0 400q50-90 90-70t60 40q50-70 90-40t70 20q40-30 90 0v100H0Z" fill="#74b89a" /><Mist y={388} o={0.5} />
      <path d="M0 420q90-40 190-10t210-14v324H0Z" fill="#8fd070" />{range(5).map((i) => <path key={i} d={`M0 ${440 + i * 16}q200-${26 - i * 4} 400-6`} stroke="#5fae52" strokeWidth="5" fill="none" opacity="0.5" />)}<path d="M232 412q30 16-20 34-120 40-150 274h300q10-190-90-260-26-20-22-48Z" fill="#f2d79a" /><path d="M238 418q30 20-10 38-110 54-120 264M246 418q-4 30 24 50 70 80 60 252" fill="none" stroke="#fff0c8" strokeWidth="6" opacity="0.7" />
      <g className="film-steam" fill="#fff0c8" opacity="0.7"><circle cx="140" cy="500" r="20" /><circle cx="170" cy="488" r="14" /><circle cx="262" cy="506" r="17" /></g>
      {/* Tram dich */}
      <g transform="translate(300 416)"><path d="M-30-44h60V0h-60Z" fill="#f6e2b8" /><path d="M-10-30h20V0h-20Z" fill="#7a3a2a" /><path d="M-46-42q20-6 26-28h40q6 22 26 28Z" fill="#b8472f" /><path d="M46 0v-84" stroke="#7a4a2a" strokeWidth="4" /><path {...sway(46, -80)} d="M46-82h36l-8 12 8 12h-36Z" fill="#e2314d" /></g>
      <LycheeTree x={18} y={170} /><LycheeTree x={392} y={250} k={-1} />{range(12).map((i) => <Flower key={i} x={(i * 67) % 400} y={530 + ((i * 31) % 60)} r={6} fill={['#fff', '#ffd23c', '#ff8fb0'][i % 3]} />)}
    </>
  )
}
const Smoke = ({ x, y, s = 1, wait = 0 }) => <g {...sway(x, y, wait)}><g transform={`translate(${x} ${y}) scale(${s})`} fill="#2c1a34" opacity="0.62"><path d="M-14 0q-26-50 0-90-30-50 10-90-30-50 30-90 60 10 30 60 40 40 0 84 30 50-6 84 10 26-16 42Z" /><path d="M0-10q-10-50 10-84-14-50 14-84" fill="none" stroke="#7a4a5c" strokeWidth="9" strokeLinecap="round" opacity="0.6" /></g></g>
const Banner = ({ x, y, h = 190, f = '#8f1d2c', wait = 0 }) => <g><path d={`M${x} ${y}v${h}`} stroke="#2a1420" strokeWidth="6" strokeLinecap="round" /><path d={`M${x} ${y - 14}l7 14h-14Z`} fill="#c9ced9" /><path {...sway(x, y, wait)} d={`M${x} ${y + 6}q30-12 66 6l-16 20 18 24q-38-8-68 6Z`} fill={f} stroke="#ffb04a" strokeWidth="3" /></g>
function WarRoad() {
  return (
    <>
      <defs><Grad id="th-wr" stops={[[0, '#1a1030'], [0.3, '#5a1f44'], [0.5, '#d8502e'], [0.62, '#ffb04a']]} /><Glow id="th-wf" color="#ffc04a" /></defs>
      <rect width="400" height="720" fill="url(#th-wr)" /><Stars n={16} h={130} /><ellipse cx="200" cy="380" rx="300" ry="150" fill="url(#th-wf)" className="film-glow" />
      {/* Thanh Truong An phia xa trong khoi lua */}
      <Smoke x={110} y={350} s={1.1} /><Smoke x={300} y={340} s={0.95} wait={2} /><Smoke x={216} y={336} s={0.7} wait={1} />
      <g fill="#3a1630"><path d="M30 356h340v54H30Z" /><path d={range(17).map((i) => `M${32 + i * 20} 356v-9h11v9Z`).join('')} /><path d="M150 356v-34h100v34ZM136 326q18-6 24-24h80q6 18 24 24ZM60 356v-24h44v24ZM50 334q14-4 18-18h28q4 14 18 18ZM296 356v-24h44v24ZM286 334q14-4 18-18h28q4 14 18 18Z" /></g><g fill="#ffcf5a" className="film-glow"><path d="M186 410v-30q14-14 28 0v30ZM166 332h12v14h-12ZM194 332h12v14h-12ZM222 332h12v14h-12ZM72 338h8v10h-8ZM86 338h8v10h-8ZM308 338h8v10h-8ZM322 338h8v10h-8Z" /></g>
      {[[60, 352, 1], [128, 354, 0.7], [276, 352, 0.8], [346, 354, 1.05]].map(([x, y, s], i) => <g key={x} className="film-talk" style={{ transformOrigin: `${x}px ${y}px`, animationDuration: `${1.1 + i * 0.2}s` }}><path d={`M${x} ${y - 44 * s}q${24 * s} ${24 * s} ${10 * s} ${46 * s}h${-20 * s}q${-14 * s}-${24 * s} ${10 * s}-${46 * s}Z`} fill="#ff6a2e" /><path d={`M${x} ${y - 24 * s}q${12 * s} ${12 * s} ${5 * s} ${26 * s}h${-10 * s}q${-6 * s}-${14 * s} ${5 * s}-${26 * s}Z`} fill="#ffe08a" /></g>)}
      <path d="M0 404q100-22 200-6t200-8v330H0Z" fill="#4a1f38" /><path d="M0 450q200-30 400 0v270H0Z" fill="#331530" /><path d="M204 402q24 20-20 40-120 60-140 278h300q-6-190-90-262-30-26-30-56Z" fill="#8a4a44" /><path d="M210 408q16 26-20 46-100 70-108 266M218 408q4 30 30 56 60 80 60 256" fill="none" stroke="#d8845a" strokeWidth="5" opacity="0.5" />
      {/* Doan quan noi buoc */}
      <g fill="#1f0c20">{range(9).map((i) => { const x = 146 + i * 13; return <g key={i}><circle cx={x} cy={428 - (i % 2) * 5} r="5" /><path d={`M${x - 6} ${450 - (i % 2) * 4}q0-18 6-18t6 18Z`} /><path d={`M${x + 6} ${446}v-40`} stroke="#1f0c20" strokeWidth="2" /></g> })}</g>
      <Banner x={56} y={262} h={260} wait={1} /><Banner x={322} y={272} h={250} f="#2f3f7a" />{[[14, 1], [388, -1]].map(([x, k]) => <g key={x} transform={`translate(${x} 0) scale(${k} 1)`} fill="none" stroke="#1a0a1c" strokeLinecap="round"><path d="M0 600Q16 420-4 250" strokeWidth="24" /><path d="M4 400q40-40 46-90M2 330Q36 290 34 240M-2 280q-10-50 16-90M30 356q26-4 40-24" strokeWidth="9" /></g>)}
      <g fill="#ffb04a">{range(22).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.7}s`, animationDuration: `${4 + (i % 4)}s` }} cx={(i * 73) % 400} cy={220 + ((i * 59) % 320)} r={1.8 + (i % 3)} />)}</g><Mist y={440} fill="#d88a6a" o={0.22} />
    </>
  )
}
const Road = ({ night }) => (night ? <WarRoad /> : <SunnyRoad />)

const Lotus = ({ x, y, s = 1, c = ['#ff8fb4', '#ffd3e2'] }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy="16" rx="46" ry="11" fill="#5f9a6a" /><g fill={c[0]}>{[-60, -32, 32, 60].map((a) => <path key={a} d="M0 10Q-16-12 0-38 16-12 0 10Z" transform={`rotate(${a} 0 10)`} />)}</g><path d="M0 10Q-18-14 0-44 18-14 0 10Z" fill={c[1]} /></g>
const LEAVES = ['#e8742e', '#d8402c', '#f2b03a', '#b8562a']
function Autumn({ night }) {
  const k = night ? { s: ['#0d1338', '#283468', '#5a5a94'], hill: '#28335f', ground: '#2a2c54', step: '#4a4f80', water: ['#4a5aa0', '#1a2452'], tr: '#1c1a38', lf: ['#5a3f6a', '#6a4a6a', '#7a5a6a'], w: '#3a5a6a' } : { s: ['#a8c4d8', '#ffdfae', '#ffc98a'], hill: '#d8b88a', ground: '#d9b888', step: '#efe0c6', water: ['#c4d8cc', '#6f9a9a'], tr: '#6a4030', lf: LEAVES, w: '#a8a84a' }
  const c = { id: 'th-ar', edge: night ? '#7a7ab0' : '#d8b070', line: night ? '#15183a' : '#6a4a2a', wall: night ? '#3a3a68' : '#ecd9b8', col: night ? '#4a2a4a' : '#a5523a', beam: night ? '#2a305a' : '#5f8078', door: night ? '#1f1c3e' : '#6a2f2a' }
  return (
    <>
      <defs><Grad id="th-au" stops={[[0, k.s[0]], [0.34, k.s[1]], [0.6, k.s[2]]]} /><Grad id="th-ar" stops={night ? [[0, '#4f5590'], [1, '#262b5a']] : [[0, '#c49a4e'], [1, '#8a6434']]} /><Glow id="th-as" color={night ? '#e6ecff' : '#fff2cc'} /><Grad id="th-aw" stops={[[0, k.water[0]], [1, k.water[1]]]} /><Glow id="s-lamp" color="#ffb25a" a={0.8} /></defs>
      <rect width="400" height="720" fill="url(#th-au)" />{night ? <><Stars n={40} h={260} /><Moon x={252} y={150} r={30} id="th-as" /></> : <><circle cx="250" cy="180" r="160" fill="url(#th-as)" className="film-glow" /><circle cx="250" cy="180" r="28" fill="#fff6dc" /><Birds stroke="#7a5a4c" /></>}
      <path d="M0 340q80-50 160-16t240-16v100H0Z" fill={k.hill} /><Hall x={206} y={404} s={0.84} c={c} lit={night ? '#2f3566' : '#c9a878'} />
      {night && <g><path d="M158 347h26v44h-26Z" fill="#ffc45a" /><path d="M158 347h26v44h-26ZM167 347v44M175 347v44" fill="none" stroke="#4a2a4a" strokeWidth="2.4" /><circle cx="171" cy="368" r="70" fill="url(#s-lamp)" className="film-glow" /></g>}
      <path d="M90 402h232l14 18H76Z" fill={k.step} /><path d="M0 418h400v302H0Z" fill={k.ground} />
      {/* Ho sen Thai Dich */}
      <path d="M40 456q160-34 320 0 50 36 0 70-160 34-320 0-50-34 0-70Z" fill={k.step} /><path d="M54 460q146-28 292 0 42 30 0 60-146 30-292 0-42-30 0-60Z" fill="url(#th-aw)" /><g className="film-shimmer" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6"><path d="M170 466h60M150 478h40M224 488h50M120 502h36" /></g><Lotus x={116} y={476} s={0.66} c={night ? ['#a88ac8', '#d6c4f0'] : undefined} /><Lotus x={292} y={474} s={0.7} c={night ? ['#a88ac8', '#d6c4f0'] : undefined} /><Lotus x={206} y={500} s={0.72} c={night ? ['#a88ac8', '#d6c4f0'] : undefined} />
      <Willow x={398} flip color={k.w} trunk={k.tr} />
      {/* Cay ngo dong rung la */}
      <g><path d="M-10 600Q30 420 16 280 14 220 40 150l18 8q-20 70-14 130 10 150 40 312Z" fill={k.tr} /><path d="M34 300q50-30 74-84M30 240Q10 190-10 180M46 190q40-20 60-60" stroke={k.tr} strokeWidth="12" fill="none" strokeLinecap="round" /><g {...sway(50, 200)}>{range(46).map((i) => <path key={i} d="M0 0q4-16 14-14 0-10 8-4 10-4 6 8 8 6-2 12-10 8-26-2Z" transform={`translate(${-30 + ((i * 37) % 168)} ${84 + ((i * 53) % 146)}) rotate(${i * 67}) scale(1.05)`} fill={k.lf[i % k.lf.length]} />)}</g></g>
      <g>{range(26).map((i) => <path key={i} d="M0 0q8-10 18 0-8 9-18 0Z" transform={`translate(${(i * 79) % 390} ${424 + ((i * 47) % 150)}) rotate(${i * 50})`} fill={k.lf[i % k.lf.length]} opacity="0.9" />)}</g><Petals n={16} fill={night ? '#8a6a8a' : '#e8742e'} />
      {night && <g fill="#eaff8a">{range(20).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.8}s` }} cx={40 + ((i * 83) % 330)} cy={280 + ((i * 61) % 250)} r="3.4" />)}</g>}
    </>
  )
}

const Puff = ({ x, y, s = 1, fill, sh }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-130 60q-30-46 20-60 0-44 50-40 24-46 74-20 46-24 66 18 54-6 52 46 30 24 6 56Z" fill={fill} /><path d="M-90 20q12-26 42-20M-20-6q22-30 56-12M70 12q24-16 42 6" fill="none" stroke={sh} strokeWidth="7" strokeLinecap="round" opacity="0.7" /></g>
const Crane = ({ x, y, s = 1, wait = 0 }) => <g className="film-boat" style={{ animationDelay: `${-wait}s` }}><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-4 0Q20-50 66-54 50-34 54-22 40-26 44-10 26-12 20 6Z" fill="#fff" /><path d="M66-54Q50-34 54-22l-8 2q0-20 20-34Z" fill="#26222e" /><path d="M-10 2Q-30-40-66-40-46-20-20 10Z" fill="#f0f4ff" /><path d="M-24 10q24-16 48-2 22 6 40 14-46 6-88-12Z" fill="#fff" /><path d="M-22 10Q-50 10-62-8" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" /><circle cx="-63" cy="-10" r="6" fill="#fff" /><path d="M-67-15q4-4 8 0Z" fill="#e2314d" stroke="#e2314d" strokeWidth="3" /><path d="M-68-10l-16 3" stroke="#5a5a5a" strokeWidth="3" strokeLinecap="round" /><path d="M60 22l34 10M56 24l32 14" stroke="#26222e" strokeWidth="3" strokeLinecap="round" /></g></g>
function Clouds({ night }) {
  const c = night ? { s: ['#2c2a78', '#a4589c', '#ff9a8a', '#ffd9a0'], p: ['#c48ac8', '#f2a4b4', '#ffc4b0', '#ffe2cc'], sh: '#fff0dc' } : { s: ['#2a86dc', '#7cc4f2', '#d4f0fa', '#fff6dc'], p: ['#a4d0f0', '#cde8f8', '#e8f6fd', '#ffffff'], sh: '#a8cdec' }
  const gate = { id: 'th-cr', edge: '#fff0b8', line: '#a8641a', wall: '#fff6e0', col: '#e8788a', beam: '#6fc0c8', door: '#ffd98a' }
  return (
    <>
      <defs><Grad id="th-cl" stops={[[0, c.s[0]], [0.3, c.s[1]], [0.55, c.s[2]], [0.8, c.s[3]]]} /><Grad id="th-cr" stops={[[0, '#ffe08a'], [1, '#e8a03a']]} /><Glow id="th-cs" color="#fff6c8" /><Grad id="th-cb" stops={[[0, '#fff', night ? 0.35 : 0.5], [1, '#fff', 0]]} /></defs>
      <rect width="400" height="720" fill="url(#th-cl)" />{night && <Stars n={30} h={190} />}<circle cx="200" cy="230" r="210" fill="url(#th-cs)" className="film-glow" /><circle cx="200" cy="230" r={night ? 60 : 34} fill="#fff6d4" opacity={night ? 0.9 : 0.8} />
      <g className="film-glow" fill="url(#th-cb)">{[-52, -26, 0, 26, 52].map((a) => <path key={a} d="M194 230h12l34 420h-80Z" transform={`rotate(${a} 200 230)`} />)}</g>
      {!night && <Hall x={200} y={300} s={0.56} c={gate} lit="#fff0b8" />}
      <g className="film-drift"><Puff x={60} y={300} s={0.9} fill={c.p[0]} sh={c.sh} /><Puff x={350} y={290} s={1} fill={c.p[0]} sh={c.sh} /></g><Puff x={200} y={330} s={0.8} fill={c.p[0]} sh={c.sh} />
      {!night && <><Crane x={92} y={190} s={0.62} /><Crane x={316} y={158} s={0.5} wait={4} /></>}
      <g className="film-boat"><Puff x={20} y={390} s={1.15} fill={c.p[1]} sh={c.sh} /><Puff x={300} y={396} s={1.3} fill={c.p[1]} sh={c.sh} /></g><g className="film-drift" style={{ animationDelay: '-7s' }}><Puff x={110} y={470} s={1.3} fill={c.p[2]} sh={c.sh} /><Puff x={380} y={476} s={1.3} fill={c.p[2]} sh={c.sh} /></g><Puff x={40} y={570} s={1.6} fill={c.p[3]} sh={c.sh} /><Puff x={330} y={580} s={1.7} fill={c.p[3]} sh={c.sh} /><path d="M0 610h400v110H0Z" fill={c.p[3]} />
      {night && <Petals n={18} fill="#ffd0dc" />}<g fill="#fff">{range(14).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.9}s` }} cx={(i * 83) % 400} cy={180 + ((i * 47) % 320)} r="2.6" />)}</g>
    </>
  )
}

const PinkTree = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-4 0q6-24-4-44l10-2q2 26 6 46Z" fill="#6a4030" />{[[-20, -52, 20], [6, -66, 24], [28, -48, 18], [4, -44, 18]].map(([a, b, r], i) => <circle key={a} cx={a} cy={b} r={r} fill={i % 2 ? '#ffb8d0' : '#ff8fb4'} />)}</g>
const Pavilion = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-26-36h52V0h-52Z" fill="#fff6e0" />{[-24, -8, 8, 24].map((k) => <path key={k} d={`M${k}-36V0`} stroke="#d8404a" strokeWidth="5" />)}<path d="M-44-32q20-4 26-24h36q6 20 26 24Z" fill="#2fa8a0" stroke="#ffe08a" strokeWidth="3" strokeLinejoin="round" /><path d="M-14-56v-14h28v14Z" fill="#fff6e0" /><path d="M-30-66q16-6 30-32 14 26 30 32Z" fill="#2fa8a0" stroke="#ffe08a" strokeWidth="3" strokeLinejoin="round" /><circle cy="-102" r="5" fill={GOLD} /></g>
function Isle() {
  return (
    <>
      <defs><Grad id="th-is" stops={[[0, '#5a8ae0'], [0.3, '#b8c4f8'], [0.52, '#ffd8e4']]} /><Glow id="th-ig" color="#fff6d8" /><Grad id="th-iw" stops={[[0, '#9ae8e4'], [0.3, '#3fb0c0'], [1, '#125a86']]} /><Grad id="th-im" stops={[[0, '#6fd0a8'], [0.6, '#3f8f9a'], [1, '#7a8ac8']]} /><Grad id="th-i2" stops={[[0, '#a4e4c0'], [1, '#8fa8e0']]} /><Grad id="th-ic" h stops={[[0, '#ffc4d8', 0.95], [0.35, '#ffe6b0', 0.95], [0.65, '#c4f4e0', 0.95], [1, '#d4c4ff', 0.95]]} /></defs>
      <rect width="400" height="720" fill="url(#th-is)" /><circle cx="200" cy="250" r="230" fill="url(#th-ig)" className="film-glow" /><path d="M-30 330A236 236 0 0 1 430 330" fill="none" stroke="url(#th-ic)" strokeWidth="16" opacity="0.5" />
      <path d="M-10 420Q20 280 46 250q20 10 30 60 20-30 30-10 20 50 40 120ZM410 420q-20-130-50-160-20 10-26 50-20-20-30 0-14 50-40 110Z" fill="url(#th-i2)" opacity="0.8" />
      {/* Nui tien */}
      <path d="M90 430Q112 320 134 268q10-20 20 4 10-90 44-138 16-14 26 6 22 56 28 128 14-30 26-10 28 70 42 172Z" fill="url(#th-im)" /><path d="M198 134q16-14 26 6 16 40 22 90-16-10-22-30-12 20-22 0-10 26-30 40 6-70 26-106Z" fill="#c8f6d8" opacity="0.8" /><path d="M150 300q14 40 4 120M252 300q-10 50 6 120M286 300q14 60 14 120" stroke="#2f6a86" strokeWidth="5" fill="none" opacity="0.4" strokeLinecap="round" />
      <path d="M206 262q8 80-4 164h30q-6-90-14-164Z" fill="#eaffff" /><path className="film-shimmer" d="M212 270v150M219 270l4 150" stroke="#8fdcec" strokeWidth="3" />
      <Pavilion x={208} y={262} s={0.95} /><Pavilion x={140} y={334} s={0.72} /><Pavilion x={288} y={326} s={0.78} />{[[104, 402, 0.7], [170, 382, 0.6], [250, 382, 0.62], [320, 404, 0.74], [244, 268, 0.5], [172, 270, 0.44]].map(([x, y, s]) => <PinkTree key={x} x={x} y={y} s={s} />)}
      <Crane x={90} y={170} s={0.6} /><Crane x={326} y={210} s={0.5} wait={5} />
      <g className="film-drift"><path d="M20 300q40-26 80-8t90-2q-20 26-80 18T20 300ZM230 236q50-22 80-6t80-4q-24 24-74 18t-86-8Z" fill="url(#th-ic)" /></g>
      <path d="M0 420h400v300H0Z" fill="url(#th-iw)" /><g className="film-shimmer" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" opacity="0.8"><path d="M150 440h90M176 456h70M40 450h50M310 446h54M130 480h60M250 486h80M30 500h60" /></g>
      <g className="film-drift" style={{ animationDelay: '-6s' }}><Puff x={70} y={410} s={0.72} fill="url(#th-ic)" sh="#fff" /><Puff x={322} y={414} s={0.8} fill="url(#th-ic)" sh="#fff" /></g>
      {range(3).map((r) => <path key={r} className="film-boat" style={{ animationDelay: `${-r * 3}s` }} d={`M-60 ${500 + r * 38}${'q20-20 40 0t40 0'.repeat(7)}V720H-60Z`} fill={['#2f9ab4', '#1f7fa4', '#166a94'][r]} stroke="#dffaff" strokeWidth="3" />)}
      <g fill="#7a8ab0"><path d="M-10 580q10-60 50-56 30-20 50 20 20 10 20 36ZM410 580q-10-66-50-60-36-16-50 24-20 10-24 36Z" /></g><PinkTree x={40} y={530} s={1.5} /><PinkTree x={364} y={526} s={1.5} /><Petals n={16} />
    </>
  )
}

function Tanabata() {
  return (
    <>
      <defs><Grad id="th-ta" stops={[[0, '#070a30'], [0.4, '#1f2a78'], [0.7, '#5a4a9a']]} /><Glow id="th-t1" color="#bfe0ff" /><Glow id="th-t2" color="#ffd0e0" /><Grad id="th-tm" h stops={[[0, '#8fa8ff', 0.1], [0.5, '#f0e0ff', 0.6], [1, '#8fd8ff', 0.1]]} /><Glow id="s-lamp" color="#ffb25a" a={0.8} /></defs>
      <rect width="400" height="720" fill="url(#th-ta)" />
      {/* Ngan Ha */}
      <g transform="rotate(-34 200 230)"><path className="film-glow" d="M-160 180q180-40 360 0t360 0v90q-180 40-360 0t-360 0Z" fill="url(#th-tm)" /><path className="film-shimmer" d="M-160 210q180-30 360 0t360 0v34q-180 30-360 0t-360 0Z" fill="#fff" opacity="0.35" /><g fill="#fff">{range(80).map((i) => <circle key={i} cx={-120 + ((i * 89) % 640)} cy={186 + ((i * 37) % 88)} r={0.8 + (i % 4) * 0.5} opacity="0.9" />)}</g></g><Stars n={60} h={420} />
      {/* Sao Nguu Lang, Chuc Nu, cau chim khach */}
      <path d="M124 196Q220 130 296 292" fill="none" stroke="#ffe6b0" strokeWidth="2.4" strokeDasharray="2 9" strokeLinecap="round" opacity="0.8" />{range(5).map((i) => { const t = (i + 1.3) / 6.6; const x = 124 * (1 - t) ** 2 + 440 * t * (1 - t) + 296 * t * t; const y = 196 * (1 - t) ** 2 + 260 * t * (1 - t) + 292 * t * t; return <g key={i} {...sway(x, y, i * 0.5)}><g transform={`translate(${x} ${y}) rotate(${-16 + i * 7}) scale(1.05)`}><path d="M-6 2L-32 12-28 2Z" fill="#26307a" /><path d="M-12 2Q-2-12 12-6L21-3 12 1Q6 12-12 6Z" fill="#20265c" stroke="#bcd0ff" strokeWidth="1.4" strokeLinejoin="round" /><path d="M-6 6Q2 0 10 1 6 11-6 6Z" fill="#fff" /><path d="M0-4Q-4-16-18-24 -2-26 8-6Z" fill="#2a3488" stroke="#bcd0ff" strokeWidth="1.3" /><path d="M4-6Q6-18 0-28 16-22 11-5Z" fill="#fff" stroke="#2a3488" strokeWidth="1.3" /><circle cx="12" cy="-3" r="1.4" fill="#fff" /></g></g> })}
      {[[124, 196, 't1', '#e6f4ff'], [296, 292, 't2', '#fff0f4']].map(([x, y, g, f]) => <g key={x}><circle cx={x} cy={y} r="54" fill={`url(#th-${g})`} className="film-glow" /><path className="film-twinkle" d={`M${x} ${y - 28}q3 25 28 28-25 3-28 28-3-25-28-28 25-3 28-28Z`} fill={f} /></g>)}
      {[[146, 226], [132, 234], [314, 268], [280, 266]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.4" fill="#fff" className="film-twinkle" />)}
      <path d="M0 420q80-40 170-14t230-16v90H0Z" fill="#1c2258" /><Mist y={424} fill="#b8b4ff" o={0.22} />
      {/* Hien dien Truong Sinh */}
      <path d="M0 470h400v250H0Z" fill="#3a2350" /><g stroke="#24143a" strokeWidth="3"><path d="M0 500h400M0 540h400M120 470L60 720M280 470l60 250M200 470v250" /></g><g fill="none" stroke="#c8405a" strokeWidth="9" strokeLinecap="round"><path d="M0 428h400M0 470h400" />{range(9).map((i) => <path key={i} d={`M${i * 50} 420v56`} />)}</g><g stroke="#e8788a" strokeWidth="3" fill="none">{range(8).map((i) => <path key={i} d={`M${i * 50 + 10} 436h30v26h-30ZM${i * 50 + 10} 436l30 26M${i * 50 + 40} 436l-30 26`} />)}</g>
      {[16, 384].map((x) => <g key={x}><path d={`M${x - 15} 40h30v540h-30Z`} fill="#a3243c" /><path d={`M${x - 9} 40v540`} stroke="#e86a7a" strokeWidth="4" opacity="0.6" /></g>)}<path d="M0 0h400v58q-30 26-80 30H80Q30 84 0 58Z" fill="#2a1c4a" /><path d="M0 60q30 26 80 30h240q50-4 80-30" fill="none" stroke={GOLD} strokeWidth="7" /><Lantern x={62} y={128} r={15} /><Lantern x={344} y={128} r={15} wait={1.5} />
      {/* Huong an cung sao */}
      <path d="M150 470h100v10H150Z" fill="#8f3a26" /><path d="M160 480v44M240 480v44" stroke="#8f3a26" strokeWidth="8" /><path d="M188 470v-14h24v14Z" fill={GOLD} /><g stroke="#e2584a" strokeWidth="2.6"><path d="M194 456v-24M200 456v-28M206 456v-24" /></g><g className="film-steam" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.7"><path d="M200 424q-12-18 0-34t0-34" /></g><Peony x={164} y={458} r={13} c={PINK} /><Lychee x={230} y={462} r={8} /><Lychee x={242} y={463} r={7} />
      <PeonyBush x={36} y={572} cs={[VIO, WHITE, PINK]} leaf={['#1f4a5a', '#2f6a6a']} /><PeonyBush x={364} y={572} cs={[WHITE, VIO, RED]} leaf={['#1f4a5a', '#2f6a6a']} /><g fill="#eaff9a">{range(12).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={40 + ((i * 83) % 330)} cy={330 + ((i * 41) % 200)} r="2.8" />)}</g>
    </>
  )
}

export const scenes = { 'th-palace': Palace, 'th-feast': Feast, 'th-road': Road, 'th-autumn': Autumn, 'th-clouds': Clouds, 'th-isle': Isle, 'th-tanabata': Tanabata }
