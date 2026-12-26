// Nhan vat co trang cho phim Truyen Kieu, khung 300x520, dung chung net mat voi phim bo.
// Moi nguoi la mot bo thong so: ao, dai lung, kieu toc, rau; khoi than va mat ve chung.
import { Face } from '../series/people'

const GOLD = '#f0c25c'
const HAIR = '#1f1722'

function Flower({ x, y, r = 9, fill = '#ff8fa8' }) {
  return <g transform={`translate(${x} ${y})`} fill={fill}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-r * 0.8} rx={r * 0.55} ry={r * 0.8} transform={`rotate(${a})`} />)}<circle r={r * 0.4} fill="#ffe08a" /></g>
}
const Pearls = ({ x, y }) => <g className="film-sway" style={{ transformOrigin: `${x}px ${y}px` }}><path d={`M${x} ${y}v34`} stroke={GOLD} strokeWidth="2" />{[12, 22, 32].map((d) => <circle key={d} cx={x} cy={y + d} r="3.6" fill="#fff4e2" />)}<circle cx={x} cy={y + 41} r="4.6" fill="#ff6b7d" /></g>

const Bangs = ({ fill }) => <path d="M93 158c-8-64 20-84 57-84s65 20 57 84c-3-28-22-50-57-62-35 12-54 34-57 62Z" fill={fill} />

// Toc sau lung ve truoc than, toc truoc ve sau mat
const BACK = {
  lady: (c) => <path d="M150 60c-60 0-76 48-74 98 2 62-16 130-8 210h34l-4-120h104l-4 120h34c8-80-10-148-8-210 2-50-14-98-74-98Z" fill={c} />,
  maid: (c) => <path d="M150 62c-58 0-72 46-70 94 2 40-8 70-4 110h148c4-40-6-70-4-110 2-48-12-94-70-94Z" fill={c} />,
  man: (c) => <path d="M94 170c-10-70 14-98 56-98s66 28 56 98l-8 22h-96Z" fill={c} />
}
const FRONT = {
  kieu: (c) => (
    <>
      <path d="M112 74c-10-34 8-52 38-52s48 18 38 52c-20-10-56-10-76 0Z" fill={c} /><path d="M124 70c-4-20 8-32 26-32M176 70c2-14-4-24-14-28" fill="none" stroke="#6a4a66" strokeWidth="4" strokeLinecap="round" />
      <Bangs fill={c} /><path d="M106 76q44-20 88 0" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      <Flower x={104} y={72} r={14} /><Flower x={122} y={58} r={9} fill="#ffd0dc" /><Pearls x={200} y={78} /><path d="M184 66l24 10" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      <g fill="#e2415c"><circle cx="150" cy="122" r="3.4" /><path d="M150 108q5 5 0 10-5-5 0-10Z" /></g>
      <path d="M94 160q-8 70 0 120M206 160q8 70 0 120" fill="none" stroke={c} strokeWidth="9" strokeLinecap="round" />
    </>
  ),
  van: (c) => (
    <>
      {[96, 204].map((x) => <g key={x}><circle cx={x} cy="72" r="25" fill={c} /><circle cx={x} cy="72" r="11" fill="none" stroke="#6a4a66" strokeWidth="4" /><path d={`M${x - 16} 92q16 10 32 0`} stroke="#7fe0c8" strokeWidth="6" fill="none" /></g>)}
      <Bangs fill={c} /><Flower x={150} y={78} r={11} fill="#fff" /><path d="M94 164q-8 40-2 84M206 164q8 40 2 84" fill="none" stroke={c} strokeWidth="10" strokeLinecap="round" />
    </>
  ),
  hoan: (c) => (
    <>
      <path d="M88 84c-22-44 18-66 62-66s84 22 62 66c-30-20-94-20-124 0Z" fill={c} /><Bangs fill={c} />
      <path d="M94 80q56-34 112 0l-8 14q-48-24-96 0Z" fill={GOLD} /><circle cx="150" cy="66" r="9" fill="#35b08d" /><path d="M150 57l-10-26 10 8 10-8Z" fill={GOLD} />
      {[112, 188].map((x) => <circle key={x} cx={x} cy="74" r="5" fill="#e2415c" />)}<Pearls x={90} y={88} /><Pearls x={210} y={88} />
    </>
  ),
  madam: (c) => (
    <>
      <path d="M100 80c-8-40 20-54 50-54s58 14 50 54c-26-14-74-14-100 0Z" fill={c} /><Bangs fill={c} />
      <Flower x={106} y={62} r={22} fill="#e2314d" /><Flower x={186} y={54} r={13} fill="#ffb13d" /><path d="M170 44l40-14" stroke={GOLD} strokeWidth="5" strokeLinecap="round" /><circle cx="172" cy="206" r="3.2" fill="#5a2a2a" />
    </>
  ),
  scholar: (c) => (
    <>
      <circle cx="150" cy="54" r="21" fill={c} /><path d="M93 150c-6-52 16-78 57-78s63 26 57 78c-8-24-14-34-28-44-20-8-38-8-58 0-14 10-20 20-28 44Z" fill={c} />
      <path d="M130 66h40l-4-22h-32Z" fill={GOLD} /><path d="M112 55h76" stroke="#fff0c4" strokeWidth="4" strokeLinecap="round" /><path d="M134 72q-14 40-8 120M166 72" fill="none" stroke="none" />
    </>
  ),
  cap: (c) => (
    <>
      <path d="M93 150c-4-40 10-60 57-60s61 20 57 60c-6-18-10-26-16-32h-82c-6 6-10 14-16 32Z" fill={c} /><path d="M98 104q-6-64 52-64t52 64q-52-16-104 0Z" fill="#2d4a73" /><path d="M98 104q52-16 104 0v-13q-52-15-104 0Z" fill={GOLD} /><path d="M196 92q34 22 22 74" stroke="#2d4a73" strokeWidth="11" fill="none" strokeLinecap="round" />
    </>
  ),
  official: (c) => (
    <>
      <path d="M95 150c-4-30 0-46 8-52h94c8 6 12 22 8 52l-10-26h-90Z" fill={c} /><path d="M94 108q-2-60 56-60t56 60q-56-14-112 0Z" fill="#17141f" /><path d="M94 104H22q-8-14 8-18h66M206 104h72q8-14-8-18h-66" fill="#2a2534" /><rect x="140" y="60" width="20" height="22" rx="5" fill="#35b08d" stroke={GOLD} strokeWidth="3" />
    </>
  ),
  hero: (c) => (
    <>
      <path d="M124 60q-8-44 26-44t26 44Z" fill={c} /><path d="M90 160c-10-66 18-92 60-92s70 26 60 92l-14-46q-20-14-46-12-26-2-46 12Z" fill={c} /><path d="M126 62h48" stroke="#d8483a" strokeWidth="9" strokeLinecap="round" /><path d="M170 62q44-8 58 26M170 64q34 6 40 40" fill="none" stroke="#d8483a" strokeWidth="7" strokeLinecap="round" />
      <path d="M97 112q53-20 106 0" stroke={GOLD} strokeWidth="8" fill="none" /><circle cx="150" cy="103" r="7" fill="#e2314d" />
    </>
  ),
  nun: () => <><path d="M92 156c-10-70 18-96 58-96s68 26 58 96c-6-30-20-46-58-46s-52 16-58 46Z" fill="#a78a6a" /><path d="M94 132q56-40 112 0" fill="none" stroke="#7d6448" strokeWidth="5" /></>
}
const BEARD = {
  long: (c) => <><path d="M124 190q14-10 26-1 12-9 26 1 5 9 8 12-18 2-34-7-16 9-34 7 3-3 8-12Z" fill={c} /><path d="M130 213q20 12 40 0 6 34-20 72-26-38-20-72Z" fill={c} /></>,
  thin: (c) => <path d="M126 192q12-6 22 0M174 192q-12-6-22 0M146 216q4 14 4 34 0-20 4-34" fill="none" stroke={c} strokeWidth="4.5" strokeLinecap="round" />,
  full: (c) => <path d="M98 172q4 62 52 78 48-16 52-78-6 22-24 18-12-10-28-2-16-8-28 2-18 4-24-18Zm34 34q18-10 36 0-6 14-18 14t-18-14Z" fill={c} fillRule="evenodd" />
}

// [ao sang, ao toi, vien co, dai lung], toc, rau, long may...
const WHO = {
  kieu: { robe: ['#ff9db4', '#d2557f'], inner: '#fff3f4', sash: '#8c5bc7', back: 'lady', front: 'kieu', shawl: '#ffe3ec' },
  van: { robe: ['#8fe0cf', '#3f9f9b'], inner: '#f6fffb', sash: '#ffb75e', back: 'maid', front: 'van' },
  hoan: { robe: ['#5b3a93', '#33205f'], inner: '#f3c14f', sash: '#c22f4b', back: 'maid', front: 'hoan', lip: '#b3203f' },
  madam: { robe: ['#e0483c', '#8f1f35'], inner: '#ffcf57', sash: '#2f7f6d', back: 'maid', front: 'madam', lip: '#c01838', blush: '#ff5d6e' },
  kim: { robe: ['#8fc4f2', '#3f73b8'], inner: '#fff', sash: '#2f4f86', back: 'man', front: 'scholar' },
  thuc: { robe: ['#b9d68a', '#5f8f4c'], inner: '#fffbe6', sash: '#7a5a34', back: 'man', front: 'cap' },
  so: { robe: ['#c79be8', '#7a4cab'], inner: '#fff', sash: '#3a2a63', back: 'man', front: 'scholar', beard: 'thin' },
  ma: { robe: ['#c98f3f', '#80501f'], inner: '#fff1cf', sash: '#5a2f1a', back: 'man', front: 'cap', beard: 'thin', skin: ['#f3cfae', '#dba27c'] },
  officer: { robe: ['#5f6477', '#2b2e3d'], inner: '#c63a3a', sash: '#c63a3a', back: 'man', front: 'official', beard: 'thin', skin: ['#eec39f', '#cf956f'] },
  father: { robe: ['#a08a6c', '#64513c'], inner: '#f6eedd', sash: '#3f3428', back: 'man', front: 'scholar', beard: 'long', grey: true, hair: '#b9bdc4' },
  hero: { robe: ['#3b4a63', '#18202f'], inner: '#d8483a', sash: '#d8483a', back: 'man', front: 'hero', beard: 'full', armor: true, skin: ['#efc39c', '#cf9468'] },
  lord: { robe: ['#c23a3f', '#7a1c2c'], inner: '#fff', sash: '#2f3d5e', back: 'man', front: 'official', beard: 'long', badge: true },
  nun: { robe: ['#c9ab82', '#8d6f4c'], inner: '#f7efe0', sash: '#6b5236', back: 'man', front: 'nun', beads: true, hair: '#a78a6a', soft: true }
}

const Pipa = () => (
  <g transform="rotate(24 150 420)">
    <path d="M142 232h16v90h-16Z" fill="#5a2f22" /><path d="M140 236q-10-26 10-36 20 10 10 36Z" fill="#3b1d18" />{[244, 258, 272, 286, 300].map((y) => <path key={y} d={`M132 ${y}h8M160 ${y}h8`} stroke="#f3e2bf" strokeWidth="5" strokeLinecap="round" />)}
    <path d="M150 312c-20 4-54 60-54 104 0 34 24 52 54 52s54-18 54-52c0-44-34-100-54-104Z" fill="#c67c43" stroke="#6b3521" strokeWidth="6" />
    {[340, 356, 372].map((y) => <path key={y} d={`M138 ${y}h24`} stroke="#6b3521" strokeWidth="3" />)}<path d="M126 436h48" stroke="#5a2f22" strokeWidth="8" strokeLinecap="round" /><circle cx="122" cy="404" r="6" fill="none" stroke="#6b3521" strokeWidth="3" /><circle cx="178" cy="404" r="6" fill="none" stroke="#6b3521" strokeWidth="3" />
    <g className="film-shimmer" stroke="#fff3d6" strokeWidth="1.6">{[143, 148, 153, 158].map((x) => <path key={x} d={`M${x} 236V436`} />)}</g>
  </g>
)

export default function KieuPerson({ name, mood, talking, play }) {
  const p = WHO[name]
  const id = `kp-${name}`
  const hair = p.hair ?? HAIR
  const [light, dark] = p.skin ?? ['#ffe9da', '#f8cbb2']
  return (
    <svg viewBox="0 0 300 520" className="film-breathe h-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-r`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={p.robe[0]} /><stop offset="1" stopColor={p.robe[1]} /></linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={light} /><stop offset="1" stopColor={dark} /></linearGradient>
      </defs>
      {BACK[p.back](hair)}
      <path d="M76 520q0-160 8-214 26-22 66-26 40 4 66 26 8 54 8 214Z" fill={`url(#${id}-r)`} />
      <path d="M129 224h42v50q-21 20-42 0Z" fill={dark} />
      {/* Co ao cheo: ben trai de len ben phai */}
      <path d="M118 270l32 74 32-74 14 10-46 116-46-116Z" fill={p.inner} /><path d="M186 270l-60 128M114 270l22 50" stroke={p.robe[1]} strokeWidth="15" /><path d="M190 272l-60 128" stroke={GOLD} strokeWidth="3" />
      <path d="M80 398q70 20 140 0v38q-70 20-140 0Z" fill={p.sash} /><path d="M82 402q68 19 136 0" fill="none" stroke={GOLD} strokeWidth="3" /><path d="M150 440q-12 40-6 80h22q-10-40-4-80Z" fill={p.sash} /><circle cx="156" cy="428" r="11" fill="#35b08d" stroke={GOLD} strokeWidth="3" />
      {p.armor && <g fill="#7f8da6" stroke="#2a3347" strokeWidth="3"><path d="M62 318q14-34 52-40l6 34q-30 6-42 40ZM238 318q-14-34-52-40l-6 34q30 6 42 40Z" /><path d="M112 330h76l-8 62h-60Z" />{[346, 362, 378].map((y) => <path key={y} d={`M116 ${y}h68`} />)}</g>}
      {p.badge && <g><rect x="118" y="322" width="64" height="64" rx="5" fill="#26406e" stroke={GOLD} strokeWidth="4" /><path d="M130 366q20-40 40-4M134 344q16 10 34-8" stroke="#ffe08a" strokeWidth="5" fill="none" strokeLinecap="round" /></g>}
      {play && <Pipa />}
      {/* Tay ao rong */}
      <path d="M86 300q-44 30-54 128-4 44 22 60 44 12 92-26l-10-34q-24 8-34-10 4-60-16-118Z" fill={`url(#${id}-r)`} /><path d="M214 300q44 30 54 128 4 44-22 60-44 12-92-26l10-34q24 8 34-10-4-60 16-118Z" fill={`url(#${id}-r)`} />
      <path d="M54 488q44 12 92-26M246 488q-44 12-92-26" stroke={GOLD} strokeWidth="5" fill="none" /><path d="M66 340q-14 44-14 96M234 340q14 44 14 96" stroke={p.robe[1]} strokeWidth="4" fill="none" opacity="0.6" />
      <ellipse cx="143" cy="446" rx="14" ry="11" fill={light} /><ellipse cx="160" cy="448" rx="14" ry="11" fill={dark} />
      {p.shawl && <path d="M84 296q-46 60-34 160 6 40-8 64M216 296q46 60 34 160-6 40 8 64" fill="none" stroke={p.shawl} strokeWidth="13" opacity="0.72" strokeLinecap="round" />}
      {p.beads && <g fill="#7a3f22">{[-40, -30, -18, -6, 6, 18, 30, 40].map((x) => <circle key={x} cx={150 + x} cy={352 - (x * x) / 32} r="7" />)}</g>}
      {p.back === 'man' && <g fill={dark}><ellipse cx="95" cy="162" rx="9" ry="14" /><ellipse cx="205" cy="162" rx="9" ry="14" /></g>}
      <path d="M96 146c0-44 24-64 54-64s54 20 54 64c0 52-26 90-54 90s-54-38-54-90Z" fill={`url(#${id}-s)`} />
      <Face id={id} mood={mood} talking={talking} eye={p.grey ? '#5a4a3c' : '#5b3524'} brow={p.grey ? '#9aa0a8' : p.soft ? '#7d6a58' : HAIR} lip={p.lip ?? (p.back === 'man' ? '#a8564c' : '#d23a56')} blush={p.blush} />
      {p.beard && <>{BEARD[p.beard](p.grey ? '#cfd3d9' : HAIR)}{p.beard === 'full' && talking && <ellipse className="film-talk" style={{ transformOrigin: '150px 206px' }} cx="150" cy="206" rx="11" ry="8" fill="#7d2337" />}</>}
      {FRONT[p.front](hair)}
      {p.back !== 'man' && <g fill={GOLD}><circle cx="96" cy="188" r="4" /><circle cx="204" cy="188" r="4" /></g>}
    </svg>
  )
}
