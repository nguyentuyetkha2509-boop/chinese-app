// Hinh cho phim Nhi Do Mai, boi canh nha Duong: nam ao co tron, mu phuc dau; nu vay thut nguc, khan choang.
import { Face } from '../series/people'
import { Glow, Grad, Lantern, Rain } from '../series/scenes'
import { Flower, GOLD } from './peopleKit'
import { Birds, Cloud, Lattice, Mist, Moon, Petals, range, Roof, Stars } from './sceneKit'

const INK = '#211826'

/* ---------- Hoa mai: gop nhieu bong vao mot path cho nhe ---------- */
const petal5 = ([x, y, r]) => range(5).map((k) => { const a = (k * 72 - 90) * Math.PI / 180; const q = r * 0.52; return `M${(x + Math.cos(a) * r * 0.62 - q).toFixed(1)} ${(y + Math.sin(a) * r * 0.62).toFixed(1)}a${q} ${q} 0 1 0 ${2 * q} 0 ${q} ${q} 0 1 0 ${-2 * q} 0` }).join('')
const dots = (list, k) => list.map(([x, y, r]) => `M${x - r * k} ${y}a${r * k} ${r * k} 0 1 0 ${2 * r * k} 0 ${r * k} ${r * k} 0 1 0 ${-2 * r * k} 0`).join('')
const PINK = ['#ff8fb0', '#ffb9cd', '#ffe6ee']
const Blooms = ({ at, tones = PINK }) => <g>{tones.map((c, i) => { const l = at.filter((_, k) => k % 3 === i); return <g key={c}><path d={l.map(petal5).join('')} fill={c} /><path d={dots(l, 0.26)} fill={i === 2 ? '#ff7f9f' : '#ffe58a'} /></g> })}</g>
// Lay mau diem tren cac nhanh de rai hoa
const LIMBS = [[0, -120, 60, -150, 112, -212, 13], [112, -212, 142, -232, 178, -222, 7], [70, -166, 96, -148, 134, -152, 6], [6, -206, -50, -230, -84, -288, 13], [-84, -288, -98, -320, -78, -354, 6], [-48, -248, -88, -240, -122, -254, 6], [12, -290, 58, -310, 84, -356, 9], [84, -356, 100, -378, 132, -380, 5], [12, -262, -8, -320, 22, -372, 11], [22, -372, 26, -400, 4, -420, 5]]
const SPOTS = LIMBS.flatMap(([x0, y0, x1, y1, x2, y2], j) => range(6).map((i) => { const t = 0.28 + i * 0.145; const u = 1 - t; const s = j * 7 + i * 13; return [Math.round(u * u * x0 + 2 * u * t * x1 + t * t * x2 + (s % 23) - 11), Math.round(u * u * y0 + 2 * u * t * y1 + t * t * y2 + ((s * 5) % 21) - 11), 9 + (s % 4) * 1.6] }))
const EXTRA = SPOTS.map(([x, y, r], i) => [x + ((i * 17) % 33) - 16, y + ((i * 29) % 31) - 18, r * 0.86])
function Plum({ x, y, s = 1, flip, bloom = 1, bark = '#4a2f38', lit = '#7a5560', tones }) {
  const at = bloom === 2 ? [...EXTRA, ...SPOTS] : bloom ? SPOTS : SPOTS.filter((_, i) => i % 13 === 0)
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g fill="none" stroke={bark} strokeLinecap="round"><path d="M-22 6Q-40-80-4-150M18 6Q-8-80 8-150" strokeWidth="18" /><path d="M0 4Q-26-80 2-152" strokeWidth="30" /><path d="M2-148Q30-200 10-270" strokeWidth="21" />{LIMBS.map(([a, b, c, d, e, f, w]) => <path key={`${a}${b}${e}`} d={`M${a} ${b}Q${c} ${d} ${e} ${f}`} strokeWidth={w} />)}</g>
      <path d="M-14-10Q-30-80-4-142M6-160Q24-202 6-258M10-128Q58-152 104-204" fill="none" stroke={lit} strokeWidth="4" strokeLinecap="round" opacity="0.7" /><ellipse cx="-10" cy="-76" rx="6" ry="10" fill={lit} opacity="0.5" />
      <Blooms at={at} tones={tones} />
    </g>
  )
}
// Canh mai vat ngang goc tren cung
const Spray = ({ x, y, s = 1, flip, tones, bark = '#4a2f38' }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><g className="film-sway" style={{ transformOrigin: '0 0' }}><path d="M-10-6Q50 6 92 40T182 66M44 10Q70-18 108-20M96 44Q104 78 140 104" fill="none" stroke={bark} strokeWidth="9" strokeLinecap="round" /><Blooms tones={tones} at={[[24, 0, 15], [50, 14, 13], [70, -10, 14], [104, -20, 16], [84, 30, 15], [108, 52, 14], [122, 84, 13], [142, 104, 15], [140, 58, 15], [166, 66, 13], [186, 66, 15], [62, 34, 11], [96, 8, 11], [156, 44, 10]]} /></g></g>

/* ---------- Do cam tay ---------- */
const Pin = ({ x = 150, y = 330, r = -38, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle r="64" fill="url(#nm-pin)" className="film-glow" /><path d="M-6 3L-92 9M-6-3L-92-9" stroke="#b8862c" strokeWidth="6" strokeLinecap="round" /><path d="M-6 2L-90 8M-6-4L-90-10" stroke="#ffe08a" strokeWidth="2.4" strokeLinecap="round" /><Flower x={6} y={0} r={26} fill="#ff7d9c" /><Flower x={34} y={-18} r={14} fill="#ffd3de" /><Flower x={34} y={18} r={12} fill="#ffd3de" />
    <g transform={`rotate(${-r} 8 16)`} className="film-sway" style={{ transformOrigin: '8px 16px' }}><path d="M0 20v36M16 20v30" stroke={GOLD} strokeWidth="2.4" /><g fill="#fff6e6" stroke={GOLD}><circle cy="38" r="4.5" /><circle cx="16" cy="34" r="4" /></g><circle cy="60" r="6" fill="#46c39a" /><circle cx="16" cy="54" r="5" fill="#46c39a" /></g></g>
)
const Lute = () => (
  <g transform="translate(6 -12) rotate(27 150 400)">
    <path d="M141 214h18v106h-18Z" fill="#6b3a24" /><path d="M140 220q-22-20 2-44 22-8 26 10-14-4-16 6 12 12 6 28Z" fill="#4a2418" /><path d="M150 176q14-2 16 8" stroke={GOLD} strokeWidth="4" fill="none" /><g stroke="#fff3cf" strokeWidth="5" strokeLinecap="round">{[232, 248, 264, 280, 296].map((y) => <path key={y} d={`M130 ${y}h9M161 ${y}h9`} />)}</g>
    <path d="M150 306c-22 6-58 60-58 108 0 36 26 54 58 54s58-18 58-54c0-48-36-102-58-108Z" fill="#e0a25a" stroke="#7a4326" strokeWidth="6" /><path d="M150 318c-16 8-44 54-44 96 0 26 18 40 44 40Z" fill="#f4c684" opacity="0.6" />{[334, 350, 366].map((y) => <path key={y} d={`M136 ${y}h28`} stroke="#7a4326" strokeWidth="3" />)}<path d="M122 434h56" stroke="#5a2f22" strokeWidth="9" strokeLinecap="round" /><Flower x={124} y={404} r={10} fill="#e2415c" /><Flower x={176} y={404} r={10} fill="#e2415c" />
    <g className="film-shimmer" stroke="#fffbe6" strokeWidth="1.7">{[143, 148, 153, 158].map((x) => <path key={x} d={`M${x} 218V434`} />)}</g>
  </g>
)

/* ---------- Toc, mu ---------- */
const manBack = (c) => <path d="M94 172c-10-70 14-98 56-98s66 28 56 98l-10 22h-92Z" fill={c} />
const Side = ({ c }) => <path d="M93 154c-4-44 16-68 57-68s61 24 57 68c-5-20-11-30-19-38h-76c-8 8-14 18-19 38Z" fill={c} />
const Part = ({ c }) => <path d="M92 164C80 98 106 64 150 64s70 34 58 100C202 130 186 106 150 90 114 106 98 130 92 164Z" fill={c} />
const longBack = (c) => <path d="M150 62c-56 0-72 44-68 98 2 60-8 110-2 150h140c6-40-4-90-2-150 4-54-12-98-68-98Z" fill={c} />
const napeBack = (c) => <path d="M150 66c-52 0-68 42-64 96l12 56h104l12-56c4-54-12-96-64-96Z" fill={c} />
const Topknot = ({ c, band, ties }) => <><Side c={c} /><circle cx="150" cy="54" r="22" fill={c} /><path d="M128 74q22-12 44 0l-4-18h-36Z" fill={band} /><path d="M112 58h78" stroke={ties} strokeWidth="5" strokeLinecap="round" /><path d="M136 46q12-10 24-4" stroke="#6a5a78" strokeWidth="3.4" fill="none" strokeLinecap="round" /></>
// Mu phuc dau; wing: canh mu thang, khong thi hai dai ru
const Futou = ({ c, wing, trim, gem = '#46c39a' }) => <><Side c={c} />{wing ? <path d="M96 100Q36 76 4 98q30 24 92 14ZM204 100q60-24 92-2-30 24-92 14Z" fill="#2b2135" stroke={trim} strokeWidth="3" /> : <g className="film-sway" style={{ transformOrigin: '150px 100px' }}><path d="M92 108q-28 20-22 66M208 108q28 20 22 66" stroke="#2b2135" strokeWidth="12" fill="none" strokeLinecap="round" /></g>}<path d="M88 114Q82 66 112 62q2-38 38-38t38 38q30 4 24 52-62-24-124 0Z" fill="#1a1424" /><path d="M112 64q38-14 76 0" stroke="#4a3d5a" strokeWidth="4" fill="none" /><path d="M122 40q12-10 30-8" stroke="#55476a" strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M88 114q62-26 124 0v-13q-62-25-124 0Z" fill={trim} /><circle cx="150" cy="86" r="8" fill={gem} stroke={GOLD} strokeWidth="3" /></>
const Beard = ({ c, long }) => <><path d="M116 195q18-14 34-3 16-11 34 3-18 8-34 0-16 8-34 0Z" fill={c} /><path d={long ? 'M122 212q28 18 56 0 14 56-28 104-42-48-28-104Z' : 'M128 212q22 14 44 0 6 30-22 54-28-24-22-54Z'} fill={c} /><path d={long ? 'M140 228q0 40 8 70M160 228q0 40-8 70' : 'M144 226q0 16 5 28M156 226q0 16-5 28'} stroke="#000" opacity="0.14" strokeWidth="3" fill="none" /></>
const Lines = () => <g fill="none" stroke="#b98464" strokeWidth="2.4" strokeLinecap="round" opacity="0.75"><path d="M130 117q20-6 40 0M104 167l-7-4M104 173h-8M196 167l7-4M196 173h8" /></g>
const Drops = ({ x, y, c = '#ff7d9c' }) => <g className="film-sway" style={{ transformOrigin: `${x}px ${y}px` }}><path d={`M${x} ${y}v44M${x + 9} ${y}v34`} stroke={GOLD} strokeWidth="2.2" /><g fill="#fff6e6"><circle cx={x} cy={y + 18} r="4" /><circle cx={x + 9} cy={y + 16} r="3.4" /></g><circle cx={x} cy={y + 46} r="5" fill={c} /><circle cx={x + 9} cy={y + 36} r="4.4" fill={c} /></g>
// Hoa dien son giua tran
const Mark = () => <path d={petal5([150, 114, 9])} fill="#e2314d" />

// wear: tron (ao co tron), vay (vay thut nguc)
const WHO = {
  'nm-ngoc': {
    man: true, wear: 'tron', coat: ['#dff3e6', '#7dbb9f'], trim: '#3f8a72', belt: '#3f6a5e', back: manBack, Hold: () => <Pin x={176} y={322} s={0.9} />,
    front: (c) => <><Topknot c={c} band="#3f8a72" ties="#e8fff2" /><g className="film-sway" style={{ transformOrigin: '176px 66px' }}><path d="M172 66q34 6 42 54M172 70q22 16 22 62" stroke="#7fd0ae" strokeWidth="7" fill="none" strokeLinecap="round" /></g></>,
    extra: () => <g opacity="0.9"><path d="M196 520q-10-60 18-104M206 470q-16-10-26-6" stroke="#3f8a72" strokeWidth="4" fill="none" strokeLinecap="round" /><path d={[[214, 418, 9], [202, 452, 8], [180, 464, 8], [200, 490, 9]].map(petal5).join('')} fill="#ff8fb0" /></g>
  },
  'nm-trang': {
    man: true, wear: 'tron', coat: ['#f2513f', '#a3182c'], trim: '#ffd268', belt: '#2b2135', medal: '#ffd268', back: manBack,
    front: (c) => <><Futou c={c} wing trim={GOLD} gem="#ff6b8a" /><Flower x={108} y={62} r={15} fill="#ffd84a" /><Flower x={192} y={62} r={15} fill="#ffd84a" /></>,
    extra: () => <g><path d="M84 292Q150 350 216 420" stroke="#ffcf5a" strokeWidth="17" fill="none" /><path d="M84 292Q150 350 216 420" stroke="#ff8a5a" strokeWidth="9" fill="none" /><Flower x={150} y={348} r={28} fill="#ff6b8a" /><Flower x={150} y={348} r={15} fill="#ffd3de" /></g>
  },
  'nm-cha': {
    man: true, wear: 'tron', coat: ['#4f86c4', '#23457e'], trim: '#d6e8ff', belt: '#16294e', medal: '#a8cdf5', brow: '#2a2430', skin: ['#f8dcc0', '#dba985'], back: manBack,
    over: () => <Beard c="#2a2230" long />, front: (c) => <Futou c={c} trim="#d6e8ff" gem="#7fd0f0" />
  },
  'nm-chen': {
    man: true, wear: 'tron', coat: ['#c9a06a', '#7f5a34'], trim: '#fff0cf', belt: '#4f3522', brow: '#a9adb6', eye: '#4a3a2c', hair: '#aeb3bd', skin: ['#fbdcc2', '#deab86'], blush: '#ff9a7a', back: manBack,
    over: () => <><Lines /><Beard c="#dfe3ea" /></>,
    // Khan vuong mem cua an si
    front: (c) => <><Side c={c} /><path d="M92 108q-2-52 30-62l28-10 28 10q32 10 30 62-58-24-116 0Z" fill="#6b4630" /><path d="M122 46l28 48 28-48" fill="none" stroke="#9a6d4a" strokeWidth="4" strokeLinejoin="round" /><path d="M92 108q58-24 116 0v-13q-58-24-116 0Z" fill="#fff0cf" /></>
  },
  'nm-lu': {
    man: true, wear: 'tron', coat: ['#8a4fc0', '#472069'], trim: '#ffcf4a', belt: '#1d1028', medal: '#ffcf4a', big: 1.12, skin: ['#f8e6bc', '#dcb47a'], brow: INK, eye: '#5a3a12', blush: '#e08a4a', back: manBack,
    over: () => <><path d="M104 122l32 14M196 122l-32 14" stroke={INK} strokeWidth="7" strokeLinecap="round" /><path d="M148 193q-22-10-34 12-4 14-14 18M152 193q22-10 34 12 4 14 14 18" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" /><path d="M142 218q8 5 16 0l-8 40Z" fill={INK} /><circle cx="186" cy="198" r="4" fill="#5a3322" /></>,
    front: (c) => <><Side c={c} /><path d="M96 104Q88 40 118 22l32-10 32 10q30 18 22 82-54-24-108 0Z" fill="#241436" /><path d="M118 22v70M150 12v78M182 22v70" stroke={GOLD} strokeWidth="4" /><path d="M92 112q58-26 116 0v-17q-58-25-116 0Z" fill={GOLD} /><path d="M66 50h168" stroke="#c98d2a" strokeWidth="6" strokeLinecap="round" /><circle cx="150" cy="92" r="10" fill="#e2314d" stroke="#fff0b8" strokeWidth="3" /></>
  },
  'nm-xi': {
    man: true, wear: 'tron', coat: ['#f7a04a', '#c2622a'], trim: '#fff0cf', belt: '#7a3a1e', small: 0.8, blush: '#ff6f5e', back: manBack,
    // Hai bui toc tre con
    front: (c) => <>{[96, 204].map((x) => <g key={x}><circle cx={x} cy="66" r="25" fill={c} /><path d={`M${x - 18} 88q18 10 36 0`} stroke="#e2314d" strokeWidth="8" fill="none" strokeLinecap="round" /><path d={`M${x} 92l-8 22M${x} 92l9 20`} stroke="#e2314d" strokeWidth="5" strokeLinecap="round" /></g>)}<path d="M92 150c-6-50 18-72 58-72s64 22 58 72c-8-16-14-24-22-30-10 8-20 8-28 0-10 10-22 8-30 0-14 6-28 14-36 30Z" fill={c} /></>,
    over: () => <g fill="#c98a5a"><circle cx="110" cy="172" r="2" /><circle cx="118" cy="176" r="2" /><circle cx="190" cy="172" r="2" /><circle cx="182" cy="176" r="2" /></g>
  },
  'nm-sheng': {
    man: true, wear: 'tron', coat: ['#6fc3ea', '#2a78b0'], trim: '#ffe27a', belt: '#8a4a1e', skin: ['#ffe2c6', '#eeb48c'], blush: '#ff8a6a', eye: '#4a2f1a', back: (c) => <>{manBack(c)}<path className="film-sway" style={{ transformOrigin: '190px 90px' }} d="M176 60q60 6 56 96-6 34 10 54-40-10-38-64-2-50-28-60Z" fill={c} /></>,
    // Toc duoi ngua buoc khan vang
    front: (c) => <><path d="M126 66q0-34 34-32 34 4 26 36Z" fill={c} /><path d="M92 156c-8-54 18-78 58-78s66 24 58 78c-6-18-14-28-22-34l-14-14-10 14-18-18-14 20-14-12c-12 10-18 22-24 44Z" fill={c} /><path d="M90 112q60-30 120 0v-12q-60-30-120 0Z" fill="#ffcf4a" /><path d="M128 66q28-10 56 2" stroke="#ffcf4a" strokeWidth="9" fill="none" strokeLinecap="round" /></>
  },
  'nm-yuan': {
    wear: 'vay', coat: ['#fff3f6', '#f3b9cc'], skirt: ['#ff93b2', '#cf4f7f'], trim: '#e2597f', shawl: '#bfe8d8', mark: true, back: longBack, Hold: () => <Pin />,
    // Bui toc doi cai hoa mai
    front: (c) => <><path d="M112 74q-34-6-30-40 12-26 40-10 20-22 56-6 28-14 40 14 2 34-30 42Z" fill={c} /><path d="M96 34q12-10 24 0M180 26q16-8 26 6" stroke="#6a4a66" strokeWidth="4" fill="none" strokeLinecap="round" /><Part c={c} /><path d="M108 82q42-24 84 0" stroke={GOLD} strokeWidth="5" fill="none" strokeLinecap="round" /><Flower x={150} y={58} r={17} fill="#ff6b8a" /><Flower x={122} y={66} r={11} fill="#ffe3ea" /><Flower x={178} y={66} r={11} fill="#ffe3ea" /><Drops x={92} y={92} /><Drops x={200} y={92} /></>
  },
  'nm-yuan-do': {
    wear: 'vay', coat: ['#fff3f6', '#f3c9cc'], skirt: ['#ffd9b0', '#d98a5a'], trim: '#e2314d', mark: true, cloak: ['#ee3b45', '#8f1430'], Hold: () => <Pin />,
    back: (c) => <><path d="M150 20c-78 0-104 60-96 140 4 50-6 90-16 130h224c-10-40-20-80-16-130 8-80-18-140-96-140Z" fill="url(#nm-yuan-do-c)" /><path d="M66 250C56 200 40 40 150 34s94 166 84 216" fill="none" stroke="#fffaf2" strokeWidth="24" strokeLinecap="round" strokeDasharray="2 17" /><path d="M66 250C56 200 40 40 150 34s94 166 84 216" fill="none" stroke="#fff" strokeWidth="17" />{napeBack(c)}</>,
    front: (c) => <><Part c={c} /><path d="M116 70q34-20 68 0" stroke="#6a4a66" strokeWidth="3" fill="none" opacity="0.7" /><Flower x={176} y={80} r={14} fill="#ff6b8a" /><Flower x={196} y={98} r={9} fill="#ffe3ea" /></>
  },
  'nm-dau': {
    wear: 'vay', coat: ['#ffd982', '#e0952e'], skirt: ['#f2403c', '#a3122c'], trim: '#b3122e', shawl: '#5fc9a0', mark: true, lip: '#d3143c', back: longBack,
    // Mu phuong ngay cuoi
    front: (c) => <><Part c={c} /><path d="M92 92Q84 34 118 46q6-34 32-40 26 6 32 40 34-12 26 46-58-30-116 0Z" fill={GOLD} stroke="#c98d2a" strokeWidth="3" /><path d="M150 6q-14 18 0 40 14-22 0-40ZM118 48q-8 16 4 30 8-16-4-30ZM182 48q8 16-4 30-8-16 4-30Z" fill="#e2314d" />{[104, 127, 150, 173, 196].map((x) => <g key={x}><circle cx={x} cy={84 - (46 - Math.abs(x - 150)) * 0.18} r="5" fill="#fff6e6" /></g>)}<Flower x={150} y={62} r={14} fill="#ff6b8a" /><Drops x={86} y={92} c="#e2314d" /><Drops x={206} y={92} c="#e2314d" /></>
  },
  'nm-zhao': {
    wear: 'vay', coat: ['#ffffff', '#c3d8fa'], skirt: ['#8fa8f0', '#4a56b0'], trim: '#f0c25c', shawl: '#fff3c0', glow: '#fff0b0', mark: true, always: true, lip: '#d03a5c',
    back: (c) => <><circle cx="150" cy="150" r="116" fill="none" stroke="#ffe79a" strokeWidth="6" /><circle cx="150" cy="150" r="130" fill="none" stroke="#fff8d6" strokeWidth="3" strokeDasharray="4 14" strokeLinecap="round" />{longBack(c)}</>,
    front: (c) => <><path d="M118 74q-24-44 32-60 56 16 32 60Z" fill={c} /><path d="M132 34q18-12 36 0" stroke="#6a5a88" strokeWidth="4" fill="none" strokeLinecap="round" /><Part c={c} /><path d="M100 84q50-32 100 0l-6 10q-44-24-88 0Z" fill={GOLD} /><path d="M150 40q-10 14-4 32h8q6-18-4-32ZM126 50q-6 12 4 26l8-4q0-14-12-22ZM174 50q6 12-4 26l-8-4q0-14 12-22Z" fill="#ffe08a" stroke="#c98d2a" strokeWidth="2" /><circle cx="150" cy="78" r="7" fill="#7fb0ff" stroke="#fff" strokeWidth="2" /><Drops x={92} y={96} c="#8fa8f0" /><Drops x={200} y={96} c="#8fa8f0" /></>,
    // Long cao trang quanh co
    extra: () => <Fur />
  },
  'nm-zou': {
    wear: 'vay', coat: ['#7fc4b8', '#2f7f80'], skirt: ['#a86cb8', '#5f3478'], trim: '#ffdf8a', shawl: '#ffe0b8', big: 1.06, lip: '#c8283e', blush: '#ff7a6a', eye: '#4a3020', brow: '#4a3a40', back: napeBack, Hold: () => <Pin x={156} y={326} />,
    front: (c) => <><path d="M104 78q-22-54 40-64 66-2 54 58Z" fill={c} /><path d="M122 44q22-20 52-6" stroke="#6a4a66" strokeWidth="4" fill="none" strokeLinecap="round" /><Part c={c} /><Flower x={112} y={56} r={25} fill="#e2415c" /><Flower x={112} y={56} r={13} fill="#ffb0c0" /><path d="M172 46l44-16M174 58l46-4" stroke={GOLD} strokeWidth="5" strokeLinecap="round" /><circle cx="220" cy="28" r="7" fill="#46c39a" /><circle cx="224" cy="54" r="6" fill="#46c39a" /></>,
    over: () => <path d="M118 212q-8-2-10-8M182 212q8-2 10-8" stroke="#d9976f" strokeWidth="2.6" fill="none" strokeLinecap="round" />
  }
}
// Lu Ky sau khi gap dam hoc tro: mu lech, bang dan cheo, ao rach
WHO['nm-lu2'] = {
  ...WHO['nm-lu'], torn: true,
  front: (c) => <><Side c={c} /><g transform="rotate(-17 150 100) translate(-8 -6)"><path d="M96 104Q88 40 118 22l32-10 32 10q30 18 22 82-54-24-108 0Z" fill="#241436" /><path d="M118 22v70M150 12v78M182 22v70" stroke={GOLD} strokeWidth="4" /><path d="M92 112q58-26 116 0v-17q-58-25-116 0Z" fill={GOLD} /><path d="M66 50h84l18 16" stroke="#c98d2a" strokeWidth="6" strokeLinecap="round" fill="none" /></g><path d="M196 96q16-22 24 0 2 14-12 20Z" fill="#f6c39a" /><path d="M204 84l14 26M218 86l-16 22" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></>,
  over: () => <>{WHO['nm-lu'].over()}<ellipse cx="124" cy="158" rx="25" ry="23" fill="none" stroke="#8a6ab0" strokeWidth="9" opacity="0.5" /><g transform="rotate(-30 190 182)"><path d="M170 175h40v14h-40Z" fill="#fff3dc" stroke="#d9b98a" strokeWidth="2" /><path d="M183 162h14v40h-14Z" fill="#fff3dc" stroke="#d9b98a" strokeWidth="2" /></g><g className="film-twinkle" fill="#ffe27a">{[[70, 60], [232, 130], [54, 130]].map(([x, y]) => <path key={x} d={`M${x} ${y - 13}l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1Z`} />)}</g></>
}
function Fur({ o = '#fff' }) {
  return <g><path d="M92 262q58 62 116 0" fill="none" stroke="#e3e6f2" strokeWidth="42" strokeLinecap="round" /><path d="M92 260q58 60 116 0" fill="none" stroke={o} strokeWidth="34" strokeLinecap="round" /><path d="M84 272q8 8 4 16M112 296q8 4 4 14M150 304q4 8-2 14M188 296q-2 8 4 12M214 272q-6 8 0 14" stroke="#cdd3e6" strokeWidth="3" fill="none" strokeLinecap="round" /></g>
}

const Medal = ({ x, y, r, c }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="none" stroke={c} strokeWidth="3" /><path d={petal5([0, 0, r * 0.62])} fill={c} opacity="0.85" />{range(8).map((i) => <circle key={i} cx={Math.cos(i * 0.785) * r * 0.8} cy={Math.sin(i * 0.785) * r * 0.8} r="2" fill={c} />)}</g>
function Coat({ id, p, light }) {
  if (p.wear === 'tron') return (
    <>
      <path d="M62 520q2-150 14-210 26-28 74-38 48 10 74 38 12 60 14 210Z" fill={`url(#${id}-r)`} />
      <path d="M124 252q26 22 52 0l12 22q-38 42-76 0Z" fill="#fff" /><path d="M116 266q34 40 68 0" fill="none" stroke={p.trim} strokeWidth="11" strokeLinecap="round" /><path d="M184 270q22 10 26 34M150 296q-6 60 0 104" fill="none" stroke={p.coat[1]} strokeWidth="4" strokeLinecap="round" opacity="0.7" /><circle cx="186" cy="270" r="6" fill={GOLD} />
      {p.medal && <><Medal x={150} y={350} r={31} c={p.medal} /><Medal x={106} y={486} r={22} c={p.medal} /><Medal x={196} y={486} r={22} c={p.medal} /></>}
      <path d="M70 406q80 20 160 0v24q-80 20-160 0Z" fill={p.belt} />{[90, 120, 180, 210].map((x) => <rect key={x} x={x - 8} y={413 + (1 - Math.abs(x - 150) / 80) * 5} width="16" height="13" rx="3" fill={GOLD} />)}<path d="M150 424q-18 40-12 96h28q-14-56-2-96Z" fill={p.belt} opacity="0.75" />
      {p.torn && <g><path d="M96 330l20 26-26-4ZM188 366l24-10-8 26ZM96 456l26 14-24 8Z" fill="#f7ecd6" /><path d="M66 520l14-26 14 24 16-28 12 30ZM182 520l14-28 14 26 14-22 10 24Z" fill="#33164e" /></g>}
    </>
  )
  return (
    <>
      <path d="M84 318q24-34 66-46 42 12 66 46l6 60H78Z" fill={`url(#${id}-r)`} />
      <path d="M126 254q24 20 48 0l16 20q-14 46-40 70-26-24-40-70Z" fill={light} /><path d="M112 300q38 18 76 0l-4 34q-14 12-34 14-20-2-34-14Z" fill="#fff" /><path d="M112 300q38 18 76 0" fill="none" stroke={p.trim} strokeWidth="4" /><path d="M108 272Q116 322 150 348q34-26 42-76" fill="none" stroke={p.trim} strokeWidth="11" />
      <path d="M92 338q58 18 116 0 30 90 42 182H50Q62 428 92 338Z" fill={`url(#${id}-k)`} /><g fill="none" stroke={p.skirt[1]} strokeWidth="3.4" opacity="0.55"><path d="M112 350q-16 80-28 170M134 354q-6 80-14 166M166 354q6 80 14 166M188 350q16 80 28 170" /></g>
      <path d="M90 332q60 18 120 0v21q-60 18-120 0Z" fill={p.trim} /><path d="M92 340q58 16 116 0" stroke="#fff" strokeWidth="2.4" opacity="0.6" fill="none" /><g className="film-sway" style={{ transformOrigin: '150px 352px' }}><path d="M147 352q-16 70-10 150M154 352q18 70 10 156" stroke={p.trim} strokeWidth="9" fill="none" strokeLinecap="round" /></g><path d="M150 352q-32-20-36 0 8 18 36 0ZM150 352q32-20 36 0-8 18-36 0Z" fill={p.trim} /><circle cx="150" cy="352" r="7" fill={GOLD} />
      <Blooms at={[[92, 470, 11], [120, 494, 10], [206, 474, 11], [184, 498, 10], [100, 420, 8], [200, 424, 8]]} tones={['#fff', '#ffe9b8', '#ffd3de']} />
    </>
  )
}
function Tang({ name, mood, talking, play }) {
  const p = WHO[name]
  const id = name
  const [light, dark] = p.skin ?? ['#ffeadc', '#f8cbb4']
  const hair = p.hair ?? INK
  const hold = play && p.Hold
  const s = p.small ?? p.big ?? 1
  const wide = p.man ? 60 : 56
  const arm = hold ? 'M90 314Q44 350 62 380 86 396 118 356' : 'M90 314Q48 374 62 420 82 450 130 438'
  const hands = hold ? [[110, 346], [190, 346]] : p.always ? [[128, 400], [178, 330]] : [[141, 440], [160, 442]]
  return (
    <g transform={`translate(${150 - 150 * s} ${520 - 520 * s}) scale(${s})`}>
      <defs>
        {/* Toa do tuyet doi de than ao va tay ao lien mau, khong lo vet noi vai */}<linearGradient id={`${id}-r`} gradientUnits="userSpaceOnUse" x1="0" y1="270" x2="0" y2="510"><stop offset="0" stopColor={p.coat[0]} /><stop offset="1" stopColor={p.coat[1]} /></linearGradient>
        {p.skirt && <linearGradient id={`${id}-k`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.skirt[0]} /><stop offset="1" stopColor={p.skirt[1]} /></linearGradient>}
        {p.cloak && <linearGradient id={`${id}-c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.cloak[0]} /><stop offset="1" stopColor={p.cloak[1]} /></linearGradient>}
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={light} /><stop offset="1" stopColor={dark} /></linearGradient>
        {p.glow && <Glow id={`${id}-g`} color={p.glow} />}<Glow id="nm-pin" color="#ffe9a0" />
      </defs>
      {p.glow && <circle cx="150" cy="220" r="250" fill={`url(#${id}-g)`} className="film-glow" />}
      {p.back(hair)}
      <path d="M130 222h40v52q-20 20-40 0Z" fill={dark} />
      <Coat id={id} p={p} light={light} />
      {p.extra?.()}
      {p.always && <Lute />}
      {[1, -1].map((k) => (
        <g key={k} transform={k < 0 ? 'matrix(-1 0 0 1 300 0)' : undefined} fill="none" strokeLinejoin="round">
          <path d={arm} stroke={p.coat[1]} strokeWidth={wide + 6} /><path d={arm} stroke={`url(#${id}-r)`} strokeWidth={wide - 1} /><circle cx="94" cy="312" r={wide / 2 - 1} fill={`url(#${id}-r)`} />
          <path d={hold ? 'M100 332l30 32' : 'M127 408l6 58'} stroke={p.trim} strokeWidth="8" strokeLinecap="round" />
          {p.shawl && <><path d={hold ? 'M84 300Q30 330 34 400T24 520' : 'M84 300Q34 350 40 430T26 520'} stroke={p.shawl} strokeWidth="17" opacity="0.85" strokeLinecap="round" /><path d={hold ? 'M80 300Q28 332 30 400T20 520' : 'M80 300Q30 350 36 430T22 520'} stroke="#fff" strokeWidth="3" opacity="0.6" /></>}
        </g>
      ))}
      {p.cloak && <>{[1, -1].map((k) => <path key={k} transform={k < 0 ? 'matrix(-1 0 0 1 300 0)' : undefined} d="M106 272Q50 292 36 380 24 450 20 520H92Q88 470 78 420 76 340 122 300Z" fill={`url(#${id}-c)`} />)}<path d="M78 420q10 50 14 100M222 420q-10 50-14 100" stroke="#fff" strokeWidth="13" fill="none" strokeLinecap="round" /><Fur /><path d="M150 318q-16-14-26 0 8 12 26 0 18 12 26 0-10-14-26 0ZM146 322l-8 46M155 322l9 44" stroke="#e2314d" strokeWidth="5" fill="#e2314d" strokeLinecap="round" /></>}
      {hold && <p.Hold />}
      <g fill={light} stroke={dark} strokeWidth="2">{hands.map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="14" ry="12" />)}</g>
      {p.man && <g fill={dark}><ellipse cx="95" cy="162" rx="9" ry="14" /><ellipse cx="205" cy="162" rx="9" ry="14" /></g>}
      <path d="M96 146c0-44 24-64 54-64s54 20 54 64c0 52-26 90-54 90s-54-38-54-90Z" fill={`url(#${id}-s)`} />
      <Face id={id} mood={mood} talking={talking} eye={p.eye ?? '#5b3524'} brow={p.brow ?? INK} lip={p.lip ?? (p.man ? '#b3594c' : '#dc3454')} blush={p.blush} />
      {p.over?.()}{p.front(hair)}{p.mark && <Mark />}
      {!p.man && <g fill={GOLD}><circle cx="96" cy="190" r="4.5" /><circle cx="204" cy="190" r="4.5" /></g>}
    </g>
  )
}
export const people = Object.fromEntries(Object.keys(WHO).map((k) => [k, { Art: (q) => <Tang name={k} {...q} /> }]))

/* ---------- Boi canh ---------- */
const Rock = ({ x, y, s = 1, c = '#8a8fa8', c2 = '#b9bed0' }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-44 30q-8-30 10-40 0-34 24-36 18 0 20 28 24 0 26 24 14 10 8 24Z" fill={c} /><path d="M-20-10q4-26 14-26M14 6q10-6 18 6M-30 14q8-10 16-8" stroke={c2} strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="2" cy="4" r="6" fill="#000" opacity="0.2" /></g>
const Pavilion = ({ x, y, s = 1, night }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-58 0h116v10H-58Z" fill="#cfc2b0" /><path d="M-40-70h80V0h-80Z" fill={night ? '#ffcf7a' : '#fff0cf'} opacity={night ? 0.7 : 0.5} />{[-46, -16, 16, 46].map((k) => <path key={k} d={`M${k}-74V0`} stroke="#a83a34" strokeWidth="7" />)}<path d="M-46-14h92M-46-28h92" stroke="#a83a34" strokeWidth="3.4" /><path d="M-78-66q34-8 48-46h60q14 38 48 46-16 12-28 2H-50q-12 10-28-2Z" fill={night ? '#26375e' : '#3f7a78'} /><path d="M-76-66q14 8 26 3H50q12 5 26-3" stroke={GOLD} strokeWidth="3.4" fill="none" /><path d="M-34-112q30-10 34-34 4 24 34 34Z" fill={night ? '#26375e' : '#3f7a78'} /><circle cy="-148" r="6" fill={GOLD} /></g>
// Vuon mai: nang som, dem trang, va sang ngay hoa no lai
function Garden({ night, again }) {
  const c = night ? { s: ['#0c1444', '#2f3a86', '#7a6ab8'], hill: '#3a4488', hill2: '#2b3a72', wall: '#b9b4dc', cap: '#2c3060', edge: '#7f86c8', g: '#26366a', path: '#7f86bc', bark: '#1d1830', lit: '#4a4478', tones: ['#c98fc8', '#e6bfe0', '#f3e6f8'], w: '#3f55a0' }
    : again ? { s: ['#ff9f8f', '#ffd0a8', '#fff3cf'], hill: '#f2b3a8', hill2: '#c9c088', wall: '#fff3e4', cap: '#7a4a5e', edge: '#e8a0a8', g: '#a8c878', path: '#ffe3c0', bark: '#5a3038', lit: '#a86a68', w: '#ffc9b8' }
      : { s: ['#8fd0e8', '#d9f0ea', '#fff0e4'], hill: '#a9cfd0', hill2: '#8fc0a0', wall: '#fbf6ec', cap: '#4a5a70', edge: '#9ab0c4', g: '#8cc084', path: '#efe0c4', bark: '#4a2f38', lit: '#7a5560', w: '#9ad8e4' }
  const id = again ? 'nm-ga' : 'nm-g'
  return (
    <>
      <defs><Grad id={id} stops={[[0, c.s[0]], [0.4, c.s[1]], [0.68, c.s[2]]]} /><Glow id={`${id}s`} color={night ? '#e6e9ff' : '#fff6c0'} /></defs>
      <rect width="400" height="720" fill={`url(#${id})`} />
      {night ? <><Stars n={44} h={280} /><Moon x={206} y={150} r={42} id={`${id}s`} /></> : again
        ? <><g className="film-glow" fill="#fff6cf" opacity="0.5">{range(9).map((i) => <path key={i} d="M200 210L170-120h60Z" transform={`rotate(${-80 + i * 20} 200 210)`} />)}</g><circle cx="200" cy="210" r="190" fill={`url(#${id}s)`} className="film-glow" /><circle cx="200" cy="210" r="42" fill="#fffbe6" /><Birds stroke="#a5605c" /></>
        : <><circle cx="250" cy="130" r="120" fill={`url(#${id}s)`} className="film-glow" /><circle cx="250" cy="130" r="24" fill="#fffbe0" /><Birds /></>}
      <g className="film-drift"><Cloud x={40} y={190} o={night ? 0.16 : 0.7} s={0.9} /><Cloud x={250} y={236} s={0.8} o={night ? 0.14 : 0.6} /></g>
      <path d="M0 350q40-70 90-40 40-70 96-14 50-60 104-6 50-40 110 10v120H0Z" fill={c.hill} /><Mist y={356} o={night ? 0.15 : 0.5} /><path d="M0 390q100-46 200-14t200-12v90H0Z" fill={c.hill2} />
      <Pavilion x={280} y={424} s={0.86} night={night} />
      {/* Tuong hoa vien, cua trang */}
      <path fillRule="evenodd" d="M0 402h230v96H0ZM150 416a40 40 0 1 0 .1 0Z" fill={c.wall} /><circle cx="150" cy="456" r="40" fill="none" stroke={c.edge} strokeWidth="6" /><Roof x={-30} y={404} w={254} h={20} fill={c.cap} edge={c.edge} />
      <path d="M200 470q100-26 200-6v60H190Z" fill={c.w} /><g className="film-shimmer" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.7"><path d="M250 486h40M320 480h46M270 504h60" /></g>
      <path d="M0 492q120-12 210 0 100 14 190 0v228H0Z" fill={c.g} /><path d="M130 490h50q60 90 140 230H60Q100 580 130 490Z" fill={c.path} opacity="0.8" />
      <Rock x={352} y={510} s={0.8} c={night ? '#4a5088' : '#8a8fa8'} c2={night ? '#7a80b8' : '#b9bed0'} />
      <Plum x={44} y={560} s={1.12} bloom={again ? 2 : 1} bark={c.bark} lit={c.lit} tones={c.tones} /><Plum x={392} y={566} s={1.02} flip bloom={again ? 2 : 1} bark={c.bark} lit={c.lit} tones={c.tones} />
      {again && <><Spray x={92} y={74} s={0.8} /><Spray x={330} y={96} s={0.7} flip /></>}
      <g fill={(c.tones ?? PINK)[1]} opacity="0.85">{range(26).map((i) => <ellipse key={i} cx={(i * 67) % 400} cy={510 + ((i * 41) % 90)} rx="5" ry="2.6" />)}</g>
      {night ? <g fill="#fff6b0">{range(10).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={40 + ((i * 83) % 330)} cy={400 + ((i * 41) % 120)} r="2.6" />)}</g> : <Petals fill={again ? '#ff9fbb' : '#ffc2d4'} n={again ? 18 : 10} />}
      {again && <g>{[[136, 300, '#ffd23c'], [264, 330, '#7fc8ff']].map(([x, y, f], i) => <g key={x} className="film-mote" style={{ animationDelay: `${-i * 3}s` }}><path d={`M${x} ${y}q-18-20-20 0 4 16 20 4 16 12 20-4-2-20-20 0Z`} fill={f} /><path d={`M${x} ${y - 4}v12`} stroke={INK} strokeWidth="3" strokeLinecap="round" /></g>)}</g>}
    </>
  )
}
const Again = () => <Garden again />
// Dem mua gio, hoa rung het
function Storm() {
  return (
    <>
      <defs><Grad id="nm-st" stops={[[0, '#0b1626'], [0.4, '#1f3a52'], [0.7, '#4a6a7c']]} /></defs>
      <rect width="400" height="720" fill="url(#nm-st)" /><g className="film-flash"><rect width="400" height="720" fill="#cfe6ff" opacity="0.5" /><path d="M250 60l-34 90 30-6-40 104 74-124-30 6 26-70Z" fill="#fffbe0" /></g>
      <g className="film-drift"><Cloud x={-20} y={150} s={2} fill="#16283c" o={0.95} /><Cloud x={170} y={120} s={2.2} fill="#1c3048" o={0.95} /><Cloud x={70} y={210} s={1.6} fill="#2a4258" o={0.8} /></g>
      <path d="M0 372q90-60 180-20t220-20v110H0Z" fill="#1f3a4c" /><Pavilion x={286} y={430} s={0.86} night />
      <path d="M0 404h220v92H0Z" fill="#6f7f92" /><Roof x={-30} y={406} w={244} h={20} fill="#1c2438" edge="#4a5a78" /><path d="M0 488q200-20 400 0v232H0Z" fill="#1d3340" /><path d="M150 500q90-14 160 6-60 26-160-6Z" fill="#5f8298" opacity="0.7" />
      <Plum x={48} y={566} s={1.12} bloom={0} bark="#17131f" lit="#3f4a60" tones={['#c98fa8', '#e0b8c8', '#f0dde6']} /><Plum x={394} y={568} s={1.02} flip bloom={0} bark="#17131f" lit="#3f4a60" tones={['#c98fa8', '#e0b8c8', '#f0dde6']} />
      <g fill="#ffb9cd">{range(60).map((i) => <ellipse key={i} cx={(i * 67) % 400} cy={494 + ((i * 37) % 90)} rx="6" ry="3" opacity={0.6 + (i % 3) * 0.2} transform={`rotate(${(i * 31) % 40 - 20} ${(i * 67) % 400} ${494 + ((i * 37) % 90)})`} />)}</g>
      <g transform="translate(400 0) scale(-1 1)"><Petals fill="#ffb9cd" n={16} /></g><Petals fill="#ffd9e4" n={12} /><Rain x={0} y={90} w={400} h={480} n={54} />
    </>
  )
}

const Column = ({ x, dragon }) => <g><rect x={x - 19} y="60" width="38" height="460" fill="url(#nm-col)" />{dragon && <path d={`M${x + 12} 120q-34 24-20 60t0 70 8 70-16 80`} fill="none" stroke="#ffd268" strokeWidth="8" strokeLinecap="round" />}<path d={`M${x - 25} 506h50v20h-50Z`} fill="#d9c9ae" /><path d={`M${x - 25} 86h50`} stroke={GOLD} strokeWidth="9" /></g>
function Hall({ feast }) {
  const w = feast ? ['#3a1030', '#8a2440', '#c2503f'] : ['#2a0f1c', '#7a1f2c', '#b8443a']
  return (
    <>
      <defs><Grad id={feast ? 'nm-hf' : 'nm-hc'} stops={[[0, w[0]], [0.5, w[1]], [1, w[2]]]} /><Grad id="nm-col" h stops={[[0, '#8f1a26'], [0.4, '#e2463c'], [1, '#7a1420']]} /><Glow id="nm-hl" color="#ffd27a" /><Glow id="s-lamp" color="#ffb25a" a={0.75} /></defs>
      <rect width="400" height="720" fill={`url(#${feast ? 'nm-hf' : 'nm-hc'})`} /><circle cx="200" cy="270" r="230" fill="url(#nm-hl)" className="film-glow" opacity="0.8" />
      {feast ? (
        <>
          <rect x="106" y="120" width="188" height="250" rx="6" fill="#c2222f" stroke={GOLD} strokeWidth="8" /><circle cx="200" cy="216" r="70" fill="#ffd982" stroke="#fff0c0" strokeWidth="4" /><text x="200" y="250" textAnchor="middle" fontSize="96" fill="#a3122c" lang="zh-CN">寿</text>{[[124, 138], [276, 138], [124, 352], [276, 352]].map(([x, y]) => <Flower key={`${x}${y}`} x={x} y={y} r={11} fill="#ffd982" />)}
          <path d="M76 416h248v18H76Z" fill="#5a2418" /><path d="M86 434h228l8 90H78Z" fill="#a3182c" /><path d="M78 470q122 30 244 0" stroke={GOLD} strokeWidth="5" fill="none" />
          {/* Dao tien, qua mung */}
          <g><path d="M160 414h80l-12-12h-56Z" fill={GOLD} />{[[178, 392], [200, 394], [222, 392], [189, 372], [211, 372], [200, 354]].map(([x, y]) => <g key={`${x}${y}`}><path d={`M${x} ${y - 16}q20 8 12 22-12 10-24 0-8-14 12-22Z`} fill="#ff9fae" /><path d={`M${x} ${y - 14}q-4 10 0 20`} stroke="#e2597f" strokeWidth="2" fill="none" /></g>)}<path d="M176 402q-12-4-14 6M226 402q12-4 14 6" stroke="#5fae5a" strokeWidth="6" fill="none" strokeLinecap="round" /></g>
          {[[108, 384, '#3f8fc0'], [292, 384, '#46a37a']].map(([x, y, f]) => <g key={x}><rect x={x - 20} y={y} width="40" height="32" fill={f} /><path d={`M${x} ${y}v32M${x - 20} ${y + 15}h40`} stroke={GOLD} strokeWidth="5" /><path d={`M${x} ${y}q-20-18-18-2 6 8 18 2 12 6 18-2 2-16-18 2Z`} fill={GOLD} /></g>)}
          <Lantern x={74} y={170} r={18} /><Lantern x={326} y={170} r={18} wait={2} /><Lantern x={74} y={290} r={14} wait={1} /><Lantern x={326} y={290} r={14} wait={3} />
        </>
      ) : (
        <>
          <path d="M96 118h208v282H96Z" fill="#e0a93c" /><path d="M108 130h184v258H108Z" fill="#8a2a1e" /><path d="M126 200q30-60 74-20 44-40 74 20M130 250q34-40 70 0 36-40 70 0" fill="none" stroke="#ffd268" strokeWidth="6" strokeLinecap="round" /><circle cx="200" cy="164" r="17" fill="#ff7a4a" stroke="#ffe08a" strokeWidth="4" />
          {/* Vua ngoi sau rem ngoc */}
          <g><path d="M146 392v-96q0-26 22-30h64q22 4 22 30v96Z" fill="#f0c25c" /><path d="M156 392q-4-74 20-88h48q24 14 20 88Z" fill="#ffd84a" /><path d="M176 304q24 26 48 0l-6 88h-36Z" fill="#c2222f" /><circle cx="200" cy="284" r="21" fill="#ffe0c4" /><path d="M178 284q0-26 22-26t22 26q-22-14-44 0Z" fill={INK} /><path d="M164 256h72v8h-72Z" fill="#1a1424" /><path d="M186 256v-14h28v14Z" fill="#1a1424" /><g stroke="#fff3cf" strokeWidth="2" strokeDasharray="2 3">{[168, 176, 184, 216, 224, 232].map((x) => <path key={x} d={`M${x} 264v24`} />)}</g><path d="M188 286q5-4 10 0M204 286q5-4 10 0" stroke={INK} strokeWidth="2.4" fill="none" /><path d="M190 298q10 6 20 0l-10 20Z" fill={INK} /></g>
          <g className="film-shimmer" stroke="#ffe9a8" strokeWidth="3" strokeDasharray="4 7" strokeLinecap="round" opacity="0.75">{[112, 122, 132, 142, 258, 268, 278, 288].map((x) => <path key={x} d={`M${x} 130v250`} />)}</g>
          <path d="M80 396h240v24H80ZM56 420h288v26H56ZM30 446h340v30H30Z" fill="#c9a06a" /><path d="M80 398h240M56 422h288M30 448h340" stroke="#fff0c4" strokeWidth="4" /><path d="M150 396h100l30 80H120Z" fill="#d8303c" />
          {[92, 308].map((x) => <g key={x}><path d={`M${x - 14} 396v-30h28v30Z`} fill="#3f8a72" /><path d={`M${x - 18} 366h36`} stroke={GOLD} strokeWidth="6" strokeLinecap="round" /><g className="film-steam" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.7"><path d={`M${x} 356q-10-18 0-34t0-30`} /></g></g>)}
        </>
      )}
      <path d="M0 0h400v78H0Z" fill="#2a1026" /><path d="M0 80h400M0 66h400" stroke={GOLD} strokeWidth="4" />{range(10).map((i) => <path key={i} d={`M${i * 44 - 10} 78q22 34 44 0`} fill={i % 2 ? '#46a37a' : '#3f7fc0'} stroke={GOLD} strokeWidth="3" />)}
      <Column x={28} dragon={!feast} /><Column x={372} dragon={!feast} /><path d="M0 522h400v198H0Z" fill="#4a1828" /><path d="M130 522h140l60 198H70Z" fill="#c22a38" /><path d="M136 522L80 720M264 522l56 198" stroke={GOLD} strokeWidth="4" />
    </>
  )
}
const Court = () => <Hall />
const Feast = () => <Hall feast />

const Camel = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="#4a2440"><path d="M0 0q2-22 14-22 6-16 14 0 6-16 14 0 8 2 12 12l8-22q6-8 14-2l-2 6h-8L58 6q-4 8-12 6l2 26h-5L38 14H16l-4 24H7L6 12Q0 10 0 0Z" /></g>
function Tower() {
  return (
    <>
      <defs><Grad id="nm-t" stops={[[0, '#3a2a78'], [0.26, '#b0508a'], [0.46, '#ff8a5a'], [0.62, '#ffd27a']]} /><Glow id="nm-ts" color="#fff0a8" /><Grad id="nm-t1" stops={[[0, '#e89a5a'], [1, '#9a4a4a']]} /><Grad id="nm-t2" stops={[[0, '#c96f4a'], [1, '#5a2a48']]} /><Grad id="nm-tb" stops={[[0, '#d9a878'], [1, '#7a4a50']]} /></defs>
      <rect width="400" height="720" fill="url(#nm-t)" /><Stars n={18} h={120} /><circle cx="206" cy="306" r="210" fill="url(#nm-ts)" className="film-glow" /><circle cx="206" cy="306" r="62" fill="#fff3b8" />
      <g className="film-drift" fill="#ff9f7a" opacity="0.7"><path d="M10 190q60-14 130 0-70 12-130 0ZM240 160q70-14 140 2-70 12-140-2ZM60 240q50-8 90 0-40 8-90 0Z" /></g><g transform="translate(20 -30)"><Birds stroke="#4a2048" /></g>
      {/* Nui xa va truong thanh */}
      <path d="M0 372l50-50 34 26 50-60 54 60 40-34 60 52 50-44 62 50v80H0Z" fill="#a8557a" opacity="0.8" /><path d="M-6 392q60-30 110-14t100-8 100 0 110-18" fill="none" stroke="#6a3560" strokeWidth="13" />{[36, 118, 262, 356].map((x, i) => <path key={x} d={`M${x - 13} ${[388, 384, 372, 364][i]}v-30h5v-6h5v6h6v-6h5v6h5v30Z`} fill="#6a3560" />)}
      <path d="M0 420q90-50 200-14t200-20v120H0Z" fill="url(#nm-t1)" /><path d="M0 418q90-50 200-14" stroke="#ffd9a0" strokeWidth="3" fill="none" opacity="0.7" /><Camel x={214} y={384} s={0.62} /><Camel x={262} y={380} s={0.62} /><Camel x={310} y={376} s={0.62} /><path d="M0 470q140-50 260-6t140-20v100H0Z" fill="url(#nm-t2)" /><path d="M60 486q60-14 120 0M220 494q70-16 130-4" stroke="#ffb27a" strokeWidth="2.6" fill="none" opacity="0.6" strokeLinecap="round" />
      {/* Trung Dai: dai hai tang ben trai */}
      <g transform="translate(26 0)"><path d="M-60 560V330H108l22 230Z" fill="url(#nm-tb)" /><g stroke="#8a5450" strokeWidth="2.4" opacity="0.6"><path d="M0 366h112M0 400h115M0 434h118M0 468h122M0 502h125M30 330v36M74 330v36M52 366v34M96 366v34M30 400v34M74 400v34M52 434v34M98 434v34M30 468v34M76 468v34" /></g><path d="M-46 330v-20h18v14h18v-14h18v-14h18v14h18v-14h18v14h18v-14h18v14h18v20Z" fill="#c98f6a" /><path d="M8 300v-70M62 300v-70" stroke="#a3302c" strokeWidth="9" /><path d="M-10 234h84v-6H-10Z" fill={GOLD} /><path d="M-30 232q40-8 52-44h30q12 36 46 44-12 12-22 4H-10q-10 6-20-4Z" fill="#5a2a58" /><path d="M-28 232q12 8 20 4h84q12 4 22-4" stroke="#ffb27a" strokeWidth="3.4" fill="none" /><path d="M22 190q12-6 14-24 4 18 16 24Z" fill="#5a2a58" /><rect x="12" y="242" width="46" height="24" rx="3" fill="#3a1a38" stroke={GOLD} strokeWidth="2.6" /><text x="35" y="260" textAnchor="middle" fontSize="17" fill="#ffe9a8" lang="zh-CN">重台</text></g>
      <path d="M352 560V236" stroke="#5a2a38" strokeWidth="7" strokeLinecap="round" /><circle cx="352" cy="232" r="7" fill={GOLD} /><path className="film-sway" style={{ transformOrigin: '352px 244px' }} d="M352 244q-30-10-52 4t-46-2l12 24-10 26q26 12 48-2t48 6Z" fill="#d8303c" stroke={GOLD} strokeWidth="3" />
      {/* Lan can da phia truoc */}
      <path d="M0 536h400v184H0Z" fill="#6a3f4c" /><path d="M0 512h400v14H0Z" fill="#c9987a" />{range(9).map((i) => <g key={i}><path d={`M${i * 50 - 8} 504h16v36h-16Z`} fill="#a87468" /><circle cx={i * 50} cy="500" r="9" fill="#e0b08a" /></g>)}
      <g fill="#ffe3b0">{range(14).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.7}s` }} cx={(i * 83) % 400} cy={330 + ((i * 41) % 180)} r="2" />)}</g>
    </>
  )
}

const Crag = ({ d, c, l }) => <><path d={d} fill={c} />{l && <path d={l} stroke="#a8c8f0" strokeWidth="3" fill="none" opacity="0.45" strokeLinecap="round" />}</>
function Cliff() {
  return (
    <>
      <defs><Grad id="nm-c" stops={[[0, '#060b30'], [0.4, '#1c3a86'], [0.7, '#6f8fd8']]} /><Glow id="nm-cm" color="#eaf0ff" /><Grad id="nm-cc" stops={[[0, '#eef3ff', 0.95], [1, '#8fa8e6', 0.9]]} /></defs>
      <rect width="400" height="720" fill="url(#nm-c)" /><Stars n={60} h={330} /><Moon x={214} y={196} r={62} id="nm-cm" />
      <g className="film-drift"><Cloud x={0} y={250} s={1.5} fill="#cdd9ff" o={0.35} /><Cloud x={230} y={150} s={1.2} fill="#cdd9ff" o={0.28} /></g><Birds stroke="#1c2a60" />
      <Crag c="#3f5cae" d="M96 470l26-96 14 10 22-60 20 70 14-6 24 82ZM240 470l22-70 12 8 18-46 26 60 30 48Z" />
      <g fill="url(#nm-cc)"><path className="film-drift" d="M-80 440q20-40 60-26 20-40 62-18 30-34 66 0 40-26 66 8 44-30 74 2 40-24 66 6 50-24 80 16 40-10 60 30v90H-80Z" opacity="0.75" /></g>
      <Crag c="#16235a" d="M-10 560V250l30-34 26 26 14-10 26 70 10 60 26 54 8 144Z" l="M20 222l24 26M58 236l24 66 10 62 22 48M36 290l10 60" /><Crag c="#192a68" d="M410 560V330l-20-24-22 34-16-4-18 70-26 50-10 104Z" l="M388 312l-20 32M350 342l-14 64-24 48" />
      {/* Cay tung bam vach nui */}
      <g><path d="M60 238q30-10 44-44 10-22 34-26" fill="none" stroke="#120f2a" strokeWidth="9" strokeLinecap="round" />{[[108, 190, 1], [142, 166, 1.1], [84, 218, 0.8]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><g className="film-sway" style={{ transformOrigin: '0 0' }}><path d="M-38 6q8-26 38-24 32-2 40 24-38 12-78 0Z" fill="#1f6a6e" /><path d="M-24-4q22-14 46 0" stroke="#5fb0aa" strokeWidth="3" fill="none" /></g></g>)}</g>
      {/* Dai lua tien bay trong gio */}
      <g fill="none" strokeLinecap="round" className="film-shimmer"><path d="M-20 330q90-60 170-10t130-20 140 10" stroke="#ffe9a8" strokeWidth="5" opacity="0.6" /><path d="M-20 350q90-50 180-6t140-26 120 6" stroke="#ffb9cd" strokeWidth="4" opacity="0.6" /></g>
      <g fill="url(#nm-cc)"><path className="film-drift" d="M-80 540q20-44 66-28 20-44 70-18 30-36 70 0 40-28 72 10 44-32 78 2 40-26 70 6 50-24 90 28v180H-80Z" /></g><path d="M0 580h400v140H0Z" fill="#6f8bd6" />
      <g fill="#fff6c8">{range(16).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.8}s` }} cx={30 + ((i * 83) % 340)} cy={280 + ((i * 47) % 230)} r={2 + (i % 2)} />)}</g>
    </>
  )
}

const Reed = ({ x, y, s = 1, c }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-34, -18, -2, 14, 30].map((k, i) => <g key={k} className="film-sway" style={{ transformOrigin: '0 0', animationDelay: `${-i * 0.6}s` }}><path d={`M${k / 3} 0Q${k / 2}-70 ${k}-${128 + (i % 3) * 20}`} stroke={c} strokeWidth="4" fill="none" strokeLinecap="round" /><path d={`M${k} -${128 + (i % 3) * 20}q-12 20-4 48 12-20 4-48Z`} fill="#d9c0a8" opacity="0.8" /></g>)}</g>
function River({ night }) {
  const c = night ? { s: ['#070b2c', '#25326e', '#7a6aa8'], far: '#2a3468', w: ['#4a559c', '#101838'], b: '#0d1230', reed: '#1f3050', wood: '#3a2438', hi: '#7a5a78' } : { s: ['#7ab8e0', '#cfe8ec', '#ffe9cf'], far: '#8fb8b8', w: ['#a8d8e0', '#3f7fa0'], b: '#5a7a58', reed: '#5a8a5a', wood: '#7a4a30', hi: '#c98a5a' }
  return (
    <>
      <defs><Grad id="nm-r" stops={[[0, c.s[0]], [0.36, c.s[1]], [0.56, c.s[2]]]} /><Grad id="nm-rw" stops={[[0, c.w[0]], [1, c.w[1]]]} /><Glow id="nm-rm" color="#fff0cf" /><Glow id="s-lamp" color="#ffb25a" a={0.75} /></defs>
      <rect width="400" height="720" fill="url(#nm-r)" />{night && <Stars n={46} h={300} />}<Moon x={268} y={180} r={34} id="nm-rm" /><g className="film-drift"><Cloud x={20} y={200} s={1.3} fill="#b8b4e8" o={0.25} /><Cloud x={210} y={260} fill="#b8b4e8" o={0.2} /></g>
      <path d="M0 370q50-60 100-20 40-50 90 0 60-30 100 6 60-40 110 4v40H0Z" fill={c.far} />
      {/* Thap va mai nha ben kia song */}
      <g fill={c.far}><path d="M66 350v-90h36v90Z" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${54 - i * -4} ${340 - i * 26}q16-4 30-20 14 16 30 20Z`} />)}</g>{night && <g fill="#ffcf7a" className="film-glow">{[[80, 330], [80, 304], [160, 364], [176, 368], [312, 360], [330, 364]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="7" height="9" />)}</g>}
      <rect y="386" width="400" height="334" fill="url(#nm-rw)" /><g className="film-shimmer" stroke="#fff0cf" strokeLinecap="round" opacity="0.75">{range(12).map((i) => <path key={i} strokeWidth={2 + i * 0.25} d={`M${264 - 10 - i * 5 + ((i * 23) % 20)} ${396 + i * 13}h${22 + i * 7}`} />)}</g>
      {/* Thuyen mui cong */}
      <g className="film-boat"><g transform="translate(236 452)"><path d="M-116-6Q-128-30-136-34 0-10 136-40q-10 26-28 40-16 32-52 32h-110q-40 0-62-38Z" fill={c.wood} /><path d="M-132-32Q0-8 132-38" stroke={c.hi} strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M-50-18v-44h100v42Z" fill="#8a3038" /><path d="M-38-56h24v32h-24ZM-6-56H18v32H-6ZM26-56h16v32H26Z" fill="#ffcf7a" className="film-glow" /><path d="M-72-60q24-6 30-26H42q6 20 32 26-12 8-22 3H-52q-10 5-20-3Z" fill={night ? '#26264e' : '#4a5a70'} /><path d="M-70-60q10 6 18 3H52q12 5 20-3" stroke={GOLD} strokeWidth="3" fill="none" /></g><Lantern x={330} y={404} r={11} /><Lantern x={152} y={404} r={11} wait={1.5} /></g>
      {/* Cau tau go */}
      <path d="M-10 530h180l24 24H-10Z" fill={c.wood} /><path d="M-10 530h180" stroke={c.hi} strokeWidth="6" /><path d="M30 554v80M90 554v80M150 554v80" stroke={c.wood} strokeWidth="12" /><path d="M24 530V330" stroke={c.wood} strokeWidth="9" strokeLinecap="round" /><path d="M20 340h46" stroke={c.wood} strokeWidth="6" strokeLinecap="round" /><Lantern x={62} y={370} r={15} wait={2} />
      <Reed x={376} y={580} s={1.25} c={c.reed} /><Reed x={330} y={594} s={0.9} c={c.reed} /><path d="M200 560q100-20 200 0v160H200Z" fill={c.b} opacity="0.7" /><Mist y={410} fill="#e6dcff" o={0.22} />
    </>
  )
}

const Bamboo = ({ x, y, h, c, c2 }) => <g className="film-sway" style={{ transformOrigin: `${x}px ${y}px`, animationDuration: '7s' }}><path d={`M${x} ${y}v${-h}`} stroke={c} strokeWidth="9" /><path d={`M${x} ${y}v${-h}`} stroke={c2} strokeWidth="3" strokeDasharray="34 4" />{range(6).map((i) => <path key={i} d={`M${x} ${y - 50 - (i * (h - 50)) / 6}q${i % 2 ? 26 : -26}-16 ${i % 2 ? 50 : -50} 6q${i % 2 ? -26 : 26} 10 ${i % 2 ? -50 : 50}-6Z`} fill={i % 2 ? c : c2} />)}</g>
// San nha ho Chau: hai phong dong tay hai ben cua trang
function Zou({ night }) {
  const c = night ? { s: ['#0a1a3a', '#1f4a66', '#4f8a8a'], wall: '#8fb0b8', roof: '#17283e', edge: '#5a8a98', room: '#5a2f3a', win: '#ffcf7a', g: '#1c3f48', p: '#6f98a0', b: '#1f5a50', b2: '#3f8a6e', in: '#2f6a78' } : { s: ['#7ad0d8', '#d6f2e4', '#fff6dc'], wall: '#fdf8ea', roof: '#2f5a5e', edge: '#7fb8a8', room: '#a8503a', win: '#e6f3e0', g: '#8fc48a', p: '#e9dcc0', b: '#4f9a5a', b2: '#8fcc6a', in: '#c3ead8' }
  return (
    <>
      <defs><Grad id="nm-z" stops={[[0, c.s[0]], [0.36, c.s[1]], [0.6, c.s[2]]]} /><Glow id="nm-zm" color={night ? '#eef6ff' : '#fff6c0'} /><Glow id="nm-zw" color="#ffcf7a" a={night ? 0.8 : 0.1} /><Glow id="s-lamp" color="#ffb25a" a={0.7} /><clipPath id="nm-zc"><circle cx="200" cy="400" r="84" /></clipPath></defs>
      <rect width="400" height="720" fill="url(#nm-z)" />{night ? <><Stars n={40} h={230} /><Moon x={200} y={156} r={36} id="nm-zm" /></> : <><circle cx="200" cy="150" r="110" fill="url(#nm-zm)" className="film-glow" /><circle cx="200" cy="150" r="24" fill="#fffbe0" /><Birds /></>}<g className="film-drift"><Cloud x={30} y={150} s={0.9} o={night ? 0.14 : 0.8} /><Cloud x={260} y={200} s={0.8} o={night ? 0.12 : 0.7} /></g>
      <path d="M0 300q60-40 120-14t120-10 160 0v60H0Z" fill={c.edge} opacity="0.5" /><Bamboo x={132} y={330} h={150} c={c.b} c2={c.b2} /><Bamboo x={270} y={330} h={170} c={c.b} c2={c.b2} /><Bamboo x={292} y={330} h={130} c={c.b2} c2={c.b} />
      <path d="M60 316h280v186H60Z" fill={c.wall} />
      {/* Nhin qua cua trang: ho sen */}
      <g clipPath="url(#nm-zc)"><rect x="110" y="310" width="180" height="180" fill={c.in} /><path d="M110 400q50-40 90-16t90-10v60H110Z" fill={c.b} opacity="0.6" /><path d="M110 424h180v66H110Z" fill={night ? '#3a6fa0' : '#9ad8e8'} /><Pavilion x={200} y={424} s={0.46} night={night} />{[[150, 452], [192, 466], [244, 456]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx="22" ry="7" fill={c.b} /><path d={`M${x} ${y - 4}q-16-8-12-18 8 2 12 8 0-14 0-18 8 8 6 18 6-8 12-8 0 14-18 18Z`} fill="#ff9fbb" /></g>)}</g>
      <circle cx="200" cy="400" r="84" fill="none" stroke={c.edge} strokeWidth="11" /><circle cx="200" cy="400" r="91" fill="none" stroke={c.roof} strokeWidth="3" /><Roof x={74} y={316} w={252} h={26} fill={c.roof} edge={c.edge} />
      {/* Hai phong dong, tay */}
      {[0, 1].map((k) => (
        <g key={k} transform={k ? 'matrix(-1 0 0 1 400 0)' : undefined}><path d="M-10 270h106v250H-10Z" fill={c.room} /><circle cx="44" cy="370" r="110" fill="url(#nm-zw)" className="film-glow" /><Lattice x={8} y={318} w={70} h={104} light={c.win} bar={night ? '#3a1a22' : '#6b3527'} id={night ? 'nm-l' : ''} /><path d="M0 446h90v66H0Z" fill="#000" opacity="0.14" /><path d="M90 270v250" stroke={night ? '#7a2430' : '#c2453a'} strokeWidth="13" /><path d="M-40 276q90-10 112-52h20q8 40 44 48-14 14-30 6Z" fill={c.roof} /><path d="M-30 276h136q16 6 28-4" stroke={c.edge} strokeWidth="5" fill="none" strokeLinecap="round" /></g>
      ))}
      <Lantern x={112} y={318} r={13} /><Lantern x={288} y={318} r={13} wait={2} />
      <path d="M0 502h400v218H0Z" fill={c.g} /><path d="M130 502h140l60 218H70Z" fill={c.p} opacity="0.8" /><g stroke="#000" opacity="0.12" strokeWidth="3"><path d="M124 530h152M114 562h172" /></g>
      {[[58, 538], [342, 538]].map(([x, y], i) => <g key={x}><path d={`M${x - 26} ${y - 12}h52l-8 40h-36Z`} fill={i ? '#3f7fc0' : '#46a37a'} /><path d={`M${x - 28} ${y - 12}h56`} stroke={GOLD} strokeWidth="5" strokeLinecap="round" /><path d={`M${x} ${y - 14}q-4-30-22-46M${x} ${y - 14}q2-34 18-52`} stroke={c.b} strokeWidth="4" fill="none" />{[[-22, -60], [18, -68], [-2, -40]].map(([a, b]) => <Flower key={a} x={x + a} y={y + b} r={13} fill={i ? '#ffd84a' : '#ff8fb0'} />)}</g>)}
      {night ? <g fill="#f5ff9a">{range(10).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={60 + ((i * 83) % 280)} cy={440 + ((i * 41) % 90)} r="2.6" />)}</g> : <Petals n={7} />}
    </>
  )
}

function Exam({ night }) {
  const c = night ? { s: ['#0d0f34', '#3a2a6a', '#8a4a6a'], wall: '#7a6a90', roof: '#1c1a3c', edge: '#7a6ab0', col: '#7a2438', gnd: '#3a3058', path: '#6a5a88' } : { s: ['#5aa8e6', '#bfe4f4', '#fff2d2'], wall: '#fbeccb', roof: '#3a5a86', edge: '#8fb4dc', col: '#c2392f', gnd: '#d9c092', path: '#f6e6c2' }
  return (
    <>
      <defs><Grad id="nm-e" stops={[[0, c.s[0]], [0.36, c.s[1]], [0.6, c.s[2]]]} /><Glow id="nm-es" color="#fff2c0" /><Glow id="s-lamp" color="#ffb25a" a={0.75} /></defs>
      <rect width="400" height="720" fill="url(#nm-e)" />{night ? <><Stars n={44} h={240} /><Moon x={320} y={136} r={24} id="nm-es" /></> : <><circle cx="200" cy="190" r="170" fill="url(#nm-es)" className="film-glow" /><Birds /></>}<g className="film-drift"><Cloud x={20} y={150} o={night ? 0.14 : 0.85} /><Cloud x={270} y={190} s={0.8} o={night ? 0.12 : 0.75} /></g>
      {/* Lau cong hai tang */}
      <path d="M134 206h132v60H134Z" fill={c.wall} />{[140, 176, 224, 260].map((x) => <path key={x} d={`M${x} 206v60`} stroke={c.col} strokeWidth="8" />)}<Lattice x={152} y={218} w={18} h={36} light={night ? '#ffcf7a' : '#fff'} bar={c.col} /><Lattice x={230} y={218} w={18} h={36} light={night ? '#ffcf7a' : '#fff'} bar={c.col} /><Roof x={112} y={208} w={176} h={46} fill={c.roof} edge={c.edge} /><path d="M196 162l4-16 4 16Z" fill={GOLD} />
      <path d="M84 304h232v120H84Z" fill={c.wall} />{[90, 148, 252, 310].map((x) => <path key={x} d={`M${x} 300v128`} stroke={c.col} strokeWidth="13" />)}<path d="M156 340h88v88h-88Z" fill={night ? '#ffb45a' : '#5a2430'} /><path d="M156 340l22 10v78h-22ZM244 340l-22 10v78h22Z" fill={c.col} />{[166, 234].map((x) => <circle key={x} cx={x} cy="390" r="4" fill={GOLD} />)}<Roof x={58} y={306} w={284} h={44} fill={c.roof} edge={c.edge} /><rect x="154" y="312" width="92" height="30" rx="4" fill="#8f1d2c" stroke={GOLD} strokeWidth="3.4" /><text x="200" y="335" textAnchor="middle" fontSize="23" fill="#ffe9a8" lang="zh-CN">考场</text>
      <path d="M0 424h400v296H0Z" fill={c.gnd} /><path d="M160 424h80l110 296H50Z" fill={c.path} />
      {/* Day phong thi hai ben */}
      {[0, 1].map((k) => <g key={k} transform={k ? 'matrix(-1 0 0 1 400 0)' : undefined}>{[[104, 392, 0.5], [68, 412, 0.72], [18, 440, 1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-46-40h92V70h-92Z" fill={c.wall} /><path d="M-34-22h68v92h-68Z" fill={night ? '#5a3040' : '#8a5a44'} />{night && <circle cy="16" r="40" fill="url(#s-lamp)" />}<path d="M-34 28h68v10h-68Z" fill="#d9a05a" /><path d="M-18 20h26v8h-26Z" fill="#fff" /><path d="M16 28V8h10v20Z" fill="#46a37a" /><path d="M18 8l-3-16M24 8l5-18" stroke="#5a2430" strokeWidth="3" strokeLinecap="round" /><path d="M-60-40q20-2 32-26h56q12 24 32 26-10 10-20 4h-80q-10 6-20-4Z" fill={c.roof} /><path d="M-58-40q8 6 18 4h80q10 2 18-4" stroke={c.edge} strokeWidth="4" fill="none" /></g>)}</g>)}
      {[[122, 0], [278, 1]].map(([x, k]) => <g key={x}><path d={`M${x} 470V270`} stroke="#6a3a28" strokeWidth="6" strokeLinecap="round" /><path className="film-sway" style={{ transformOrigin: `${x}px 276px`, animationDelay: `${-k}s` }} d={`M${x} 276h${k ? 34 : -34}l6 40-8 44h${k ? -32 : 32}Z`} fill={k ? '#ffcf4a' : '#e2463c'} stroke={GOLD} strokeWidth="3" /></g>)}
      <Lantern x={118} y={330} r={11} /><Lantern x={282} y={330} r={11} wait={2} />{night && <><Lantern x={60} y={380} r={14} wait={1} /><Lantern x={340} y={380} r={14} wait={3} /></>}{!night && <Petals fill="#ffc2d4" n={9} />}
    </>
  )
}

function Wedding() {
  return (
    <>
      <defs><Grad id="nm-w" stops={[[0, '#ff8f9f'], [0.36, '#ffcdb4'], [0.62, '#fff3d6']]} /><Glow id="nm-ws" color="#fffbe0" /><Glow id="s-lamp" color="#ffb25a" a={0.7} /></defs>
      <rect width="400" height="720" fill="url(#nm-w)" /><circle cx="200" cy="250" r="230" fill="url(#nm-ws)" className="film-glow" /><g className="film-drift"><Cloud x={30} y={150} o={0.8} /><Cloud x={260} y={180} s={0.8} o={0.7} /></g><Birds stroke="#a5505c" />
      <path d="M0 380q80-60 160-20t240-16v90H0Z" fill="#f2b8b0" opacity="0.7" />
      {/* Nha chinh ket lua do */}
      <path d="M70 316h260v140H70Z" fill="#fff0d2" />{[76, 146, 254, 324].map((x) => <path key={x} d={`M${x} 312v146`} stroke="#c2303a" strokeWidth="14" />)}<path d="M156 344h88v114h-88Z" fill="#a3182c" /><path d="M200 344v114" stroke={GOLD} strokeWidth="3" />{[178, 222].map((x) => <circle key={x} cx={x} cy="396" r="15" fill="#c2222f" stroke={GOLD} strokeWidth="3" />)}<Lattice x={92} y={346} w={40} h={66} bar="#a83a34" light="#ffe3a8" /><Lattice x={268} y={346} w={40} h={66} bar="#a83a34" light="#ffe3a8" /><Roof x={40} y={320} w={320} h={60} fill="#4a4a86" edge="#ffd268" />
      <path d="M76 324q32 34 62 0t62 0 62 0 62 0" fill="none" stroke="#e2314d" strokeWidth="12" strokeLinecap="round" />{[138, 200, 262].map((x) => <Flower key={x} x={x} y={328} r={13} fill="#ff5f7a" />)}
      <g><circle cx="200" cy="216" r="44" fill="#e2263a" stroke={GOLD} strokeWidth="6" /><text x="200" y="237" textAnchor="middle" fontSize="54" fill="#ffe9a0" lang="zh-CN">囍</text></g>
      <path d="M0 454q200-14 400 0v266H0Z" fill="#b8cf88" /><path d="M156 456h88l80 264H76Z" fill="#d8303c" /><path d="M164 456L90 720M236 456l74 264" stroke={GOLD} strokeWidth="5" />
      <Plum x={36} y={570} s={1.14} bloom={2} /><Plum x={390} y={572} s={1.06} flip bloom={2} /><Spray x={70} y={84} s={0.86} /><Spray x={336} y={92} s={0.8} flip />
      {[[110, 236, 0], [290, 236, 1.4], [84, 330, 2.2], [318, 330, 0.7]].map(([x, y, w]) => <Lantern key={x} x={x} y={y} r={15} wait={w} />)}
      <g fill="#ff9fbb">{range(34).map((i) => <ellipse key={i} cx={(i * 67) % 400} cy={480 + ((i * 41) % 110)} rx="6" ry="3" />)}</g><Petals fill="#ff8fb0" n={18} /><Petals fill="#fff" n={8} />
    </>
  )
}

export const scenes = { 'nm-garden': Garden, 'nm-storm': Storm, 'nm-bloom': Again, 'nm-court': Court, 'nm-feast': Feast, 'nm-tower': Tower, 'nm-cliff': Cliff, 'nm-river': River, 'nm-zou': Zou, 'nm-exam': Exam, 'nm-wedding': Wedding }
