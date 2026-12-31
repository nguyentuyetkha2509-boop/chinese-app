// Do cua cac bo suu tap (OUTFIT_SETS trong data/wardrobeSets.js). Toa do nhu moreOutfits.jsx.
import { band, face, FULL, paw, top } from './body'
import { mirrored, starPoints } from './wear'

const flower = (x, y, r, fill, core = '#fde047') => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} stroke="none">
    {[0, 72, 144, 216, 288].map((a) => <circle key={a} cy={-r} r={r * 0.8} fill={fill} transform={`rotate(${a})`} />)}
    <circle r={r * 0.55} fill={core} />
  </g>
)

const TET = {
  tigerhat: (
    <g stroke="#9a3412" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {mirrored(<g><circle cx="58" cy="26" r="15" fill="#fb923c" /><circle cx="58" cy="27" r="8" fill="#fff7ed" strokeWidth="2" /><circle cx="39" cy="74" r="8" fill="#fff" stroke="#fca5a5" strokeWidth="2.5" /></g>)}
      <path d="M36 68 q2 -58 64 -58 q62 0 64 58 q-64 -22 -128 0z" fill="#fb923c" />
      <path d="M36 68 q64 -22 128 0" fill="none" stroke="#fff" strokeWidth="8" /><path d="M36 72 q64 -22 128 0" fill="none" stroke="#fca5a5" strokeWidth="2" />
      <path d="M87 19 h26 M91 27 h18 M87 35 h26 M100 19 v16" stroke="#7c2d12" strokeWidth="4" />
      {mirrored(<g><circle cx="74" cy="39" r="7" fill="#fff" strokeWidth="2" /><circle cx="75" cy="40" r="3.5" fill="#1f2937" stroke="none" /><path d="M56 40 l-8 4 M54 48 l-8 5" stroke="#7c2d12" strokeWidth="3.5" /></g>)}
      <path d="M94 43 q6 -4 12 0 q-1 6 -6 7 q-5 -1 -6 -7z" fill="#dc2626" strokeWidth="2" />
    </g>
  ),
  tetcoat: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#ef4444" />
      {[[70, 160], [130, 160], [78, 190], [122, 190]].map(([x, y]) => flower(x, y, 5, '#fde68a', '#f97316'))}
      <path d={band(201, 207, 2)} fill="#fff" />
      <ellipse {...FULL} fill="none" stroke="#991b1b" strokeWidth="3" />
      <path d="M100 150 V203" stroke="#fff" strokeWidth="8" />
      {[163, 177, 191].map((y) => <path key={y} d={`M92 ${y} h16`} stroke="#fbbf24" strokeWidth="4.5" />)}
      <path d="M70 137 q30 24 60 0 q8 8 -2 14 q-28 16 -56 0 q-10 -6 -2 -14z" fill="#fff" stroke="#fecaca" strokeWidth="3" />
    </g>
  ),
  redpacket: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(10 170 155)">
        <rect x="152" y="126" width="38" height="56" rx="5" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
        <path d="M153 131 q18 20 36 0" fill="#dc2626" stroke="#991b1b" strokeWidth="2.5" />
        <circle cx="171" cy="157" r="12" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
        <text x="171" y="162.5" fontSize="14" fontWeight="700" textAnchor="middle" fill="#991b1b">福</text>
      </g>
      {paw}
    </g>
  ),
  lionling: (
    <g stroke="#991b1b" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M12 192 q11 -8 24 0 q6 9 3 18 h-30 q-3 -9 3 -18z" fill="#ef4444" />
      <path d="M10 203 l5 5 l5 -5 l5 5 l5 -5 l5 5 l4 -5" fill="none" stroke="#fde047" strokeWidth="3" />
      <ellipse cx="16" cy="212" rx="5.5" ry="3" fill="#fbbf24" /><ellipse cx="31" cy="212" rx="5.5" ry="3" fill="#fbbf24" />
      <path d="M4 178 q0 -21 19 -21 q19 0 19 21 q0 17 -19 17 q-19 0 -19 -17z" fill="#ef4444" />
      <path d="M3 170 q-3 -9 4 -10 q6 1 6 7z M43 170 q3 -9 -4 -10 q-6 1 -6 7z" fill="#fde047" />
      <path d="M5 167 q4 -5 8 -1 q5 -6 10 -1 q5 -5 10 1 q4 -4 8 1" fill="none" stroke="#fff" strokeWidth="4.5" />
      <circle cx="23" cy="157" r="4.5" fill="#fde047" />
      {[14, 32].map((x) => <g key={x}><circle cx={x} cy="176" r="5.5" fill="#fff" strokeWidth="2" /><circle cx={x} cy="177" r="2.8" fill="#1f2937" stroke="none" /></g>)}
      <circle cx="23" cy="182" r="3" fill="#fbbf24" strokeWidth="1.5" />
      <path d="M10 187 q13 9 26 0" fill="none" stroke="#fff" strokeWidth="4" />
    </g>
  )
}

const SUMMER = {
  swimcap: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M41 60 q6 -45 59 -45 q53 0 59 45 q-59 -19 -118 0z" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
      <path d="M100 15 v31 M76 19 q-12 11 -14 32 M124 19 q12 11 14 32" fill="none" stroke="#bae6fd" strokeWidth="4" />
      <path d="M41 60 q59 -19 118 0" fill="none" stroke="#0369a1" strokeWidth="6" />
      {flower(134, 33, 7, '#f472b6')}
    </g>
  ),
  hawaiishirt: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={top(194)} fill="#2dd4bf" />
      <path d="M58 172 q8 -10 18 -8 M142 184 q-8 -8 -18 -5 M64 189 q7 -5 14 -2" fill="none" stroke="#15803d" strokeWidth="4" />
      {[[68, 162], [131, 166], [82, 186], [118, 190]].map(([x, y], i) => flower(x, y, 5.5, i % 2 ? '#fff' : '#fb7185'))}
      <path d={top(194)} fill="none" stroke="#0f766e" strokeWidth="3" />
      <path d="M100 153 V197" stroke="#0f766e" strokeWidth="2.5" />
      {[166, 180].map((y) => <circle key={y} cx="100" cy={y} r="3" fill="#fef3c7" stroke="#0f766e" strokeWidth="1.5" />)}
      <path d="M78 133 L100 154 L86 162 L66 142z M122 133 L100 154 L114 162 L134 142z" fill="#99f6e4" stroke="#0f766e" strokeWidth="3" />
    </g>
  ),
  watermelon: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(14 168 152)">
        <path d="M140 138 h58 q-2 34 -29 36 q-27 -2 -29 -36z" fill="#22c55e" stroke="#166534" strokeWidth="3" />
        <path d="M146 138 h46 q-3 27 -23 28 q-20 -1 -23 -28z" fill="#f43f5e" stroke="#dcfce7" strokeWidth="3" />
        <path d="M158 146 v3 M169 144 v3 M180 146 v3 M163 155 v3 M175 155 v3" stroke="#1f2937" strokeWidth="3.5" />
      </g>
      {paw}
    </g>
  ),
  surfboard: (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(-30 8) rotate(-7 100 200) scale(0.7 0.95)">
      <path d="M100 6 Q138 58 134 138 Q132 196 100 214 Q68 196 66 138 Q62 58 100 6z" fill="#fde047" stroke="#b45309" strokeWidth="3" />
      <path d="M100 8 V212" stroke="#fb923c" strokeWidth="9" />
      <path d="M71 82 q29 12 58 0 M68 104 q32 12 64 0" fill="none" stroke="#38bdf8" strokeWidth="7" />
      {flower(100, 48, 9, '#fb7185', '#fff')}
    </g>
  )
}

const WINTER = {
  earmuffs: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M37 80 Q40 20 100 20 Q160 20 163 80" fill="none" stroke="#be185d" strokeWidth="11" /><path d="M37 80 Q40 20 100 20 Q160 20 163 80" fill="none" stroke="#f9a8d4" strokeWidth="5.5" />
      {mirrored(<g><path d="M36 64 q9 -5 13 4 q9 5 5 14 q3 10 -7 14 q-6 8 -15 3 q-10 1 -11 -9 q-8 -7 -2 -15 q0 -10 17 -11z" fill="#fff" stroke="#f472b6" strokeWidth="3" /><circle cx="36" cy="82" r="7" fill="#fbcfe8" /></g>)}
    </g>
  ),
  wintercoat: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#b45309" />
      <path d={band(199, 207, 2)} fill="#fef3c7" />
      <ellipse {...FULL} fill="none" stroke="#78350f" strokeWidth="3" />
      <path d="M100 158 V202" stroke="#78350f" strokeWidth="2.5" />
      {[167, 183].map((y) => <g key={y}><path d={`M88 ${y} h24`} stroke="#451a03" strokeWidth="3" /><path d={`M86 ${y - 3} l4 6 M114 ${y - 3} l-4 6`} stroke="#fde68a" strokeWidth="5" /></g>)}
      <path d="M64 180 q8 5 16 3 M136 180 q-8 5 -16 3" fill="none" stroke="#78350f" strokeWidth="3" />
      <path d="M64 136 q7 -5 12 1 q6 9 14 10 q10 3 20 0 q8 -1 14 -10 q5 -6 12 -1 q8 9 -3 17 q-10 13 -33 13 q-23 0 -33 -13 q-11 -8 -3 -17z" fill="#fffbeb" stroke="#fcd34d" strokeWidth="3" />
    </g>
  ),
  cocoa: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M162 126 q-6 -8 0 -15 M176 124 q-6 -8 0 -15" fill="none" stroke="#fff" strokeWidth="5" /><path d="M162 126 q-6 -8 0 -15 M176 124 q-6 -8 0 -15" fill="none" stroke="#c4b5fd" strokeWidth="2" />
      <path d="M187 146 q15 -1 13 13 q-2 12 -17 11" fill="none" stroke="#991b1b" strokeWidth="9" /><path d="M187 146 q15 -1 13 13 q-2 12 -17 11" fill="none" stroke="#f87171" strokeWidth="4" />
      <path d="M149 138 h39 l-3 42 q-16 6 -33 0z" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
      <ellipse cx="168.5" cy="138" rx="19.5" ry="6" fill="#78350f" stroke="#991b1b" strokeWidth="3" />
      <rect x="158" y="131" width="9" height="8" rx="2.5" fill="#fff" stroke="#fbcfe8" strokeWidth="1.5" /><rect x="170" y="132" width="9" height="8" rx="2.5" fill="#fff" stroke="#fbcfe8" strokeWidth="1.5" />
      <path d="M172 153 v18 M164.5 157.5 l15 9 M179.5 157.5 l-15 9" stroke="#fff" strokeWidth="3" />
      {paw}
    </g>
  ),
  fawn: (
    <g stroke="#7c2d12" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M15 164 q-5 -7 -4 -15 M13 157 l-6 -4 M31 164 q5 -7 4 -15 M33 157 l6 -4" fill="none" strokeWidth="4" />
      <ellipse cx="23" cy="202" rx="13.5" ry="11.5" fill="#d08a4e" /><ellipse cx="23" cy="205" rx="7" ry="7.5" fill="#fef3c7" stroke="none" />
      <path d="M9 176 q-11 -5 -9 -10 q7 -2 13 5z M37 176 q11 -5 9 -10 q-7 -2 -13 5z" fill="#d08a4e" />
      <path d="M8 177 q0 -15 15 -15 q15 0 15 15 q-1 16 -15 17 q-14 -1 -15 -17z" fill="#d08a4e" />
      <ellipse cx="23" cy="187" rx="9" ry="6.5" fill="#fef3c7" stroke="none" />
      {face(23, 178, 7)}
      <circle cx="23" cy="184.5" r="3.8" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
      <g fill="#fef3c7" stroke="none"><circle cx="23" cy="167" r="2" /><circle cx="17" cy="169" r="1.5" /><circle cx="29" cy="169" r="1.5" /></g>
      <path d="M12 194 q11 7 22 0" fill="none" stroke="#22c55e" strokeWidth="4.5" />
      <ellipse cx="16" cy="212" rx="5" ry="3" fill="#7c2d12" /><ellipse cx="30" cy="212" rx="5" ry="3" fill="#7c2d12" />
    </g>
  )
}

const HERO = {
  herohat: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M22 50 Q60 34 100 -2 Q140 34 178 50 Q140 64 100 64 Q60 64 22 50z" fill="#d6b06a" stroke="#78500f" strokeWidth="3" />
      <path d="M100 0 Q82 32 66 60 M100 0 Q92 34 88 63 M100 0 Q108 34 112 63 M100 0 Q118 32 134 60 M100 0 Q70 30 44 55 M100 0 Q130 30 156 55" fill="none" stroke="#a87a2c" strokeWidth="2" />
      <path d="M58 37 q42 14 84 0 M40 46 q60 20 120 0" fill="none" stroke="#a87a2c" strokeWidth="2" />
      <path d="M76 25 q24 9 48 0" fill="none" stroke="#b91c1c" strokeWidth="6" />
      <circle cx="100" cy="0" r="4.5" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="2" />
    </g>
  ),
  herorobe: (
    <g stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#334155" />
      <path d={band(196, 207, 2)} fill="#94a3b8" stroke="none" />
      <ellipse {...FULL} fill="none" />
      {/* Vat trai cua gau de len tren nhu hanfu */}
      <path d="M79 131 L117 173 L127 169 L89 128z" fill="#e2e8f0" /><path d="M121 131 L78 174 L69 169 L111 128z" fill="#e2e8f0" />
      <path d={band(172, 185, 3)} fill="#b91c1c" />
      <path d="M92 186 l-5 22 M100 187 l1 20" stroke="#b91c1c" strokeWidth="6" />
      <circle cx="100" cy="183" r="6.5" fill="#fbbf24" stroke="#92400e" strokeWidth="2.5" /><circle cx="100" cy="183" r="2.2" fill="#92400e" stroke="none" />
    </g>
  ),
  sword: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M160 158 L186 78 L195 70 L195 82 L169 161z" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
      <path d="M166 157 L191 79" stroke="#94a3b8" strokeWidth="2" />
      <path d="M150 155 L179 164" stroke="#92400e" strokeWidth="11" /><path d="M150 155 L179 164" stroke="#fbbf24" strokeWidth="6" />
      <path d="M161 163 L151 194" stroke="#0f172a" strokeWidth="10" /><path d="M160 167 L152 191" stroke="#b91c1c" strokeWidth="5" strokeDasharray="4 5" />
      <circle cx="150" cy="198" r="5.5" fill="#fbbf24" stroke="#92400e" strokeWidth="2.5" />
      <path d="M150 203 q9 6 5 15 M148 203 q-6 8 -1 14" fill="none" stroke="#ef4444" strokeWidth="3.5" />
      {paw}
    </g>
  ),
  pony: (
    <g stroke="#64748b" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M36 199 q12 2 10 15" fill="none" stroke="#92400e" strokeWidth="6" />
      <ellipse cx="24" cy="201" rx="15" ry="11" fill="#fff" />
      <path d="M12 206 v6 M20 209 v4 M28 209 v4 M36 206 v6" stroke="#64748b" strokeWidth="7" /><path d="M12 204 v7 M20 207 v5 M28 207 v5 M36 204 v7" stroke="#fff" strokeWidth="3.5" />
      <path d="M12 168 l-1 -13 l9 8z M34 168 l1 -13 l-9 8z" fill="#fff" />
      <path d="M9 176 q0 -14 14 -14 q14 0 14 14 q0 5 -3 9 q0 11 -11 11 q-11 0 -11 -11 q-3 -4 -3 -9z" fill="#fff" />
      <path d="M12 190 q0 -6 11 -6 q11 0 11 6 q-2 7 -11 7 q-9 0 -11 -7z" fill="#fecdd3" strokeWidth="2" /><circle cx="19" cy="190" r="1.3" fill="#64748b" stroke="none" /><circle cx="27" cy="190" r="1.3" fill="#64748b" stroke="none" />
      <path d="M18 163 q5 -8 11 0 q3 9 -3 13 q-6 -1 -8 -13z" fill="#92400e" stroke="#78350f" strokeWidth="2" />
      {face(23, 177, 8)}
      <path d="M15 197 q9 6 18 0 l2 8 q-10 5 -22 0z" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
    </g>
  )
}

const MOON = {
  moonpin: (
    <g strokeLinejoin="round" strokeLinecap="round">
      {mirrored(<g><circle cx="72" cy="22" r="15" fill="#33284a" /><path d="M63 17 q8 -9 18 -3" fill="none" stroke="#6b5a8a" strokeWidth="3" /><path d="M56 32 q-6 12 -2 20" fill="none" stroke="#fbbf24" strokeWidth="2.5" /><circle cx="54" cy="56" r="4" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="1.5" /></g>)}
      <path d="M56 41 Q100 18 144 41" fill="none" stroke="#b45309" strokeWidth="8" /><path d="M56 41 Q100 18 144 41" fill="none" stroke="#fde047" strokeWidth="4" />
      <path d="M108 -5 A18 18 0 1 0 118 20 A15 15 0 0 1 108 -5z" fill="#fde047" stroke="#b45309" strokeWidth="2.5" />
      <polygon points={starPoints(117, 5, 6, 2.6)} fill="#fff" stroke="#b45309" strokeWidth="1.5" />
      {flower(78, 36, 5, '#f9a8d4')}{flower(122, 36, 5, '#f9a8d4')}
    </g>
  ),
  fairydress: (
    <g stroke="#7c3aed" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#ddd6fe" />
      <path d={band(190, 207, 2)} fill="#c4b5fd" stroke="none" />
      <path d="M72 185 q-3 10 -6 16 M88 188 v20 M112 188 v20 M128 185 q3 10 6 16" fill="none" stroke="#a78bfa" strokeWidth="2.5" />
      <ellipse {...FULL} fill="none" />
      <path d="M79 131 L117 173 L127 169 L89 128z" fill="#fff" /><path d="M121 131 L78 174 L69 169 L111 128z" fill="#fff" />
      <path d={band(170, 181, 3)} fill="#fde047" stroke="#b45309" />
      <path d="M100 178 v26" stroke="#f472b6" strokeWidth="5" />
      <path d="M103 171 a7 7 0 1 0 5 11 a6 6 0 0 1 -5 -11z" fill="#fff" stroke="#b45309" strokeWidth="2" />
      {flower(68, 192, 4, '#fff')}{flower(132, 192, 4, '#fff')}
    </g>
  ),
  mooncake: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="translate(172 150)">
        <path d="M-22 0 q0 15 22 16 q22 -1 22 -16z" fill="#b45309" stroke="#78350f" strokeWidth="3" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <circle key={a} cx={17 * Math.cos((a * Math.PI) / 180)} cy={15 * Math.sin((a * Math.PI) / 180) - 4} r="7.5" fill="#e59a3c" stroke="#78350f" strokeWidth="3" />)}
        <ellipse cy="-4" rx="18" ry="16" fill="#e59a3c" /><ellipse cy="-4" rx="13" ry="11.5" fill="#f5b85c" stroke="#a65a10" strokeWidth="2" />
        <text y="1" fontSize="14" fontWeight="700" textAnchor="middle" fill="#7c2d12">月</text>
      </g>
      {paw}
    </g>
  ),
  ribbons: (
    <g strokeLinejoin="round" strokeLinecap="round" fill="none">
      {[['#db2777', 15], ['#f9a8d4', 10]].map(([c, w]) => (
        <path key={c} d="M62 150 Q10 160 14 112 Q18 74 34 58 M138 150 Q190 160 186 112 Q182 74 166 58 M34 58 Q20 40 6 52 M166 58 Q180 40 194 52 M60 178 Q26 182 10 206 M140 178 Q174 182 190 206" stroke={c} strokeWidth={w} />
      ))}
      <path d="M16 100 Q19 78 32 64 M184 100 Q181 78 168 64" stroke="#fff" strokeWidth="2.5" />
      <polygon points={starPoints(20, 140, 6, 2.6)} fill="#fde047" /><polygon points={starPoints(180, 140, 6, 2.6)} fill="#fde047" />
    </g>
  )
}

export const SET_ITEMS = { ...TET, ...SUMMER, ...WINTER, ...HERO, ...MOON }
