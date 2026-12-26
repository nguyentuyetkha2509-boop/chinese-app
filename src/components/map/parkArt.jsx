// Hinh ve cac cong trinh trong khu vui choi. Goc (0,0) o giua chan nhu landmarks.jsx.
// Nha lon rong toi da 124, goc choi nhanh rong toi da 92.
import Landmark, { Bamboo, Cloud, E, INK, Shop, Sign, T, Tower, Tree } from './landmarks'

const Tile = ({ x, y, h, c, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-13" y="-26" width="26" height="26" rx="6" fill={c} {...E} /><text x="0" y="-7" textAnchor="middle" fontSize="17" fontWeight="800" fill={INK}>{h}</text></g>
)

const ART = {
  adventure: () => (
    <>
      <path d="M-60 0 Q-34 -24 -6 -8 T60 0z" fill="#8fd07a" {...E} />
      <g className="pet-sway">
        <path d="M-12 -34 L-6 -18 M12 -34 L6 -18" {...T} />
        <path d="M0 -92 C36 -92 34 -54 12 -36 H-12 C-34 -54 -36 -92 0 -92z" fill="#ef4444" {...E} />
        <path d="M0 -92 C14 -86 14 -52 5 -36 H-5 C-14 -52 -14 -86 0 -92z" fill="#ffd95e" {...T} />
        <rect x="-10" y="-20" width="20" height="13" rx="3" fill="#c98b52" {...E} />
      </g>
      <Cloud x={-42} y={-62} s={0.7} /><Cloud x={46} y={-48} s={0.6} />
      <path d="M38 0 V-26 M28 -26 h22 l6 5 l-6 5 h-22z" fill="#ffe9cf" {...E} />
    </>
  ),
  cinema: () => (
    <>
      <rect x="-54" y="-58" width="108" height="58" rx="4" fill="#ef4444" {...E} />
      <path d="M-60 -58 L-46 -84 H46 L60 -58z" fill="#8f1d3f" {...E} />
      <rect x="-36" y="-48" width="72" height="30" rx="3" fill="#1f1a3d" {...E} /><path d="M-7 -41 L9 -33 L-7 -25z" fill="#ffd95e" />
      <Sign y={-71} text="电影院" w={62} fill="#ffd95e" />
      {[-48, -28, 28, 48].map((x) => <circle key={x} className="pet-hint" cx={x} cy="-56" r="3.5" fill="#ffd95e" {...T} />)}
      <text x="-32" y="-1" textAnchor="middle" fontSize="18">🍿</text><path d="M-9 0 V-13 H9 V0z" fill="#ffd95e" {...T} /><text x="33" y="-1" textAnchor="middle" fontSize="18">🎬</text>
    </>
  ),
  music: () => (
    <>
      <path d="M-48 0 V-44 Q-48 -86 0 -86 Q48 -86 48 -44 V0z" fill="#8b5cf6" {...E} />
      <path d="M-34 0 V-40 Q-34 -70 0 -70 Q34 -70 34 -40 V0z" fill="#fbcfe8" {...E} />
      <Sign y={-60} text="音乐房" w={56} fill="#ffd95e" />
      <rect x="-26" y="-20" width="52" height="16" rx="2" fill="#fff" {...T} /><path d="M-16 -20 v16 M-6 -20 v16 M4 -20 v16 M14 -20 v16" {...T} /><path d="M-19 -20 h6 v9 h-6z M-9 -20 h6 v9 h-6z M11 -20 h6 v9 h-6z" fill={INK} />
      <text className="pet-bubble" x="-54" y="-52" fontSize="22">🎵</text><text className="pet-bubble" x="38" y="-66" fontSize="22">🎶</text>
    </>
  ),
  school: () => <Landmark trip={{ key: 'school' }} />,
  shop: () => <Shop c="#f0882b" sign="熊猫商店" icon="🐼" />,
  tycoon: () => <Tower c="#5fc0b0" sign="房产" icon="🔑" />,
  detective: () => (
    <>
      <rect x="-42" y="-62" width="84" height="62" rx="3" fill="#8b6fc9" {...E} />
      <path d="M-50 -62 L-36 -80 H36 L50 -62z" fill="#4b2f8a" {...E} />
      <rect x="-34" y="-38" width="22" height="22" rx="2" fill="#ffe48a" {...T} /><path d="M-23 -38 v22 M-34 -27 h22" {...T} />
      <rect x="-6" y="-36" width="22" height="36" rx="2" fill="#4b2f8a" {...T} /><circle cx="11" cy="-17" r="1.8" fill="#ffd95e" />
      <Sign y={-46} text="侦探社" w={50} fill="#ffd95e" />
      <circle cx="38" cy="-24" r="14" fill="#dff1ff" {...E} strokeWidth="4" /><path d="M48 -13 L58 0" stroke="#c98b52" strokeWidth="7" strokeLinecap="round" /><path d="M31 -28 q4 -6 10 -5" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  magic: () => (
    <>
      <path d="M-34 0 L-26 -46 H26 L34 0z" fill="#fbcfe8" {...E} />
      <path d="M-34 -46 H34 L0 -92z" fill="#db2777" {...E} />
      <circle cx="0" cy="-60" r="6" fill="#ffd95e" {...T} />
      <path d="M-9 0 V-20 a9 9 0 0 1 18 0 V0z" fill="#8b3a62" {...T} />
      <text x="0" y="-30" textAnchor="middle" fontSize="13" fontWeight="800" fill={INK}>神笔</text>
      <g transform="translate(48 -4) rotate(16)"><rect x="-4" y="-58" width="8" height="42" rx="3" fill="#c98b52" {...E} /><path d="M-7 -16 H7 Q7 -4 0 4 Q-7 -4 -7 -16z" fill={INK} {...T} /></g>
      {[[-46, -58], [-40, -26], [34, -76]].map(([x, y]) => <path key={x} className="pet-hint" transform={`translate(${x} ${y})`} d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2z" fill="#ffd95e" {...T} />)}
    </>
  ),
  merge: () => <><Tile x={-24} y={0} h="女" c="#fca5a5" /><Tile x={6} y={0} h="子" c="#93c5fd" /><Tile x={-9} y={-28} h="好" c="#ffd95e" r={-6} /><text x="34" y="-18" textAnchor="middle" fontSize="24">💥</text></>,
  catch: () => <><Bamboo x={-26} s={1.35} /><Bamboo x={28} s={1.2} /><path d="M-15 -14 H15 L10 0 H-10z" fill="#d9a56b" {...E} /><path className="pet-bubble" d="M-3 -44 h6 v16 h-6z M-3 -36 h6" fill="#8fd6a4" {...T} /></>,
  hide: () => <><Tree x={-26} s={1.5} /><text x="10" y="-16" textAnchor="middle" fontSize="26">🐼</text><path d="M-18 0 q-6 -16 8 -16 q4 -12 16 -6 q12 -8 18 4 q14 0 10 18z" fill="#4caf6e" {...E} /></>,
  dance: () => <><rect x="-40" y="-12" width="80" height="12" rx="3" fill="#8b5cf6" {...E} /><path d="M-40 -12 V-56 H40 V-12" fill="#f5d0fe" {...E} /><path d="M-40 -56 H40 V-46 q-10 8 -20 0 q-10 8 -20 0 q-10 8 -20 0 q-10 8 -20 0z" fill="#ec4899" {...E} /><text x="0" y="-16" textAnchor="middle" fontSize="24">💃</text><text x="-27" y="-26" fontSize="13">🎵</text><text x="20" y="-28" fontSize="13">🎶</text></>,
  find: () => <><rect x="-34" y="-50" width="68" height="36" rx="4" fill="#ffe9cf" {...E} /><path d="M-24 -14 V0 M24 -14 V0" {...E} strokeWidth="4" /><text x="0" y="-24" textAnchor="middle" fontSize="20">🐰❓🐶</text><path d="M-40 -50 L0 -66 L40 -50z" fill="#3b82f6" {...E} /></>,
  tidy: () => <><rect x="-28" y="-36" width="56" height="36" fill="#d9f2e6" {...E} /><path d="M-36 -36 L0 -62 L36 -36z" fill="#22a06b" {...E} /><rect x="-8" y="-22" width="16" height="22" rx="2" fill="#8a5a3c" {...T} /><circle cx="0" cy="-43" r="5" fill="#fff" {...T} /><text x="36" y="0" textAnchor="middle" fontSize="24">🧹</text></>,
  truth: () => <><rect x="-38" y="-26" width="34" height="26" rx="4" fill="#4cc38a" {...E} /><rect x="4" y="-26" width="34" height="26" rx="4" fill="#ef4444" {...E} /><path d="M-30 -14 l6 6 l11 -12 M14 -20 l14 14 M28 -20 l-14 14" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="0" cy="-46" r="15" fill="#fff" {...E} /><path d="M0 -55 V-46 L6 -42 M-4 -64 h8" fill="none" {...E} /></>
}

export default function ParkArt({ name }) {
  const Art = ART[name]
  return Art ? <Art /> : null
}
