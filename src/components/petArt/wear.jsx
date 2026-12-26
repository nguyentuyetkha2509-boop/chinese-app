// Kinh va mat na (FACE), do quang co (NECK, nam sau dau), do deo lung (BACK, nam sau than).
// Ve nua trai roi lat guong sang phai cho can doi.
export const mirrored = (half) => (
  <>
    {half}
    <g transform="translate(200 0) scale(-1 1)">{half}</g>
  </>
)

export const starPoints = (cx, cy, outer, inner) =>
  Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? inner : outer
    const a = (i * Math.PI) / 5 - Math.PI / 2
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')

// Diem tren vong co, vong xuong duoi cam gau.
const NECK_ARC = [-64, -32, 0, 32, 64].map((deg) => {
  const a = (deg * Math.PI) / 180
  return { deg, x: Math.round(100 + 43 * Math.sin(a)), y: Math.round(127 + 29 * Math.cos(a)) }
})
// Nam canh hoa la nam net dau tron, ve hai lop de co vien.
const PETALS = 'M0 0 V-7 M0 0 L6.7 -2.2 M0 0 L4.1 5.7 M0 0 L-4.1 5.7 M0 0 L-6.7 -2.2'
const LEI_COLORS = [['#c084fc', '#7e22ce'], ['#fde047', '#a16207'], ['#fb7185', '#be123c'], ['#fde047', '#a16207'], ['#c084fc', '#7e22ce']]

// Ngon long cong nua ben trai: long ngang ngan, long cheo dai de vuon ra khoi dau gau.
const PEACOCK = [[21, 192], [20, 161], [20, 130], [21, 99], [25, 68], [37, 40], [58, 21], [85, 13]]

export const FACE_ITEMS = {
  glasses: (
    <g fill="rgba(255,255,255,0.18)" stroke="#ef4444" strokeWidth="4">
      <circle cx="75" cy="87" r="20" />
      <circle cx="125" cy="87" r="20" />
      <path d="M95 86 q5 -5 10 0" fill="none" />
    </g>
  ),
  sunglasses: (
    <g>
      <path d="M50 74 h46 q2 28 -20 28 q-24 0 -26 -28z M104 74 h46 q-2 28 -26 28 q-22 0 -20 -28z" fill="#111827" />
      <path d="M50 76 h100" stroke="#111827" strokeWidth="6" />
      <path d="M60 80 l12 0 l-9 12z M114 80 l12 0 l-9 12z" fill="#fff" opacity="0.45" />
    </g>
  ),
  whiskers: (
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M62 103 L30 95 M61 111 H26 M62 119 L31 128 M138 103 L170 95 M139 111 H174 M138 119 L169 128" fill="none" stroke="#c2410c" strokeWidth="4" />
      <path d="M100 112 q-12 -5 -11 -10 q3 -6 11 -2 q8 -4 11 2 q1 5 -11 10z" fill="#fb7185" stroke="#be123c" strokeWidth="2.5" />
      <path d="M100 38 v13 M88 41 l3 10 M112 41 l-3 10" fill="none" stroke="#f97316" strokeWidth="5" />
    </g>
  ),
  heartglasses: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M94 82 q6 -5 12 0 M50 78 l-13 -4 M150 78 l13 -4" fill="none" stroke="#be185d" strokeWidth="5" />
      {[73, 127].map((x) => (
        <g key={x} transform={`translate(${x} 86)`}>
          <path d="M0 25 C-44 -2 -22 -33 0 -16 C22 -33 44 -2 0 25z" fill="none" stroke="#be185d" strokeWidth="9" />
          <path d="M0 25 C-44 -2 -22 -33 0 -16 C22 -33 44 -2 0 25z" fill="rgba(251,113,182,0.28)" stroke="#f472b6" strokeWidth="4.5" />
          <path d="M-18 -9 q1 -7 7 -8" fill="none" stroke="#fff" strokeWidth="3.5" />
        </g>
      ))}
    </g>
  ),
  starglasses: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M94 84 q6 -5 12 0 M50 80 l-13 -4 M150 80 l13 -4" fill="none" stroke="#b45309" strokeWidth="5" />
      {[72, 128].map((x) => (
        <g key={x}>
          <polygon points={starPoints(x, 85, 26, 16.5)} fill="none" stroke="#b45309" strokeWidth="9" />
          <polygon points={starPoints(x, 85, 26, 16.5)} fill="rgba(253,224,71,0.22)" stroke="#facc15" strokeWidth="5" />
          <circle cx={x} cy="60" r="2.2" fill="#fff" />
        </g>
      ))}
    </g>
  ),
  monocle: (
    <g fill="none" strokeLinecap="round">
      <path d="M145 97 q16 14 7 27 q-7 12 2 22" stroke="#b45309" strokeWidth="5" />
      <path d="M145 97 q16 14 7 27 q-7 12 2 22" stroke="#fde047" strokeWidth="2.5" strokeDasharray="1 5" />
      <circle cx="125" cy="87" r="21" fill="rgba(186,230,253,0.25)" stroke="#b45309" strokeWidth="8" />
      <circle cx="125" cy="87" r="21" stroke="#fbbf24" strokeWidth="4.5" />
      <path d="M112 81 q3 -8 10 -9" stroke="#fff" strokeWidth="3.5" />
      <circle cx="154" cy="147" r="4.5" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
    </g>
  ),
  goggles: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M35 76 L48 78 M165 76 L152 78" fill="none" stroke="#0f766e" strokeWidth="11" />
      <path d="M140 128 q30 8 30 -20 V32" fill="none" stroke="#c2410c" strokeWidth="13" />
      <path d="M140 128 q30 8 30 -20 V32" fill="none" stroke="#fb923c" strokeWidth="7.5" />
      <path d="M170 44 V32" fill="none" stroke="#fef08a" strokeWidth="7.5" />
      <path d="M60 58 H140 Q155 58 155 74 V91 Q155 109 138 109 H127 Q118 109 114 100 Q100 84 86 100 Q82 109 73 109 H62 Q45 109 45 91 V74 Q45 58 60 58z" fill="none" stroke="#0f766e" strokeWidth="10" />
      <path d="M60 58 H140 Q155 58 155 74 V91 Q155 109 138 109 H127 Q118 109 114 100 Q100 84 86 100 Q82 109 73 109 H62 Q45 109 45 91 V74 Q45 58 60 58z" fill="rgba(103,232,249,0.3)" stroke="#2dd4bf" strokeWidth="5" />
      <path d="M54 78 q1 -9 10 -9 M94 70 l-7 11" fill="none" stroke="#fff" strokeWidth="4" />
    </g>
  ),
  operamask: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path fillRule="evenodd" d="M39 100 A63 53 0 1 1 161 100 Q150 122 132 117 Q116 112 112 98 Q100 88 88 98 Q84 112 68 117 Q50 122 39 100z M58 80 Q62 64 80 67 Q97 74 93 92 Q86 108 70 109 Q52 104 58 80z M142 80 Q138 64 120 67 Q103 74 107 92 Q114 108 130 109 Q148 104 142 80z" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
      <path d="M58 80 Q62 64 80 67 Q97 74 93 92 Q86 108 70 109 Q52 104 58 80z M142 80 Q138 64 120 67 Q103 74 107 92 Q114 108 130 109 Q148 104 142 80z" fill="none" stroke="#fff" strokeWidth="4" />
      <path d="M90 74 Q76 50 48 60 Q58 40 78 47 Q92 54 90 74z M110 74 Q124 50 152 60 Q142 40 122 47 Q108 54 110 74z" fill="#1f2937" stroke="#fde047" strokeWidth="2.5" />
      <path d="M100 38 q9 12 0 26 q-9 -14 0 -26z" fill="#fde047" stroke="#b45309" strokeWidth="2.5" />
      <circle cx="100" cy="75" r="4" fill="#fde047" />
      <path d="M47 92 q0 14 11 19 M153 92 q0 14 -11 19" fill="none" stroke="#fde047" strokeWidth="4" />
    </g>
  )
}

export const NECK_ITEMS = {
  scarf: (
    <g stroke="#b91c1c" strokeWidth="3" strokeLinejoin="round">
      <path d="M116 144 l15 38 l-19 5 l-9 -38z" fill="#f87171" />
      <path d="M58 132 q42 24 84 0 l2 15 q-44 24 -88 0z" fill="#ef4444" />
    </g>
  ),
  tie: (
    <g stroke="#1d4ed8" strokeWidth="3" strokeLinejoin="round">
      <path d="M90 140 h20 l-5 11 h-10z" fill="#60a5fa" />
      <path d="M95 151 h10 l8 30 l-13 13 l-13 -13z" fill="#3b82f6" />
    </g>
  ),
  bell: (
    <g stroke="#b91c1c" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M58 131 q42 26 84 0 l1 13 q-43 26 -86 0z" fill="#ef4444" />
      <circle cx="74" cy="147" r="2" fill="#fde68a" stroke="none" />
      <circle cx="126" cy="147" r="2" fill="#fde68a" stroke="none" />
      <g stroke="#b45309">
        <circle cx="100" cy="163" r="13" fill="#fbbf24" />
        <path d="M88 160 q12 5 24 0 M100 168 v7" fill="none" />
        <circle cx="100" cy="168" r="2.5" fill="#b45309" />
      </g>
      <path d="M93 155 q3 -3 6 -3" fill="none" stroke="#fff" />
    </g>
  ),
  bowtie: (
    <g stroke="#6d28d9" strokeWidth="3" strokeLinejoin="round">
      <path d="M97 155 L72 142 Q64 157 72 172z M103 155 L128 142 Q136 157 128 172z" fill="#a78bfa" />
      <g fill="#fff" stroke="none">
        {[[76, 151], [76, 163], [86, 156], [124, 151], [124, 163], [114, 156]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" />)}
      </g>
      <rect x="93" y="147" width="14" height="16" rx="5" fill="#8b5cf6" />
    </g>
  ),
  lei: (
    <g strokeLinejoin="round">
      <path d="M60 138 Q72 160 100 160 Q128 160 140 138" fill="none" stroke="#15803d" strokeWidth="13" />
      <path d="M60 138 Q72 160 100 160 Q128 160 140 138" fill="none" stroke="#4ade80" strokeWidth="8" />
      {NECK_ARC.map(({ deg, x, y }, i) => (
        <g key={deg} transform={`translate(${x} ${y + 2})`}>
          <path d={PETALS} stroke={LEI_COLORS[i][1]} strokeWidth="13" strokeLinecap="round" />
          <path d={PETALS} stroke={LEI_COLORS[i][0]} strokeWidth="8.5" strokeLinecap="round" />
          <circle r="3.6" fill="#fff" />
        </g>
      ))}
    </g>
  ),
  pearls: (
    <g stroke="#a78bba" strokeWidth="2">
      {[-72, -54, -36, -18, 0, 18, 36, 54, 72].map((deg) => {
        const a = (deg * Math.PI) / 180
        const r = deg ? 6.5 : 9
        const x = 100 + 42 * Math.sin(a)
        const y = 128 + (deg ? 28 : 31) * Math.cos(a)
        return (
          <g key={deg}>
            <circle cx={x} cy={y} r={r} fill="#fdf2f8" />
            <circle cx={x - r / 3} cy={y - r / 3} r={r / 3.5} fill="#fff" stroke="none" />
          </g>
        )
      })}
    </g>
  ),
  medal: (
    <g strokeLinejoin="round">
      <path d="M64 134 L78 130 L106 160 L94 166z" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="3" />
      <path d="M136 134 L122 130 L94 160 L106 166z" fill="#ef4444" stroke="#b91c1c" strokeWidth="3" />
      <circle cx="100" cy="174" r="16" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
      <circle cx="100" cy="174" r="11.5" fill="#fde047" />
      <polygon points={starPoints(100, 174.5, 9, 4.5)} fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
      <path d="M89 168 q2 -5 6 -6" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  longevitylock: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M58 128 Q66 154 100 154 Q134 154 142 128" fill="none" stroke="#b45309" strokeWidth="9" />
      <path d="M58 128 Q66 154 100 154 Q134 154 142 128" fill="none" stroke="#fde047" strokeWidth="4" />
      <path d="M84 178 v7 M100 182 v7 M116 178 v7" fill="none" stroke="#b45309" strokeWidth="2.5" />
      <g fill="#ef4444" stroke="#b91c1c" strokeWidth="2">
        <circle cx="84" cy="187" r="3.6" />
        <circle cx="100" cy="191" r="3.6" />
        <circle cx="116" cy="187" r="3.6" />
      </g>
      <path d="M100 149 Q110 146 112 154 Q128 150 129 164 Q128 178 112 178 Q106 184 100 184 Q94 184 88 178 Q72 178 71 164 Q72 150 88 154 Q90 146 100 149z" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
      <path d="M77 161 q2 -5 7 -4" fill="none" stroke="#fff" strokeWidth="2.5" />
      <text x="100" y="174" textAnchor="middle" fontSize="19" fontWeight="900" fill="#b91c1c">福</text>
    </g>
  )
}

export const BACK_ITEMS = {
  schoolbag: (
    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="3">
      <path d="M16 124 V92 h16 V124z" fill="#7dd3fc" stroke="#0369a1" />
      <rect x="14" y="83" width="20" height="10" rx="3" fill="#0ea5e9" stroke="#0369a1" />
      <path d="M167 128 V90 l7 -13 l7 13 V128z" fill="#facc15" stroke="#a16207" />
      <path d="M171 84 l3 -6 l3 6z" fill="#a16207" stroke="#a16207" />
      <g stroke="#9a3412">
        <rect x="14" y="98" width="172" height="106" rx="28" fill="#fb923c" />
        <path d="M14 140 V126 Q14 98 42 98 H158 Q186 98 186 126 V140 Q100 164 14 140z" fill="#f97316" />
        <rect x="5" y="152" width="36" height="46" rx="10" fill="#fed7aa" />
        <rect x="159" y="152" width="36" height="46" rx="10" fill="#fed7aa" />
        <path d="M23 138 v10 M177 138 v10" stroke="#fde047" strokeWidth="7" />
      </g>
      <polygon points={starPoints(22, 176, 10, 5)} fill="#ef4444" />
      <polygon points={starPoints(178, 176, 10, 5)} fill="#ef4444" />
    </g>
  ),
  basket: (
    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="3">
      {mirrored(
        <g stroke="#15803d">
          <path d="M24 130 V66 h12 V130z" fill="#4ade80" />
          <path d="M24 88 h12 M24 108 h12" />
          <path d="M24 78 Q4 74 4 54 Q22 58 24 78z M22 104 Q2 104 3 86 Q18 88 22 104z" fill="#86efac" />
        </g>
      )}
      <path d="M12 122 H188 L170 204 H30z" fill="#eab765" stroke="#92400e" />
      <path d="M16 142 H184 M20 162 H180 M25 182 H175" fill="none" stroke="#b9772c" strokeWidth="4" />
      <path d="M24 126 L36 202 M36 126 L46 202 M176 126 L164 202 M164 126 L154 202" fill="none" stroke="#b9772c" strokeWidth="4" />
      <rect x="6" y="114" width="188" height="15" rx="7.5" fill="#fcd386" stroke="#92400e" />
    </g>
  ),
  balloons: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M22 66 Q40 120 44 178 M19 102 Q34 140 44 178 M22 142 Q30 162 44 178" fill="none" stroke="#64748b" strokeWidth="2.5" />
      {[[22, 38, '#facc15', '#a16207'], [20, 82, '#60a5fa', '#1d4ed8'], [22, 126, '#fb7185', '#be123c']].map(([x, y, fill, line]) => (
        <g key={y} transform={`translate(${x} ${y})`}>
          <path d="M0 18 l-5 8 h10z" fill={fill} stroke={line} strokeWidth="2.5" />
          <ellipse rx="18" ry="20" fill={fill} stroke={line} strokeWidth="3" />
          <path d="M-10 -5 q1 -7 7 -9" fill="none" stroke="#fff" strokeWidth="3.5" />
        </g>
      ))}
    </g>
  ),
  cape: (
    <g strokeLinejoin="round">
      <path d="M58 126 Q20 140 6 196 Q18 210 34 201 Q50 212 66 203 Q84 212 100 203 Q116 212 134 203 Q150 212 166 201 Q182 210 194 196 Q180 140 142 126z" fill="#6366f1" stroke="#3730a3" strokeWidth="3" />
      <path d="M13 193 Q24 200 34 192 Q42 198 52 198 M187 193 Q176 200 166 192 Q158 198 148 198" fill="none" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
      {mirrored(
        <g fill="#fde047">
          <polygon points={starPoints(27, 173, 9, 4.5)} />
          <circle cx="40" cy="150" r="3.5" />
        </g>
      )}
    </g>
  ),
  butterflywings: mirrored(
    <g strokeLinejoin="round" stroke="#9d174d" strokeWidth="3.5">
      <path d="M92 156 Q60 72 18 68 Q-2 72 5 104 Q12 142 40 148 Q66 156 92 156z" fill="#f472b6" />
      <path d="M92 156 Q40 138 20 150 Q2 162 14 186 Q28 208 54 196 Q80 184 92 156z" fill="#fb923c" />
      <g stroke="none">
        <ellipse cx="18" cy="92" rx="8" ry="11" fill="#fef08a" />
        <circle cx="25" cy="121" r="7" fill="#fff" />
        <circle cx="42" cy="136" r="4" fill="#fff" />
        <circle cx="25" cy="173" r="9" fill="#fef08a" />
      </g>
    </g>
  ),
  angelwings: mirrored(
    <g strokeLinejoin="round" strokeLinecap="round" stroke="#7c9fdb" strokeWidth="3.5">
      <path d="M90 160 Q60 90 14 74 Q0 74 5 92 Q-2 100 7 114 Q0 124 12 134 Q6 146 20 152 Q18 164 32 166 Q34 178 48 176 Q70 182 90 160z" fill="#fff" />
      <path d="M7 114 Q20 122 34 118 M12 134 Q26 140 40 134 M20 152 Q32 156 44 148" fill="none" />
      <path d="M14 84 Q28 92 38 106" fill="none" stroke="#fde68a" strokeWidth="5" />
    </g>
  ),
  dragonwings: mirrored(
    <g strokeLinejoin="round" strokeLinecap="round" stroke="#115e59" strokeWidth="3.5">
      <path d="M88 164 Q56 100 14 82 Q2 118 8 172 Q20 154 32 166 Q38 182 34 196 Q50 176 60 180 Q74 184 88 164z" fill="#fcd34d" />
      <path d="M88 160 Q50 116 14 82 M88 160 Q34 140 8 172 M88 160 Q54 160 34 196" fill="none" stroke="#14b8a6" strokeWidth="6" />
      <path d="M14 82 Q4 80 6 66 Q20 68 20 84z" fill="#fff" />
    </g>
  ),
  peacocktail: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M100 196 L20 200 Q14 90 34 44 Q60 12 100 12 Q140 12 166 44 Q186 90 180 200z" fill="#0d9488" />
      {mirrored(PEACOCK.map(([x, y]) => (
        <g key={y}>
          <path d={`M100 190 L${x} ${y}`} stroke="#5eead4" strokeWidth="4" />
          <g transform={`translate(${x} ${y}) rotate(${(Math.atan2(y - 190, x - 100) * 180) / Math.PI + 90})`}>
            <ellipse rx="14.5" ry="18" cy="3" fill="#34d399" stroke="#065f46" strokeWidth="3" />
            <circle r="9" fill="#fde047" />
            <circle r="6" cy="1" fill="#1d4ed8" />
          </g>
        </g>
      )))}
    </g>
  )
}
