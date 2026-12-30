// Hinh cho phim Tong Tran Cuc Hoa. Trang phuc mien Bac xua: yem dao, ao tu than, khan mo qua, khan xep, ao toi la; than nguoi ve rieng (Bac), chi dung chung net mat.
import { Face } from '../series/people'
import { Glow, Grad, Lantern } from '../series/scenes'
import { Flower, GOLD } from './peopleKit'
import { Birds, Cloud, Mist, Moon, Petals, range, Stars } from './sceneKit'

const INK = '#231820'

/* ---------- Do cam tay ---------- */
const Bowl = ({ full = true, broken }) => (
  <g transform="translate(150 336)">
    {full && <><path d="M-42-14q8-34 42-36 34 2 42 36Z" fill="#fffdf4" /><g fill="#e6dcc4">{range(12).map((i) => <ellipse key={i} cx={-28 + ((i * 17) % 58)} cy={-20 - ((i * 7) % 18)} rx="4" ry="2" transform={`rotate(${i * 31} ${-28 + ((i * 17) % 58)} ${-20 - ((i * 7) % 18)})`} />)}</g></>}
    {!full && <path d="M-30-14q14-14 30-14t30 14Z" fill="#fffdf4" />}
    <path d={broken ? 'M-46-14h26l8 12 10-12h48q0 42-30 52h-32q-30-10-30-52Z' : 'M-46-14h92q0 42-30 52h-32q-30-10-30-52Z'} fill={broken ? '#a98a68' : '#f4f8ff'} stroke={broken ? '#6b4e34' : '#4f7fc0'} strokeWidth="3" /><path d="M-40 6q40 14 80 0" stroke={broken ? '#6b4e34' : '#4f7fc0'} strokeWidth="3" fill="none" /><path d="M-22 18q8-8 14 0t14 0 14 0" stroke={broken ? '#6b4e34' : '#4f7fc0'} strokeWidth="2.4" fill="none" />
  </g>
)
// Con thoi va soi to
const Shuttle = () => (
  <g>
    <path d="M100 352q50 26 100 0" stroke="#ffe08a" strokeWidth="2" fill="none" className="film-shimmer" /><path d="M104 340q46-24 92 0-46 24-92 0Z" fill="#b8743a" stroke="#6b3d1c" strokeWidth="3" /><ellipse cx="150" cy="340" rx="24" ry="7" fill="#ff7d92" /><path d="M132 338h36M134 343h32" stroke="#ffd0d6" strokeWidth="2" />
  </g>
)
const Letter = ({ x = 150, y = 326, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-46-28h92v58h-92Z" fill="#fff3cf" stroke="#c99a52" strokeWidth="3" /><path d="M-46-28L0 8l46-36" fill="#ffe7ad" stroke="#c99a52" strokeWidth="3" strokeLinejoin="round" /><circle cy="8" r="12" fill="#e2314d" /><path d="M0 14q-9-6-6-11 4-3 6 2 2-5 6-2 3 5-6 11Z" fill="#ffd9de" /></g>

/* ---------- Toc, khan, mu ---------- */
const manBack = (c) => <path d="M94 172c-10-70 14-98 56-98s66 28 56 98l-10 22h-92Z" fill={c} />
const lowBack = (c) => <path d="M150 66c-54 0-68 44-62 100l12 42q50 26 100 0l12-42c6-56-8-100-62-100Z" fill={c} />
const SideHair = ({ c }) => <path d="M93 154c-4-44 16-66 57-66s61 22 57 66c-5-18-11-28-19-36h-76c-8 8-14 18-19 36Z" fill={c} />
// Toc re ngoi lech cho thieu nu
const SoftHair = ({ c }) => <><path d="M92 166C80 98 108 64 150 64s70 34 58 102c-4-30-14-52-34-66-14 10-46 18-62 20-10 12-16 26-20 46Z" fill={c} /><path d="M174 98q-24 14-58 18M178 88q-20 8-40 8" stroke="#6b5068" strokeWidth="2.6" fill="none" opacity="0.7" strokeLinecap="round" /></>
// Khan xep: nhieu vong phang chong len nhau
const KhanXep = ({ c, hi, tilt = 0 }) => <g transform={`rotate(${tilt} 150 90)`}><path d="M98 78q6-34 52-36 46 2 52 36Z" fill={INK} /><path d="M86 116q-4-46 26-54 38-10 76 0 30 8 26 54-24-24-64-24t-64 24Z" fill={c} /><g fill="none" stroke={hi} strokeWidth="3.4" strokeLinecap="round"><path d="M88 104q22-26 62-26t62 26M92 90q22-22 58-22t58 22M102 76q20-14 48-14t48 14" /></g><path d="M150 92v-32" stroke={hi} strokeWidth="2.4" opacity="0.6" /></g>
// Khan mo qua den vuot nhon tren tran, om lay mat
const MoQua = () => <><path d="M88 188C70 104 100 48 150 40c50 8 80 64 62 148-2-42-20-74-62-104-42 30-60 62-62 104Z" fill="#2d2130" /><path d="M150 42v42M92 160q14-50 58-78 44 28 58 78" fill="none" stroke="#6f5674" strokeWidth="3" strokeLinecap="round" /><path d="M106 86q14-22 36-32M194 86q-14-22-36-32" fill="none" stroke="#4d3a52" strokeWidth="4" strokeLinecap="round" /></>
const Wrinkles = () => <g fill="none" stroke="#bd8464" strokeWidth="2.4" strokeLinecap="round" opacity="0.85"><path d="M130 114q20-6 40 0M136 106q14-4 28 0M103 168l-8-4M103 174h-8M197 168l8-4M197 174h8M126 188q-7 8-4 18M174 188q7 8 4 18" /></g>
const Patch = ({ x, y, w = 40, h = 40, c, a = 0 }) => <g transform={`rotate(${a} ${x} ${y})`}><rect x={x} y={y} width={w} height={h} rx="4" fill={c} /><rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx="3" fill="none" stroke="#fff3d6" strokeWidth="2.4" strokeDasharray="6 5" opacity="0.8" /></g>
const Coin = ({ x, y, r = 15 }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="none" stroke="#ffe08a" strokeWidth="4" /><path d={`M${-r * 0.35} ${-r * 0.35}h${r * 0.7}v${r * 0.7}h${-r * 0.7}Z`} fill="#ffe08a" /></g>
const Rong = () => <g><circle cx="150" cy="352" r="40" fill="#b3202f" stroke={GOLD} strokeWidth="5" /><path d="M126 366q-8-32 18-36 26-2 22 16-6 14-20 8M166 346q14 6 6 24-12 14-30 8M136 332l-10-10M150 328l2-12" stroke="#ffe08a" strokeWidth="6" fill="none" strokeLinecap="round" /><circle cx="152" cy="342" r="3.4" fill="#ffe08a" /></g>

// body: tuthan | canh (ao canh trang, yem) | ngan (ao nau ngan) | ngu (ao dai vat cheo) | bao (trieu phuc) | toi (ao toi la)
const WHO = {
  'tt-ngheo': {
    man: true, body: 'ngan', coat: ['#b07a4c', '#74492c'], trim: '#dcae7a', back: manBack, blush: '#ff9a80',
    front: (c) => <><ellipse cx="150" cy="50" rx="20" ry="22" fill={c} /><path d="M140 40q8-8 18-4" stroke="#6a5068" strokeWidth="3" fill="none" strokeLinecap="round" /><path d="M129 64q21 10 42 0" stroke="#7fa6c9" strokeWidth="10" fill="none" strokeLinecap="round" /><SideHair c={c} /><path d="M118 92q14-10 34-10M112 104l-14 18" stroke="#6a5068" strokeWidth="3" fill="none" strokeLinecap="round" /></>,
    extra: () => <><Patch x={166} y={350} w={36} h={34} c="#7f93a8" a={6} /><Patch x={92} y={452} w={42} h={38} c="#8f9f68" a={-5} /></>
  },
  'tt-trang': {
    man: true, body: 'bao', coat: ['#3f7fd8', '#1c3f8f'], trim: '#ffd268', inner: '#fff', back: manBack, Hold: Letter,
    // Mu canh chuon cai hoa vang, dai lua do deo cheo
    front: (c) => <><SideHair c={c} /><g className="film-sway" style={{ transformOrigin: '150px 90px', animationDuration: '3s' }}><path d="M98 92Q52 58 10 74 8 96 34 104 66 108 98 104ZM202 92q46-34 88-18 2 22-24 30-32 4-64 0Z" fill="#22304f" stroke={GOLD} strokeWidth="4" /><path d="M88 96Q56 78 26 84M212 96q32-18 62-12" stroke="#6f8fc4" strokeWidth="2.6" fill="none" /></g><path d="M90 114Q86 74 108 70q6-40 42-42 36 2 42 42 22 4 18 44-60-26-120 0Z" fill="#141a2c" /><path d="M108 70q42-14 84 0" stroke={GOLD} strokeWidth="4" fill="none" /><path d="M90 114q60-26 120 0v-13q-60-26-120 0Z" fill={GOLD} /><Flower x={150} y={56} r={17} fill="#ffd23c" /><path d="M128 66q-16-8-22-24M172 66q16-8 22-24" stroke="#58b86a" strokeWidth="5" fill="none" strokeLinecap="round" /></>,
    extra: () => <><Rong /><path d="M86 292Q150 338 214 436" fill="none" stroke="#e2314d" strokeWidth="17" /><path d="M88 286Q152 330 218 428" fill="none" stroke="#ff8a95" strokeWidth="3" /><g transform="translate(108 304)"><Flower x={0} y={0} r={21} fill="#ff4d62" /><path d="M-6 14l-12 40M6 14l6 42" stroke="#e2314d" strokeWidth="8" strokeLinecap="round" /></g></>
  },
  'tt-xin': {
    man: true, body: 'toi', coat: ['#cda45c', '#8a6530'], trim: '#f0d596', skin: ['#f3cfa8', '#d59f76'], back: (c) => <>{manBack(c)}<path d="M92 160q-14 40-4 62M208 160q14 40 4 62M100 190l-6 34M200 190l6 34" stroke={c} strokeWidth="9" fill="none" strokeLinecap="round" /></>, Hold: () => <Bowl full={false} broken />,
    front: (c) => <><SideHair c={c} /><path d="M100 126l10 26M122 116l4 20M186 118l-6 22" stroke={c} strokeWidth="7" strokeLinecap="round" />
      {/* Non me rach vanh */}
      <path d="M22 122L138 26q12-8 24 0l116 96-24 10-12-16-14 22q-78 22-156-2l-14-18-10 14Z" fill="#d8b36a" stroke="#8a6530" strokeWidth="3" strokeLinejoin="round" /><path d="M150 24L96 126M150 24l-14 114M150 24l24 114M150 24l66 104M60 92q90 26 180 0M92 64q58 18 116 0" stroke="#a9803f" strokeWidth="2.6" fill="none" /><path d="M196 66l18 18-20 6Z" fill="#7a5628" /><path d="M42 118l-14 14M258 120l12 12M238 126l2 16" stroke="#d8b36a" strokeWidth="4" strokeLinecap="round" /></>,
    over: () => <g><g fill="#6b4a38" opacity="0.5">{range(16).map((i) => <circle key={i} cx={122 + ((i * 11) % 58)} cy={210 + ((i * 7) % 18)} r="1.7" />)}</g><path d="M104 192q10 6 18 2M180 170q8 8 16 6" stroke="#8a5f42" strokeWidth="6" strokeLinecap="round" opacity="0.38" fill="none" /></g>
  },
  'tt-cuc': {
    body: 'ngu', coat: ['#b78af0', '#6a3fae'], trim: '#ffe39a', deco: true, yem: true, kieng: true, Hold: Bowl, back: (c) => <><path className="film-sway" style={{ transformOrigin: '96px 100px' }} d="M98 96q-42 8-38 62 2 40-10 66 30-16 32-60 0-34 22-44Z" fill={c} />{lowBack(c)}</>,
    // Khan van nhung tim, cai tram va hoa cuc vang
    front: (c) => <><SoftHair c={c} /><path d="M88 128Q86 58 150 52q64 6 62 76" fill="none" stroke="#4a2478" strokeWidth="24" strokeLinecap="round" /><g stroke="#a87fd8" strokeWidth="3" strokeLinecap="round"><path d="M80 112l20 4M84 90l19 9M98 70l14 14M120 54l8 18M150 42v20M180 54l-8 18M202 70l-14 14M216 90l-19 9M220 112l-20 4" /></g><Mum x={196} y={74} r={25} /><Mum x={214} y={104} r={16} c="#ffb13d" /><g className="film-sway" style={{ transformOrigin: '210px 120px' }}><path d="M212 118v34" stroke={GOLD} strokeWidth="2.4" />{[130, 142, 154].map((y) => <circle key={y} cx="212" cy={y} r="4" fill="#fff4e2" />)}</g></>
  },
  'tt-det': {
    body: 'canh', coat: ['#fff6e2', '#dcc39a'], trim: '#c99f68', yemc: ['#ff7a6e', '#d63f56'], sash: '#4fa88a', skirt: '#33222f', Hold: Shuttle, back: lowBack,
    front: (c) => <><SoftHair c={c} /><MoQua /></>, over: () => <Mum x={92} y={122} r={13} />
  },
  'tt-me': {
    body: 'tuthan', coat: ['#8c6f62', '#55403a'], trim: '#c9ab93', yemc: ['#efe2cc', '#cdb795'], sash: '#6f5a86', skirt: '#2a2026', hair: '#d9d6de', skin: ['#f3d3b6', '#d59f7c'], brow: '#b9b2bd', eye: '#5a4638', lip: '#a8483f', blush: '#ee937a', Hold: () => <Bowl full={false} />, back: lowBack,
    front: (c) => <><path d="M92 164C82 98 108 66 150 66s68 32 58 98C202 130 186 106 150 90 114 106 98 130 92 164Z" fill={c} /><path d="M90 122Q92 62 150 56q58 6 60 66" fill="none" stroke="#5a4668" strokeWidth="19" strokeLinecap="round" /><path d="M86 108l16 6M96 82l13 11M118 64l8 14M150 56v16M182 64l-8 14M204 82l-13 11M214 108l-16 6" stroke="#8d779c" strokeWidth="3" strokeLinecap="round" /><Wrinkles /></>,
    extra: () => <><Patch x={78} y={350} w={32} h={34} c="#a98a5a" a={-8} /><Patch x={190} y={456} w={36} h={32} c="#7d8a96" a={8} /></>
  },
  'tt-dad': {
    man: true, fat: 1.16, body: 'ngu', coat: ['#c98a2c', '#84501a'], trim: '#ffe9a8', coins: true, skin: ['#ffd9b8', '#e8a67e'], blush: '#ff6a55', brow: '#3a2a2a', back: manBack,
    front: (c) => <><SideHair c={c} /><KhanXep c="#8c2436" hi="#e0707a" /><circle cx="150" cy="76" r="11" fill="#58c29a" stroke={GOLD} strokeWidth="4" /></>,
    over: () => <g><path d="M112 206q14-20 38-8 24-12 38 8-8 4-14 2-14-8-24 0-10-8-24 0-6 2-14-2Z" fill="#3a2a2a" /><path d="M136 220q14 10 28 0 2 24-14 34-16-10-14-34Z" fill="#3a2a2a" /><path d="M112 232q38 26 76 0" stroke="#d98f6a" strokeWidth="3.4" fill="none" strokeLinecap="round" /></g>
  },
  'tt-vua': {
    man: true, body: 'bao', coat: ['#ffce3e', '#d8861a'], trim: '#c22f3a', inner: '#fff', dragon: true, brow: '#d9d4d4', skin: ['#fbdcc0', '#e3ad8a'], back: manBack, hair: '#e6e2e4',
    front: (c) => <><SideHair c={c} />
      {/* Mu xung thien: hai canh mong uon cong om lay chop mu */}
      <path d="M108 60q0-34 42-36 42 2 42 36Z" fill="#8a1626" stroke={GOLD} strokeWidth="4" /><path d="M94 92Q56 74 72 36q6-14 20-10-12 12-4 30 6 12 20 16ZM206 92q38-18 22-56-6-14-20-10 12 12 4 30-6 12-20 16Z" fill="#ffd968" stroke="#b9812a" strokeWidth="3" /><circle cx="150" cy="22" r="8" fill="#58c29a" stroke={GOLD} strokeWidth="4" /><path d="M88 114Q82 48 150 40q68 8 62 74-62-26-124 0Z" fill="#a81f2e" /><path d="M88 114q62-26 124 0v-15q-62-26-124 0Z" fill={GOLD} /><path d="M104 70q46-18 92 0" stroke={GOLD} strokeWidth="4" fill="none" /><circle cx="150" cy="72" r="14" fill="#ff7a45" stroke="#ffe9a8" strokeWidth="5" /></>,
    over: () => <g><path d="M118 194q18-14 32-2 14-12 32 2-16 8-32 1-16 7-32-1Z" fill="#fff" stroke="#d3cdd2" strokeWidth="1.6" /><path d="M126 214q24 16 48 0 8 40-8 74-8 14-16 20-8-6-16-20-16-34-8-74Z" fill="#fbfafc" /><path d="M140 232q0 30 6 56M160 232q0 30-6 56" stroke="#d3cdd2" strokeWidth="3" fill="none" strokeLinecap="round" /></g>
  },
  'tt-princess': {
    body: 'bao', coat: ['#ff7fb0', '#c22f78'], trim: '#5fd0c0', inner: '#fff5fa', lotus: true, lip: '#e01f58', blush: '#ff6a90', back: (c) => <>{lowBack(c)}<path d="M96 180q-12 60 2 110M204 180q12 60-2 110" stroke={c} strokeWidth="17" fill="none" strokeLinecap="round" /></>,
    front: (c) => <><path d="M92 162C80 98 108 66 150 66s70 32 58 96c-4-22-10-34-16-42q-12 8-22-2-10 10-20 0-10 10-20 0-10 10-22 2c-6 8-12 20-16 42Z" fill={c} />
      {/* Mu phuong */}
      <path d="M84 106Q90 38 150 34q60 4 66 72-66-34-132 0Z" fill="#ffce4a" stroke="#b9812a" strokeWidth="3" /><path d="M150 38q-20-18-12-36 12 8 12 18 0-10 12-18 8 18-12 36Z" fill="#ffe08a" stroke="#b9812a" strokeWidth="3" /><Flower x={106} y={52} r={17} fill="#ff9fc4" /><Flower x={194} y={52} r={17} fill="#ff9fc4" /><circle cx="150" cy="68" r="13" fill="#e2314d" stroke="#fff0c0" strokeWidth="4" />{[108, 128, 172, 192].map((x, i) => <circle key={x} cx={x} cy={i % 3 ? 74 : 86} r="7" fill="#5fd0c0" stroke="#fff0c0" strokeWidth="2.4" />)}{[92, 208].map((x) => <g key={x} className="film-sway" style={{ transformOrigin: `${x}px 104px` }}><path d={`M${x} 104v62`} stroke={GOLD} strokeWidth="3" />{[118, 134, 150].map((y) => <circle key={y} cx={x} cy={y} r="5" fill="#fff" />)}<path d={`M${x} 160l-7 18h14Z`} fill="#e2314d" /></g>)}</>
  },
  'tt-tan': {
    man: true, fat: 1.08, body: 'bao', coat: ['#3a3550', '#15121f'], trim: '#c63a34', inner: '#c63a34', tan: true, skin: ['#f0c49c', '#cc9068'], brow: '#1a1018', back: manBack,
    front: (c) => <><SideHair c={c} /><path d="M98 112q-2-44 52-46 54 2 52 46-52-20-104 0Z" fill="#17131f" /><path d="M98 112q52-20 104 0v-12q-52-20-104 0Z" fill={GOLD} />
      {/* Mu mien: tam van va chuoi hat */}
      <path d="M62 44h176l-14 26H76Z" fill="#221c30" stroke={GOLD} strokeWidth="4" strokeLinejoin="round" /><path d="M76 70h148" stroke="#c63a34" strokeWidth="6" />{range(8).map((i) => <g key={i} className="film-sway" style={{ transformOrigin: `${82 + i * 19.4}px 72px`, animationDelay: `${-i * 0.3}s` }}><path d={`M${82 + i * 19.4} 72v${i === 3 || i === 4 ? 22 : 36}`} stroke="#e8d8a8" strokeWidth="1.6" />{range(i === 3 || i === 4 ? 2 : 4).map((j) => <circle key={j} cx={82 + i * 19.4} cy={78 + j * 9.6} r="3.8" fill={j % 2 ? '#ff6b5a' : '#7fe0c8'} />)}</g>)}</>,
    over: ({ talking, mood }) => <g><path d="M97 172q4 58 53 86 49-28 53-86-8 22-22 20-14-14-31-3-17-11-31 3-14 2-22-20Zm33 32q20-10 40 0-6 16-20 16t-20-16Z" fill="#1a1018" fillRule="evenodd" />{(talking || mood === 'shock') && <ellipse className={talking ? 'film-talk' : ''} style={{ transformOrigin: '150px 206px' }} cx="150" cy="207" rx="13" ry="9" fill="#8a2438" />}<path d="M106 126l28 10M194 126l-28 10" stroke="#1a1018" strokeWidth="8" strokeLinecap="round" /></g>
  },
  'tt-dinh': {
    man: true, fat: 0.94, body: 'ngu', coat: ['#e8485c', '#a01c44'], trim: '#ffe08a', coins: true, skin: ['#ffe2c4', '#eab088'], brow: '#2a1b22', blush: '#ff5a6a', back: manBack,
    front: (c) => <><SideHair c={c} /><KhanXep c="#2f6f5a" hi="#7fd0a8" tilt={-7} /><Flower x={200} y={66} r={24} fill="#ff6d92" /><path d="M214 48l18-26M208 44l4-28" stroke="#58b86a" strokeWidth="6" strokeLinecap="round" /></>,
    extra: () => <g><path d="M150 330q-50-30-54 2 2 30 54 6 52 24 54-6-4-32-54-2Z" fill="#ffcf3c" stroke="#c98a1c" strokeWidth="3" /><path d="M142 344l-20 62M158 344l20 62" stroke="#ffcf3c" strokeWidth="14" strokeLinecap="round" /><circle cx="150" cy="334" r="14" fill="#ffe890" stroke="#c98a1c" strokeWidth="3" /></g>,
    // Ria cong, rang tho, not ruoi
    over: ({ mood, talking }) => <g><path d="M148 188q-18-6-30 4-12 10-22-2M152 188q18-6 30 4 12 10 22-2" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" />{!talking && mood !== 'sad' && <path d="M141 201h8v11q-4 3-8 0ZM151 201h8v11q-4 3-8 0Z" fill="#fff" stroke="#c9b8a8" strokeWidth="1.4" />}<circle cx="184" cy="214" r="5" fill="#5a3028" /><path d="M186 216q8 6 4 14" stroke="#5a3028" strokeWidth="1.8" fill="none" /></g>
  }
}
// Hoa cuc vang, dau rieng cua Cuc Hoa
function Mum({ x, y, r, c = '#ffd23c' }) {
  return <g transform={`translate(${x} ${y})`}>{range(14).map((i) => <ellipse key={i} cy={-r * 0.62} rx={r * 0.17} ry={r * 0.42} fill={c} stroke="#d98f1c" strokeWidth="0.8" transform={`rotate(${i * 25.7})`} />)}{range(9).map((i) => <ellipse key={i} cy={-r * 0.32} rx={r * 0.14} ry={r * 0.28} fill="#ffe68a" transform={`rotate(${i * 40 + 12})`} />)}<circle r={r * 0.2} fill="#e8952a" /></g>
}

const SHAPE = { ngu: 'M74 520q0-140 8-208 26-28 68-36 42 8 68 36 8 68 8 208Z', bao: 'M54 520q8-150 24-210 26-30 72-36 46 6 72 36 16 60 24 210Z', ngan: 'M80 520q0-130 6-206 26-28 64-36 38 8 64 36 6 76 6 206Z' }
function Outfit({ id, p, hold, light, dark }) {
  const body = `url(#${id}-r)`
  if (p.body === 'tuthan' || p.body === 'canh') {
    const open = p.body === 'canh' ? 20 : 12
    return (
      <>
        <path d="M94 300q26-24 56-28 30 4 56 28v70H94Z" fill={dark} /><path d="M94 420h112l26 100H68Z" fill={p.skirt} />
        <path d="M122 276q28 26 56 0l26 40v104H96V316Z" fill={`url(#${id}-y)`} /><path d="M122 276q28 26 56 0" fill="none" stroke="#fff" strokeWidth="4" opacity="0.65" strokeLinecap="round" /><path d="M122 276l7-26M178 276l-7-26" stroke={p.yemc[1]} strokeWidth="5" strokeLinecap="round" />{p.body === 'canh' && <Mum x={150} y={332} r={17} />}
        {[1, -1].map((k) => <g key={k} transform={k < 0 ? 'matrix(-1 0 0 1 300 0)' : undefined}><path d={p.body === 'canh' ? `M126 266q-42 8-56 42-4 70 0 124 26 14 ${40 + open} 6-8-60-${open - 4}-120 0-30 ${open}-52Z` : 'M126 266q-42 8-56 42-6 100-10 212h52q-6-70 6-120-8-60-4-90 4-24 12-44Z'} fill={body} /><path d={p.body === 'canh' ? 'M126 268q-14 24-14 50 8 60 12 118' : 'M126 268q-14 24-14 50 4 40 6 82-12 50-8 120'} stroke={p.trim} strokeWidth="6" fill="none" /></g>)}
        <path d="M94 408q56 16 112 0v24q-56 16-112 0Z" fill={p.sash} /><path d="M118 428q-10 50-20 92h20l16-90ZM134 430q-2 50 4 90h18l-8-90Z" fill={p.sash} /><path d="M96 414q54 14 108 0" stroke="#fff" strokeWidth="2.6" opacity="0.4" fill="none" />
      </>
    )
  }
  if (p.body === 'ngan') return (
    <>
      <path d={SHAPE.ngan} fill={body} /><path d="M124 268q26 30 52 0l-26 66Z" fill={light} /><path d="M122 268l28 68 28-68M150 336v184" stroke={p.trim} strokeWidth="6" fill="none" strokeLinejoin="round" />{[356, 384, 412].map((y) => <path key={y} d={`M138 ${y}h24`} stroke={p.trim} strokeWidth="5" strokeLinecap="round" />)}<path d="M84 424q66 18 132 0v16q-66 18-132 0Z" fill="#5a3a26" />
    </>
  )
  if (p.body === 'toi') return (
    <>
      {/* Ao toi ket bang la co, tung lop chong nhau */}
      <path d="M66 520q0-150 14-212 30-30 70-34 40 4 70 34 14 62 14 212Z" fill="#7a5628" />
      {range(5).map((r) => <g key={r}>{range(13).map((i) => { const x = 62 + i * 14.6; const y = 486 - r * 46; return <path key={i} d={`M${x} ${y - 34}l${(i % 3) - 1} ${66 + (i % 4) * 6} 11-3 5-${62 + (i % 3) * 6}Z`} fill={(i + r) % 3 ? '#c99b50' : '#e3bd74'} stroke="#9a7236" strokeWidth="1.2" /> })}</g>)}
      <path d="M124 270q26 24 52 0l12 14q-38 32-76 0Z" fill="#8a6530" /><path d="M112 286q38 32 76 0" stroke="#f0d596" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M136 306l-6 34M164 306l6 34" stroke="#f0d596" strokeWidth="5" strokeLinecap="round" />
    </>
  )
  if (p.body === 'bao') return (
    <>
      <path d={SHAPE.bao} fill={body} />{p.tan
        ? <><path d="M118 270l32 70 32-70 16 8-48 124-48-124Z" fill={p.inner} /><path d="M112 272l42 126M188 272l-60 140" stroke="#17131f" strokeWidth="13" /><path d="M106 274l44 124M194 274l-60 138" stroke={GOLD} strokeWidth="4" fill="none" />{[[88, 356], [212, 356]].map(([x, y]) => <path key={x} d={`M${x - 14} ${y}q0-16 16-16 14 2 12 14-4 10-14 6M${x + 14} ${y + 8}q-2 16-18 14`} stroke="#c9a24a" strokeWidth="5" fill="none" strokeLinecap="round" />)}</>
        : <><path d="M118 264q32 30 64 0l8 14q-40 36-80 0Z" fill={p.inner} stroke={p.trim} strokeWidth="6" />{p.dragon && <Rong />}{p.lotus && <g transform="translate(150 352)"><circle r="38" fill="#fff5fa" stroke={GOLD} strokeWidth="5" />{[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M0 18q-14-18 0-42 14 24 0 42Z" fill={a % 60 ? '#ff9fc4' : '#ff6fa4'} transform={`rotate(${a} 0 16)`} />)}<path d="M-24 20q24 12 48 0" stroke="#4fae8a" strokeWidth="6" fill="none" strokeLinecap="round" /></g>}</>}
      <path d="M68 414q82 22 164 0v22q-82 22-164 0Z" fill={p.trim} /><rect x="136" y="420" width="28" height="22" rx="5" fill="#58b89a" stroke={GOLD} strokeWidth="4" />{[92, 116, 184, 208].map((x) => <circle key={x} cx={x} cy="430" r="6" fill="#fff0c0" />)}
      <path d="M58 506q92 24 184 0" stroke={p.trim} strokeWidth="6" fill="none" />
    </>
  )
  return (
    <>
      <path d={SHAPE.ngu} fill={body} />{p.yem && <><path d="M122 264q28 28 56 0l6 14-30 38-34-34Z" fill="#ff8a96" /><path d="M122 266q28 26 56 0" stroke="#fff" strokeWidth="3" fill="none" opacity="0.7" /></>}
      {!p.yem && <path d="M126 246q24 14 48 0l5 28q-29 18-58 0Z" fill={p.coat[0]} stroke={p.trim} strokeWidth="4" strokeLinejoin="round" />}
      <path d="M118 272q30 40 96 44" fill="none" stroke={p.trim} strokeWidth="8" strokeLinecap="round" /><path d="M182 270q-12 22-30 32" fill="none" stroke={p.trim} strokeWidth="8" strokeLinecap="round" /><path d="M210 318q-6 100 4 202" stroke={p.trim} strokeWidth="4" fill="none" opacity="0.7" />{[[166, 304], [188, 312], [210, 317]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5.4" fill="#fff" stroke={GOLD} strokeWidth="2.4" />)}
      {p.deco && !hold && [[116, 356, 19], [184, 366, 19], [110, 478, 21], [192, 484, 21]].map(([x, y, r]) => <g key={`${x}${y}`} opacity="0.85"><Mum x={x} y={y} r={r} /></g>)}{p.coins && [[112, 350], [188, 362], [108, 484], [190, 488]].map(([x, y]) => <Coin key={`${x}${y}`} x={x} y={y} />)}
      {p.kieng && <><path d="M112 270q4 44 38 46 34-2 38-46" fill="none" stroke="#b9812a" strokeWidth="10" strokeLinecap="round" /><path d="M112 270q4 44 38 46 34-2 38-46" fill="none" stroke="#ffe08a" strokeWidth="5" strokeLinecap="round" /></>}
    </>
  )
}

function Bac({ name, mood, talking, play }) {
  const p = WHO[name]
  const id = name
  const [light, dark] = p.skin ?? ['#ffe9da', '#f8cbb2']
  const hold = play && p.Hold
  const wide = p.body === 'bao' ? 68 : p.body === 'ngu' ? 50 : 42
  const arm = hold ? 'M88 312Q46 346 60 376 82 394 114 356' : 'M88 312Q50 372 64 418 84 446 132 436'
  const f = p.fat ?? 1
  return (
    <g transform={`translate(${150 - 150 * f} 0) scale(${f} 1)`}>
      <defs>
        <linearGradient id={`${id}-r`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.coat[0]} /><stop offset="1" stopColor={p.coat[1]} /></linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={light} /><stop offset="1" stopColor={dark} /></linearGradient>
        {p.yemc && <linearGradient id={`${id}-y`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.yemc[0]} /><stop offset="1" stopColor={p.yemc[1]} /></linearGradient>}
      </defs>
      {p.back(p.hair ?? INK)}
      <path d="M129 222h42v56q-21 20-42 0Z" fill={dark} />
      {/* Keo than len mot chut cho co ngan lai */}
      <g transform="matrix(1 0 0 1.065 0 -33.8)">
      <Outfit id={id} p={p} hold={hold} light={light} dark={dark} />
      {[1, -1].map((k) => (
        <g key={k} transform={k < 0 ? 'matrix(-1 0 0 1 300 0)' : undefined} fill="none" strokeLinejoin="round">
          <path d={arm} stroke={p.coat[1]} strokeWidth={wide + 6} /><path d={arm} stroke={`url(#${id}-r)`} strokeWidth={wide - 1} />
          <path d={hold ? 'M99 333l24 32' : 'M127 412l7 48'} stroke={p.trim} strokeWidth="8" strokeLinecap="round" />
        </g>
      ))}
      {hold ? <p.Hold /> : p.extra?.()}
      <g fill={light} stroke={dark} strokeWidth="2">{(hold ? [[106, 344], [194, 344]] : [[141, 440], [160, 442]]).map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="14" ry="13" />)}</g>
      </g>
      {p.man && <g fill={dark}><ellipse cx="95" cy="162" rx="9" ry="14" /><ellipse cx="205" cy="162" rx="9" ry="14" /></g>}
      <path d="M96 146c0-44 24-64 54-64s54 20 54 64c0 52-26 90-54 90s-54-38-54-90Z" fill={`url(#${id}-s)`} />
      <Face id={id} mood={mood} talking={talking} eye={p.eye ?? '#5b3524'} brow={p.brow ?? INK} lip={p.lip ?? (p.man ? '#b3594c' : '#d8304c')} blush={p.blush} />
      {p.front(p.hair ?? INK)}
      {p.over?.({ mood, talking })}
      {!p.man && <g fill={GOLD}><circle cx="96" cy="190" r="4.5" /><circle cx="204" cy="190" r="4.5" /></g>}
    </g>
  )
}

// Cop dua thu: than nui hoa thanh, deo khan do va tui thu
function Tiger({ mood, talking, play }) {
  const eye = (x) => mood === 'happy'
    ? <path d={`M${x - 17} 152q17-24 34 0`} fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
    : <g className="film-blink" style={{ transformOrigin: `${x}px 146px` }}><ellipse cx={x} cy="146" rx="17" ry={mood === 'shock' ? 21 : 18} fill="#fff" /><circle cx={x + (x < 150 ? 3 : -3)} cy="148" r={mood === 'shock' ? 7 : 12} fill="#2f7a5a" /><circle cx={x + (x < 150 ? 3 : -3)} cy="148" r={mood === 'shock' ? 4 : 7} fill={INK} /><circle cx={x + 5} cy="141" r="4.4" fill="#fff" />{mood === 'sad' && <path d={`M${x - 20} 132q20 -${x < 150 ? 12 : -2} 40 0`} stroke="#e08a2c" strokeWidth="9" fill="none" />}</g>
  return (
    <>
      <defs><linearGradient id="tt-tg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc861" /><stop offset="1" stopColor="#e8782c" /></linearGradient><Glow id="tt-tgg" color="#c8ffd8" a={0.7} /></defs>
      <circle cx="150" cy="190" r="190" fill="url(#tt-tgg)" className="film-glow" />
      <g className="film-sway" style={{ transformOrigin: '60px 480px' }}><path d="M70 480Q-10 470 14 390q14-34-8-56" fill="none" stroke="#e8782c" strokeWidth="26" strokeLinecap="round" /><path d="M2 420l26 6M2 384l28 8M16 454l18-14" stroke={INK} strokeWidth="9" strokeLinecap="round" /><circle cx="6" cy="332" r="14" fill={INK} /></g>
      <path d="M60 520q-10-130 30-206 60-34 120 0 40 76 30 206Z" fill="url(#tt-tg)" /><path d="M150 312q-46 0-48 70 0 70 14 138h68q14-68 14-138-2-70-48-70Z" fill="#fff6e4" />
      <g fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round"><path d="M72 372q18 0 24 12M66 410q20-2 28 10M64 448q18-2 28 8M228 372q-18 0-24 12M234 410q-20-2-28 10M236 448q-18-2-28 8" /></g>
      {[106, 194].map((x) => <g key={x}><path d={`M${x - 28} 520v-44q0-24 28-24t28 24v44Z`} fill="#f5963c" /><ellipse cx={x} cy="502" rx="34" ry="22" fill="#fff6e4" /><path d={`M${x - 11} 510v-14M${x + 11} 510v-14`} stroke="#c98a5a" strokeWidth="3.6" strokeLinecap="round" /></g>)}
      {/* Tui thu deo cheo */}
      <path d="M86 316Q160 380 214 416" stroke="#7a4a2a" strokeWidth="13" fill="none" /><path d="M176 396h72v58q-36 16-72 0Z" fill="#a8683a" stroke="#6b3d1c" strokeWidth="4" /><path d="M176 396q36 40 72 0" fill="#c98a52" stroke="#6b3d1c" strokeWidth="4" /><circle cx="212" cy="418" r="7" fill={GOLD} />
      {/* Bom ma xu, tai tron */}
      {[74, 226].map((x) => <g key={x}><circle cx={x} cy="82" r="34" fill="#e8782c" /><circle cx={x} cy="86" r="19" fill="#ffd9c4" /></g>)}
      <path d="M150 58c-68 0-104 40-104 98 0 16-16 20-24 34 14 0 20 4 24 12-10 6-14 14-14 24 14-4 22 0 28 8 22 34 54 48 90 48s68-14 90-48c6-8 14-12 28-8 0-10-4-18-14-24 4-8 10-12 24-12-8-14-24-18-24-34 0-58-36-98-104-98Z" fill="url(#tt-tg)" />
      <path d="M150 186q-22-26-58-14-30 14-30 40 22 58 88 58t88-58q0-26-30-40-36-12-58 14Z" fill="#fff6e4" /><path d="M94 118q16-16 36-8l-4 14q-16-4-28 6ZM206 118q-16-16-36-8l4 14q16-4 28 6Z" fill="#fff6e4" />
      <g fill="none" stroke={INK} strokeWidth="10" strokeLinecap="round"><path d="M130 74h40M134 90h32M128 107h44M150 74v32M54 150l26 8M50 176l24 2M246 150l-26 8M250 176l-24 2" /></g>
      {eye(112)}{eye(188)}<ellipse cx="82" cy="196" rx="14" ry="8" fill="#ff8a70" opacity="0.5" /><ellipse cx="218" cy="196" rx="14" ry="8" fill="#ff8a70" opacity="0.5" />
      <path d="M132 178q18-10 36 0-4 18-18 20-14-2-18-20Z" fill="#e0566a" /><path d="M150 198v12" stroke={INK} strokeWidth="5" />
      {talking || mood === 'shock' ? <g className={talking ? 'film-talk' : ''} style={{ transformOrigin: '150px 212px' }}><path d="M122 210q28 10 56 0-2 36-28 38-26-2-28-38Z" fill="#8a2438" /><path d="M134 236q16-10 32 0-6 10-16 11-10-1-16-11Z" fill="#ff8a92" /><path d="M128 213l6 11 6-9M172 213l-6 11-6-9" fill="#fff" /></g> : <path d="M120 208q14 16 30 2 16 14 30-2" stroke={INK} strokeWidth="5.6" fill="none" strokeLinecap="round" />}
      <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.9"><path d="M88 214l-46-6M90 226l-44 8M212 214l46-6M210 226l44 8" /></g>
      <path d="M78 284q72 50 144 0l6 24q-78 52-156 0Z" fill="#e2314d" /><path d="M84 298q66 40 132 0" stroke="#ff8a95" strokeWidth="4" fill="none" strokeDasharray="10 8" /><path d="M96 312l-20 44 28-8 6-30Z" fill="#c21f3c" />
      {play && <g transform="rotate(-8 150 344)"><Letter y={346} s={1.15} /></g>}
    </>
  )
}
const human = (name) => ({ Art: (q) => <Bac name={name} {...q} /> })
export const people = { ...Object.fromEntries(Object.keys(WHO).map((k) => [k, human(k)])), 'tt-cop': { Art: Tiger } }

/* ---------- Do vat tren canh ---------- */
// Cay cau: than manh, buong qua duoi tan
const Areca = ({ x, y, h, c = '#3f9a5a', c2 = '#77c46a', trunk = '#9a8468', wait = 0 }) => (
  <g transform={`translate(${x} ${y})`}><path d={`M-6 0q8 ${h / 2} 2 ${h}h14q0-${h / 2}-6-${h}Z`} fill={trunk} />{range(Math.floor(h / 26)).map((i) => <path key={i} d={`M-5 ${22 + i * 26}q8 5 15 0`} stroke="#fff" strokeWidth="2" opacity="0.28" fill="none" />)}
    <g className="film-sway" style={{ transformOrigin: '0px 0px', animationDelay: `${-wait}s` }}>{[-168, -138, -112, -68, -40, -10].map((a, i) => <g key={a} transform={`rotate(${a})`}><path d="M0 0Q40-20 84 14" stroke={i % 2 ? c : c2} strokeWidth="4" fill="none" />{range(8).map((j) => <path key={j} d={`M${10 + j * 9} ${-6 + j * j * 0.24}l${8} ${18}M${10 + j * 9} ${-6 + j * j * 0.24}l12 -${12}`} stroke={i % 2 ? c : c2} strokeWidth="5" strokeLinecap="round" />)}</g>)}</g>
    {[[-8, 14], [4, 16], [12, 12], [-2, 25], [8, 26]].map(([a, b]) => <ellipse key={`${a}${b}`} cx={a} cy={b} rx="5.4" ry="6.6" fill="#ffa23c" />)}</g>
)
// Mai rom nhieu lop
const Thatch = ({ x, y, w, h, c = '#d8a552', d = '#a8752f', hi = '#f2cd85' }) => <g><path d={`M${x - 34} ${y}Q${x + w * 0.1} ${y - h * 0.5} ${x + w * 0.2} ${y - h}h${w * 0.6}Q${x + w * 0.9} ${y - h * 0.5} ${x + w + 34} ${y}q-${w / 2 + 34} 18-${w + 68} 0Z`} fill={c} />{range(4).map((r) => <path key={r} d={`M${x - 26 + r * w * 0.055} ${y - r * h * 0.24}q${w / 2 + 26 - r * w * 0.055} 14 ${w + 52 - r * w * 0.11} 0`} stroke={d} strokeWidth="4" strokeDasharray="9 6" fill="none" />)}<path d={`M${x + w * 0.18} ${y - h}h${w * 0.64}`} stroke={hi} strokeWidth="13" strokeLinecap="round" />{range(Math.floor(w / 13)).map((i) => <path key={i} d={`M${x - 26 + i * 15} ${y - 1}l-3 ${11 + (i % 3) * 5}`} stroke={i % 2 ? c : d} strokeWidth="5" strokeLinecap="round" />)}</g>
// Mai ngoi ta dau dao cong
const BacRoof = ({ x, y, w, h, c = '#a8472f', e = '#e08a5a' }) => <g><path d={`M${x - 40} ${y - 14}Q${x - 14} ${y} ${x + 6} ${y - h * 0.5}Q${x + 14} ${y - h * 0.8} ${x + 26} ${y - h}h${w - 52}Q${x + w - 14} ${y - h * 0.8} ${x + w - 6} ${y - h * 0.5}Q${x + w + 14} ${y} ${x + w + 40} ${y - 14}q-8 24-34 24H${x - 6}q-26 0-34-24Z`} fill={c} />{range(3).map((r) => <path key={r} d={`M${x - 8 + r * 8} ${y - 6 - r * h * 0.27}h${w + 16 - r * 16}`} stroke={e} strokeWidth="3.4" strokeDasharray="2 8" strokeLinecap="round" />)}<path d={`M${x + 22} ${y - h - 2}h${w - 44}`} stroke={e} strokeWidth="9" strokeLinecap="round" /><path d={`M${x - 40} ${y - 14}q-4-12-14-14M${x + w + 40} ${y - 14}q4-12 14-14`} stroke={e} strokeWidth="6" fill="none" strokeLinecap="round" /></g>
const Parasol = ({ x, y, s = 1, c, d = '#ffe08a', wait = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g className="film-sway" style={{ transformOrigin: '0px 200px', animationDelay: `${-wait}s` }}><path d="M0-10v230" stroke="#6b3d1c" strokeWidth="6" /><path d="M-54 10Q-40-34 0-38q40 4 54 48Z" fill={c} /><path d="M-54 10v20q54 14 108 0V10q-54 14-108 0Z" fill={d} />{range(10).map((i) => <path key={i} d={`M${-50 + i * 11} 32v13`} stroke={c} strokeWidth="5" strokeLinecap="round" />)}<path d="M-20 14Q-18-16 0-38M20 14Q18-16 0-38" stroke={d} strokeWidth="3" fill="none" /><circle cy="-42" r="6" fill={d} /></g></g>
const Pennant = ({ x, y, c, d, flip, wait = 0 }) => <g transform={`translate(${x} ${y})`}><path d="M0-10v290" stroke="#6b3d1c" strokeWidth="6" strokeLinecap="round" /><circle cy="-14" r="6" fill={GOLD} /><g transform={flip ? 'scale(-1 1)' : undefined}><g className="film-sway" style={{ transformOrigin: '0px 20px', animationDelay: `${-wait}s` }}><path d="M0 0q36 18 78 4-14 26 0 52-40 14-78-4Z" fill={c} /><path d="M8 12q26 10 52 3-6 14 0 28-26 6-52-3Z" fill={d} /></g></g></g>
const Pot = ({ x, y, s = 1, c = '#8a5236' }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-22-56h44l-6 12q34 14 28 46-8 30-44 30T-44 2q-6-32 28-46Z" fill={c} /><path d="M-24-56h48" stroke="#c98a62" strokeWidth="9" strokeLinecap="round" /><path d="M-32-14q32 12 64 0" stroke="#c98a62" strokeWidth="4" fill="none" /></g>

/* ---------- Boi canh ---------- */
// Cong nha truong gia: tam quan gach, canh cua son do
function Gate({ night }) {
  const k = night ? { s: [['0', '#14204c'], ['1', '#5a5a9a']], wall: '#8a5a62', w2: '#6b4250', g: '#4a4468', t: '#2f6a66' } : { s: [['0', '#6fb6e0'], ['0.55', '#ffe3b8'], ['1', '#ffd09a']], wall: '#d98a5c', w2: '#b5633f', g: '#d9b07a', t: '#3f9a5a' }
  return (
    <>
      <defs><Grad id="tt-gs" stops={k.s} /><Glow id="tt-gl" color="#ffe9b0" /><Glow id="s-lamp" color="#ffb25a" a={0.7} /><Grad id="tt-gd" h stops={[[0, '#a82f2a'], [0.5, '#d2483a'], [1, '#8f2424']]} /></defs>
      <rect width="400" height="720" fill="url(#tt-gs)" />{night ? <><Stars /><Moon x={330} y={120} r={24} id="tt-gl" /></> : <><circle cx="316" cy="150" r="130" fill="url(#tt-gl)" className="film-glow" /><Cloud x={30} y={140} /><Cloud x={260} y={196} s={0.7} /><Birds /></>}
      <Areca x={44} y={150} h={330} c={k.t} /><Areca x={96} y={210} h={270} c={k.t} wait={1.4} /><Areca x={362} y={176} h={300} c={k.t} wait={2.4} />
      {/* Nha ngoi ben trong tuong */}
      <BacRoof x={150} y={250} w={220} h={52} c={night ? '#5a3040' : '#8f4a3a'} e="#c98262" /><path d="M160 256h200v60H160Z" fill={night ? '#7a5a5a' : '#f0d0a0'} />
      <path d="M0 306h400v200H0Z" fill={k.wall} />{range(9).map((r) => range(12).map((i) => <path key={`${r}-${i}`} d={`M${i * 36 - (r % 2) * 18} ${312 + r * 21}h32v16h-32Z`} fill={(i * 5 + r * 3) % 4 ? k.w2 : '#e8a878'} opacity={night ? 0.35 : 0.45} />))}<path d="M-4 306h408" stroke="#7a3a2a" strokeWidth="16" /><path d="M-4 299h408" stroke="#e0a070" strokeWidth="4" strokeDasharray="12 5" />
      {/* Cong hai tang mai */}
      <path d="M112 246h30v260h-30ZM258 246h30v260h-30Z" fill="#f3dcae" /><path d="M118 262h18v210h-18ZM264 262h18v210h-18Z" fill="#c23a34" />{[127, 273].map((x) => [288, 326, 364, 402, 440].map((y) => <path key={`${x}${y}`} d={`M${x} ${y - 9}l8 9-8 9-8-9Z`} fill={GOLD} />))}
      <path d="M140 270h120v240H140Z" fill="#5a231c" /><path d="M146 284h52v226h-52ZM202 284h52v226h-52Z" fill="url(#tt-gd)" />{[156, 172, 188, 212, 228, 244].map((x) => [304, 326, 408, 430].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={GOLD} />))}{[186, 214].map((x) => <g key={x}><circle cx={x} cy="366" r="9" fill={GOLD} /><circle cx={x} cy="378" r="10" fill="none" stroke="#ffe08a" strokeWidth="4" /></g>)}
      <path d="M118 234h164v36H118Z" fill="#7a2a22" stroke={GOLD} strokeWidth="4" /><g fill={GOLD}>{[152, 176, 200, 224, 248].map((x) => <path key={x} d={`M${x} 242l9 10-9 10-9-10Z`} />)}</g><BacRoof x={112} y={234} w={176} h={40} /><path d="M150 164h100v32H150Z" fill="#f3dcae" /><path d="M172 172h16v24h-16ZM212 172h16v24h-16Z" fill="#7a3a2a" /><BacRoof x={150} y={166} w={100} h={32} />
      <Lantern x={104} y={292} r={15} /><Lantern x={296} y={292} r={15} wait={1.3} />
      <path d="M0 500q200-14 400 0v220H0Z" fill={k.g} /><path d="M134 506h132l54 214H80Z" fill={night ? '#6a6486' : '#eccf9c'} />{range(6).map((i) => <path key={i} d={`M${130 - i * 8} ${522 + i * 30}h${140 + i * 16}`} stroke={night ? '#4a4468' : '#c99a62'} strokeWidth="3" />)}
      {[[74, 1], [326, -1]].map(([x, f]) => <g key={x} transform={`translate(${x} 470) scale(${f} 1)`}><path d="M-24 40h52v16h-52Z" fill="#8f97a0" /><path d="M-18 40q-6-44 8-56-4-22 14-26 22 0 22 20 0 12-10 14 14 20 8 48Z" fill="#b9c1c8" /><circle cx="10" cy="-26" r="3.4" fill="#3a4048" /><path d="M4-14q10 6 18 0" stroke="#5a6068" strokeWidth="3" fill="none" /></g>)}{!night && <Petals fill="#ffd05a" n={9} />}
    </>
  )
}

// Khung cui: hinh chinh cua phim, dat giua canh
const Loom = () => (
  <g>
    <g stroke="#6b3d1c" strokeWidth="11" strokeLinecap="round"><path d="M140 244v196M260 244v196M130 262h140M130 420h140" /></g><path d="M140 246v190M260 246v190" stroke="#b87a42" strokeWidth="4" />
    <path d="M152 262h96v84h-96Z" fill="#fff6e0" opacity="0.35" /><g stroke="#fff3d0" strokeWidth="1.7">{range(20).map((i) => <path key={i} d={`M${153 + i * 5} 264v84`} />)}</g><path d="M150 346h100v68H150Z" fill="#ff8a7a" /><g stroke="#ffe39a" strokeWidth="4" fill="none"><path d="M150 362l10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8 10 8 10-8" /><path d="M150 390h100" stroke="#fff3d0" /></g><path d="M146 404h108" stroke="#8a5430" strokeWidth="17" strokeLinecap="round" /><path d="M150 404h100" stroke="#ff8a7a" strokeWidth="9" strokeLinecap="round" />
    <g className="film-sway" style={{ transformOrigin: '200px 250px', animationDuration: '3s' }}><path d="M146 318h108M146 334h108" stroke="#8a5430" strokeWidth="7" strokeLinecap="round" /><path d="M154 326h92" stroke="#ffd98a" strokeWidth="8" strokeDasharray="3 4" /><path d="M168 326V250M232 326V250" stroke="#caa06a" strokeWidth="2.6" /></g>
  </g>
)
function HutScene({ night }) {
  const k = night
    ? { s: [[0, '#101b47'], [0.6, '#3a4f96'], [1, '#6f7cc0']], f: '#243a5e', b: '#1f4d4c', g: '#2d4d50', w: '#9a7350', y: '#5f6a6c' }
    : { s: [[0, '#8fd0e8'], [0.6, '#fdf0c4'], [1, '#ffe0a0']], f: '#9cc7a0', b: '#4f9a5a', g: '#a8c46a', w: '#c99a62', y: '#e0c088' }
  return (
    <>
      <defs><Grad id="tt-hs" stops={k.s} /><Glow id="tt-hm" color="#e8f0ff" /><Glow id="tt-hw" color="#ffcf7a" /><Grad id="tt-hin" stops={night ? [[0, '#6a3f2a'], [1, '#a8683a']] : [[0, '#8a5a38'], [1, '#c08a55']]} /></defs>
      <rect width="400" height="720" fill="url(#tt-hs)" />{night ? <><Stars n={40} h={260} /><Moon x={318} y={126} r={34} id="tt-hm" /></> : <><circle cx="318" cy="130" r="120" fill="url(#tt-hw)" className="film-glow" /><Cloud x={26} y={150} /><Birds /></>}
      <path d="M0 330q70-60 150-26 90-54 250 6v120H0Z" fill={k.f} />
      {/* Bui tre dang ngo */}
      {[[14, -4], [34, 2], [52, 7], [374, -6], [392, -2]].map(([x, l], i) => <g key={x} className="film-sway" style={{ transformOrigin: `${x}px 480px`, animationDelay: `${-i * 0.7}s` }}><path d={`M${x} 490Q${x} 260 ${x + l * 5} 110`} stroke={k.b} strokeWidth="9" fill="none" strokeDasharray="38 3" />{range(6).map((j) => <path key={j} d={`M${x + l * (3 - j * 0.4)} ${150 + j * 44}q${j % 2 ? 26 : -26} -8 ${j % 2 ? 44 : -44} 14 ${j % 2 ? -24 : 24} 6 ${j % 2 ? -44 : 44} -14Z`} fill={k.b} />)}</g>)}
      <Mist y={336} o={night ? 0.16 : 0.4} />
      <path d="M0 440q200-20 400 0v280H0Z" fill={k.g} />
      {/* Nha tranh mo mat truoc, den dau ben trong */}
      <path d="M76 236h248v214H76Z" fill="url(#tt-hin)" />{range(9).map((i) => <path key={i} d={`M${84 + i * 29} 236v212`} stroke="#5a3420" strokeWidth="2.6" opacity="0.45" />)}<circle cx="200" cy="330" r="150" fill="url(#tt-hw)" className="film-glow" opacity={night ? 0.95 : 0.35} />
      {[78, 316].map((x) => <path key={x} d={`M${x - 6} 230h14v222h-14Z`} fill="#6b4226" />)}<path d="M72 236h256" stroke="#6b4226" strokeWidth="12" /><Loom />
      <g><path d="M94 342h34v104H94Z" fill="#7a4a2a" /><path d="M90 338h42" stroke="#b87a42" strokeWidth="9" strokeLinecap="round" />{[['#4f7fc0', 324], ['#e0705a', 314], ['#f0d080', 304]].map(([c, y]) => <path key={y} d={`M96 ${y}h30v9H96Z`} fill={c} />)}</g>
      <g transform="translate(294 334)"><path d="M-14 26h28v84h-28Z" fill="#7a4a2a" /><path d="M-12 24q-2-14 12-14t12 14Z" fill="#c98a52" /><circle r="40" cy="0" fill="url(#tt-hw)" className="film-glow" /><path className="film-shimmer" d="M0 10q-9-10 0-26 9 16 0 26Z" fill="#fff0b0" /></g>
      <Thatch x={66} y={240} w={268} h={92} c={night ? '#a88350' : '#dcae60'} d={night ? '#6b4f34' : '#a8752f'} hi={night ? '#d0ac74' : '#f6d890'} />
      <path d="M156 176l26-16 24 18-22 14Z" fill="#6f8a5a" opacity="0.8" /><path d="M228 200l26-8 8 20-26 8Z" fill="#8a5a3a" opacity="0.8" />
      <path d="M60 452q140-14 280 0l50 268H10Z" fill={k.y} /><Pot x={62} y={470} /><Pot x={350} y={476} s={0.8} c="#6a4a5a" />{[[104, 480], [122, 488], [286, 484]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y}) scale(${i === 2 ? -1 : 1} 1)`}><path d="M-12 4q-6-14 6-14 4 0 8 6l8-12q8 0 6 8 4 16-10 18-14 2-18-6Z" fill={i ? '#ffe08a' : '#d9693a'} /><path d="M16-10l6 3-6 2Z" fill="#f08a2a" /></g>)}
      {night && <g fill="#fff2a0">{range(12).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.8}s` }} cx={20 + ((i * 71) % 360)} cy={260 + ((i * 47) % 220)} r="2.6" />)}</g>}
    </>
  )
}

function Exam() {
  return (
    <>
      <defs><Grad id="tt-es" stops={[[0, '#7fd0d8'], [0.5, '#e4f6e0'], [1, '#fff3c4']]} /><Glow id="tt-eg" color="#fffbe0" /></defs>
      <rect width="400" height="720" fill="url(#tt-es)" /><circle cx="200" cy="170" r="190" fill="url(#tt-eg)" className="film-glow" /><Cloud x={-10} y={150} /><Cloud x={290} y={136} s={1.1} /><Cloud x={70} y={210} s={0.6} /><Birds stroke="#3f6f78" />
      <path d="M0 390q60-80 130-40 70-70 140 0 60-40 130 30v80H0Z" fill="#8fc8b0" /><path d="M0 420q100-40 200-10t200-10v80H0Z" fill="#62ab8c" />
      {/* Lau cong truong thi */}
      <path d="M96 260h208v190H96Z" fill="#f6e2b8" />{[100, 148, 238, 286].map((x) => <path key={x} d={`M${x} 256h14v194h-14Z`} fill="#b8352f" />)}<path d="M166 306q34-34 68 0v144h-68Z" fill="#6a2a24" /><path d="M166 306q34-34 68 0v144h-68Z" fill="url(#tt-eg)" opacity="0.45" /><BacRoof x={90} y={262} w={220} h={44} c="#3f8f7c" e="#a8e0c0" />
      <path d="M134 176h132v44H134Z" fill="#f6e2b8" />{[138, 168, 222, 252].map((x) => <path key={x} d={`M${x} 174h10v46h-10Z`} fill="#b8352f" />)}<BacRoof x={128} y={180} w={144} h={42} c="#3f8f7c" e="#a8e0c0" /><circle cx="200" cy="124" r="11" fill="#ff9a3c" /><path d="M172 134q10-18 24-10M228 134q-10-18-24-10" stroke={GOLD} strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Bang vang */}
      <g><path d="M172 200h56v60h-56Z" fill="#ffd23c" stroke="#b8352f" strokeWidth="5" /><g stroke="#8f2a24" strokeWidth="4" strokeLinecap="round"><path d="M184 214v32M200 210v40M216 214v32" strokeDasharray="7 5" /></g></g>
      <Pennant x={48} y={190} c="#e2414a" d="#ffd23c" /><Pennant x={352} y={190} c="#3f7ac0" d="#fff3c4" flip wait={1.5} />
      <path d="M0 444q200-14 400 0v276H0Z" fill="#d8c48a" />
      {/* Leu thi */}
      {[[-10, 0], [70, 0], [150, 0], [230, 0], [310, 0], [-40, 1], [50, 1], [260, 1], [350, 1]].map(([x, r], i) => <g key={i} transform={`translate(${x + 40} ${456 + r * 54}) scale(${1 + r * 0.35})`}><path d="M-32 34L-20-8q20-14 40 0l12 42Z" fill={i % 2 ? '#e8d6a0' : '#cfb878'} /><path d="M-32 34L-20-8q4 20-2 42Z" fill="#a8935a" /><path d="M-10 34q0-26 10-26t10 26Z" fill="#6a5434" /><circle cy="18" r="6" fill="#f3c9a0" /><path d="M-6 15q0-9 6-9t6 9Z" fill={INK} /></g>)}
    </>
  )
}

const Horse = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className="film-sway" style={{ transformOrigin: '-92px -40px' }} d="M-90-44q-40 6-36 60 2 26-10 44 34-10 34-50 0-26 20-36Z" fill="#e2dcea" />
    {[-70, -48, 42, 62].map((q, i) => <path key={q} d={`M${q - 9} 10l${i % 2 ? 4 : -4} 82h20l4-82Z`} fill={i % 2 ? '#fff' : '#e4deec'} />)}{[-70, -48, 42, 62].map((q, i) => <path key={q} d={`M${q - 9 + (i % 2 ? 4 : -4)} 86h20v12h-22Z`} fill="#5a4a5a" />)}
    <path d="M-94-30q10-34 70-28 50 6 72-8 14-40 34-64l26 6q-6 60-22 88 4 60-30 62-70 10-130-2-26-12-20-54Z" fill="#fff" /><path d="M70-132l2-26 14 20ZM88-136l12-22 4 24ZM90-134q34 14 44 46-4 14-18 12-20-10-42-12-12-30 16-46Z" fill="#fff" /><circle cx="100" cy="-110" r="4.6" fill={INK} /><path d="M118-84q8 4 14-2" stroke="#b0a4b8" strokeWidth="3" fill="none" /><path d="M76-140q-30 12-42 70l-10 14q34 2 50-32Z" fill="#cfc4dc" />
    <path d="M74-96q26-8 44 8M106-134l16 46" stroke="#e2314d" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M-52-66q40-14 74 0l6 46q-44 14-86 0Z" fill="#e2314d" stroke={GOLD} strokeWidth="5" /><path d="M-40-70q0-20 16-16 14 12 34 0 12 0 8 18Z" fill="#8f3a26" /><circle cx="52" cy="-32" r="13" fill="#ff5f7a" stroke={GOLD} strokeWidth="4" />
  </g>
)
function VinhQuy() {
  return (
    <>
      <defs><Grad id="tt-vs" stops={[[0, '#4fb0e8'], [0.5, '#c4ecf4'], [1, '#fdf6c8']]} /><Glow id="tt-vg" color="#fff8c0" /><Grad id="tt-vr" stops={[[0, '#b8dc62'], [1, '#6fae3c']]} /></defs>
      <rect width="400" height="720" fill="url(#tt-vs)" /><circle cx="70" cy="130" r="120" fill="url(#tt-vg)" className="film-glow" /><circle cx="70" cy="130" r="28" fill="#fffbe0" /><Cloud x={150} y={140} /><Cloud x={300} y={190} s={0.8} /><Birds stroke="#2f5a78" />
      <path d="M0 330q100-60 200-20t200-20v90H0Z" fill="#86c0a0" /><path d="M0 360h400v110H0Z" fill="url(#tt-vr)" />{range(5).map((i) => <path key={i} d={`M0 ${372 + i * 18}q200-10 400 0`} stroke="#e4f08a" strokeWidth="3" opacity="0.6" fill="none" />)}
      {/* Cay da dau lang */}
      <path d="M322 480q14-120-4-210l40-10q20 40 26 220Z" fill="#7a5238" />{[334, 352, 370].map((x, i) => <path key={x} d={`M${x} 250q${i * 3 - 4} 110 ${i * 5 - 6} 230`} stroke="#a87a52" strokeWidth="5" fill="none" />)}{[[300, 210, 52], [350, 176, 62], [398, 220, 56], [336, 244, 46], [280, 248, 34]].map(([x, y, r], i) => <circle key={x} cx={x} cy={y} r={r} fill={i % 2 ? '#4f9a4a' : '#3f843f'} />)}<circle cx="334" cy="156" r="26" fill="#74b85a" opacity="0.8" />
      {/* Cong lang vom cong */}
      <path d="M44 236h34v240H44ZM154 236h34v240h-34Z" fill="#e8c890" /><path d="M36 220h160v52q-80-44-160 0Z" fill="#d8ac6a" /><path d="M78 300q38-54 76 0v-40H78Z" fill="#d8ac6a" /><BacRoof x={36} y={224} w={160} h={40} c="#9a4a34" /><path d="M86 232h60v22H86Z" fill="#b8352f" stroke={GOLD} strokeWidth="3" /><path d="M44 300h34M44 360h34M154 300h34M154 360h34" stroke="#b8864a" strokeWidth="4" />
      <Pennant x={20} y={260} c="#e2414a" d="#ffd23c" /><Pennant x={214} y={214} c="#8a4fc0" d="#ffd9f0" wait={1} /><Parasol x={128} y={258} s={0.8} c="#ffb02e" d="#e2414a" /><Parasol x={272} y={246} s={0.95} c="#e2414a" wait={1.6} />
      <path d="M0 460q200-14 400 0v260H0Z" fill="#ecd29a" />
      <g>{range(13).map((i) => <g key={i} transform={`translate(${6 + i * 33} ${462 + (i % 2) * 10})`}><path d="M-15 40q0-34 15-34t15 34Z" fill={['#e2705a', '#5a8fc0', '#8fae4a', '#c98ac0'][i % 4]} /><circle r="10" fill="#f6cfa8" />{i % 3 ? <path d="M-24-2L0-20 24-2Z" fill="#f0d28a" stroke="#b8864a" strokeWidth="1.6" /> : <path d="M-11-2q0-13 11-13t11 13Z" fill={INK} />}<path d="M-4 1q2-2 3 0M2 1q2-2 3 0" stroke={INK} strokeWidth="1.6" fill="none" /></g>)}</g>
      <g className="film-boat"><Horse x={206} y={410} s={1.02} /></g><Petals fill="#ff8aa0" n={14} />
    </>
  )
}

function Court() {
  return (
    <>
      <defs><Grad id="tt-cs" stops={[[0, '#6a1420'], [0.6, '#b0322c'], [1, '#d8622f']]} /><Glow id="tt-cg" color="#ffd66a" /><Grad id="tt-cc" h stops={[[0, '#8f1a24'], [0.4, '#e0483a'], [1, '#7a141f']]} /></defs>
      <rect width="400" height="720" fill="url(#tt-cs)" /><circle cx="200" cy="270" r="210" fill="url(#tt-cg)" className="film-glow" />
      {/* Hoanh phi, ria rong chau */}
      <path d="M0 70h400v26H0Z" fill="#3f8f6a" />{range(14).map((i) => <path key={i} d={`M${i * 30 - 4} 96l15 22 15-22Z`} fill={i % 2 ? '#ffd268' : '#3f7ac0'} />)}<path d="M112 116h176v44H112Z" fill="#7a141f" stroke={GOLD} strokeWidth="6" /><g fill="#ffd968">{[144, 172, 200, 228, 256].map((x) => <path key={x} d={`M${x - 8} 128h16v5h-5v12h5v5h-16v-5h5v-12h-5Z`} />)}</g>
      {/* Ngai vang */}
      <g><path d="M124 420V262q-4-30 24-34 10-44 52-48 42 4 52 48 28 4 24 34v158Z" fill="#d8902a" stroke="#8a5210" strokeWidth="4" /><path d="M146 400V268q4-52 54-58 50 6 54 58v132Z" fill="#c22f3a" /><circle cx="200" cy="264" r="30" fill="#ff9a3c" className="film-shimmer" /><circle cx="200" cy="264" r="17" fill="#ffe08a" /><g stroke="#ffe08a" strokeWidth="6" strokeLinecap="round">{range(12).map((i) => <path key={i} d="M200 226v-9" transform={`rotate(${i * 30} 200 264)`} />)}</g>{range(3).map((j) => range(4 - (j % 2)).map((i) => <path key={`${j}${i}`} d={`M${152 + i * 25 + (j % 2) * 12} ${344 + j * 20}q0-16 12-16t12 16M${158 + i * 25 + (j % 2) * 12} ${344 + j * 20}q0-9 6-9t6 9`} stroke="#ffd268" strokeWidth="3.6" fill="none" strokeLinecap="round" />))}<path d="M124 262q-22-2-24-24M276 262q22-2 24-24M178 184q6-24 22-28 16 4 22 28" stroke="#ffd268" strokeWidth="8" fill="none" strokeLinecap="round" /><path d="M112 392h176v34H112Z" fill="#e8a83c" /></g>
      {[[18, 0], [336, 1]].map(([x]) => <g key={x}><path d={`M${x} 96h46v414h-46Z`} fill="url(#tt-cc)" /><path d={`M${x + 8} 470q40-24 28-54t-26-40q-8-30 24-44t2-56q-28-18-24-46t24-46`} stroke={GOLD} strokeWidth="9" fill="none" strokeLinecap="round" /><path d={`M${x + 30} 184l14-10M${x + 34} 192l12 4`} stroke={GOLD} strokeWidth="4" strokeLinecap="round" /><path d={`M${x - 6} 500h58v18h-58Z`} fill="#6f7a84" /></g>)}
      <Parasol x={92} y={222} s={0.9} c="#ffcf3c" d="#e2414a" /><Parasol x={308} y={222} s={0.9} c="#ffcf3c" d="#e2414a" wait={2} />
      <path d="M0 500h400v220H0Z" fill="#8f3a2a" /><path d="M96 424h208l24 28H72ZM72 452h256l24 32H48Z" fill="#b8623c" /><path d="M160 424h80l70 296H90Z" fill="#c22f3a" /><path d="M166 424L98 720M234 424l68 296" stroke={GOLD} strokeWidth="5" />
      {[[72, 440], [328, 440]].map(([x, y]) => <g key={x}><g className="film-steam" fill="none" stroke="#fff3d6" strokeWidth="6" strokeLinecap="round" opacity="0.6"><path d={`M${x} ${y - 40}q-14-20 0-40 12-18 0-38`} /></g><path d={`M${x - 22} ${y - 30}h44q4 30-22 32-26-2-22-32ZM${x - 14} ${y}l-6 22M${x + 14} ${y}l6 22`} fill="#c98a2c" stroke="#8a5210" strokeWidth="4" /></g>)}
    </>
  )
}

// Duong xa: nui xanh lop lop, ai quan
function Road() {
  return (
    <>
      <defs><Grad id="tt-rs" stops={[[0, '#5a6fc0'], [0.42, '#f0a0a8'], [0.62, '#ffdfa8']]} /><Glow id="tt-rg" color="#fff0c0" /><Grad id="tt-rm" stops={[[0, '#8a7fc0'], [1, '#d8a8c0']]} /></defs>
      <rect width="400" height="720" fill="url(#tt-rs)" /><circle cx="206" cy="268" r="170" fill="url(#tt-rg)" className="film-glow" /><circle cx="206" cy="268" r="38" fill="#fffbe0" /><g className="film-drift"><Cloud x={20} y={150} fill="#ffd0d0" /><Cloud x={270} y={176} fill="#ffc4c8" s={1.1} /></g><Birds stroke="#4a3a6a" />
      <path d="M-20 420L50 230q14-16 26 6l34 66 24-40q12-12 24 6l66 152ZM220 420l60-150q12-18 26 0l28 48 26-40q14-14 28 8l50 134Z" fill="url(#tt-rm)" /><path d="M96 430l84-96q18-18 36 0l84 96Z" fill="#b49ac8" /><Mist y={372} o={0.55} /><path d="M0 430q60-70 120-34 70-66 130 6 60-46 150 14v70H0Z" fill="#7a6aa8" />
      {/* Ai quan tren dinh doc */}
      <g fill="#5a4a80"><path d="M262 392h92v-66h12v-12h-14v8h-12v-8h-14v8h-12v-8h-14v8h-12v-8h-14v8h-12v-8h-14v12h18ZM354 392l60-34v-20l-60 30ZM262 392l-70 28v-18l70-34Z" /></g><path d="M290 392v-24q18-22 36 0v24Z" fill="#ffcf8a" /><BacRoof x={276} y={314} w={64} h={24} c="#4a3a70" e="#a890d0" />
      <path d="M0 440q120-36 220-8t180-10v298H0Z" fill="#8aa86a" /><path d="M0 500q160-30 400 10v210H0Z" fill="#6a8f58" />
      <path d="M308 394q-20 30-90 40-100 14-40 40 80 24 60 80-20 60-90 166h210q-20-120-30-170-14-60-90-86-30-14 20-28 60-16 62-42Z" fill="#f3d6a0" /><path d="M200 446q-30 14 20 30 56 24 46 86" stroke="#d8ae74" strokeWidth="5" strokeDasharray="16 12" fill="none" />
      {/* Cay thong, bia moc */}
      {[[30, 470, 1.1], [82, 446, 0.8], [368, 480, 1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-6 30Q2-70 14-130" stroke="#5b3b34" strokeWidth="13" fill="none" /><path d="M8-70l-40-16M10-96l34-14" stroke="#5b3b34" strokeWidth="7" />{[[-40, -92, 40], [10, -140, 46], [48, -116, 36], [-6, -110, 34]].map(([a, b, r], i) => <g key={a}><ellipse cx={a} cy={b} rx={r} ry={r * 0.42} fill={i % 2 ? '#3f7a62' : '#2f6656'} /><ellipse cx={a - 6} cy={b - 6} rx={r * 0.6} ry={r * 0.18} fill="#6fae84" opacity="0.7" /></g>)}</g>)}
      <path d="M118 490v-40q14-14 28 0v40Z" fill="#b9b2c0" stroke="#7a7088" strokeWidth="3" /><path d="M126 458h12M126 468h12M126 478h12" stroke="#7a7088" strokeWidth="3" /><Petals fill="#ffd08a" n={9} />
    </>
  )
}

// Cung nuoc Tan: den, dong, do tham
function Qin() {
  return (
    <>
      <defs><Grad id="tt-qs" stops={[[0, '#0f1e26'], [0.6, '#1f4448'], [1, '#2f5a54']]} /><Glow id="tt-qg" color="#7fe8d0" a={0.6} /><Glow id="tt-qf" color="#ffb04a" /><Grad id="tt-qc" h stops={[[0, '#12171f'], [0.4, '#46505e'], [1, '#0f131a']]} /></defs>
      <rect width="400" height="720" fill="url(#tt-qs)" /><circle cx="200" cy="250" r="190" fill="url(#tt-qg)" className="film-glow" />
      {/* Vach dong khac hinh thu */}
      <path d="M104 118h192v250H104Z" fill="#23383c" stroke="#8a9a5a" strokeWidth="7" /><circle cx="200" cy="222" r="76" fill="#1a2c30" stroke="#c9a24a" strokeWidth="7" /><circle cx="200" cy="222" r="54" fill="none" stroke="#8a9a5a" strokeWidth="4" strokeDasharray="16 8" /><g>{range(4).map((i) => <path key={i} d="M200 214q-18-16 0-38 18 22 0 38Z" fill="#c9a24a" transform={`rotate(${i * 90} 200 222)`} />)}{range(8).map((i) => <circle key={i} cx="200" cy="157" r="4.6" fill="#e8c868" transform={`rotate(${i * 45 + 22} 200 222)`} />)}<circle cx="200" cy="222" r="13" fill="#e8c868" /><circle cx="200" cy="222" r="6" fill="#ff7a45" className="film-shimmer" /></g>
      {[[118, 132], [268, 132], [118, 322], [268, 322]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x} ${y}h28v28h-28v-18h16v8h-6`} stroke="#c9a24a" strokeWidth="4" fill="none" />)}
      {[8, 336].map((x) => <g key={x}><path d={`M${x} 64h56v450h-56Z`} fill="url(#tt-qc)" />{[130, 250, 370].map((y) => <path key={y} d={`M${x - 3} ${y}h62v16h-62Z`} fill="#c9a24a" />)}<path d={`M${x - 8} 498h72v22h-72Z`} fill="#39424c" /></g>)}
      {[72, 288].map((x, i) => <g key={x} className="film-sway" style={{ transformOrigin: `${x + 20}px 80px`, animationDelay: `${-i * 1.7}s` }}><path d={`M${x} 70h40v196l-20 26-20-26Z`} fill="#8f1f28" stroke="#17121a" strokeWidth="5" /><path d={`M${x + 20} 108l14 18-14 18-14-18ZM${x + 20} 166l14 18-14 18-14-18Z`} fill="#17121a" stroke="#e8c868" strokeWidth="3" /></g>)}
      <path d="M0 62h400v32H0Z" fill="#17121a" />{range(14).map((i) => <path key={i} d={`M${i * 30 - 6} 78h9v-8h10v18h-26`} stroke="#c9a24a" strokeWidth="3" fill="none" />)}
      {/* Dinh dong lua chay */}
      <g><circle cx="200" cy="340" r="90" fill="url(#tt-qf)" className="film-glow" /><path className="film-shimmer" d="M200 374q-34-14-18-50 6 10 12 8-2-30 14-44 0 22 12 34 14 20 6 40-8 10-26 12Z" fill="#ff8a3a" /><path className="film-shimmer" style={{ animationDelay: '-1s' }} d="M200 372q-16-10-6-30 8 6 8-12 14 16 12 30-4 10-14 12Z" fill="#ffe08a" /><path d="M140 366h120l-10 60H150Z" fill="#4f7a64" stroke="#c9a24a" strokeWidth="4" /><path d="M146 366v-24h12v24M242 366v-24h12v24" stroke="#c9a24a" strokeWidth="6" fill="none" /><path d="M156 426l-6 40h18l6-40ZM226 426l6 40h18l-6-40Z" fill="#3a5a4c" /><path d="M160 386h16v16h-8M184 386h16v16h-8M208 386h16v16h-8M232 386h12v16" stroke="#c9d08a" strokeWidth="4" fill="none" /></g>
      <path d="M0 458h400v262H0Z" fill="#232a34" /><path d="M0 480h400M0 520h400M140 458L60 720M260 458l80 262" stroke="#46505e" strokeWidth="3" /><path d="M170 462h60l50 258H120Z" fill="#7a1c26" />
    </>
  )
}

// Chua nuoc Tan. night = tuong da duoc an het, chi con toa sen va vun che lam
function Temple({ night }) {
  return (
    <>
      <defs><Grad id="tt-ts" stops={[[0, '#2a1a3a'], [0.6, '#5a3450'], [1, '#7a4a4a']]} /><Glow id="tt-tw" color="#ffe0a0" /><Grad id="tt-tb" stops={[[0, '#d99a4a'], [1, '#8f5426']]} /></defs>
      <rect width="400" height="720" fill="url(#tt-ts)" />{range(11).map((i) => <path key={i} d={`M${i * 40} 60v400`} stroke="#3a2238" strokeWidth="4" opacity="0.7" />)}
      <path d="M22 0h60l150 480H60Z" fill="#fff0c0" opacity="0.16" className="film-glow" /><circle cx="200" cy="240" r="176" fill="url(#tt-tw)" className="film-glow" />
      {/* Cua so tron co song */}
      {[52, 348].map((x) => <g key={x}><circle cx={x} cy="196" r="36" fill="#ffe6ac" stroke="#7a4430" strokeWidth="8" /><path d={`M${x - 14} 164v64M${x} 160v72M${x + 14} 164v64`} stroke="#7a4430" strokeWidth="5" /></g>)}
      <circle cx="200" cy="196" r="92" fill="none" stroke="#ffd268" strokeWidth="6" className="film-shimmer" /><circle cx="200" cy="196" r="108" fill="none" stroke="#ffe9a8" strokeWidth="3" strokeDasharray="3 12" strokeLinecap="round" />
      {night ? <g><path d="M160 380q12-22 38-18t42 18Z" fill="#c98840" /><g fill="#e8b878">{range(14).map((i) => <circle key={i} cx={146 + ((i * 29) % 110)} cy={374 - ((i * 7) % 14)} r={2 + (i % 3)} />)}</g><path d="M176 330q6-10 0-22M200 322q6-12 0-26M224 330q6-10 0-22" stroke="#fff3d0" strokeWidth="4" fill="none" strokeLinecap="round" className="film-steam" /></g> : (
        <g>
          <path d="M136 378q-14-44 20-60 8-50 44-56 36 6 44 56 34 16 20 60-64 20-128 0Z" fill="url(#tt-tb)" /><path d="M156 318q10 40 44 46 34-6 44-46" stroke="#f4cd8a" strokeWidth="5" fill="none" /><path d="M176 268q8 50 60 62M168 290q10 40 52 52" stroke="#f0c27a" strokeWidth="4" fill="none" opacity="0.8" />
          <path d="M140 366q36-22 60-10 24-12 60 10-34 22-60 14-26 8-60-14Z" fill="#c07c38" stroke="#f0c27a" strokeWidth="3" /><path d="M178 350q22 14 44 0l-6 16h-32Z" fill="#e8b468" />
          <path d="M186 240h28v26q-14 10-28 0Z" fill="#b87434" /><path d="M162 200q0-44 38-44t38 44q0 48-38 54-38-6-38-54Z" fill="#dba250" />{[160, 240].map((x) => <path key={x} d={`M${x} 194q${x < 200 ? -9 : 9} 20 0 44`} stroke="#dba250" strokeWidth="9" fill="none" strokeLinecap="round" />)}<path d="M160 192q-2-46 40-48 42 2 40 48-16-24-40-24t-40 24Z" fill="#7a451e" /><ellipse cx="200" cy="140" rx="17" ry="14" fill="#7a451e" />{range(12).map((i) => <circle key={i} cx={168 + ((i * 13) % 66)} cy={158 + ((i * 7) % 16)} r="3" fill="#a8683a" />)}<circle cx="200" cy="180" r="4" fill="#fff0b8" /><g fill="none" stroke="#6b3818" strokeWidth="3.4" strokeLinecap="round"><path d="M176 204q9 7 18 0M206 204q9 7 18 0M200 208q4 9-1 12M189 230q11 8 22 0" /></g>
          {/* Lac va gung lam tam trong khoi che lam */}
          <g fill="#ffe6b0">{range(20).map((i) => <ellipse key={i} cx={150 + ((i * 41) % 102)} cy={290 + ((i * 23) % 76)} rx="3.4" ry="2.4" transform={`rotate(${i * 40} ${150 + ((i * 41) % 102)} ${290 + ((i * 23) % 76)})`} opacity="0.85" />)}</g>
        </g>
      )}
      {/* Toa sen, ban tho */}
      <g>{range(9).map((i) => <path key={i} d="M-17 0q0-30 17-38 17 8 17 38Z" transform={`translate(${124 + i * 19} 408)`} fill={i % 2 ? '#ff9fb4' : '#ffc4d0'} stroke="#c2577a" strokeWidth="2" />)}<path d="M96 406h208v18H96Z" fill="#c23a34" stroke={GOLD} strokeWidth="4" /><path d="M108 424h184v62H108Z" fill="#7a2a26" /><path d="M126 444h148M140 462h120" stroke={GOLD} strokeWidth="4" strokeDasharray="14 8" /></g>
      <Pot x={64} y={440} s={1.1} c="#4f6f8a" /><g className="film-shimmer"><ellipse cx="64" cy="378" rx="24" ry="6" fill="#8fd8f0" /></g><g transform="translate(336 430)"><path d="M-22-10h44q2 26-22 28-24-2-22-28Z" fill="#c98a2c" stroke="#8a5210" strokeWidth="3" /><path d="M-8-10v-44M0-10v-54M8-10v-40" stroke="#c23a4a" strokeWidth="3" /><g className="film-steam" stroke="#fff" strokeWidth="4" fill="none" opacity="0.6"><path d="M0-68q-10-16 0-32 8-14 0-30" /></g></g>
      <path d="M0 480h400v240H0Z" fill="#4a2c34" /><path d="M0 502h400M0 540h400M60 480L0 600M340 480l60 120" stroke="#6b4448" strokeWidth="4" /><g fill="#ffe9b0">{range(12).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.7}s` }} cx={40 + ((i * 67) % 320)} cy={130 + ((i * 53) % 320)} r="2.4" />)}</g>
    </>
  )
}

function Forest({ night }) {
  const k = night ? { s: [[0, '#0c2438'], [0.6, '#1f5a66'], [1, '#3f8a80']], a: '#1d4f5c', b: '#143c46', c: '#0d2a34', l: '#1f6a5a', l2: '#2f8a6c', g: '#1c4a44' } : { s: [[0, '#a8e0d0'], [1, '#f0f8c8']], a: '#8fc8b0', b: '#5a9f86', c: '#3a6a54', l: '#4fa868', l2: '#8fd07a', g: '#5a9a58' }
  const Trunk = ({ x, w, l }) => <g><path d={`M${x} 520q${l * 0.4} -200 ${l} -520h${w}q${-l * 0.2} 300 ${w * 0.3} 520Z`} fill={k.c} /><path d={`M${x + w * 0.5 + l * 0.3} 430q10-160 ${l * 0.5} -340`} stroke={k.b} strokeWidth="5" fill="none" />{range(4).map((i) => <path key={i} className="film-sway" style={{ transformOrigin: `${x + l + 10}px ${60}px`, animationDelay: `${-i}s` }} d={`M${x + l + i * 14 - 12} 60q${8 - i * 5} ${100 + i * 30} ${i * 4} ${190 + ((i * 53) % 90)}`} stroke={k.l} strokeWidth="4" fill="none" />)}</g>
  return (
    <>
      <defs><Grad id="tt-fs" stops={k.s} /><Glow id="tt-fm" color="#e0fff0" /><Glow id="tt-fl" color="#ffd66a" /></defs>
      <rect width="400" height="720" fill="url(#tt-fs)" />{night && <><Stars n={26} h={220} /><Moon x={232} y={140} r={40} id="tt-fm" /></>}
      <path d="M40 420L160 200q20-26 44 0l50 92 30-34q16-14 32 6l110 156Z" fill={k.a} /><path d="M160 200q20-26 44 0l16 30-22-8-16 14-12-14-24 10Z" fill="#eafff4" opacity="0.6" /><Mist y={330} o={0.3} /><path d="M0 420q100-90 200-30t200-30v120H0Z" fill={k.b} />
      {/* Mieu than nui, bac da */}
      <g><path d="M160 454h80l22 40H138Z" fill="#5f7a7c" /><path d="M150 474h100" stroke="#8fa8a4" strokeWidth="4" /><path d="M166 380h68v76h-68Z" fill="#a8502f" /><path d="M184 396h32v60h-32Z" fill="#ffd66a" className="film-shimmer" /><circle cx="200" cy="420" r="66" fill="url(#tt-fl)" className="film-glow" /><BacRoof x={158} y={384} w={84} h={34} c="#3a5a58" e="#8fc0a8" /></g>
      <Mist y={440} o={0.28} /><Trunk x={-14} w={64} l={-6} /><Trunk x={344} w={70} l={14} /><Trunk x={76} w={22} l={-10} /><Trunk x={302} w={20} l={12} />
      {[[30, 60, 80], [120, 34, 60], [210, 22, 56], [300, 34, 66], [386, 70, 80]].map(([x, y, r], i) => <g key={x}><circle cx={x} cy={y} r={r} fill={i % 2 ? k.l : k.c} /><circle cx={x - 14} cy={y - 10} r={r * 0.5} fill={k.l2} opacity="0.4" /></g>)}
      <path d="M0 482q200-20 400 0v238H0Z" fill={k.g} />{range(11).map((i) => <g key={i} transform={`translate(${10 + i * 38} ${494 + (i % 3) * 14})`}>{[-50, -25, 0, 25, 50].map((a) => <path key={a} d="M0 0q-5-24 0-44 5 20 0 44Z" fill={a % 50 ? k.l : k.l2} transform={`rotate(${a})`} />)}</g>)}
      <g fill="#fff6a8">{range(18).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.6}s` }} cx={20 + ((i * 83) % 360)} cy={200 + ((i * 59) % 300)} r="3" />)}</g>
    </>
  )
}

// Chuong trau: chu trau tho ngay o giua
function Shed() {
  return (
    <>
      <defs><Grad id="tt-ss" stops={[[0, '#4a3444'], [1, '#8a5a44']]} /><Glow id="tt-sl" color="#ffc870" /><Grad id="tt-sb" stops={[[0, '#7a7488'], [1, '#4a4458']]} /></defs>
      <rect width="400" height="720" fill="url(#tt-ss)" /><path d="M248 96h110v116H248Z" fill="#27366e" /><g transform="translate(236 60) scale(0.36)"><Stars n={14} /></g><circle cx="318" cy="136" r="17" fill="#fff6d8" /><path d="M248 96h110v116H248ZM302 96v116M248 154h110" stroke="#5a3626" strokeWidth="9" fill="none" />
      <circle cx="132" cy="190" r="170" fill="url(#tt-sl)" className="film-glow" />{range(6).map((i) => <path key={i} d={`M${20 + i * 74} 60v430`} stroke="#5f3c30" strokeWidth="15" />)}<path d="M0 72h400" stroke="#4a2c24" strokeWidth="24" /><path d="M0 60L200 20l200 40" stroke="#c99a52" strokeWidth="30" fill="none" />{range(26).map((i) => <path key={i} d={`M${i * 16} 80l${(i % 3) - 1} ${14 + (i % 4) * 6}`} stroke="#d8ae62" strokeWidth="6" strokeLinecap="round" />)}
      {/* Den dau treo */}
      <g className="film-sway" style={{ transformOrigin: '118px 84px' }}><path d="M118 84v62" stroke="#3a2420" strokeWidth="4" /><path d="M100 146h36l6 44h-48Z" fill="#ffdf8a" stroke="#7a4a2a" strokeWidth="5" /><path className="film-shimmer" d="M118 184q-9-10 0-24 9 14 0 24Z" fill="#ff8a3a" /></g>
      {/* Trau */}
      <g className="film-breathe"><path d="M104 480q-16-130 40-176 56-26 112 0 56 46 40 176Z" fill="url(#tt-sb)" /><path d="M168 246Q106 262 88 200q-2-22 12-34 0 48 52 48 24 0 34 12ZM232 246q62 16 80-46 2-22-12-34 0 48-52 48-24 0-34 12Z" fill="#d8cfc0" stroke="#8a7f78" strokeWidth="4" />
        {[1, -1].map((k) => <path key={k} transform={k < 0 ? 'matrix(-1 0 0 1 400 0)' : undefined} className="film-blink" style={{ animationDuration: '7s', transformOrigin: '152px 276px' }} d="M158 262q-42-6-56 16 22 24 56 12Z" fill="#6a6478" />)}
        <path d="M150 244q50-34 100 0 8 44-14 92-10 30-36 30t-36-30q-22-48-14-92Z" fill="url(#tt-sb)" /><path d="M176 228q24-22 48 0-4 20-24 24-20-4-24-24Z" fill="#3a3448" />
        {[174, 226].map((x) => <g key={x} className="film-blink" style={{ transformOrigin: `${x}px 278px` }}><circle cx={x} cy="278" r="12" fill="#fff" /><circle cx={x + (x < 200 ? 2 : -2)} cy="280" r="8" fill={INK} /><circle cx={x + 3} cy="275" r="3" fill="#fff" /></g>)}
        <ellipse cx="200" cy="336" rx="42" ry="29" fill="#b0a4b0" /><ellipse cx="184" cy="328" rx="6" ry="8" fill="#4a4458" /><ellipse cx="216" cy="328" rx="6" ry="8" fill="#4a4458" /><path d="M176 348q24 14 48 0" stroke="#4a4458" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M212 354q34 0 54 18M214 350q30-8 48-24" stroke="#c9b04a" strokeWidth="5" fill="none" strokeLinecap="round" /></g>
      <path d="M-10 420h420M-10 460h420" stroke="#9a6a42" strokeWidth="15" /><path d="M-10 416h420M-10 456h420" stroke="#c9935c" strokeWidth="4" />
      <path d="M0 482q100-24 200-8t200-8v254H0Z" fill="#c99a48" />{range(44).map((i) => <path key={i} d={`M${(i * 53) % 400} ${486 + ((i * 29) % 90)}l${14 - (i % 5) * 7} ${-14 - (i % 3) * 5}`} stroke={i % 2 ? '#f0cd7a' : '#a8752f'} strokeWidth="4" strokeLinecap="round" />)}
    </>
  )
}

function Wedding() {
  return (
    <>
      <defs><Grad id="tt-ws" stops={[[0, '#2f2a78'], [0.4, '#b04f90'], [0.7, '#ff9a7a']]} /><Glow id="tt-wg" color="#ffd88a" /><Glow id="s-lamp" color="#ffb25a" a={0.8} /></defs>
      <rect width="400" height="720" fill="url(#tt-ws)" /><Stars n={24} h={180} /><Moon x={62} y={126} r={18} id="tt-wg" /><path d="M0 350q100-70 200-20t200-30v120H0Z" fill="#5a3a7a" /><Areca x={26} y={190} h={290} c="#2f6a6a" c2="#4f9a80" /><Areca x={380} y={170} h={310} c="#2f6a6a" c2="#4f9a80" wait={1.6} />
      {/* Nha ngoi, rap cuoi */}
      <circle cx="200" cy="330" r="190" fill="url(#tt-wg)" className="film-glow" /><path d="M58 300h284v160H58Z" fill="#ffdf9c" />{[60, 120, 268, 328].map((x) => <path key={x} d={`M${x} 296h13v164h-13Z`} fill="#8f3a26" />)}<path d="M146 316h108v144H146Z" fill="#a8282f" /><path d="M154 324h92v136h-92Z" fill="#ffc860" />{[80, 290].map((x) => <g key={x} stroke="#8f3a26" strokeWidth="4" fill="#fff0b8"><path d={`M${x} 334h32v60h-32Z`} /><path d={`M${x + 11} 334v60M${x + 21} 334v60`} /></g>)}<BacRoof x={52} y={304} w={296} h={66} c="#7a3444" e="#e09a7a" />
      <g><path d="M152 206h96v88h-96Z" fill="#d8262f" stroke={GOLD} strokeWidth="6" transform="rotate(45 200 250)" /><text x="200" y="276" textAnchor="middle" fontSize="72" fill="#ffe08a" lang="zh-CN">囍</text></g>
      <path d="M-10 92q105 74 210 0 105 74 210 0v-32H-10Z" fill="#e2314d" /><path d="M-10 92q105 74 210 0 105 74 210 0" stroke={GOLD} strokeWidth="6" fill="none" strokeDasharray="3 9" strokeLinecap="round" />{[95, 305].map((x) => <Flower key={x} x={x} y={130} r={18} fill="#ffd23c" />)}
      {/* Day den long giang ngang */}
      <path d="M0 170q200 60 400 0" stroke="#5b1a1a" strokeWidth="3" fill="none" />{[[40, 200], [100, 214], [300, 214], [360, 200]].map(([x, y], i) => <Lantern key={x} x={x} y={y} r={15} wait={i * 0.8} />)}
      <path d="M0 452q200-14 400 0v268H0Z" fill="#a85a5a" /><path d="M156 454h88l60 266H96Z" fill="#e2414a" />
      {/* Mam co, trau cau */}
      {[[74, 474], [326, 474]].map(([x, y], j) => <g key={x}><path d={`M${x - 56} ${y}h112l-8 60h-96Z`} fill="#c22f3a" /><ellipse cx={x} cy={y} rx="58" ry="13" fill="#ffcf6a" /><g transform={`translate(${x} ${y - 6})`}>{j ? <><path d="M-26-2h52l-8 10h-36Z" fill="#8f3a26" />{range(9).map((i) => <circle key={i} cx={-20 + (i % 5) * 10} cy={i > 4 ? -16 : -7} r="6.4" fill={i % 2 ? '#8fcf5a' : '#5fae4a'} />)}<path d="M-30-10q-12-20 4-30 12 14-4 30ZM30-10q12-20-4-30-12 14 4 30Z" fill="#4f9a4a" /></> : <><path d="M-34 2q-2-26 34-28 36 2 34 28Z" fill="#d8702f" /><path d="M-12-28l-10-14M10-28l8-16" stroke="#d8702f" strokeWidth="8" strokeLinecap="round" /><path d="M-22-10q8-8 18-8" stroke="#ffc48a" strokeWidth="4" fill="none" /></>}</g><g className="film-steam" stroke="#fff" strokeWidth="4" fill="none" opacity="0.5" strokeLinecap="round"><path d={`M${x} ${y - 46}q-8-12 0-26`} /></g></g>)}
      <Petals fill="#ffb0c0" n={16} />
    </>
  )
}

export const scenes = { 'tt-gate': Gate, 'tt-hut': HutScene, 'tt-exam': Exam, 'tt-vinhquy': VinhQuy, 'tt-court': Court, 'tt-road': Road, 'tt-qin': Qin, 'tt-temple': Temple, 'tt-forest': Forest, 'tt-shed': Shed, 'tt-wedding': Wedding }
