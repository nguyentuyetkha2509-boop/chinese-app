// Hinh cho phim Tam Cam. Trang phuc Viet khac Han phuc nen than nguoi ve rieng (Viet), chi dung chung net mat.
import { Face } from '../series/people'
import { Glow, Grad, Lantern } from '../series/scenes'
import { Flower, GOLD } from './peopleKit'
import { Birds, Cloud, Mist, Moon, Petals, range, Stars } from './sceneKit'

const INK = '#2a1b22'

/* ---------- Do vat ---------- */
const Shrimp = ({ x, y, a = 0 }) => <g transform={`translate(${x} ${y}) rotate(${a})`} fill="none" strokeLinecap="round"><path d="M-9 4q4-12 14-8 7 4 2 10" stroke="#ff8d6b" strokeWidth="6" /><path d="M-9 4l-9-7M-9 4l-10 1" stroke="#ffc2a6" strokeWidth="1.8" /></g>
const Basket = () => (
  <g transform="translate(150 330)">
    <g><Shrimp x={-22} y={-30} a={-20} /><Shrimp x={2} y={-36} a={12} /><Shrimp x={24} y={-29} a={48} /><Shrimp x={-4} y={-24} a={-40} /></g>
    <path d="M-44-22h88q-2 30 10 52-10 22-54 22t-54-22q12-22 10-52Z" fill="#d9a558" /><path d="M-44-22q44 14 88 0" fill="none" stroke="#8a5a26" strokeWidth="7" strokeLinecap="round" />
    <g fill="none" stroke="#9c6a30" strokeWidth="2.4" opacity="0.8"><path d="M-46-4q46 14 92 0M-50 14q50 15 100 0M-52 32q52 15 104 0" />{[-30, -15, 0, 15, 30].map((x) => <path key={x} d={`M${x}-18q${x * 0.1} 30 ${x * 0.3} 66`} />)}</g>
  </g>
)
const RedYem = () => (
  <g transform="translate(150 306)">
    <path d="M-16-34q16 16 32 0L48 6 34 48q-34 14-68 0L-48 6Z" fill="#e8323f" stroke="#a81c30" strokeWidth="3" /><path d="M-16-34q16 16 32 0" fill="none" stroke="#ffd77a" strokeWidth="5" strokeLinecap="round" />
    <path d="M-14-34q-20-14-22-30M14-34q20-14 22-30M-48 6q-20 4-26 18M48 6q20 4 26 18" fill="none" stroke="#e8323f" strokeWidth="4" strokeLinecap="round" /><Flower x={0} y={14} r={13} fill="#ffc9d2" /><path d="M-28 24q12 14 22 4M28 24q-12 14-22 4" fill="none" stroke="#ffd77a" strokeWidth="3" strokeLinecap="round" />
  </g>
)
const Shoe = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-74 26q60 18 134 2 18-6 16-16l-150-2Z" fill="#f6d58a" /><path d="M-74 14q-6-44 6-52 26-8 40 14 20 24 52 18 26-6 34-36 4-14 16-10 10 6 2 22-2 40-20 46-70 16-130-2Z" fill="#e2384f" />
    <path d="M-72 8q60 18 128 2" fill="none" stroke="#a51d3a" strokeWidth="5" opacity="0.6" /><path d="M-68-38q26-8 40 14 20 24 52 18" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" /><circle cx="70" cy="-46" r="7" fill={GOLD} /><Flower x={30} y={6} r={11} fill="#ffe1e8" /><path d="M-54-4q12-16 24 0t24 2" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
  </g>
)
const Thi = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="url(#tc-thi)" /><path d={`M${-r * 0.85} ${r * 0.2}q${r * 0.85} ${r * 0.4} ${r * 1.7} 0`} fill="none" stroke="#e08a1c" strokeWidth={r * 0.05} opacity="0.5" /><ellipse cx={-r * 0.4} cy={-r * 0.35} rx={r * 0.2} ry={r * 0.3} fill="#fff" opacity="0.6" transform={`rotate(30 ${-r * 0.4} ${-r * 0.35})`} /><path d={`M0 ${-r * 0.7}q${-r * 0.6}-${r * 0.1} ${-r * 0.5}-${r * 0.45} ${r * 0.3} 0 ${r * 0.5} ${r * 0.2} ${r * 0.2}-${r * 0.2} ${r * 0.5}-${r * 0.2} ${r * 0.1} ${r * 0.35} ${-r * 0.5} ${r * 0.45}Z`} fill="#6f9a3c" /><path d={`M0 ${-r * 0.85}v${-r * 0.35}`} stroke="#5b3a22" strokeWidth={r * 0.12} strokeLinecap="round" /></g>
)
const ThiDef = () => <radialGradient id="tc-thi" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#fff2a0" /><stop offset="0.5" stopColor="#ffc531" /><stop offset="1" stopColor="#e88a12" /></radialGradient>

/* ---------- Nguoi ---------- */
const Khan = ({ c, hi }) => <><path d="M91 126Q92 60 150 56 208 60 209 126" fill="none" stroke={c} strokeWidth="25" strokeLinecap="round" /><g stroke={hi} strokeWidth="3" opacity="0.75" strokeLinecap="round"><path d="M84 104l22 10M92 78l19 16M112 58l12 21M140 46l3 23M170 48l-8 21M196 66l-16 17M212 92l-21 11" /></g></>
const PartHair = ({ c }) => <path d="M92 164C82 98 108 66 150 66s68 32 58 98C202 130 186 106 150 90 114 106 98 130 92 164Z" fill={c} />
const Tail = ({ c }) => <g className="film-sway" style={{ transformOrigin: '206px 96px' }}><path d="M200 88q44 0 40 56-2 40 12 66-32-18-32-62 0-32-20-38Z" fill={c} /><path d="M208 96q24 6 22 48" fill="none" stroke="#7a5b70" strokeWidth="3" opacity="0.6" /></g>

// Moi nguoi: dress = tuthan (ao tu than, yem), ngu (ao dai co dung), nhat (ao nhat binh)
const WHO = {
  'tc-tam': {
    dress: 'tuthan', coat: ['#c98a56', '#8a5230'], lining: '#f0c48e', yem: ['#f4505a', '#c22340'], sash: '#5fb58a', skirt: '#33222f', hair: INK, Hold: Basket,
    back: (c) => <path d="M150 68c-52 0-66 42-62 96l10 50h104l10-50c4-54-10-96-62-96Z" fill={c} />,
    front: (c) => <><Tail c={c} /><PartHair c={c} /><Khan c="#3b2536" hi="#7a5570" /><Flower x={98} y={92} r={10} fill="#fff" /></>
  },
  'tc-fest': {
    dress: 'tuthan', coat: ['#ff8fb0', '#c9386f'], lining: '#ffe39a', yem: ['#fff3d0', '#ffd98a'], sash: '#37b39a', sash2: '#8a5bd0', skirt: '#4a1f4e', hair: INK, Hold: () => <Shoe x={150} y={314} s={0.86} />, flower: true,
    // Non quai thao deo sau lung
    back: (c) => <><ellipse cx="150" cy="112" rx="138" ry="104" fill="#e9c27a" /><ellipse cx="150" cy="112" rx="138" ry="104" fill="none" stroke="#a8743a" strokeWidth="6" /><g fill="none" stroke="#c4934e" strokeWidth="2.4">{[118, 98, 78].map((r) => <ellipse key={r} cx="150" cy="112" rx={r} ry={r * 0.75} />)}{range(16).map((i) => <path key={i} d={`M150 112l${138 * Math.cos(i * 0.3927)} ${104 * Math.sin(i * 0.3927)}`} opacity="0.6" />)}</g>
      {[22, 278].map((x) => <g key={x} className="film-sway" style={{ transformOrigin: `${x}px 150px` }}><path d={`M${x} 146v90`} stroke="#e2384f" strokeWidth="4" /><circle cx={x} cy="238" r="7" fill={GOLD} /><path d={`M${x - 8} 244h16l5 46h-26Z`} fill="#e2384f" /></g>)}<path d="M150 68c-52 0-66 42-62 96l10 50h104l10-50c4-54-10-96-62-96Z" fill={c} /></>,
    front: (c) => <><Tail c={c} /><PartHair c={c} /><Khan c="#7a2350" hi="#ffb3cf" /><Flower x={96} y={88} r={15} fill="#ff6d92" /><Flower x={112} y={68} r={10} fill="#fff" /><circle cx="150" cy="66" r="6" fill={GOLD} /></>
  },
  'tc-queen': {
    dress: 'nhat', coat: ['#f2603c', '#b3202f'], trim: '#2f6fb0', inner: '#fff5dc', hair: INK, flower: true,
    back: (c) => <><Vanh c="#2f5fb0" c2="#4f8fe0" /><path d="M150 70c-52 0-64 42-60 94l10 48h100l10-48c4-52-8-94-60-94Z" fill={c} /></>,
    front: (c) => <><PartHair c={c} /><path d="M92 112Q104 66 150 64t58 48" fill="none" stroke="#2f5fb0" strokeWidth="15" strokeLinecap="round" /><path d="M94 116Q106 76 150 74t56 42" fill="none" stroke={GOLD} strokeWidth="4" /><Phoenix x={150} y={56} /></>
  },
  'tc-cam': {
    dress: 'tuthan', coat: ['#8fbf4e', '#4f8030'], lining: '#e6f3a8', yem: ['#ffd24a', '#ef9a26'], sash: '#d0418a', skirt: '#3a2a4a', hair: '#3a2220', Hold: Basket, blush: '#ff6a5a', brow: '#3a2220', eye: '#6a3a1a',
    back: (c) => <><circle cx="80" cy="96" r="29" fill={c} /><circle cx="220" cy="96" r="29" fill={c} /><path d="M150 68c-54 0-66 42-62 100l6 44h112l6-44c4-58-8-100-62-100Z" fill={c} /></>,
    front: (c) => <><path d="M92 158c-8-60 16-92 58-92s66 32 58 92c-4-18-8-28-14-36q-10 6-20-2-10 8-24 0-14 8-24 0-10 8-20 2c-6 8-10 18-14 36Z" fill={c} />{[80, 220].map((x) => <g key={x}><path d={`M${x - 16} 82q16 18 32 0`} fill="none" stroke="#ff5f9a" strokeWidth="9" strokeLinecap="round" /><path d={`M${x} 92q-16 2-18 18M${x} 92q16 2 18 18`} fill="none" stroke="#ff5f9a" strokeWidth="7" strokeLinecap="round" /><path d={`M${x - 12} 74q8-10 20-6`} fill="none" stroke="#8a5a4a" strokeWidth="4" strokeLinecap="round" /></g>)}<g fill="#c9764e" opacity="0.75">{[[106, 176], [114, 172], [121, 177], [179, 177], [187, 172], [195, 176]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" />)}</g></>
  },
  'tc-camq': {
    dress: 'nhat', coat: ['#4fae7a', '#1f6a52'], trim: '#c0367e', inner: '#fff0c0', hair: '#3a2220', blush: '#ff4f5a', lip: '#e01f45', eye: '#6a3a1a', brow: '#3a2220',
    back: (c) => <><Vanh c="#b8326f" c2="#f07aa8" /><path d="M150 70c-52 0-64 42-60 94l10 48h100l10-48c4-52-8-94-60-94Z" fill={c} /></>,
    front: (c) => <><path d="M92 150c-6-56 18-84 58-84s64 28 58 84c-4-16-8-24-14-30q-10 6-20-2-10 8-24 0-14 8-24 0-10 8-20 2c-6 6-10 14-14 30Z" fill={c} /><path d="M92 106Q104 62 150 60t58 46" fill="none" stroke="#b8326f" strokeWidth="15" strokeLinecap="round" /><Flower x={112} y={66} r={19} fill="#ffd23c" /><Flower x={150} y={52} r={21} fill="#ff5a6e" /><Flower x={188} y={66} r={19} fill="#ffd23c" /><g fill="#c9764e" opacity="0.75">{[[106, 176], [114, 172], [186, 172], [194, 176]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" />)}</g></>
  },
  'tc-mom': {
    dress: 'tuthan', coat: ['#6a4a86', '#38244f'], lining: '#b89ad0', yem: ['#e0b45a', '#a87428'], sash: '#a8283f', skirt: '#1f1626', hair: '#2a1a20', Hold: RedYem, lip: '#b3142f', skin: ['#fbdcc2', '#e2ab88'], brow: '#2a1a20', eye: '#3f2a20',
    back: () => <path d="M150 50c-66 0-78 56-70 116 4 40-14 84-34 104q52 16 104 16t104-16c-20-20-38-64-34-104 8-60-4-116-70-116Z" fill="#241a30" />,
    // Khan mo qua: mui nhon tren tran
    front: (c) => <><PartHair c={c} /><path d="M80 176C66 88 102 44 150 38c48 6 84 50 70 138-8-34-28-62-70-90-42 28-62 56-70 90Z" fill="#33253f" /><path d="M84 160q18-48 66-76 48 28 66 76" fill="none" stroke="#6d5684" strokeWidth="3" /><path d="M150 40v44" stroke="#6d5684" strokeWidth="2.4" opacity="0.7" /><circle cx="176" cy="206" r="3.4" fill="#4a2420" /><g fill="none" stroke="#c98a6a" strokeWidth="2.4" strokeLinecap="round"><path d="M128 186q-6 8-4 16M172 186q6 8 4 14" /></g></>,
    ear: 8
  },
  'tc-granny': {
    dress: 'tuthan', coat: ['#a9774a', '#6c4526'], lining: '#d9b080', yem: ['#f3e6cc', '#d8c29a'], sash: '#7a5a3a', skirt: '#2a2026', hair: '#e9e6ea', skin: ['#f7d9bd', '#dda682'], brow: '#cfcad0', eye: '#5a4638', lip: '#a83a3a', blush: '#f0906f', Hold: () => <><ThiDef /><circle cx="150" cy="326" r="66" fill="#ffe27a" opacity="0.35" className="film-glow" /><Thi x={150} y={330} r={34} /></>,
    back: (c) => <><circle cx="150" cy="44" r="25" fill={c} /><path d="M134 40q16-14 32 0M132 50q18-12 36 0" fill="none" stroke="#bdb6c2" strokeWidth="3" /><path d="M150 68c-52 0-66 42-60 92l8 34h104l8-34c6-50-8-92-60-92Z" fill={c} /></>,
    front: (c) => <><PartHair c={c} /><path d="M100 114q16-26 46-38M200 114q-16-26-46-38" fill="none" stroke="#c3bcc8" strokeWidth="3" /><path d="M88 118Q96 66 150 62q54 4 62 56" fill="none" stroke="#7d5230" strokeWidth="18" strokeLinecap="round" /><g stroke="#b88a5a" strokeWidth="3"><path d="M94 88l16 12M118 66l8 16M176 64l-6 16M204 86l-15 13" /></g>
      <g fill="none" stroke="#c08a6a" strokeWidth="2.4" strokeLinecap="round"><path d="M132 118q18-5 36 0M136 109q14-4 28 0M102 166l-7-4M101 172h-7M198 166l7-4M199 172h7M128 184q-8 8-6 18M172 184q8 8 6 18M144 218q6 3 12 0" /></g></>
  },
  'tc-king': {
    dress: 'ngu', man: true, coat: ['#ffd14a', '#d98a1c'], trim: '#c22f3a', inner: '#fff', hair: INK, skin: ['#fbdcc0', '#e3ad8a'], badge: true, Hold: () => <Shoe x={150} y={314} s={0.86} />,
    back: (c) => <path d="M94 172c-10-70 14-98 56-98s66 28 56 98l-8 20h-96Z" fill={c} />,
    front: (c) => <><path d="M93 152c-4-40 14-62 57-62s61 22 57 62c-6-18-12-26-20-32h-74c-8 6-14 14-20 32Z" fill={c} /><path d="M88 108Q84 30 150 28t62 80q-62-22-124 0Z" fill="#8f1d2c" /><g fill="none" stroke={GOLD} strokeWidth="4"><path d="M90 96q60-24 120 0M92 82q58-26 116 0M97 66q53-24 106 0" opacity="0.75" /></g><path d="M86 112q64-24 128 0v-13q-64-24-128 0Z" fill={GOLD} /><circle cx="150" cy="80" r="13" fill="#e2384f" stroke={GOLD} strokeWidth="5" /><path d="M122 72q-12-18 2-26 0 14 12 20M178 72q12-18-2-26 0 14-12 20" fill={GOLD} /><circle cx="150" cy="26" r="7" fill={GOLD} /></>
  },
  'tc-but': {
    dress: 'ngu', man: true, coat: ['#fffdf2', '#e3cf9a'], trim: '#e0b04a', inner: '#fff', hair: '#fbfbff', skin: ['#ffe6cf', '#f0bd98'], brow: '#fff', eye: '#6a4a34', lip: '#c0584c', blush: '#ff9a84',
    back: (c) => <><Glow id="tc-but-g" color="#fff0a8" /><circle cx="150" cy="190" r="230" fill="url(#tc-but-g)" className="film-glow" /><circle cx="150" cy="146" r="108" fill="none" stroke="#ffe28a" strokeWidth="6" opacity="0.85" /><circle cx="150" cy="146" r="122" fill="none" stroke="#fff3c0" strokeWidth="2.4" strokeDasharray="4 12" strokeLinecap="round" /><path d="M150 62c-60 0-74 46-68 102 4 50-10 96-16 150h168c-6-54-20-100-16-150 6-56-8-102-68-102Z" fill={c} /></>,
    front: (c) => <><ellipse cx="150" cy="42" rx="24" ry="22" fill={c} /><path d="M126 58h48" stroke={GOLD} strokeWidth="8" strokeLinecap="round" /><path d="M94 150c-6-52 14-82 56-82s62 30 56 82c-6-28-18-44-32-50q-24-8-48 0c-14 6-26 22-32 50Z" fill={c} /><g fill="none" stroke="#d8d6e4" strokeWidth="3" strokeLinecap="round"><path d="M112 92q14-16 34-18M188 92q-14-16-34-18M140 34q10-8 20 0" /></g></>,
    beard: true
  }
}

// Khan vanh cua hoang hau: nhieu vong quan rong quanh dau
function Vanh({ c, c2 }) {
  return <g fill="none" strokeLinecap="round">{range(6).map((i) => <path key={i} d={`M${54 + i * 7} ${128 - i * 3}C${50 + i * 8} ${8 + i * 9} ${250 - i * 8} ${8 + i * 9} ${246 - i * 7} ${128 - i * 3}`} stroke={i % 2 ? c2 : c} strokeWidth="10" />)}<path d="M48 130C44-4 256-4 252 130" stroke={GOLD} strokeWidth="4" /></g>
}
const Phoenix = ({ x, y }) => <g transform={`translate(${x} ${y})`} fill={GOLD}><path d="M0 16q-34-2-40-26 20 2 28 10-6-16 4-28 2 14 8 20 6-6 8-20 10 12 4 28 8-8 28-10-6 24-40 26Z" /><circle cy="2" r="6" fill="#e2384f" /></g>
const Medal = ({ x, y, r, fill }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={fill} stroke={GOLD} strokeWidth={r * 0.12} /><path d={`M${-r * 0.55} ${r * 0.2}q${r * 0.2}-${r * 0.9} ${r * 0.6}-${r * 0.5}t${r * 0.45} ${r * 0.1}M${-r * 0.4} ${r * 0.45}q${r * 0.5} ${r * 0.2} ${r * 0.85}-${r * 0.3}`} fill="none" stroke="#ffe9a8" strokeWidth={r * 0.17} strokeLinecap="round" /></g>

function Tuthan({ id, p }) {
  const [, dark] = p.skin ?? SKIN
  return (
    <>
      <path d="M92 296q28-24 58-26 30 2 58 26l-6 70H98Z" fill={dark} />
      <path d="M100 396h100q24 60 32 124H68q8-64 32-124Z" fill={p.skirt} /><path d="M126 430q-8 44-10 90M174 430q8 44 10 90M150 430v90" stroke="#fff" strokeWidth="2.4" opacity="0.12" />
      <path d="M126 274q24 24 48 0l24 38 4 98H98l4-98Z" fill={`url(#${id}-y)`} /><path d="M126 274q24 24 48 0" fill="none" stroke="#fff" strokeWidth="4" opacity="0.7" strokeLinecap="round" /><path d="M126 274l5-22M174 274l-5-22" stroke={p.yem[1]} strokeWidth="4" strokeLinecap="round" />
      {p.flower && <><Flower x={150} y={334} r={13} fill="#ff7d9c" /><path d="M130 344q10 12 18 4M170 344q-10 12-18 4" fill="none" stroke="#5fa06a" strokeWidth="4" strokeLinecap="round" /></>}
      {/* Hai vat ao tu than mo ra hai ben yem */}
      <path d="M128 264q-42 6-60 38-8 100-14 218h50q-2-70 8-122 6-66 0-96Z" fill={`url(#${id}-r)`} /><path d="M172 264q42 6 60 38 8 100 14 218h-50q2-70-8-122-6-66 0-96Z" fill={`url(#${id}-r)`} />
      <path d="M128 264l-15 40q5 40-1 94-10 54-8 122M172 264l15 40q-5 40 1 94 10 54 8 122" fill="none" stroke={p.lining} strokeWidth="7" />
      <path d="M98 398q52 16 104 0v24q-52 16-104 0Z" fill={p.sash} /><path d="M140 420q-18 40-12 100h16l8-98ZM156 420q18 40 14 100h-14l-8-98Z" fill={p.sash2 ?? p.sash} />
    </>
  )
}
function LongRobe({ id, p, hold }) {
  const nhat = p.dress === 'nhat'
  return (
    <>
      <path d="M72 520q2-150 6-216 30-28 72-34 42 6 72 34 4 66 6 216Z" fill={`url(#${id}-r)`} />
      {nhat ? (
        <>
          {/* Co ao nhat binh ghep thanh hinh chu nhat truoc nguc */}
          <path d="M124 268q26 26 52 0l8 24-34 30-34-30Z" fill={p.inner} /><path d="M112 272l16-6 22 34 22-34 16 6v106h-76Z" fill={p.trim} /><path d="M150 302v216" stroke={p.coat[1]} strokeWidth="4" /><path d="M112 272l16-6 22 34 22-34 16 6v106h-76Z" fill="none" stroke={GOLD} strokeWidth="4" /><path d="M118 286v84h26v-60ZM182 286v84h-26v-60Z" fill="none" stroke="#ffe9a8" strokeWidth="2.4" />
          {[[131, 344], [169, 344], [131, 366], [169, 366]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y - 6} r="5" fill={GOLD} />)}<path d="M150 388q-14 6-12 26h24q2-20-12-26Z" fill={p.trim} stroke={GOLD} strokeWidth="3" />
          {[[92, 330], [208, 330], [104, 470], [196, 470]].map(([x, y]) => <Medal key={`${x}${y}`} x={x} y={y} r={16} fill={p.trim} />)}
        </>
      ) : (
        <>
          <path d="M124 254q26 16 52 0l2 20q-28 18-56 0Z" fill={p.inner} stroke={p.trim} strokeWidth="4" /><path d="M150 284q16 22 58 26" fill="none" stroke={p.trim} strokeWidth="6" strokeLinecap="round" />{[[152, 288], [178, 305], [206, 311]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill={GOLD} />)}
          {p.badge && !hold && <><Medal x={150} y={356} r={38} fill={p.trim} />{[92, 208].map((x) => <Medal key={x} x={x} y={330} r={15} fill={p.trim} />)}</>}
          <path d="M82 410q68 20 136 0v16q-68 20-136 0Z" fill={p.trim} />
        </>
      )}
    </>
  )
}
const SKIN = ['#ffe9da', '#f8cbb2']

function Viet({ name, mood, talking, play }) {
  const p = WHO[name]
  const id = name
  const [light, dark] = p.skin ?? SKIN
  const wide = p.dress !== 'tuthan'
  const hold = play && p.Hold
  const arm = hold ? 'M88 312Q46 344 62 372 84 388 116 350' : 'M88 312Q50 372 64 418 84 446 132 436'
  return (
    <>
      <defs>
        <linearGradient id={`${id}-r`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.coat[0]} /><stop offset="1" stopColor={p.coat[1]} /></linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={light} /><stop offset="1" stopColor={dark} /></linearGradient>
        {p.yem && <linearGradient id={`${id}-y`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.yem[0]} /><stop offset="1" stopColor={p.yem[1]} /></linearGradient>}
      </defs>
      {p.back(p.hair)}
      <path d="M130 222h40v52q-20 20-40 0Z" fill={dark} />
      {wide ? <LongRobe id={id} p={p} hold={hold} /> : <Tuthan id={id} p={p} />}
      {[1, -1].map((s) => (
        <g key={s} transform={s < 0 ? 'matrix(-1 0 0 1 300 0)' : undefined}>
          <path d={arm} fill="none" stroke={p.coat[1]} strokeWidth={wide ? 60 : 44} strokeLinejoin="round" /><path d={arm} fill="none" stroke={`url(#${id}-r)`} strokeWidth={wide ? 53 : 38} strokeLinejoin="round" /><circle cx="90" cy="312" r={wide ? 27 : 21} fill={p.coat[0]} opacity="0.55" />
          <path d={hold ? 'M104 330l22 26' : 'M128 412l6 46'} stroke={p.trim ?? p.lining} strokeWidth="9" strokeLinecap="round" />
        </g>
      ))}
      {hold && <p.Hold />}
      <g fill={light} stroke={dark} strokeWidth="2">{(hold ? [[112, 334], [188, 334]] : [[141, 440], [160, 442]]).map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="13" ry="12" />)}</g>
      {p.man && <g fill={dark}><ellipse cx="95" cy="162" rx="9" ry="14" /><ellipse cx="205" cy="162" rx="9" ry="14" /></g>}
      <path d="M96 146c0-44 24-64 54-64s54 20 54 64c0 52-26 90-54 90s-54-38-54-90Z" fill={`url(#${id}-s)`} />
      {p.beard && <g><path d="M97 176q6 40 28 44 25 8 50 0 22-4 28-44 14 70-6 122-20 50-47 78-27-28-47-78-20-52-6-122Z" fill="#fbfbff" /><path d="M126 240q2 50 16 96M174 240q-2 50-16 96M150 234v110M108 224q0 40 14 72M192 224q0 40-14 72" fill="none" stroke="#d4d2e2" strokeWidth="3" strokeLinecap="round" /></g>}
      <Face id={id} mood={mood} talking={talking} eye={p.eye ?? '#5b3524'} brow={p.brow ?? INK} lip={p.lip ?? (p.man ? '#b3594c' : '#d8304c')} blush={p.blush} />
      {p.beard && <path d="M118 192q18-14 32-3 14-11 32 3 8 8 14 8-24 8-46-5-22 13-46 5 6 0 14-8Z" fill="#fff" stroke="#dddbe8" strokeWidth="1.6" />}
      {p.front(p.hair)}
      {!p.man && <g fill={GOLD}><circle cx="96" cy="188" r={p.ear ?? 4.5} /><circle cx="204" cy="188" r={p.ear ?? 4.5} /></g>}
      {p.beard && <g fill="#fff"><path className="film-drift" d="M10 470q0-26 30-26 10-24 40-16 24-24 54-4 30-18 52 4 34-8 42 18 34 0 34 26v50H10Z" opacity="0.9" />{range(9).map((i) => <circle key={i} className="film-twinkle" style={{ animationDelay: `${-i * 0.4}s` }} cx={20 + ((i * 97) % 262)} cy={50 + ((i * 61) % 330)} r="4" />)}</g>}
    </>
  )
}

/* ---------- Con vat ---------- */
// Mat tron to cho con vat, doi theo cam xuc
function Eyes({ x, y, d, r, mood }) {
  return (
    <>
      {[-d, d].map((k) => mood === 'happy'
        ? <path key={k} d={`M${x + k - r} ${y + r * 0.3}q${r}-${r * 1.5} ${r * 2} 0`} fill="none" stroke={INK} strokeWidth={r * 0.36} strokeLinecap="round" />
        : <g key={k} className="film-blink" style={{ transformOrigin: `${x + k}px ${y}px` }}><circle cx={x + k} cy={y} r={mood === 'shock' ? r * 1.2 : r} fill="#fff" /><circle cx={x + k} cy={y} r={mood === 'shock' ? r * 0.45 : r * 0.7} fill={INK} /><circle cx={x + k + r * 0.25} cy={y - r * 0.3} r={r * 0.24} fill="#fff" /></g>)}
      {mood === 'sad' && <path className="film-tear" d={`M${x - d} ${y + r}q-7 11 0 14 7-3 0-14Z`} fill="#8fd3ff" />}
      <g fill="#ff7d7d" opacity="0.45"><ellipse cx={x - d - r * 0.8} cy={y + r * 1.5} rx={r * 0.7} ry={r * 0.4} /><ellipse cx={x + d + r * 0.8} cy={y + r * 1.5} rx={r * 0.7} ry={r * 0.4} /></g>
    </>
  )
}
const Mouth = ({ x, y, s, mood, talking }) => talking
  ? <ellipse className="film-talk" style={{ transformOrigin: `${x}px ${y}px` }} cx={x} cy={y + s * 0.3} rx={s} ry={s * 0.9} fill="#8a2438" />
  : <path d={mood === 'sad' ? `M${x - s} ${y + s * 0.6}q${s}-${s} ${s * 2} 0` : mood === 'shock' ? `M${x - s * 0.4} ${y}a${s * 0.4} ${s * 0.6} 0 1 0 ${s * 0.8} 0a${s * 0.4} ${s * 0.6} 0 1 0 ${-s * 0.8} 0` : `M${x - s} ${y}q${s} ${s * 1.3} ${s * 2} 0`} fill={mood === 'shock' ? '#8a2438' : 'none'} stroke="#8a2438" strokeWidth={s * 0.32} strokeLinecap="round" />
const Beak = ({ x, y, s, talking }) => <g><path d={`M${x - s} ${y}q${s}-${s * 0.9} ${s * 2} 0l${-s} ${s * 0.9}Z`} fill="#ff9d2e" />{talking && <path className="film-talk" style={{ transformOrigin: `${x}px ${y}px` }} d={`M${x - s * 0.8} ${y + 2}h${s * 1.6}l${-s * 0.8} ${s * 1.6}Z`} fill="#c2561c" />}</g>

function Fish({ mood, talking }) {
  return (
    <>
      <defs><linearGradient id="tc-fi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb64a" /><stop offset="0.6" stopColor="#ff8a3c" /><stop offset="1" stopColor="#ffe6b8" /></linearGradient><Glow id="tc-fig" color="#d8fbff" /></defs>
      <circle cx="150" cy="220" r="170" fill="url(#tc-fig)" className="film-glow" opacity="0.7" />
      <g className="film-sway" style={{ transformOrigin: '150px 380px' }}>
        <path d="M196 330q60-6 76 36-46 20-84-6Z" fill="#ff7a3a" /><path className="film-sway" style={{ transformOrigin: '78px 250px' }} d="M82 236q-52 4-62 48 34 14 74-12Z" fill="#ff9a4a" /><path className="film-sway" style={{ transformOrigin: '222px 250px' }} d="M218 236q52 4 62 48-34 14-74-12Z" fill="#ff9a4a" />
        <path d="M150 88q-22-34-46-26 4 26 22 40ZM150 88q22-34 46-26-4 26-22 40Z" fill="#ff7a3a" /><path d="M150 84c-58 0-86 44-84 98 2 60 30 110 48 190h72c18-80 46-130 48-190 2-54-26-98-84-98Z" fill="url(#tc-fi)" />
        <path d="M150 232c-30 0-40 30-34 66l12 74h44l12-74c6-36-4-66-34-66Z" fill="#fff3d6" opacity="0.8" /><g fill="none" stroke="#e06a22" strokeWidth="3.4" strokeLinecap="round" opacity="0.55"><path d="M86 256q10 12 20 0M96 284q10 12 20 0M194 256q10 12 20 0M184 284q10 12 20 0M136 112q14-10 28 0M128 126q22-14 44 0" /></g>
        <Eyes x={150} y={172} d={40} r={20} mood={mood} /><Mouth x={150} y={208} s={13} mood={mood} talking={talking} />
      </g>
      {/* Gon nuoc quanh ca */}
      <g><ellipse cx="150" cy="378" rx="140" ry="30" fill="#6fd0e6" opacity="0.9" /><ellipse cx="150" cy="374" rx="104" ry="19" fill="#b8f0f8" className="film-glow" /><g fill="none" stroke="#fff" strokeWidth="4" className="film-shimmer" strokeLinecap="round"><path d="M34 384q40 20 90 22M266 380q-20 18-60 24" /></g></g>
      <g fill="#dffaff">{[[40, 190, 7], [262, 170, 9], [30, 130, 5], [272, 110, 5], [58, 320, 8], [244, 320, 7]].map(([x, y, r], i) => <circle key={x} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={x} cy={y} r={r} />)}</g>
    </>
  )
}

function Oriole({ mood, talking }) {
  return (
    <>
      <defs><linearGradient id="tc-bi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe95a" /><stop offset="1" stopColor="#ffb520" /></linearGradient><Glow id="tc-big" color="#fff4a0" /></defs>
      <circle cx="150" cy="200" r="170" fill="url(#tc-big)" className="film-glow" />
      <path d="M126 316l-26 96 34-10 12 24 16-110Z" fill="#2c2233" /><path d="M146 318l-6 104 24-24Z" fill="#ffc531" />
      <path d="M150 82c-44 0-66 32-64 70-22 36-24 84-4 124 16 34 42 52 68 52s52-18 68-52c20-40 18-88-4-124 2-38-20-70-64-70Z" fill="url(#tc-bi)" /><ellipse cx="150" cy="262" rx="46" ry="54" fill="#fff6c0" opacity="0.75" />
      <g className="film-sway" style={{ transformOrigin: '84px 200px' }}><path d="M88 190q-48 24-54 104 40 6 66-40Z" fill="#2c2233" /><path d="M84 204q-28 22-34 66M92 216q-18 18-26 52" stroke="#ffd23c" strokeWidth="6" fill="none" strokeLinecap="round" /></g><g className="film-sway" style={{ transformOrigin: '216px 200px' }}><path d="M212 190q48 24 54 104-40 6-66-40Z" fill="#2c2233" /><path d="M216 204q28 22 34 66M208 216q18 18 26 52" stroke="#ffd23c" strokeWidth="6" fill="none" strokeLinecap="round" /></g>
      {/* Vet den qua mat cua vang anh, dai lung do nhu yem Tam */}
      <path d="M88 140q22-26 50-4-4 24-26 30-18 0-28-8ZM212 140q-22-26-50-4 4 24 26 30 18 0 28-8Z" fill="#2c2233" /><path d="M118 124q12-8 24 0M182 124q-12-8-24 0" fill="none" stroke="#e89a1c" strokeWidth="4" strokeLinecap="round" /><Eyes x={150} y={150} d={30} r={16} mood={mood === 'happy' ? 'calm' : mood} /><Beak x={150} y={176} s={15} talking={talking} />
      <path d="M140 86q-8-28-26-30M150 84q0-30 10-40M158 86q12-20 28-22" fill="none" stroke="#ffc531" strokeWidth="8" strokeLinecap="round" /><path d="M94 214q56 34 112 0l-4 20q-52 28-104 0Z" fill="#e2384f" /><path d="M150 234l-14 26 14-4 14 4Z" fill="#e2384f" />
      <path d="M128 324v20M172 324v20" stroke="#c97a2a" strokeWidth="8" strokeLinecap="round" /><path d="M-10 356q160-26 330 4" stroke="#6b4530" strokeWidth="16" fill="none" strokeLinecap="round" />{[[20, 340, -20], [262, 340, 18], [230, 372, 30], [56, 372, -160]].map(([x, y, a]) => <path key={x} transform={`translate(${x} ${y}) rotate(${a})`} d="M0 0q16-24 42-12Q28 10 0 0Z" fill="#5fae5a" />)}
    </>
  )
}

function Hen({ mood, talking }) {
  return (
    <>
      <defs><linearGradient id="tc-he" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffaf0" /><stop offset="1" stopColor="#f0c79a" /></linearGradient></defs>
      <path className="film-sway" style={{ transformOrigin: '220px 300px' }} d="M206 296q26-70 78-78-14 22-6 36-22 6-14 26-20 2-16 24Z" fill="#c9643a" />
      <path d="M150 98c-36 0-54 28-54 62 0 30-62 60-62 126 0 60 50 90 116 90s116-30 116-90c0-66-62-96-62-126 0-34-18-62-54-62Z" fill="url(#tc-he)" />
      <path className="film-sway" style={{ transformOrigin: '70px 250px' }} d="M66 246q-40 40-20 92 40 6 62-34Z" fill="#e8a870" /><path className="film-sway" style={{ transformOrigin: '234px 250px' }} d="M234 246q40 40 20 92-40 6-62-34Z" fill="#e8a870" /><g fill="none" stroke="#e0b080" strokeWidth="4" strokeLinecap="round"><path d="M122 268q12 14 24 0M154 268q12 14 24 0M138 292q12 14 24 0M106 296q12 14 24 0M170 296q12 14 24 0" /></g>
      <path d="M122 106q-16-30 6-40 6 10 10 14 0-26 16-28 14 6 10 28 12-10 22-2 6 18-12 30Z" fill="#e2384f" /><Eyes x={150} y={156} d={28} r={15} mood={mood} /><Beak x={150} y={182} s={17} talking={talking} /><path d="M140 200q-10 26 4 30 6-8 6-22 0 14 6 22 14-4 4-30Z" fill="#e2384f" />
      <path d="M120 372v30M180 372v30" stroke="#f0a030" strokeWidth="9" strokeLinecap="round" /><path d="M102 408l18-10 18 10M162 408l18-10 18 10" stroke="#f0a030" strokeWidth="7" fill="none" strokeLinecap="round" />
    </>
  )
}
const Sparrow = ({ x, y, s, mood, talking, wait }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><g className="film-breathe" style={{ animationDelay: `${-wait}s`, animationDuration: '1.4s' }}>
    <path d="M24 34l34 18-10 8-32-8Z" fill="#6d452a" /><path d="M0-48c-32 0-46 24-46 54S-26 56 0 56s46-20 46-50-14-54-46-54Z" fill="#b57a48" /><path d="M0 0c-24 0-34 18-32 34 6 16 18 22 32 22s26-6 32-22c2-16-8-34-32-34Z" fill="#fff0d6" /><path d="M-42-12Q-38-50 0-50t42 38q-20-18-42-14-22-4-42 14Z" fill="#7a4826" />
    <path className="film-sway" style={{ transformOrigin: '-40px 6px' }} d="M-40 2q-30 10-34 38 28 4 42-16Z" fill="#8a5630" /><path className="film-sway" style={{ transformOrigin: '40px 6px' }} d="M40 2q30 10 34 38-28 4-42-16Z" fill="#8a5630" /><Eyes x={0} y={-12} d={18} r={9.5} mood={mood} /><Beak x={0} y={3} s={9} talking={talking} /><path d="M-12 56v10M12 56v10" stroke="#e0913a" strokeWidth="5" strokeLinecap="round" />
  </g></g>
)
const Sparrows = (p) => (
  <>
    <defs><Glow id="tc-spg" color="#fff0b0" /></defs><circle cx="150" cy="220" r="170" fill="url(#tc-spg)" className="film-glow" opacity="0.8" />
    <path d="M0 352q150-30 300 0v30H0Z" fill="#e8c06a" /><g fill="#fff3cf">{range(26).map((i) => <ellipse key={i} cx={8 + ((i * 53) % 284)} cy={350 + ((i * 7) % 20)} rx="5" ry="2.6" transform={`rotate(${(i * 37) % 60} ${8 + ((i * 53) % 284)} ${350 + ((i * 7) % 20)})`} />)}</g>
    <Sparrow x={70} y={210} s={0.95} wait={0.5} {...p} talking={false} /><Sparrow x={226} y={190} s={0.9} wait={0.9} {...p} talking={false} /><Sparrow x={150} y={272} s={1.3} wait={0} {...p} />
  </>
)

/* ---------- Can canh do vat ---------- */
const Rays = ({ id, color, y = 220 }) => <><defs><Glow id={id} color={color} /></defs><circle cx="150" cy={y} r="230" fill={`url(#${id})`} className="film-glow" /><g className="film-glow" fill={color} opacity="0.4">{range(12).map((i) => <path key={i} d="M-9-96L0-230 9-96Z" transform={`translate(150 ${y}) rotate(${i * 30})`} />)}</g></>
const Sparks = ({ fill = '#fff' }) => <g fill={fill}>{range(14).map((i) => <path key={i} className="film-twinkle" style={{ animationDelay: `${-i * 0.35}s` }} transform={`translate(${-10 + ((i * 89) % 320)} ${30 + ((i * 67) % 330)}) scale(${0.7 + (i % 3) * 0.3})`} d="M0-11Q1-1 11 0 1 1 0 11-1 1-11 0-1-1 0-11Z" />)}</g>
function Jar() {
  return (
    <>
      <Rays id="tc-jr" color="#ffe48a" y={210} />
      <g transform="translate(18 -30) scale(0.88)">
      {/* Ao mo ba bay len tu chiec lo */}
      <g className="film-breathe"><path d="M116 92l-54 34 18 40 24-12-8 128h108l-8-128 24 12 18-40-54-34q-34 24-68 0Z" fill="#ff7fa6" /><path d="M136 100l-10 182M164 100l10 182" stroke="#ffe39a" strokeWidth="8" /><path d="M130 98q20 18 40 0l8 184h-56Z" fill="#fff3d0" /><path d="M126 206h48v14h-48Z" fill="#37b39a" /><Flower x={150} y={158} r={14} fill="#ff6d92" /><path d="M126 222q-10 30-26 50M172 222q12 30 28 48" stroke="#8a5bd0" strokeWidth="9" fill="none" strokeLinecap="round" /></g>
      <Shoe x={62} y={326} s={0.6} flip /><Shoe x={238} y={326} s={0.6} />
      <path d="M112 300h76l-6 16q36 20 30 62-6 40-62 40t-62-40q-6-42 30-62Z" fill="#a8583a" /><path d="M108 300h84" stroke="#d98a5a" strokeWidth="12" strokeLinecap="round" /><path d="M96 356q54 20 108 0" stroke="#e8b080" strokeWidth="5" fill="none" /></g><Sparks />
    </>
  )
}
const BigShoe = () => (
  <>
    <Rays id="tc-sh" color="#ffe9a0" y={250} />
    <g className="film-breathe"><Shoe x={146} y={244} s={1.7} /></g>
    <g><ellipse cx="150" cy="318" rx="160" ry="26" fill="#58b9d8" opacity="0.85" /><g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" className="film-shimmer"><path d="M20 316q50 20 110 20M280 312q-30 18-80 22M60 304h40M200 302h44" /></g></g><Sparks />
  </>
)
const BigFruit = () => (
  <>
    <defs><ThiDef /></defs><Rays id="tc-fr" color="#ffe26a" y={230} />
    <path d="M-20 70q110-40 176 52" stroke="#6b4530" strokeWidth="14" fill="none" strokeLinecap="round" />{[[20, 62, 200], [60, 56, -40], [96, 74, 160], [126, 86, -20], [150, 108, 20]].map(([x, y, a]) => <path key={x} transform={`translate(${x} ${y}) rotate(${a})`} d="M0 0q24-36 66-16Q44 16 0 0Z" fill={a > 0 ? '#5fa24a' : '#7fc05a'} />)}
    <g className="film-sway" style={{ transformOrigin: '150px 110px' }}>
      <Thi x={150} y={238} r={104} />
      {/* Bong co Tam nho xiu trong qua thi */}
      <g opacity="0.72" fill="#c96a10"><path d="M150 186c-16 0-22 12-20 28 0 10 4 18 10 22-18 6-24 24-28 66h76c-4-42-10-60-28-66 6-4 10-12 10-22 2-16-4-28-20-28Z" /><path d="M168 196q16 4 12 28 0 10 6 18-14-4-14-20Z" /></g>
    </g><Sparks fill="#fffbd0" />
  </>
)
function Betel() {
  return (
    <>
      <Rays id="tc-be" color="#ffd98a" y={230} />
      <ellipse cx="150" cy="306" rx="146" ry="40" fill="#8a1f2c" /><ellipse cx="150" cy="298" rx="146" ry="38" fill="#c8323c" /><ellipse cx="150" cy="298" rx="120" ry="28" fill="none" stroke={GOLD} strokeWidth="4" />
      {/* Trau tem canh phuong: la gap thanh doi canh */}
      {[1, -1].map((s) => <g key={s} transform={`translate(150 0) scale(${s} 1)`}><path d="M2 288Q10 180 92 130q-2 22-12 32 20-4 32-16-4 28-22 40 16 0 30-10-10 36-40 46 10 4 22 0-20 44-102 66Z" fill="#2f9a56" /><path d="M6 280q24-70 82-134M8 284q40-50 96-92M10 286q40-24 84-40" fill="none" stroke="#a5e08a" strokeWidth="4" strokeLinecap="round" /></g>)}
      <path d="M150 124q-20 18-16 40-14 60-4 128h40q10-68-4-128 4-22-16-40Z" fill="#4fbf6a" /><path d="M150 132v150" stroke="#d3f5b0" strokeWidth="4" /><circle cx="150" cy="160" r="7" fill="#e2384f" /><path d="M150 124q-10-24-26-24 6 14 18 26M150 124q10-24 26-24-6 14-18 26M150 120V88" fill="none" stroke="#4fbf6a" strokeWidth="6" strokeLinecap="round" />
      <path d="M126 262h48v18h-48Z" fill="#e2384f" /><path d="M126 271h48" stroke={GOLD} strokeWidth="4" />{[[54, 296], [246, 296], [92, 314], [208, 314]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx="20" ry="13" fill="#f7e2bd" stroke="#c98a4a" strokeWidth="3" /><path d={`M${x - 9} ${y}q9-9 18 0-9 8-18 0Z`} fill="#c2603a" /></g>)}<Sparks />
    </>
  )
}

const asArt = (name) => ({ Art: (p) => <Viet name={name} {...p} /> })
export const people = {
  ...Object.fromEntries(Object.keys(WHO).map((k) => [k, asArt(k)])),
  'tc-fish': { Art: Fish }, 'tc-bird': { Art: Oriole }, 'tc-hen': { Art: Hen }, 'tc-sparrow': { Art: Sparrows },
  'tc-jar': { Art: Jar }, 'tc-shoe': { Art: BigShoe }, 'tc-fruit': { Art: BigFruit }, 'tc-betel': { Art: Betel }
}

/* ---------- Canh ---------- */
const Areca = ({ x, y, h, c = '#3f8f52', trunk = '#a58a68', wait = 0 }) => (
  <g><path d={`M${x} ${y}q8-${h / 2} 0-${h}`} stroke={trunk} strokeWidth="9" fill="none" />{range(Math.floor(h / 26)).map((i) => <path key={i} d={`M${x - 2} ${y - 16 - i * 26}h9`} stroke="#fff" strokeWidth="2" opacity="0.25" />)}
    <g className="film-sway" style={{ transformOrigin: `${x}px ${y - h}px`, animationDelay: `${-wait}s` }}>{[-160, -130, -100, -72, -44, -14, 14, 196].map((a) => <g key={a} transform={`translate(${x} ${y - h}) rotate(${a})`}><path d="M0 0q34-18 74 10-40-2-74-4Z" fill={c} /><path d="M4 0q30-10 60 6" stroke="#fff" strokeWidth="1.6" fill="none" opacity="0.25" /></g>)}<g fill="#e8902e">{[[-7, 10], [4, 12], [-2, 18], [9, 19]].map(([a, b]) => <ellipse key={a} cx={x + a} cy={y - h + b} rx="4" ry="5.4" />)}</g></g></g>
)
const Banana = ({ x, y, s = 1, flip, c = ['#5fb04e', '#8fd06a'] }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M-7 0q4-50 0-90h14q-2 44 4 90Z" fill="#a9b86a" />{[[-70, 90], [-35, 104], [0, 110], [30, 98], [62, 84]].map(([a, l], i) => <g key={a} className="film-sway" style={{ transformOrigin: '0px -86px', animationDelay: `${-i}s` }}><g transform={`translate(0 -86) rotate(${a})`}><path d={`M0 0q-24-${l * 0.5} 0-${l} 24 ${l * 0.5} 0 ${l}Z`} fill={c[i % 2]} /><path d={`M0 0V-${l - 8}`} stroke="#e4f5b8" strokeWidth="2.4" /></g></g>)}</g>
)
const Bamboo = ({ x, c, n = 5, h = 330 }) => <g>{range(n).map((i) => <g key={i} className="film-sway" style={{ transformOrigin: `${x + i * 13}px 520px`, animationDelay: `${-i * 0.8}s` }}><path d={`M${x + i * 13} 520q${i * 3 - 6}-${h / 2} ${i * 8 - 16}-${h - (i % 3) * 30}`} stroke={c[0]} strokeWidth="6" fill="none" />{range(6).map((k) => <path key={k} d={`M${x + i * 13 + (i * 8 - 16) * (k / 7)} ${510 - (k + 1) * (h / 7.5)}q${k % 2 ? 24 : -24}-14 ${k % 2 ? 42 : -42} 6 ${k % 2 ? -24 : 24} 8 ${k % 2 ? -42 : 42}-6Z`} fill={c[1]} />)}</g>)}</g>
// Nha tranh vach dat
const Hut = ({ x, y, s = 1, night, door = '#5b3320' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M14 0h192v-84H14Z" fill={night ? '#6d5466' : '#e3b983'} /><path d="M14-84h192v14H14Z" fill="#000" opacity="0.18" /><path d="M84 0v-62h52V0Z" fill={night ? '#ffcf6a' : door} className={night ? 'film-glow' : ''} />{[30, 158].map((k) => <g key={k}><rect x={k} y="-58" width="34" height="30" fill={night ? '#ffc55a' : '#6d4028'} className={night ? 'film-glow' : ''} /><path d={`M${k + 9}-58v30M${k + 17}-58v30M${k + 26}-58v30`} stroke={night ? '#4a2c3a' : '#e8c896'} strokeWidth="3" /></g>)}
    {[16, 76, 144, 204].map((k) => <path key={k} d={`M${k} 0v-86`} stroke={night ? '#33202e' : '#8a5a34'} strokeWidth="7" />)}
    <path d="M-22-66Q34-152 46-164h128q12 12 68 98-20 12-40 6-24 12-46 2-24 12-46 2-24 10-46-2-24 10-46-6-22 6-40 0Z" fill={night ? '#4a3a52' : '#c99a4e'} /><g stroke={night ? '#7a6684' : '#f0cc82'} strokeWidth="3" opacity="0.7" strokeLinecap="round">{range(11).map((i) => <path key={i} d={`M${56 + i * 11}-156L${-2 + i * 22.4}-72`} />)}</g><path d="M42-162h136" stroke={night ? '#2e2236' : '#8f6426'} strokeWidth="11" strokeLinecap="round" />
  </g>
)
const Lotus = ({ x, y, s = 1, c = '#ff9dbb' }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0v24" stroke="#4f8f5a" strokeWidth="4" /><g fill={c}><path d="M0 4q-30-6-30-26 18 0 30 26ZM0 4q30-6 30-26-18 0-30 26Z" /><path d="M0 6q-22-16-14-40 16 10 14 40ZM0 6q22-16 14-40-16 10-14 40Z" fill="#ffc4d6" /><path d="M0 6q-12-22 0-46 12 24 0 46Z" fill="#ffe3ec" /></g></g>
const Pad = ({ x, y, r = 26, c = '#4f9f6a' }) => <g><ellipse cx={x} cy={y} rx={r} ry={r * 0.32} fill={c} /><path d={`M${x} ${y}l${r * 0.8}-${r * 0.2}M${x} ${y}l${-r * 0.8}-${r * 0.1}M${x} ${y}l${r * 0.2} ${r * 0.3}`} stroke="#fff" strokeWidth="1.6" opacity="0.3" /></g>

function Field() {
  return (
    <>
      <defs><Grad id="tc-f1" stops={[[0, '#5fb8ea'], [0.35, '#c8ecf0'], [0.55, '#fff0c0']]} /><Glow id="tc-f2" color="#fff4b0" /><Grad id="tc-f3" stops={[[0, '#a8e4ea'], [1, '#3f94b0']]} /></defs>
      <rect width="400" height="720" fill="url(#tc-f1)" /><circle cx="104" cy="150" r="130" fill="url(#tc-f2)" className="film-glow" /><circle cx="104" cy="150" r="28" fill="#fffbe0" />
      <g className="film-drift"><Cloud x={180} y={140} s={1.3} /><Cloud x={20} y={226} s={0.8} o={0.6} /><Cloud x={290} y={220} s={0.8} o={0.6} /></g><Birds stroke="#4f7f92" />
      <path d="M0 336q50-70 100-24 40-66 96-10 50-60 104-6 50-40 100 10v90H0Z" fill="#8fc6c4" /><Mist y={344} o={0.5} />
      {/* Ruong lua nhieu lop */}
      <path d="M0 356q200-26 400 0v60H0Z" fill="#b9d95e" /><path d="M0 384q200-20 400 6v50H0Z" fill="#93c848" /><g stroke="#e8f29a" strokeWidth="3" strokeLinecap="round">{range(34).map((i) => <path key={i} d={`M${i * 12.4} ${402 - (i % 4) * 9}l${(i % 3) - 1}-9`} />)}</g>
      <Hut x={250} y={378} s={0.42} /><Banana x={344} y={380} s={0.55} /><Hut x={30} y={372} s={0.32} />
      {/* Trau va co trang */}
      <g transform="translate(118 392)"><path d="M0-8q2-24 30-24h36q22 0 26 20l8 6-4 10-16-2-2 24h-8l-2-18H34l-2 18h-8L18 6Q2 6 0-8Z" fill="#5a4a58" /><path d="M84-26q-10-18-26-14 12 2 18 16M88-26q12-16 26-10-12 0-18 12" fill="none" stroke="#e9dcc8" strokeWidth="4" strokeLinecap="round" /><path d="M40-34q-4-18 8-20l8-2-7 6q4 10-1 18Z" fill="#fff" /></g>
      <path d="M0 426q200-26 400 0v300H0Z" fill="#6fae4c" />
      {/* Ao sen */}
      <path d="M-20 474q220-50 440 0v260H-20Z" fill="url(#tc-f3)" /><path d="M-20 474q220-50 440 0" fill="none" stroke="#8a6a3f" strokeWidth="8" opacity="0.6" /><g className="film-shimmer" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7"><path d="M60 494h50M180 480h70M300 500h44M120 524h44M240 530h60M30 560h50" /></g>
      <Pad x={80} y={512} r={34} /><Pad x={140} y={500} /><Pad x={320} y={516} r={38} /><Pad x={262} y={500} /><Pad x={200} y={546} r={40} /><Lotus x={96} y={486} /><Lotus x={336} y={482} s={1.15} /><Lotus x={270} y={482} s={0.7} c="#ffb3cb" />
      <Bamboo x={-14} c={['#7a9f4a', '#6fb04a']} h={400} /><Bamboo x={352} n={4} c={['#7a9f4a', '#7fbf55']} h={300} />
    </>
  )
}

function Well({ night }) {
  const c = night ? { sky: ['#0b1638', '#1d3a66', '#3f6f8a'], far: '#1c3f5c', mid: '#17344a', leaf: ['#1f4f54', '#2a6660'], ground: '#1b3442', trunk: '#2a2a3c', stone: ['#6f86a0', '#3f5470'] } : { sky: ['#8fd8c8', '#d8f2c0', '#fff0b8'], far: '#a5d6a0', mid: '#7dbb78', leaf: ['#3f9a56', '#62b85e'], ground: '#a8b86a', trunk: '#7a5a42', stone: ['#d9cdb8', '#9a8c78'] }
  return (
    <>
      <defs><Grad id="tc-w1" stops={[[0, c.sky[0]], [0.4, c.sky[1]], [0.7, c.sky[2]]]} /><Glow id="tc-w2" color={night ? '#cfe4ff' : '#fff8c0'} /><Grad id="tc-w3" h stops={[[0, c.stone[0]], [1, c.stone[1]]]} /></defs>
      <rect width="400" height="720" fill="url(#tc-w1)" />{night ? <><Stars h={260} /><Moon x={300} y={150} r={30} id="tc-w2" /></> : <><circle cx="290" cy="180" r="170" fill="url(#tc-w2)" className="film-glow" /><g fill="#fff" opacity="0.28" className="film-glow">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${300 + i * 14} 90L${120 + i * 80} 520h46L${312 + i * 14} 90Z`} />)}</g></>}
      <path d="M0 372q70-60 140-14 80-60 160-6 60-34 100 0v140H0Z" fill={c.far} /><Hut x={240} y={424} s={0.6} night={night} /><Areca x={236} y={430} h={190} c={night ? '#2a6660' : '#4f9f56'} /><Areca x={372} y={430} h={230} wait={2} c={night ? '#1f4f54' : '#3f8f52'} />
      <path d="M0 420q200-34 400 0v80H0Z" fill={c.mid} /><path d="M0 462q200-30 400 0v260H0Z" fill={c.ground} />
      {/* Cay da co thu */}
      <path d="M-20 520q34-60 24-190-6-90 30-170h56q-14 90 0 170 14 120 50 180-30-10-50-40-4 30 6 52H-20Z" fill={c.trunk} /><g stroke={c.trunk} strokeWidth="5" fill="none">{[96, 116, 138, 160].map((x, i) => <path key={x} d={`M${x} 190q-6 ${70 + i * 18} 2 ${180 + i * 26}`} className="film-sway" style={{ transformOrigin: `${x}px 190px` }} />)}</g>
      {[[10, 120, 92], [110, 100, 88], [60, 60, 90], [190, 110, 60], [150, 160, 50], [-10, 200, 60]].map(([x, y, r], i) => <circle key={x} cx={x} cy={y} r={r} fill={c.leaf[i % 2]} />)}<g fill="#fff" opacity="0.13">{[[30, 84, 40], [120, 70, 34], [196, 90, 24]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
      {/* Gieng da */}
      <ellipse cx="200" cy="556" rx="190" ry="34" fill="#000" opacity="0.16" /><path d="M84 470h232l-12 92q-104 30-208 0Z" fill="url(#tc-w3)" /><g stroke={c.stone[1]} strokeWidth="3" fill="none"><path d="M88 500q112 28 224 0M92 530q108 28 216 0M130 484v26M190 490v26M252 488v24M160 516v26M224 518v26M284 508v26M112 512v24" /></g>
      <ellipse cx="200" cy="470" rx="118" ry="32" fill={c.stone[0]} /><ellipse cx="200" cy="470" rx="94" ry="22" fill={night ? '#0f2a4a' : '#2f7f94'} /><ellipse cx="200" cy="474" rx="74" ry="14" fill={night ? '#3f78b0' : '#7fdcea'} className="film-glow" /><g stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" className="film-shimmer"><path d="M150 472h34M206 480h42M222 464h24" /></g>
      <g transform="translate(330 512)"><path d="M-22-30h48l-8 44h-32Z" fill="#a8703c" /><path d="M-22-30h48M-18-10h40" stroke="#6b4322" strokeWidth="5" /><path d="M-22-32q24-46 48 0" stroke="#6b4322" strokeWidth="4" fill="none" /></g>
      {night ? <g fill="#d8ff9a">{range(10).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={30 + ((i * 83) % 350)} cy={300 + ((i * 47) % 210)} r="2.8" />)}</g> : <Petals fill="#fff" n={8} />}
    </>
  )
}

function Yard({ night }) {
  const g = night ? '#2c2444' : '#d9a866'
  return (
    <>
      <defs><Grad id="tc-y1" stops={night ? [[0, '#140f33'], [0.5, '#3a2a62'], [0.8, '#7a4a78']] : [[0, '#ffb56a'], [0.4, '#ffd9a0'], [0.7, '#fff0cf']]} /><Glow id="tc-y2" color={night ? '#ffe8b8' : '#fff6c0'} /><Glow id="tc-y3" color="#ffb24a" /></defs>
      <rect width="400" height="720" fill="url(#tc-y1)" />{night ? <><Stars h={280} /><Moon x={96} y={150} r={34} id="tc-y2" /><Cloud x={120} y={196} s={1.2} fill="#8a74b0" o={0.4} /></> : <><circle cx="96" cy="170" r="130" fill="url(#tc-y2)" className="film-glow" /><circle cx="96" cy="170" r="30" fill="#fffbe4" /><g className="film-drift"><Cloud x={180} y={140} fill="#fff3dc" /></g><Birds stroke="#a86a48" /></>}
      <path d="M0 380q80-50 170-10 100-60 230 0v100H0Z" fill={night ? '#2c2a54' : '#c9c07a'} /><Areca x={40} y={470} h={270} c={night ? '#33406a' : '#6f9f4a'} /><Areca x={74} y={470} h={210} wait={1.4} c={night ? '#2a3660' : '#84b055'} />
      <Banana x={372} y={474} s={1.25} flip c={night ? ['#2f4a62', '#3a5a6e'] : undefined} />
      {night && <circle cx="214" cy="430" r="150" fill="url(#tc-y3)" className="film-glow" opacity="0.7" />}<Hut x={82} y={486} s={1.18} night={night} />
      <path d="M0 484q200-14 400 0v240H0Z" fill={g} /><path d="M0 484q200-14 400 0v20q-200-14-400 0Z" fill="#fff" opacity="0.12" />
      {/* Chum nuoc, nia thoc, choi */}
      <g transform="translate(40 500)"><path d="M-22-46h44q26 26 14 56-14 22-36 22t-36-22q-12-30 14-56Z" fill={night ? '#5a3a4a' : '#a85c38'} /><ellipse cy="-46" rx="24" ry="7" fill={night ? '#8a6470' : '#d98e5e'} /><path d="M-36-10q36 12 72 0" stroke="#fff" strokeWidth="3" fill="none" opacity="0.3" /></g>
      <g><ellipse cx="200" cy="532" rx="88" ry="22" fill={night ? '#4a3040' : '#8a5a2c'} /><ellipse cx="200" cy="526" rx="88" ry="21" fill={night ? '#8a6a58' : '#d9a050'} /><path d="M130 524q36-34 70-34t70 34q-70 22-140 0Z" fill={night ? '#e0b87a' : '#ffe08a'} /><g fill="#fff8d8">{range(18).map((i) => <circle key={i} cx={146 + ((i * 31) % 108)} cy={508 + ((i * 7) % 20)} r="2" />)}</g></g>
      <g transform="translate(346 420) rotate(10)"><path d="M0 0v66" stroke="#8a5a34" strokeWidth="6" /><path d="M-8 62h16l12 44h-40Z" fill={night ? '#8a6a58' : '#e0b060'} /></g>
      {night && <g fill="#ffe58a">{range(8).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={40 + ((i * 83) % 330)} cy={330 + ((i * 41) % 150)} r="2.6" />)}</g>}
    </>
  )
}

const FEST = ['#e2384f', '#ffd23c', '#2f9a72', '#3f7fd0', '#fff3d6']
const Banner = ({ x, y, h, wait = 0 }) => <g><path d={`M${x} ${y}v${h}`} stroke="#8a4a2a" strokeWidth="6" strokeLinecap="round" /><circle cx={x} cy={y - 4} r="6" fill={GOLD} /><g className="film-sway" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${-wait}s` }}>{FEST.map((f, i) => { const a = 34 - i * 7; return <path key={f} d={`M${x + 40 - a} ${y + 44 - a}h${a * 2}v${a * 2}h${-a * 2}Z`} fill={f} /> })}<path d={`M${x + 74} ${y + 10}${range(5).map(() => 'l12 7-12 7').join('')}M${x + 6} ${y + 78}${range(5).map(() => 'l7 12 7-12').join('')}`} fill="#ffb13d" /></g></g>
// Mai dinh lang cong vut, ngoi do
const DinhRoof = ({ x, y, w, h = 70 }) => <g><path d={`M${x - 40} ${y - 26}q22 20 44 14l34-${h}h${w - 76}l34 ${h}q22 6 44-14-4 34-40 38H${x}q-36-4-40-38Z`} fill="url(#tc-dr)" /><path d={`M${x - 40} ${y - 26}q22 20 44 14M${x + w + 40} ${y - 26}q-22 20-44 14`} fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" /><path d={`M${x} ${y + 12}h${w}`} stroke="#f0b05a" strokeWidth="6" />{range(3).map((k) => <path key={k} d={`M${x + 34 - k * 11} ${y - h + 22 + k * 21}h${w - 68 + k * 22}`} stroke="#ffb27a" strokeWidth="3" strokeDasharray="12 5" opacity="0.6" />)}<path d={`M${x + 36} ${y - h - 12}h${w - 72}`} stroke="#6b2430" strokeWidth="10" strokeLinecap="round" />{[1, -1].map((s) => <path key={s} transform={`translate(${s > 0 ? x + 40 : x + w - 40} ${y - h - 16}) scale(${s} 1)`} d="M0 6q-14-6-10-24 6 12 18 10 16-2 26 14Z" fill={GOLD} />)}</g>

function Fair() {
  return (
    <>
      <defs><Grad id="tc-a1" stops={[[0, '#ff8a9a'], [0.3, '#ffc08a'], [0.6, '#fff0b8']]} /><Glow id="tc-a2" color="#fff8d0" /><Glow id="s-lamp" color="#ffb25a" a={0.6} /><Grad id="tc-dr" stops={[[0, '#d8643c'], [1, '#8f2b30']]} /></defs>
      <rect width="400" height="720" fill="url(#tc-a1)" /><circle cx="200" cy="250" r="220" fill="url(#tc-a2)" className="film-glow" /><g className="film-drift"><Cloud x={30} y={130} fill="#ffe3d8" /><Cloud x={260} y={160} s={1.2} fill="#ffe9d8" o={0.7} /></g><Birds stroke="#a8485a" />
      <path d="M0 372q80-70 160-16 90-70 240 10v110H0Z" fill="#e8a88a" opacity="0.7" /><Areca x={26} y={450} h={210} c="#7f9f4a" /><Areca x={378} y={450} h={180} wait={2} c="#6f8f44" />
      {/* Dinh lang */}
      <rect x="84" y="376" width="232" height="96" fill="#8a2a30" /><rect x="96" y="392" width="208" height="80" fill="#4a1620" /><rect x="160" y="398" width="80" height="74" fill="#ffcf6a" className="film-glow" /><g fill="#c23a3a">{[92, 144, 244, 296].map((x) => <rect key={x} x={x} y="376" width="12" height="98" />)}</g><path d="M168 472v-40q32-26 64 0v40Z" fill="#a83e32" /><DinhRoof x={76} y={376} w={248} h={78} /><path d="M66 474h268v12H66ZM54 486h292v12H54Z" fill="#e8d2ac" />
      <path d="M0 492q200-14 400 0v230H0Z" fill="#e8b070" /><path d="M150 500h100l60 220H90Z" fill="#ffe0a8" opacity="0.6" />
      {/* Nguoi di hoi dang xa */}
      {range(13).map((i) => { const x = 14 + i * 31; const c = FEST[(i * 2) % 4]; return <g key={i} transform={`translate(${x} ${496 + (i % 3) * 9})`}><g className="film-breathe" style={{ animationDelay: `${-i * 0.5}s`, animationDuration: '2.2s' }}><path d="M-10 34q0-32 10-34 10 2 10 34Z" fill={c} /><circle cy="-6" r="7" fill="#f3c9a4" />{i % 2 ? <path d="M-16-8L0-20l16 12Z" fill="#f3dfae" stroke="#b98a4a" strokeWidth="1.6" /> : <path d="M-7-7q7-12 14 0" fill="none" stroke="#3a2230" strokeWidth="5" />}</g></g> })}
      <path d="M-10 150q110 60 210 30t210-30" fill="none" stroke="#a8485a" strokeWidth="2.4" />{range(13).map((i) => { const t = i / 12; return <path key={i} className="film-sway" style={{ transformOrigin: `${t * 400}px ${156 + Math.sin(t * 3.1) * 30}px` }} d={`M${t * 400 - 8} ${156 + Math.sin(t * 3.1) * 30}h16l-8 20Z`} fill={FEST[i % 5]} /> })}
      <Banner x={30} y={250} h={270} /><Banner x={296} y={236} h={280} wait={2} /><Lantern x={128} y={404} r={10} /><Lantern x={272} y={404} r={10} wait={1.5} /><Petals fill="#ff8fb0" n={10} />
    </>
  )
}

const DragonCol = ({ x, night }) => <g><rect x={x - 21} y="54" width="42" height="466" fill={night ? '#7a1830' : '#c22f3a'} /><path d={`M${x - 12} 54v466`} stroke="#fff" strokeWidth="5" opacity="0.16" /><path d={`M${x + 4} 96q-26 26-4 56t2 60-2 60 2 60-2 60`} fill="none" stroke={GOLD} strokeWidth="9" strokeLinecap="round" /><path d={`M${x + 4} 96q-26 26-4 56t2 60-2 60 2 60-2 60`} fill="none" stroke="#fff2c0" strokeWidth="2.4" strokeDasharray="4 7" /><path d={`M${x + 4} 98q-14-12-2-24 10-8 18 2l8 4-8 6q2 12-16 12Z`} fill={GOLD} /><rect x={x - 28} y="500" width="56" height="24" rx="5" fill="#e3d3b4" /><path d={`M${x - 26} 66h52`} stroke={GOLD} strokeWidth="10" /></g>
function Palace({ night }) {
  return (
    <>
      <defs><Grad id="tc-p1" stops={night ? [[0, '#101a4a'], [0.6, '#4a4a9a'], [1, '#a07ac0']] : [[0, '#6fc0e8'], [0.6, '#d5f0ee'], [1, '#fff0cc']]} /><Glow id="tc-p2" color={night ? '#fff0c0' : '#fff'} /><Grad id="tc-p3" stops={[[0, '#a3202f'], [1, '#4a1024']]} /><Glow id="s-lamp" color="#ffb25a" a={0.7} /><Grad id="tc-dr" stops={night ? [[0, '#8a5aa0'], [1, '#3a2860']] : [[0, '#ffc24a'], [1, '#d0761f']]} /></defs>
      <rect width="400" height="720" fill="url(#tc-p1)" />{night ? <><Stars h={300} /><Moon x={236} y={176} r={38} id="tc-p2" /></> : <g className="film-drift"><Cloud x={90} y={170} s={1.2} /><Cloud x={220} y={230} o={0.6} /></g>}
      {/* Dien ngoc phia xa, ho sen */}
      <path d="M0 372q100-60 200-20t200 0v80H0Z" fill={night ? '#3a4a86' : '#9fd0a0'} /><rect x="136" y="352" width="128" height="52" fill={night ? '#6a2a50' : '#c23a3a'} />{range(5).map((i) => <rect key={i} x={146 + i * 24} y="362" width="13" height="42" fill="#ffd98a" className="film-glow" />)}<DinhRoof x={128} y={352} w={144} h={44} /><rect x="168" y="278" width="64" height="24" fill={night ? '#6a2a50' : '#c23a3a'} /><DinhRoof x={160} y={280} w={80} h={30} />
      <path d="M0 404h400v90H0Z" fill={night ? '#3f5fa8' : '#8fdce0'} /><g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.6" className="film-shimmer"><path d="M90 424h40M180 416h60M270 430h40M130 446h50M220 450h60" /></g><Pad x={110} y={452} r={24} /><Pad x={292} y={456} r={26} /><Lotus x={118} y={434} s={0.8} /><Lotus x={286} y={438} s={0.9} />
      {/* Lan can va san dien */}
      <path d="M0 464h400" stroke="#e3d3b4" strokeWidth="11" /><path d="M0 500h400" stroke="#e3d3b4" strokeWidth="9" />{range(13).map((i) => <path key={i} d={`M${8 + i * 32} 464v36`} stroke="#e3d3b4" strokeWidth="8" />)}
      <path d="M0 502h400v220H0Z" fill="url(#tc-p3)" /><path d="M130 502h140l80 220H50Z" fill="#d8a63a" opacity="0.4" /><path d="M146 502h108l64 220H82Z" fill="#c8323c" opacity="0.7" />
      <DragonCol x={36} night={night} /><DragonCol x={364} night={night} /><path d="M0 0h400v62H0Z" fill="#6e1626" /><path d="M0 62h400v18q-22 26-44 0-22 26-44 0-22 26-45 0-22 26-44 0-22 26-45 0-22 26-44 0-22 26-45 0-22 26-44 0-22 26-45 0Z" fill="#e2384f" /><path d="M0 64h400" stroke={GOLD} strokeWidth="6" />
      <Lantern x={96} y={140} r={15} /><Lantern x={304} y={140} r={15} wait={2} />
    </>
  )
}

function RoyalGarden() {
  return (
    <>
      <defs><Grad id="tc-g1" stops={[[0, '#4fb8b0'], [0.45, '#b8ecd0'], [0.75, '#fdf6c8']]} /><Glow id="tc-g2" color="#fffbd0" /><Grad id="tc-dr" stops={[[0, '#4f9a8a'], [1, '#27584f']]} /></defs>
      <rect width="400" height="720" fill="url(#tc-g1)" /><circle cx="200" cy="230" r="200" fill="url(#tc-g2)" className="film-glow" /><Birds stroke="#3a7a70" />
      <path d="M0 350q60-60 130-20 70-70 140 0 70-50 130 10v130H0Z" fill="#8fd0a8" />
      {/* Luong dinh ben ho */}
      <g><rect x="164" y="352" width="72" height="66" fill="#fff0c4" opacity="0.7" />{[164, 188, 212, 236].map((x) => <path key={x} d={`M${x} 350v72`} stroke="#b8403a" strokeWidth="7" />)}<DinhRoof x={150} y={350} w={100} h={46} /><path d="M150 418h100v12H150Z" fill="#e8dcc0" /></g>
      <path d="M0 424q200-30 400 0v70H0Z" fill="#7fd0d8" /><g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" className="film-shimmer"><path d="M80 446h50M180 438h60M280 452h44M140 462h40" /></g><Pad x={128} y={452} /><Lotus x={140} y={434} s={0.8} /><Pad x={270} y={450} r={30} /><Lotus x={262} y={432} s={0.9} />
      <path d="M0 482q200-30 400 0v240H0Z" fill="#6fb868" /><path d="M160 480q-20 80-70 240h220q-50-160-70-240Z" fill="#f0e2b4" opacity="0.7" />
      {/* Hai cay xoan dao mac vong */}
      {[[66, 1], [334, -1]].map(([x, s]) => <g key={x} transform={`translate(${x} 0) scale(${s} 1)`}><path d="M-16 530q12-130 2-240-6-60-34-110l16-6q22 40 30 74 6-50 36-84l12 10q-30 46-30 116 0 130 14 240Z" fill="#7a4f3c" />{[[-46, 150, 58], [14, 120, 66], [62, 160, 50], [-10, 200, 50], [-70, 210, 40]].map(([a, b, r], i) => <circle key={a} className="film-sway" style={{ transformOrigin: '0px 300px', animationDelay: `${-i * 0.7}s` }} cx={a} cy={b} r={r} fill={['#4fa860', '#6cc070', '#8ad080'][i % 3]} />)}{range(12).map((i) => <circle key={i} cx={-76 + ((i * 47) % 170)} cy={100 + ((i * 41) % 130)} r={6 + (i % 3) * 2} fill={i % 2 ? '#e8c4f5' : '#fff'} opacity="0.9" />)}</g>)}
      <g className="film-sway" style={{ transformOrigin: '200px 330px' }}><path d="M72 330L130 398M328 330L270 398" stroke="#e8dcc0" strokeWidth="4" /><path d="M126 394q74 70 148 0-10 58-74 60-64-2-74-60Z" fill="#e2566a" /><path d="M140 420q60 36 120 0M150 434q50 24 100 0" fill="none" stroke="#ffd9a0" strokeWidth="4" /></g>
      {range(22).map((i) => <circle key={i} cx={(i * 71) % 400} cy={504 + ((i * 47) % 150)} r={3 + (i % 3)} fill={['#fff', '#ffd0f0', '#fff3a0'][i % 3]} />)}<Petals fill="#e8c4f5" n={11} />
    </>
  )
}

function Weave() {
  return (
    <>
      <defs><Grad id="tc-l1" stops={[[0, '#1a1236'], [1, '#4a2450']]} /><Glow id="tc-l2" color="#b8a0ff" /><Glow id="tc-l3" color="#ffb24a" /><Grad id="tc-l4" stops={[[0, '#f4a0c8'], [1, '#9a4fc0']]} /></defs>
      <rect width="400" height="720" fill="url(#tc-l1)" /><path d="M0 40h400v24H0Z" fill="#2a1428" /><path d="M0 76h400" stroke="#8a5a4a" strokeWidth="5" />
      {/* Cua so trang */}
      <rect x="262" y="120" width="100" height="130" fill="#3a4a9a" /><Moon x={312} y={172} r={22} id="tc-l2" /><path d="M262 120h100v130H262ZM295 120v130M329 120v130M262 185h100" fill="none" stroke="#6b3a3a" strokeWidth="6" /><path d="M262 250h100L240 560H60Z" fill="#b8a0ff" opacity="0.12" />
      <path d="M0 506h400v216H0Z" fill="#2a1428" /><path d="M0 506h400" stroke="#6b3a3a" strokeWidth="6" />
      {/* Khung cui go xoan, anh sang la phat ra */}
      <circle cx="190" cy="340" r="210" fill="url(#tc-l2)" opacity="0.65" className="film-glow" />
      <g stroke="#a8683c" strokeWidth="15" strokeLinecap="round" fill="none"><path d="M78 520V176M302 520V210M78 184h180M78 470h224M78 520l40-50M302 520l-40-50" /></g><g stroke="#d99a5a" strokeWidth="4" fill="none"><path d="M74 514V180M298 514V214M82 180h172" /></g>
      <path d="M96 210h188l-14 214H110Z" fill="#fff" opacity="0.12" /><g stroke="#ffe9f5" strokeWidth="1.8" className="film-shimmer">{range(19).map((i) => <path key={i} d={`M${100 + i * 10} 206L${112 + i * 8.6} 400`} />)}</g>
      <path d="M112 356h158l-4 104H116Z" fill="url(#tc-l4)" />{[374, 396, 418, 440].map((y, i) => <path key={y} d={`M116 ${y}${range(7).map(() => 'l11-7 11 7').join('')}`} fill="none" stroke={i % 2 ? '#ffe08a' : '#fff'} strokeWidth="3" />)}
      <path d="M92 206h200M92 300h200" stroke="#c98a4e" strokeWidth="12" strokeLinecap="round" /><path d="M96 346h188" stroke="#6b3a24" strokeWidth="11" strokeLinecap="round" /><g className="film-boat"><path d="M140 338q24-14 50 0-26 14-50 0Z" fill="#ffd23c" /></g>
      <g className="film-steam" fill="none" stroke="#e0ccff" strokeWidth="4" strokeLinecap="round"><path d="M130 190q-14-20 0-38t0-36M200 180q14-20 0-40t0-36M262 196q-12-18 0-34t0-30" /></g>
      <g><circle cx="40" cy="410" r="90" fill="url(#tc-l3)" className="film-glow" /><path d="M40 510v-76" stroke="#8a5a34" strokeWidth="8" /><path d="M18 434h44l-8 14H26Z" fill="#c98a4e" /><path className="film-talk" style={{ transformOrigin: '40px 432px', animationDuration: '0.7s' }} d="M40 402q13 18 0 30-13-12 0-30Z" fill="#ffd45a" /></g>
      <g fill="#e8d8ff">{range(12).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.7}s` }} cx={80 + ((i * 67) % 250)} cy={180 + ((i * 53) % 280)} r={2 + (i % 2)} />)}</g>
    </>
  )
}

function Shop() {
  return (
    <>
      <defs><Grad id="tc-s1" stops={[[0, '#5a7fc8'], [0.3, '#f4a8a0'], [0.6, '#ffe0a0']]} /><Glow id="tc-s2" color="#fff0a8" /><ThiDef /></defs>
      <rect width="400" height="720" fill="url(#tc-s1)" /><circle cx="150" cy="330" r="190" fill="url(#tc-s2)" className="film-glow" /><circle cx="150" cy="330" r="34" fill="#fff6d0" /><g className="film-drift"><Cloud x={30} y={150} fill="#ffd8d0" o={0.7} /><Cloud x={160} y={216} s={0.9} fill="#ffe4d0" o={0.6} /></g><Birds stroke="#8a4a6a" />
      <path d="M0 390q70-60 140-16 80-50 160 0t100-10v110H0Z" fill="#c98aa0" opacity="0.7" /><path d="M0 420q120-40 220-10t180 0v80H0Z" fill="#9fb870" /><path d="M0 470q200-30 400 0v250H0Z" fill="#c9a860" /><path d="M-10 540q110-50 190-60h50q-60 60-120 250H-10Z" fill="#f0d8a0" opacity="0.7" />
      {/* Quan nuoc: mai tranh, chong tre */}
      <g transform="translate(6 0)"><path d="M14 500V330M160 500V330" stroke="#8a6234" strokeWidth="10" /><path d="M30 340h116v110H30Z" fill="#7a4f34" opacity="0.55" /><path d="M-26 346Q30 268 44 258h88q14 10 66 88-20 12-38 4-20 12-40 2-20 12-40 0-20 12-40 0-24 12-66-6Z" fill="#d9a552" /><g stroke="#f7d994" strokeWidth="3" opacity="0.8" strokeLinecap="round">{range(9).map((i) => <path key={i} d={`M${50 + i * 9.6} 266L${0 + i * 22} 336`} />)}</g><path d="M40 260h96" stroke="#9a6a2c" strokeWidth="9" strokeLinecap="round" />
        <path d="M6 448h176" stroke="#c9964e" strokeWidth="14" strokeLinecap="round" /><path d="M6 443h176" stroke="#f3cc84" strokeWidth="3" strokeLinecap="round" /><path d="M22 454v60M166 454v60" stroke="#8a6234" strokeWidth="8" />
        <g transform="translate(62 442)"><path d="M-18 0q-10-26 18-28 28 2 18 28Z" fill="#7a3f2a" /><path d="M16-18q14-2 16-12M-16-20q-14 2-10 14l8 4" fill="none" stroke="#7a3f2a" strokeWidth="5" strokeLinecap="round" /><circle cy="-30" r="4" fill="#c98a5a" /><g className="film-steam"><path d="M34-34q-8-12 0-24t0-22" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" /></g></g>{[106, 130, 154].map((x) => <path key={x} d={`M${x - 9} 428h18l-3 14h-12Z`} fill="#f6efe0" stroke="#7fa8c0" strokeWidth="2.4" />)}
        {[36, 64].map((x) => <g key={x} fill="#ffe07a" stroke="#c9862a" strokeWidth="1.6">{[0, 1, 2].map((k) => <path key={k} d={`M${x + k * 5} 352q-6 16 4 26`} fill="none" stroke="#ffd23c" strokeWidth="7" strokeLinecap="round" />)}</g>)}</g>
      {/* Cay thi */}
      <path d="M286 530q20-90 8-190-6-50-40-90l12-8q30 26 40 52 0-50 24-90l14 8q-20 44-16 96 20-26 48-36l6 12q-44 28-48 90-4 90 14 156Z" fill="#6b4632" />
      {[[250, 210, 56], [310, 150, 74], [380, 200, 62], [276, 128, 50], [350, 96, 52], [330, 230, 48]].map(([x, y, r], i) => <circle key={x} className="film-sway" style={{ transformOrigin: '310px 330px', animationDelay: `${-i * 0.6}s` }} cx={x} cy={y} r={r} fill={['#4f8a42', '#63a34c', '#7ab858'][i % 3]} />)}<g fill="#a8d878" opacity="0.7">{range(22).map((i) => <path key={i} transform={`translate(${224 + ((i * 53) % 180)} ${80 + ((i * 37) % 170)}) rotate(${(i * 47) % 180})`} d="M0 0q8-12 22-6Q14 6 0 0Z" />)}</g>
      <circle cx="262" cy="272" r="50" fill="url(#tc-s2)" className="film-glow" /><g className="film-sway" style={{ transformOrigin: '262px 240px' }}><path d="M262 236v22" stroke="#5b3a22" strokeWidth="4" /><Thi x={262} y={276} r={19} /></g>
      <Banana x={392} y={500} s={0.8} flip />{range(16).map((i) => <circle key={i} cx={(i * 71) % 400} cy={510 + ((i * 47) % 120)} r={2.6 + (i % 3)} fill={['#fff', '#ffe08a', '#ffc0b0'][i % 3]} opacity="0.85" />)}
    </>
  )
}

export const scenes = { 'tc-field': Field, 'tc-well': Well, 'tc-yard': Yard, 'tc-fair': Fair, 'tc-palace': Palace, 'tc-garden': RoyalGarden, 'tc-weave': Weave, 'tc-shop': Shop }
