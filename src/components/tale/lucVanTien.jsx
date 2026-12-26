// Hinh cho phim Luc Van Tien. Nguoi mac ao dai ngu than, ao ba ba kieu Nam Bo nen than nguoi ve rieng (Nam), chi dung chung net mat.
import { Face } from '../series/people'
import { Glow, Grad, Lantern } from '../series/scenes'
import { Flower, GOLD } from './peopleKit'
import { Birds, Cloud, Mist, Moon, Petals, range, Stars } from './sceneKit'

const INK = '#241a26'

/* ---------- Do vat ---------- */
// Buc hinh Van Tien, khung 100x140, dung ca o tay Nguyet Nga lan treo tren tuong
const Portrait = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50-68h100v136h-100Z" fill="#c9974f" /><path d="M-42-60h84v120h-84Z" fill="#fff6dc" /><path d="M-42 34q24-16 44-4t40-8v38h-84Z" fill="#b9d8b0" /><path d="M20-60q-4 40 14 62M26-34q8-2 16 2M22-46q-10 2-14 10" fill="none" stroke="#7fae6c" strokeWidth="3" strokeLinecap="round" />
    <path d="M-30 60q0-44 10-50 20-10 40 0 10 6 10 50Z" fill="#5b9fd8" /><path d="M-6 2h12v10h-12Z" fill="#f3c9a8" /><path d="M-7 10q7 6 14 0" stroke="#fff" strokeWidth="3" fill="none" /><ellipse cy="-14" rx="17" ry="20" fill="#ffe0c8" /><path d="M-18-18q0-20 18-20t18 20q-18-12-36 0Z" fill={INK} /><path d="M-19-22q0-22 19-22t19 22q-19-14-38 0Z" fill="#234a86" /><path d="M-18-27q18-12 36 0" stroke="#6fa4dd" strokeWidth="2" fill="none" />
    <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round"><path d="M-11-13q4-4 8 0M3-13q4-4 8 0" /><path d="M-4-2q4 4 8 0" stroke="#b3594c" /></g>
    {[-68, 68].map((v) => <g key={v}><path d={`M-54 ${v}h108`} stroke="#7a4524" strokeWidth="9" strokeLinecap="round" /><path d={`M-57 ${v}h2M55 ${v}h2`} stroke={GOLD} strokeWidth="9" strokeLinecap="round" /></g>)}
  </g>
)
// Canh cay vua be, con la
const Branch = () => <g strokeLinecap="round"><path d="M34 480Q150 330 262 226" fill="none" stroke="#5b3a22" strokeWidth="19" /><path d="M36 474Q150 326 260 224" fill="none" stroke="#a3703f" strokeWidth="9" /><path d="M224 262l34 6M206 282l-12-30" stroke="#5b3a22" strokeWidth="7" />{[[262, 226, 20], [262, 268, 70], [192, 250, -60], [250, 214, -30]].map(([x, y, a]) => <path key={`${x}${y}`} className="film-sway" style={{ transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y}q14-22 38-16-8 24-38 16Z`} fill="#6fb04a" transform={`rotate(${a} ${x} ${y})`} />)}</g>
const Cane = () => <path d="M196 250Q190 400 184 520" fill="none" stroke="#b98a4e" strokeWidth="12" strokeLinecap="round" />
const Saber = () => <g><path d="M190 350l12-14Q262 262 268 176 220 220 178 330Z" fill="#dfe6ee" stroke="#8995a8" strokeWidth="3" /><path d="M196 322Q246 256 258 206" stroke="#fff" strokeWidth="4" fill="none" /><path d="M168 330l36 26" stroke={GOLD} strokeWidth="11" strokeLinecap="round" /><path d="M184 346l-26 36" stroke="#6b2a22" strokeWidth="14" strokeLinecap="round" /><path d="M156 384q-14 14-4 34" stroke="#d8362f" strokeWidth="6" fill="none" strokeLinecap="round" /></g>
const Medicine = () => <g transform="translate(150 330)"><circle r="58" fill="url(#lv-med)" className="film-glow" /><path d="M-32-6h64q0 34-32 36-32-2-32-36Z" fill="#fff" stroke="#5b8fd0" strokeWidth="3" /><path d="M-26 6q26 10 52 0" stroke="#5b8fd0" strokeWidth="3" fill="none" /><ellipse cy="-6" rx="32" ry="8" fill="#8a5a2a" stroke="#5b8fd0" strokeWidth="3" /><g className="film-steam" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round"><path d="M-10-18q-8-14 0-26M8-18q8-14 0-28" /></g></g>
const Rope = () => <g fill="none" stroke="#c99a52" strokeWidth="10" strokeLinecap="round">{[330, 352, 374].map((y) => <path key={y} d={`M66 ${y}q84 24 168 0`} />)}{[330, 352, 374].map((y) => <path key={y} d={`M66 ${y - 3}q84 24 168 0`} stroke="#ecc98a" strokeWidth="3" strokeDasharray="8 7" />)}</g>
const Fan = () => <g transform="translate(188 344)">{range(9).map((i) => <path key={i} d="M0 0L-10-84q10-5 20 0Z" transform={`rotate(${-58 + i * 14.5})`} fill={i % 2 ? '#ffd9e6' : '#f7a7c4'} stroke="#c23f78" strokeWidth="1.4" />)}<path d="M-60-48Q0-104 60-48" fill="none" stroke="#c23f78" strokeWidth="4" opacity="0.6" /><circle r="6" fill={GOLD} /></g>

/* ---------- Toc, khan ---------- */
const manBack = (c) => <path d="M94 172c-10-70 14-98 56-98s66 28 56 98l-10 22h-92Z" fill={c} />
const bunBack = (c) => <><ellipse cx="150" cy="60" rx="34" ry="28" fill={c} /><path d="M150 68c-52 0-66 42-62 96l10 48h104l10-48c4-54-10-96-62-96Z" fill={c} /></>
const SideHair = ({ c }) => <path d="M93 154c-4-44 16-66 57-66s61 22 57 66c-5-18-11-28-19-36h-76c-8 8-14 18-19 36Z" fill={c} />
// Khan dong nhieu lop xep hinh chu nhan
const KhanDong = ({ c, hi, dark }) => <><path d="M104 72Q110 44 150 42t46 30l-46 14Z" fill={INK} /><path d="M128 54q14-7 32-4" fill="none" stroke="#6a5a78" strokeWidth="4" strokeLinecap="round" /><path d="M85 118Q82 62 112 60q38 18 76 0 30 2 27 58-26-22-65-23-39 1-65 23Z" fill={c} /><path d="M112 60q38 18 76 0" fill="none" stroke={dark} strokeWidth="5" strokeLinecap="round" /><g fill="none" stroke={hi} strokeWidth="3" strokeLinecap="round"><path d="M88 108Q112 84 162 84M86 96q22-20 82-20M90 80q18-10 44-8M212 108Q196 92 158 86M214 96q-14-12-48-18M210 80q-12-8-26-9" /></g></>
// Toc re ngoi giua, vuot tron
const PartHair = ({ c }) => <path d="M92 164C82 98 108 66 150 66s68 32 58 98C202 130 186 106 150 90 114 106 98 130 92 164Z" fill={c} />
const Tram = ({ x = 178, y = 50 }) => <g><path d={`M${x - 58} ${y + 14}L${x + 26} ${y - 10}`} stroke={GOLD} strokeWidth="5" strokeLinecap="round" /><circle cx={x + 28} cy={y - 11} r="8" fill="#ff6b8a" stroke={GOLD} strokeWidth="3" /><g className="film-sway" style={{ transformOrigin: `${x + 28}px ${y - 4}px` }}><path d={`M${x + 28} ${y - 2}v30`} stroke={GOLD} strokeWidth="2" /><circle cx={x + 28} cy={y + 14} r="4" fill="#fff4e2" /><circle cx={x + 28} cy={y + 30} r="5" fill="#ff6b8a" /></g></g>
const Kieng = () => <g><path d="M112 276q4 40 38 42 34-2 38-42" fill="none" stroke="#b9812a" strokeWidth="11" strokeLinecap="round" /><path d="M112 276q4 40 38 42 34-2 38-42" fill="none" stroke="#ffd978" strokeWidth="6" strokeLinecap="round" /></g>
const GreyBeard = ({ c = '#f1f3f7', long }) => <g><path d={long ? 'M112 196q38 30 76 0 18 70-12 122-12 30-26 44-14-14-26-44-30-52-12-122Z' : 'M120 204q30 22 60 0 8 34-10 52-10 12-20 18-10-6-20-18-18-18-10-52Z'} fill={c} /><path d={long ? 'M134 226q-4 46 10 90M166 226q4 46-10 90M150 224v120' : 'M140 224q0 20 6 34M160 224q0 20-6 34'} fill="none" stroke="#c9ced9" strokeWidth="3" strokeLinecap="round" /></g>
const Mustache = ({ c = '#f1f3f7' }) => <path d="M116 194q18-16 34-4 16-12 34 4-18 8-34 0-16 8-34 0Z" fill={c} stroke="#d3d7e0" strokeWidth="1.4" />
const Wrinkles = () => <g fill="none" stroke="#c08a6a" strokeWidth="2.4" strokeLinecap="round" opacity="0.8"><path d="M128 116q22-6 44 0M134 107q16-4 32 0M103 166l-7-4M103 172h-8M197 166l7-4M197 172h8" /></g>

const Medal = ({ x, y, r, fill }) => <g transform={`translate(${x} ${y})`} opacity="0.9"><circle r={r} fill="none" stroke={fill} strokeWidth="2.6" /><path d={`M${-r * 0.5} ${-r * 0.4}h${r}M${-r * 0.5} 0h${r}M${-r * 0.5} ${r * 0.4}h${r}M0 ${-r * 0.6}v${r * 1.2}`} stroke={fill} strokeWidth="2.4" strokeLinecap="round" /></g>

// wear: ngu (ao dai ngu than), baba (ao ba ba), vest (ao gile ho nguc), quan (ao thung, bo tu)
const WHO = {
  'lv-tien': {
    man: true, wear: 'ngu', coat: ['#7cc0f0', '#2f6db5'], trim: '#e6f4ff', deco: '#d6edff', Hold: Branch, back: manBack,
    front: (c) => <><SideHair c={c} /><KhanDong c="#234a86" hi="#7fb0e6" dark="#163463" /></>
  },
  'lv-mu': {
    man: true, wear: 'ngu', coat: ['#f3efe4', '#c2b7a0'], trim: '#a99c80', inner: '#fff', Hold: Cane, back: (c) => <>{manBack(c)}<path className="film-sway" style={{ transformOrigin: '200px 150px' }} d="M200 140q34 8 40 56 4 34 18 52-34-6-42-52-4-30-22-40Z" fill="#fffdf5" /></>,
    front: (c) => <><SideHair c={c} /><KhanDong c="#f6f1e4" hi="#cfc4ac" dark="#ddd2ba" /></>,
    // Bang vai che mat
    over: () => <g><path d="M92 144q58-10 116 0l-2 32q-56 10-112 0Z" fill="#fffdf6" stroke="#cdbf9f" strokeWidth="2.4" /><path d="M94 154q56-8 112 0M94 166q56 8 112 0" fill="none" stroke="#dccfb2" strokeWidth="2" /></g>
  },
  'lv-trang': {
    man: true, wear: 'quan', coat: ['#f0503e', '#a3182c'], trim: '#ffd268', deco: '#ffd268', back: manBack,
    // Mu canh chuon va hoa bac trang nguyen
    front: (c) => <><SideHair c={c} /><path d="M96 100Q30 74 6 104q26 22 90 6ZM204 100q66-26 90 4-26 22-90 6Z" fill="#2a2036" stroke={GOLD} strokeWidth="3" /><path d="M88 112Q84 62 112 62q4-34 38-34t38 34q28 0 24 50-62-24-124 0Z" fill="#1d1628" /><path d="M88 112q62-26 124 0v-14q-62-24-124 0Z" fill={GOLD} /><path d="M112 64q38-14 76 0" stroke={GOLD} strokeWidth="3" fill="none" /><circle cx="150" cy="78" r="11" fill="#e2314d" stroke={GOLD} strokeWidth="4" /><Flower x={110} y={58} r={13} fill="#ff7d9c" /><Flower x={190} y={58} r={13} fill="#ff7d9c" /></>
  },
  'lv-nga': {
    wear: 'ngu', coat: ['#ffabc6', '#cf5588'], trim: '#fff0f5', deco: '#ffe0ec', inner: '#fff', high: true, Hold: () => <Portrait x={150} y={322} s={0.9} />, back: bunBack, kieng: true,
    front: (c) => <><PartHair c={c} /><path d="M118 74q32-20 64 0" fill="none" stroke="#6a4a66" strokeWidth="3" opacity="0.7" /><Tram /><Flower x={112} y={74} r={13} fill="#fff" /><Flower x={98} y={92} r={9} fill="#ffd36b" /></>
  },
  'lv-dau': {
    wear: 'ngu', coat: ['#f2453f', '#a81430'], trim: '#ffd268', deco: '#ffcf6a', inner: '#fff6dc', kieng: true, lip: '#d3143c',
    back: (c) => <><ellipse cx="150" cy="100" rx="98" ry="80" fill="#d9a02c" /><ellipse cx="150" cy="100" rx="98" ry="80" fill="none" stroke="#fff0b8" strokeWidth="4" />{[84, 70].map((r) => <ellipse key={r} cx="150" cy="100" rx={r} ry={r * 0.82} fill="none" stroke="#c22a3c" strokeWidth="7" />)}{bunBack(c)}</>,
    front: (c) => <><PartHair c={c} /><path d="M94 112Q106 74 150 72t56 40" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" /><Flower x={150} y={66} r={14} fill="#ff6b7d" /><Flower x={118} y={78} r={10} fill="#ffe08a" /><Flower x={182} y={78} r={10} fill="#ffe08a" /></>
  },
  'lv-dong': {
    man: true, wear: 'baba', coat: ['#c98d58', '#8a5430'], trim: '#f0cb98', small: 0.8, blush: '#ff7d6a', Hold: Rope, tied: true,
    back: () => null,
    // Toc trai dao
    front: (c) => <><path d="M126 94q-10-40 24-46 34 6 24 46-24-14-48 0Z" fill={c} /><path d="M150 50q-14-24 2-34 12 16-2 34Z" fill={c} /><path d="M136 52h28" stroke="#e2414a" strokeWidth="8" strokeLinecap="round" />{[98, 202].map((x) => <path key={x} d={`M${x - 8} 118q8-20 16 0 2 18-4 32-12-6-12-32Z`} fill={c} />)}</>,
    // Tay nai deo cheo
    extra: () => <path d="M92 276Q160 330 212 420" fill="none" stroke="#5f8f6a" strokeWidth="13" />
  },
  'lv-minh': {
    man: true, wear: 'vest', coat: ['#3f7a5a', '#1e4a38'], trim: '#f2b13c', skin: ['#d99a6c', '#a9683f'], small: 1.12, brow: '#1a1216', blush: '#d8603a', eye: '#3a2418', back: manBack, sash: '#e0533a',
    over: ({ talking }) => <><path d="M97 168q0 74 53 82 53-8 53-82-8 24-28 22-12-10-25-3-13-7-25 3-20 2-28-22Zm37 36q16-10 32 0 0 18-16 18t-16-18Z" fill="#1d1418" fillRule="evenodd" />{talking && <ellipse className="film-talk" style={{ transformOrigin: '150px 208px' }} cx="150" cy="208" rx="12" ry="9" fill="#7d2337" />}</>,
    front: (c) => <><SideHair c={c} /><circle cx="150" cy="48" r="20" fill={c} /><path d="M90 112Q90 66 150 62t60 50q-60-22-120 0Z" fill={c} /><path d="M90 116q60-26 120 0v-15q-60-26-120 0Z" fill="#e0533a" /><path d="M206 108q34 2 40 34M206 106q36-10 54 12" stroke="#e0533a" strokeWidth="9" fill="none" strokeLinecap="round" /></>
  },
  'lv-ham': {
    man: true, wear: 'ngu', coat: ['#b79a3a', '#6c5718'], trim: '#5b2a6e', deco: '#e8d37a', skin: ['#f6dcc0', '#d8a982'], brow: '#2a1a20', eye: '#4a3a1a', back: manBack,
    front: (c) => <><SideHair c={c} /><KhanDong c="#5b2a6e" hi="#b98acb" dark="#3f1850" /><circle cx="150" cy="72" r="7" fill="#7fd0a8" stroke={GOLD} strokeWidth="3" /></>,
    over: () => <><path d="M126 191q12-7 22 0M174 191q-12-7-22 0M146 215q4 12 4 26 0-14 4-26" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" /><path d="M108 126l28 9M192 126l-28 9" stroke={INK} strokeWidth="4.5" strokeLinecap="round" /></>
  },
  'lv-lai': {
    man: true, wear: 'vest', coat: ['#6a4a3a', '#38241f'], trim: '#e8b45a', skin: ['#f08a62', '#c4523a'], small: 1.06, brow: '#1a1216', blush: '#ff4a3a', eye: '#4a1a12', back: manBack, sash: '#d8a03a', stripes: true, Hold: Saber,
    over: ({ talking }) => <><path d="M97 176q4 34 24 52l-4 16 18-6 15 20 15-20 18 6-4-16q20-18 24-52-10 20-26 18-14-10-27-3-13-7-27 3-16 2-26-18Zm36 30q17-10 34 0 0 14-17 14t-17-14Z" fill="#1d1418" fillRule="evenodd" />{talking && <ellipse className="film-talk" style={{ transformOrigin: '150px 206px' }} cx="150" cy="206" rx="12" ry="8" fill="#7d2337" />}<path d="M104 122l34 14M196 122l-34 14" stroke="#1a1216" strokeWidth="9" strokeLinecap="round" /></>,
    // Khan dau riu
    front: (c) => <><SideHair c={c} /><path d="M88 118Q86 54 150 52t62 66q-62-28-124 0Z" fill="#c2272d" /><path d="M94 96q56-26 112 0" stroke="#ffb35a" strokeWidth="4" fill="none" strokeDasharray="3 10" strokeLinecap="round" /><path d="M92 100q-30-34-46-22 4 26 40 34ZM92 104q-40 0-42 20 22 12 42-8Z" fill="#a01c26" /></>
  },
  'lv-ngu': {
    man: true, wear: 'baba', coat: ['#8a6a4e', '#54402f'], trim: '#c9a77a', skin: ['#dba680', '#b47a56'], brow: '#eef0f2', eye: '#4a3422', blush: '#e0704a', hair: '#e8ebf0', back: () => <NonLa />,
    extra: () => <path d="M96 270q-10 60 14 104M204 270q10 60-14 104" stroke="#c23a3a" strokeWidth="17" fill="none" strokeDasharray="9 7" />,
    over: () => <><Wrinkles /><GreyBeard /><Mustache /></>, front: (c) => <><SideHair c={c} /><NonFront /></>
  },
  'lv-ba': {
    wear: 'baba', coat: ['#9a6fb0', '#5b3a74'], trim: '#d9b8e6', skin: ['#f3cfae', '#d29f7c'], brow: '#dfe3e8', eye: '#4a3422', lip: '#b8283a', hair: '#e9ebf1', back: (c) => <><circle cx="150" cy="66" r="26" fill={c} /><path d="M150 72c-50 0-64 40-60 92l10 40h100l10-40c4-52-10-92-60-92Z" fill={c} /></>,
    over: Wrinkles, front: (c) => <><PartHair c={c} /><path d="M118 78q-14 30-18 60M182 78q14 30 18 60" stroke="#c3c8d4" strokeWidth="3" fill="none" /></>,
    // Khan ran
    extra: () => <g><path d="M88 268q62 40 124 0l8 26q-70 48-140 0Z" fill="#fff" /><path d="M190 290l34 92-32 8-20-88Z" fill="#fff" /><g stroke="#26222e" strokeWidth="5"><path d="M86 278q64 40 128 0M82 290q68 46 136 0" fill="none" />{range(9).map((i) => <path key={i} d={`M${92 + i * 14} ${272 + 18 - Math.abs(i - 4) * 4}l2 22`} />)}<path d="M182 312l28-8M188 336l30-8M194 360l28-8M200 300l22 82M188 304l20 82" /></g></g>
  },
  'lv-ong': {
    man: true, wear: 'quan', plain: true, coat: ['#fffbe8', '#e0c98a'], trim: '#58a88a', skin: ['#ffe2c8', '#f0b490'], brow: '#fff', eye: '#6a4a34', hair: '#fbfbff', Hold: Medicine, glow: '#c8fff0',
    back: (c) => <path d="M150 66c-56 0-70 44-64 100 4 46-8 90-14 140h156c-6-50-18-94-14-140 6-56-8-100-64-100Z" fill={c} />,
    over: () => <><GreyBeard long c="#fff" /><Mustache c="#fff" /></>, front: (c) => <><SideHair c={c} /><path d="M90 116Q92 68 150 66t60 50q-60-26-120 0Z" fill={c} /><ellipse cx="150" cy="46" rx="22" ry="24" fill={c} /><path d="M126 62h48" stroke="#58a88a" strokeWidth="9" strokeLinecap="round" /><path d="M116 50l70-12" stroke="#a5703c" strokeWidth="5" strokeLinecap="round" /></>
  },
  'lv-loan': {
    wear: 'ngu', coat: ['#3fb0a0', '#176a68'], trim: '#ffcf5a', deco: '#a8f0dc', inner: '#fff', kieng: true, lip: '#d3143c', blush: '#ff5a7a', back: bunBack, brow: '#1f1420', Hold: Fan, alwaysHold: true,
    front: (c) => <><PartHair c={c} /><path d="M108 88q42-30 84 0" fill="none" stroke={GOLD} strokeWidth="6" strokeLinecap="round" /><Flower x={118} y={60} r={17} fill="#ff4f7a" /><Flower x={150} y={46} r={15} fill="#ffcf5a" /><Flower x={182} y={60} r={17} fill="#ff4f7a" /><circle cx="172" cy="206" r="3" fill="#4a2028" /></>
  },
  'lv-dad': {
    man: true, wear: 'ngu', coat: ['#5a5f9a', '#2c2f5c'], trim: '#c9cdf0', deco: '#9aa0dc', skin: ['#f8dcc2', '#dbab86'], brow: '#b4b9c4', eye: '#4a3a2c', hair: '#b9bdc8', back: manBack,
    over: () => <><Wrinkles /><GreyBeard c="#d3d7e0" /><Mustache c="#d3d7e0" /></>, front: (c) => <><SideHair c={c} /><KhanDong c="#1f1d2c" hi="#6a6890" dark="#0e0d18" /></>
  },
  'lv-phat': {
    wear: 'quan', plain: true, coat: ['#ffffff', '#cfe0f5'], trim: '#f0c25c', glow: '#fff3b0', soft: '#7d6a58', lip: '#d0586a', back: () => <><circle cx="150" cy="146" r="112" fill="none" stroke="#ffe28a" strokeWidth="7" /><circle cx="150" cy="146" r="126" fill="none" stroke="#fff6cf" strokeWidth="3" strokeDasharray="5 13" strokeLinecap="round" /><path d="M150 34c-66 0-84 52-78 122 4 60-18 120-24 190h204c-6-70-28-130-24-190 6-70-12-122-78-122Z" fill="#f4f9ff" /></>,
    front: (c) => <><PartHair c={c} /><path d="M80 176C70 90 104 40 150 40s80 50 70 136C212 110 188 78 150 76S88 110 80 176Z" fill="#fff" /><path d="M86 150Q96 82 150 80t64 70" fill="none" stroke={GOLD} strokeWidth="4" /><path d="M150 44q-20 16-14 36 14 10 28 0 6-20-14-36Z" fill={GOLD} /><circle cx="150" cy="68" r="7" fill="#ff7d9c" /><circle cx="150" cy="122" r="4" fill="#e2314d" /></>,
    extra: () => <g><circle cx="184" cy="350" r="0" /><path d="M136 360h28l-4-24q14-6 8-18h-36q-6 12 8 18Z" fill="#eafcf4" stroke="#58b89a" strokeWidth="3" /><path d="M150 318q-2-60 40-84M152 300q14-20 34-22M150 290q-14-22-30-28" fill="none" stroke="#5fae6a" strokeWidth="5" strokeLinecap="round" /></g>
  }
}
function NonLa() {
  return <ellipse cx="150" cy="106" rx="132" ry="34" fill="#a9813f" />
}
function NonFront() {
  return <g><path d="M150-2Q178 40 284 108q-134 38-268 0Q122 40 150-2Z" fill="#eacb84" /><path d="M150-2Q178 40 284 108q-60 16-110 18Q176 50 150-2Z" fill="#c79a4e" opacity="0.55" /><g fill="none" stroke="#a9813f" strokeWidth="2.4" opacity="0.8"><path d="M124 34q26 8 52 0M96 60q54 16 108 0M62 84q88 24 176 0" />{[-90, -56, -22, 22, 56, 90].map((d) => <path key={d} d={`M150 0Q${150 + d * 0.3} 50 ${150 + d} ${118 - Math.abs(d) * 0.05}`} />)}</g><path d="M16 108q134 38 268 0" fill="none" stroke="#a9813f" strokeWidth="6" strokeLinecap="round" /></g>
}

const SHAPE = {
  ngu: 'M74 520q0-140 8-208 26-28 68-36 42 8 68 36 8 68 8 208Z', quan: 'M60 520q4-150 18-210 26-30 72-36 46 6 72 36 14 60 18 210Z',
  baba: 'M78 520q2-140 8-206 26-28 64-36 38 8 64 36 6 66 8 206Z', vest: 'M66 520q0-150 8-214 28-28 76-36 48 8 76 36 8 64 8 214Z'
}
function Coat({ id, p, hold, light, dark }) {
  const body = `url(#${id}-r)`
  if (p.wear === 'vest') return (
    <>
      <path d={SHAPE.vest} fill={`url(#${id}-s)`} /><path d="M108 352q24 16 42 2 18 14 42-2M150 300v104M132 384q18 6 36 0" fill="none" stroke={dark} strokeWidth="4" strokeLinecap="round" />
      <path d="M124 270q-40 8-52 40-8 90-8 210h60q-4-60 0-120-14-70 0-130ZM176 270q40 8 52 40 8 90 8 210h-60q4-60 0-120 14-70 0-130Z" fill={body} /><path d="M124 270q-14 60 0 130M176 270q14 60 0 130" fill="none" stroke={p.trim} strokeWidth="8" />
      {p.stripes && <g fill="#e8a84a">{[[78, 330], [74, 362], [72, 394], [196, 330], [198, 362], [200, 394]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}q14-10 30 2-14 10-30-2Z`} />)}</g>}
      <path d="M70 402q80 22 160 0v36q-80 22-160 0Z" fill={p.sash} /><path d="M128 424q-14 50-6 96h26q-12-50-4-94Z" fill={p.sash} /><path d="M72 410q78 20 156 0" stroke="#fff" strokeWidth="3" opacity="0.4" fill="none" />
    </>
  )
  if (p.wear === 'baba') return (
    <>
      <path d={SHAPE.baba} fill={body} /><path d="M122 268q28 26 56 0l8 10q-36 34-72 0Z" fill={light} /><path d="M116 272q34 34 68 0" fill="none" stroke={p.trim} strokeWidth="6" strokeLinecap="round" /><path d="M150 300v220" stroke={p.coat[1]} strokeWidth="5" />
      {[322, 354, 386, 418].map((y) => <circle key={y} cx="150" cy={y} r="5.4" fill={p.trim} />)}{[92, 166].map((x) => <path key={x} d={`M${x} 452h42v46h-42Z`} fill={p.coat[1]} opacity="0.35" stroke={p.trim} strokeWidth="2.6" />)}
    </>
  )
  if (p.wear === 'quan') return (
    <>
      <path d={SHAPE.quan} fill={body} />
      {p.plain
        ? <><path d="M122 268l28 60 28-60 12 8-40 96-40-96Z" fill="#fff" /><path d="M118 268l30 76M184 268l-52 126" stroke={p.trim} strokeWidth="12" fill="none" /></>
        : <><path d="M120 262q30 26 60 0l6 14q-36 32-72 0Z" fill="#fff" stroke={p.trim} strokeWidth="5" /><path d="M108 316h84v84h-84Z" fill="#234a86" stroke={GOLD} strokeWidth="5" /><path d="M122 384q10-20 26-12 4-34 30-40-4 20-14 28 14 0 18 12-20 20-60 12Z" fill="#fff" /><circle cx="128" cy="334" r="8" fill="#ff6b4a" /><path d="M114 390q10-8 20 0t20 0 20 0 12 0" stroke="#7fc4f0" strokeWidth="4" fill="none" /></>}
      <path d="M72 410q78 22 156 0v20q-78 22-156 0Z" fill={p.trim} />{!p.plain && [94, 122, 178, 206].map((x) => <rect key={x} x={x - 6} y="417" width="12" height="13" rx="3" fill="#fff6d0" />)}<rect x="138" y="419" width="24" height="17" rx="4" fill="#58b89a" stroke={GOLD} strokeWidth="3" />
    </>
  )
  return (
    <>
      <path d={SHAPE.ngu} fill={body} /><path d="M150 330q-22 90-16 190" stroke={p.coat[1]} strokeWidth="4" fill="none" opacity="0.5" />
      {/* Co dung, vat cheo sang nach phai, khuy cai lech */}
      <path d="M127 246q23 14 46 0l5 28q-28 18-56 0Z" fill={p.coat[0]} stroke={p.trim} strokeWidth="4" strokeLinejoin="round" /><path d="M150 256v24" stroke={p.trim} strokeWidth="3" /><path d="M150 282q22 24 62 30" fill="none" stroke={p.trim} strokeWidth="5" strokeLinecap="round" />{[[150, 272], [168, 298], [190, 308], [210, 313]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill={GOLD} />)}
      {p.deco && !hold && [[118, 340, 15], [182, 352, 15], [118, 470, 17], [190, 480, 17]].map(([x, y, r]) => <Medal key={`${x}${y}`} x={x} y={y} r={r} fill={p.deco} />)}
      {p.kieng && <Kieng />}
    </>
  )
}

function Nam({ name, mood, talking, play }) {
  const p = WHO[name]
  const id = name
  const [light, dark] = p.skin ?? ['#ffe9da', '#f8cbb2']
  const hair = p.hair ?? INK
  const hold = (play || p.alwaysHold) && p.Hold
  const tied = hold && p.tied
  const wide = p.wear === 'quan' ? 66 : 48
  const bare = p.wear === 'vest'
  const arm = tied ? 'M88 312Q60 360 74 410 84 440 104 450' : hold ? 'M88 312Q46 346 62 374 84 390 116 354' : 'M88 312Q50 372 64 418 84 446 132 436'
  const s = p.small ?? 1
  const [hx, hy] = p.high ? [104, 330] : [106, 344]
  const hands = (
    <g fill={light} stroke={dark} strokeWidth="2">{(tied ? [[108, 454], [192, 454]] : hold ? [[hx, hy], [300 - hx, hy]] : [[141, 440], [160, 442]]).map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="14" ry="13" />)}</g>
  )
  return (
    <g transform={`translate(${150 - 150 * s} ${520 - 520 * s}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-r`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.coat[0]} /><stop offset="1" stopColor={p.coat[1]} /></linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={light} /><stop offset="1" stopColor={dark} /></linearGradient>
        {p.glow && <Glow id={`${id}-g`} color={p.glow} />}<Glow id="lv-med" color="#c8fff0" />
      </defs>
      {p.glow && <circle cx="150" cy="210" r="240" fill={`url(#${id}-g)`} className="film-glow" />}
      {p.back(hair)}
      <path d="M130 222h40v56q-20 18-40 0Z" fill={dark} />
      <Coat id={id} p={p} hold={hold} light={light} dark={dark} />
      {p.extra?.({ mood, play })}
      {[1, -1].map((k) => (
        <g key={k} transform={k < 0 ? 'matrix(-1 0 0 1 300 0)' : undefined} fill="none" strokeLinejoin="round">
          <path d={arm} stroke={bare ? dark : p.coat[1]} strokeWidth={wide + 6} strokeLinecap={bare ? 'round' : 'butt'} /><path d={arm} stroke={bare ? light : `url(#${id}-r)`} strokeWidth={wide - 1} strokeLinecap={bare ? 'round' : 'butt'} />
          {!bare && <circle cx="90" cy="312" r={wide / 2} fill={p.coat[0]} opacity="0.5" />}
          {bare ? <path d={hold ? 'M96 338l22 30' : 'M112 412l4 50'} stroke={p.trim} strokeWidth="11" /> : <path d={tied ? 'M86 462l24-20' : hold ? 'M100 332l26 32' : 'M128 412l6 48'} stroke={p.trim} strokeWidth="8" strokeLinecap="round" />}
        </g>
      ))}
      {hold && <p.Hold />}{hands}
      {p.man && <g fill={dark}><ellipse cx="95" cy="162" rx="9" ry="14" /><ellipse cx="205" cy="162" rx="9" ry="14" /></g>}
      <path d="M96 146c0-44 24-64 54-64s54 20 54 64c0 52-26 90-54 90s-54-38-54-90Z" fill={`url(#${id}-s)`} />
      <Face id={id} mood={mood} talking={talking} eye={p.eye ?? '#5b3524'} brow={p.brow ?? p.soft ?? INK} lip={p.lip ?? (p.man ? '#b3594c' : '#d8304c')} blush={p.blush} />
      {p.over?.({ mood, talking })}
      {p.front(hair)}
      {!p.man && <g fill={GOLD}><circle cx="96" cy="188" r="4.5" /><circle cx="204" cy="188" r="4.5" /></g>}
    </g>
  )
}

/* ---------- Con vat ---------- */
const Eyes = ({ y, d, r, mood }) => [-d, d].map((k) => mood === 'happy'
  ? <path key={k} d={`M${150 + k - r} ${y + 5}q${r}-${r * 1.5} ${r * 2} 0`} fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
  : <g key={k} className="film-blink" style={{ transformOrigin: `${150 + k}px ${y}px` }}><circle cx={150 + k} cy={y} r={mood === 'shock' ? r * 1.2 : r} fill="#fff" /><circle cx={150 + k} cy={y} r={mood === 'shock' ? r * 0.5 : r * 0.7} fill={INK} /><circle cx={154 + k} cy={y - 5} r={r * 0.24} fill="#fff" /></g>)
const Muzzle = ({ y, mood, talking }) => <><path d={mood === 'sad' ? `M130 ${y + 12}q20-16 40 0` : `M124 ${y}q13 16 26 2 13 14 26-2`} fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />{(talking || mood === 'shock') && <ellipse className={talking ? 'film-talk' : ''} style={{ transformOrigin: `150px ${y + 12}px` }} cx="150" cy={y + 14} rx="15" ry="13" fill="#8a2438" />}</>

function Tiger({ mood, talking }) {
  return (
    <>
      <defs><linearGradient id="lv-tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffbd55" /><stop offset="1" stopColor="#ef7f28" /></linearGradient></defs>
      <path className="film-sway" style={{ transformOrigin: '230px 460px' }} d="M222 470q70 0 58-74-6-34 14-52" fill="none" stroke="#ef8a30" strokeWidth="28" strokeLinecap="round" /><path d="M280 420l-26 2M284 384l-26 4" stroke={INK} strokeWidth="9" strokeLinecap="round" />
      <path d="M62 520q-6-140 32-196 56-44 112 0 38 56 32 196Z" fill="url(#lv-tg)" /><path d="M150 320c-40 0-50 50-46 200h92c4-150-6-200-46-200Z" fill="#fff3dc" />
      <g fill={INK}>{[350, 392, 434].map((y) => <g key={y}><path d={`M74 ${y}q20-2 32 14-22 2-34-4Z`} /><path d={`M226 ${y}q-20-2-32 14 22 2 34-4Z`} /></g>)}</g>
      {[106, 194].map((x) => <g key={x}><path d={`M${x - 30} 520v-40q0-24 30-24t30 24v40Z`} fill="#ffb04a" /><ellipse cx={x} cy="498" rx="33" ry="22" fill="#fff3dc" /><path d={`M${x - 11} 506v-14M${x + 11} 506v-14`} stroke="#c98a5a" strokeWidth="3.4" strokeLinecap="round" /></g>)}
      {[72, 228].map((x) => <g key={x}><circle cx={x} cy="106" r="33" fill="#ef8a30" /><circle cx={x} cy="110" r="18" fill="#ffd9c4" /></g>)}
      <path d="M150 84c-70 0-98 46-96 100 2 28-14 34-16 52 20 0 26 8 36 24 20 32 46 44 76 44s56-12 76-44c10-16 16-24 36-24-2-18-14-24-16-52 2-54-26-100-96-100Z" fill="url(#lv-tg)" />
      <path d="M150 208c-46 0-68 22-68 48s30 48 68 48 68-22 68-48-22-48-68-48Z" fill="#fff3dc" />{[-40, 40].map((d) => <ellipse key={d} cx={150 + d} cy="148" rx="22" ry="12" fill="#fff3dc" />)}
      <g fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round"><path d="M128 104h44M134 122h32M150 98v42M60 190l28 6M62 216l26-2M240 190l-28 6M238 216l-26-2" /></g>
      <Eyes y={180} d={42} r={19} mood={mood} /><path d="M132 218q18-10 36 0-4 18-18 20-14-2-18-20Z" fill="#ff7d7d" /><path d="M150 238v12" stroke={INK} strokeWidth="5" /><Muzzle y={250} mood={mood} talking={talking} />
      <g stroke="#b08a6a" strokeWidth="2.6" strokeLinecap="round"><path d="M88 244l-46-8M88 256l-46 6M212 244l46-8M212 256l46 6" /></g><g fill="#ff7d7d" opacity="0.4"><circle cx="86" cy="222" r="13" /><circle cx="214" cy="222" r="13" /></g>
    </>
  )
}

// Giao long nho cho Van Tien tren lung
function Dragon({ mood, talking }) {
  return (
    <>
      <defs><linearGradient id="lv-dr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7af0d0" /><stop offset="1" stopColor="#1f9aa0" /></linearGradient><Glow id="lv-drg" color="#b8fff0" /></defs>
      <circle cx="150" cy="240" r="220" fill="url(#lv-drg)" className="film-glow" opacity="0.8" />
      <path d="M104 220Q84 372 172 372T286 430" fill="none" stroke="#136a78" strokeWidth="82" strokeLinecap="round" /><path d="M104 220Q84 372 172 372T286 430" fill="none" stroke="url(#lv-dr)" strokeWidth="72" strokeLinecap="round" /><path d="M118 250Q108 346 178 352" fill="none" stroke="#eafff2" strokeWidth="22" strokeDasharray="9 6" opacity="0.8" />
      {/* Van Tien nam yen tren lung */}
      <g transform="translate(214 318) rotate(4)"><path d="M-66 14q0-34 34-32h72q32 4 34 32-70 18-140 0Z" fill="#f3efe4" stroke="#c2b7a0" strokeWidth="3" /><ellipse cx="-72" cy="-10" rx="21" ry="23" fill="#ffe0c8" /><path d="M-94-12q-2-26 24-26t24 24q-24-14-48 2Z" fill="#fffdf5" stroke="#cfc4ac" strokeWidth="2" /><path d="M-93-12h42v10h-42Z" fill="#fff" stroke="#cdbf9f" strokeWidth="2" /><path d="M-76 5q5 4 10 0" stroke="#b3594c" strokeWidth="3" fill="none" strokeLinecap="round" /></g>
      <g transform="translate(-8 14) scale(0.8)"><g className="film-sway" style={{ transformOrigin: '150px 280px' }}>
        <path d="M96 100Q70 60 84 22q14 14 20 34l18-26q8 36-6 66ZM204 100q26-40 12-78-14 14-20 34l-18-26q-8 36 6 66Z" fill="#ffcf5a" stroke="#d98f2a" strokeWidth="3" />
        <path d="M76 170q-40-10-52-44 32-4 60 12ZM224 170q40-10 52-44-32-4-60 12Z" fill="#ffb84a" /><path d="M150 84c-60 0-84 40-78 92 6 60 40 116 78 116s72-56 78-116c6-52-18-92-78-92Z" fill="url(#lv-dr)" />
        <path d="M150 206c-44 0-60 20-56 42 6 28 30 44 56 44s50-16 56-44c4-22-12-42-56-42Z" fill="#eafff2" />{[134, 166].map((x) => <circle key={x} cx={x} cy="224" r="4.5" fill="#136a78" />)}<path d="M108 126q16-16 32-2M192 126q-16-16-32-2" fill="none" stroke="#ffb84a" strokeWidth="11" strokeLinecap="round" />
        <Eyes y={166} d={34} r={19} mood={mood} /><Muzzle y={248} mood={mood} talking={talking} /><g fill="none" stroke="#ffb84a" strokeWidth="6" strokeLinecap="round"><path className="film-sway" style={{ transformOrigin: '100px 230px' }} d="M100 230q-50-6-70 34" /><path className="film-sway" style={{ transformOrigin: '200px 230px' }} d="M200 230q50-6 70 34" /></g><g fill="#ff8d9c" opacity="0.5"><circle cx="92" cy="204" r="13" /><circle cx="208" cy="204" r="13" /></g>
      </g></g>
      <g fill="#6fd0e6" opacity="0.85"><path className="film-drift" d="M-60 480q40-28 80 0t80 0 80 0 80 0 80 0v70H-60Z" /></g><g fill="#dffaff">{[[30, 330, 8], [270, 230, 7], [22, 210, 5], [284, 470, 8]].map(([x, y, r], i) => <circle key={x} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={x} cy={y} r={r} />)}</g>
    </>
  )
}

const human = (name) => ({ Art: (q) => <Nam name={name} {...q} /> })
export const people = { ...Object.fromEntries(Object.keys(WHO).map((k) => [k, human(k)])), 'lv-cop': { Art: Tiger }, 'lv-long': { Art: Dragon } }

/* ---------- Cay coi Nam Bo ---------- */
const FROND = 'M0 0Q40-34 92 12l-15-4 4 13-15-9 1 13-14-12-2 13-12-13-4 11-10-14-6 7-8-10Z'
const Coco = ({ x, y, h = 260, s = 1, c = '#4f9a4c', c2 = '#7cc05a', trunk = '#8a6442', lean = 0, wait = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M-9 ${h}Q${lean - 14} ${h / 2} ${lean - 5} 0h10Q${lean + 6} ${h / 2} 11 ${h}Z`} fill={trunk} /><g stroke="#000" strokeWidth="2" opacity="0.18">{range(Math.floor(h / 22)).map((i) => <path key={i} d={`M${lean * (1 - i / (h / 22)) - 8} ${14 + i * 22}h16`} />)}</g>
    <g transform={`translate(${lean} 0) scale(${s})`}><g className="film-sway" style={{ transformOrigin: '0 0', animationDelay: `${-wait}s` }}>{[-74, -42, -12, 20, 50].map((a, i) => <g key={a}><path d={FROND} fill={i % 2 ? c : c2} transform={`rotate(${a})`} /><path d={FROND} fill={i % 2 ? c2 : c} transform={`scale(-1 1) rotate(${a})`} /></g>)}</g>{[[-8, 8], [7, 9], [0, 15]].map(([a, b]) => <circle key={a} cx={a} cy={b} r="8" fill="#a9b84a" />)}</g>
  </g>
)
const Nipa = ({ x, y, s = 1, c = '#3f8a56', c2 = '#5fae62' }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[-50, -26, -4, 20, 44].map((a, i) => <path key={a} className="film-sway" style={{ transformOrigin: '0 0', animationDelay: `${-i * 0.7}s` }} d="M0 0Q-16-60 6-128q12 60-2 128Z" fill={i % 2 ? c : c2} transform={`rotate(${a})`} />)}</g>
const Bush = ({ x, y, s = 1, c, dot }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 24q-14-30 16-38 6-30 38-24 24-18 42 8 32 0 26 30 14 10 4 24Z" fill={c} />{dot && [[-34, 0], [-8, -20], [18, -6], [40, 6], [-10, 8]].map(([a, b], i) => <Flower key={a} x={a} y={b} r={7} fill={dot[i % dot.length]} />)}</g>

/* ---------- Boi canh ---------- */
// Xe kieu cua Nguyet Nga
const Carriage = ({ x, y, night }) => (
  <g transform={`translate(${x} ${y})`}><path d="M-62 0h124v12h-124Z" fill="#6b2f22" /><path d="M-46 0v-66h92V0Z" fill={night ? '#8a2c44' : '#d8404a'} /><path d="M-34-56h30v46h-30ZM4-56h30v46H4Z" fill={night ? '#ffd27a' : '#ffe9b8'} /><path d="M-34-56q4 26-6 46h16q8-26 6-46ZM34-56q-4 26 6 46H24q-8-26-6-46Z" fill="#ff9db4" /><path d="M-62-64Q-30-74-20-96h40q10 22 40 32-10 8-20 4H-42q-12 4-20-4Z" fill={night ? '#3a2a5a' : '#8c4a2c'} /><path d="M-60-64q30 6 60 5t60-5" stroke={GOLD} strokeWidth="4" fill="none" /><circle cy="-100" r="6" fill={GOLD} />{[-42, 42].map((k) => <path key={k} d={`M${k}-58v20`} stroke="#e2314d" strokeWidth="5" strokeLinecap="round" />)}
    {[-34, 34].map((k) => <g key={k}><circle cx={k} cy="22" r="22" fill="none" stroke="#5b2f20" strokeWidth="7" /><path d={`M${k - 20} 22h40M${k} 2v40M${k - 14} 8l28 28M${k + 14} 8l-28 28`} stroke="#8a5434" strokeWidth="3.4" /><circle cx={k} cy="22" r="5" fill={GOLD} /></g>)}<path d="M62 6h42" stroke="#6b2f22" strokeWidth="7" strokeLinecap="round" /></g>
)
function Road({ night }) {
  const c = night ? { s: ['#0c1440', '#2b3a7a', '#5a6cab'], far: '#26386e', mid: '#1c3358', near: '#142a44', path: '#4a5684', f1: '#1e4a52', f2: '#2c6260', tr: '#1a2038' } : { s: ['#58b4ea', '#bfe8f2', '#fff1cc'], far: '#a7d6c4', mid: '#79bd77', near: '#4f9a4c', path: '#e9c890', f1: '#3f8f45', f2: '#74bd55', tr: '#8a6442' }
  return (
    <>
      <defs><Grad id="lv-r" stops={[[0, c.s[0]], [0.4, c.s[1]], [0.66, c.s[2]]]} /><Glow id="lv-rs" color={night ? '#dfe8ff' : '#fff6c4'} /></defs>
      <rect width="400" height="720" fill="url(#lv-r)" />{night ? <><Stars n={46} h={320} /><Moon x={268} y={150} r={28} id="lv-rs" /></> : <><circle cx="268" cy="140" r="120" fill="url(#lv-rs)" className="film-glow" /><circle cx="268" cy="140" r="28" fill="#fffbe0" /><Birds /></>}
      <g className="film-drift"><Cloud x={60} y={180} o={night ? 0.14 : 0.85} /><Cloud x={230} y={246} s={0.8} o={night ? 0.12 : 0.7} /></g>
      <path d="M0 372q50-60 104-34 44-50 100-6 60-44 104-4 50-26 92 14v150H0Z" fill={c.far} /><Mist y={384} o={night ? 0.12 : 0.4} />
      {[[36, 330, 0.55], [126, 350, 0.42], [292, 344, 0.46], [364, 322, 0.6]].map(([x, y, s], i) => <Coco key={x} x={x} y={y} h={120} s={s} c={c.f1} c2={c.f2} trunk={c.tr} lean={i % 2 ? 6 : -6} wait={i} />)}
      <path d="M0 420q100-34 200-8t200-10v150H0Z" fill={c.mid} /><path d="M0 468q120-28 400-4v256H0Z" fill={c.near} /><path d="M216 424q-10 26-60 58-80 60-96 238h270q-4-150-54-222-34-46-32-74Z" fill={c.path} /><path d="M222 430q-6 40-50 84-50 60-58 206M240 430q6 40 36 76 34 60 40 214" fill="none" stroke={night ? '#6a78a8' : '#f8e2b4'} strokeWidth="5" opacity="0.7" />
      <Carriage x={196} y={478} night={night} />
      <g fill={c.f1}>{range(16).map((i) => <path key={i} d={`M${(i * 53) % 400} ${540 + ((i * 29) % 40)}q4-20 8-24 0 12 4 24 6-14 12-16-4 10-6 18Z`} />)}</g>
      <Coco x={26} y={176} h={400} s={1.25} c={c.f1} c2={c.f2} trunk={c.tr} lean={16} /><Coco x={382} y={216} h={360} s={1.12} c={c.f1} c2={c.f2} trunk={c.tr} lean={-14} wait={2} /><Bush x={34} y={566} s={1.1} c={c.f1} dot={night ? null : ['#ffd23c', '#ff8fb0']} /><Bush x={376} y={570} s={1.1} c={c.f1} dot={night ? null : ['#fff', '#ff8fb0']} />
      {night && <g fill="#f5ff9a">{range(10).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={40 + ((i * 83) % 330)} cy={400 + ((i * 41) % 130)} r="2.8" />)}</g>}
    </>
  )
}

const Stalk = ({ x, w = 13, c, c2, wait = 0, lean = 0 }) => <g className="film-sway" style={{ transformOrigin: `${x}px 560px`, animationDuration: '8s', animationDelay: `${-wait}s` }}><path d={`M${x} 580Q${x + lean} 300 ${x + lean * 2} -10`} fill="none" stroke={c} strokeWidth={w} /><path d={`M${x} 580Q${x + lean} 300 ${x + lean * 2} -10`} fill="none" stroke={c2} strokeWidth={w * 0.36} strokeDasharray="52 5" />{range(5).map((i) => <g key={i} transform={`translate(${x + lean * (1.9 - i * 0.3)} ${30 + i * 74}) scale(${i % 2 ? -1 : 1} 1)`} fill={i % 2 ? c : c2}><path d="M0 0Q30-16 62 6 28 14 0 0Z" /><path d="M0 0Q26 6 44 36 14 28 0 0Z" /></g>)}</g>
function Forest({ night }) {
  const c = night ? { s: ['#0a1638', '#1f4468', '#3f7a86'], far: '#1c4a5e', mid: '#163a4c', near: '#10293a', b: '#1f5a58', b2: '#3a8a78', path: '#3a5a70' } : { s: ['#bfeef0', '#e6f8c8', '#fff6cc'], far: '#a9d89a', mid: '#7fc07a', near: '#55994f', b: '#4c9a4a', b2: '#a4d86a', path: '#ecd29c' }
  return (
    <>
      <defs><Grad id="lv-fo" stops={[[0, c.s[0]], [0.4, c.s[1]], [0.7, c.s[2]]]} /><Glow id="lv-fos" color={night ? '#d8f0ff' : '#fffbd0'} /><Grad id="lv-fob" stops={[[0, '#fffbd0', night ? 0.16 : 0.6], [1, '#fffbd0', 0]]} /></defs>
      <rect width="400" height="720" fill="url(#lv-fo)" />{night ? <><Stars n={36} h={260} /><Moon x={216} y={170} r={30} id="lv-fos" /></> : <circle cx="216" cy="200" r="170" fill="url(#lv-fos)" className="film-glow" />}
      <g opacity={night ? 0.5 : 0.45}>{range(9).map((i) => <Stalk key={i} x={30 + i * 43} w={6} c={c.far} c2={c.far} lean={i % 2 ? 5 : -5} wait={i} />)}</g><path d="M0 420q60-60 130-30t140-10 130 20v100H0Z" fill={c.far} />
      {/* Ngoi mieu nho giua rung */}
      <g transform="translate(200 452)"><path d="M-40-4h80v-52h-80Z" fill={night ? '#5a5a7a' : '#f3dcae'} /><path d="M-16-4v-36q16-16 32 0v36Z" fill={night ? '#ffcf7a' : '#7a2f26'} /><path d="M-60-52Q-34-62-26-84h52q8 22 34 32-12 8-24 2h-72q-12 6-24-2Z" fill={night ? '#6a3040' : '#c2502f'} /><path d="M-28-86h56" stroke={GOLD} strokeWidth="6" strokeLinecap="round" /><path d="M-52-4h104v10h-104Z" fill={night ? '#4a4a68' : '#c9b596'} /></g>
      <path d="M0 456q100-24 200-4t200-10v278H0Z" fill={c.mid} /><path d="M176 458h48q6 50 70 110t80 152H20q20-90 90-152t66-110Z" fill={c.path} /><path className="film-glow" d="M150 0h70l-60 560H20ZM280 0h40l40 560h-90Z" fill="url(#lv-fob)" />
      {[[70, 12, 8, 0], [120, 9, -4, 2], [292, 9, 5, 1], [338, 12, -8, 3]].map(([x, w, l, t]) => <Stalk key={x} x={x} w={w} c={c.b} c2={c.b2} lean={l} wait={t} />)}<path d="M0 530q90-26 170 10l-60 180H0ZM400 524q-90-20-170 14l70 182h100Z" fill={c.near} />
      <Stalk x={12} w={19} c={c.b} c2={c.b2} lean={10} wait={1.4} /><Stalk x={390} w={19} c={c.b} c2={c.b2} lean={-10} wait={2.6} /><Bush x={44} y={562} c={c.b} dot={night ? null : ['#fff', '#ffd23c']} /><Bush x={360} y={562} c={c.b} dot={night ? null : ['#ff9fc0', '#fff']} />
      <g fill={night ? '#f5ff9a' : '#fff'}>{range(10).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={40 + ((i * 83) % 330)} cy={300 + ((i * 41) % 210)} r="2.8" />)}</g>
    </>
  )
}

const TileRoof = ({ x, y, w, h, fill = '#b8472f', edge = '#f0a05a' }) => <g><path d={`M${x - 34} ${y + 2}q-14-6-18-20 24 6 44-6L${x + 26} ${y - h}h${w - 52}l${34} ${h - 24}q20 12 44 6-4 14-18 20Z`} fill={fill} /><g stroke="#000" strokeWidth="1.6" opacity="0.18">{range(Math.floor(w / 15)).map((i) => <path key={i} d={`M${x + 8 + i * 15} ${y - 2}L${x + 32 + (i * (w - 64)) / (w / 15)} ${y - h + 6}`} />)}</g><path d={`M${x + 20} ${y - h}h${w - 40}`} stroke={edge} strokeWidth="8" strokeLinecap="round" /><path d={`M${x - 40} ${y}h${w + 80}`} stroke={edge} strokeWidth="5" strokeLinecap="round" /></g>
function School() {
  return (
    <>
      <defs><Grad id="lv-sc" stops={[[0, '#6fa8e8'], [0.45, '#ffd9b0'], [0.7, '#ffeccc']]} /><Glow id="lv-scs" color="#fff2c0" /></defs>
      <rect width="400" height="720" fill="url(#lv-sc)" /><circle cx="200" cy="230" r="190" fill="url(#lv-scs)" className="film-glow" /><g className="film-drift"><Cloud x={30} y={130} o={0.8} /><Cloud x={260} y={170} s={0.9} o={0.7} /></g><Birds />
      <path d="M0 370q80-50 160-16t240-14v110H0Z" fill="#b8cf9a" /><Coco x={60} y={262} h={150} s={0.7} c="#6fa05a" c2="#8fbf6a" /><Coco x={346} y={252} h={160} s={0.74} c="#6fa05a" c2="#8fbf6a" wait={2} />
      {/* Cong truong thi */}
      <path d="M84 300h232v150H84Z" fill="#f3dcae" />{[84, 142, 244, 302].map((x) => <path key={x} d={`M${x} 296h16v156h-16Z`} fill="#a5352c" />)}<path d="M162 342h78v108h-78Z" fill="#5a2a22" /><path d="M162 342h78v108h-78Z" fill="url(#lv-scs)" opacity="0.4" /><TileRoof x={78} y={300} w={244} h={54} /><path d="M140 214h120v32H140Z" fill="#f3dcae" /><TileRoof x={134} y={216} w={132} h={38} /><circle cx="200" cy="172" r="10" fill={GOLD} /><path d="M176 176q-20-4-26-20M224 176q20-4 26-20" stroke={GOLD} strokeWidth="6" fill="none" strokeLinecap="round" />
      <g><rect x="160" y="308" width="80" height="28" rx="3" fill="#8f1d2c" stroke={GOLD} strokeWidth="3" /><text x="200" y="330" textAnchor="middle" fontSize="21" fill="#ffe9a8" lang="zh-CN">考场</text></g>
      {[[40, 270, '#d8362f'], [360, 270, '#3f7ac0']].map(([x, y, f], i) => <g key={x}><path d={`M${x} ${y - 6}v230`} stroke="#7a4a2a" strokeWidth="6" strokeLinecap="round" /><path className="film-sway" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${-i}s` }} d={`M${x} ${y}h${i ? -46 : 46}l-6 40 6 46h${i ? 46 : -46}Z`} fill={f} stroke={GOLD} strokeWidth="3" /></g>)}
      <path d="M0 448q200-20 400 0v272H0Z" fill="#e3c58c" /><path d="M170 446h60l90 274H80Z" fill="#f6e2b8" />
      {/* Leu chong cua thi sinh */}
      {[[52, 500, 1], [136, 474, 0.6], [264, 474, 0.6], [348, 500, 1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-48 46L0-40l48 86Z" fill="#c99a52" /><path d="M-26 46Q0-6 26 46Z" fill="#5b3a2a" /><g stroke="#8a6430" strokeWidth="2.6"><path d="M0-40L-34 46M0-40L34 46M-18-8h36M-30 14h60" fill="none" /></g><path d="M-20 34h40v8h-40Z" fill="#a8703c" /><path d="M-10 28h20v6h-20Z" fill="#fff" /></g>)}
      <path d="M0 566q200-20 400 0v154H0Z" fill="#c9a468" />
    </>
  )
}

function RoomScene({ night }) {
  const w = night ? ['#22204e', '#4a3568'] : ['#f3dcb4', '#e6bd84']
  const wood = night ? '#4a2a3e' : '#8a4a2a'
  return (
    <>
      <defs><Grad id="lv-rm" stops={[[0, w[0]], [1, w[1]]]} /><Grad id="lv-rf" stops={night ? [[0, '#3a2440'], [1, '#170f24']] : [[0, '#a8623a'], [1, '#5f3222']]} /><Grad id="lv-rk" stops={night ? [[0, '#0f1a52'], [1, '#5a6cb8']] : [[0, '#8fd6f2'], [1, '#eafbe0']]} /><Glow id="lv-rl" color="#ffc267" /><Glow id="lv-rmn" color="#fff2c0" /></defs>
      <rect width="400" height="720" fill="url(#lv-rm)" /><path d="M0 60h400v18H0Z" fill={wood} /><path d="M0 92h400" stroke={wood} strokeWidth="5" />
      {/* Cua so nhin ra vuon */}
      <path d="M96 130h208v220H96Z" fill="url(#lv-rk)" />{night ? <g><g fill="#fff">{range(12).map((i) => <circle key={i} className="film-twinkle" style={{ animationDelay: `${-i * 0.4}s` }} cx={108 + ((i * 47) % 184)} cy={142 + ((i * 31) % 100)} r="1.8" />)}</g><Moon x={228} y={190} r={26} id="lv-rmn" /></g> : <circle cx="246" cy="180" r="22" fill="#fffbe0" />}
      <path d="M96 304q60-40 110-14t98-10v70H96Z" fill={night ? '#1f3a5c' : '#8fc77c'} /><g className="film-sway" style={{ transformOrigin: '120px 350px' }}><path d="M126 350q-10-90 14-170M112 350q-8-60-4-120" stroke={night ? '#2f6258' : '#5fa04c'} strokeWidth="6" fill="none" />{[[138, 200, 20], [132, 236, -160], [128, 262, 10], [110, 250, -150], [108, 290, 20]].map(([x, y, a]) => <path key={y} d="M0 0q22-12 44 4-24 8-44-4Z" transform={`translate(${x} ${y}) rotate(${a})`} fill={night ? '#3a7a68' : '#74b85a'} />)}</g>
      <path d="M96 130h208v220H96Z" fill="none" stroke={wood} strokeWidth="13" /><path d="M200 130v220M96 206h208" stroke={wood} strokeWidth="6" /><path d="M82 356h236" stroke={night ? '#6a3f56' : '#b56b3c'} strokeWidth="12" strokeLinecap="round" />
      {[34, 366].map((x) => <g key={x}><path d={`M${x - 34} 78q26 160 2 330h64q-24-170 2-330Z`} className="film-sway" style={{ transformOrigin: `${x}px 78px` }} fill={night ? '#8a3f72' : '#f28fae'} opacity="0.9" /><path d={`M${x - 30} 270q30 14 60 0`} stroke={GOLD} strokeWidth="7" fill="none" /></g>)}
      <path d="M0 470h400v250H0Z" fill="url(#lv-rf)" /><g stroke="#000" strokeWidth="2.4" opacity="0.15"><path d="M0 500h400M0 540h400M80 470L20 720M200 470v250M320 470l60 250" /></g>
      {/* Ban viet, but nghien, den dau */}
      <path d="M70 412h260" stroke={wood} strokeWidth="18" strokeLinecap="round" /><path d="M92 420v110M308 420v110" stroke={wood} strokeWidth="14" /><path d="M92 446q108 24 216 0" stroke={wood} strokeWidth="6" fill="none" /><path d="M108 396h52v8h-52Z" fill="#fff" /><path d="M100 402h52v5h-52Z" fill="#d8e4f0" />
      <path d="M174 402v-30h26v30Z" fill="#4f8fc0" /><path d="M180 372l-8-34M188 372l2-40M194 372l12-30" stroke="#7a4a2a" strokeWidth="4" strokeLinecap="round" /><path d="M172 340q-6-10 0-18 5 8 0 18ZM190 334q-6-10 0-18 6 8 0 18ZM207 342q0-12 8-16 2 10-8 16Z" fill="#2a1b22" />
      <circle cx="278" cy="364" r={night ? 170 : 50} fill="url(#lv-rl)" opacity={night ? 0.75 : 0.4} className="film-glow" /><path d="M262 402h32l-6-14h-20Z" fill="#b9812a" /><path d="M264 386q14 8 28 0l-6-10h-16Z" fill={GOLD} /><path className="film-talk" style={{ transformOrigin: '278px 376px' }} d="M278 348q12 16 0 28-12-12 0-28Z" fill="#ffd45a" />
    </>
  )
}

const Sampan = ({ x, y, s = 1 }) => <g className="film-boat"><g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 0q-22-10-34-28 60 18 154 18t154-18q-12 18-34 28-20 36-60 36H-60Q-100 36-120 0Z" fill="#4a2c24" /><path d="M-150-24q60 16 150 16t150-16" stroke="#a8703c" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M-62-10v-26q0-44 62-44t62 44v26Z" fill="#a37a3e" /><path d="M-46-10v-22q0-34 46-34t46 34v22Z" fill="#3a2220" /><path d="M-46-10v-22q0-34 46-34t46 34v22Z" fill="#ffb45a" opacity="0.35" className="film-glow" /><g stroke="#7a5626" strokeWidth="3" fill="none"><path d="M-56-40q56-46 112 0M-62-24q0-4 2-10" /></g><path d="M92-14v-90" stroke="#5b3a2a" strokeWidth="5" /></g></g>
function River({ night }) {
  return (
    <>
      <defs><Grad id="lv-rv" stops={[[0, '#070d33'], [0.35, '#23307a'], [0.56, '#5f6cc0']]} /><Grad id="lv-rw" stops={[[0, '#4a5cb0'], [0.35, '#24357c'], [1, '#0a1238']]} /><Glow id="lv-rvm" color="#e6ecff" /><Glow id="s-lamp" color="#ffb25a" a={0.75} /></defs>
      <rect width="400" height="720" fill="url(#lv-rv)" /><Stars n={night ? 40 : 60} h={320} /><Moon x={200} y={190} r={44} id="lv-rvm" /><g className="film-drift"><Cloud x={10} y={240} s={1.2} fill="#8f9ae0" o={0.28} /><Cloud x={250} y={150} s={1.1} fill="#8f9ae0" o={0.22} /></g>
      <path d="M0 372q60-26 120-8t130-10 150 6v40H0Z" fill="#1c2a62" />{[[24, 300, 0.6], [70, 322, 0.44], [330, 312, 0.5], [382, 292, 0.62]].map(([x, y, s], i) => <Coco key={x} x={x} y={y} h={80} s={s} c="#16264f" c2="#22386a" trunk="#121c40" lean={i % 2 ? 6 : -6} wait={i} />)}
      <rect y="384" width="400" height="336" fill="url(#lv-rw)" /><g className="film-shimmer" stroke="#eef2ff" strokeLinecap="round" opacity="0.8">{range(15).map((i) => <path key={i} strokeWidth={2 + i * 0.25} d={`M${196 - 10 - i * 5 + ((i * 23) % 20)} ${394 + i * 13}h${22 + i * 8}`} />)}</g>
      <g className="film-shimmer" stroke="#8fa0ee" strokeWidth="3" strokeLinecap="round" opacity="0.5"><path d="M30 430h50M320 420h46M20 480h36M340 470h44M50 560h60M300 550h60" /></g>
      <Sampan x={196} y={470} s={1.05} /><g className="film-boat"><Lantern x={293} y={378} r={12} /></g><path d="M0 520q60-16 100 4t100 0 100 0 100-4v200H0Z" fill="#0d1744" opacity="0.7" />
      <Nipa x={6} y={560} s={1.3} c="#12304a" c2="#1c4660" /><Nipa x={394} y={566} s={1.3} c="#12304a" c2="#1c4660" /><Mist y={404} fill="#b8c4ff" o={0.2} />
    </>
  )
}

function Fisher() {
  return (
    <>
      <defs><Grad id="lv-fw" stops={[[0, '#4a2a26'], [0.5, '#8a4f30'], [1, '#c27a3e']]} /><Grad id="lv-fk" stops={[[0, '#2f4a90'], [0.6, '#f0a088'], [1, '#ffd9a0']]} /><Glow id="lv-ff" color="#ffb04a" /></defs>
      <rect width="400" height="720" fill="url(#lv-fw)" /><g stroke="#5f3522" strokeWidth="3" opacity="0.5">{range(27).map((i) => <path key={i} d={`M${i * 15} 90v400`} />)}</g>
      {/* Khung cua mo ra song luc rang sang */}
      <path d="M116 130h168v256H116Z" fill="url(#lv-fk)" /><circle cx="214" cy="296" r="24" fill="#fff0c0" /><path d="M116 306h168v80H116Z" fill="#7a8fc4" /><g className="film-shimmer" stroke="#fff3cf" strokeWidth="3" strokeLinecap="round"><path d="M192 316h44M184 330h58M196 344h40" /></g><path d="M130 330q14 12 40 0l-6 14h-28Z" fill="#4a2c24" /><Coco x={264} y={210} h={110} s={0.5} c="#3f5a6a" c2="#56788a" trunk="#3a3a5a" lean={-8} /><path d="M116 130h168v256H116Z" fill="none" stroke="#4a2820" strokeWidth="14" />
      <path d="M0 58h400v26H0Z" fill="#3a1f1a" /><path d="M0 84l30 14 30-14 30 14 30-14 30 14 30-14 30 14 30-14 30 14 30-14 30 14 30-14 30 14 10-6V60H0Z" fill="#a87a3e" />
      {/* Luoi, ca kho, non la treo vach */}
      <g fill="none" stroke="#e6d3ac" strokeWidth="2.2" opacity="0.85"><path d="M292 120q50 40 118 10v170q-60 40-104-20Z" />{range(6).map((i) => <path key={i} d={`M${300 + i * 20} ${136 + i * 3}q-6 70 8 ${150 - i * 4}M${296 + i} ${150 + i * 26}q50 26 110 4`} />)}</g>{[[306, 290], [340, 312], [376, 314]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#d8694a" />)}
      <path d="M14 140h90" stroke="#4a2820" strokeWidth="5" strokeLinecap="round" />{[30, 58, 86].map((x, i) => <g key={x} className="film-sway" style={{ transformOrigin: `${x}px 140px`, animationDelay: `${-i}s` }}><path d={`M${x} 140v14`} stroke="#e6d3ac" strokeWidth="2" /><path d={`M${x} 152q14 20 0 46l10 14h-20l10-14q-14-26 0-46Z`} fill="#c9d3dc" stroke="#7a8696" strokeWidth="2" /></g>)}<path d="M54 232q8 18 44 40-44 14-88 0 36-22 44-40Z" fill="#eacb84" stroke="#a9813f" strokeWidth="3" />
      <path d="M0 466h400v254H0Z" fill="#6a3f2a" /><g stroke="#4a2820" strokeWidth="3" opacity="0.6"><path d="M0 492h400M0 520h400M0 552h400" /></g>
      {/* Bep lua */}
      <circle cx="200" cy="440" r="230" fill="url(#lv-ff)" className="film-glow" opacity="0.85" /><path d="M150 490l100-14M150 476l100 16" stroke="#4a2820" strokeWidth="15" strokeLinecap="round" />
      <g className="film-talk" style={{ transformOrigin: '200px 480px', animationDuration: '1.1s' }}><path d="M200 384q44 44 26 82-10 18-26 18t-26-18q-18-38 26-82Z" fill="#ff7a2e" /><path d="M200 416q26 30 14 54-14 14-28 0-12-24 14-54Z" fill="#ffd45a" /></g><path d="M172 398h56l-6 38h-44Z" fill="#3a2a30" transform="translate(0 -50)" /><path d="M166 346q34-18 68 0" stroke="#5a4650" strokeWidth="7" fill="none" /><path d="M136 480L200 320l64 160" stroke="#4a2820" strokeWidth="7" fill="none" strokeLinecap="round" /><path d="M200 322v24" stroke="#4a2820" strokeWidth="4" />
      <g className="film-steam" fill="none" stroke="#fff" strokeWidth="5" opacity="0.6" strokeLinecap="round"><path d="M188 336q-10-20 0-38M212 336q10-20 0-40" /></g><g fill="#ffd45a">{range(8).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 1.1}s` }} cx={150 + ((i * 37) % 100)} cy={430 - ((i * 23) % 60)} r="2.6" />)}</g>
    </>
  )
}

function Cave() {
  return (
    <>
      <defs><Grad id="lv-cv" stops={[[0, '#1a2050'], [0.5, '#2e3a78'], [1, '#141a3c']]} /><Glow id="lv-cl" color="#b8e8ff" /><Grad id="lv-cb" stops={[[0, '#dff6ff', 0.75], [1, '#8fd0ff', 0]]} /></defs>
      <rect width="400" height="720" fill="url(#lv-cv)" /><path d="M0 0h400v400q-30-130-60-170t-60-110q-40-50-90-46t-90 56Q50 190 40 260T0 420Z" fill="#141938" />
      {/* Mieng hang tren cao co anh trang lot xuong */}
      <path d="M160 96q30-26 74-10 26 22 8 50-40 20-78 0-22-18-4-40Z" fill="#8fc4f0" /><circle cx="214" cy="112" r="15" fill="#fffbe0" /><circle cx="200" cy="116" r="100" fill="url(#lv-cl)" className="film-glow" /><path className="film-glow" d="M166 130h74l70 400H90Z" fill="url(#lv-cb)" /><g fill="none" stroke="#2f6a5a" strokeWidth="5" strokeLinecap="round" className="film-sway" style={{ transformOrigin: '160px 90px' }}><path d="M158 92q-8 50 4 84M236 84q14 44 2 92M182 82q2 24-4 44" /></g>
      <path d="M0 330q40-30 70 10t30 120-40 110H0ZM400 300q-50-10-70 40t-20 120 50 110h40Z" fill="#28346c" /><path d="M0 390q30-10 46 40t0 110H0ZM400 370q-34 0-46 50t10 120h36Z" fill="#3a4a8c" />
      <g fill="#28346c">{[[40, 0, 150], [84, 0, 90], [122, 0, 60], [280, 0, 70], [322, 0, 120], [364, 0, 180]].map(([x, y, h]) => <path key={x} d={`M${x - 20} ${y}h40l-14 ${h * 0.7}-6 ${h * 0.3}-8-${h * 0.35}Z`} />)}</g><g fill="#5f74c0" opacity="0.6">{[[40, 130], [364, 160], [322, 100]].map(([x, h]) => <path key={x} d={`M${x - 12} 0h10l4 ${h}Z`} />)}</g>
      <path d="M0 500q100-40 200-24t200 14v230H0Z" fill="#1c2552" /><ellipse cx="200" cy="512" rx="110" ry="20" fill="#4f7ec8" opacity="0.8" /><ellipse cx="200" cy="508" rx="70" ry="10" fill="#c8f0ff" opacity="0.7" className="film-shimmer" /><path className="film-tear" d="M200 440q-8 14 0 18 8-4 0-18Z" fill="#c8f0ff" />
      {[[56, 500, '#7af0e0'], [348, 494, '#c79bff'], [96, 520, '#c79bff'], [310, 524, '#7af0e0']].map(([x, y, f], i) => <g key={x}><circle cx={x} cy={y - 20} r="46" fill="url(#lv-cl)" opacity="0.5" className="film-glow" style={{ animationDelay: `${-i}s` }} /><path d={`M${x - 16} ${y}l8-38 10 38ZM${x - 2} ${y}l10-54 14 54Z`} fill={f} /><path d={`M${x + 8} ${y - 50}v48`} stroke="#fff" strokeWidth="2.4" opacity="0.7" /></g>)}
      <g fill="#dff6ff">{range(12).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={120 + ((i * 61) % 170)} cy={210 + ((i * 47) % 260)} r="2.4" />)}</g>
    </>
  )
}

const Lotus = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy="14" rx="44" ry="10" fill="#4f9a78" /><g fill="#ff9fc0">{[-56, -30, 30, 56].map((a) => <path key={a} d="M0 10Q-16-12 0-36 16-12 0 10Z" transform={`rotate(${a} 0 10)`} />)}</g><path d="M0 10Q-18-14 0-42 18-14 0 10Z" fill="#ffd3e2" /></g>
function GardenScene({ night }) {
  const c = night ? { s: ['#141c5a', '#6a5ab0', '#f0a8c0'], w: ['#7a7cc8', '#2f3f8a'], far: '#4a4a94', g: '#3a6a78', g2: '#2f5668' } : { s: ['#8fd0f4', '#ffe0d8', '#fff3cf'], w: ['#bfe8f0', '#5fb4cc'], far: '#b0d8c4', g: '#7cc46a', g2: '#5aa850' }
  const dots = ['#ff7da0', '#ffd23c', '#fff', '#c98be8', '#ff9a5a']
  return (
    <>
      <defs><Grad id="lv-gd" stops={[[0, c.s[0]], [0.35, c.s[1]], [0.6, c.s[2]]]} /><Grad id="lv-gw" stops={[[0, c.w[0]], [1, c.w[1]]]} /><Glow id="lv-gs" color="#fff3b8" /></defs>
      <rect width="400" height="720" fill="url(#lv-gd)" />{night && <Stars n={40} h={240} />}<circle cx="200" cy="300" r="190" fill="url(#lv-gs)" className="film-glow" />{night ? <Moon x={300} y={140} r={22} id="lv-gs" /> : <><circle cx="200" cy="290" r="34" fill="#fff8d4" /><Birds stroke="#7a5a7c" /></>}
      <g className="film-drift"><Cloud x={30} y={160} fill={night ? '#c0a8f0' : '#fff'} o={night ? 0.35 : 0.85} /><Cloud x={250} y={220} s={0.8} fill={night ? '#c0a8f0' : '#fff'} o={night ? 0.3 : 0.7} /></g>
      <path d="M0 356q70-44 140-14t130-14 130 14v50H0Z" fill={c.far} /><rect y="372" width="400" height="120" fill="url(#lv-gw)" /><g className="film-shimmer" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.75"><path d="M168 384h64M156 398h88M60 410h40M300 404h44M170 414h56M90 436h50M260 432h60" /></g><Lotus x={94} y={428} s={0.62} /><Lotus x={300} y={432} s={0.7} /><Lotus x={204} y={446} s={0.8} />
      {/* Cong hoa giay va hang rao tre */}
      <path d="M74 520V250q126-100 252 0v270" fill="none" stroke={night ? '#6a4a6a' : '#a5703c'} strokeWidth="11" /><g>{range(23).map((i) => { const a = Math.PI * (1 - i / 22); const x = 200 + 128 * Math.cos(a); const y = 262 - 72 * Math.sin(a); return <g key={i}><circle cx={x} cy={y} r={i % 2 ? 17 : 21} fill={i % 3 ? c.g : c.g2} /><Flower x={x + (i % 3) * 5 - 4} y={y + (i % 2) * 9 - 4} r={9} fill={i % 2 ? '#ff5f9a' : '#ff9ac0'} /></g> })}</g>{[[74, 300], [68, 350], [78, 400], [326, 296], [332, 350], [322, 404]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="13" fill={c.g2} /><Flower x={x + 3} y={y} r={8} fill="#ff7db0" /></g>)}
      <path d="M0 486q200-28 400 0v234H0Z" fill={c.g} /><path d="M166 482h68q10 110 80 238H86q70-128 80-238Z" fill={night ? '#a894c8' : '#fae6bc'} opacity="0.85" />{[24, 376].map((x) => <g key={x}>{[-28, 0, 28].map((d) => <path key={d} d={`M${x + d} 520v-56`} stroke={night ? '#8a7aa8' : '#d9b066'} strokeWidth="9" strokeLinecap="round" />)}<path d={`M${x - 40} 484h80`} stroke={night ? '#8a7aa8' : '#d9b066'} strokeWidth="7" strokeLinecap="round" /></g>)}
      <Bush x={40} y={536} s={1.1} c={c.g2} dot={dots} /><Bush x={362} y={536} s={1.1} c={c.g2} dot={[...dots].reverse()} /><Petals n={12} fill="#ff9fc4" /><g fill="#fff6b0">{range(9).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={40 + ((i * 83) % 330)} cy={330 + ((i * 41) % 170)} r="3" />)}</g>
    </>
  )
}

function Hut() {
  return (
    <>
      <defs><Grad id="lv-hw" stops={[[0, '#3a2430'], [0.5, '#7a4a32'], [1, '#a5683a']]} /><Grad id="lv-hk" stops={[[0, '#0c1440'], [1, '#3a5a8c']]} /><Glow id="lv-hl" color="#ffc267" /><Glow id="lv-hm" color="#e6ecff" /></defs>
      <rect width="400" height="720" fill="url(#lv-hw)" /><g stroke="#4a2a22" strokeWidth="2.6" opacity="0.5">{range(9).map((i) => <path key={i} d={`M0 ${110 + i * 44}h400`} />)}{range(20).map((i) => <path key={`v${i}`} d={`M${i * 21} ${110 + (i % 2) * 44}v352`} />)}</g>
      <path d="M0 60h400v26H0Z" fill="#2f1a1c" /><path d="M0 86l25 12 25-12 25 12 25-12 25 12 25-12 25 12 25-12 25 12 25-12 25 12 25-12 25 12 25-12 25 12 25-12V60H0Z" fill="#9a7038" />
      {/* Cua so dem rung */}
      <path d="M24 150h108v170H24Z" fill="url(#lv-hk)" /><Moon x={92} y={194} r={15} id="lv-hm" /><g fill="#fff">{[[40, 170], [60, 210], [118, 166], [36, 240]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.8" className="film-twinkle" />)}</g><path d="M24 320v-40l16-30 14 28 16-44 18 40 14-26 30 40v32Z" fill="#12283c" /><path d="M24 150h108v170H24Z" fill="none" stroke="#4a2820" strokeWidth="11" /><path d="M78 150v170M24 234h108" stroke="#4a2820" strokeWidth="5" />
      <circle cx="216" cy="250" r="230" fill="url(#lv-hl)" className="film-glow" opacity="0.75" />
      {/* Buc hinh Van Tien treo giua nha */}
      <path d="M200 146l-52 32M200 146l52 32" stroke="#e6d3ac" strokeWidth="3" /><circle cx="200" cy="146" r="5" fill={GOLD} /><Portrait x={200} y={252} s={1.1} />
      <g><path d="M286 136h92v314h-92Z" fill="#5f3826" /><g stroke="#3f2219" strokeWidth="4">{range(5).map((i) => <path key={i} d={`M${304 + i * 18} 140v306`} />)}<path d="M286 210h92M286 340h92" strokeWidth="8" /></g><path d="M286 136h92v314h-92Z" fill="none" stroke="#3f2219" strokeWidth="9" /></g>
      <path d="M0 448h400v272H0Z" fill="#4a2a22" /><g stroke="#2f1a1c" strokeWidth="3" opacity="0.6"><path d="M0 480h400M0 520h400" /></g><path d="M112 398h176" stroke="#8a5230" strokeWidth="15" strokeLinecap="round" /><path d="M130 404v90M270 404v90" stroke="#6a3c26" strokeWidth="12" />
      <path d="M164 390v-32h72v32Z" fill="none" /><g><path d="M148 390h26l-4-18h-18Z" fill="#b9812a" /><path className="film-talk" style={{ transformOrigin: '161px 370px' }} d="M161 342q12 16 0 28-12-12 0-28Z" fill="#ffd45a" /></g><path d="M214 390q-14-24 6-28h20q18 4 4 28Z" fill="#4f8fb0" /><path d="M222 376q8-8 16 0" stroke="#e9f6fb" strokeWidth="3" fill="none" /><path d="M250 382q10-10 0 0M186 378h20l-4 12h-12Z" fill="#e9f6fb" />
      <g className="film-steam" stroke="#fff" strokeWidth="3" fill="none" opacity="0.6"><path d="M196 370q-8-12 0-24" /></g>
    </>
  )
}

function Camp() {
  return (
    <>
      <defs><Grad id="lv-cp" stops={[[0, '#2f4a90'], [0.4, '#f08a6a'], [0.64, '#ffd98a']]} /><Glow id="lv-cps" color="#fff0b0" /></defs>
      <rect width="400" height="720" fill="url(#lv-cp)" /><circle cx="200" cy="310" r="190" fill="url(#lv-cps)" className="film-glow" /><circle cx="200" cy="310" r="42" fill="#fff6d0" /><g className="film-drift"><Cloud x={30} y={150} fill="#ffc0a0" o={0.6} /><Cloud x={250} y={200} fill="#ffd0b0" o={0.6} /></g><Birds stroke="#5b3048" />
      <path d="M0 400q50-80 110-30 50-90 120-10 60-70 170 30v90H0Z" fill="#a8607a" /><path d="M0 440q100-50 200-14t200-10v90H0Z" fill="#7a4a5c" />
      {/* Thanh dat va quan non dau */}
      <g fill="#5a3444"><path d="M60 440v-60h20v14h20v-14h20v14h20v-14h20v14h20v-14h20v14h20v-14h20v14h20v-14h20v14h20v-14h20v60Z" /></g><path d="M182 440v-30q18-18 36 0v30Z" fill="#ffcf7a" />
      <g fill="#4a2838">{range(20).map((i) => <g key={i} transform={`translate(${2 + i * 21} ${456 + (i % 2) * 8})`}><path d="M-4 2L6-9 16 2Z" fill="#e8b45a" /><circle cx="6" cy="5" r="4.4" fill="#d99a6c" /><path d="M-1 10h14l2 24H-3Z" fill={i % 3 ? '#c23a3a' : '#2f5a9a'} /><path d="M16 32V-24" stroke="#4a2838" strokeWidth="2.4" /></g>)}</g>
      <path d="M0 486q200-24 400 0v234H0Z" fill="#c98f58" /><path d="M0 550q200-20 400 6v164H0Z" fill="#9a6440" />
      {/* Co duoi nheo ngu sac */}
      {[[44, 220, 1], [356, 220, -1], [106, 270, 1], [294, 270, -1]].map(([x, y, k], i) => <g key={x}><path d={`M${x} ${y - 14}V520`} stroke="#5b2f20" strokeWidth="6" strokeLinecap="round" /><circle cx={x} cy={y - 18} r="6" fill={GOLD} /><g transform={`translate(${x} ${y}) scale(${k} 1)`}><g className="film-sway" style={{ transformOrigin: '0px 37px', animationDelay: `${-i}s` }}><path d="M0 0h74v74H0Z" fill="#3fa06a" /><path d="M0 7h66v60H0Z" fill="#ffd23c" /><path d="M0 15h57v44H0Z" fill="#3f7ac0" /><path d="M0 23h48v28H0Z" fill="#fff" /><path d="M0 30h40v14H0Z" fill="#e2314d" />{range(7).map((j) => <path key={j} d={`M74 ${j * 10.6}l14 5-14 5Z`} fill="#3fa06a" />)}</g></g></g>)}
    </>
  )
}

function Wedding() {
  return (
    <>
      <defs><Grad id="lv-wd" stops={[[0, '#ff9a7a'], [0.4, '#ffd2a0'], [0.7, '#fff0cc']]} /><Glow id="lv-ws" color="#fff6c8" /><Glow id="s-lamp" color="#ffb25a" a={0.7} /></defs>
      <rect width="400" height="720" fill="url(#lv-wd)" /><circle cx="200" cy="250" r="220" fill="url(#lv-ws)" className="film-glow" /><Birds stroke="#a5503c" /><Coco x={36} y={196} h={260} s={0.9} lean={8} /><Coco x={368} y={186} h={270} s={0.94} lean={-8} wait={2} />
      {/* Nha ngoi ba gian */}
      <path d="M50 306h300v150H50Z" fill="#f8e2b8" />{[56, 128, 256, 328].map((x) => <path key={x} d={`M${x} 304h16v152h-16Z`} fill="#8f3a26" />)}<path d="M158 330h84v126h-84Z" fill="#7a2a22" /><path d="M158 330h84v126h-84Z" fill="url(#lv-ws)" opacity="0.7" />{[80, 280].map((x) => <g key={x}><path d={`M${x} 340h40v62h-40Z`} fill="#ffcf7a" /><path d={`M${x} 340h40v62h-40ZM${x + 13} 340v62M${x + 27} 340v62`} stroke="#8f3a26" strokeWidth="4" fill="none" /></g>)}<TileRoof x={44} y={308} w={312} h={70} fill="#c2502f" />
      <path d="M50 312q38 34 75 0t75 0 75 0 75 0" fill="none" stroke="#e2314d" strokeWidth="11" strokeLinecap="round" />{[125, 200, 275].map((x) => <Flower key={x} x={x} y={314} r={12} fill="#ff5f7a" />)}
      <path d="M0 452q200-16 400 0v268H0Z" fill="#e9b878" /><path d="M160 454h80l70 266H90Z" fill="#d8362f" /><path d="M170 454l-66 266M230 454l66 266" stroke={GOLD} strokeWidth="4" />
      {/* Cong cuoi la dua, buong cau */}
      <path d="M66 560V200q134-104 268 0v360" fill="none" stroke="#5a9a4a" strokeWidth="22" /><path d="M66 560V200q134-104 268 0v360" fill="none" stroke="#a8d86a" strokeWidth="9" strokeDasharray="14 9" />{range(15).map((i) => { const a = Math.PI * (1 - i / 14); const x = 200 + 136 * Math.cos(a); const y = 210 - 66 * Math.sin(a); return <g key={i}><path d="M0 0Q18-12 38 4 18 10 0 0Z" fill={i % 2 ? '#4f9a4c' : '#8fcf5a'} transform={`translate(${x} ${y}) rotate(${-150 + i * 9})`} /><path d="M0 0Q18-12 38 4 18 10 0 0Z" fill="#74bd55" transform={`translate(${x} ${y}) rotate(${-90 + i * 9})`} />{i % 2 === 0 && <Flower x={x} y={y} r={14} fill={i % 4 ? '#ffd23c' : '#ff5f7a'} />}</g> })}
      <g><circle cx="200" cy="146" r="34" fill="#d8262f" stroke={GOLD} strokeWidth="5" /><text x="200" y="162" textAnchor="middle" fontSize="42" fill="#ffe08a" lang="zh-CN">囍</text></g>{[[104, 246, 0], [296, 246, 1.4], [152, 220, 2.2], [248, 220, 0.7]].map(([x, y, w]) => <Lantern key={x} x={x} y={y} r={14} wait={w} />)}
      {[[48, 536], [352, 536]].map(([x, y]) => <g key={x}><path d={`M${x - 24} ${y}h48l-8 44h-32Z`} fill="#4f7fc0" stroke="#e9f6fb" strokeWidth="3" /><path d={`M${x} ${y}v-50M${x - 10} ${y}q-10-30-24-40M${x + 10} ${y}q10-30 24-40`} stroke="#4f8a3f" strokeWidth="5" fill="none" />{[[0, -56], [-26, -42], [26, -42], [-12, -24], [14, -22]].map(([a, b], i) => <Flower key={a} x={x + a} y={y + b} r={13} fill={i % 2 ? '#ffb02e' : '#ffd84a'} />)}</g>)}<Petals fill="#ff6b8a" n={16} />
    </>
  )
}

export const scenes = { 'lv-road': Road, 'lv-forest': Forest, 'lv-school': School, 'lv-room': RoomScene, 'lv-river': River, 'lv-fisher': Fisher, 'lv-cave': Cave, 'lv-garden': GardenScene, 'lv-hut': Hut, 'lv-camp': Camp, 'lv-wedding': Wedding }
