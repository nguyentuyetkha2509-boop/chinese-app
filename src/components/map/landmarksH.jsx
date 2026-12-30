// Hinh ve dia danh cua nhom phieu luu H. Khuon ve nhu landmarks.jsx: goc (0,0) o giua chan,
// y am la len cao, gon trong khung rong 124 va cao 88.
import { Cloud, E, Fir, INK, Shop, Sign, T, Tree } from './landmarks'

const range = (n) => Array.from({ length: n }, (_, i) => i)
const Star = ({ x, y, s = 1, c = '#ffe48a' }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -6 L1.7 -1.7 L6 0 L1.7 1.7 L0 6 L-1.7 1.7 L-6 0 L-1.7 -1.7z" fill={c} />
const Lantern = ({ x, y, s = 1, c = '#ef4444' }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -13 v5 M0 9 v6" {...T} /><ellipse cx="0" cy="0" rx="7.5" ry="8.5" fill={c} {...T} /><path d="M-4.5 -8.5 h9 M-4.5 8.5 h9" stroke="#ffd95e" strokeWidth="2.6" /></g>
// Mai ngoi cong hai dau, w la be rong cua phan tuong ben duoi
const Roof = ({ y, w, h = 14, c }) => <path d={`M${-w / 2 - 10} ${y + 2} q9 -2 15 ${-h - 2} H${w / 2 - 5} q6 ${h} 15 ${h + 2} q-7 4 -12 1 H${-w / 2 + 2} q-6 3 -12 -1z`} fill={c} {...E} />
const Peach = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -8 C9 -14 13 2 0 8 C-13 2 -9 -14 0 -8z" fill="#ff9eb0" {...T} /><path d="M0 -8 q-3 7 0 13" fill="none" stroke="#e8637f" strokeWidth="1.2" /><path d="M0 -8 q7 -8 11 -2 q-6 5 -11 2z" fill="#4caf6e" {...T} /></g>
const Sheep = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-6 -4 V2 M5 -4 V2" {...E} /><path d="M-9 -4 a5 5 0 0 1 -1 -8 a6 6 0 0 1 9 -5 a6 6 0 0 1 9 3 a5 5 0 0 1 1 10z" fill="#fff" {...T} /><ellipse cx="11" cy="-11" rx="4" ry="5" fill="#5a4a5e" {...T} /><circle cx="12" cy="-12" r="1" fill="#fff" /></g>

export const ART_H = {
  bookshop: () => (
    <>
      <Shop c="#3f9e8f" d="#fff0d6" sign="书店" icon="📖" />
      {[['#ef4444', 0, 26], ['#ffd95e', -6, 22], ['#5aa9ff', -12, 24]].map(([c, y, w]) => <g key={y}><rect x={50 - w / 2} y={y - 6} width={w} height="6" rx="1.5" fill={c} {...T} /><path d={`M${50 - w / 2 + 4} ${y - 3} h${w - 6}`} stroke="#fff" strokeWidth="1.6" /></g>)}
      <g transform="translate(50 -18)"><path d="M-8 0 q-2 -11 5 -12 l-1 -6 l5 4 l5 -4 l0 7 q5 5 2 11z" fill="#f0a04b" {...T} /><circle cx="0" cy="-9" r="0.9" fill={INK} /><circle cx="5" cy="-9" r="0.9" fill={INK} /><path d="M-8 -1 q-7 1 -6 -6" fill="none" stroke={INK} strokeWidth="3.6" strokeLinecap="round" /><path d="M-8 -1 q-7 1 -6 -6" fill="none" stroke="#f0a04b" strokeWidth="2" strokeLinecap="round" /></g>
    </>
  ),
  plane: () => (
    <>
      <Cloud x={-40} y={-4} s={1.1} /><Cloud x={34} y={-2} s={1.2} /><circle cx="46" cy="-72" r="11" fill="#ffd95e" {...E} />
      <g transform="translate(0 -42) rotate(-10)">
        <path d="M6 -10 L-14 -34 H-4 L22 -12z" fill="#8ec5f4" {...E} />
        <path d="M-44 -8 L-56 -30 H-44 L-28 -11z" fill="#ef4444" {...E} />
        <path d="M-48 -6 Q-46 -14 -30 -14 H28 Q50 -14 54 0 Q48 11 28 11 H-20 Q-42 9 -48 -6z" fill="#fff" {...E} />
        <path d="M-43 1 H53 Q46 11 28 11 H-20 Q-35 10 -43 1z" fill="#ef4444" opacity="0.85" />
        <path d="M34 -12 q12 2 16 8 h-16z" fill="#8fd3f8" {...T} />
        {range(6).map((i) => <circle key={i} cx={-26 + i * 10.5} cy="-6" r="3.1" fill="#cfeaff" {...T} />)}
        <path d="M10 2 L-20 28 H-7 L30 4z" fill="#5aa9ff" {...E} /><rect x="-3" y="12" width="15" height="8" rx="4" fill="#ffd95e" {...T} transform="rotate(-6 4 16)" />
      </g>
      <path d="M-62 -26 h9 M-60 -19 h6" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  hill: () => (
    <>
      <path d="M-62 0 Q-52 -34 -30 -36 Q-10 -36 2 0z" fill="#a9dc8c" {...E} />
      <path d="M-34 0 Q-16 -74 14 -74 Q44 -74 60 0z" fill="#7cc46a" {...E} />
      <path d="M12 0 Q36 -10 18 -22 Q-2 -32 14 -44 Q28 -52 15 -72" fill="none" stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d="M12 0 Q36 -10 18 -22 Q-2 -32 14 -44 Q28 -52 15 -72" fill="none" stroke="#ffe9c0" strokeWidth="6" strokeLinecap="round" />
      <path d="M14 -72 V-88" {...E} /><path d="M14 -88 l15 5 l-15 6z" fill="#ef4444" {...T} />
      <Tree x={-44} y={-4} s={0.75} /><Fir x={44} y={-6} s={0.75} /><Fir x={-6} y={-26} s={0.55} />
      {[[-22, -10, '#f9a8d4'], [-12, -5, '#fff'], [36, -36, '#ffd95e'], [30, -4, '#f9a8d4'], [-4, -52, '#fff']].map(([x, y, c]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>{range(5).map((i) => <circle key={i} cx={Math.cos(i * 1.257) * 3} cy={Math.sin(i * 1.257) * 3} r="2.2" fill={c} />)}<circle r="1.7" fill="#f0a020" /></g>)}
      <Cloud x={-32} y={-62} s={0.7} />
    </>
  ),
  treehouse: () => (
    <>
      <path d="M-12 0 Q-6 -16 -8 -40 H10 Q8 -16 16 0z" fill="#9a6a45" {...E} /><path d="M-2 -6 q2 -10 0 -22 M5 -4 q-1 -8 0 -14" fill="none" {...T} />
      <path d="M-34 -30 a17 17 0 0 1 -10 -30 a19 19 0 0 1 24 -20 a24 19 0 0 1 40 0 a19 19 0 0 1 24 20 a17 17 0 0 1 -10 30 q-34 14 -68 0z" fill="#5cb874" {...E} />
      <path d="M-38 -58 q4 -10 14 -10 M22 -76 q10 1 12 9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      <rect x="-27" y="-32" width="54" height="6" rx="2" fill="#c98b52" {...E} />
      <rect x="-20" y="-55" width="40" height="23" fill="#ffd9a8" {...E} /><path d="M-27 -54 L0 -75 L27 -54z" fill="#e8792b" {...E} />
      <path d="M-13 -32 V-43 a5.5 5.5 0 0 1 11 0 V-32z" fill="#8a5a3c" {...T} /><circle cx="10" cy="-44" r="6" fill="#fff3b8" {...T} /><path d="M10 -50 v12 M4 -44 h12" {...T} strokeWidth="1" />
      <path d="M22 -26 V0 M32 -26 V0" {...E} />{range(4).map((i) => <path key={i} d={`M22 ${-21 + i * 6} h10`} {...E} />)}
      <Lantern x={-20} y={-16} s={0.7} c="#ffd95e" />
      <g transform="translate(-48 -1)"><ellipse cx="0" cy="-5" rx="7" ry="5.5" fill="#5aa9ff" {...T} /><circle cx="6" cy="-11" r="4.6" fill="#5aa9ff" {...T} /><path d="M10 -12 l5 1.5 l-5 2z" fill="#f0a020" {...T} /><circle cx="7" cy="-12" r="1" fill={INK} /></g>
    </>
  ),
  milktea: () => (
    <>
      <rect x="-54" y="-44" width="68" height="44" rx="3" fill="#ffe9f0" {...E} />
      <rect x="-46" y="-32" width="36" height="17" rx="2" fill="#cfeaff" {...T} /><rect x="-50" y="-15" width="44" height="5" rx="2" fill="#c98b52" {...T} />{[[-39, '#f9a8d4'], [-28, '#d9a56b'], [-17, '#8fd07a']].map(([x, c]) => <g key={x}><path d={`M${x - 3.6} -25 h7.2 l-1.2 10 h-4.8z`} fill={c} {...T} strokeWidth="0.9" /><path d={`M${x} -25 l2 -5`} {...T} strokeWidth="0.9" /></g>)}
      <rect x="-6" y="-30" width="15" height="30" rx="2" fill="#d6618f" {...T} /><circle cx="6" cy="-14" r="1.4" fill="#ffd95e" />
      {range(6).map((i) => <path key={i} d={`M${-58 + i * 12.7} -46 h12.7 v7 a6.35 5 0 0 1 -12.7 0z`} fill={i % 2 ? '#fff' : '#f06b9b'} {...T} />)}<g transform="translate(-22 0)"><Sign y={-52} text="奶茶店" w={46} /></g>
      <path d="M18 -52 H58 L52 -2 Q51 0 49 0 H27 Q25 0 24 -2z" fill="#e6b98a" {...E} />
      <path d="M18 -52 H58 L56.6 -40 Q47 -35 38 -40 T19.5 -40z" fill="#fff3e2" {...T} />
      <rect x="14" y="-60" width="48" height="8" rx="3" fill="#f06b9b" {...E} /><path d="M37 -60 L43 -86 h6 L44 -60z" fill="#8b5cf6" {...T} />
      {[[30, -5], [37, -4.5], [44, -5], [33, -11], [41, -11.5], [47, -11]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill="#4a2c22" />)}
      <circle cx="32" cy="-26" r="1.9" fill={INK} /><circle cx="44" cy="-26" r="1.9" fill={INK} /><path d="M35 -22.5 q3 3.5 6 0" fill="none" {...T} /><ellipse cx="28" cy="-22" rx="2.6" ry="1.6" fill="#ff8fa8" /><ellipse cx="48" cy="-22" rx="2.6" ry="1.6" fill="#ff8fa8" />
    </>
  ),
  jiuzhaigou: () => (
    <>
      <path d="M-62 -22 L-38 -66 L-20 -40 L4 -86 L30 -44 L44 -60 L62 -22z" fill="#8fa9c9" {...E} /><path d="M-7 -65 L4 -86 L16 -66 l-6 5 l-6 -5 l-5 5z M-45 -53 L-38 -66 L-30 -54 l-5 3 l-4 -4z" fill="#fff" {...T} />
      {[[-54, '#f0a020'], [-42, '#e8593b'], [-30, '#ffd15c'], [32, '#e8593b'], [44, '#ffc23d'], [55, '#7cc46a']].map(([x, c], i) => <path key={x} d={`M${x - 9} -20 Q${x - 6} ${-44 - (i % 3) * 5} ${x} ${-46 - (i % 3) * 5} Q${x + 6} ${-44 - (i % 3) * 5} ${x + 9} -20z`} fill={c} {...T} />)}
      <path d="M-26 -36 Q0 -42 26 -36 L30 -10 H-30z" fill="#b58d68" {...E} /><path d="M-24 -37 Q0 -42 24 -37 L25 -11 H-25z" fill="#d5f2fb" {...T} />{[-17, -9, 0, 9, 17].map((x, i) => <path key={x} d={`M${x} -34 L${x * 1.1} ${i % 2 ? -16 : -20}`} fill="none" stroke={i % 2 ? '#fff' : '#7ccfe8'} strokeWidth="3" strokeLinecap="round" />)}{[-20, -4, 13].map((x) => <path key={x} d={`M${x} -39 q5 -8 10 0z`} fill="#5cb874" {...T} />)}
      <path d="M-62 -14 Q-30 -22 0 -13 T62 -14 L58 0 H-58z" fill="#2fb7c9" {...E} /><ellipse cx="-30" cy="-7" rx="17" ry="4" fill="#5fe0c8" opacity="0.8" /><ellipse cx="28" cy="-6" rx="20" ry="4" fill="#3b82d6" opacity="0.6" />
      <path d="M-8 -3 L14 -9" stroke="#8a5a3c" strokeWidth="3" strokeLinecap="round" opacity="0.7" /><path d="M36 -10 q5 -3 10 0 M-50 -5 q5 -3 10 0" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  dragonboat: () => (
    <>
      <path d="M-60 -52 H60" {...T} />{range(9).map((i) => <path key={i} d={`M${-58 + i * 13} -52 h11 l-5.5 10z`} fill={['#ef4444', '#ffd95e', '#22a06b', '#5aa9ff'][i % 4]} {...T} />)}<path d="M-60 -8 V-56 M60 -8 V-56" {...E} />
      <rect x="-62" y="-14" width="124" height="14" rx="7" fill="#5bb8ea" {...E} />
      <path d="M-50 -22 Q-60 -26 -56 -42 q6 8 14 8 q-3 7 6 11z" fill="#ffd95e" {...E} />
      <path d="M-50 -24 H30 Q40 -24 42 -34 L52 -30 Q50 -8 30 -8 H-36 Q-48 -10 -50 -24z" fill="#e23b3b" {...E} />
      {range(8).map((i) => <path key={i} d={`M${-42 + i * 10} -14 a5 5 0 0 1 10 0`} fill="none" stroke="#ffd95e" strokeWidth="2" />)}
      <path d="M40 -32 Q34 -50 44 -56 L42 -65 L49 -58 L55 -66 L55 -56 Q62 -52 61 -46 L50 -44 Q52 -38 54 -30z" fill="#22a06b" {...E} /><circle cx="50" cy="-52" r="2.7" fill="#fff" {...T} /><circle cx="51" cy="-52" r="1.2" fill={INK} /><path d="M50 -44 q6 2 9 0" fill="none" {...T} /><path d="M39 -52 q-8 2 -6 10 q-5 2 -1 9" fill="none" stroke="#ffd95e" strokeWidth="4" strokeLinecap="round" />
      {[-38, -22, -6].map((x, i) => <g key={x} transform={`translate(${x} -24)`}><path d="M-5 0 V-7 q5 -5 10 0 V0z" fill={['#5aa9ff', '#f0a020', '#8b5cf6'][i]} {...T} /><circle cx="0" cy="-14" r="5" fill="#ffd9a8" {...T} /><path d="M-5 -15 h10" stroke="#ef4444" strokeWidth="2.6" /><path d="M4 -5 L12 18" stroke={INK} strokeWidth="4" strokeLinecap="round" /><path d="M4 -5 L12 18" stroke="#c98b52" strokeWidth="2" strokeLinecap="round" /></g>)}
      <g transform="translate(18 -24)"><rect x="-8" y="-13" width="16" height="13" rx="3" fill="#ef4444" {...T} /><ellipse cx="0" cy="-13" rx="8" ry="3" fill="#fff3d6" {...T} /><path d="M-9 -24 L-2 -15 M9 -24 L3 -15" {...E} /></g>
      <path d="M-46 -5 q5 -4 10 0 t10 0 M14 -5 q5 -4 10 0 t10 0" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    </>
  ),
  timeshop: () => (
    <>
      <rect x="-40" y="-50" width="80" height="50" rx="3" fill="#7a63c9" {...E} /><path d="M-48 -48 L-32 -70 H32 L48 -48z" fill="#4a3b8f" {...E} />
      <circle cx="0" cy="-62" r="22" fill="#ffd95e" {...E} /><circle cx="0" cy="-62" r="17" fill="#fffaf0" {...T} />{range(12).map((i) => <circle key={i} cx={Math.sin(i * 0.5236) * 13.5} cy={-62 - Math.cos(i * 0.5236) * 13.5} r={i % 3 ? 0.9 : 1.7} fill={INK} />)}<path d="M0 -62 V-72 M0 -62 L7 -58" {...E} /><circle cx="0" cy="-62" r="2" fill="#ef4444" />
      <path d="M-9 0 V-22 a9 9 0 0 1 18 0 V0z" fill="#ffe48a" {...E} /><path d="M0 -31 V0" {...T} />
      {[-26, 26].map((x) => <g key={x}><rect x={x - 9} y="-33" width="18" height="24" rx="2" fill="#fff3b8" {...T} /><path d={`M${x - 5} -29 h10 M${x - 5} -13 h10 M${x - 4} -29 q0 5 4 8 q-4 3 -4 8 M${x + 4} -29 q0 5 -4 8 q4 3 4 8`} fill="none" {...T} /><path d={`M${x - 3} -14 q3 -6 6 0z`} fill="#f0a020" /></g>)}
      <Lantern x={-52} y={-26} s={0.85} c="#ffb84d" /><Lantern x={52} y={-26} s={0.85} c="#ffb84d" /><path d="M-40 -42 h-12 v4 M40 -42 h12 v4" fill="none" {...E} />
      <Star x={-44} y={-76} /><Star x={42} y={-80} s={0.8} /><Star x={54} y={-62} s={0.6} /><Star x={-56} y={-58} s={0.6} />
    </>
  ),
  tulou: () => (
    <>
      <path d="M-62 -10 Q-40 -58 -14 -32 Q18 -74 62 -10z" fill="#8fc9a6" {...E} />
      <path d="M-52 -46 V-8 Q0 12 52 -8 V-46z" fill="#e8c68e" {...E} />
      <ellipse cx="0" cy="-47" rx="60" ry="21" fill="#5c5560" {...E} /><ellipse cx="0" cy="-50" rx="38" ry="12" fill="#a9744f" {...E} />
      {range(16).map((i) => { const a = (i * Math.PI) / 8; return <path key={i} d={`M${Math.cos(a) * 41} ${-50 + Math.sin(a) * 13} L${Math.cos(a) * 57} ${-47 + Math.sin(a) * 19}`} stroke="#8d8593" strokeWidth="1.5" /> })}
      <path d="M-14 -47 L0 -55 L14 -47z" fill="#6b6472" {...T} /><rect x="-9" y="-47" width="18" height="6" fill="#ef4444" {...T} />
      {[-42, -30, -18, 18, 30, 42].map((x) => <rect key={x} x={x - 2.5} y={-23 + (Math.abs(x) < 20 ? 3 : Math.abs(x) < 32 ? 1.5 : -1)} width="5" height="7" rx="1" fill="#7a4a2a" {...T} strokeWidth="0.9" />)}
      <path d="M-9 1 V-14 a9 8 0 0 1 18 0 V1z" fill="#7a2f2f" {...E} /><path d="M0 -21 V1" stroke="#ffd95e" strokeWidth="1.2" /><Lantern x={-14} y={-8} s={0.55} /><Lantern x={14} y={-8} s={0.55} />
    </>
  ),
  porcelain: () => (
    <>
      <path d="M-62 0 V-22 Q-62 -44 -40 -44 Q-18 -44 -18 -22 V0z" fill="#d98a5b" {...E} /><path d="M-61 -14 h42 M-58 -28 h36 M-48 -42 v14 M-32 -42 v14 M-54 -28 v14 M-26 -28 v14" fill="none" {...T} strokeWidth="1" /><path d="M-51 0 V-12 a11 11 0 0 1 22 0 V0z" fill={INK} /><path d="M-47 0 q-1 -9 4 -14 q1 5 4 6 q0 -6 3 -9 q6 8 3 17z" fill="#ff9d2e" /><path d="M-42 0 q0 -5 3 -8 q4 4 2 8z" fill="#ffe48a" />
      <rect x="-34" y="-62" width="10" height="20" fill="#c2714a" {...E} /><Cloud x={-28} y={-66} s={0.55} />
      <g transform="translate(16 0)">
        <path d="M-9 -74 H9 Q12 -74 11 -70 Q7 -64 8 -56 Q26 -48 24 -28 Q22 -10 11 -5 L12 0 H-12 L-11 -5 Q-22 -10 -24 -28 Q-26 -48 -8 -56 Q-7 -64 -11 -70 Q-12 -74 -9 -74z" fill="#fdfdff" {...E} />
        <path d="M-8 -62 H8 M-20 -45 Q0 -38 20 -45 M-20 -14 Q0 -8 20 -14" fill="none" stroke="#2f5fc4" strokeWidth="2.4" />
        <path d="M-3 -12 Q-7 -26 -2 -38 M-5 -24 q-9 -1 -11 -8 q8 0 11 8 M-4 -29 q9 -1 12 -8 q-9 -1 -12 8 M-4 -19 q9 1 13 -4 q-7 -4 -13 4" fill="#2f5fc4" stroke="#2f5fc4" strokeWidth="1.3" />
        <path d="M-17 -38 q-4 8 -2 16" fill="none" stroke="#dce6fb" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="translate(51 0)"><path d="M-12 -14 H12 Q11 -3 5 -3 V0 H-5 V-3 Q-11 -3 -12 -14z" fill="#fdfdff" {...E} /><path d="M-10 -9 q3 3 5 0 t5 0 t5 0 t5 0" fill="none" stroke="#2f5fc4" strokeWidth="1.7" /></g>
    </>
  ),
  grassland: () => (
    <>
      <path d="M-62 0 Q-36 -30 0 -18 T62 -14 V0z" fill="#8fd07a" {...E} /><Cloud x={-36} y={-62} s={0.9} /><Cloud x={34} y={-70} s={0.7} />
      <g transform="translate(-20 -8)"><path d="M-29 0 V-22 H29 V0z" fill="#fff" {...E} /><path d="M-32 -21 Q-14 -40 -6 -42 H6 Q14 -40 32 -21z" fill="#fdf3df" {...E} /><path d="M-6 -42 v-5 h12 v5z" fill="#ef4444" {...T} /><path d="M-29 -20 H29" stroke="#3b82d6" strokeWidth="5" />{range(7).map((i) => <circle key={i} cx={-24 + i * 8} cy="-20" r="1.5" fill="#ffd95e" />)}<path d="M-14 -38 q-6 6 -5 14 M14 -38 q6 6 5 14" fill="none" stroke="#3b82d6" strokeWidth="2" /><rect x="-8" y="-17" width="16" height="17" rx="1" fill="#ef4444" {...T} /><path d="M0 -17 V0" {...T} /><circle cx="-3" cy="-8" r="1.1" fill="#ffd95e" /><circle cx="3" cy="-8" r="1.1" fill="#ffd95e" /></g>
      <g transform="translate(37 -1)"><path d="M-13 -13 V0 M-7 -12 V0 M8 -12 V0 M13 -13 V0" stroke={INK} strokeWidth="5.5" strokeLinecap="round" /><path d="M-13 -13 V-1 M-7 -12 V-1 M8 -12 V-1 M13 -13 V-1" stroke="#a9673a" strokeWidth="2.6" strokeLinecap="round" /><path d="M-15 -22 q-10 2 -8 15 q5 -3 9 -9" fill="#4a2c22" {...T} /><path d="M-16 -12 Q-18 -25 -6 -25 H6 Q9 -36 14 -42 L15 -48 L19 -43 Q28 -37 28 -32 Q26 -28 21 -31 Q18 -22 17 -13 Q0 -7 -16 -12z" fill="#c98050" {...E} /><path d="M14 -43 Q4 -38 3 -25 Q9 -26 12 -34 Q14 -38 18 -43z" fill="#4a2c22" {...T} /><circle cx="19" cy="-37" r="1.4" fill={INK} /></g>
      <Sheep x={-50} y={-1} s={0.8} /><Sheep x={6} y={-1} s={0.75} />
    </>
  ),
  changan: () => (
    <>
      <circle cx="42" cy="-74" r="11" fill="#ffe48a" {...E} />
      <path d="M-58 0 L-52 -36 H52 L58 0z" fill="#b98a63" {...E} /><path d="M-55 -18 H55 M-53 -27 H53 M-56 -9 H56" {...T} strokeWidth="0.9" opacity="0.5" />{range(9).map((i) => <rect key={i} x={-52 + i * 12} y="-41" width="8" height="6" fill="#b98a63" {...T} />)}
      {[-32, 0, 32].map((x) => <path key={x} d={`M${x - 8} 0 V-16 a8 8 0 0 1 16 0 V0z`} fill="#ffb347" {...E} />)}
      <rect x="-32" y="-54" width="64" height="15" fill="#d9442f" {...E} />{[-26, -15, 11, 22].map((x) => <rect key={x} x={x} y="-52" width="5" height="11" fill="#ffe08a" {...T} strokeWidth="0.8" />)}
      <Roof y={-54} w={74} c="#3f5f6b" /><rect x="-20" y="-74" width="40" height="6" fill="#d9442f" {...E} /><Roof y={-73} w={46} h={11} c="#3f5f6b" />
      <Sign y={-41} text="长安" w={30} size={10} fill="#ffd95e" />
      <Lantern x={-48} y={-52} s={0.85} /><Lantern x={48} y={-50} s={0.85} /><Lantern x={-16} y={-24} s={0.55} /><Lantern x={16} y={-24} s={0.55} />
      <Lantern x={-52} y={-76} s={0.5} c="#ffb84d" /><Lantern x={-38} y={-82} s={0.4} c="#ffb84d" />
    </>
  ),
  flowerfruit: () => (
    <>
      <path d="M-62 0 Q-58 -46 -36 -50 Q-28 -84 0 -84 Q28 -84 36 -50 Q58 -46 62 0z" fill="#7aa874" {...E} /><path d="M-62 0 Q-58 -46 -36 -50 Q-20 -40 -24 0z M62 0 Q58 -46 36 -50 Q20 -40 24 0z" fill="#93c47d" {...T} />
      <path d="M-15 0 V-56 Q0 -66 15 -56 V0z" fill="#3a4a63" {...E} /><path d="M-15 0 V-54 q5 -5 9 -2 V0z M15 0 V-54 q-5 -5 -9 -2 V0z M-3 0 V-59 h6 V0z" fill="#9fdcf5" {...T} /><path d="M-10 -46 V-14 M10 -48 V-18 M0 -50 V-34" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="0" cy="-3" rx="32" ry="6" fill="#5bb8ea" {...E} /><path d="M-16 -5 a5 4 0 0 1 9 -1 a6 5 0 0 1 12 0 a5 4 0 0 1 10 1" fill="#fff" {...T} strokeWidth="0.8" />
      <g><path d="M46 -4 V-24 M46 -16 l-8 -8 M46 -18 l8 -7" stroke="#8a5a3c" strokeWidth="4" strokeLinecap="round" /><circle cx="37" cy="-30" r="10" fill="#ffc4d6" {...T} /><circle cx="54" cy="-30" r="9" fill="#ffc4d6" {...T} /><circle cx="46" cy="-38" r="11" fill="#ffd9e4" {...T} /><Peach x={39} y={-27} s={0.75} /><Peach x={53} y={-31} s={0.75} /></g>
      <g transform="translate(-42 -2)"><path d="M-9 -4 q-12 -2 -9 -14 q2 -5 6 -3" fill="none" stroke={INK} strokeWidth="4.6" strokeLinecap="round" /><path d="M-9 -4 q-12 -2 -9 -14 q2 -5 6 -3" fill="none" stroke="#b9743f" strokeWidth="2.4" strokeLinecap="round" /><path d="M-9 0 Q-11 -16 0 -17 Q11 -16 9 0z" fill="#ffd95e" {...E} /><circle cx="-11" cy="-26" r="4.5" fill="#ffd9b8" {...T} /><circle cx="11" cy="-26" r="4.5" fill="#ffd9b8" {...T} /><circle cx="0" cy="-26" r="11" fill="#b9743f" {...E} /><path d="M0 -29 q-4 -5 -7 -1 q-2 5 1 8 q6 5 12 0 q3 -3 1 -8 q-3 -4 -7 1z" fill="#ffd9b8" /><circle cx="-3.5" cy="-27" r="1.4" fill={INK} /><circle cx="3.5" cy="-27" r="1.4" fill={INK} /><path d="M-3 -21.5 q3 2.5 6 0" fill="none" {...T} /><path d="M-10.5 -31 Q0 -36 10.5 -31" fill="none" stroke="#ffd95e" strokeWidth="3.2" /><path d="M14 0 V-42" stroke={INK} strokeWidth="5" strokeLinecap="round" /><path d="M14 0 V-42" stroke="#ef4444" strokeWidth="2.6" strokeLinecap="round" /><path d="M14 -42 v7 M14 0 v-7" stroke="#ffd95e" strokeWidth="3.2" strokeLinecap="round" /></g>
      <Tree x={-20} y={-60} s={0.5} /><Fir x={22} y={-58} s={0.55} />
    </>
  ),
  dreampost: () => (
    <>
      <path d="M30 -84 a15 15 0 1 0 18 22 a13 13 0 0 1 -18 -22z" fill="#ffe48a" {...E} />
      <rect x="-32" y="-48" width="60" height="42" rx="4" fill="#cfc3ff" {...E} /><path d="M-41 -46 Q-20 -54 -2 -76 Q16 -54 37 -46z" fill="#8b5cf6" {...E} /><Star x={-2} y={-58} s={1.1} />
      <Sign y={-37} text="梦境邮局" w={50} size={10} /><path d="M-9 -6 V-21 a7 7 0 0 1 14 0 V-6z" fill="#6d4bd1" {...T} /><circle cx="2" cy="-14" r="1.2" fill="#ffd95e" /><circle cx="-20" cy="-20" r="6" fill="#fff3b8" {...T} /><path d="M-20 -26 v12 M-26 -20 h12" {...T} strokeWidth="0.9" /><circle cx="16" cy="-20" r="6" fill="#fff3b8" {...T} /><path d="M16 -26 v12 M10 -20 h12" {...T} strokeWidth="0.9" />
      <path d="M-56 0 a9 9 0 0 1 1 -17 a11 11 0 0 1 17 -2 a10 10 0 0 1 15 5 a11 11 0 0 1 18 0 a10 10 0 0 1 17 -1 a10 10 0 0 1 17 0 a10 10 0 0 1 10 15z" fill="#fff" {...E} /><path d="M-44 -6 q6 -5 11 0 M-4 -5 q6 -5 11 0" fill="none" stroke="#cfc3ff" strokeWidth="2" strokeLinecap="round" />
      <g transform="translate(49 -14)"><path d="M-8 6 V-16 a8 8 0 0 1 16 0 V6z" fill="#ef4444" {...E} /><rect x="-5" y="-15" width="10" height="3" rx="1.5" fill={INK} /><rect x="-4.5" y="-8" width="9" height="7" fill="#fff" {...T} strokeWidth="0.8" /></g>
      <g transform="translate(-48 -56) rotate(-14)"><path d="M-9 -2 q-10 -8 -13 -1 q4 7 13 5 M9 -2 q10 -8 13 -1 q-4 7 -13 5" fill="#fff" {...T} transform="translate(0 -3) scale(0.62)" /><rect x="-10" y="-7" width="20" height="14" rx="1.5" fill="#fff6e6" {...E} /><path d="M-10 -6 L0 2 L10 -6" fill="none" {...T} /><circle cx="0" cy="1" r="2.6" fill="#ef4444" /></g>
      <Star x={-26} y={-76} s={0.9} /><Star x={56} y={-46} s={0.7} /><Star x={14} y={-80} s={0.6} />
    </>
  )
}
