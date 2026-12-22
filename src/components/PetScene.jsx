// Khung canh sau lung gau. Ve bang SVG cho nhe va phong to khong vo.
const range = (n) => Array.from({ length: n }, (_, i) => i)

const SCENES = {
  forest: (
    <>
      <rect width="400" height="340" fill="#d9f99d" />
      <rect width="400" height="200" fill="#ecfccb" />
      <circle cx="320" cy="60" r="32" fill="#fef08a" />
      {[18, 62, 102, 300, 345, 384].map((x, i) => (
        <g key={x} className="pet-sway" style={{ animationDelay: `${i * -0.7}s` }}>
          <rect x={x - 7} y="-10" width="14" height="280" rx="4" fill={i % 2 ? '#4ade80' : '#22c55e'} />
          {range(5).map((k) => <rect key={k} x={x - 9} y={30 + k * 52} width="18" height="4" rx="2" fill="#15803d" />)}
          <path d={`M${x + 6} ${70 + i * 14} q26 -16 40 2 q-22 10 -40 -2z M${x - 6} ${130 + i * 8} q-26 -14 -38 4 q20 8 38 -4z`} fill="#16a34a" />
        </g>
      ))}
      <path d="M0 262 q100 -26 200 -6 q100 18 200 -4 v90 H0z" fill="#86efac" />
    </>
  ),
  beach: (
    <>
      <rect width="400" height="340" fill="#bae6fd" />
      <circle cx="80" cy="62" r="34" fill="#fde047" />
      <g fill="#fff" className="pet-drift"><ellipse cx="260" cy="60" rx="38" ry="13" /><ellipse cx="285" cy="50" rx="24" ry="13" /></g>
      <rect y="170" width="400" height="90" fill="#38bdf8" />
      <path className="pet-drift" d="M-40 200 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#e0f2fe" strokeWidth="5" />
      <path d="M0 250 q200 -34 400 0 v90 H0z" fill="#fde68a" />
      <g className="pet-sway"><path d="M352 262 q-14 -80 6 -140" stroke="#a16207" strokeWidth="11" fill="none" /><path d="M358 122 q-50 -30 -68 14 q36 -14 68 -14z M358 122 q42 -40 66 0 q-34 -8 -66 0z M358 122 q-16 -54 26 -58 q-16 28 -26 58z" fill="#16a34a" /></g>
    </>
  ),
  snow: (
    <>
      <rect width="400" height="340" fill="#c7d2fe" />
      <path d="M-20 250 l90 -150 l80 130 l60 -90 l100 120 l50 -60 l60 80 v80 H-20z" fill="#e0e7ff" />
      <path d="M0 252 q110 -34 210 -8 q100 20 190 -6 v110 H0z" fill="#fff" />
      {[40, 356].map((x) => <path key={x} d={`M${x} 140 l34 54 h-16 l26 48 h-88 l26 -48 h-16z`} fill="#0f766e" />)}
      {range(18).map((i) => (
        <circle key={i} className="pet-snow" cx={(i * 67) % 400} cy="-10" r={2 + (i % 3)} fill="#fff" style={{ animationDelay: `${-i * 0.6}s` }} />
      ))}
    </>
  ),
  shanghai: (
    <>
      <rect width="400" height="340" fill="#312e81" />
      <circle cx="62" cy="56" r="24" fill="#fef9c3" />
      {range(20).map((i) => <circle key={i} className="pet-twinkle" cx={(i * 83) % 400} cy={(i * 37) % 120} r="1.8" fill="#fff" style={{ animationDelay: `${-i * 0.3}s` }} />)}
      <g fill="#4c1d95">
        <rect x="0" y="140" width="46" height="130" /><rect x="50" y="110" width="34" height="160" /><rect x="250" y="120" width="40" height="150" /><path d="M296 270 v-190 q18 -30 30 0 v190z" /><rect x="334" y="100" width="66" height="170" />
      </g>
      <g fill="#f472b6"><rect x="112" y="60" width="6" height="210" /><circle cx="115" cy="172" r="21" /><circle cx="115" cy="108" r="13" /><path d="M115 20 l4 60 h-8z" /></g>
      {range(26).map((i) => <rect key={i} className="pet-twinkle" x={[8, 28, 58, 258, 274, 342, 362, 382][i % 8]} y={128 + ((i * 29) % 120)} width="7" height="8" fill="#fde047" style={{ animationDelay: `${-i * 0.4}s` }} />)}
      <path d="M0 256 q200 -22 400 0 v90 H0z" fill="#6d28d9" />
    </>
  )
}

export default function PetScene({ room }) {
  return (
    <svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {SCENES[room] || SCENES.forest}
    </svg>
  )
}
