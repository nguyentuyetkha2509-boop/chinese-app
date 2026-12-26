// Canh nen kho doc cho phim bo, ve bang SVG de net tren moi man va gan nhu khong ton dung luong.
// Khung 400x720, man hep bi cat hai ben nen vat quan trong nam trong x 40-360; duoi y 480 la cho cua khung thoai.
import { PersonAt } from './people'

const V = '0 0 400 720'
const range = (n) => Array.from({ length: n }, (_, i) => i)

export function Grad({ id, stops, h }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>
      {stops.map(([o, c, a = 1]) => <stop key={o} offset={o} stopColor={c} stopOpacity={a} />)}
    </linearGradient>
  )
}
export function Glow({ id, color, a = 0.9 }) {
  return (
    <radialGradient id={id}>
      <stop offset="0" stopColor={color} stopOpacity={a} />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </radialGradient>
  )
}

export const Rain = ({ x, y, w, h, n = 26 }) => (
  <g stroke="#cfe0ff" strokeWidth="1.4" strokeLinecap="round" opacity="0.55">
    {range(n).map((i) => (
      <path key={i} className="film-rain" style={{ '--fall': `${h}px`, animationDelay: `${-(i * 0.37) % 1.1}s`, animationDuration: `${0.75 + (i % 5) * 0.12}s` }} d={`M${x + ((i * 47) % w)} ${y - 22}l-4 20`} />
    ))}
  </g>
)

export function Lantern({ x, y, r = 11, wait = 0 }) {
  return (
    <g className="film-sway" style={{ transformOrigin: `${x}px ${y - r * 2}px`, animationDelay: `${-wait}s` }}>
      <circle cx={x} cy={y} r={r * 3.6} fill="url(#s-lamp)" className="film-glow" style={{ animationDelay: `${-wait * 1.7}s` }} />
      <path d={`M${x} ${y - r * 2}v${r}`} stroke="#5b1a1a" strokeWidth="1.4" />
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.86} fill="#e8392b" />
      <ellipse cx={x} cy={y} rx={r * 0.52} ry={r * 0.86} fill="#ff7a45" />
      <ellipse cx={x} cy={y} rx={r * 0.2} ry={r * 0.8} fill="#ffd07a" />
      <path d={`M${x - r * 0.5} ${y - r * 0.86}h${r}M${x - r * 0.5} ${y + r * 0.86}h${r}`} stroke="#f7c948" strokeWidth={r * 0.24} strokeLinecap="round" />
      <path d={`M${x} ${y + r}v${r * 0.9}`} stroke="#f7c948" strokeWidth="1.6" />
    </g>
  )
}

// ---------- Can phong cua ba, dem mua ----------
function Room() {
  return (
    <>
      <defs>
        <Grad id="r-wall" stops={[[0, '#1c1a45'], [0.6, '#3b2a63'], [1, '#4a2d5e']]} />
        <Grad id="r-sky" stops={[[0, '#0d1b4a'], [1, '#4d63b5']]} />
        <Grad id="r-floor" stops={[[0, '#5a3345'], [1, '#22122e']]} />
        <Grad id="r-cur" h stops={[[0, '#7a2f5d'], [0.5, '#a9487a'], [1, '#6a274f']]} />
        <Grad id="r-wood" stops={[[0, '#a5623f'], [1, '#5e3226']]} />
        <Glow id="r-warm" color="#ffbd66" />
        <Glow id="r-moon" color="#dfe8ff" />
        <clipPath id="r-pane"><rect x="118" y="84" width="164" height="196" rx="82" /></clipPath>
      </defs>
      <rect width="400" height="720" fill="url(#r-wall)" />
      <g fill="#fff" opacity="0.045">{range(30).map((i) => <circle key={i} cx={(i % 5) * 92 + (Math.floor(i / 5) % 2) * 46} cy={Math.floor(i / 5) * 72 + 30} r="9" />)}</g>
      <g clipPath="url(#r-pane)">
        <rect x="118" y="84" width="164" height="196" fill="url(#r-sky)" />
        <circle cx="232" cy="130" r="52" fill="url(#r-moon)" />
        <circle cx="232" cy="130" r="17" fill="#f3f1dd" />
        <path d="M110 250l26-22 18 10 22-30 24 26 20-14 26 22 22-12 24 18v50H110Z" fill="#1b2a66" />
        <path d="M110 270h180v20H110Z" fill="#14204f" />
        {[[150, 246], [186, 240], [224, 252], [258, 256]].map(([x, y]) => <rect key={x} x={x} y={y} width="5" height="7" fill="#ffd37a" className="film-twinkle" />)}
        <Rain x={118} y={84} w={164} h={210} n={18} />
      </g>
      <rect x="118" y="84" width="164" height="196" rx="82" fill="none" stroke="url(#r-wood)" strokeWidth="9" />
      <path d="M200 86v192M120 182h160" stroke="#7a4632" strokeWidth="5" />
      <path d="M96 66h208" stroke="#d9a35b" strokeWidth="6" strokeLinecap="round" />
      <path d="M98 68q40 4 34 90t-28 158q-14 6-24 0V68Z" fill="url(#r-cur)" />
      <path d="M302 68q-40 4-34 90t28 158q14 6 24 0V68Z" fill="url(#r-cur)" />
      {/* Tranh cuon thu phap */}
      <g transform="translate(44 118)"><rect width="38" height="112" rx="2" fill="#f1e3c4" /><path d="M-4 0h46M-4 112h46" stroke="#7a3b26" strokeWidth="6" strokeLinecap="round" /><text x="19" y="48" textAnchor="middle" fontSize="27" fill="#3a2430" lang="zh-CN">平</text><text x="19" y="86" textAnchor="middle" fontSize="27" fill="#3a2430" lang="zh-CN">安</text><rect x="22" y="94" width="10" height="10" fill="#c8362b" /></g>
      <path d="M0 440h400v280H0Z" fill="url(#r-floor)" />
      <ellipse cx="200" cy="482" rx="170" ry="34" fill="#8d3b52" /><ellipse cx="200" cy="482" rx="146" ry="26" fill="none" stroke="#e0a45c" strokeWidth="3" />
      {/* Ke sach */}
      <g transform="translate(312 170)">
        <rect width="82" height="286" rx="4" fill="#6b3b2b" /><rect x="6" y="6" width="70" height="274" fill="#38202a" />
        {[74, 146, 218].map((y) => <path key={y} d={`M6 ${y}h70`} stroke="#8a5038" strokeWidth="7" />)}
        {['#e06b6b', '#f1b24a', '#5aa9a0', '#7a7fd6', '#e8d9b5', '#c45d90'].map((c, i) => <rect key={c} x={10 + i * 10} y={26 + (i % 3) * 5} width="9" height={45 - (i % 3) * 5} fill={c} />)}
        {['#5aa9a0', '#e8d9b5', '#c45d90', '#f1b24a'].map((c, i) => <rect key={c} x={32 + i * 10} y={96 + (i % 2) * 7} width="9" height={47 - (i % 2) * 7} fill={c} />)}
        <ellipse cx="38" cy="193" rx="17" ry="20" fill="#3f8fb0" /><path d="M32 176h12v-8H32Z" fill="#3f8fb0" /><path d="M26 192q12-10 24 0" fill="none" stroke="#e9f6fb" strokeWidth="3" />
        {['#7a7fd6', '#e06b6b', '#f1b24a', '#e8d9b5'].map((c, i) => <rect key={c} x={12 + i * 11} y={232 + (i % 2) * 6} width="10" height={44 - (i % 2) * 6} fill={c} />)}
      </g>
      {/* Ghe */}
      <g transform="translate(40 318)" stroke="#a8643f" strokeWidth="8" strokeLinecap="round" fill="none">
        <path d="M10 0v150M66 0v150" /><path d="M10 6q28-16 56 0M10 34h56" /><path d="M4 84h70" strokeWidth="12" stroke="#c27c4f" /><path d="M24 94v44M80 94v44" stroke="#7d472e" strokeWidth="6" /><rect x="8" y="70" width="60" height="13" rx="6" fill="#c8485f" stroke="none" />
      </g>
      {/* Ban va den */}
      <circle cx="210" cy="336" r="150" fill="url(#r-warm)" opacity="0.62" className="film-glow" />
      <path d="M146 402v72M284 402v72" stroke="#6b3826" strokeWidth="10" />
      <rect x="130" y="384" width="170" height="20" rx="5" fill="url(#r-wood)" /><path d="M134 387h162" stroke="#d99462" strokeWidth="2.5" />
      <path d="M258 384v-46" stroke="#caa15a" strokeWidth="5" /><ellipse cx="258" cy="383" rx="18" ry="5" fill="#caa15a" />
      <path d="M238 340q4-36 20-36t20 36Z" fill="#ffe0a0" /><path d="M238 340h40" stroke="#e8a94e" strokeWidth="3" />
      <g transform="translate(158 356)"><rect width="50" height="28" rx="3" fill="#8e2f2b" /><path d="M0 11h50" stroke="#f0c25c" strokeWidth="2.5" /><rect x="20" y="6" width="10" height="11" rx="2" fill="#f0c25c" /></g>
    </>
  )
}

// ---------- Cua nha ----------
function Door({ man = true }) {
  return (
    <>
      <defs>
        <Grad id="d-wall" stops={[[0, '#141232'], [1, '#2c1d42']]} />
        <Grad id="d-glass" stops={[[0, '#6d8ddc'], [1, '#b9c8f5']]} />
        <Grad id="d-wood" h stops={[[0, '#4a251f'], [0.5, '#7b3f2f'], [1, '#43211c']]} />
        <Glow id="d-spill" color="#a9c0ff" a={0.75} />
        <clipPath id="d-pane"><rect x="124" y="112" width="152" height="210" rx="6" /></clipPath>
      </defs>
      <rect width="400" height="720" fill="url(#d-wall)" />
      <rect x="84" y="62" width="232" height="456" rx="6" fill="#2b1518" /><rect x="96" y="74" width="208" height="440" fill="url(#d-wood)" />
      <g clipPath="url(#d-pane)">
        <rect x="124" y="112" width="152" height="210" fill="url(#d-glass)" />
        <rect className="film-flash" x="124" y="112" width="152" height="210" fill="#fff" />
        <Rain x={124} y={112} w={152} h={220} n={20} />
        {man && <g className="film-loom" fill="#0c0b1d"><path d="M140 330q4-66 40-76l2-20h36l2 20q36 10 40 76Z" /><ellipse cx="200" cy="208" rx="27" ry="33" /><path d="M150 192q50-14 100 0-10 9-50 9t-50-9Z" /><path d="M170 192q2-38 30-38t30 38Z" /></g>}
      </g>
      <path d="M200 112v210M124 182h152M124 252h152" stroke="#4a251f" strokeWidth="6" /><rect x="124" y="112" width="152" height="210" rx="6" fill="none" stroke="#35191a" strokeWidth="7" />
      <rect x="124" y="348" width="152" height="140" rx="6" fill="none" stroke="#35191a" strokeWidth="6" />
      <circle cx="284" cy="338" r="9" fill="#e0b04e" /><circle cx="281" cy="335" r="3" fill="#fff2c4" />
      <path d="M0 516h400v204H0Z" fill="#1a1026" /><ellipse cx="200" cy="530" rx="170" ry="38" fill="url(#d-spill)" /><path d="M96 516h208" stroke="#dbe5ff" strokeWidth="4" />
    </>
  )
}
const Empty = () => <Door man={false} />

// ---------- Tau hoa ----------
const hill = (seed, base, amp) => {
  // Ve gap doi be ngang voi chu ky 400 de truot lap khong thay moi noi
  const pts = range(41).map((i) => `${i * 20} ${base - amp * (0.5 + 0.3 * Math.sin(((i % 20) / 20) * Math.PI * 2 * 2 + seed) + 0.2 * Math.sin(((i % 20) / 20) * Math.PI * 2 * 3 + seed * 2))}`)
  return `M0 480L${pts.join('L')}L800 480Z`
}
function Train() {
  return (
    <>
      <defs>
        <Grad id="t-sky" stops={[[0, '#5fa8dc'], [0.55, '#ffd9b0'], [1, '#ffb08a']]} />
        <Grad id="t-wall" stops={[[0, '#f3e6d2'], [1, '#c9a98a']]} />
        <Glow id="t-sun" color="#fff3c9" />
        <clipPath id="t-pane"><rect x="34" y="92" width="332" height="290" rx="30" /></clipPath>
      </defs>
      <rect width="400" height="720" fill="url(#t-wall)" />
      <path d="M0 46h400" stroke="#a9805f" strokeWidth="8" /><path d="M0 58h400" stroke="#fff" strokeWidth="3" opacity="0.6" />
      <g clipPath="url(#t-pane)">
        <rect x="34" y="92" width="332" height="290" fill="url(#t-sky)" />
        <circle cx="278" cy="196" r="92" fill="url(#t-sun)" /><circle cx="278" cy="196" r="24" fill="#fffbe6" />
        <g fill="#fff" opacity="0.8" className="film-slide" style={{ animationDuration: '60s' }}>{[60, 260, 460, 660].map((x) => <path key={x} d={`M${x} 150q12-20 32-10 12-16 30 0 20-2 18 14H${x - 4}q-6-4 4-4Z`} />)}</g>
        <path className="film-slide" style={{ animationDuration: '38s' }} d={hill(1, 330, 120)} fill="#8fb4cf" />
        <path className="film-slide" style={{ animationDuration: '22s' }} d={hill(3, 350, 90)} fill="#5f9a9b" />
        <path className="film-slide" style={{ animationDuration: '12s' }} d={hill(5, 372, 60)} fill="#3f8063" />
        <g className="film-slide" style={{ animationDuration: '5s' }}>{range(8).map((i) => <g key={i} transform={`translate(${i * 100 + 30} 340)`}><path d="M0 60V20" stroke="#5d3b2a" strokeWidth="6" /><ellipse cx="0" cy="12" rx="20" ry="28" fill="#2c6b4b" /><ellipse cx="-5" cy="4" rx="11" ry="16" fill="#3f8a5f" /></g>)}</g>
      </g>
      <rect x="34" y="92" width="332" height="290" rx="30" fill="none" stroke="#94694a" strokeWidth="12" /><rect x="43" y="101" width="314" height="272" rx="23" fill="none" stroke="#fff" strokeWidth="2.5" opacity="0.6" />
      <path d="M96 104l-54 150M130 104l-84 232" stroke="#fff" strokeWidth="9" opacity="0.16" />
      <path d="M0 440q0-26 26-26h348q26 0 26 26v280H0Z" fill="#2f6f73" /><path d="M0 446q4-20 26-20h348q22 0 26 20" fill="none" stroke="#6fb3ab" strokeWidth="5" />
    </>
  )
}

// ---------- Thuy Huong ve dem ----------
function House({ x, y, w, h, lamps = 0, flip, wait = 0 }) {
  const m = x + w / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#43305e" /><rect x={x} y={y} width={w} height={h} fill="url(#w-side)" />
      <path d={`M${x - 18} ${y + 6}q14-4 22-30h${w - 8}q8 26 22 30-18 6-${(w + 36) / 2} 6t-${(w + 36) / 2}-6Z`} fill="#1f1a3d" />
      <path d={`M${x - 18} ${y + 6}q14-4 22-30h${w - 8}q8 26 22 30`} fill="none" stroke="#7a68b0" strokeWidth="2.5" />
      {[0.24, 0.5, 0.76].map((t) => <path key={t} d={`M${x + w * t} ${y - 24}v26`} stroke="#3a315f" strokeWidth="2" />)}
      <rect x={flip ? x + 10 : x + w - 36} y={y + 24} width="26" height="34" rx="3" fill="#ffc861" /><path d={`M${flip ? x + 23 : x + w - 23} ${y + 24}v34M${flip ? x + 10 : x + w - 36} ${y + 41}h26`} stroke="#6b3b3b" strokeWidth="2.5" />
      <rect x={m - 13} y={y + h - 52} width="26" height="52" fill="#ffb454" /><path d={`M${m} ${y + h - 52}v52`} stroke="#6b3b3b" strokeWidth="3" />
      {range(lamps).map((i) => <Lantern key={i} x={m + (i - (lamps - 1) / 2) * 27} y={y + h - 68} r={9} wait={wait + i * 0.8} />)}
    </g>
  )
}
function Town() {
  return (
    <>
      <defs>
        <Grad id="w-sky" stops={[[0, '#151040'], [0.32, '#4b2a80'], [0.55, '#b0508b'], [0.68, '#ff9a6b']]} />
        <Grad id="w-water" stops={[[0, '#c9607f'], [0.25, '#5a3a86'], [1, '#120f38']]} />
        <Grad id="w-side" h stops={[[0, '#000', 0.25], [0.5, '#000', 0], [1, '#000', 0.25]]} />
        <Glow id="w-moon" color="#fff0cf" /><Glow id="s-lamp" color="#ff8a3d" a={0.6} />
      </defs>
      <rect width="400" height="460" fill="url(#w-sky)" />
      <g fill="#fff">{range(34).map((i) => <circle key={i} className={i % 3 ? '' : 'film-twinkle'} style={{ animationDelay: `${-i * 0.31}s` }} cx={(i * 73) % 400} cy={(i * 41) % 190 + 12} r={i % 4 ? 1 : 1.9} opacity="0.85" />)}</g>
      <circle cx="206" cy="132" r="104" fill="url(#w-moon)" className="film-glow" /><circle cx="206" cy="132" r="35" fill="#fff6dd" /><g fill="#f0dfba"><circle cx="196" cy="124" r="7" /><circle cx="217" cy="142" r="5" /><circle cx="212" cy="116" r="3.5" /></g>
      <path d="M0 330q50-70 100-30t90-34 96 30 114-22v140H0Z" fill="#6a3b85" opacity="0.75" /><path d="M0 356q70-50 140-14t130-20 130 10v110H0Z" fill="#432b6b" />
      <path d="M0 418h400v302H0Z" fill="url(#w-water)" />
      <path d="M190 424h32l30 70h-92Z" fill="#fff0cf" opacity="0.25" className="film-glow" />
      <House x={42} y={276} w={104} h={142} lamps={3} />
      <House x={258} y={286} w={106} h={132} lamps={3} flip wait={1.3} />
      <House x={210} y={332} w={46} h={86} lamps={1} flip wait={2} />
      {/* Cau vom va bong cua no duoi nuoc */}
      <path d="M118 424q82-88 164 0h-28q-54-58-108 0Z" fill="#8a7aa8" /><path d="M118 424q82-88 164 0" fill="none" stroke="#d8cbe8" strokeWidth="4" />
      <g stroke="#d8cbe8" strokeWidth="3">{[[146, 402], [172, 386], [200, 381], [228, 386], [254, 402]].map(([x, y]) => <path key={x} d={`M${x} ${y}v-15`} />)}</g><path d="M130 402q70-56 140 0" fill="none" stroke="#d8cbe8" strokeWidth="3" />
      <path d="M118 428q82 70 164 0h-28q-54 44-108 0Z" fill="#33265c" opacity="0.7" />
      <g className="film-shimmer" strokeLinecap="round" strokeWidth="3">{range(24).map((i) => <path key={i} d={`M${(i * 61) % 380} ${440 + ((i * 29) % 210)}h${14 + (i % 4) * 9}`} stroke={['#ff9a5c', '#ffd58a', '#b98ae0'][i % 3]} opacity={0.5 - (i % 5) * 0.06} />)}</g>
      <g className="film-boat"><path d="M66 462h96q-10 20-22 20H88q-14 0-22-20Z" fill="#2a1836" /><path d="M88 462q24-34 50 0Z" fill="#6b4152" /><Lantern x={154} y={452} r={6} /></g>
      {[[34, 210], [368, 226]].map(([x, y], i) => <Lantern key={x} x={x} y={y} r={14} wait={i} />)}
      <path d="M-6 170q30 6 40 14M406 184q-30 8-38 14" stroke="#2a1836" strokeWidth="5" fill="none" />
    </>
  )
}

// ---------- Quan tra, va can phong trong nha cu (chi doi mau) ----------
function Tea() {
  return (
    <>
      <defs>
        <Grad id="q-wall" stops={[[0, '#4c2219'], [0.6, '#8b4a2b'], [1, '#5e2e1f']]} />
        <Grad id="q-out" stops={[[0, '#1d1a52'], [1, '#c96a8a']]} />
        <Grad id="q-table" stops={[[0, '#8b4a2f'], [1, '#3f1f1a']]} />
        <Glow id="s-lamp" color="#ffa04a" a={0.65} /><Glow id="q-moon" color="#fff0cf" />
        <clipPath id="q-round"><circle cx="200" cy="222" r="112" /></clipPath>
      </defs>
      <rect width="400" height="720" fill="url(#q-wall)" />
      <g stroke="#3a1812" strokeWidth="2" opacity="0.5">{range(9).map((i) => <path key={i} d={`M${i * 50} 0v480`} />)}</g>
      <g clipPath="url(#q-round)">
        <rect x="80" y="100" width="240" height="250" fill="url(#q-out)" /><circle cx="246" cy="170" r="60" fill="url(#q-moon)" /><circle cx="246" cy="170" r="19" fill="#fff6dd" />
        <path d="M80 300q40-40 90-10t150-24v80H80Z" fill="#2c2357" />
        <g fill="none" stroke="#1d2f35" strokeWidth="6">{[108, 132, 150].map((x) => <path key={x} d={`M${x} 350q6-120 ${x === 132 ? 14 : 4}-260`} />)}</g>
        <g fill="#2f5b4a">{[[118, 150], [140, 190], [126, 230], [158, 160], [150, 262], [110, 190]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q22-4 34 12-22 4-34-12Z`} />)}</g>
      </g>
      <circle cx="200" cy="222" r="112" fill="none" stroke="#2f1510" strokeWidth="14" /><circle cx="200" cy="222" r="104" fill="none" stroke="#c98b4a" strokeWidth="3" />
      {/* Ke hop tra hai ben */}
      {[[2, 0], [330, 1]].map(([x, k]) => (
        <g key={x} transform={`translate(${x} 150)`}><rect width="68" height="260" fill="#3a1a14" />{[0, 1, 2].map((r) => <g key={r}><path d={`M0 ${r * 86 + 82}h68`} stroke="#a5663a" strokeWidth="6" />{[0, 1].map((c) => <g key={c} transform={`translate(${8 + c * 28} ${r * 86 + 38})`}><rect width="24" height="40" rx="6" fill={['#5aa08a', '#d9a04a', '#b84c40', '#4f7fae'][(r + c + k) % 4]} /><rect x="4" y="-7" width="16" height="9" rx="3" fill="#f1dfb8" /><rect x="5" y="13" width="14" height="16" fill="#f6ead0" /><text x="12" y="26" textAnchor="middle" fontSize="11" fill="#5b2a1c" lang="zh-CN">茶</text></g>)}</g>)}</g>
      ))}
      <Lantern x={92} y={88} r={20} /><Lantern x={308} y={88} r={20} wait={1.4} />
      <path d="M0 462h400v258H0Z" fill="url(#q-table)" /><path d="M0 464h400" stroke="#d9935a" strokeWidth="5" />
    </>
  )
}
// Do vat tren ban ve sau nguoi, nen tach rieng de dat len truoc nhan vat
function TeaFront() {
  return (
    <g>
      <g transform="translate(66 414)"><path d="M10 20h54q6 46-27 46T10 20Z" fill="#b5533c" /><path d="M62 32q26-6 22-22" fill="none" stroke="#b5533c" strokeWidth="9" strokeLinecap="round" /><path d="M12 30q-20 2-14 24 8 6 16 2" fill="none" stroke="#b5533c" strokeWidth="7" /><path d="M16 20q21-16 42 0Z" fill="#cf6d50" /><circle cx="37" cy="8" r="5" fill="#f0c25c" />
        <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.45"><path className="film-steam" d="M88 2q-9-12 0-24t0-24" /><path className="film-steam" style={{ animationDelay: '-1.4s' }} d="M100 4q9-12 0-24t0-24" /></g></g>
      <g transform="translate(286 446)"><path d="M0 0h42q-2 30-21 30T0 0Z" fill="#eaf3ee" /><ellipse cx="21" cy="1" rx="21" ry="5" fill="#a8672f" /><path d="M6 12q15 8 30 0" fill="none" stroke="#4f8fae" strokeWidth="3" /></g>
    </g>
  )
}
const Attic = () => (
  <>
    <Tea />
    <rect width="400" height="720" fill="#122a4a" opacity="0.55" />
    <path d="M236 150l-150 420h210Z" fill="#cfe0ff" opacity="0.13" className="film-glow" />
    <g fill="#fff6dd" opacity="0.7">{range(14).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.9}s` }} cx={110 + ((i * 53) % 190)} cy={200 + ((i * 71) % 260)} r="1.8" />)}</g>
  </>
)

// ---------- Nui luc rang dong ----------
const Bamboo = ({ x, w = 11, c = '#2c6b52', lean = 0 }) => (
  <g className="film-sway" style={{ transformOrigin: `${x}px 720px`, animationDuration: '7s', animationDelay: `${-x / 40}s` }}>
    <path d={`M${x} 720q${lean} -360 ${lean} -740`} stroke={c} strokeWidth={w} fill="none" />
    {range(9).map((i) => <path key={i} d={`M${x + lean * 0.8 - w * 0.6} ${40 + i * 78}h${w * 1.3}`} stroke="#bfe0b0" strokeWidth="2.5" opacity="0.6" />)}
    <g fill={c}>{range(6).map((i) => <path key={i} transform={`translate(${x + lean} ${46 + i * 66}) rotate(${i % 2 ? 24 : 150})`} d="M0 0q26-13 50 0-24 13-50 0Z" />)}</g>
  </g>
)
function Hill() {
  return (
    <>
      <defs>
        <Grad id="h-sky" stops={[[0, '#4f7fc0'], [0.4, '#f7c4b0'], [0.62, '#ffe7bf']]} />
        <Grad id="h-mist" stops={[[0, '#fff', 0], [0.5, '#fff', 0.75], [1, '#fff', 0]]} />
        <Glow id="h-sun" color="#fff2bd" />
      </defs>
      <rect width="400" height="720" fill="url(#h-sky)" />
      <circle cx="138" cy="212" r="130" fill="url(#h-sun)" className="film-glow" /><circle cx="138" cy="212" r="29" fill="#fffbe8" />
      <path d="M0 330q30-110 62-130 26 14 46 88 40-160 80-190 34 26 62 160 34-90 62-104 40 20 88 176v390H0Z" fill="#9fb4d4" />
      <rect className="film-drift" x="-80" y="262" width="560" height="76" fill="url(#h-mist)" />
      <path d="M0 400q60-120 104-130 40 20 70 90 50-140 96-160 60 40 130 180v340H0Z" fill="#6f98a8" />
      {/* Ngoi nha cu tren suon nui */}
      <g transform="translate(236 186)"><path d="M10 26h56v32H10Z" fill="#6b3b3b" /><path d="M-6 30q10-4 14-22h60q4 18 14 22-38 8-88 0Z" fill="#33283f" /><rect x="30" y="36" width="16" height="22" fill="#ffcf7a" className="film-twinkle" /></g>
      <rect className="film-drift" style={{ animationDelay: '-6s' }} x="-80" y="338" width="560" height="90" fill="url(#h-mist)" />
      <path d="M0 470q90-90 200-60t200-50v360H0Z" fill="#3f7a68" /><path d="M0 530q120-60 230-30t170-30v250H0Z" fill="#285845" />
      <g fill="#e6dcc3">{range(8).map((i) => <path key={i} d={`M${206 + Math.sin(i) * 14 - (8 + i * 5)} ${420 + i * i * 4 + i * 10}h${16 + i * 10}l${4} ${7 + i}h-${24 + i * 10}Z`} />)}</g>
      <g fill="none" stroke="#37506e" strokeWidth="2.6" strokeLinecap="round" className="film-birds"><path d="M60 128q8-9 14 0 7-9 14 0M98 108q6-7 11 0 5-7 11 0M44 98q5-6 9 0 5-6 9 0" /></g>
      <Bamboo x={24} w={15} c="#1f5a45" lean={14} /><Bamboo x={58} lean={6} /><Bamboo x={378} w={16} c="#1f5a45" lean={-16} /><Bamboo x={346} c="#357a5c" lean={-4} />
    </>
  )
}

// ---------- Nha cu bon cua ----------
const DOORS = [46, 126, 206, 286]
function Yard() {
  return (
    <>
      <defs>
        <Grad id="y-sky" stops={[[0, '#6ea3d8'], [1, '#ffe2c4']]} />
        <Grad id="y-wall" stops={[[0, '#f0dcc0'], [1, '#cfa78a']]} />
        <Grad id="y-door" h stops={[[0, '#8f2a27'], [0.5, '#c4453a'], [1, '#8f2a27']]} />
        <Glow id="s-lamp" color="#ffb05c" a={0.5} />
      </defs>
      <rect width="400" height="720" fill="url(#y-sky)" />
      <path d="M0 170q80-90 150-40t130-40 120 60v60H0Z" fill="#a9c0d6" />
      <rect y="218" width="400" height="232" fill="url(#y-wall)" />
      <path d="M-20 224q30-10 40-74h360q10 64 40 74-210 22-440 0Z" fill="#3a3550" /><path d="M-20 224q210 22 440 0" fill="none" stroke="#8a84ad" strokeWidth="6" />
      <g stroke="#57507a" strokeWidth="4">{range(17).map((i) => <path key={i} d={`M${20 + i * 22.5} 152v74`} />)}</g><path d="M14 150h372" stroke="#6b6590" strokeWidth="10" strokeLinecap="round" />
      {DOORS.map((x, i) => (
        <g key={x} transform={`translate(${x} 274)`}>
          <rect x="-5" y="-6" width="76" height="182" fill="#5b2620" /><rect width="66" height="176" fill="url(#y-door)" /><path d="M33 0v176" stroke="#5b2620" strokeWidth="3" />
          {[8, 40].map((a) => <g key={a} stroke="#f0c98a" strokeWidth="2" fill="none"><rect x={a} y="14" width="18" height="58" /><path d={`M${a} 33h18M${a} 52h18M${a + 9} 14v58`} /></g>)}
          <circle cx="27" cy="98" r="4" fill="#f0c25c" /><circle cx="39" cy="98" r="4" fill="#f0c25c" />
          <Lantern x={33} y={-18} r={8} wait={i} />
        </g>
      ))}
      <path d="M0 450h400v270H0Z" fill="#b99b86" /><path d="M0 452h400" stroke="#8a6a5a" strokeWidth="7" /><g stroke="#a08070" strokeWidth="3" fill="none"><path d="M0 500h400M0 560h400M0 640h400M80 452l-40 268M200 452v268M320 452l40 268" /></g>
      {/* Cay hoa dao */}
      <path d="M410 470q-34-130-14-240 6-60-60-110M396 230q-20-40 4-120" stroke="#4d2f2f" strokeWidth="13" fill="none" strokeLinecap="round" />
      <g>{range(26).map((i) => <circle key={i} cx={318 + ((i * 37) % 96)} cy={62 + ((i * 29) % 110)} r={13 + (i % 4) * 4} fill={['#ffb7cc', '#ffd0dd', '#f790b0'][i % 3]} opacity="0.92" />)}</g>
      <g fill="#ffb7cc">{range(14).map((i) => <ellipse key={i} className="film-petal" style={{ animationDelay: `${-i * 0.8}s`, animationDuration: `${8 + (i % 4)}s` }} cx={90 + ((i * 67) % 310)} cy="60" rx="5" ry="3.4" />)}</g>
    </>
  )
}

// ---------- Bac Kinh ----------
function Lady({ x, coat, hair, flowers, hat, bag }) {
  return (
    <g transform={`translate(${x} 330)`}>
      <ellipse cx="0" cy="146" rx="32" ry="7" fill="#000" opacity="0.22" />
      <path d="M-13 100h10v44h-14ZM3 100h10l4 44H3Z" fill="#33304a" /><path d="M-19 146h17M2 146h17" stroke="#1d1a2b" strokeWidth="7" strokeLinecap="round" />
      <path d="M-24 108q-4-62 10-72 14-8 28 0 14 10 10 72-24 8-48 0Z" fill={coat} /><path d="M-22 100q22 8 44 0" fill="none" stroke="#fff" strokeWidth="2" opacity="0.4" />
      <path d="M-20 46q-14 22-8 44M20 46q14 18 4 36" fill="none" stroke={coat} strokeWidth="11" strokeLinecap="round" /><circle cx="-27" cy="93" r="5.5" fill="#f5cdb0" /><circle cx="23" cy="85" r="5.5" fill="#f5cdb0" />
      <circle cy="12" r="22" fill={hair} /><circle cy="-13" r="10" fill={hair} /><ellipse cy="16" rx="17" ry="18" fill="#f8d5bb" /><path d="M-18 12q2-20 18-19 16-1 18 19-14-3-18-11-6 8-18 11Z" fill={hair} />
      <path d="M-10 16q4-4 7 0M3 16q4-4 7 0M-5 25q5 5 10 0" fill="none" stroke="#3b2530" strokeWidth="2.2" strokeLinecap="round" />
      {hat && <><ellipse cy="-1" rx="30" ry="7" fill="#fff3d6" /><path d="M-17-2q2-20 17-20t17 20Z" fill="#fff3d6" /><path d="M-17-4q17 6 34 0" stroke="#e8475f" strokeWidth="4" fill="none" /></>}
      {flowers && <g transform="translate(23 72)"><path d="M0 14l-8-20M0 14V-10M0 14l8-20" stroke="#4d9a5a" strokeWidth="3" />{[[-10, -10], [0, -16], [10, -10], [-4, -3], [6, -2]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r="6.5" fill={['#ffd447', '#ff8fb5', '#fff', '#ff8fb5', '#ffd447'][i]} />)}</g>}
      {bag && <g transform="translate(24 88)"><path d="M-7 0q7-14 14 0" fill="none" stroke="#6b3b2b" strokeWidth="3" /><rect x="-11" width="22" height="19" rx="3" fill="#8a5a3c" /></g>}
    </g>
  )
}
function Square() {
  return (
    <>
      <defs>
        <Grad id="b-sky" stops={[[0, '#4f9fe0'], [0.7, '#cdeaf7'], [1, '#ffe9cf']]} />
        <Grad id="b-wall" stops={[[0, '#c9402f'], [1, '#96261f']]} /><Grad id="b-roof" stops={[[0, '#f6c04d'], [1, '#d18a24']]} /><Grad id="b-ground" stops={[[0, '#e6d6c2'], [1, '#a98f7c']]} />
      </defs>
      <rect width="400" height="720" fill="url(#b-sky)" />
      <circle cx="318" cy="92" r="26" fill="#fff6cf" /><circle cx="318" cy="92" r="60" fill="#fff6cf" opacity="0.3" className="film-glow" />
      <g fill="#fff" opacity="0.9" className="film-drift">{[[40, 100], [190, 64], [270, 140]].map(([x, y]) => <path key={x} d={`M${x} ${y}q12-20 32-10 12-16 30 0 20-2 18 14H${x - 4}q-6-4 4-4Z`} />)}</g>
      <g className="film-birds" fill="none" stroke="#5a4a60" strokeWidth="2.4"><path d="M60 170q8-9 14 0 7-9 14 0M98 150q6-7 11 0 5-7 11 0" /></g>
      {/* Cong thanh hai tang mai vang */}
      <path d="M96 172h208l-10-24H106Z" fill="#7d2219" /><path d="M66 180q30-6 44-36h180q14 30 44 36-134 16-268 0Z" fill="url(#b-roof)" /><path d="M110 144h180" stroke="#a5631a" strokeWidth="7" strokeLinecap="round" />
      <rect x="92" y="184" width="216" height="26" fill="#8c2a1f" /><g fill="#ffd98a">{range(9).map((i) => <rect key={i} x={101 + i * 23} y="190" width="14" height="15" />)}</g>
      <path d="M44 226q34-6 48-22h216q14 16 48 22-156 18-312 0Z" fill="url(#b-roof)" /><g stroke="#b87420" strokeWidth="2">{range(20).map((i) => <path key={i} d={`M${70 + i * 13.6} 210v16`} />)}</g>
      <rect x="66" y="230" width="268" height="38" fill="#a5352a" />{range(10).map((i) => <rect key={i} x={72 + i * 27} y="230" width="7" height="38" fill="#d9614a" />)}
      <rect x="-10" y="266" width="420" height="104" fill="url(#b-wall)" /><path d="M-10 268h420" stroke="#f1e3cf" strokeWidth="7" />
      {[54, 122, 200, 278, 346].map((x, i) => <path key={x} d={`M${x - (i === 2 ? 26 : 18)} 370v-${i === 2 ? 48 : 38}q${i === 2 ? 26 : 18}-${i === 2 ? 40 : 28} ${i === 2 ? 52 : 36} 0v${i === 2 ? 48 : 38}Z`} fill="#4a1512" />)}
      {[88, 160, 240, 312].map((x, i) => <Lantern key={x} x={x} y={300} r={11} wait={i} />)}
      <path d="M0 368h400v352H0Z" fill="url(#b-ground)" /><g stroke="#b79f8b" strokeWidth="2" fill="none"><path d="M0 410h400M0 470h400M0 550h400M160 368L40 720M240 368l120 352M200 368v352M80 368L-120 720M320 368l200 352" /></g>
      <Glow id="s-lamp" color="#ffb05c" a={0.4} />
      <Lady x={74} coat="#e23b3b" hair="#4a3440" bag />
      <Lady x={157} coat="#3f7fd0" hair="#dfe3e8" flowers />
      <Lady x={243} coat="#e23b3b" hair="#4a3440" flowers />
      <Lady x={326} coat="#f0b43c" hair="#dfe3e8" hat />
    </>
  )
}

// ---------- Truong Thanh ban dem ----------
function WallNight() {
  return (
    <>
      <defs>
        <Grad id="l-sky" stops={[[0, '#070b2e'], [0.45, '#24307a'], [0.75, '#7a5aa8']]} /><Grad id="l-stone" stops={[[0, '#8d86ae'], [1, '#3c3763']]} /><Grad id="l-road" stops={[[0, '#a79fc4'], [1, '#4a4474']]} />
        <Glow id="l-moon" color="#e6ecff" /><Glow id="s-lamp" color="#ff9a4a" a={0.7} />
      </defs>
      <rect width="400" height="720" fill="url(#l-sky)" />
      <path d="M-20 260Q140 150 300 40t160-90" stroke="#b9b4ff" strokeWidth="80" fill="none" opacity="0.13" />
      <g fill="#fff">{range(60).map((i) => <circle key={i} className={i % 4 ? '' : 'film-twinkle'} style={{ animationDelay: `${-i * 0.23}s` }} cx={(i * 83) % 400} cy={(i * 47) % 270} r={i % 5 ? 1 : 2} />)}</g>
      <circle cx="104" cy="128" r="96" fill="url(#l-moon)" className="film-glow" /><circle cx="104" cy="128" r="30" fill="#f6f4e4" /><circle cx="94" cy="120" r="6" fill="#dcd8c2" /><circle cx="114" cy="138" r="4" fill="#dcd8c2" />
      <path d="M0 330l70-70 60 44 80-90 90 90 50-40 50 40v200H0Z" fill="#2b2c66" /><path d="M0 390l90-60 90 40 100-70 120 90v200H0Z" fill="#1e1d4b" />
      {/* Doan tuong xa uon theo song nui */}
      <path d="M0 352l66-50 44 22 64-64 40 30" fill="none" stroke="#8d86ae" strokeWidth="12" strokeLinejoin="round" /><path d="M0 345l66-50 44 22 64-64 40 30" fill="none" stroke="#c6bfe0" strokeWidth="3" strokeDasharray="5 5" />
      {[[62, 290], [170, 246]].map(([x, y]) => <g key={x}><rect x={x - 10} y={y - 16} width="22" height="26" fill="#8d86ae" /><circle cx={x + 1} cy={y - 2} r="4" fill="#ffc861" className="film-twinkle" /></g>)}
      {/* Thap canh gan */}
      <g><path d="M216 196h136v220H216Z" fill="url(#l-stone)" /><path d="M208 196v-26h22v12h18v-12h22v12h26v-12h22v12h18v-12h24v26Z" fill="#8d86ae" /><path d="M208 196h152" stroke="#c6bfe0" strokeWidth="4" />
        {[240, 306].map((x) => <path key={x} d={`M${x} 262v-22q11-15 22 0v22Z`} fill="#ffb84f" className="film-twinkle" />)}
        <path d="M262 416v-74q22-32 44 0v74Z" fill="#241d44" /><g stroke="#5c5688" strokeWidth="2">{range(6).map((i) => <path key={i} d={`M216 ${222 + i * 32}h136`} />)}</g><Lantern x={250} y={330} r={11} /><Lantern x={318} y={330} r={11} wait={1.3} /></g>
      <path d="M216 410h136l70 310H-20Z" fill="url(#l-road)" /><g stroke="#6a6494" strokeWidth="3" fill="none"><path d="M196 440h164M168 484h204M132 540h252M86 612h312" /></g>
      <path d="M216 412L-30 700V600l200-190Z" fill="#6d6694" /><path d="M208 406L-10 610" stroke="#c6bfe0" strokeWidth="5" />
      {range(6).map((i) => <path key={i} d={`M${196 - i * 38} ${417 + i * 35}v-${18 + i * 4}h${16 + i * 3}v${8 + i}Z`} fill="#8d86ae" />)}
    </>
  )
}
const Twins = () => (
  <>
    <WallNight />
    <rect width="400" height="720" fill="#0a0a2e" opacity="0.25" />
    <PersonAt name="bro" x={18} y={196} h={352} /><PersonAt name="chen" x={180} y={196} h={352} />
    <g transform="translate(92 448)"><path d="M0 0h42l-5 52H5Z" fill="#fff" /><rect x="-3" y="-8" width="48" height="11" rx="4" fill="#5b3324" /><path d="M2 17h38l-2 20H4Z" fill="#8b5a3c" /><ellipse cx="21" cy="27" rx="6" ry="8" fill="#e9cba6" /></g>
    <g transform="translate(248 456)"><path d="M0 0h48q-2 38-24 38T0 0Z" fill="#eaf3ee" /><ellipse cx="24" cy="1" rx="24" ry="6" fill="#7da65a" /><path d="M7 14q17 9 34 0" fill="none" stroke="#4f8fae" strokeWidth="3" /><ellipse cx="24" cy="42" rx="22" ry="5" fill="#cfe0d6" /></g>
    <g fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.5">{[113, 264, 280].map((x) => <path key={x} className="film-steam" d={`M${x} 442q-8-10 0-20t0-18`} />)}</g>
  </>
)

// ---------- Trong thap canh, phao hoa ngoai cua so ----------
const Burst = ({ x, y, c, wait }) => <g className="film-burst" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${-wait}s` }} stroke={c} strokeWidth="3.4" strokeLinecap="round">{range(12).map((i) => <path key={i} transform={`rotate(${i * 30} ${x} ${y})`} d={`M${x} ${y - 14}v-${i % 2 ? 18 : 28}`} />)}</g>
function Tower() {
  return (
    <>
      <defs><Grad id="o-wall" stops={[[0, '#4a3a5e'], [1, '#6e4f5c']]} /><Grad id="o-sky" stops={[[0, '#0b0f3a'], [1, '#5a3f8c']]} /><Glow id="s-lamp" color="#ffa04a" a={0.75} /><clipPath id="o-arch"><path d="M92 380V210q0-108 108-108t108 108v170Z" /></clipPath></defs>
      <rect width="400" height="720" fill="url(#o-wall)" />
      <g fill="none" stroke="#2f243f" strokeWidth="2.5" opacity="0.6">{range(13).map((r) => <path key={r} d={`M0 ${r * 38}h400${range(6).map((c) => `M${c * 80 + (r % 2) * 40} ${r * 38}v38`).join('')}`} />)}</g>
      <g clipPath="url(#o-arch)"><rect x="92" y="100" width="216" height="282" fill="url(#o-sky)" /><g fill="#fff">{range(24).map((i) => <circle key={i} cx={96 + ((i * 41) % 210)} cy={110 + ((i * 31) % 180)} r="1.2" />)}</g>
        <Burst x={150} y={176} c="#ffd447" wait={0} /><Burst x={246} y={158} c="#ff7fa5" wait={1.1} /><Burst x={208} y={232} c="#7fe0ff" wait={2.1} />
        <path d="M90 340l60-40 50 30 60-54 60 50v60H90Z" fill="#1e1d4b" /></g>
      <path d="M92 380V210q0-108 108-108t108 108v170" fill="none" stroke="#a48aa0" strokeWidth="16" /><path d="M72 384h256" stroke="#a48aa0" strokeWidth="14" />
      <Lantern x={44} y={150} r={20} /><Lantern x={356} y={150} r={20} wait={1.2} />
      <path d="M0 470h400v250H0Z" fill="#3a2a44" /><path d="M0 472h400" stroke="#8d7590" strokeWidth="5" />
    </>
  )
}

// ---------- San cuoi ----------
function Wed() {
  return (
    <>
      <Yard />
      <rect width="400" height="720" fill="#ff8a5c" opacity="0.1" />
      {[[-10, 110], [100, 210], [200, 310], [300, 420]].map(([a, b], i) => <path key={a} d={`M${a} 232q${(b - a) / 2} 56 ${b - a} 0v13q-${(b - a) / 2} 60-${b - a} 0Z`} fill={i % 2 ? '#d9282f' : '#e8433f'} />)}
      {[0, 100, 205, 305, 400].map((x) => <g key={x} fill="#d9282f"><circle cx={x} cy="238" r="11" /><path d={`M${x - 8} 246l-6 34 12-6 4-26ZM${x + 8} 246l6 34-12-6-4-26Z`} /></g>)}
      <g transform="translate(200 176)"><circle r="37" fill="#f0c25c" /><circle r="33" fill="#d9282f" /><text y="17" textAnchor="middle" fontSize="46" fill="#ffe08a" lang="zh-CN">囍</text></g>
      <path d="M150 452h100l70 268H80Z" fill="#c4262e" /><path d="M156 452L92 720M244 452l64 268" stroke="#f0c25c" strokeWidth="5" />
      {DOORS.map((x) => <g key={x} transform={`translate(${x + 33} 352)`}><rect x="-13" y="-13" width="26" height="26" fill="#ffcf4a" transform="rotate(45)" /><text y="8" textAnchor="middle" fontSize="22" fill="#b3202a" lang="zh-CN">囍</text></g>)}
      <g>{range(22).map((i) => <rect key={i} className="film-petal" style={{ animationDelay: `${-i * 0.45}s`, animationDuration: `${6 + (i % 5)}s` }} x={60 + ((i * 53) % 400)} y="-10" width="7" height="10" fill={['#ffd447', '#ff5c6c', '#fff', '#ff9fc0'][i % 4]} />)}</g>
    </>
  )
}
function Feast() {
  const plate = (x) => <><ellipse cx={x} cy="372" rx="38" ry="12" fill="#c9d6dc" /><ellipse cx={x} cy="368" rx="38" ry="12" fill="#fff" /></>
  const bun = (x, y, k = 1) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-24 16q-2-34 24-36 26 2 24 36-24 9-48 0Z" fill="#fff8ec" /><path d="M0-20q-3 14-14 22M0-20v24M0-20q3 14 14 22" fill="none" stroke="#dcc39c" strokeWidth="2.6" strokeLinecap="round" /></g>
  return (
    <>
      <Wed />
      <rect width="400" height="720" fill="#3a0d18" opacity="0.5" />
      <path d="M-10 350h420v370H-10Z" fill="#b3202a" /><path d="M-10 350h420v26H-10Z" fill="#d9383b" /><path d={`M-10 376${range(14).map(() => 'q15 22 30 0').join('')}`} fill="#d9383b" stroke="#f0c25c" strokeWidth="4" />
      {plate(78)}{plate(160)}{plate(242)}{plate(324)}
      {/* Ca, tra, banh bao, tao */}
      <g transform="translate(78 356)"><path d="M-30 0q20-22 46-4l14-10v28l-14-10q-26 16-46-4Z" fill="#f08a3c" /><circle cx="-16" cy="-3" r="3" fill="#3a1a14" /><path d="M-4-8q6 8 0 14M6-8q6 8 0 14" stroke="#fff" strokeWidth="2.5" fill="none" /></g>
      <g transform="translate(160 330)"><path d="M-22 0h38q6 38-19 38T-22 0Z" fill="#3f8f7a" /><path d="M15 10q18-4 15-16" fill="none" stroke="#3f8f7a" strokeWidth="7" strokeLinecap="round" /><path d="M-20 8q-14 2-10 18 6 5 13 1" fill="none" stroke="#3f8f7a" strokeWidth="5" /><path d="M-18 0q15-12 30 0Z" fill="#59b098" /><circle cx="-3" cy="-9" r="4" fill="#f0c25c" /><path className="film-steam" d="M32-12q-6-8 0-16t0-16" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6" /></g>
      {bun(228, 354, 0.8)}{bun(258, 354, 0.8)}{bun(243, 332, 0.85)}
      <g transform="translate(324 344)">{[[-14, 6], [15, 6], [0, -12]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><path d="M0-9q14-9 16 5t-16 18q-14-4-16-18t16-5Z" fill="#e3343c" /><path d="M0-9q0-8 5-11" stroke="#5b3324" strokeWidth="3" fill="none" /><ellipse cx="8" cy="-17" rx="6" ry="3" fill="#5aa84e" /></g>)}</g>
    </>
  )
}

const SCENES = { room: Room, door: Door, empty: Empty, train: Train, town: Town, tea: Tea, attic: Attic, hill: Hill, house: Yard, square: Square, wall: WallNight, twins: Twins, tower: Tower, wed: Wed, feast: Feast }

// Cho cham duoc trong tung canh, dung cho cau do `find`
export const SPOTS = {
  room: [['window', 118, 84, 164, 196], ['chair', 40, 312, 82, 160], ['table', 132, 300, 166, 172], ['shelf', 306, 170, 60, 286]],
  town: [['left3', 40, 250, 104, 168], ['bridge', 148, 372, 58, 64], ['right1', 208, 306, 48, 112], ['right3', 258, 262, 104, 156]],
  square: [74, 157, 243, 326].map((x, i) => [`lady${i + 1}`, x - 39, 298, 78, 184]),
  twins: [['coffeeman', 40, 226, 154, 290], ['teaman', 206, 226, 154, 290]],
  feast: [['fish', 39, 296, 78, 92], ['tea', 121, 296, 78, 92], ['bun', 203, 296, 78, 92], ['apple', 285, 296, 78, 92]],
  house: DOORS.map((x, i) => [`door${i + 1}`, x - 4, 262, 74, 190])
}

export default function SeriesScene({ name, dark = false, className = '', children }) {
  const Art = SCENES[name]
  return (
    <svg viewBox={V} preserveAspectRatio="xMidYMid slice" className={`h-full w-full ${className}`} aria-hidden={children ? undefined : true}>
      <Art />
      {dark && <rect width="400" height="720" fill="#05040f" opacity="0.86" />}
      {children}
    </svg>
  )
}

export function SeriesFront({ name }) {
  if (name !== 'tea') return null
  return <svg viewBox={V} preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true"><TeaFront /></svg>
}
