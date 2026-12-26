// Khung canh sau lung gau, khung 400 x 340, cat bot hai ben va phia tren tuy man hinh.
export const range = (n) => Array.from({ length: n }, (_, i) => i)

// Hinh nho dung lai trong nhieu canh. Khi can vua dat cho vua chuyen dong thi g ngoai dat cho,
// g trong gan lop pet-*, vi hoat canh CSS de len thuoc tinh transform.
export const cloud = (x, y, k = 1, fill = '#fff') => (
  <g key={`c${x}-${y}`} transform={`translate(${x} ${y}) scale(${k})`}>
    <g className="pet-drift" fill={fill}><ellipse rx="36" ry="12" /><circle cx="-10" cy="-8" r="13" /><circle cx="10" cy="-11" r="16" /></g>
  </g>
)
export const flower = (x, y, color, k = 1) => (
  <g key={`f${x}-${y}`} transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M0 0 v34 M0 24 q-12 -2 -14 -12 M0 28 q12 -2 14 -12" fill="none" stroke="#15803d" strokeWidth="4" strokeLinecap="round" />
    {range(5).map((i) => <circle key={i} cx={9 * Math.sin(i * 1.2566)} cy={-9 * Math.cos(i * 1.2566)} r="7.5" fill={color} />)}
    <circle r="6" fill="#fde047" />
  </g>
)
export const butterfly = (x, y, color, dark, delay) => (
  <g key={`b${x}`} transform={`translate(${x} ${y})`}>
    <g className="pet-drift" style={{ animationDelay: `${delay}s` }}>
      <path d="M0 0 q-20 -20 -20 -2 q0 10 20 4 q-14 4 -11 13 q6 7 11 -11 q5 18 11 11 q3 -9 -11 -13 q20 6 20 -4 q0 -18 -20 2z" fill={color} stroke={dark} strokeWidth="2" strokeLinejoin="round" />
      <path d="M0 -5 v15 M0 -5 l-5 -7 M0 -5 l5 -7" stroke="#44403c" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  </g>
)
export const lantern = (x, y, k = 1, char) => (
  <g key={`l${x}-${y}`} transform={`translate(${x} ${y}) scale(${k})`}>
    <g className="pet-sway" style={{ animationDelay: `${-x / 50}s` }}>
      <path d="M0 -26 v10 M0 18 v20 M-5 20 v13 M5 20 v13" stroke="#facc15" strokeWidth="3" strokeLinecap="round" />
      <ellipse rx="24" ry="18" fill="#ef4444" stroke="#b91c1c" strokeWidth="2.5" />
      <ellipse rx="11" ry="18" fill="none" stroke="#b91c1c" strokeWidth="2" />
      <rect x="-11" y="-21" width="22" height="6" rx="2" fill="#facc15" /><rect x="-11" y="15" width="22" height="6" rx="2" fill="#facc15" />
      {char && <text y="7" textAnchor="middle" fontSize="20" fontWeight="700" fill="#fef08a">{char}</text>}
    </g>
  </g>
)
const fish = (x, y, color, dark, dir, delay) => (
  <g key={`h${x}`} transform={`translate(${x} ${y}) scale(${dir} 1)`}>
    <g className="pet-drift" style={{ animationDelay: `${delay}s` }}>
      <path d="M-14 0 l-15 -10 v20z" fill={dark} /><ellipse rx="18" ry="12" fill={color} stroke={dark} strokeWidth="2" />
      <path d="M-3 -11 v22" stroke="#fff" strokeWidth="5" /><circle cx="9" cy="-3" r="2.8" fill="#1f2937" />
    </g>
  </g>
)
// Mai ngoi cong kieu Trung Quoc: cx tam, y mep duoi, w nua chieu rong
export const roof = (cx, y, w, h, fill, dark) => (
  <path key={`r${cx}-${y}`} d={`M${cx - w} ${y - 9} q${w * 0.35} -2 ${w * 0.5} ${-h + 9} h${w} q${w * 0.15} ${h - 11} ${w * 0.5} ${h - 9} q-4 11 -16 9 h${-2 * w + 32} q-12 2 -16 -9z`} fill={fill} stroke={dark} strokeWidth="2.5" strokeLinejoin="round" />
)
export const heart = (x, y, fill) => <path key={`t${x}-${y}`} d={`M${x} ${y + 7} q-11 -7 -7 -12 q4 -4 7 1 q3 -5 7 -1 q4 5 -7 12z`} fill={fill} />
const BOOKS = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#fb923c', '#f472b6']

export const SCENES = {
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
  ),
  bedroom: (
    <>
      <rect width="400" height="340" fill="#fce7f3" />
      {range(9).map((i) => <rect key={i} x={i * 48} width="22" height="260" fill="#fbd5e8" />)}
      <path d="M0 84 q50 30 100 6 t100 0 t100 0 t100 -6" fill="none" stroke="#f9a8d4" strokeWidth="3" />
      {[[150, 78], [200, 90], [250, 102], [300, 90], [350, 79], [392, 86]].map(([x, y], i) => <path key={x} className="pet-twinkle" style={{ animationDelay: `${i * -0.5}s` }} d={`M${x} ${y - 2} l4 8 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 l9 -1z`} fill="#fde047" />)}
      <g transform="translate(6 -4)">
      <rect x="36" y="122" width="82" height="78" rx="10" fill="#6366f1" stroke="#fff" strokeWidth="7" />
      <path d="M92 138 a16 16 0 1 0 12 26 a14 14 0 0 1 -12 -26z" fill="#fef08a" />
      {[[52, 138], [60, 180], [98, 184]].map(([x, y]) => <circle key={x} className="pet-twinkle" cx={x} cy={y} r="2.5" fill="#fff" />)}
      <path d="M77 122 v78" stroke="#fff" strokeWidth="4" />
      <path d="M28 114 h34 q-2 60 -26 92 h-8z M126 114 h-34 q2 60 26 92 h8z" fill="#f9a8d4" stroke="#ec4899" strokeWidth="2" /><path d="M20 113 h114" stroke="#a16207" strokeWidth="6" strokeLinecap="round" />
      </g>
      <rect y="256" width="400" height="84" fill="#e8b98a" /><rect y="250" width="400" height="8" fill="#fff" />
      {range(4).map((i) => <path key={i} d={`M0 ${274 + i * 18} h400`} stroke="#d39d6a" strokeWidth="2" />)}
      <ellipse cx="200" cy="312" rx="128" ry="24" fill="#c4b5fd" /><ellipse cx="200" cy="312" rx="108" ry="18" fill="#ede9fe" />
      <g transform="translate(-10 24)">
      <rect x="30" y="222" width="60" height="58" rx="6" fill="#c98a53" stroke="#92602f" strokeWidth="2.5" /><path d="M36 250 h48" stroke="#92602f" strokeWidth="2.5" /><circle cx="60" cy="237" r="3.5" fill="#fde68a" /><circle cx="60" cy="264" r="3.5" fill="#fde68a" />
      <path d="M60 222 v-18" stroke="#92602f" strokeWidth="5" /><path className="pet-twinkle" d="M46 206 h28 l24 24 h-76z" fill="#fef9c3" opacity="0.6" /><path d="M48 178 h24 l11 28 h-46z" fill="#fbbf24" stroke="#d97706" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
      <path d="M288 232 v-52 q0 -26 26 -26 h100 v78z" fill="#c98a53" stroke="#92602f" strokeWidth="3" />
      <rect x="302" y="188" width="70" height="40" rx="17" fill="#fff" stroke="#cbd5e1" strokeWidth="2.5" />
      <path d="M280 300 v-60 q0 -22 24 -22 h110 v82z" fill="#93c5fd" stroke="#3b82f6" strokeWidth="3" /><path d="M280 246 q0 -28 24 -28 h110 v24z" fill="#dbeafe" stroke="#3b82f6" strokeWidth="3" />
      {[[304, 262], [334, 280], [362, 260], [388, 282]].map(([x, y]) => heart(x, y, '#fff'))}
      <rect x="284" y="298" width="14" height="16" rx="4" fill="#92602f" />
    </>
  ),
  garden: (
    <>
      <rect width="400" height="340" fill="#bfe9ff" />
      <circle cx="330" cy="88" r="28" fill="#fde047" /><circle className="pet-twinkle" cx="330" cy="88" r="38" fill="#fef08a" opacity="0.45" />
      {cloud(96, 88, 1)}{cloud(250, 72, 0.8)}
      <path d="M0 212 q80 -60 170 -20 q90 -56 230 6 v142 H0z" fill="#a7f3a0" />
      <rect x="28" y="140" width="18" height="110" rx="6" fill="#a16207" />
      <g className="pet-sway"><circle cx="8" cy="130" r="34" fill="#4ade80" /><circle cx="64" cy="132" r="32" fill="#4ade80" /><circle cx="38" cy="108" r="36" fill="#5fe08f" />
        {[[14, 132], [40, 98], [66, 128], [36, 136], [62, 108]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6.5" fill="#ef4444" />)}</g>
      <path d="M0 218 h400 M0 240 h400" stroke="#e7e0d3" strokeWidth="8" />
      {range(14).map((i) => <path key={i} d={`M${i * 30 - 2} 264 v-54 l9 -11 l9 11 v54z`} fill="#fff" stroke="#e7e0d3" strokeWidth="2" />)}
      <path d="M0 258 q200 -14 400 0 v90 H0z" fill="#4ade80" /><path d="M150 340 q20 -50 14 -86 h72 q-6 36 14 86z" fill="#fde8b8" />
      {[[176, 270], [214, 284], [180, 306], [224, 322]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="12" ry="5" fill="#ecc98a" />)}
      {[[22, 262, '#f472b6', 1], [56, 250, '#fb923c', 1.1], [92, 262, '#c084fc', 1], [122, 276, '#fff', 0.8], [40, 296, '#f87171', 1.1], [84, 300, '#fff', 1], [286, 268, '#fff', 0.9], [314, 254, '#f87171', 1.1], [348, 262, '#f472b6', 1], [380, 252, '#c084fc', 1.1], [328, 298, '#fb923c', 1], [366, 298, '#f472b6', 1.1]].map((f) => flower(...f))}
      {butterfly(104, 188, '#f9a8d4', '#db2777', 0)}{butterfly(296, 166, '#fdba74', '#ea580c', -3)}{butterfly(344, 212, '#a5b4fc', '#4f46e5', -6)}
    </>
  ),
  classroom: (
    <>
      <rect width="400" height="340" fill="#fef3c7" /><rect y="196" width="400" height="64" fill="#fcd9a0" /><rect y="192" width="400" height="6" fill="#e0a85c" />
      <rect x="42" y="84" width="316" height="118" rx="6" fill="#166534" stroke="#b7793f" strokeWidth="9" />
      <text x="96" y="140" textAnchor="middle" fontSize="42" fontWeight="700" fill="#fff">你好</text>
      <path d="M62 156 h68" stroke="#fde047" strokeWidth="4" strokeLinecap="round" strokeDasharray="10 7" />
      <g fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="294" cy="122" r="12" stroke="#fde047" />
        {range(8).map((i) => <path key={i} stroke="#fde047" d={`M${294 + 18 * Math.cos(i * 0.7854)} ${122 + 18 * Math.sin(i * 0.7854)} l${6 * Math.cos(i * 0.7854)} ${6 * Math.sin(i * 0.7854)}`} />)}
        <path d="M322 176 v-26 l-7 0 l19 -18 l19 18 h-7 v26z M330 176 v-13 h8 v13" stroke="#fbcfe8" /><path d="M276 176 v-16 M276 160 q-10 -10 0 -16 q10 6 0 16" stroke="#bbf7d0" /></g>
      <rect x="60" y="202" width="280" height="8" rx="3" fill="#d69a5b" /><rect x="86" y="198" width="16" height="5" rx="2" fill="#fff" /><rect x="108" y="198" width="13" height="5" rx="2" fill="#f9a8d4" /><rect x="290" y="193" width="28" height="10" rx="3" fill="#60a5fa" />
      <rect y="260" width="400" height="80" fill="#e4b07a" />
      {range(9).map((i) => <path key={i} d={`M${200 + (i - 4) * 48} 260 L${200 + (i - 4) * 76} 340`} stroke="#cc935a" strokeWidth="2" />)}
      {[14, 296].map((x) => (
        <g key={x}>
          <path d={`M${x + 12} 262 v54 M${x + 78} 262 v54`} stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
          <rect x={x + 6} y="258" width="78" height="22" fill="#f0b968" /><rect x={x} y="246" width="90" height="15" rx="5" fill="#fbd38d" stroke="#b7793f" strokeWidth="2.5" />
        </g>
      ))}
      <rect x="24" y="234" width="46" height="11" rx="2" fill="#f87171" stroke="#b91c1c" strokeWidth="2" /><rect x="28" y="223" width="40" height="11" rx="2" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2" />
      <path d="M48 222 q-14 -4 -11 -14 q4 -8 11 -3 q7 -5 11 3 q3 10 -11 14z" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" /><path d="M48 205 q1 -7 7 -8" stroke="#15803d" strokeWidth="3" fill="none" />
      <path d="M344 236 l-5 -22 M352 236 v-26 M360 236 l6 -22" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" /><rect x="338" y="224" width="28" height="22" rx="4" fill="#34d399" stroke="#047857" strokeWidth="2" />
      <path d="M302 244 q10 -9 17 -2 q7 -7 14 2z" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
    </>
  ),
  kitchen: (
    <>
      <rect width="400" height="340" fill="#fff7ed" />
      {range(8).map((i) => <path key={i} d={`M0 ${76 + i * 20} h400`} stroke="#fde2c4" strokeWidth="2" />)}
      {range(17).map((i) => <path key={i} d={`M${i * 25} 76 v140`} stroke="#fde2c4" strokeWidth="2" />)}
      <rect x="146" y="92" width="108" height="84" rx="6" fill="#bae6fd" stroke="#fff" strokeWidth="8" /><path d="M150 172 q30 -28 54 -8 q24 -18 46 2 v6z" fill="#86efac" /><path d="M200 92 v84" stroke="#fff" strokeWidth="5" />
      <path d="M138 86 h124 v18 q-10 9 -20 0 q-10 9 -21 0 q-10 9 -21 0 q-10 9 -21 0 q-10 9 -21 0 q-10 9 -20 0z" fill="#fca5a5" stroke="#ef4444" strokeWidth="2" />
      <rect x="22" y="126" width="104" height="8" rx="3" fill="#b7793f" />
      <path d="M30 108 h26 q-1 17 -13 17 q-12 0 -13 -17z" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="2" /><path d="M62 108 h26 q-1 17 -13 17 q-12 0 -13 -17z" fill="#fff" stroke="#ef4444" strokeWidth="2" /><path d="M64 114 h22" stroke="#ef4444" strokeWidth="3" />
      <rect x="96" y="100" width="22" height="25" rx="4" fill="#fbbf24" stroke="#b45309" strokeWidth="2" /><rect x="98" y="95" width="18" height="7" rx="2" fill="#b45309" />
      {[106, 122].map((x, i) => <g key={x}><path d={`M${x} 134 v24`} stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />{i === 1 ? <rect x={x - 7} y="156" width="14" height="17" rx="3" fill="#94a3b8" /> : <circle cx={x} cy="164" r="8" fill="#94a3b8" />}</g>)}
      <rect y="216" width="292" height="56" fill="#5eead4" stroke="#0d9488" strokeWidth="2.5" /><rect x="-4" y="206" width="298" height="13" rx="4" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
      {[118, 176, 234].map((x) => <g key={x}><rect x={x} y="226" width="50" height="38" rx="4" fill="#99f6e4" stroke="#0d9488" strokeWidth="2" /><circle cx={x + 25} cy="233" r="3" fill="#0d9488" /></g>)}
      <rect x="22" y="220" width="86" height="51" rx="4" fill="#475569" /><rect x="32" y="236" width="66" height="28" rx="4" fill="#fdba74" /><circle cx="38" cy="228" r="3.5" fill="#f87171" /><circle cx="52" cy="228" r="3.5" fill="#fff" /><circle cx="92" cy="228" r="3.5" fill="#fff" />
      <g fill="none" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round">{[50, 66, 82].map((x) => <path key={x} className="pet-sway" style={{ animationDelay: `${-x / 20}s` }} d={`M${x} 168 q-7 -7 0 -14 q7 -7 0 -14`} />)}</g>
      <rect x="34" y="189" width="64" height="16" rx="3" fill="#e8b26a" stroke="#a8702c" strokeWidth="2.5" /><rect x="34" y="175" width="64" height="15" rx="3" fill="#f0c384" stroke="#a8702c" strokeWidth="2.5" /><path d="M36 175 q30 -14 60 0z" fill="#f7d9a8" stroke="#a8702c" strokeWidth="2.5" />
      <rect y="272" width="400" height="68" fill="#fff" />
      {range(24).map((i) => <path key={i} d={`M${(i % 8) * 54 - 16 + (Math.floor(i / 8) % 2) * 27} ${272 + Math.floor(i / 8) * 23} h27 v23 h-27z`} fill="#fcd9bd" />)}
      <rect x="292" y="112" width="84" height="172" rx="12" fill="#fda4af" stroke="#e11d48" strokeWidth="3" /><path d="M292 172 h84" stroke="#e11d48" strokeWidth="3" /><path d="M304 138 v22 M304 184 v34" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <rect x="326" y="186" width="32" height="30" rx="2" fill="#fff" /><path d="M332 206 l8 -10 l6 7 l4 -4 l4 7z" fill="#4ade80" />{heart(342, 146, '#fff')}
    </>
  ),
  study: (
    <>
      <rect width="400" height="340" fill="#d9ead3" />
      <circle cx="200" cy="150" r="66" fill="#fef9c3" stroke="#a8703a" strokeWidth="9" /><path d="M200 86 v128 M136 150 h128" stroke="#a8703a" strokeWidth="5" />
      {[12, 278].map((x, c) => (
        <g key={x}>
          <rect x={x} y="76" width="110" height="196" rx="5" fill="#8a5a2b" stroke="#5f3b17" strokeWidth="3" />
          {range(4).map((r) => (
            <g key={r}>
              <rect x={x + 8} y={84 + r * 46} width="94" height="38" fill="#5f3b17" />
              {range(8).map((i) => {
                const h = 24 + ((i * 7 + r * 5 + c * 3) % 5) * 3
                if (r === 1 && i > 4) return null
                return <rect key={i} x={x + 11 + i * 11} y={122 + r * 46 - h} width="9.5" height={h} rx="1.5" fill={BOOKS[(i * 3 + r * 2 + c) % 7]} />
              })}
            </g>
          ))}
        </g>
      ))}
      <path d="M75 168 v-10 h18 v10z" fill="#f8fafc" /><circle cx="84" cy="150" r="10" fill="#4ade80" /><circle cx="77" cy="146" r="6" fill="#22c55e" /><circle cx="91" cy="145" r="6" fill="#22c55e" />
      <g transform="translate(0 -92)"><path d="M341 260 h26 M354 258 v-6" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" /><circle cx="354" cy="243" r="12" fill="#60a5fa" stroke="#fbbf24" strokeWidth="2.5" /><path d="M347 238 q6 -6 9 0 q-2 6 -6 5z M356 247 l6 -2 l-3 6z" fill="#4ade80" /></g>
      <rect y="268" width="400" height="72" fill="#c98f58" />{range(3).map((i) => <path key={i} d={`M0 ${288 + i * 18} h400`} stroke="#b07840" strokeWidth="2" />)}
      <ellipse cx="200" cy="312" rx="122" ry="24" fill="#b91c1c" /><ellipse cx="200" cy="312" rx="104" ry="18" fill="none" stroke="#fcd34d" strokeWidth="4" />
      {[[26, 296, '#60a5fa'], [30, 284, '#fbbf24'], [22, 272, '#f87171']].map(([x, y, f]) => <g key={y}><rect x={x} y={y} width="58" height="12" rx="3" fill={f} stroke="#5f3b17" strokeWidth="2" /><path d={`M${x + 8} ${y + 6} h30`} stroke="#fff" strokeWidth="3" /></g>)}
      <path d="M352 312 v-88" stroke="#78350f" strokeWidth="6" /><path d="M334 314 h36" stroke="#78350f" strokeWidth="8" strokeLinecap="round" /><path className="pet-twinkle" d="M326 222 h52 l22 78 h-96z" fill="#fef08a" opacity="0.4" /><path d="M338 184 h28 l16 40 h-60z" fill="#f87171" stroke="#b91c1c" strokeWidth="3" strokeLinejoin="round" />
    </>
  ),
  riceterrace: (
    <>
      <rect width="400" height="340" fill="#cdeefd" /><circle cx="82" cy="98" r="26" fill="#fde047" />
      <path d="M-10 190 l70 -74 l50 44 l64 -76 l70 74 l62 -62 l110 100 v40 H-10z" fill="#93c5d8" /><path d="M-10 206 q80 -66 160 -26 q110 -60 260 14 v40 H-10z" fill="#5fae8a" />
      {cloud(300, 98, 0.9)}{cloud(140, 128, 0.8)}
      {range(6).map((i) => (
        <g key={i}>
          <path d={`M-10 ${190 + i * 15 + (i % 2) * 5} q60 ${-26 + i * 3} 120 ${-4 + i} t130 ${2 - i} t180 ${-8 + i * 2} v200 H-10z`} fill={['#fde047', '#bef264', '#facc15', '#a3e635', '#fde047', '#84cc16'][i]} stroke={['#ca9a04', '#65a30d'][i % 2]} strokeWidth="3" />
        </g>
      ))}
      <path d="M306 186 v26 M322 186 v26 M352 186 v26 M366 186 v26" stroke="#7c4a1e" strokeWidth="5" /><rect x="302" y="162" width="70" height="30" rx="2" fill="#c98a53" stroke="#7c4a1e" strokeWidth="2.5" /><rect x="328" y="170" width="16" height="22" fill="#7c4a1e" /><path d="M290 166 l20 -34 h54 l20 34z" fill="#e0b15e" stroke="#92602f" strokeWidth="3" strokeLinejoin="round" /><path d="M314 144 l-5 12 M330 144 l-2 12 M346 144 l2 12 M360 144 l5 12" stroke="#92602f" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M0 268 q200 -20 400 0 v80 H0z" fill="#4ade80" stroke="#16a34a" strokeWidth="3" />
      {[14, 34, 104, 122, 276, 294, 312, 384].map((x, i) => (
        <g key={x} transform={`translate(${x} ${302 + (i % 3) * 8})`}><g className="pet-sway" style={{ animationDelay: `${i * -0.6}s` }}><path d="M0 14 q-2 -26 -10 -36 M0 14 q2 -28 0 -44 M0 14 q4 -24 12 -32" fill="none" stroke="#15803d" strokeWidth="4" strokeLinecap="round" /><path d="M-10 -22 q-9 -2 -10 8 M0 -30 q9 -4 11 6 M12 -18 q9 0 9 9" fill="none" stroke="#eab308" strokeWidth="6" strokeLinecap="round" /></g></g>
      ))}
      <path d="M44 276 v18 M56 278 v16 M82 278 v16 M92 276 v18" stroke="#475569" strokeWidth="8" strokeLinecap="round" /><path d="M36 262 q0 -22 26 -22 h20 q20 0 18 24 q-2 16 -20 16 h-26 q-18 0 -18 -18z" fill="#64748b" stroke="#334155" strokeWidth="2.5" />
      <path d="M100 252 q8 8 4 20" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" /><path d="M24 236 q-16 0 -13 -19 M42 236 q16 0 13 -19" fill="none" stroke="#f1e3c4" strokeWidth="6" strokeLinecap="round" /><ellipse cx="33" cy="248" rx="17" ry="18" fill="#64748b" stroke="#334155" strokeWidth="2.5" /><ellipse cx="32" cy="259" rx="12" ry="8" fill="#cbd5e1" /><circle cx="26" cy="243" r="2.8" fill="#0f172a" /><circle cx="39" cy="243" r="2.8" fill="#0f172a" />
    </>
  ),
  newhome: (
    <>
      <rect width="400" height="340" fill="#fef6e4" />
      <rect x="40" y="82" width="320" height="150" fill="#bfe8ff" /><circle cx="318" cy="112" r="17" fill="#fde047" />{cloud(94, 112, 0.7)}{cloud(262, 104, 0.6)}
      <g fill="#a9c9ee"><rect x="44" y="150" width="30" height="82" /><rect x="106" y="138" width="30" height="94" /><rect x="180" y="130" width="38" height="102" /><rect x="262" y="142" width="30" height="90" /><rect x="326" y="150" width="34" height="82" /></g>
      <g fill="#7fa8dc"><rect x="70" y="128" width="34" height="104" rx="3" /><rect x="138" y="160" width="40" height="72" /><path d="M296 232 v-94 l14 -24 l14 24 v94z" /><rect x="230" y="164" width="36" height="68" /></g>
      {range(24).map((i) => <rect key={i} x={[77, 91, 302, 313][i % 4]} y={138 + Math.floor(i / 4) * 14} width="7" height="8" fill="#fef9c3" />)}
      <path d="M40 220 q30 -12 60 0 t60 0 t60 0 t60 0 t80 0 v14 h-320z" fill="#86d993" />
      <path d="M56 232 l60 -150 h22 l-60 150z M250 232 l60 -150 h12 l-60 150z" fill="#fff" opacity="0.3" />
      <rect x="40" y="82" width="320" height="150" fill="none" stroke="#fff" strokeWidth="9" /><path d="M146 82 v150 M254 82 v150" stroke="#fff" strokeWidth="7" /><rect x="32" y="230" width="336" height="9" rx="3" fill="#e7d9bf" />
      <path d="M10 76 h40 q4 96 -14 176 h-36 v-176z M390 76 h-40 q-4 96 14 176 h36 v-176z" fill="#fcd34d" stroke="#e0a81c" strokeWidth="2.5" /><path d="M20 80 v168 M34 80 q2 90 -5 168 M380 80 v168 M366 80 q-2 90 5 168" stroke="#e0a81c" strokeWidth="2" fill="none" />
      <rect y="260" width="400" height="80" fill="#e9bf8b" />{range(4).map((i) => <path key={i} d={`M0 ${276 + i * 17} h400 M${60 + i * 90} ${259 + i * 17} v17 M${(200 + i * 90) % 400} ${259 + i * 17} v17`} stroke="#d5a368" strokeWidth="2" />)}
      <ellipse cx="200" cy="314" rx="120" ry="21" fill="#a7f3d0" /><ellipse cx="200" cy="314" rx="102" ry="15" fill="#d1fae5" />
      <path d="M18 298 v12 M114 298 v12" stroke="#92602f" strokeWidth="7" strokeLinecap="round" /><rect x="8" y="214" width="118" height="62" rx="16" fill="#fb923c" stroke="#c2410c" strokeWidth="3" /><path d="M67 218 v34" stroke="#c2410c" strokeWidth="2.5" /><rect x="6" y="252" width="122" height="48" rx="13" fill="#fdba74" stroke="#c2410c" strokeWidth="3" /><path d="M8 280 h118" stroke="#c2410c" strokeWidth="2.5" /><rect x="24" y="226" width="34" height="32" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />{heart(41, 242, '#f87171')}
      <rect x="272" y="258" width="64" height="50" rx="3" fill="#dba765" stroke="#97652b" strokeWidth="3" /><path d="M272 258 l-10 -13 h32 l10 13 l8 -13 h32 l-8 13z" fill="#ecc48b" stroke="#97652b" strokeWidth="2.5" strokeLinejoin="round" /><text x="304" y="292" textAnchor="middle" fontSize="23" fontWeight="700" fill="#7c4a1e">新家</text>
      <path d="M348 278 h40 l-6 34 h-28z" fill="#fff" stroke="#94a3b8" strokeWidth="3" strokeLinejoin="round" />
      <g className="pet-sway"><path d="M367 278 q-2 -30 2 -62" stroke="#15803d" strokeWidth="5" fill="none" /><path d="M368 236 q-30 -8 -30 -32 q28 4 30 32z M368 250 q28 -6 32 -30 q-28 0 -32 30z M368 270 q-28 0 -34 -22 q28 -4 34 22z M369 218 q-14 -20 2 -40 q16 20 -2 40z" fill="#22c55e" stroke="#15803d" strokeWidth="2.5" strokeLinejoin="round" /></g>
    </>
  ),
  halong: (
    <>
      <rect width="400" height="340" fill="#fde2c8" /><rect width="400" height="110" fill="#fbcfb5" opacity="0.6" />
      <circle cx="146" cy="110" r="27" fill="#fb923c" />{cloud(228, 90, 0.9, '#fff3e6')}
      <path d="M40 190 q4 -54 24 -58 q18 4 22 26 q8 -30 26 -26 q18 6 22 58z M196 190 q2 -40 20 -44 q16 0 22 22 q10 -30 30 -22 q16 10 18 44z" fill="#a3c4bd" />
      <rect y="186" width="400" height="90" fill="#3fbfb4" /><path d="M118 196 h56 M126 206 h40 M134 216 h24" stroke="#fdba74" strokeWidth="4" strokeLinecap="round" />
      <path d="M-20 214 q-4 -92 16 -114 q26 -20 42 10 q8 20 8 40 q18 -20 32 0 q12 22 14 64z" fill="#5a9a77" /><path d="M-10 118 q14 -24 32 -10 q14 16 8 26 q-12 -12 -20 2 q-12 -8 -20 -2z M50 158 q12 -14 22 2 q4 12 0 14 q-10 -8 -20 0z" fill="#86cf8e" /><path d="M16 150 v40 M34 164 v30 M2 160 v36 M68 184 v20" stroke="#437a5d" strokeWidth="4" strokeLinecap="round" />
      <path d="M350 206 q-2 -80 20 -98 q26 -10 40 14 v84z" fill="#5a9a77" /><path d="M358 134 q8 -28 26 -24 q14 6 16 18 v14 q-12 -10 -20 2 q-10 -10 -22 -10z" fill="#86cf8e" /><path d="M374 156 v32 M390 150 v40" stroke="#437a5d" strokeWidth="4" strokeLinecap="round" />
      <path className="pet-drift" d="M-40 226 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#a7ebe2" strokeWidth="4" />
      <g transform="translate(-6 0)"><g className="pet-sway">
        <path d="M306 224 v-96 M340 224 v-76 M278 224 v-60" stroke="#6b3f1a" strokeWidth="5" strokeLinecap="round" />
        <path d="M309 128 q34 24 26 80 h-34 q12 -40 8 -80z" fill="#d9532c" stroke="#9a3412" strokeWidth="2.5" strokeLinejoin="round" /><path d="M343 150 q26 18 20 58 h-26 q10 -28 6 -58z" fill="#e9703f" stroke="#9a3412" strokeWidth="2.5" strokeLinejoin="round" /><path d="M280 162 q18 14 14 46 h-22 q10 -22 8 -46z" fill="#e9703f" stroke="#9a3412" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M312 150 q12 4 19 4 M312 170 q14 4 24 3 M309 190 q16 4 27 2 M346 172 q8 3 14 2 M344 190 q10 3 19 1 M281 182 q7 3 12 2" stroke="#9a3412" strokeWidth="2" fill="none" />
        <rect x="282" y="210" width="66" height="16" rx="3" fill="#f2c37e" stroke="#7c4a1e" strokeWidth="2.5" />{range(5).map((i) => <rect key={i} x={288 + i * 12} y="214" width="7" height="7" rx="1" fill="#7c4a1e" />)}
        <path d="M258 222 q8 6 18 6 h76 q14 0 22 -10 q-2 32 -24 36 h-66 q-20 -4 -26 -32z" fill="#a4632b" stroke="#6b3f1a" strokeWidth="3" strokeLinejoin="round" /><path d="M264 238 q50 8 100 -2" stroke="#fde68a" strokeWidth="3" fill="none" /><path d="M306 128 l-15 -4 l15 -7z" fill="#ef4444" />
      </g></g>
      <g className="pet-sway" fill="none" stroke="#7c6a5d" strokeWidth="3" strokeLinecap="round"><path d="M84 106 q7 -8 12 0 q6 -8 12 0" /><path d="M58 92 q5 -6 9 0 q5 -6 9 0" /></g>
      <rect y="272" width="400" height="68" fill="#d9a066" /><rect y="266" width="400" height="11" rx="2" fill="#efc08a" stroke="#a8702c" strokeWidth="2" />
      {range(3).map((i) => <path key={i} d={`M0 ${290 + i * 18} h400 M${50 + i * 110} ${276 + i * 17} v16 M${250 + i * 40} ${276 + i * 17} v16`} stroke="#b57f42" strokeWidth="2.5" />)}
      {[26, 386].map((x) => <g key={x}><rect x={x - 10} y="238" width="20" height="68" rx="5" fill="#a4632b" stroke="#6b3f1a" strokeWidth="3" /><path d={`M${x - 11} 256 h22 M${x - 11} 263 h22`} stroke="#fef3c7" strokeWidth="4" /></g>)}
    </>
  ),
  greatwall: (
    <>
      <rect width="400" height="340" fill="#bfe6fb" /><circle cx="272" cy="94" r="24" fill="#fde047" />{cloud(142, 92, 0.9)}{cloud(246, 112, 0.8)}
      <path d="M-10 186 l66 -62 l48 40 l70 -58 l70 56 l54 -44 l110 74 v80 H-10z" fill="#a7cfc4" />
      <path d="M-10 224 q50 -76 104 -52 q44 40 84 20 q44 -36 90 -10 q60 10 142 -34 v130 H-10z" fill="#6dbb74" /><path d="M-10 250 q90 -44 180 -18 q110 -26 240 -22 v80 H-10z" fill="#4fa35d" />
      <path d="M74 166 q30 0 50 26 q30 24 66 4 q40 -26 76 -6 q28 8 70 -28" fill="none" stroke="#a88a63" strokeWidth="17" /><path d="M74 166 q30 0 50 26 q30 24 66 4 q40 -26 76 -6 q28 8 70 -28" fill="none" stroke="#e6cfa4" strokeWidth="11" /><path d="M74 158 q32 0 54 26 q28 22 62 4 q40 -26 78 -6 q26 8 66 -28" fill="none" stroke="#a88a63" strokeWidth="5" strokeDasharray="7 6" />
      {[[36, 116, 66, 72], [308, 102, 72, 78]].map(([x, y, w, h]) => (
        <g key={x}>
          <path d={`M${x} ${y + h} l5 ${-h} h${w - 10} l5 ${h}z`} fill="#dcc295" stroke="#947549" strokeWidth="3" strokeLinejoin="round" />
          <path d={`M${x - 4} ${y + 6} v-15 h12 v7 h11 v-7 h12 v7 h${w - 58} v-7 h11 v7 h12 v-7 h${12} v15z`} fill="#e9d5ad" stroke="#947549" strokeWidth="2.5" strokeLinejoin="round" />
          {[0.27, 0.73].map((k) => <path key={k} d={`M${x + w * k - 8} ${y + 36} v-9 a8 8 0 0 1 16 0 v9z`} fill="#6d5330" />)}
          <path d={`M${x + 8} ${y + 48} h12 M${x + 30} ${y + 56} h14 M${x + w - 20} ${y + 48} h10 M${x + 10} ${y + 64} h10`} stroke="#b59a6b" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <path d="M344 93 v-32" stroke="#7c4a1e" strokeWidth="4" /><path className="pet-sway" d="M345 62 q14 -7 26 0 v17 q-12 -7 -26 0z" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
      {[[16, 238], [122, 232], [276, 226], [384, 224]].map(([x, y]) => <g key={x}><path d={`M${x} ${y + 16} v-14`} stroke="#7c4a1e" strokeWidth="5" /><path d={`M${x - 17} ${y + 6} l17 -32 l17 32z`} fill="#2f7d4a" /></g>)}
      <path d="M0 278 v-32 h34 v14 h22 v-14 h38 v14 h22 v-14 h38 v14 h22 v-14 h48 v14 h22 v-14 h38 v14 h22 v-14 h38 v14 h22 v-14 h34 v32z" fill="#e6cfa4" stroke="#947549" strokeWidth="3" strokeLinejoin="round" />
      <rect y="276" width="400" height="64" fill="#d3b784" />
      {range(4).map((r) => <path key={r} d={`M0 ${276 + r * 17} h400 ${range(7).map((i) => `M${i * 64 + (r % 2) * 32} ${276 + r * 17} v17`).join(' ')}`} stroke="#ad8f5e" strokeWidth="2.5" fill="none" />)}
    </>
  ),
  newyear: (
    <>
      <rect width="400" height="340" fill="#4c1d6b" /><rect y="150" width="400" height="120" fill="#86246b" />
      {[[92, 104, '#fde047'], [306, 98, '#f9a8d4'], [200, 128, '#7dd3fc']].map(([x, y, c], n) => (
        <g key={x} className="pet-twinkle" style={{ animationDelay: `${n * -0.9}s` }}>
          {range(12).map((i) => { const a = i * 0.5236; return <g key={i}><path d={`M${x + 9 * Math.cos(a)} ${y + 9 * Math.sin(a)} L${x + 24 * Math.cos(a)} ${y + 24 * Math.sin(a)}`} stroke={c} strokeWidth="3.5" strokeLinecap="round" /><circle cx={x + 32 * Math.cos(a)} cy={y + 32 * Math.sin(a)} r="2.6" fill="#fff" /></g> })}
        </g>
      ))}
      <g fill="#6b1d5e"><rect x="118" y="190" width="164" height="80" />{roof(160, 194, 50, 24, '#5b1650', '#4a1041')}{roof(240, 194, 50, 24, '#5b1650', '#4a1041')}</g>
      {range(8).map((i) => <rect key={i} className="pet-twinkle" style={{ animationDelay: `${i * -0.4}s` }} x={130 + i * 18.5} y="206" width="10" height="13" rx="1" fill="#fcd34d" />)}
      {[[-18, 1], [418, -1]].map(([x, d]) => (
        <g key={x} transform={`translate(${x} 0) scale(${d} 1)`}>
          <rect x="6" y="160" width="124" height="116" fill="#b45309" /><rect x="14" y="196" width="108" height="80" fill="#fcd34d" />
          <path d="M46 196 v80 M68 196 v80 M90 196 v80 M46 212 h44 M46 230 h44" stroke="#b45309" strokeWidth="3" />
          <rect x="24" y="190" width="14" height="86" fill="#dc2626" /><rect x="98" y="190" width="14" height="86" fill="#dc2626" /><path d="M31 204 v3 M31 218 v3 M31 232 v3 M31 246 v3 M31 260 v3 M105 204 v3 M105 218 v3 M105 232 v3 M105 246 v3 M105 260 v3" stroke="#fde047" strokeWidth="6" strokeLinecap="round" />
          {roof(68, 192, 84, 36, '#dc2626', '#7f1d1d')}{range(6).map((i) => <path key={i} d={`M${38 + i * 12} 162 l${(i - 2.5) * 3} 22`} stroke="#7f1d1d" strokeWidth="2.5" />)}<rect x="24" y="149" width="88" height="10" rx="4" fill="#facc15" stroke="#a16207" strokeWidth="2" />
        </g>
      ))}
      {[[50, '福'], [350, '春']].map(([x, c]) => <g key={x}><path d={`M${x} 200 l23 23 l-23 23 l-23 -23z`} fill="#dc2626" stroke="#fde047" strokeWidth="3" /><text x={x} y="232" textAnchor="middle" fontSize="25" fontWeight="700" fill="#fde047">{c}</text></g>)}
      <path d="M0 78 q100 36 200 8 q100 28 200 -8" fill="none" stroke="#facc15" strokeWidth="3" />
      {lantern(40, 122, 0.9)}{lantern(100, 130, 0.9)}{lantern(152, 122, 0.8)}{lantern(248, 122, 0.8)}{lantern(300, 130, 0.9)}{lantern(360, 122, 0.9)}
      <path d="M0 270 h400 v70 H0z" fill="#c2413b" /><path d="M0 270 h400" stroke="#facc15" strokeWidth="5" />
      {range(24).map((i) => <ellipse key={i} cx={(i % 8) * 56 + (Math.floor(i / 8) % 2) * 28} cy={287 + Math.floor(i / 8) * 20} rx="19" ry="6" fill="#d95f52" />)}
      {[106, 294].map((x) => <g key={x}><path d={`M${x} 196 v66`} stroke="#fde047" strokeWidth="3" />{range(5).map((i) => <g key={i}><rect x={x - 12} y={204 + i * 12} width="11" height="8" rx="2" fill="#ef4444" stroke="#fde047" strokeWidth="1.5" /><rect x={x + 1} y={204 + i * 12} width="11" height="8" rx="2" fill="#ef4444" stroke="#fde047" strokeWidth="1.5" /></g>)}</g>)}
      {[40, 360].map((x) => <g key={x}><path d={`M${x - 20} 288 h40 l-6 30 h-28z`} fill="#2563eb" stroke="#1e3a8a" strokeWidth="3" strokeLinejoin="round" /><circle cx={x} cy="272" r="24" fill="#16a34a" />{[[-14, -6], [4, -16], [14, 0], [-4, 4], [-18, 8], [8, 14]].map(([a, b]) => <circle key={a} cx={x + a} cy={272 + b} r="6.5" fill="#fb923c" stroke="#ea580c" strokeWidth="1.5" />)}</g>)}
    </>
  ),
  moonland: (
    <>
      <rect width="400" height="340" fill="#1e1b4b" /><path d="M0 200 q120 -90 230 -60 q100 10 170 -70 v130 q-100 60 -200 40 q-120 -10 -200 40z" fill="#312e81" />
      {range(34).map((i) => <circle key={i} className="pet-twinkle" cx={(i * 97 + 13) % 400} cy={(i * 53) % 240} r={1.4 + (i % 3) * 0.7} fill={i % 4 ? '#fff' : '#fde68a'} style={{ animationDelay: `${-i * 0.3}s` }} />)}
      <circle cx="84" cy="132" r="54" fill="#60a5fa" opacity="0.22" /><circle cx="84" cy="132" r="45" fill="#38bdf8" stroke="#0369a1" strokeWidth="3" />
      <path d="M52 104 q16 -18 36 -14 q8 8 -4 14 q-2 12 -14 12 q-4 14 -14 6 q-10 -6 -4 -18z M96 122 q18 -8 28 4 q4 16 -8 26 q-12 6 -14 -8 q-14 -8 -6 -22z M60 150 q14 -4 18 8 q-4 12 -10 10 q-10 -8 -8 -18z" fill="#4ade80" /><path d="M48 132 q12 -7 24 0 M92 164 q10 -6 20 -2 M90 108 q12 -7 22 0" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.9" />
      <g className="pet-sway"><circle cx="290" cy="98" r="16" fill="#fdba74" stroke="#c2410c" strokeWidth="2.5" /><path d="M277 93 h25 M276 102 h27" stroke="#fb923c" strokeWidth="3" /><path d="M275 104 q-20 11 -11 14 q14 2 42 -13 q22 -14 13 -17 q-6 -2 -14 3" fill="none" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" /></g>
      <g className="pet-drift"><path d="M176 96 l-34 -14" stroke="#fef9c3" strokeWidth="4" strokeLinecap="round" opacity="0.7" /><path d="M180 90 l3 6 l7 1 l-5 5 l1 7 l-6 -4 l-6 4 l1 -7 l-5 -5 l7 -1z" fill="#fde047" /></g>
      <path d="M-10 250 q40 -28 90 -10 q60 -22 120 0 q80 -26 220 -2 v60 H-10z" fill="#a5a8c9" /><path d="M0 264 q200 -28 400 0 v80 H0z" fill="#d5d8ee" />
      {[[56, 290, 30, 9], [120, 322, 24, 7], [268, 326, 26, 7], [218, 268, 18, 5], [376, 300, 20, 7]].map(([x, y, a, b]) => <g key={x}><ellipse cx={x} cy={y} rx={a} ry={b} fill="#a5a8c9" /><ellipse cx={x} cy={y + 3} rx={a - 6} ry={b - 3} fill="#bdc0dc" /></g>)}
      <path className="pet-twinkle" d="M322 270 q-4 24 14 34 q18 -10 14 -34z" fill="#fb923c" />
      <path d="M312 230 l-20 26 v26 l22 -14z M360 230 l20 26 v26 l-22 -14z" fill="#f87171" stroke="#b91c1c" strokeWidth="3" strokeLinejoin="round" /><path d="M336 148 q32 34 26 92 l-8 30 h-36 l-8 -30 q-6 -58 26 -92z" fill="#fff" stroke="#94a3b8" strokeWidth="3" strokeLinejoin="round" /><path d="M336 148 q16 16 22 40 q-22 8 -44 0 q6 -24 22 -40z" fill="#f87171" stroke="#b91c1c" strokeWidth="3" strokeLinejoin="round" /><circle cx="336" cy="213" r="13" fill="#7dd3fc" stroke="#475569" strokeWidth="4" /><path d="M329 211 q3 -6 8 -6" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" /><path d="M312 246 h48" stroke="#f87171" strokeWidth="6" />
      <path d="M38 288 v-74" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" /><path className="pet-sway" d="M40 214 q18 -8 32 0 q10 5 20 0 v32 q-12 5 -22 0 q-14 -7 -30 0z" fill="#f472b6" stroke="#be185d" strokeWidth="2.5" strokeLinejoin="round" />{heart(65, 229, '#fff')}
    </>
  ),
  dragonpalace: (
    <>
      <rect width="400" height="340" fill="#0e7fb0" /><path d="M0 0 h400 v120 q-200 50 -400 0z" fill="#1c9bcb" />
      <path className="pet-sway" d="M50 0 h40 l-50 270 h-80z M160 0 h30 l10 270 h-80z M250 0 h36 l70 270 h-86z" fill="#e0fbff" opacity="0.14" />
      <path d="M0 250 q40 -60 90 -30 q110 -40 220 0 q50 -30 90 20 v40 H0z" fill="#0a6590" />
      {/* Cung dien giua, hai canh mai vuon ra ngoai than gau */}
      <rect x="112" y="186" width="176" height="84" fill="#e5484d" /><rect x="138" y="128" width="124" height="34" fill="#e5484d" />
      {[118, 144, 246, 272].map((x) => <rect key={x} x={x} y="186" width="10" height="84" fill="#fcd34d" />)}{range(7).map((i) => <rect key={i} className="pet-twinkle" style={{ animationDelay: `${i * -0.4}s` }} x={145 + i * 16.5} y="136" width="10" height="17" rx="4" fill="#fef08a" />)}
      {roof(200, 190, 122, 34, '#fbbf24', '#b45309')}{roof(200, 134, 88, 36, '#fbbf24', '#b45309')}
      {range(9).map((i) => <path key={i} d={`M${152 + i * 12} 160 l${(i - 4) * 5} 22`} stroke="#d98a0b" strokeWidth="2.5" strokeLinecap="round" />)}
      <circle className="pet-twinkle" cx="200" cy="90" r="9" fill="#fff" stroke="#fbcfe8" strokeWidth="3" />
      {/* Hai cot do, rong vang quan cot ben phai */}
      {['#8f3f07', '#d99a1c'].map((c, i) => <path key={c} d="M370 246 q12 -10 -6 -14 l-32 -4 q-20 -6 -6 -14 M370 200 q12 -10 -6 -14 l-32 -4 q-20 -6 -6 -14" stroke={c} strokeWidth={i ? 15 : 21} fill="none" strokeLinecap="round" />)}
      {[42, 334].map((x) => <g key={x}><rect x={x} y="104" width="28" height="172" fill="#dc2626" stroke="#7f1d1d" strokeWidth="3" /><rect x={x - 7} y="96" width="42" height="14" rx="4" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" /><rect x={x - 8} y="266" width="44" height="16" rx="5" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" /></g>)}
      {lantern(56, 144, 0.8, '龙')}
      <g strokeLinecap="round" fill="none">
        {['#b45309', '#fcd34d'].map((c, i) => <path key={c} d="M322 260 q28 6 48 -14 M326 214 q26 6 44 -14 M326 168 q22 4 34 -10" stroke={c} strokeWidth={i ? 15 : 21} />)}
        <path d="M332 262 l0 -9 M346 260 l-3 -9 M360 253 l-6 -7 M336 216 l0 -9 M349 213 l-3 -9 M361 206 l-6 -7" stroke="#ea580c" strokeWidth="4" />
        <path d="M322 262 q-14 2 -18 -12" stroke="#b45309" strokeWidth="12" /><path d="M322 262 q-14 2 -18 -12" stroke="#fcd34d" strokeWidth="6" />
      </g>
      <path d="M304 254 q-18 -8 -10 -24 q4 8 9 6 q0 -10 9 -12 q0 18 -8 30z" fill="#ef4444" stroke="#991b1b" strokeWidth="2" strokeLinejoin="round" />
      <path d="M370 124 q22 0 20 18 q10 6 0 16 q4 12 -14 16 l-20 -14z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M344 126 q-6 -18 -18 -20 M336 114 l3 -10 M362 124 q0 -18 12 -24 M365 112 l-6 -10" fill="none" stroke="#fef3c7" strokeWidth="5" strokeLinecap="round" />
      <path d="M340 126 q16 -9 32 1 q14 16 2 36 q-12 12 -28 8 q-26 4 -32 -10 q-2 -14 16 -16 q-2 -12 10 -19z" fill="#fcd34d" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
      <path d="M318 163 q14 7 30 1" stroke="#b45309" strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="320" cy="152" r="2.2" fill="#b45309" /><circle cx="330" cy="150" r="2.2" fill="#b45309" /><circle cx="347" cy="140" r="7.5" fill="#fff" /><circle cx="345" cy="140" r="4.2" fill="#1f2937" /><circle cx="343.5" cy="138" r="1.4" fill="#fff" /><circle cx="361" cy="155" r="5" fill="#fb923c" opacity="0.7" />
      <path className="pet-sway" d="M314 157 q-16 -2 -18 12 M320 168 q-8 6 -4 16" stroke="#fef3c7" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M0 274 q200 -20 400 0 v70 H0z" fill="#fbe3b0" /><path d="M20 300 q20 -7 40 0 M300 318 q20 -7 40 0 M150 330 q20 -6 40 0" stroke="#e8c27c" strokeWidth="4" strokeLinecap="round" fill="none" />
      <g className="pet-sway" fill="none" strokeLinecap="round"><path d="M22 296 v-56 M22 276 q-18 -4 -18 -24 M22 264 q18 -4 18 -22 M4 252 v-10 M40 246 v-12" stroke="#f472b6" strokeWidth="10" /><path d="M388 300 v-44 M388 282 q-16 -2 -18 -18" stroke="#fb7185" strokeWidth="10" /></g>
      {[[82, 292], [100, 300], [312, 304]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}><path className="pet-sway" style={{ animationDelay: `${i * -1.2}s` }} d="M0 0 q-12 -14 0 -28 t0 -28" fill="none" stroke="#34d399" strokeWidth="8" strokeLinecap="round" /></g>)}
      <path d="M36 312 q-4 -26 20 -28 q24 2 20 28z" fill="#f9a8d4" stroke="#be185d" strokeWidth="2.5" strokeLinejoin="round" /><path d="M56 286 v22 M46 290 l4 18 M66 290 l-4 18" stroke="#be185d" strokeWidth="2" /><path d="M32 310 h48 q-4 16 -24 16 q-20 0 -24 -16z" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.5" strokeLinejoin="round" /><circle className="pet-twinkle" cx="56" cy="309" r="8" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
      {fish(94, 200, '#fb923c', '#c2410c', 1, 0)}{fish(292, 118, '#f9a8d4', '#be185d', -1, -4)}{fish(110, 104, '#fde047', '#a16207', 1, -6)}
      {range(12).map((i) => <circle key={i} className="pet-twinkle" style={{ animationDelay: `${i * -0.5}s` }} cx={[20, 88, 302, 388, 104, 26][i % 6] + (i > 5 ? 6 : 0)} cy={[96, 118, 222, 92, 150, 200, 214, 178, 238, 216, 232, 122][i]} r={3 + (i % 3) * 1.6} fill="#e0fbff" fillOpacity="0.35" stroke="#fff" strokeWidth="1.5" />)}
    </>
  )
}
