// Hinh cho phim Hoa Moc Lan: nguoi thoi Bac Trieu, giap tru, con ngua va cac canh tu khung cui den chien truong.
import { Face } from '../series/people'
import { Glow, Grad, Lantern } from '../series/scenes'
import { Bangs, Flower, GOLD, HAIR, Pearls } from './peopleKit'
import { Birds, Blossom, Cloud, Lattice, Mist, Moon, Petals, range, Roof, Stars, Willow } from './sceneKit'

/* ---------- Toc ---------- */
const topBack = (c) => <path d="M94 170c-10-70 14-98 56-98s66 28 56 98l-8 22h-96Z" fill={c} />
const longBack = (c) => <path d="M150 62c-58 0-74 48-70 96 2 50-8 84-2 128h144c6-44-4-78-2-128 4-48-12-96-70-96Z" fill={c} />
const SideHair = ({ c }) => <path d="M92 156c-6-54 16-82 58-82s64 28 58 82c-7-26-14-38-28-46-20-9-40-9-60 0-14 8-21 20-28 46Z" fill={c} />
const Knot = ({ c, y = 52, r = 20 }) => <><circle cx="150" cy={y} r={r} fill={c} /><path d={`M${150 - r * 0.6} ${y - r * 0.4}q${r * 0.6}-${r * 0.5} ${r * 1.1} 0`} fill="none" stroke="#6a4a66" strokeWidth="3.5" strokeLinecap="round" /></>
// Hoa moc lan trang hong
const Magnolia = ({ x, y, s = 1, a = 0 }) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{[-64, 64, -34, 34, 0].map((r) => <path key={r} d="M0 8Q-13-10 0-30 13-10 0 8Z" transform={`rotate(${r})`} fill={r ? '#fff4f7' : '#fff'} stroke="#e79ab4" strokeWidth="1.6" />)}<path d="M-9 4q9 12 18 0-9-8-18 0Z" fill="#d9698f" /></g>
const Cape = ({ c, d }) => <><path d="M84 288q66-30 132 0 50 60 62 232H22q12-172 62-232Z" fill={c} /><path d="M70 330q-18 90-20 190M230 330q18 90 20 190" stroke={d} strokeWidth="8" fill="none" opacity="0.6" /></>

/* ---------- Giap tru ---------- */
// Giap Minh Quang: hai mieng ho tam tron, vai xep lop, vay ca o bung
const Armor = ({ id, a, b, trim, wide = 0, dot = '#e8edf6' }) => (
  <g>
    <defs><Grad id={id} stops={[[0, a], [1, b]]} /></defs>
    <path d="M100 284q50 24 100 0l16 112q-66 18-132 0Z" fill={`url(#${id})`} stroke={b} strokeWidth="3" />
    <g fill="none" stroke={dot} strokeWidth="2" opacity="0.5">{[362, 374, 386].map((y, j) => <path key={y} d={range(9).map((i) => `M${92 + i * 13 + (j % 2) * 6} ${y}q6.5 9 13 0`).join('')} />)}</g>
    <path d="M150 294v104" stroke={trim} strokeWidth="6" />
    {[122, 178].map((x) => <g key={x}><circle cx={x} cy="332" r="21" fill={dot} stroke={trim} strokeWidth="5" /><circle cx={x} cy="332" r="12" fill={a} opacity="0.7" /><path d={`M${x - 12} 326q5-10 14-10`} stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" /></g>)}
    {[1, -1].map((k) => <g key={k} transform={k < 0 ? 'translate(300 0) scale(-1 1)' : undefined}>
      {[2, 1, 0].map((i) => <path key={i} d={`M${112 - i * 3} ${274 + i * 15}q-${46 + wide} 2-${58 + wide} ${46 + i * 7} 26 14 ${56 + wide} 6Z`} fill={`url(#${id})`} stroke={trim} strokeWidth="3.5" />)}
      <circle cx="92" cy="294" r="6" fill={trim} />
    </g>)}
    <path d="M112 270q38 30 76 0l6 14q-44 34-88 0Z" fill={trim} />
  </g>
)
const Belt = ({ c, d = GOLD }) => <><path d="M78 396q72 20 144 0v36q-72 20-144 0Z" fill={c} /><circle cx="150" cy="424" r="19" fill={d} stroke="#8a5a1c" strokeWidth="3" /><path d="M140 418q4-8 10-2 6-6 10 2M142 430q8 6 16 0" stroke="#8a5a1c" strokeWidth="3" fill="none" strokeLinecap="round" /></>
const Sword = () => <g><path d="M170 420L250 208l13-19 2 24-79 214Z" fill="#eaf1fa" stroke="#8b99b2" strokeWidth="3" /><path d="M181 416l78-206" stroke="#fff" strokeWidth="3" /><path d="M156 408l44 17" stroke={GOLD} strokeWidth="11" strokeLinecap="round" /><path d="M173 424l-13 36" stroke="#5b2a22" strokeWidth="13" strokeLinecap="round" /><path className="film-sway" style={{ transformOrigin: '158px 464px' }} d="M158 464q-14 18-4 44" stroke="#e2414a" strokeWidth="7" fill="none" strokeLinecap="round" /><ellipse cx="168" cy="446" rx="15" ry="13" fill="#f8cbb2" /></g>
const Knife = () => <g transform="translate(166 440) rotate(24)"><path d="M-8-26V-150q34 4 40 40v84Z" fill="#e6edf5" stroke="#8b99ae" strokeWidth="3" /><path d="M24-104v72" stroke="#fff" strokeWidth="4" /><path d="M2-24V16" stroke="#7a4524" strokeWidth="16" strokeLinecap="round" /><ellipse cy="-4" cx="2" rx="16" ry="13" fill="#f0c3a0" /></g>
const Wrinkles = () => <g fill="none" stroke="#c08a6a" strokeWidth="2.4" strokeLinecap="round" opacity="0.75"><path d="M130 118q20-6 40 0M103 168l-7-4M103 174h-8M197 168l7-4M197 174h8" /></g>
const TalkMouth = ({ y = 206 }) => <ellipse className="film-talk" style={{ transformOrigin: `150px ${y}px` }} cx="150" cy={y} rx="11" ry="8" fill="#7d2337" />

/* ---------- Em trai luc tam tuoi: nho nguoi, dau to ---------- */
function Kid({ mood, talking }) {
  return (
    <g transform="translate(33 128) scale(.78)">
      <defs><Grad id="ml-kid" stops={[[0, '#7fd38a'], [1, '#2f8f63']]} /><Grad id="ml-kids" stops={[[0, '#ffe6d2'], [1, '#f6c3a4']]} /></defs>
      <path d="M82 520q-4-150 14-214 24-24 54-26 30 2 54 26 18 64 14 214Z" fill="url(#ml-kid)" />
      <path d="M130 226h40v50q-20 18-40 0Z" fill="#f0b795" /><path d="M120 274l30 62 30-62 12 8-42 98-42-98Z" fill="#fff6df" /><path d="M184 276l-58 116" stroke="#e8573f" strokeWidth="12" />
      <path d="M84 398q66 18 132 0v26q-66 18-132 0Z" fill="#e8573f" /><path d="M140 424q-16 30-10 62M154 426q14 28 8 58" stroke="#e8573f" strokeWidth="11" fill="none" strokeLinecap="round" />
      {/* Hai tay chong nanh */}
      <path d="M96 300q-58 40-66 86 18 34 66 40l4-24q-24-8-28-22 10-24 30-34ZM204 300q58 40 66 86-18 34-66 40l-4-24q24-8 28-22-10-24-30-34Z" fill="url(#ml-kid)" stroke="#2f8f63" strokeWidth="2" /><circle cx="98" cy="414" r="14" fill="#ffe0c8" /><circle cx="202" cy="414" r="14" fill="#f6c3a4" />
      <ellipse cx="86" cy="164" rx="11" ry="15" fill="#f0b795" /><ellipse cx="214" cy="164" rx="11" ry="15" fill="#f0b795" />
      <path d="M86 148c0-50 28-72 64-72s64 22 64 72c0 56-34 88-64 88s-64-32-64-88Z" fill="url(#ml-kids)" />
      <Face id="ml-kid" mood={mood} talking={talking} eye="#5b3524" brow={HAIR} blush="#ff7d6a" />
      <path d="M84 144c-2-46 24-74 66-74s68 28 66 74c-10-22-22-32-36-36q-12 10-30 10t-30-10c-14 4-26 14-36 36Z" fill={HAIR} />
      {[92, 208].map((x) => <g key={x}><circle cx={x} cy="68" r="25" fill={HAIR} /><path d={`M${x - 18} 86q18 12 36 0`} stroke="#e8573f" strokeWidth="8" fill="none" strokeLinecap="round" /><path d={`M${x - 10} 60q8-10 18-4`} stroke="#6a4a66" strokeWidth="4" fill="none" strokeLinecap="round" /></g>)}
      {mood === 'happy' && !talking && <path d="M146 203h8v7h-8Z" fill="#fff" />}
    </g>
  )
}

/* ---------- Chu ngua, nhin chinh dien ---------- */
function Horse({ mood, talking, play }) {
  const eye = (x) => mood === 'happy'
    ? <path key={x} d={`M${x - 14} 176q14-18 28 0`} fill="none" stroke="#2a1614" strokeWidth="6" strokeLinecap="round" />
    : <g key={x} className="film-blink" style={{ transformOrigin: `${x}px 174px` }}><ellipse cx={x} cy="174" rx="15" ry={mood === 'shock' ? 20 : 17} fill="#fff" /><ellipse cx={x} cy="176" rx={mood === 'shock' ? 7 : 11} ry={mood === 'shock' ? 9 : 14} fill="#3a1d16" /><circle cx={x + 4} cy="170" r="4.5" fill="#fff" /><circle cx={x - 4} cy="183" r="2" fill="#fff" /><path d={`M${x - 17} ${mood === 'shock' ? 160 : 165}q17-16 34 0`} fill="none" stroke="#2a1614" strokeWidth="5" strokeLinecap="round" /></g>
  return (
    <>
      <defs><Grad id="ml-hb" stops={[[0, '#c8814d'], [1, '#7d4128']]} /><Grad id="ml-hf" h stops={[[0, '#d9935c'], [0.5, '#e8ab74'], [1, '#c27b49']]} /></defs>
      {/* Mong va yen o phia sau */}
      <path d="M212 520q-10-180 40-200 54 20 40 200Z" fill="#6b3622" /><path d="M196 350q50-46 84 6l-6 84q-40-34-78-10Z" fill="#c9343c" stroke={GOLD} strokeWidth="5" />
      <path d="M84 520q-16-130 6-210l22-100h76l22 100q34 90 18 210Z" fill="url(#ml-hb)" />
      <path d="M150 380q-34 30-36 140h72q-2-110-36-140Z" fill="#fff" opacity="0.14" />
      {/* Bom hai ben co */}
      <path className="film-sway" style={{ transformOrigin: '96px 130px' }} d="M106 100q-46 30-42 98-26 40-12 92-10 32 6 62 18-20 16-46 22-24 18-60 22-30 20-70Z" fill="#33191a" />
      <path d="M194 100q42 34 36 92 24 44 8 92-22-18-20-46-22-28-20-62Z" fill="#33191a" />
      {/* Tai */}
      {[1, -1].map((k) => <g key={k} transform={k < 0 ? 'translate(300 0) scale(-1 1)' : undefined}><path d={mood === 'sad' ? 'M112 104Q66 92 52 62q42-2 78 28Z' : 'M106 104Q88 52 104 26q30 22 34 66Z'} fill="#b06c3f" /><path d={mood === 'sad' ? 'M108 98Q78 88 66 70q30 4 52 22Z' : 'M112 92q-10-32-4-50 16 18 20 46Z'} fill="#f0b9a0" /></g>)}
      <path d="M96 150q-2-66 54-66t54 66q0 40-14 84-4 24 8 52 2 44-48 46-50-2-48-46 12-28 8-52-14-44-14-84Z" fill="url(#ml-hf)" />
      <path d="M150 96q-20 24-13 74 6 60-8 88h42q-14-28-8-88 7-50-13-74Z" fill="#fff6ea" />
      <path d="M103 284q4-42 47-42t47 42q0 48-47 48t-47-48Z" fill="#f6cfb4" /><path d="M116 252q34-18 68 0" fill="none" stroke="#fff" strokeWidth="5" opacity="0.5" strokeLinecap="round" />
      {[126, 174].map((x) => <ellipse key={x} cx={x} cy="272" rx="7" ry="9" fill="#8a4a3c" transform={`rotate(${x < 150 ? 20 : -20} ${x} 272)`} />)}
      <ellipse cx="104" cy="214" rx="11" ry="7" fill="#ff8f7a" opacity="0.5" /><ellipse cx="196" cy="214" rx="11" ry="7" fill="#ff8f7a" opacity="0.5" />
      {[118, 182].map(eye)}
      {talking ? <g className="film-talk" style={{ transformOrigin: '150px 304px' }}><path d="M130 298q20-6 40 0-2 26-20 26t-20-26Z" fill="#7d2337" /></g>
        : <path d={mood === 'sad' ? 'M130 312q20-16 40 0' : 'M124 300q26 22 52 0'} fill="none" stroke="#8a4a3c" strokeWidth="5" strokeLinecap="round" />}
      {mood === 'happy' && !talking && !play && <path d="M140 308h20v11q-10 4-20 0Z" fill="#fff" stroke="#d9a58c" strokeWidth="2" />}
      {/* Day cuong */}
      <g fill="none" stroke="#a3272f" strokeWidth="7"><path d="M98 146q52-20 104 0M108 236q42-14 84 0M98 146q4 50 12 90M202 146q-4 50-12 90" /></g>{[[110, 236], [190, 236], [98, 146], [202, 146]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="7" fill={GOLD} />)}
      <path d="M106 236q-40 90-14 190 30 40 90 26" fill="none" stroke="#a3272f" strokeWidth="6" />
      {/* Mai toc truoc tran */}
      <path d="M150 62q-40 10-32 52 12 20 20 40 6-18 14-26 10 16 14 34 24-40 12-74-10-24-28-26Z" fill="#33191a" /><path d="M148 72q-18 14-16 40M156 72q14 16 10 48" stroke="#6b3a36" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="150" cy="412" r="16" fill={GOLD} stroke="#a86f1f" strokeWidth="4" /><path d="M94 368q56 60 112 0" fill="none" stroke="#a3272f" strokeWidth="9" />
      {play && <g className="film-sway" style={{ transformOrigin: '150px 306px' }}><path d="M150 308q-34 6-56-8" stroke="#6fa05a" strokeWidth="6" fill="none" strokeLinecap="round" /><Magnolia x={82} y={292} s={1.5} a={-62} /></g>}
    </>
  )
}

const MULAN_SKIN = ['#ffe9da', '#f8cbb2']
const LAN = {
  robe: ['#ffd684', '#e58f3c'], inner: '#fff8ea', sash: '#2f9c94', shawl: '#bfeee2', skin: MULAN_SKIN, back: longBack,
  // Mot bim toc vat truoc vai
  front: (c) => (
    <>
      <Knot c={c} y={56} r={27} /><path d="M124 72q26 12 52 0" stroke="#2f9c94" strokeWidth="8" fill="none" strokeLinecap="round" /><Bangs fill={c} /><path d="M112 98q14-18 34-16" stroke="#6a4a66" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M96 150q-10 60 0 96" stroke={c} strokeWidth="11" fill="none" strokeLinecap="round" />
      <g fill={c} stroke="#4a3350" strokeWidth="1.6">{range(7).map((i) => <ellipse key={i} cx={212 - i * 3.5} cy={222 + i * 20} rx={15 - i * 0.9} ry="13" transform={`rotate(${i % 2 ? 26 : -26} ${212 - i * 3.5} ${222 + i * 20})`} />)}</g><path d="M206 150q10 30 6 70" stroke={c} strokeWidth="12" fill="none" strokeLinecap="round" /><path d="M180 358q10 8 22 2" stroke="#2f9c94" strokeWidth="9" strokeLinecap="round" /><path d="M190 364q-2 22 4 30" stroke={c} strokeWidth="10" strokeLinecap="round" />
      {/* Hoa vang dan giua tran */}
      <Flower x={150} y={117} r={6} fill="#ffb01f" />
    </>
  ),
  over: () => <><Magnolia x={196} y={82} s={1.05} a={34} /><Magnolia x={112} y={72} s={0.6} a={-34} /></>
}
const GIAP = {
  man: true, robe: ['#e2503f', '#8f1f2c'], inner: '#fff', sash: '#8f1f2c', skin: MULAN_SKIN, lip: '#c9505c', back: (c) => <><Cape c="#c22f3b" d="#7d1626" />{topBack(c)}</>,
  extra: () => <><Armor id="ml-ag" a="#b9c8de" b="#5a6d8f" trim="#f0c25c" /><Belt c="#7d1626" /></>,
  front: (c) => (
    <>
      <path className="film-sway" style={{ transformOrigin: '166px 40px' }} d="M160 36q54-10 74 46 4 34 24 50-34-2-42-34-10-36-56-42Z" fill={c} />
      <SideHair c={c} /><Knot c={c} y={46} r={22} /><path d="M126 66l4-20h40l4 20q-24 10-48 0Z" fill="#dbe5f3" stroke={GOLD} strokeWidth="4" /><circle cx="150" cy="55" r="6" fill="#e2414a" />
      <path d="M94 124q56-28 112 0" fill="none" stroke="#c22f3b" strokeWidth="13" /><path d="M94 119q56-28 112 0" fill="none" stroke="#ff7d6a" strokeWidth="2.6" /><path d="M136 112l14-10 14 10-14 12Z" fill={GOLD} />
      <path d="M99 134q-6 30-1 56M201 134q6 30 1 56" stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" />
    </>
  ),
}

// play cua nhan vat nguoi luon ve dan ti ba, nen cam kiem hay mat hoa phai la khoa rieng
export const people = {
  'ml-lan': LAN,
  'ml-lan0': { ...LAN, over: null },
  'ml-giap': GIAP,
  'ml-kiem': { ...GIAP, over: Sword },
  'ml-cha': {
    man: true, grey: true, hair: '#d3d7de', beard: 'long', skin: ['#f6d6b8', '#d9a583'], robe: ['#8a9a7c', '#4b5c47'], inner: '#f3ecd8', sash: '#5a4630', back: topBack,
    front: (c) => <><SideHair c={c} /><Knot c={c} y={56} r={19} /><path d="M128 72q22 8 44 0" stroke="#5a4630" strokeWidth="9" strokeLinecap="round" fill="none" /><path d="M112 58h76" stroke="#8a5f36" strokeWidth="5" strokeLinecap="round" /></>,
    over: () => <><Wrinkles /><path d="M178 520q4-120 0-190-2-26 22-24 20 4 14 22" fill="none" stroke="#7d5230" strokeWidth="13" strokeLinecap="round" /><path d="M176 500q4-110 0-170" fill="none" stroke="#b98553" strokeWidth="3" /><ellipse cx="172" cy="446" rx="15" ry="12" fill="#f0c9a8" /></>
  },
  'ml-me': {
    robe: ['#b777a8', '#6d3a70'], inner: '#fdeef4', sash: '#e8b45a', skin: ['#fbe0cb', '#e8b698'], hair: '#5b5360', back: topBack, lip: '#c2485a',
    front: (c) => <><Bangs fill={c} /><path d="M112 96q16-18 38-16M188 96q-10-10-22-14" stroke="#b9b3c2" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M96 98Q100 34 150 32t54 66q-54-34-108 0Z" fill="#e8b45a" /><path d="M96 98q54-34 108 0" fill="none" stroke="#b5762c" strokeWidth="6" /><g fill="#fff4d8">{[[124, 62], [150, 50], [176, 62], [150, 74]].map(([x, y]) => <circle key={x + y} cx={x} cy={y} r="4.5" />)}</g><path d="M200 94q34 0 38 30-22 6-40-16Z" fill="#d49a40" /></>,
    over: Wrinkles
  },
  'ml-chi': {
    robe: ['#a9d3ff', '#5c7fd0'], inner: '#fff', sash: '#ff86a4', shawl: '#ffd3e2', back: longBack, lip: '#dd2f55',
    front: (c) => <>{[108, 192].map((x) => <g key={x}><path d={`M${x} 84q-34-14-20-46 22-16 40 8 6 28-20 38Z`} fill={c} /><path d={`M${x - 2} 70q-14-10-4-22 10-4 14 8`} fill="none" stroke="#6a4a66" strokeWidth="4" strokeLinecap="round" /></g>)}<Bangs fill={c} /><path d="M108 80q42-20 84 0" fill="none" stroke="#ff86a4" strokeWidth="6" strokeLinecap="round" /><Flower x={150} y={68} r={13} fill="#ff86a4" /><Pearls x={94} y={92} /><Pearls x={206} y={92} /></>
  },
  'ml-em': { Art: Kid },
  'ml-em2': {
    man: true, robe: ['#7fd38a', '#2f8f63'], inner: '#fff6df', sash: '#e8573f', back: topBack, blush: '#ff7d6a',
    front: (c) => <><SideHair c={c} /><path d="M120 84q30 16 60 0" fill={c} /><Knot c={c} y={54} r={23} /><path d="M126 74q24 10 48 0" stroke="#e8573f" strokeWidth="10" fill="none" strokeLinecap="round" /><path d="M172 74q34 2 40 28M172 76q22 10 24 34" stroke="#e8573f" strokeWidth="6" fill="none" strokeLinecap="round" /></>,
    over: Knife
  },
  'ml-vua': {
    man: true, beard: 'long', robe: ['#ffcf4a', '#d98a1c'], inner: '#c2272d', sash: '#c2272d', back: topBack,
    // Rong vang truoc nguc
    extra: () => <g><circle cx="150" cy="352" r="36" fill="#c2272d" stroke="#fff0b8" strokeWidth="4" /><path d="M130 368q-10-30 18-32 26 0 18 20-8 14-22 6-6-8 4-12M164 344l12-10M150 334l-2-12M134 342l-12-8" fill="none" stroke="#ffd968" strokeWidth="6" strokeLinecap="round" /></g>,
    // Mu mien co hai hang ngoc
    front: (c) => (
      <>
        <SideHair c={c} /><path d="M106 100V60h88v40q-44-16-88 0Z" fill="#1c1a2b" stroke={GOLD} strokeWidth="4" /><path d="M94 88h112" stroke={GOLD} strokeWidth="6" strokeLinecap="round" /><circle cx="150" cy="76" r="8" fill="#e2414a" stroke={GOLD} strokeWidth="3" />
        <path d="M66 38h168l8 20H58Z" fill="#1c1a2b" stroke={GOLD} strokeWidth="4" />
        <g className="film-shimmer">{[66, 82, 98, 202, 218, 234].map((x, i) => <g key={x}><path d={`M${x} 58v62`} stroke={GOLD} strokeWidth="1.6" />{[70, 84, 98, 112].map((y, j) => <circle key={y} cx={x} cy={y} r="4.6" fill={['#fff4e2', '#e2414a', '#58c9a8'][(i + j) % 3]} />)}</g>)}</g>
      </>
    )
  },
  'ml-tuong': {
    man: true, beard: 'long', skin: ['#edc09a', '#c98e64'], robe: ['#4b3b7a', '#241c46'], inner: '#f3ecd8', sash: '#241c46', back: (c) => <><Cape c="#4b3b7a" d="#241c46" />{topBack(c)}</>,
    extra: () => <><Armor id="ml-at" a="#f0c86a" b="#a06a1e" trim="#7a2230" wide={8} dot="#fff0c0" /><Belt c="#7a2230" d="#fff0c0" /></>,
    // Mu tru, tua do
    front: () => (
      <>
        <path className="film-sway" style={{ transformOrigin: '150px 26px' }} d="M150 28q-6-34 20-46 44 4 50 60-18-24-34-18 6 14-2 26-14-20-34-22Z" fill="#e2414a" />
        <path d="M88 112q-10 60 4 96 16 4 20-8-10-40-4-80ZM212 112q10 60-4 96-16 4-20-8 10-40 4-80Z" fill="#a06a1e" stroke="#f0c86a" strokeWidth="3" />
        <path d="M86 122Q82 46 150 36t64 86q-64-26-128 0Z" fill="#d9a63e" /><path d="M150 36v70M116 48q-14 24-14 64M184 48q14 24 14 64" stroke="#a06a1e" strokeWidth="4" fill="none" /><path d="M84 126q66-30 132 0v-15q-66-30-132 0Z" fill="#7a2230" stroke="#f0c86a" strokeWidth="3" /><circle cx="150" cy="96" r="12" fill="#e2414a" stroke="#fff0c0" strokeWidth="4" /><path d="M140 38h20l-4-18h-12Z" fill="#f0c86a" />
      </>
    )
  },
  // Dai Nguu to con, rau ria, da ngam
  'ml-trau': {
    man: true, skin: ['#dca072', '#ad6c43'], blush: '#d8603a', robe: ['#6a7f4a', '#37482a'], inner: '#e8d9b0', sash: '#6b3a22',
    back: (c) => <><path d="M44 520q-16-190 40-232h132q56 42 40 232Z" fill="#37482a" />{topBack(c)}</>,
    extra: () => <><Armor id="ml-au" a="#a9754a" b="#5d371f" trim="#3c2415" wide={18} dot="#d9b07a" /><Belt c="#3c2415" d="#c9ced8" /><path d="M120 226h60v32q-30 24-60 0Z" fill="#ad6c43" /><path d="M92 176q2 62 58 68 56-6 58-68Z" fill="#ad6c43" /></>,
    front: (c) => <><SideHair c={c} /><circle cx="150" cy="58" r="17" fill={c} /><path d="M88 122Q84 62 150 60t62 62q-62-30-124 0Z" fill="#8f5a34" /><path d="M88 126q62-32 124 0v-14q-62-32-124 0Z" fill="#c9ced8" stroke="#7d8698" strokeWidth="2.5" />{[70, 110].map((a) => <path key={a} d={`M${a < 90 ? 92 : 208} 88q${a < 90 ? -40 : 40}-2 ${a < 90 ? -40 : 40}-42 ${a < 90 ? 26 : -26} 4 ${a < 90 ? 52 : -52} 26Z`} fill="#f3e6c8" stroke="#a88c5a" strokeWidth="3" />)}</>,
    over: ({ talking }) => <><path d="M97 176q0 66 53 72 53-6 53-72-10 18-26 14-14-8-27-2-13-6-27 2-16 4-26-14Zm36 28q17-10 34 0 0 18-17 18t-17-18Z" fill="#1d1418" fillRule="evenodd" />{talking && <TalkMouth y={208} />}<path d="M108 126l26 4M192 126l-26 4" stroke="#1a1216" strokeWidth="7" strokeLinecap="round" /></>
  },
  // Tieu Thach gay, tan nhang, mu rong qua kho
  'ml-thach': {
    man: true, skin: ['#ffe2c6', '#eab58f'], robe: ['#8fc0d8', '#3f6f92'], inner: '#fff', sash: '#2f4c66', back: topBack, blush: '#ff8f6a',
    extra: () => <><path d="M104 282q46 22 92 0l12 114q-58 16-116 0Z" fill="#54718c" stroke="#2f4c66" strokeWidth="3" /><g stroke="#c9dcea" strokeWidth="3" opacity="0.8">{range(4).map((j) => range(6).map((i) => <path key={`${i}${j}`} d={`M${106 + i * 17} ${312 + j * 21}h9`} />))}</g><path d="M96 288q54 60 108 110" stroke="#c98d58" strokeWidth="12" fill="none" /></>,
    front: () => <><path d="M92 160q-8-40 4-60h108q12 20 4 60-10-24-12-40h-92q-2 16-12 40Z" fill="#4a2f28" /><path d="M78 128Q74 40 150 36t72 92q-72-22-144 0Z" fill="#6f8aa6" /><path d="M110 60q18-16 42-16" stroke="#c9dcea" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M76 132q74-26 148 0v-15q-74-24-148 0Z" fill="#2f4c66" /><path d="M150 38q-10-22 0-34 10 12 0 34Z" fill="#7fd0ff" /><path d="M86 130q-6 40 2 66M214 130q6 40-2 66" stroke="#2f4c66" strokeWidth="9" strokeLinecap="round" fill="none" /></>,
    over: () => <g fill="#c98457" opacity="0.8">{[[108, 172], [117, 177], [124, 172], [176, 172], [183, 177], [192, 172]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.3" />)}</g>
  },
  'ml-ngua': { Art: Horse }
}

/* ---------- Vat trong canh ---------- */
// Ngua nhin nghieng quay ve ben phai; run: dang phi; rider: mau ao nguoi cuoi
const Pony = ({ x, y, s = 1, c = '#8a4f30', m = '#33191a', run, rider, flag, flip, wait = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <g className={run ? 'film-shimmer' : 'film-breathe'} style={{ animationDelay: `${-wait}s`, animationDuration: run ? '1.1s' : undefined }}>
      <g fill="none" stroke={c} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round">{run ? <><path d="M-46-14l-22 18-20 2M-38-10l-14 26-18 8M28-12l24 14 18-6M22-8l22 24 16 2" /></> : <><path d="M-46-14l-6 22 4 30M-32-10l2 24-2 24M20-10v26l-2 22M32-12l2 26v24" /></>}</g>
      {!run && <g stroke="#2a1614" strokeWidth="8" strokeLinecap="round"><path d="M-48 38h3M-32 38h3M18 38h3M34 38h3" /></g>}
      <path className="film-sway" style={{ transformOrigin: '-54px -30px' }} d={run ? 'M-54-34q-30-14-52 4 26 0 34 12 12 0 20-4Z' : 'M-54-32q-26 2-22 48 16-14 26-34Z'} fill={m} />
      <path d="M-58-16C-62-38-42-44-22-39-2-34 12-38 24-46L44-82l3-13 8 11C66-78 78-60 82-50q1 9-9 9-10-2-20-10C50-36 47-22 40-8 26 4 6-4-14-4-34-4-54 4-58-16Z" fill={c} />
      <path d="M46-88Q26-78 18-42q10 2 16-6 10-16 16-34Z" fill={m} /><circle cx="61" cy="-68" r="2.4" fill="#1a0f12" /><path d="M54-84l20 42M66-52l10-8" stroke="#a3272f" strokeWidth="2.4" fill="none" />
      <path d="M-24-41q18 8 34 0l4 22q-20 8-40 0Z" fill="#c9343c" stroke={GOLD} strokeWidth="2" />
      {rider && <g><path d="M-20-40q-2-34 12-42t18 4q8 22 2 40Z" fill={rider} /><path d="M4-64q14 8 26 8" stroke={rider} strokeWidth="7" strokeLinecap="round" /><path d="M-8-38l8 28" stroke="#2a1d2c" strokeWidth="9" strokeLinecap="round" /><circle cx="0" cy="-92" r="10" fill="#f3c9a8" /><path d="M-12-92q0-14 12-14t12 14q-12-6-24 0Z" fill="#3a3550" /><path d="M0-106q-2-10-12-8" stroke="#e2414a" strokeWidth="4" strokeLinecap="round" fill="none" /></g>}
      {flag && <g><path d="M26-40V-168" stroke="#4a2a20" strokeWidth="4" /><path className="film-sway" style={{ transformOrigin: '26px -150px' }} d="M26-166q-22 10-44 0-14-4-22 2l6 18-6 18q14-6 28 0 20 6 38-2Z" fill={flag} /></g>}
    </g>
  </g>
)
const Banner = ({ x, y, h = 150, c, s = 1, wait = 0, mark = true }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M0 0V${-h}`} stroke="#4a2a20" strokeWidth="6" strokeLinecap="round" /><circle cy={-h - 4} r="6" fill={GOLD} /><g className="film-sway" style={{ transformOrigin: `0px ${-h}px`, animationDelay: `${-wait}s` }}><path d={`M2 ${-h + 6}q26-12 48 0t44-2l-14 28 14 26q-24 10-46 0t-46 4Z`} fill={c} /><path d={`M2 ${-h + 12}q26-12 48 0t36-2`} fill="none" stroke="#fff" strokeWidth="3" opacity="0.35" />{mark && <circle cx="40" cy={-h + 34} r="11" fill="none" stroke={GOLD} strokeWidth="4" />}</g></g>
const Fire = ({ x, y, s = 1, glow = 'ml-fire', wait = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy="-20" r="80" fill={`url(#${glow})`} className="film-glow" /><g className="film-sway" style={{ transformOrigin: '0px 0px', animationDuration: '1.4s', animationDelay: `${-wait}s` }}><path d="M-26 0q-10-30 10-48 2 12 8 16 0-30 18-44-2 24 12 38 10 18 0 38Z" fill="#ff6a2a" /><path d="M-15 0q-6-20 8-32 4 10 8 12 4-10 10-14 8 20 2 34Z" fill="#ffc94a" /><path d="M-7 0q-2-10 6-16 8 8 5 16Z" fill="#fff6c8" /></g></g>
const Logs = ({ x, y }) => <path d={`M${x - 26} ${y + 4}l52-10M${x - 26} ${y - 6}l52 10`} stroke="#5b3322" strokeWidth="9" strokeLinecap="round" />
const Sparks = ({ n = 14, c = '#ffd27a' }) => <g fill={c}>{range(n).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 1.1}s`, animationDuration: `${4 + (i % 4)}s` }} cx={(i * 83) % 400} cy={250 + ((i * 47) % 260)} r={1.6 + (i % 3)} />)}</g>
const Tent = ({ x, y, s = 1, c, d, lit }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-62 0q6-52 48-74l14-12 14 12q42 22 48 74Z" fill={c} /><path d="M0-86l14 12q42 22 48 74H18Q14-50 0-86Z" fill={d} /><path d="M-14 0q0-40 14-52 14 12 14 52Z" fill={lit ? '#ffc861' : '#3b2a35'} className={lit ? 'film-glow' : ''} /><path d="M0-86v-22" stroke="#5b3322" strokeWidth="4" /><path className="film-sway" style={{ transformOrigin: '0px -104px' }} d="M0-108l28 8-28 9Z" fill="#e2414a" /></g>
const Flakes = ({ n = 34, o = 0.9 }) => <g fill="#fff" opacity={o}>{range(n).map((i) => <circle key={i} className="film-petal" style={{ animationDelay: `${-i * 0.9}s`, animationDuration: `${7 + (i % 5) * 2}s` }} cx={20 + ((i * 71) % 520)} cy={-12 - (i % 4) * 14} r={1.8 + (i % 4) * 0.9} />)}</g>
// Khung cui: khung go, soi doc, tam vai dang det co hoa van
const Loom = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 330V10M150 330V10M-14 14h178M-10 318h170" stroke="#6b3a22" strokeWidth="13" strokeLinecap="round" /><path d="M-2 324V14M148 324V14M-10 10h170" stroke="#b9764a" strokeWidth="4" strokeLinecap="round" />
    <g className="film-shimmer" stroke="#fff3d6" strokeWidth="1.8" opacity="0.95">{range(19).map((i) => <path key={i} d={`M${12 + i * 7} 26V160`} />)}</g>
    <path d="M8 156h134v150H8Z" fill="#d9485a" /><g fill="none" stroke="#ffd98a" strokeWidth="4">{[176, 214, 252, 290].map((v, j) => <path key={v} d={`M8 ${v}${range(6).map((i) => `l11.2 ${(i + j) % 2 ? 12 : -12} 11.2 ${(i + j) % 2 ? -12 : 12}`).join('')}`} />)}</g>
    <path d="M8 156h134" stroke="#fff3d6" strokeWidth="6" /><path d="M-6 96h162" stroke="#8a4f2e" strokeWidth="10" strokeLinecap="round" /><path d="M-6 126h162" stroke="#a5683f" strokeWidth="6" strokeLinecap="round" />
    <g className="film-boat"><path d="M20 144q26-12 52 0-26 12-52 0Z" fill="#ffcf5a" stroke="#8a4f2e" strokeWidth="2.5" /></g><circle cx="0" cy="26" r="13" fill="#8a4f2e" /><circle cx="150" cy="26" r="13" fill="#8a4f2e" />
  </g>
)
const Pig = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g className="film-boat" style={{ animationDuration: '3s' }}><path d="M-34 14l-10 14M-20 18l-2 16M16 18l12 14M28 12l14 10" stroke="#e58a9c" strokeWidth="8" strokeLinecap="round" /><path d="M-46-6q-12-2-8-12 10 0 6 8" fill="none" stroke="#e58a9c" strokeWidth="4" strokeLinecap="round" /><ellipse rx="44" ry="26" fill="#ffb3c0" /><ellipse cx="38" cy="-10" rx="23" ry="21" fill="#ffc3cd" /><path d="M24-26l-4-15 17 7ZM44-30l8-13 7 15Z" fill="#f08ea2" /><ellipse cx="56" cy="-6" rx="10" ry="9" fill="#f08ea2" /><circle cx="53" cy="-6" r="2" fill="#8a3a4c" /><circle cx="60" cy="-6" r="2" fill="#8a3a4c" /><circle cx="42" cy="-16" r="4" fill="#fff" /><circle cx="43" cy="-16" r="2.4" fill="#2a1614" /><path d="M46 6q6 4 10 0" stroke="#8a3a4c" strokeWidth="2.4" fill="none" /></g></g>
const Sheep = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-20 14v22M-8 18v20M12 18v20M24 14v22" stroke="#4a4050" strokeWidth="6" strokeLinecap="round" /><g fill="#fffaf0">{[[-26, 0, 17], [-10, -12, 18], [10, -13, 18], [26, 0, 16], [8, 10, 18], [-12, 10, 18]].map(([a, b, r]) => <circle key={`${a}${b}`} cx={a} cy={b} r={r} />)}</g><ellipse cx="42" cy="-10" rx="12" ry="15" fill="#5a4e62" /><path d="M32-22q-12-2-12 8 10 2 14-4Z" fill="#5a4e62" /><circle cx="44" cy="-14" r="3" fill="#fff" /><circle cx="45" cy="-14" r="1.6" fill="#1a1220" /><circle cx="34" cy="-24" r="8" fill="#fffaf0" /></g>
const Hill = ({ d, f }) => <path d={d} fill={f} />

/* ---------- Canh ---------- */
function Home({ night }) {
  return (
    <>
      <defs><Grad id="ml-n-wall" stops={night ? [[0, '#2c2247'], [1, '#5a3a55']] : [[0, '#f0c98e'], [1, '#d99a62']]} /><Grad id="ml-n-sky" stops={night ? [[0, '#101a48'], [1, '#4d5fae']] : [[0, '#8fd6ee'], [1, '#ffe9b8']]} /><Grad id="ml-n-floor" stops={night ? [[0, '#4a2f45'], [1, '#1f1430']] : [[0, '#a9683f'], [1, '#6b3a2a']]} /><Glow id="ml-n-moon" color="#dfe8ff" /><Glow id="ml-n-lamp" color="#ffbe62" /><Glow id="ml-n-sun" color="#fff2c0" /></defs>
      <path d="M0 0h400v560H0Z" fill="url(#ml-n-wall)" />
      {/* Cua so tron nhin ra vuon dao */}
      <clipPath id="ml-n-win"><circle cx="278" cy="196" r="84" /></clipPath>
      <g clipPath="url(#ml-n-win)"><path d="M190 100h180v190H190Z" fill="url(#ml-n-sky)" />{night ? <><Stars n={26} h={230} /><Moon x={302} y={156} r={20} id="ml-n-moon" /></> : <><circle cx="316" cy="150" r="70" fill="url(#ml-n-sun)" /><Cloud x={210} y={164} s={0.5} /></>}<path d="M190 250q50-40 96-14t90-20v80H190Z" fill={night ? '#26336e' : '#8cc48a'} /><Blossom x={186} y={196} s={0.66} />{!night && <Petals n={6} />}</g>
      <circle cx="278" cy="196" r="84" fill="none" stroke="#6b3a22" strokeWidth="13" /><circle cx="278" cy="196" r="78" fill="none" stroke="#c98d58" strokeWidth="3" /><path d="M278 112v168M194 196h168" stroke="#6b3a22" strokeWidth="5" />
      {!night && <path d="M210 260L60 560h250l40-270Z" fill="#fff4c8" opacity="0.2" />}
      <path d="M0 0h400v34H0Z" fill="#5b2f22" /><path d="M0 34h400" stroke="#c98d58" strokeWidth="4" /><path d="M12 0v560M388 0v560" stroke="#6b3a22" strokeWidth="24" /><path d="M20 34v526M380 34v526" stroke="#a5683f" strokeWidth="3" />
      <path d="M0 520h400v200H0Z" fill="url(#ml-n-floor)" /><path d="M0 556h400M0 604h400M0 660h400M80 520l-40 200M200 520v200M320 520l40 200" stroke="#3b1f1c" strokeWidth="2" opacity="0.4" />
      <Loom x={36} y={196} />
      {/* Cuon vai va gio chi */}
      <g><path d="M296 470h92v60h-92Z" fill="#8a4f2e" /><path d="M290 462h104v12H290Z" fill="#b9764a" />{[['#5cb8a8', 0], ['#ffcf5a', 20], ['#d9485a', 40]].map(([c, i]) => <g key={c}><path d={`M${306 + i / 4} ${448 - i}h66`} stroke={c} strokeWidth="19" strokeLinecap="round" /><circle cx={372 + i / 4} cy={448 - i} r="6" fill="#fff" opacity="0.4" /></g>)}</g>
      {night && <g><circle cx="338" cy="372" r="110" fill="url(#ml-n-lamp)" className="film-glow" /><path d="M326 396h24l-5-14h-14Z" fill="#8a5a2a" /><path className="film-sway" style={{ transformOrigin: '338px 382px' }} d="M338 352q12 18 0 30-12-12 0-30Z" fill="#ffd36b" /></g>}
      {!night && <g fill="#fff4c8">{range(10).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={90 + ((i * 53) % 220)} cy={280 + ((i * 41) % 180)} r={1.6 + (i % 2)} />)}</g>}
    </>
  )
}

const Stall = ({ x, y, a, b, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M8 0V170M112 0V170" stroke="#7d4a2c" strokeWidth="8" /><path d="M0 104h124v66H0Z" fill="#a5683f" /><path d="M-4 96h132v12H-4Z" fill="#d09a62" />
    {range(6).map((i) => <path key={i} d={`M${-10 + i * 24} 24L${8 + i * 17.5}-22h17.5L${14 + i * 24} 24q-12 14-24 0Z`} fill={i % 2 ? b : a} />)}
    {[[20, '#ff8a4a'], [42, '#ffc94a'], [64, '#ff8a4a'], [86, '#9ccf5a'], [106, '#ffc94a']].map(([cx, f]) => <circle key={cx} cx={cx} cy="88" r="11" fill={f} />)}
  </g>
)
function Market() {
  return (
    <>
      <defs><Grad id="ml-c-sky" stops={[[0, '#5fbfe0'], [0.6, '#c8efe6'], [1, '#fff3cf']]} /><Grad id="ml-c-road" stops={[[0, '#f0d6a0'], [1, '#c99a62']]} /><Glow id="ml-c-sun" color="#fff6d0" /></defs>
      <path d="M0 0h400v560H0Z" fill="url(#ml-c-sky)" /><circle cx="90" cy="130" r="120" fill="url(#ml-c-sun)" className="film-glow" /><circle cx="90" cy="130" r="26" fill="#fffbe4" />
      <Cloud x={200} y={130} s={1} /><Cloud x={30} y={196} s={0.6} o={0.6} /><Birds />
      <Hill d="M0 330q70-90 140-40t120-50q70-30 140 40v160H0Z" f="#8fcdb4" /><Hill d="M0 372q90-60 180-20t220-40v140H0Z" f="#5fae84" />
      <g opacity="0.9"><Roof x={150} y={340} w={64} h={26} fill="#5b5f86" edge="#8d92bd" /><path d="M154 344h56v40h-56Z" fill="#f3e6cc" /><Roof x={226} y={352} w={48} h={20} fill="#5b5f86" edge="#8d92bd" /><path d="M230 356h40v32h-40Z" fill="#ead9ba" /></g>
      <path d="M0 386q200-30 400 0v334H0Z" fill="#8cc36a" /><path d="M176 384q34-6 54 0 40 150 130 336H40Q150 540 176 384Z" fill="url(#ml-c-road)" />
      {/* Bai ngua sau hang rao */}
      <Pony x={196} y={384} s={0.62} c="#f0ece2" m="#b9b0a4" /><Pony x={266} y={398} s={0.7} c="#4a3230" flip wait={1.4} />
      <g stroke="#8a5a36" strokeWidth="6" strokeLinecap="round"><path d="M130 410h176M130 428h176M134 398v44M176 398v44M218 398v44M260 398v44M302 398v44" /></g>
      <Stall x={-26} y={304} a="#e2503f" b="#fff1d8" /><Stall x={426} y={318} a="#2f9c94" b="#fff1d8" flip />
      <Banner x={118} y={330} h={170} c="#e2503f" s={0.8} /><Banner x={300} y={340} h={150} c="#ffb93a" s={0.8} wait={2} />
      <path d="M0 512q30-22 60 0t60-4M290 520q30-18 56 0t54-6" fill="none" stroke="#5f9a4c" strokeWidth="8" strokeLinecap="round" />{[[24, 552], [70, 590], [338, 560], [378, 600]].map(([x, y]) => <Flower key={x} x={x} y={y} r={8} fill="#fff" />)}
      <Willow x={408} flip color="#86c06a" /><Petals n={6} fill="#ffe08a" />
    </>
  )
}

function Yellow({ night }) {
  const w = night ? ['#5a5a8c', '#2f2f62'] : ['#eebf62', '#b9782e']
  return (
    <>
      <defs><Grad id="ml-s-sky" stops={night ? [[0, '#0c1238'], [0.6, '#2b2f74'], [1, '#6a5a9c']] : [[0, '#6fc3e2'], [0.55, '#ffe3a8'], [1, '#ffc27a']]} /><Grad id="ml-s-water" stops={[[0, w[0]], [1, w[1]]]} /><Glow id="ml-s-moon" color="#fdf0c0" /><Glow id="ml-fire" color="#ff9a3d" /><Glow id="ml-s-sun" color="#fff0b8" /></defs>
      <path d="M0 0h400v420H0Z" fill="url(#ml-s-sky)" />
      {night ? <><Stars n={52} h={270} /><Moon x={284} y={140} r={34} id="ml-s-moon" /></> : <><circle cx="200" cy="286" r="150" fill="url(#ml-s-sun)" className="film-glow" /><circle cx="200" cy="286" r="40" fill="#fff6d2" /><Cloud x={40} y={150} s={0.9} /><Cloud x={262} y={190} s={0.7} /><Birds /></>}
      <Hill d="M0 300q40-60 84-30t70-34q40 20 60 54t80-20 106-10v90H0Z" f={night ? '#272a62' : '#c9a07c'} /><Hill d="M0 332q70-40 130-10t120-6 150-10v60H0Z" f={night ? '#1d1f4e' : '#a87c56'} />
      {/* Song lon cuon vang */}
      <path d="M0 348q200-14 400 0v190H0Z" fill="url(#ml-s-water)" />
      {night && <path d="M262 352h44l30 186h-96Z" fill="#fdf0c0" opacity="0.3" className="film-shimmer" />}
      {range(6).map((j) => <g key={j} className="film-shimmer" style={{ animationDelay: `${-j * 0.7}s` }}><path d={`M-30 ${366 + j * 28}${range(8).map((i) => `q${15 + (i % 2) * 6}-${8 + j * 2} ${30 + (i % 2) * 8} 0t30 0`).join('')}`} fill="none" stroke={night ? '#aeb0e6' : '#fff0c4'} strokeWidth={2 + j * 0.7} opacity="0.55" strokeLinecap="round" /></g>)}
      <g fill="#fff" opacity={night ? 0.4 : 0.8}>{[[30, 440], [120, 402], [330, 424], [370, 480], [70, 494]].map(([x, y], i) => <path key={x} className="film-shimmer" style={{ animationDelay: `${-i}s` }} d={`M${x - 26} ${y}q12-20 30-14 14-6 24 8-12-2-16 6-14-6-38 0Z`} />)}</g>
      <path d="M0 540q80-40 180-24t220-10v214H0Z" fill={night ? '#2a2147' : '#b98a56'} /><path d="M0 540q80-40 180-24t220-10" fill="none" stroke={night ? '#5a4f8c' : '#f0cf96'} strokeWidth="5" />
      {/* Trai linh ben bo */}
      <Tent x={48} y={528} s={1.15} c={night ? '#6c5f94' : '#f0dcb8'} d={night ? '#4c4274' : '#d3b284'} lit={night} /><Tent x={360} y={520} s={1.05} c={night ? '#6c5f94' : '#f0dcb8'} d={night ? '#4c4274' : '#d3b284'} lit={night} />
      <Banner x={116} y={524} h={170} c={night ? '#7a2f55' : '#e2503f'} s={0.8} />
      {night && <><Logs x={200} y={548} /><Fire x={200} y={546} s={1.1} /><Sparks n={10} /></>}
      <g className="film-sway" style={{ transformOrigin: '300px 540px' }} fill="none" stroke={night ? '#4c4a7c' : '#8a9a4c'} strokeWidth="4" strokeLinecap="round"><path d="M296 540q-6-50 4-96M304 540q4-40 20-76M288 540q-14-34-10-64" /></g><path d="M300 444q-6-16 0-30 8 14 0 30Z" fill={night ? '#6a5f94' : '#c99a62'} />
    </>
  )
}

const Tower = ({ x, y, s, c, d, fire }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-30 0l5-70h50l5 70Z" fill={c} /><path d="M6-70h19l5 70H12Z" fill={d} /><path d="M-32-70h64v-12h-10v8h-10v-8h-10v8h-10v-8h-12v8h-12Z" fill={c} /><path d="M-6-30q6-10 12 0v18H-6Z" fill="#3a3558" />{fire && <Fire x={0} y={-82} s={0.6} glow="ml-t-fire" />}</g>
function Snow({ night }) {
  const c = night ? ['#39437f', '#2a3168', '#6f7fc4'] : ['#a9bfe0', '#7f9ac8', '#fff']
  return (
    <>
      <defs><Grad id="ml-y-sky" stops={night ? [[0, '#0d1140'], [0.6, '#38327c'], [1, '#8a6ab0']] : [[0, '#6d9fd6'], [0.6, '#c4dcf2'], [1, '#fbeef0']]} /><Grad id="ml-y-m" stops={night ? [[0, '#7784c8'], [1, '#2c3370']] : [[0, '#8fa9d4'], [1, '#c9daf0']]} /><Grad id="ml-y-g" stops={night ? [[0, '#8f9ad8'], [1, '#4b4f92']] : [[0, '#ffffff'], [1, '#bcd0ec']]} /><Glow id="ml-y-moon" color="#dfe6ff" /><Glow id="ml-y-sun" color="#fff" /><Glow id="ml-t-fire" color="#ff8a3d" /></defs>
      <path d="M0 0h400v520H0Z" fill="url(#ml-y-sky)" />
      {night ? <><Stars n={56} h={300} /><Moon x={104} y={136} r={28} id="ml-y-moon" /></> : <><circle cx="296" cy="130" r="110" fill="url(#ml-y-sun)" className="film-glow" /><circle cx="296" cy="130" r="22" fill="#fffdf2" /><Cloud x={30} y={150} o={0.7} /></>}
      {/* Yen Son phu tuyet */}
      <path d="M-20 400L70 214l44 58 74-120 70 104 50-46 112 190Z" fill="url(#ml-y-m)" />
      <path d="M70 214l-34 70 22-12 14 22 16-26 14 12 12-8ZM188 152l-46 74 26-14 14 28 20-32 22 26 12-14 8 8ZM308 210l-34 30 22 2 12 22 14-22 28 12Z" fill={night ? '#c3cdf6' : '#fff'} />
      <path d="M188 152l20 90-10 158h180L308 210l-50 46Z" fill={c[1]} opacity="0.28" />
      <Hill d="M0 384q70-60 150-24t130-24 120 10v120H0Z" f={c[0]} />
      {/* Truong thanh chay theo song nui */}
      <path d="M-10 372q60-46 120-30t110-26 80-16 110 22" fill="none" stroke={night ? '#58528c' : '#9a8f9c'} strokeWidth="20" /><path d="M-10 362q60-46 120-30t110-26 80-16 110 22" fill="none" stroke={night ? '#8d86c4' : '#c9bfc6'} strokeWidth="7" strokeDasharray="9 6" />
      <Tower x={96} y={352} s={0.9} c={night ? '#6f68a4' : '#b5a9b2'} d={night ? '#4c4680' : '#93879a'} fire={night} /><Tower x={318} y={318} s={0.8} c={night ? '#6f68a4' : '#b5a9b2'} d={night ? '#4c4680' : '#93879a'} />
      <path d="M0 426q100-44 210-16t190-20v330H0Z" fill="url(#ml-y-g)" />
      {/* Doan quan di trong tuyet */}
      <g><Pony x={62} y={436} s={0.5} rider="#c22f3b" flag="#e2414a" /><Pony x={132} y={430} s={0.52} c="#5a3a34" rider="#4b6a94" wait={1} /><Pony x={204} y={430} s={0.54} c="#d9cfc4" m="#8a8290" rider="#c22f3b" flag="#ffb93a" wait={2} /><Pony x={280} y={428} s={0.56} rider="#4b6a94" wait={0.6} /><Pony x={352} y={424} s={0.6} c="#3e2b2e" rider="#5b3a93" flag="#e2414a" wait={1.7} /></g>
      <path d="M0 482q90-34 200-6t200-20v264H0Z" fill={night ? '#6a70b8' : '#eaf2fc'} />
      {[[34, 540, 1.1], [372, 530, 1.2], [92, 512, 0.7]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-5 0h10v14H-5Z" fill="#5b4038" />{[0, 1, 2].map((i) => <g key={i}><path d={`M0 ${-104 + i * 26}l${26 + i * 9} ${44 + i * 5}h-${52 + i * 18}Z`} fill={night ? '#27416e' : '#3f7a78'} /><path d={`M0 ${-104 + i * 26}l${14 + i * 4} 24-8-3-6 8-7-7-7 4Z`} fill={night ? '#c3cdf6' : '#fff'} /></g>)}</g>)}
      <Mist y={470} o={0.35} /><Flakes />
    </>
  )
}

function Battle() {
  return (
    <>
      <defs><Grad id="ml-t-sky" stops={[[0, '#4a1a4c'], [0.45, '#c23f45'], [0.8, '#ff9a4a'], [1, '#ffd98a']]} /><Grad id="ml-t-g" stops={[[0, '#9c4a34'], [1, '#3b1a2e']]} /><Glow id="ml-t-sun" color="#ffe9a0" /><Glow id="ml-t-fire" color="#ff8a2d" /></defs>
      <path d="M0 0h400v460H0Z" fill="url(#ml-t-sky)" />
      <circle cx="206" cy="260" r="170" fill="url(#ml-t-sun)" className="film-glow" /><circle cx="206" cy="260" r="58" fill="#fff0b8" />
      <g className="film-drift" fill="#5b2048" opacity="0.5"><path d="M-40 130q80-34 160-8t150-14q-40 44-130 34T-40 130ZM210 190q70-24 130-4t110-10q-40 34-110 28t-130-14Z" /></g>
      <Hill d="M0 340l60-70 50 46 66-84 70 88 54-50 100 80v110H0Z" f="#7d2f48" /><Tower x={62} y={300} s={0.8} c="#5b2540" d="#421a34" fire /><Tower x={338} y={304} s={0.86} c="#5b2540" d="#421a34" fire />
      {/* Quan dich dang xa, rung giao */}
      <path d="M0 376q200-40 400 0v60H0Z" fill="#5b2540" /><g stroke="#431a32" strokeWidth="3">{range(34).map((i) => <path key={i} d={`M${4 + i * 12} 380l${(i % 3) * 2 - 2}-${40 + ((i * 7) % 20)}`} />)}</g>{range(34).map((i) => <circle key={i} cx={4 + i * 12} cy={374 - (i % 2) * 4} r="6" fill="#431a32" />)}
      {[40, 150, 262, 366].map((x, i) => <Banner key={x} x={x} y={386} h={130} s={0.72} c="#33163a" wait={i} mark={false} />)}
      {/* Ten bay */}
      <g className="film-drift" stroke="#ffe9b8" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">{[[60, 170], [120, 146], [190, 178], [250, 142], [310, 168], [96, 210], [280, 206]].map(([x, y]) => <path key={x} d={`M${x} ${y}l34 10m-9-7l9 7-10 4M${x} ${y}l-3-6m3 6l-6 3`} fill="none" />)}</g>
      <path d="M0 414q100-22 200-6t200-8v320H0Z" fill="url(#ml-t-g)" />
      <g><Pony x={70} y={436} s={0.78} run c="#3b1c24" rider="#e2503f" flag="#e2414a" /><Pony x={196} y={424} s={0.72} run c="#e8ddd2" m="#a89a9a" rider="#4b6a94" wait={0.4} /><Pony x={318} y={440} s={0.82} run c="#6b3426" rider="#e2503f" flag="#ffb93a" wait={0.7} /></g>
      <g className="film-drift" fill="#f0b07a" opacity="0.45"><ellipse cx="60" cy="470" rx="110" ry="18" /><ellipse cx="230" cy="480" rx="130" ry="20" /><ellipse cx="370" cy="470" rx="90" ry="16" /></g>
      <Banner x={26} y={560} h={210} c="#e2503f" s={1.1} /><Banner x={330} y={570} h={190} c="#e2503f" s={1} wait={1.6} />
      <Fire x={40} y={552} s={1} glow="ml-t-fire" /><Fire x={368} y={556} s={1.2} glow="ml-t-fire" wait={0.6} /><Fire x={196} y={520} s={0.6} glow="ml-t-fire" wait={0.9} />
      <Sparks n={24} />
    </>
  )
}

function Palace() {
  return (
    <>
      <defs><Grad id="ml-p-wall" stops={[[0, '#0f3d4c'], [1, '#1f7a78']]} /><Grad id="ml-p-col" h stops={[[0, '#7d1420'], [0.4, '#e2503f'], [1, '#8f1a26']]} /><Grad id="ml-p-gold" stops={[[0, '#ffe9a0'], [1, '#d08a24']]} /><Grad id="ml-p-floor" stops={[[0, '#c23a3f'], [1, '#5b1626']]} /><Glow id="ml-p-glow" color="#ffe08a" /><Glow id="s-lamp" color="#ffb44d" /></defs>
      <path d="M0 0h400v560H0Z" fill="url(#ml-p-wall)" />
      <Lattice x={74} y={190} w={60} h={220} light="#ffd98a" bar="#0f3d4c" /><Lattice x={266} y={190} w={60} h={220} light="#ffd98a" bar="#0f3d4c" />
      <circle cx="200" cy="250" r="180" fill="url(#ml-p-glow)" className="film-glow" />
      {/* Binh phong rong vang va ngai */}
      <path d="M126 410V186q0-60 74-60t74 60v224Z" fill="#9c1f2c" stroke="url(#ml-p-gold)" strokeWidth="9" />
      <circle cx="200" cy="208" r="50" fill="none" stroke="#ffe9a0" strokeWidth="3" opacity="0.7" />
      {/* Mat rong nhin thang, om vien ngoc */}
      <g transform="translate(200 206)">
        {[1, -1].map((k) => <g key={k} transform={k < 0 ? 'scale(-1 1)' : undefined}>
          <path d="M10-26q4-26 26-34-2 12 6 16-14 4-20 22Z" fill="#fff0b8" /><path d="M20-18q22-16 30-4-14 0-14 8 16-2 16 10-14-4-16 4 12 2 8 14-14-10-24-6Z" fill="#2f9c94" stroke="#ffe9a0" strokeWidth="2" />
          <path d="M8 18q26-2 32 14 4 14 16 8" fill="none" stroke="#ffe9a0" strokeWidth="4" strokeLinecap="round" />
        </g>)}
        <path d="M-24-20q24-18 48 0 6 18-6 28 6 8 2 16-20 16-40 0-4-8 2-16-12-10-6-28Z" fill="url(#ml-p-gold)" stroke="#a8651a" strokeWidth="2.5" />
        {[-11, 11].map((x) => <g key={x}><ellipse cx={x} cy="-8" rx="7" ry="6" fill="#fff" /><circle cx={x} cy="-7" r="3.6" fill="#7d1420" /><path d={`M${x - 9} ${x < 0 ? -19 : -14}l18 ${x < 0 ? 5 : -5}`} stroke="#a8651a" strokeWidth="4" strokeLinecap="round" /></g>)}
        <path d="M-14 10q7-8 14-2 7-6 14 2" fill="none" stroke="#a8651a" strokeWidth="4" strokeLinecap="round" /><path d="M-14 18q14 10 28 0v6q-14 9-28 0Z" fill="#7d1420" /><path d="M-10 20l3 6 3-4M10 20l-3 6-3-4" fill="#fff" />
        <circle cy="-46" r="11" fill="#ff7d4a" className="film-glow" /><circle cx="-3" cy="-49" r="3.4" fill="#fff" />
      </g>
      {[[148, 270], [252, 270], [200, 286]].map(([x, y]) => <path key={x} d={`M${x - 20} ${y}q4-14 16-10 8-10 18 0 12-2 10 10Z`} fill="none" stroke="#ffcf5a" strokeWidth="3.4" />)}
      <path d="M142 410v-66q0-16 16-16h84q16 0 16 16v66Z" fill="url(#ml-p-gold)" /><path d="M160 410v-54h80v54Z" fill="#c23a3f" /><path d="M130 366h26v44h-26ZM244 366h26v44h-26Z" fill="url(#ml-p-gold)" /><circle cx="143" cy="362" r="11" fill="#ffe9a0" /><circle cx="257" cy="362" r="11" fill="#ffe9a0" />
      {/* Bac them */}
      {[[104, 410], [84, 432], [62, 454]].map(([x, y]) => <g key={y}><path d={`M${x} ${y}h${400 - x * 2}v24H${x}Z`} fill="#f3e2bf" /><path d={`M${x} ${y + 3}h${400 - x * 2}`} stroke="#fff" strokeWidth="4" /><path d={`M${x} ${y + 22}h${400 - x * 2}`} stroke="#b99a62" strokeWidth="4" /></g>)}
      <path d="M0 478h400v242H0Z" fill="#17505a" /><path d="M156 410h88l60 310H96Z" fill="url(#ml-p-floor)" /><path d="M164 410L110 720M236 410l54 310" stroke="#ffcf5a" strokeWidth="5" />
      <path d="M0 520h92M0 580h84M308 520h92M316 580h84" stroke="#2f8a8a" strokeWidth="2" />
      {/* Xa ngang va cot son son */}
      <path d="M0 0h400v78H0Z" fill="#14324c" /><path d="M0 78h400v14H0Z" fill="url(#ml-p-gold)" />{range(8).map((i) => <g key={i}><path d={`M${8 + i * 50} 34h34v32H${8 + i * 50}Z`} fill={i % 2 ? '#2f9c94' : '#c23a3f'} stroke="#ffcf5a" strokeWidth="3" /></g>)}
      {[34, 366].map((x) => <g key={x}><path d={`M${x - 24} 92h48v404h-48Z`} fill="url(#ml-p-col)" /><path d={`M${x - 30} 92h60v18h-60ZM${x - 30} 484h60v20h-60Z`} fill="url(#ml-p-gold)" /><path d={`M${x - 20} 170q40 20 40 50t-40 50 40 50-40 50 40 50`} fill="none" stroke="#ffcf5a" strokeWidth="6" opacity="0.75" /></g>)}
      <Lantern x={96} y={150} r={16} /><Lantern x={304} y={150} r={16} wait={1.4} />
      {[92, 308].map((x) => <g key={x}><path d={`M${x - 16} 470q0-24 16-24t16 24ZM${x - 12} 470l-6 16M${x + 12} 470l6 16`} fill="#d08a24" stroke="#d08a24" strokeWidth="4" /><g className="film-steam" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.6"><path d={`M${x} 440q-10-16 0-30t0-28`} /></g></g>)}
    </>
  )
}

function Yard() {
  return (
    <>
      <defs><Grad id="ml-g-sky" stops={[[0, '#8fb8f0'], [0.6, '#e4dcf8'], [1, '#ffe9ee']]} /><Glow id="ml-g-sun" color="#fff4d8" /><Glow id="s-lamp" color="#ffb44d" /></defs>
      <path d="M0 0h400v520H0Z" fill="url(#ml-g-sky)" /><circle cx="210" cy="140" r="130" fill="url(#ml-g-sun)" className="film-glow" /><Cloud x={196} y={128} s={0.9} /><Birds />
      <Hill d="M0 300q90-90 190-40t210-40v140H0Z" f="#b3c4ec" /><Hill d="M0 330q110-50 210-14t190-20v90H0Z" f="#9fcfb0" />
      {/* Nha chinh */}
      <Roof x={96} y={290} w={214} h={62} fill="#4a5578" edge="#7f8bb8" /><path d="M108 296h190v124H108Z" fill="#fff6e8" /><path d="M108 296h190v9H108Z" fill="#8a4f3a" />
      <path d="M170 318h66v102h-66Z" fill="#7a3a2c" /><path d="M203 318v102" stroke="#4a201c" strokeWidth="4" /><circle cx="196" cy="372" r="4" fill={GOLD} /><circle cx="210" cy="372" r="4" fill={GOLD} /><Lattice x={120} y={330} w={38} h={46} /><Lattice x={248} y={330} w={38} h={46} />
      <path d="M160 318h8v74h-8ZM238 318h8v74h-8Z" fill="#e2414a" /><Lantern x={146} y={318} r={10} /><Lantern x={260} y={318} r={10} wait={1} />
      {/* Tuong vien mai ngoi */}
      {[[-20, 118], [300, 130]].map(([x, w]) => <g key={x}><path d={`M${x} 372h${w}v66H${x}Z`} fill="#f7ead8" /><path d={`M${x - 6} 362h${w + 12}v13H${x - 6}Z`} fill="#4a5578" /><path d={`M${x - 6} 362h${w + 12}`} stroke="#7f8bb8" strokeWidth="4" strokeDasharray="10 5" /></g>)}
      <path d="M0 420h400v300H0Z" fill="#a9d68c" /><path d="M172 420h62l76 300H94Z" fill="#ead7b8" />{range(6).map((i) => <ellipse key={i} cx={200 + (i % 2 ? 14 : -14)} cy={438 + i * 24} rx={18 + i * 5} ry={6 + i * 1.6} fill="#cbb490" />)}
      <Sheep x={318} y={446} s={0.85} /><Pig x={96} y={452} s={0.9} />
      {/* Cay moc lan no hoa */}
      <path d="M8 560q22-130 6-230-8-80 44-150M22 330q40-20 66-70M20 260Q-4 220-10 180" fill="none" stroke="#6b4a4a" strokeWidth="17" strokeLinecap="round" />
      <path d="M392 560q-14-120-4-200 6-70-36-130M386 340q-30-30-54-40" fill="none" stroke="#6b4a4a" strokeWidth="14" strokeLinecap="round" />
      {[[58, 178, 0], [30, 160, -24], [88, 200, 30], [16, 212, -30], [66, 236, 14], [92, 262, 40], [42, 262, -12], [8, 130, -10], [64, 128, 16], [104, 158, 30], [352, 226, 0], [380, 200, 20], [332, 252, -28], [364, 270, 12], [330, 298, -34], [388, 256, 28], [346, 180, -14]].map(([x, y, a], i) => <g key={`${x}${y}`} className="film-sway" style={{ transformOrigin: `${x}px ${y + 14}px`, animationDelay: `${-i * 0.4}s` }}><Magnolia x={x} y={y} a={a} s={1.05 + (i % 3) * 0.18} /></g>)}
      {[[30, 560], [64, 596], [370, 566], [340, 604], [18, 620]].map(([x, y], i) => <Flower key={x} x={x} y={y} r={10} fill={i % 2 ? '#fff' : '#ff9fbb'} />)}
      <Petals n={12} fill="#ffe3ec" />
    </>
  )
}

export const scenes = { 'ml-nha': Home, 'ml-cho': Market, 'ml-song': Yellow, 'ml-tuyet': Snow, 'ml-tran': Battle, 'ml-cung': Palace, 'ml-san': Yard }
