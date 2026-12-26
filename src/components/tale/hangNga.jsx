// Nhan vat va boi canh phim Hang Nga. Khoa va id deu co tien to hn-.
import { Face } from '../series/people'
import { Glow, Grad, Lantern } from '../series/scenes'
import { Bangs, Flower, GOLD, HAIR, Pearls } from './peopleKit'
import { Birds, Cloud, Lattice, Mist, Moon, Petals, range, Roof, Stars } from './sceneKit'

// ---------- Nhan vat ----------
const LongHair = ({ c }) => <path d="M150 60c-60 0-76 48-74 98 2 62-16 130-8 210h34l-4-120h104l-4 120h34c8-80-10-148-8-210 2-50-14-98-74-98Z" fill={c} />
const ManHair = ({ c }) => <path d="M94 170c-10-70 14-98 56-98s66 28 56 98l-8 22h-96Z" fill={c} />

// Dai lua bay sau lung: hai dai lech nhau, ban rong thay doi nhu lua that
const SILK = [
  ['M232 452C300 420 352 330 316 236 292 172 232 176 226 118 220 62 276 24 344 40 292 40 254 72 262 112 272 160 330 160 354 234 384 336 318 456 236 478Z', '#ffc2dc', '#ff8fbe', '260px 460px', 0],
  ['M68 452C-2 424-54 344-22 256 2 192 70 196 80 132 88 78 40 34-30 52 12 28 104 30 110 118 114 194 40 204 18 268-6 342 32 404 76 426Z', '#cfdcff', '#8fa6ff', '60px 460px', 2.2]
]
const Silk = () => (
  <g>
    {SILK.map(([d, a, b, at, wait], i) => <g key={i} className="film-sway" style={{ transformOrigin: at, animationDelay: `${-wait}s` }}><Grad id={`hn-silk${i}`} stops={[[0, '#fff', 0.75], [0.4, a, 0.95], [1, b, 0.95]]} /><path d={d} fill={`url(#hn-silk${i})`} /></g>)}
    <g fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity="0.7"><path className="film-sway" style={{ transformOrigin: '260px 460px' }} d="M250 462c74-30 110-140 82-226-22-56-78-60-86-114" /><path className="film-sway" style={{ transformOrigin: '60px 460px', animationDelay: '-2.2s' }} d="M66 438C4 404-22 330-2 262 20 204 88 200 96 126" /></g>
    <g opacity="0.85"><path className="film-sway" style={{ transformOrigin: '250px 450px' }} d="M244 440q70 26 96-14t84-16q-40 14-62 44-40 48-122 12Z" fill="#ffb3d3" /><path className="film-sway" style={{ transformOrigin: '50px 450px', animationDelay: '-2s' }} d="M56 440q-70 26-96-14t-84-16q40 14 62 44 40 48 122 12Z" fill="#b9caff" /></g>
  </g>
)
const NgaFront = ({ c }) => (
  <>
    {/* Bup toc tien nu: hai vong cao va bui giua */}
    <g fill="none" stroke={c} strokeWidth="17"><ellipse cx="116" cy="34" rx="20" ry="36" transform="rotate(-24 116 34)" /><ellipse cx="184" cy="34" rx="20" ry="36" transform="rotate(24 184 34)" /></g>
    <path d="M116 80q-4-46 34-46t34 46q-34-14-68 0Z" fill={c} /><g fill="none" stroke="#6b5a8a" strokeWidth="3.5" strokeLinecap="round"><path d="M98 34q-2-26 14-32M202 34q2-26-14-32M132 62q0-18 18-20" /></g>
    <Bangs fill={c} /><path d="M100 82q50-24 100 0" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
    <path d="M128 48a24 24 0 1 0 44 0 21 21 0 0 1-44 0Z" fill="#ffe9a6" stroke={GOLD} strokeWidth="2.5" /><circle cx="150" cy="52" r="6" fill="#bfe6ff" />
    <Flower x={106} y={78} r={11} fill="#fff" /><Flower x={194} y={78} r={11} fill="#fff" /><Pearls x={92} y={88} /><Pearls x={208} y={88} />
    <g fill="#ff5f93"><path d="M150 104q7 7 0 15-7-8 0-15Z" /><circle cx="142" cy="116" r="2.2" /><circle cx="158" cy="116" r="2.2" /></g>
    <path d="M94 164q-10 70 0 128M206 164q10 70 0 128" fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" />
  </>
)
const NgheFront = ({ c }) => (
  <>
    <path d="M126 62q-14-46 24-50 38 4 24 50Z" fill={c} /><path d="M128 60h44l4-16h-52Z" fill={GOLD} /><path d="M150 40l7 10-7 9-7-9Z" fill="#e2412c" />
    <path d="M90 164c-12-68 18-94 60-94s72 26 60 94c-2-24-8-36-16-48-14 0-22-8-28-16-10 12-34 20-54 18-12 10-20 22-22 46Z" fill={c} />
    <path d="M96 112q54-22 108 0v11q-54-20-108 0Z" fill="#c8372b" /><path d="M96 113q54-22 108 0" fill="none" stroke="#ff8d6a" strokeWidth="2.6" /><g className="film-sway" style={{ transformOrigin: '206px 116px' }}><path d="M204 116q34 10 40 52M204 114q42-4 58 26" fill="none" stroke="#c8372b" strokeWidth="8" strokeLinecap="round" /></g>
  </>
)
const Bow = ({ glow }) => (
  <g fill="none" strokeLinecap="round">
    <path d="M0-130Q56-66 40 0 56 66 0 130" stroke="#7a3f1d" strokeWidth="13" /><path d="M0-130Q56-66 40 0 56 66 0 130" stroke="#f0b24d" strokeWidth="5" /><path d="M0-130q-10-10-2-20M0 130q-10 10-2 20" stroke={GOLD} strokeWidth="7" /><path d="M40-22v44" stroke="#c8372b" strokeWidth="15" />
    <path d={glow ? 'M0-130L-50 0 0 130' : 'M0-130V130'} stroke="#fff6dc" strokeWidth="2.6" />
    {glow && <><path d="M-50 0H92" stroke="#fff0b0" strokeWidth="14" opacity="0.45" className="film-glow" /><path d="M-50 0H90" stroke="#8b4a24" strokeWidth="5" /><path d="M84-9l24 9-24 9Z" fill="#fff3c0" stroke={GOLD} strokeWidth="3" /><path d="M-50 0l-12-9M-50 0l-12 9M-42 0l-12-9M-42 0l-12 9" stroke="#e2412c" strokeWidth="4" /></>}
  </g>
)
// Ban ten: tay nang cung chech len troi
const NgheOver = ({ play }) => (play ? (
  <g><path d="M206 318q56-34 66-122l-32-8q-14 44-52 82Z" fill="#a8482a" /><path d="M240 189l32 8" stroke={GOLD} strokeWidth="6" /><g transform="translate(284 126) rotate(-52) scale(0.86)"><Bow glow /></g><circle cx="256" cy="172" r="14" fill="#f3c9a2" /></g>
) : <g transform="translate(262 372) rotate(8)"><Bow /></g>)
const Quiver = () => <g transform="rotate(20 214 300)"><rect x="204" y="218" width="34" height="130" rx="9" fill="#6b3a1f" stroke={GOLD} strokeWidth="3" />{[209, 221, 233].map((x, i) => <g key={x}><path d={`M${x} 224v${-34 - i * 5}`} stroke="#d9a35a" strokeWidth="4" /><path d={`M${x} ${178 - i * 5}l-8 10v16h16v-16Z`} fill={i % 2 ? '#fff' : '#e2412c'} /></g>)}</g>
const Leather = () => (
  <g><path d="M106 322q44 18 88 0l8 74q-52 14-104 0Z" fill="#7a4526" stroke="#4a2614" strokeWidth="4" /><path d="M150 330l26 26-26 28-26-28Z" fill={GOLD} /><circle cx="150" cy="356" r="10" fill="#e2412c" /><path d="M108 342h20M172 342h20M106 368h22M172 368h22" stroke="#c98a4e" strokeWidth="3.4" strokeLinecap="round" />
    {[[84, 1], [216, -1]].map(([x, s]) => <g key={x} transform={`translate(${x} 300) scale(${s} 1)`}><path d="M-22 36q-2-48 44-54l6 30q-30 6-34 40Z" fill="#8a4f2b" stroke={GOLD} strokeWidth="3.4" /><path d="M-12 26q4-22 28-28" stroke="#c98a4e" strokeWidth="3" fill="none" /></g>)}
  </g>
)

const MongFront = ({ c }) => (
  <>
    <path d="M92 156c-8-58 16-82 58-82s66 24 58 82l-10-34-14 12-10-20-16 16-16-18-16 20-14-16-10 18Z" fill={c} />
    <path d="M94 112q-4-58 56-58t56 58q-56-28-112 0Z" fill="#2f4a3c" /><path d="M94 112q56-28 112 0v-13q-56-28-112 0Z" fill="#8fae4a" /><path d="M202 98q34-14 48 6-20 4-30 14 22 4 28 24-30-2-46-30Z" fill="#2f4a3c" />
  </>
)
// Long may xech va nep cuoi ranh ma de len net mat chung
const MongOver = ({ mood }) => <g fill="none" strokeLinecap="round"><path d={mood === 'shock' ? 'M104 124l34 2M196 124l-34 2' : 'M104 122l36 16M196 122l-36 16'} stroke="#17131f" strokeWidth="8" /><path d="M120 182q-6 10-2 18M180 182q6 10 2 18" stroke="#b07a55" strokeWidth="3" /></g>

const Halo = () => (
  <g><circle cx="150" cy="130" r="132" fill="#ffe7a0" opacity="0.28" className="film-glow" />{range(17).map((i) => <g key={i} transform={`rotate(${-104 + i * 13} 150 150)`}><path d="M150 60q-13-54 0-92 13 38 0 92Z" fill={i % 2 ? '#e0523f' : '#f3b63f'} stroke="#a8622a" strokeWidth="2" /><circle cx="150" cy="-6" r="5" fill="#36b7a5" /></g>)}</g>
)
const MauFront = ({ c }) => (
  <>
    <path d="M94 88c-16-46 14-66 56-66s72 20 56 66c-28-18-84-18-112 0Z" fill={c} /><Bangs fill={c} />
    {/* Mao phuong */}
    <path d="M90 88q60-34 120 0l-10-32-22 12-8-32-20 14-20-14-8 32-22-12Z" fill={GOLD} stroke="#b9782a" strokeWidth="2.6" strokeLinejoin="round" />
    <g><path d="M150 50q-32-8-46-40 26 4 40 20 0-20 6-32 6 12 6 32 14-16 40-20-14 32-46 40Z" fill="#ffd76a" stroke="#b9782a" strokeWidth="2.4" /><path d="M150 6q-8-10 0-20 9 8 0 20Z" fill="#e2412c" /><circle cx="150" cy="38" r="7" fill="#e2412c" /></g>
    {[112, 131, 169, 188].map((x) => <circle key={x} cx={x} cy={x > 120 && x < 180 ? 71 : 77} r="4.6" fill={x > 120 && x < 180 ? '#36b7a5' : '#e2412c'} />)}
    <g fill="#fff4e2">{range(7).map((i) => <circle key={i} cx={114 + i * 12} cy={91 - [0, 4, 6, 7, 6, 4, 0][i]} r="3.2" />)}</g><Pearls x={88} y={90} /><Pearls x={212} y={90} /><Pearls x={98} y={92} /><Pearls x={202} y={92} />
    <path d="M150 104q5 6 0 12-5-6 0-12Z" fill="#c8202f" />
  </>
)

const CuongFront = ({ c }) => (
  <><path d="M122 66q-20-42 28-46 48 4 28 46Z" fill={c} /><path d="M124 62h52" stroke="#e7d3a0" strokeWidth="10" strokeLinecap="round" /><path d="M90 162c-12-68 18-92 60-92s72 24 60 92l-12-44q-24 8-48-10-24 18-48 10Z" fill={c} /></>
)
const Axe = () => (
  <g transform="translate(296 0) scale(-1 1) rotate(16 236 380)"><path d="M236 196v270" stroke="#7a4a28" strokeWidth="14" strokeLinecap="round" /><path d="M233 210v240" stroke="#b9824e" strokeWidth="3" /><path d="M230 206h16l4 48h-24Z" fill="#59606e" /><path d="M244 212q36-14 52-22 14 42 0 84-18-14-50-20Z" fill="#cfd8e4" stroke="#59606e" strokeWidth="4" /><path d="M290 198q10 34 0 66" stroke="#fff" strokeWidth="5" fill="none" /><circle cx="228" cy="400" r="14" fill="#e9b88e" /></g>
)

// Ao dai Viet cho hai ba chau, tay ao hep
function VietBody({ id, robe, trim }) {
  return (
    <>
      <defs><Grad id={`${id}-r`} stops={[[0, robe[0]], [1, robe[1]]]} /></defs>
      <path d="M70 520q4-150 18-206 20-28 62-32 42 4 62 32 14 56 18 206Z" fill={`url(#${id}-r)`} /><path d="M126 288v-30q24 16 48 0v30q-24 16-48 0Z" fill={robe[1]} stroke={trim} strokeWidth="3" />
      <path d="M150 296q30 14 48 52" fill="none" stroke={trim} strokeWidth="3.4" />{[[162, 302], [180, 320], [193, 340]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.4" fill={trim} />)}
      <g fill="none" stroke={trim} strokeWidth="3" opacity="0.75">{[[118, 372], [172, 420], [112, 470]].map(([x, y]) => <g key={y}><circle cx={x} cy={y} r="13" /><path d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`} /></g>)}</g>
      <path d="M90 308q-32 40-30 108 8 34 72 26l-4-26q-34 2-36-14 2-40 16-60Z" fill={`url(#${id}-r)`} stroke={robe[1]} strokeWidth="3" />
    </>
  )
}
// Den ong sao nam canh
const StarLamp = ({ x, y, r, id = 'hn-star', c = ['#ff5a4a', '#ffd35a'] }) => {
  const pt = (k, m) => { const a = (-90 + k * 36) * Math.PI / 180; return `${(x + Math.cos(a) * m).toFixed(1)} ${(y + Math.sin(a) * m).toFixed(1)}` }
  return (
    <g><circle cx={x} cy={y} r={r * 2.1} fill={`url(#${id})`} className="film-glow" /><circle cx={x} cy={y} r={r * 1.04} fill="none" stroke="#ffe9b0" strokeWidth={r * 0.07} /><path d={`M${range(10).map((k) => pt(k, k % 2 ? r * 0.42 : r)).join('L')}Z`} fill={c[0]} stroke={c[1]} strokeWidth={r * 0.08} strokeLinejoin="round" />{range(5).map((k) => <path key={k} d={`M${x} ${y}L${pt(k * 2, r)}`} stroke={c[1]} strokeWidth={r * 0.05} />)}<circle cx={x} cy={y} r={r * 0.22} fill="#fff6c8" /><path d={`M${x} ${y + r}v${r * 0.7}`} stroke={c[1]} strokeWidth={r * 0.1} /></g>
  )
}
function Girl({ mood, talking }) {
  return (
    <>
      <defs><Glow id="hn-gl" color="#ffc25a" /><Grad id="hn-gs" stops={[[0, '#ffe6d2'], [1, '#f8c4a6']]} /></defs>
      <g transform="translate(24 104) scale(0.84)"><path d="M126 224h48v44h-48Z" fill="#f3b694" /><VietBody id="hn-gb" robe={['#ff6a54', '#c4242f']} trim="#ffd45a" /></g>
      <g transform="translate(-6 62) scale(1.04)">
        {[[74, 1], [226, -1]].map(([x, s]) => <g key={x} className="film-sway" style={{ transformOrigin: `${x + s * 14}px 122px` }}><path d={`M${x + s * 16} 116q${-s * 48} 4 ${-s * 38} 66q${s * 30} 0 ${s * 42}-46Z`} fill={HAIR} /><Flower x={x + s * 13} y={118} r={12} fill="#ffd45a" /></g>)}
        <path d="M88 168c-10-72 18-100 62-100s72 28 62 100Z" fill={HAIR} /><ellipse cx="150" cy="158" rx="59" ry="66" fill="url(#hn-gs)" />
        <Face id="hn-gf" mood={mood} talking={talking} eye="#4a2a20" brow="#2a1b22" lip="#d8485a" blush="#ff6f6f" />
        <path d="M88 152c-6-58 20-82 62-82s68 24 62 82q-8-28-22-36-40 10-80 0-14 8-22 36Z" fill={HAIR} /><path d="M112 88q34-16 66-4" fill="none" stroke="#6d5266" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="translate(0 -44)"><path d="M190 400q34 6 52 34l-20 18q-18-20-44-24Z" fill="#d9333a" stroke="#c4242f" strokeWidth="3" /><circle cx="236" cy="444" r="13" fill="#f8c4a6" /><path d="M236 446L262 340" stroke="#8a5a34" strokeWidth="6" strokeLinecap="round" /><g className="film-sway" style={{ transformOrigin: '262px 340px' }}><path d="M262 340v22" stroke="#ffe9b0" strokeWidth="2" /><StarLamp x={262} y={398} r={38} id="hn-gl" /></g></g>
    </>
  )
}
function Granny({ mood, talking }) {
  return (
    <>
      <defs><Grad id="hn-bs" stops={[[0, '#fbdcc2'], [1, '#e6b392']]} /></defs>
      <path d="M126 222h48v50q-24 20-48 0Z" fill="#dba684" /><VietBody id="hn-bb" robe={['#8a5bb0', '#4d2c74']} trim="#f3cf7a" />
      <path d="M210 308q32 40 30 108-8 34-72 26l4-26q34 2 36-14-2-40-16-60Z" fill="url(#hn-bb-r)" stroke="#4d2c74" strokeWidth="3" /><circle cx="140" cy="432" r="13" fill="#e6b392" /><circle cx="160" cy="434" r="13" fill="#dba684" />
      <g fill="#fff4e2">{range(9).map((i) => <circle key={i} cx={114 + i * 9} cy={306 + 26 * Math.sin((i / 8) * Math.PI)} r="5" />)}</g>
      <path d="M92 164c-6-60 16-86 58-86s64 26 58 86Z" fill="#dfe2e8" /><path d="M95 148c0-46 24-66 55-66s55 20 55 66c0 58-27 92-55 92s-55-34-55-92Z" fill="url(#hn-bs)" />
      <Face id="hn-bf" mood={mood} talking={talking} eye="#4f4033" brow="#c3c8d0" lip="#b9505a" blush="#f0806f" />
      <g fill="none" stroke="#c98f70" strokeWidth="2.4" strokeLinecap="round"><path d="M104 168l-7-4M103 174h-8M196 168l7-4M197 174h8M128 190q-5 8-3 15M172 190q5 8 3 15" /></g>
      <path d="M94 142q2-40 56-46 54 6 56 46-22-28-56-30-34 2-56 30Z" fill="#eceef2" />
      {/* Khan van nhung */}
      <path d="M86 122q-2-66 64-68 66 2 64 68-24-38-64-38t-64 38Z" fill="#3c1f57" /><path d="M92 104q18-34 58-36M112 80q20-14 46-12M208 104q-10-24-32-32" fill="none" stroke="#8a63ae" strokeWidth="4" strokeLinecap="round" /><circle cx="95" cy="190" r="5" fill="#46c2a0" /><circle cx="205" cy="190" r="5" fill="#46c2a0" />
    </>
  )
}

function Rabbit({ mood, talking, play }) {
  const big = mood === 'shock'
  return (
    <>
      <defs><radialGradient id="hn-rf" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stopColor="#fff" /><stop offset="0.7" stopColor="#f3f1ff" /><stop offset="1" stopColor="#cfd0f3" /></radialGradient><Grad id="hn-re" stops={[[0, '#ffd0de'], [1, '#ff9fbd']]} /><Glow id="hn-rg" color="#dfe8ff" a={0.7} /></defs>
      <circle cx="150" cy="330" r="190" fill="url(#hn-rg)" className="film-glow" />
      {/* Tai */}
      {[[112, -12, 0, 'M112 226C74 190 66 78 98 58s50 76 40 160Z', 'M112 210C90 180 84 98 102 82s28 60 22 126Z'], [188, 12, -1.6, mood === 'sad' ? 'M176 222C190 150 236 118 262 144s-10 84-62 92Z' : 'M188 226C226 190 234 78 202 58s-50 76-40 160Z', mood === 'sad' ? 'M192 214C204 166 232 144 246 158s-12 50-46 62Z' : 'M188 210C210 180 216 98 198 82s-28 60-22 126Z']].map(([x, , w, a, b]) => <g key={x} className="film-sway" style={{ transformOrigin: `${x}px 226px`, animationDuration: '2.6s', animationDelay: `${w}s` }}><path d={a} fill="url(#hn-rf)" /><path d={b} fill="url(#hn-re)" opacity="0.85" /></g>)}
      <ellipse cx="150" cy="450" rx="92" ry="88" fill="url(#hn-rf)" />
      <path d="M82 398q68 34 136 0l10 58q-14 34-34 44l-10-62h-68l-10 62q-20-10-34-44Z" fill="#e2495c" /><path d="M116 438h68M82 398q68 34 136 0" stroke={GOLD} strokeWidth="5" fill="none" /><circle cx="150" cy="424" r="13" fill={GOLD} /><path d="M146 414a11 11 0 1 0 12 14 10 10 0 0 1-12-14Z" fill="#fff6d0" />
      {/* Dau to, ma phinh */}
      <path d="M150 190c-66 0-98 42-98 92 0 54 44 84 98 84s98-30 98-84c0-50-32-92-98-92Z" fill="url(#hn-rf)" /><path d="M136 196q4-18 14-22-2 12 4 14 6-8 12-8-6 12-10 18Z" fill="#fff" />
      <ellipse cx="84" cy="306" rx="20" ry="12" fill="#ff8fae" opacity="0.6" /><ellipse cx="216" cy="306" rx="20" ry="12" fill="#ff8fae" opacity="0.6" />
      {[108, 192].map((x) => mood === 'happy' ? <path key={x} d={`M${x - 17} 284q17-24 34 0`} fill="none" stroke="#3a2338" strokeWidth="7" strokeLinecap="round" /> : (
        <g key={x} className="film-blink" style={{ transformOrigin: `${x}px 278px` }}><ellipse cx={x} cy="278" rx={big ? 20 : 17} ry={big ? 25 : 21} fill="#3a1830" /><ellipse cx={x} cy="286" rx="11" ry="10" fill="#c23a68" opacity="0.8" /><circle cx={x + 6} cy="269" r="7" fill="#fff" /><circle cx={x - 6} cy="288" r="3.4" fill="#fff" />{mood === 'sad' && <path className="film-tear" d={`M${x} 300q-8 12 0 16 8-4 0-16Z`} fill="#8fd3ff" />}</g>
      ))}
      <g fill="none" stroke="#b7a9cc" strokeWidth="5" strokeLinecap="round"><path d={mood === 'sad' ? 'M94 250l22-10M206 250l-22-10' : big ? 'M96 240q12-8 22-3M204 240q-12-8-22-3' : 'M96 246q12-6 22-2M204 246q-12-6-22-2'} /></g>
      <path d="M140 304q10-7 20 0-2 11-10 12-8-1-10-12Z" fill="#ff7d9e" />
      {talking ? <g className="film-talk" style={{ transformOrigin: '150px 322px' }}><path d="M134 318q16 6 32 0-2 26-16 26t-16-26Z" fill="#8a2742" /><path d="M143 320h14v9h-14Z" fill="#fff" /></g>
        : mood === 'shock' ? <ellipse cx="150" cy="330" rx="8" ry="10" fill="#8a2742" /> : mood === 'sad' ? <path d="M138 334q12-11 24 0" fill="none" stroke="#a84a68" strokeWidth="5" strokeLinecap="round" /> : <><path d="M130 320q10 14 20 0 10 14 20 0" fill="none" stroke="#a84a68" strokeWidth="5" strokeLinecap="round" /><path d="M145 327h10v9h-10Z" fill="#fff" stroke="#d9c9da" strokeWidth="1.4" /></>}
      <g stroke="#c9c2e0" strokeWidth="2.6" strokeLinecap="round"><path d="M70 322l-34-6M72 332l-32 8M230 322l34-6M228 332l32 8" /></g>
      {play ? (
        <g><path d="M92 440h116l-16 80h-84Z" fill="#7fc9b8" stroke="#3d8f82" strokeWidth="5" /><ellipse cx="150" cy="440" rx="58" ry="13" fill="#3d8f82" /><ellipse cx="150" cy="442" rx="46" ry="8" fill="#ffe08a" />
          <g className="film-sway" style={{ transformOrigin: '150px 520px', animationDuration: '0.8s' }}><path d="M150 440V344" stroke="#a8683c" strokeWidth="13" strokeLinecap="round" /><path d="M136 446q-4-24 14-28 18 4 14 28Z" fill="#c98a55" /><ellipse cx="130" cy="394" rx="19" ry="15" fill="#fff" stroke="#cfd0f3" strokeWidth="2.4" /><ellipse cx="170" cy="374" rx="19" ry="15" fill="#fff" stroke="#cfd0f3" strokeWidth="2.4" /></g>
          <g fill="#fff3b0">{range(6).map((i) => <circle key={i} className="film-steam" style={{ animationDelay: `${-i * 0.5}s` }} cx={98 + i * 21} cy={424 - (i % 3) * 14} r="4" />)}</g></g>
      ) : [[98, 452], [202, 452]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="22" ry="27" fill="#fff" stroke="#cfd0f3" strokeWidth="2.6" />)}
    </>
  )
}

function SunKid({ mood, talking }) {
  return (
    <>
      <defs><radialGradient id="hn-sk"><stop offset="0" stopColor="#fff6b0" /><stop offset="0.7" stopColor="#ffc93d" /><stop offset="1" stopColor="#ff9326" /></radialGradient><Glow id="hn-skg" color="#ffe27a" /></defs>
      <circle cx="150" cy="260" r="210" fill="url(#hn-skg)" className="film-glow" />
      <g className="film-sway" style={{ transformOrigin: '150px 260px' }}>{range(14).map((i) => <path key={i} transform={`rotate(${i * 25.7} 150 260)`} d="M126 152q10-22 4-50 32 14 38 50Z" fill={i % 2 ? '#ff7a2e' : '#ffab2e'} />)}</g>
      <circle cx="150" cy="260" r="112" fill="url(#hn-sk)" /><path d="M76 216q18-40 56-50" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.7" />
      <g transform="translate(-45 54) scale(1.3)"><Face id="hn-skf" mood={mood} talking={talking} eye="#8a3a14" brow="#b0521a" lip="#c23c1c" blush="#ff5a3a" /></g>
      {mood === 'shock' && <g fill="#8fd8ff"><path className="film-steam" d="M52 190q-14 20 0 26 14-6 0-26Z" /><path className="film-steam" style={{ animationDelay: '-1.4s' }} d="M252 176q-14 20 0 26 14-6 0-26Z" /></g>}
      {mood === 'shock' ? <g fill="#ffb12e" stroke="#ff8420" strokeWidth="4"><ellipse cx="84" cy="336" rx="20" ry="24" transform="rotate(30 84 336)" /><ellipse cx="216" cy="336" rx="20" ry="24" transform="rotate(-30 216 336)" /></g> : <g fill="#ffb12e" stroke="#ff8420" strokeWidth="4"><ellipse cx="40" cy="300" rx="20" ry="24" transform="rotate(-40 40 300)" /><ellipse cx="260" cy="300" rx="20" ry="24" transform="rotate(40 260 300)" /></g>}
    </>
  )
}

export const people = {
  'hn-nga': { robe: ['#eef2ff', '#93a4ea'], inner: '#ffd9e8', sash: '#f083b3', back: (c) => <><Silk /><LongHair c={c} /></>, front: (c) => <NgaFront c={c} />, shawl: '#ffd3e6', hair: '#2a2140' },
  'hn-nghe': { robe: ['#e07a3f', '#8f3820'], inner: '#fff0d6', sash: '#5a2f1a', man: true, back: (c) => <><Quiver /><ManHair c={c} /></>, front: (c) => <NgheFront c={c} />, extra: Leather, over: NgheOver, skin: ['#ffdcb8', '#e8ae84'], hair: '#2b1a18' },
  'hn-mong': { robe: ['#4f6b58', '#1f2f2c'], inner: '#8fae4a', sash: '#2a1a30', back: 'man', front: (c) => <MongFront c={c} />, over: MongOver, beard: 'thin', skin: ['#e6bd92', '#c08f63'], blush: '#c0765a' },
  'hn-mau': { robe: ['#ffd36a', '#d0652f'], inner: '#fff6e0', sash: '#1f8f86', back: (c) => <><Halo /><LongHair c={c} /></>, front: (c) => <MauFront c={c} />, shawl: '#5fd0c0', lip: '#c01838', hair: '#2c1a2a' },
  'hn-cuong': { robe: ['#9cc07a', '#4a7550'], inner: '#f3e6c4', sash: '#7a4a28', back: 'man', front: (c) => <CuongFront c={c} />, beard: 'full', over: Axe, skin: ['#f0c49a', '#cf9468'], hair: '#3a2418' },
  'hn-tho': { Art: Rabbit },
  'hn-sun': { Art: SunKid },
  'hn-be': { Art: Girl },
  'hn-ba': { Art: Granny }
}

// ---------- Boi canh ----------
// May ngu sac cuon xoan
const Curl = ({ x, y, s = 1, flip, fill = '#ffe6f0', edge = '#f3c46a', o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}><path d="M0 40q-24-2-18-20t28-10q0-30 32-30t36 26q10-20 32-10t10 26q26-8 44 8 10 10-14 12Z" fill={fill} /><g fill="none" stroke={edge} strokeWidth="2.6" strokeLinecap="round"><path d="M12 26q-14 2-14-8t12-8 8 12M44 24q-20 0-18-20t22-16 16 22-20 2M88 26q-14 0-12-13t15-9 6 14" /></g></g>
)
const Crane = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><path d="M0 0q20-8 40 0 16-20 30-22" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /><path d="M70-22l16 0-14 5Z" fill="#e8a23c" /><circle cx="69" cy="-24" r="3" fill="#e2412c" /><g className="film-talk" style={{ transformOrigin: '20px 0px', animationDuration: '2.4s' }}><path d="M8-2Q-6-44-40-54q8 40 50 58ZM26-2q0-40 34-64-2 46-20 66Z" fill="#fff" /><path d="M-40-54q2 14 10 26M60-66q0 16-4 28" stroke="#3a3f66" strokeWidth="6" strokeLinecap="round" /></g><path d="M0 0l-34 8M0 2l-30 14" stroke="#3a3f66" strokeWidth="3" strokeLinecap="round" /></g>
)
const Fire = ({ x, y, r, wait = 0 }) => (
  <g><circle cx={x} cy={y} r={r * 2.7} fill="url(#hn-dg)" className="film-glow" style={{ animationDelay: `${-wait}s` }} /><g className="film-sway" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${-wait}s` }} fill="#ffb52e">{range(10).map((k) => <path key={k} transform={`rotate(${k * 36} ${x} ${y})`} d={`M${x - r * 0.26} ${y - r * 0.95}q${r * 0.1}-${r * 0.4} ${r * 0.1}-${r * 0.66} ${r * 0.4} ${r * 0.24} ${r * 0.4} ${r * 0.66}Z`} />)}</g><circle cx={x} cy={y} r={r} fill="#ffd84a" /><circle cx={x - r * 0.2} cy={y - r * 0.24} r={r * 0.62} fill="#fff6be" /></g>
)

function Desert({ night }) {
  const after = night
  const c = after ? ['#58b6ee', '#bfe9f5', '#ffeec4', '#9fc9c0', '#8cc283', '#69ab5f', '#4f9150'] : ['#a81f1c', '#f0642c', '#ffc65a', '#b9532f', '#d9793a', '#c0602f', '#93431f']
  return (
    <>
      <defs><Grad id="hn-d" stops={[[0, c[0]], [0.36, c[1]], [0.68, c[2]]]} /><Glow id="hn-dg" color={after ? '#fff6c0' : '#ffef9a'} a={after ? 0.8 : 0.6} /></defs>
      <rect width="400" height="720" fill="url(#hn-d)" />
      {after ? <><Fire x={286} y={150} r={30} /><g className="film-drift"><Cloud x={30} y={130} /><Cloud x={210} y={236} s={0.9} o={0.7} /></g><Birds stroke="#3f6a7a" /></>
        : [[200, 126, 30], [118, 112, 21], [284, 108, 22], [62, 164, 20], [340, 168, 21], [150, 192, 20], [252, 196, 22], [92, 238, 17], [312, 244, 17], [200, 250, 16]].map(([x, y, r], i) => <Fire key={i} x={x} y={y} r={r} wait={i * 0.7} />)}
      <path d="M0 370l56-70 40 34 66-94 60 86 44-46 60 60 74-60v180H0Z" fill={c[3]} opacity="0.8" /><path d="M162 240l24 34-22 12-22-14Z" fill="#fff" opacity={after ? 0.8 : 0.14} /><path d="M0 420q90-60 190-14t210-22v110H0Z" fill={c[4]} /><path d="M0 420q90-60 190-14-90-24-190 34Z" fill="#fff" opacity="0.2" />
      {!after && <g className="film-shimmer" fill="none" stroke="#fff0b0" strokeWidth="3" opacity="0.35" strokeLinecap="round">{range(5).map((i) => <path key={i} d={`M${20 + i * 80} ${388 + (i % 2) * 16}q14-9 28 0t28 0`} />)}</g>}
      <path d="M0 470q200-46 400 0v250H0Z" fill={c[5]} /><path d="M0 560q200-30 400 0v160H0Z" fill={c[6]} />
      {/* Dong song: can kho hoac day nuoc */}
      <path d="M210 456q-60 24 6 52t-60 60-60 152h160q0-80 50-140t-20-86q-50-16-20-38Z" fill={after ? '#6ec8e6' : '#e59a5a'} />{after ? <g className="film-shimmer" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7"><path d="M212 490h30M226 520h36M190 556h44" /></g> : <g fill="none" stroke="#7a3318" strokeWidth="3.4" strokeLinejoin="round" opacity="0.8"><path d="M200 484l22 12 24-8M222 496l-6 24 28 10 26-14M216 520l-34 22 12 28 40-4 10-36M194 570l-24 30" /></g>}
      {/* Cay kho hoac cay xanh */}
      <g transform="translate(56 484)"><path d="M-10 40q8-60 2-104-16-22-34-26M-8-40Q2-90 34-108M-6-10q22-22 44-24M-9-66q-8-34-4-56" fill="none" stroke={after ? '#6b4a30' : '#4a1d18'} strokeWidth="11" strokeLinecap="round" />{after && <g className="film-sway" style={{ transformOrigin: '0px 40px' }}>{[[-36, -94, 30], [0, -124, 38], [36, -104, 30], [40, -42, 22]].map(([x, y, r]) => <g key={x}><circle cx={x} cy={y} r={r} fill="#5fae5a" /><circle cx={x - 7} cy={y - 8} r={r * 0.5} fill="#a3d97c" opacity="0.7" /></g>)}</g>}</g>
      {after ? <><g>{range(24).map((i) => <circle key={i} cx={(i * 71) % 400} cy={506 + ((i * 47) % 170)} r={3 + (i % 3)} fill={['#ffd0dc', '#fff3b0', '#fff'][i % 3]} />)}</g><Petals n={8} /></>
        : <><g transform="translate(330 512)" fill="#5a2418"><path d="M-34 10q10-26 34-26t38 26Z" /><path d="M-20-6q10-26 0-38M14-10q12-18 26-22" stroke="#5a2418" strokeWidth="6" fill="none" strokeLinecap="round" /></g><g fill="#ffdf8a">{range(14).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.7}s` }} cx={(i * 67) % 400} cy={340 + ((i * 53) % 180)} r={1.6 + (i % 3)} />)}</g></>}
    </>
  )
}

function Fall() {
  const falls = [[70, 260, 24, 46], [150, 150, 20, 30], [330, 214, 22, -34], [262, 330, 18, -20], [112, 400, 17, 36], [348, 410, 17, -40], [40, 120, 15, 40], [214, 420, 13, 10], [300, 110, 15, -24]]
  return (
    <>
      <defs><Grad id="hn-f" stops={[[0, '#2a1458'], [0.4, '#a5305e'], [0.75, '#ff8a4a']]} /><Glow id="hn-dg" color="#ffe28a" a={0.7} /><Glow id="hn-fb" color="#fff6c8" /><Grad id="hn-ft" stops={[[0, '#ffd36a', 0], [1, '#ffb03a', 0.9]]} /></defs>
      <rect width="400" height="720" fill="url(#hn-f)" /><Stars n={26} h={170} /><g className="film-drift"><Cloud x={-10} y={230} s={1.7} fill="#5b1f5e" o={0.6} /><Cloud x={230} y={300} s={1.6} fill="#7a2458" o={0.55} /></g>
      {/* Mat troi trung ten, no hoa va roi, moi qua keo mot vet lua */}
      <g transform="translate(212 212)"><circle r="150" fill="url(#hn-fb)" className="film-glow" /><g className="film-burst" style={{ transformOrigin: '0px 0px' }} stroke="#fff3b0" strokeWidth="5" strokeLinecap="round">{range(16).map((i) => <path key={i} transform={`rotate(${i * 22.5})`} d={`M0 ${-46 - (i % 2) * 8}v${-26 - (i % 3) * 14}`} />)}</g></g>
      <path d="M200 720Q196 420 212 224" fill="none" stroke="#fff3b0" strokeWidth="12" opacity="0.3" className="film-glow" /><path d="M200 720Q196 420 212 224" fill="none" stroke="#fff" strokeWidth="3.4" opacity="0.85" /><Fire x={212} y={208} r={36} />
      {falls.map(([x, y, r, lean], i) => <g key={i}><path d={`M${x - r * 0.9} ${y}L${x - lean * 1.6} ${y - r * 6.4}L${x + r * 0.9} ${y}Z`} fill="url(#hn-ft)" className="film-glow" style={{ animationDelay: `${-i * 0.5}s`, animationDuration: '1.6s' }} /><Fire x={x} y={y} r={r} wait={i * 0.4} /></g>)}
      <path d="M0 470l70-70 60 40 70-80 80 90 50-40 70 50v80H0Z" fill="#5e1f42" /><path d="M0 520q200-50 400 0v200H0Z" fill="#34102e" />
      <g fill="#ffd97a">{range(26).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.5}s`, animationDuration: '5s' }} cx={(i * 67) % 400} cy={180 + ((i * 53) % 340)} r={1.4 + (i % 4)} />)}</g>
    </>
  )
}

const Cakes = () => (
  <g>
    <path d="M196 470h148l-8 16H204Z" fill="#c9c4dc" /><ellipse cx="270" cy="468" rx="80" ry="13" fill="#e8e4f6" /><path d="M250 486h40l10 60h-60Z" fill="#9a94b8" />
    <g><path d="M208 462h54l-8 9h-38Z" fill="#7fc9d8" />{[[222, 456], [246, 456], [234, 443]].map(([x, y]) => <g key={x}><path d={`M${x - 13} ${y + 6}v-9q13-7 26 0v9q-13 6-26 0Z`} fill="#c77a34" /><ellipse cx={x} cy={y - 4} rx="13" ry="5.4" fill="#f0b35e" /><path d={`M${x - 6} ${y - 4}h12M${x} ${y - 7}v6`} stroke="#9a5420" strokeWidth="1.8" /></g>)}</g>
    <g><path d="M280 462h56l-9 9h-38Z" fill="#7fc9d8" /><circle cx="294" cy="454" r="10" fill="#e8463c" /><circle cx="318" cy="453" r="11" fill="#ffb02e" /><circle cx="307" cy="440" r="10" fill="#ff9fb4" /><path d="M307 431q8-9 14-4-4 8-14 4Z" fill="#6fb35c" /></g>
    <path d="M271 466v-26" stroke="#c23b2e" strokeWidth="3" /><circle cx="271" cy="439" r="3" fill="#ffcf5a" className="film-glow" /><path className="film-steam" d="M271 432q-8-14 0-26t0-26" fill="none" stroke="#fff" strokeWidth="2.6" opacity="0.6" />
  </g>
)
const InMoon = () => (
  <g fill="#8f86c4" opacity="0.8"><g transform="translate(250 112)"><ellipse cx="-5" cy="-2" rx="4" ry="8" fill="none" stroke="#8f86c4" strokeWidth="3" transform="rotate(-20)" /><ellipse cx="7" cy="-2" rx="4" ry="8" fill="none" stroke="#8f86c4" strokeWidth="3" transform="rotate(20)" /><circle cx="1" cy="15" r="9" /><path d="M-6 12q-6 22-2 34h16q6-14 2-34Z" /><path d="M-6 30h14q6 26 22 56-26 14-56 0 16-26 20-56Z" /><path className="film-sway" style={{ transformOrigin: '0px 36px' }} d="M-6 36q-26 4-32 30t-10 14M8 36q26-6 34-34t14-14" fill="none" stroke="#8f86c4" strokeWidth="5" strokeLinecap="round" /></g><g transform="translate(300 178)"><ellipse cx="0" cy="12" rx="10" ry="9" /><circle cx="-6" cy="0" r="7" /><path d="M-10-4q-5-16-1-20 6 6 5 19ZM-5-5q1-16 6-18 2 9-2 19Z" /></g></g>
)
function Home({ night, seen }) {
  const c = night ? { s: ['#0a1242', '#2b3a86', '#6f6bb8'], far: '#26357a', mid: '#1d2a62', wall: '#8a7fb8', post: '#4d2442', ground: ['#4a4f94', '#1a1d4a'], leaf: '#2f5a6a', hi: '#5f93a0', fence: '#3a2a55' }
    : { s: ['#6fc4e8', '#d3f0ee', '#ffe9c8'], far: '#a5cfdc', mid: '#8fc79a', wall: '#fff0d2', post: '#a3452f', ground: ['#e8cf9a', '#b98f5c'], leaf: '#6fb35c', hi: '#b5e08a', fence: '#a06b42' }
  return (
    <>
      <defs><Grad id="hn-h" stops={[[0, c.s[0]], [0.45, c.s[1]], [0.75, c.s[2]]]} /><Grad id="hn-hg" stops={[[0, c.ground[0]], [1, c.ground[1]]]} /><Glow id="hn-hm" color={night ? '#fff0b8' : '#fff6c4'} /><Glow id="hn-hl" color="#ffc267" /><Glow id="s-lamp" color="#ffb25a" a={0.7} /></defs>
      <rect width="400" height="720" fill="url(#hn-h)" />
      {night ? <><Stars n={40} h={320} />{seen ? <><circle cx="262" cy="158" r="210" fill="url(#hn-hm)" className="film-glow" /><circle cx="262" cy="158" r="80" fill="#fff8dc" /><InMoon /></> : <Moon x={262} y={168} r={58} id="hn-hm" />}<g className="film-drift"><Cloud x={210} y={240} s={1.2} fill="#a9b2ee" o={0.35} /></g></> : <><circle cx="286" cy="128" r="90" fill="url(#hn-hm)" className="film-glow" /><circle cx="286" cy="128" r="25" fill="#fff8d6" /><g className="film-drift"><Cloud x={150} y={150} s={0.9} /><Cloud x={270} y={230} s={0.8} o={0.7} /></g><Birds stroke="#4f7f8a" /></>}
      <path d="M140 400l50-80 40 40 60-100 60 90 50-40v130H140Z" fill={c.far} /><Mist y={384} o={night ? 0.12 : 0.5} /><path d="M120 440q80-60 160-20t130-24v90H120Z" fill={c.mid} />
      {/* Nha go mai ngoi */}
      <rect x="-10" y="252" width="172" height="240" fill={c.wall} /><Lattice id={night ? 'g' : undefined} x={16} y={318} w={50} h={74} light={night ? '#ffd07a' : '#fff8e2'} bar={c.post} /><rect x="86" y="306" width="60" height="186" fill={night ? '#ffc267' : '#8a5a3a'} /><Lattice x={88} y={308} w={56} h={104} light={night ? '#ffdf9a' : '#fff0cf'} bar={c.post} /><path d="M88 440h56v52H88Z" fill={c.post} />
      {[2, 76, 156].map((x) => <rect key={x} x={x - 6} y="250" width="13" height="244" fill={c.post} />)}<path d="M-10 290h172" stroke={c.post} strokeWidth="9" /><Roof x={-30} y={256} w={196} h={58} fill={night ? '#252757' : '#4d6f86'} edge={night ? '#7a80c4' : '#9cc0cc'} />
      {night && <circle cx="110" cy="390" r="110" fill="url(#hn-hl)" opacity="0.6" className="film-glow" />}<Lantern x={176} y={304} r={12} />
      <path d="M-10 492h190l14 16H-10Z" fill={night ? '#5a5a96' : '#d8c4a4'} /><path d="M0 504q200-22 400-4v220H0Z" fill="url(#hn-hg)" />
      <g fill={night ? '#6a6cb0' : '#d0b27c'} opacity="0.7">{[[190, 536], [150, 574], [214, 610], [160, 650]].map(([x, y]) => <ellipse key={y} cx={x} cy={y} rx="34" ry="9" />)}</g>
      <g stroke={c.fence} strokeWidth="7" strokeLinecap="round"><path d="M196 460h210M196 482h210" />{range(9).map((i) => <path key={i} d={`M${204 + i * 25} 446v54`} />)}</g>
      {/* Cay que ben san */}
      <g><path d="M366 520q12-120-6-190M362 400q-22-30-48-36M364 370q16-30 40-40" stroke={night ? '#2a1c3a' : '#7a5236'} strokeWidth="14" fill="none" strokeLinecap="round" /><g className="film-sway" style={{ transformOrigin: '364px 500px' }}>{[[318, 350, 34], [356, 312, 46], [396, 340, 36], [330, 306, 28]].map(([x, y, r], k) => <g key={x}><circle cx={x} cy={y} r={r} fill={c.leaf} /><circle cx={x - 10} cy={y - 10} r={r * 0.5} fill={c.hi} opacity="0.55" />{range(6).map((i) => <circle key={i} cx={x + Math.cos(i + k) * r * 0.7} cy={y + Math.sin(i * 1.3 + k) * r * 0.66} r="4" fill="#ffd45a" />)}</g>)}</g></g>
      {night ? <Cakes /> : <g><path d="M240 486q-6 30 4 42h42q10-12 4-42Z" fill="#b0633a" /><path d="M236 486h58" stroke="#7a3f24" strokeWidth="7" strokeLinecap="round" />{[-16, 0, 16].map((d) => <g key={d} className="film-sway" style={{ transformOrigin: '265px 486px' }}><path d={`M265 486q${d} -20 ${d * 1.3}-36`} stroke="#5a9a50" strokeWidth="4" fill="none" /><Flower x={265 + d * 1.3} y={446} r={11} fill={d ? '#ff9fb8' : '#fff'} /></g>)}</g>}
      <Petals fill="#ffe08a" n={8} />
    </>
  )
}

function Kunlun() {
  return (
    <>
      <defs><Grad id="hn-k" stops={[[0, '#1f5f9a'], [0.35, '#7cc6e0'], [0.62, '#fbe3ea'], [1, '#ffd0c0']]} /><Grad id="hn-ki" stops={[[0, '#fff'], [0.4, '#b7dcf0'], [1, '#5f8fc4']]} /><Grad id="hn-ki2" stops={[[0, '#eaf7ff'], [1, '#86a9d8']]} /><Glow id="hn-kg" color="#fff6cf" /></defs>
      <rect width="400" height="720" fill="url(#hn-k)" /><circle cx="200" cy="180" r="190" fill="url(#hn-kg)" className="film-glow" />
      <g fill="none" strokeLinecap="round" opacity="0.42">{['#ff9fb4', '#ffe08a', '#a4e8c8', '#a9c0ff'].map((s, i) => <path key={s} d={`M-10 ${330 - i * 9}Q200 ${20 - i * 9} 410 ${330 - i * 9}`} stroke={s} strokeWidth="9" />)}</g>
      <path d="M-20 440l60-190 30 50 40-90 60 230ZM250 440l50-200 34 60 34-70 60 210Z" fill="url(#hn-ki)" /><path d="M40 250l30 50-12 24-16-14-14 26-10-30ZM110 210l22 74-18-12-14 28-12-40ZM300 240l24 44-14 20-14-12-14 20ZM368 230l22 62-14-10-14 20-10-34Z" fill="#fff" />
      {/* Cung ngoc tren dinh nui */}
      <path d="M100 440l46-116h108l46 116Z" fill="url(#hn-ki2)" />
      <g><rect x="134" y="272" width="132" height="60" fill="#eafaf2" />{[142, 172, 228, 258].map((x) => <rect key={x} x={x - 5} y="272" width="10" height="60" fill="#e0523f" />)}<path d="M184 332v-42q16-16 32 0v42Z" fill="#ffd36a" className="film-glow" /><path d="M126 332h148M120 341h160" stroke="#fff" strokeWidth="7" /><Roof x={122} y={274} w={156} h={42} fill="#2f9a8e" edge="#ffd36a" /><rect x="160" y="204" width="80" height="34" fill="#eafaf2" />{[166, 200, 234].map((x) => <rect key={x} x={x - 4} y="204" width="8" height="34" fill="#e0523f" />)}<Roof x={148} y={208} w={104} h={36} fill="#2f9a8e" edge="#ffd36a" /><path d="M200 172v-26" stroke="#ffd36a" strokeWidth="5" /><circle cx="200" cy="142" r="8" fill="#ffd36a" /></g>
      <path d="M182 344h36l34 130H148Z" fill="#fff" opacity="0.75" />{range(6).map((i) => <path key={i} d={`M${178 - i * 5} ${358 + i * 18}h${44 + i * 10}`} stroke="#9cc0dc" strokeWidth="3" />)}
      <g className="film-drift"><Curl x={20} y={320} s={0.8} fill="#fff" /><Curl x={390} y={300} s={0.7} flip fill="#fff" o={0.9} /></g><g className="film-boat"><Crane x={60} y={170} s={0.75} /></g><g className="film-boat" style={{ animationDelay: '-5s' }}><Crane x={346} y={130} s={0.6} flip /></g>
      <Mist y={430} fill="#fff" o={0.85} /><path d="M-10 490q70-50 130-20 60-40 120 0 70-40 170 4v250H-10Z" fill="#fff" opacity="0.92" /><path d="M-10 560q90-40 170-10t240-14v190H-10Z" fill="#dcecfa" />
      {/* Dao tien */}
      <g><path d="M-10 520q44-40 40-150M26 420q30-20 44-50" stroke="#7a4a3c" strokeWidth="13" fill="none" strokeLinecap="round" />{[[6, 356, 38], [44, 340, 34], [78, 364, 25]].map(([x, y, r], k) => <g key={x}><circle cx={x} cy={y} r={r} fill={k % 2 ? '#ff9fbb' : '#ffc4d5'} /><circle cx={x - 8} cy={y - 10} r={r * 0.45} fill="#fff" opacity="0.5" /></g>)}{[[30, 372], [66, 384], [86, 356]].map(([x, y]) => <g key={x}><path d={`M${x} ${y}q-16-14-13 4 2 13 13 15 11-2 13-15 3-18-13-4Z`} fill="#ff7a6a" /><path d={`M${x} ${y}q10-10 16-4-6 8-16 4Z`} fill="#5fae5a" /></g>)}</g>
      <g className="film-drift" style={{ animationDelay: '-6s' }}><Curl x={250} y={478} s={1.1} fill="#fff6fb" /><Curl x={60} y={500} s={0.9} fill="#eef6ff" /></g><Petals n={10} />
    </>
  )
}

// Canh dat nhat: dai ngan ha, trang khong lo, dai sang uon tu mai nha len toi trang
function Fly({ night }) {
  const c = night ? ['#141a5c', '#5a3f9e', '#e0789a', '#ffc98a'] : ['#050828', '#1a2a80', '#5b45b0', '#d884be']
  const rise = 'M60 560C190 520 380 470 330 380S60 380 80 300 200 250 200 190'
  return (
    <>
      <defs><Grad id="hn-y" stops={[[0, c[0]], [0.36, c[1]], [0.64, c[2]], [0.86, c[3]]]} /><Glow id="hn-ym" color={night ? '#ffe9a0' : '#dfe6ff'} /><radialGradient id="hn-yo" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.7" stopColor={night ? '#ffeeb0' : '#f3f0ff'} /><stop offset="1" stopColor={night ? '#ffcf6a' : '#b9c0f3'} /></radialGradient><Grad id="hn-yt" stops={[[0, '#fff6d0', 0.95], [1, '#ff9fd0', 0]]} /><Glow id="hn-yn" color="#c9a4ff" a={0.45} /></defs>
      <rect width="400" height="720" fill="url(#hn-y)" />
      <g transform="rotate(-32 200 240)"><ellipse cx="200" cy="230" rx="380" ry="86" fill="url(#hn-yn)" />{range(90).map((i) => <circle key={i} cx={-120 + ((i * 131) % 640)} cy={230 + Math.sin(i * 7.3) * 58 * Math.abs(Math.cos(i * 3.1))} r={0.8 + (i % 4) * 0.4} fill={['#fff', '#ffe6b0', '#cfe0ff'][i % 3]} opacity="0.85" />)}</g><Stars n={54} h={400} />
      <circle cx="200" cy="186" r="260" fill="url(#hn-ym)" className="film-glow" />{[164, 144, 126].map((r, i) => <circle key={r} cx="200" cy="186" r={r} fill="none" stroke={night ? '#ffe9b0' : '#dfe6ff'} strokeWidth={1.4 + i} opacity={0.2 + i * 0.13} />)}
      <circle cx="200" cy="186" r="108" fill="url(#hn-yo)" />
      {/* Bong cung dien va cay que mo trong trang */}
      <g fill={night ? '#e9b860' : '#a9aee6'} opacity="0.5"><path d="M118 238q82-22 164 0-30 54-82 56-54-2-82-56Z" /><path d="M166 232v-22h50v22ZM156 212q35-6 35-22 0 16 35 22Z" /><path d="M250 236q6-30 0-50l6-1q6 26 4 51Z" /><circle cx="252" cy="176" r="20" /><circle cx="236" cy="186" r="13" /><circle cx="268" cy="188" r="13" /></g><ellipse cx="160" cy="130" rx="30" ry="14" fill="#fff" opacity="0.6" transform="rotate(-34 160 130)" />
      {/* Dai anh sang */}
      <g fill="none" strokeLinecap="round"><path d={rise} stroke="url(#hn-yt)" strokeWidth="34" opacity="0.28" /><path d={rise} stroke="url(#hn-yt)" strokeWidth="12" opacity="0.65" className="film-glow" /><path d={rise} stroke="#fff" strokeWidth="2.6" opacity="0.9" /></g>
      <g fill="#fff3b8">{[[108, 545], [190, 516], [280, 470], [334, 416], [300, 356], [226, 352], [140, 350], [88, 318], [116, 274], [180, 248]].map(([x, y], i) => <path key={i} className="film-twinkle" style={{ animationDelay: `${-i * 0.35}s`, transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - 9}l2.4 6.6 6.6 2.4-6.6 2.4-2.4 6.6-2.4-6.6-6.6-2.4 6.6-2.4Z`} />)}</g>
      <g className="film-drift"><Curl x={-24} y={250} s={1} fill={night ? '#ffd9c4' : '#b9a8f0'} o={0.9} /><Curl x={424} y={300} s={1.1} flip fill={night ? '#ffc4c8' : '#c9a4e8'} o={0.9} /></g><g className="film-drift" style={{ animationDelay: '-8s' }}><Curl x={250} y={388} s={0.9} fill={night ? '#fff0d8' : '#e3b8ea'} o={0.95} /><Curl x={20} y={410} s={1.1} fill={night ? '#ffe3d4' : '#a99cec'} o={0.92} /></g>
      <g className="film-boat"><Crane x={60} y={150} s={0.62} /></g><g className="film-boat" style={{ animationDelay: '-6s' }}><Crane x={352} y={236} s={0.52} flip /></g>
      {night ? <g><path d="M-10 510q70-50 130-16 70-44 130 0 70-36 160 6v220H-10Z" fill="#fff0de" opacity="0.92" /><path d="M-10 570q90-36 180-10t240-10v170H-10Z" fill="#f3b8b8" /><Curl x={120} y={470} s={1} fill="#fff" /></g>
        : <g><path d="M0 520l70-60 50 36 80-66 70 60 60-40 70 50v220H0Z" fill="#2f2a6e" /><path d="M0 560q100-50 200-20t200-10v190H0Z" fill="#181846" /><g transform="translate(34 530)"><rect width="46" height="26" fill="#4a3472" /><path d="M-9 2Q12-4 14-20h18q2 16 23 22Z" fill="#0f1034" /><rect x="10" y="8" width="11" height="12" fill="#ffd07a" className="film-glow" /><rect x="27" y="8" width="11" height="12" fill="#ffd07a" /></g><Mist y={530} fill="#c9a4e8" o={0.3} /></g>}
      <Petals fill={night ? '#fff0b0' : '#ffd0ea'} n={12} />
    </>
  )
}

function MoonPalace() {
  return (
    <>
      <defs><Grad id="hn-m" stops={[[0, '#070b30'], [0.5, '#1f3f86'], [0.8, '#6fb0d4']]} /><Grad id="hn-mg" stops={[[0, '#f3f8ff'], [0.5, '#b9cdf0'], [1, '#6a86c4']]} /><Glow id="hn-ml" color="#bff0ff" a={0.7} /><Glow id="hn-mt" color="#ffe9a0" a={0.6} /><Glow id="hn-me" color="#7fc4ff" a={0.6} /></defs>
      <rect width="400" height="720" fill="url(#hn-m)" /><Stars n={64} h={400} />
      {/* Trai dat xa xa, noi co nha cua nang */}
      <circle cx="104" cy="138" r="86" fill="url(#hn-me)" className="film-glow" /><circle cx="104" cy="138" r="32" fill="#3f93d8" /><path d="M82 124q12-16 28-12 4 12-8 16-4 14-14 12-8-6-6-16ZM112 146q14-8 20 2-4 14-16 16-8-8-4-18Z" fill="#7fd08c" /><path d="M76 146q24 10 40 2M88 116q18-6 32 2" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.75" fill="none" /><path d="M104 170a32 32 0 0 0 30-42 38 38 0 0 1-30 42Z" fill="#12306a" opacity="0.45" />
      {/* Cung Quang Han */}
      <circle cx="150" cy="350" r="190" fill="url(#hn-ml)" className="film-glow" />
      <g><rect x="44" y="346" width="212" height="104" fill="#dcecff" />{[52, 94, 136, 164, 206, 248].map((x) => <rect key={x} x={x - 5} y="346" width="11" height="104" fill="#7fa8e0" />)}{[62, 216].map((x) => <Lattice key={x} id="g" x={x} y={370} w={24} h={56} light="#d8fbff" bar="#5f86c8" />)}<path d="M126 450v-66q24-28 48 0v66Z" fill="#3f66b0" /><path d="M134 450v-62q16-20 32 0v62Z" fill="#d8fbff" className="film-glow" /><Roof x={32} y={350} w={236} h={54} fill="#3f5fae" edge="#c4e4ff" /><rect x="92" y="262" width="116" height="40" fill="#dcecff" />{[98, 132, 168, 202].map((x) => <rect key={x} x={x - 4} y="262" width="9" height="40" fill="#7fa8e0" />)}<Roof x={78} y={266} w={144} h={44} fill="#3f5fae" edge="#c4e4ff" /><path d="M150 222v-24" stroke="#c4e4ff" strokeWidth="5" /><circle cx="150" cy="194" r="7" fill="#fff" className="film-glow" /><path d="M30 450h240l18 18H12Z" fill="#fff" /></g>
      <path d="M0 470q100-24 210-10t190-12v280H0Z" fill="url(#hn-mg)" />{[[60, 520, 34], [220, 500, 22], [160, 570, 44], [330, 590, 50]].map(([x, y, r]) => <g key={x}><ellipse cx={x} cy={y} rx={r} ry={r * 0.28} fill="#8fa8d8" /><ellipse cx={x} cy={y + 3} rx={r * 0.86} ry={r * 0.2} fill="#cddcf6" /></g>)}
      {/* Cay que */}
      <circle cx="326" cy="250" r="150" fill="url(#hn-mt)" className="film-glow" /><path d="M306 500q18-40 10-110-2-70 16-120l20 4q-20 60-10 120 4 70 26 108Z" fill="#7a5a4a" /><path d="M330 370q-34-30-58-34M336 330q34-24 56-26" stroke="#7a5a4a" strokeWidth="11" fill="none" strokeLinecap="round" /><path d="M313 446l24-10-2 14Z" fill="#ffe0b0" />
      <g className="film-sway" style={{ transformOrigin: '330px 480px' }}>{[[276, 300, 36], [312, 240, 50], [364, 222, 48], [394, 284, 40], [336, 292, 42], [340, 182, 36]].map(([x, y, r], k) => <g key={k}><circle cx={x} cy={y} r={r} fill={k % 2 ? '#3f9a94' : '#5bb8a4'} /><circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.5} fill="#b5f0d4" opacity="0.4" />{range(8).map((i) => <circle key={i} cx={x + Math.cos(i * 0.9 + k) * r * 0.75} cy={y + Math.sin(i * 1.7 + k) * r * 0.7} r={3 + (i % 2) * 1.6} fill={i % 3 ? '#ffd45a' : '#fff0b0'} />)}</g>)}</g>
      <Mist y={476} fill="#fff" o={0.5} /><Petals fill="#ffe08a" n={12} /><g fill="#e6fbff">{range(12).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.8}s` }} cx={(i * 83) % 400} cy={300 + ((i * 41) % 220)} r="2.4" />)}</g>
    </>
  )
}

const Silk2 = ({ x, y, r, c, wait = 0 }) => (
  <g className="film-sway" style={{ transformOrigin: `${x}px ${y - r * 2}px`, animationDelay: `${-wait}s` }}><circle cx={x} cy={y} r={r * 2.6} fill="url(#hn-tl)" className="film-glow" /><path d={`M${x} ${y - r * 2}V${y + r * 2}`} stroke="#ffe0a0" strokeWidth="1.6" /><path d={`M${x} ${y - r}q${r * 1.5} ${r * 0.2} ${r * 0.9} ${r}t-${r * 0.9} ${r}q-${r * 0.1}-${r * 0.2}-${r * 0.9}-${r}t${r * 0.9}-${r}Z`} fill={c} /><path d={`M${x} ${y - r}q${r * 0.8} ${r} 0 ${r * 2}q-${r * 0.8}-${r} 0-${r * 2}Z`} fill="#fff3c0" opacity="0.55" /><path d={`M${x - r * 0.4} ${y - r}h${r * 0.8}M${x - r * 0.4} ${y + r}h${r * 0.8}`} stroke="#ffd45a" strokeWidth="3.4" strokeLinecap="round" /></g>
)
const Carp = ({ x, y }) => (
  <g className="film-sway" style={{ transformOrigin: `${x + 26}px ${y - 40}px` }}><path d={`M${x + 26} ${y - 40}v28`} stroke="#ffe0a0" strokeWidth="1.6" /><ellipse cx={x + 24} cy={y} rx="62" ry="46" fill="url(#hn-tl)" className="film-glow" /><path d={`M${x} ${y}q26-28 56 0-30 26-56 0Z`} fill="#ff6a3c" stroke="#ffd45a" strokeWidth="2.6" /><path d={`M${x + 4} ${y}l-24-16 6 16-6 16ZM${x + 22} ${y - 14}l12-12 8 13Z`} fill="#ffb03a" stroke="#ffd45a" strokeWidth="2" /><circle cx={x + 45} cy={y - 3} r="3.6" fill="#fff" /><circle cx={x + 46} cy={y - 3} r="1.9" fill="#2a1030" /><path d={`M${x + 18} ${y - 8}q6 8 0 16M${x + 27} ${y - 9}q6 9 0 18`} stroke="#ffe08a" strokeWidth="2.2" fill="none" /></g>
)
function Fest() {
  return (
    <>
      <defs><Grad id="hn-t" stops={[[0, '#0f1550'], [0.4, '#4a2f8a'], [0.7, '#c45a80']]} /><Glow id="hn-tm" color="#fff0b0" /><Glow id="hn-tl" color="#ffb84a" a={0.7} /><Glow id="s-lamp" color="#ffb25a" a={0.7} /><Grad id="hn-tw" stops={[[0, '#f6b440'], [1, '#c46a2c']]} /><Grad id="hn-tr" stops={[[0, '#8a4a78'], [1, '#2a1644']]} /></defs>
      <rect width="400" height="720" fill="url(#hn-t)" /><Stars n={40} h={240} /><Moon x={200} y={164} r={60} id="hn-tm" />
      <g fill="#dcbf80" opacity="0.6" transform="translate(0 -10)"><path d="M220 208q4-22-1-34h5q5 14 4 34Z" /><circle cx="222" cy="168" r="13" /><circle cx="233" cy="176" r="8" /><circle cx="211" cy="176" r="8" /><circle cx="207" cy="203" r="4" /><path d="M202 210q5-7 11 0Z" /></g>
      <g className="film-drift"><Cloud x={40} y={236} fill="#e0a4c8" o={0.4} /><Cloud x={250} y={220} s={1.1} fill="#e0a4c8" o={0.35} /></g>
      {/* Pho co hai ben, mai ngoi am duong */}
      {[1, -1].map((s) => (
        <g key={s} transform={s > 0 ? undefined : 'translate(400 0) scale(-1 1)'}>
          <path d="M118 372l48 22v106h-48Z" fill="#b0573c" /><path d="M110 374l62 26v-14l-46-32Z" fill="#4a2340" /><rect x="128" y="414" width="24" height="46" fill="#ffd98a" className="film-glow" />
          <rect x="-10" y="288" width="132" height="226" fill="url(#hn-tw)" /><path d="M-10 288h132" stroke="#7a3428" strokeWidth="7" />
          <Lattice id="g" x={8} y={306} w={38} h={48} bar="#7a3428" /><Lattice id="g" x={68} y={306} w={38} h={48} bar="#7a3428" /><path d="M-10 372q66 14 138 0v14H-10Z" fill="#7a3428" /><Roof x={-22} y={378} w={150} h={20} fill="#5a2a48" edge="#c47a6a" /><Roof x={-24} y={292} w={154} h={48} fill="#4a2340" edge="#b06a8a" />
          <path d="M14 514V408h92v106Z" fill="#5a2430" /><path d="M22 514V416h76v98Z" fill="#ffc96a" className="film-glow" /><path d="M22 470h76M22 446h76" stroke="#7a3428" strokeWidth="5" />{[34, 54, 74, 90].map((x, i) => <circle key={x} cx={x - 2} cy={i % 2 ? 438 : 462} r="7" fill={['#e8463c', '#46b39a', '#ff8a3c', '#b05bc0'][i]} />)}
        </g>
      ))}
      <path d="M0 512q200-26 400 0v210H0Z" fill="url(#hn-tr)" /><path d="M166 500h68l90 220H76Z" fill="#ffb86a" opacity="0.28" />
      {/* Doan ruoc den o xa */}
      <g fill="#2a1438">{range(7).map((i) => <g key={i} transform={`translate(${152 + i * 16} ${482 + (i % 3) * 5})`}><circle r="5" /><path d="M-6 6h12l3 22H-9Z" /><path d="M5 10l8-22" stroke="#2a1438" strokeWidth="1.8" /></g>)}</g>{range(7).map((i) => <circle key={i} cx={165 + i * 16} cy={468 + (i % 3) * 5} r="5" fill={['#ff6a4a', '#ffd45a', '#6fe0b8', '#ff9fd0'][i % 4]} className="film-glow" style={{ animationDelay: `${-i * 0.6}s` }} />)}
      <g fill="none" stroke="#3a1a40" strokeWidth="2.4"><path d="M-10 214Q90 292 200 274T410 214M-10 130q80 70 150 60M410 130q-80 70-150 60" opacity="0.7" /></g>
      {[[38, 266, 14, '#ff5a4a'], [92, 296, 13, '#45c4a0'], [150, 304, 12, '#ffa03a'], [204, 302, 13, '#ff6fa4'], [258, 304, 12, '#5aa4f0'], [310, 294, 13, '#ffd03a'], [364, 266, 14, '#b06ae0']].map(([x, y, r, c], i) => <Silk2 key={x} x={x} y={y} r={r} c={c} wait={i * 0.7} />)}
      <g className="film-sway" style={{ transformOrigin: '38px 150px' }}><StarLamp x={38} y={190} r={21} id="hn-tl" /></g><g className="film-sway" style={{ transformOrigin: '364px 150px', animationDelay: '-2s' }}><StarLamp x={364} y={190} r={21} id="hn-tl" c={['#45c4a0', '#fff0a0']} /></g><Carp x={86} y={232} /><Carp x={274} y={232} />
      <g fill="#ffe9a0">{range(12).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.7}s` }} cx={(i * 83) % 400} cy={330 + ((i * 41) % 200)} r="2.4" />)}</g>
    </>
  )
}

export const scenes = { 'hn-desert': Desert, 'hn-fall': Fall, 'hn-home': Home, 'hn-wait': () => <Home night seen />, 'hn-kunlun': Kunlun, 'hn-fly': Fly, 'hn-moon': MoonPalace, 'hn-fest': Fest }
