// Dot khung canh thu hai, khung 400 x 340. Gau dung giua (x 130 den 270) nen canh dep de hai ben va phia tren.
import { butterfly, cloud, flower, heart, lantern, range, roof } from './rooms'

const stars = (n, h = 130) => range(n).map((i) => <circle key={`s${i}`} className="pet-twinkle" cx={(i * 83 + 17) % 400} cy={(i * 37 + 9) % h} r={i % 4 ? 1.7 : 2.6} fill="#fff" style={{ animationDelay: `${-i * 0.3}s` }} />)
// Vat roi cham tu tren xuong: la do, canh hoa, tuyet
const falling = (n, color, r = 4) => range(n).map((i) => <ellipse key={`p${i}`} className="pet-snow" cx={(i * 71 + 8) % 390} cy={-12} rx={r} ry={r * 0.6} fill={color} style={{ animationDelay: `${-i * 1.13}s` }} />)
const tree = (x, y, k, colors) => (
  <g key={`w${x}`} transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M-7 0 q3 -40 -2 -70 l12 0 q-3 34 5 70z M0 -50 l-24 -22 M2 -46 l26 -22" fill="#7c4a1e" stroke="#7c4a1e" strokeWidth="5" strokeLinecap="round" />
    {[[-30, -82, 26], [30, -80, 27], [0, -104, 34], [-2, -76, 24], [-46, -66, 16], [46, -64, 17]].map(([a, b, r], i) => <circle key={a} cx={a} cy={b} r={r} fill={colors[i % colors.length]} />)}
  </g>
)

export const MORE_SCENES = {
  train: (
    <>
      <rect width="400" height="340" fill="#fde9c9" />
      <rect x="20" y="40" width="360" height="170" rx="22" fill="#bae6fd" stroke="#b45309" strokeWidth="9" />
      <svg x="25" y="45" width="350" height="160" viewBox="25 45 350 160">
        <circle cx="320" cy="82" r="18" fill="#fde047" />{cloud(90, 86, 0.8)}{cloud(236, 74, 0.7)}
        <path d="M0 170 l70 -70 l54 48 l60 -62 l76 66 l50 -40 l90 60 v60 H0z" fill="#93c5a4" /><path d="M0 180 q100 -30 200 -6 q100 -26 200 0 v50 H0z" fill="#4ade80" />
        <g className="pet-drift">{[48, 96, 300, 346].map((x) => <g key={x}><path d={`M${x} 200 v-18`} stroke="#7c4a1e" strokeWidth="4" /><circle cx={x} cy="174" r="14" fill="#16a34a" /></g>)}</g>
      </svg>
      <path d="M200 42 v166" stroke="#b45309" strokeWidth="8" />
      <path d="M20 42 q22 60 -2 128 h34 q-4 -70 26 -128z M380 42 q-22 60 2 128 h-34 q4 -70 -26 -128z" fill="#f87171" stroke="#b91c1c" strokeWidth="3" />
      <rect y="226" width="400" height="114" fill="#c98b52" /><path d="M0 226 h400" stroke="#92400e" strokeWidth="6" />
      {[-34, 318].map((x) => <g key={x}><rect x={x} y="176" width="116" height="104" rx="18" fill="#2563eb" stroke="#1e3a8a" strokeWidth="4" /><rect x={x + 18} y="184" width="80" height="26" rx="10" fill="#fff" /><rect x={x - 4} y="262" width="124" height="34" rx="12" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="4" /></g>)}
      <path d="M0 306 h400" stroke="#a86b38" strokeWidth="4" />
    </>
  ),
  autumn: (
    <>
      <rect width="400" height="340" fill="#ffedd5" /><circle cx="306" cy="66" r="28" fill="#fdba74" />{cloud(120, 60, 0.8, '#fff7ed')}
      <path d="M0 200 q90 -70 190 -20 q100 -60 210 0 v140 H0z" fill="#fdba74" /><path d="M0 230 q110 -40 210 -8 q100 -30 190 6 v120 H0z" fill="#fb923c" />
      {tree(50, 270, 1.25, ['#dc2626', '#f97316', '#ef4444'])}{tree(352, 268, 1.3, ['#f59e0b', '#ea580c', '#fbbf24'])}{tree(268, 226, 0.6, ['#ef4444', '#f97316', '#dc2626'])}{tree(132, 226, 0.55, ['#fbbf24', '#f59e0b', '#f97316'])}
      <path d="M0 262 q200 -20 400 0 v80 H0z" fill="#d97706" />
      {range(28).map((i) => <ellipse key={i} rx="7" ry="3.5" fill={['#dc2626', '#fbbf24', '#fb923c'][i % 3]} transform={`translate(${(i * 149) % 397} ${272 + ((i * 37) % 61)}) rotate(${((i * 53) % 90) - 45})`} />)}
      {falling(9, '#dc2626', 5)}
      <g strokeLinejoin="round" strokeWidth="2.5" stroke="#7f1d1d"><path d="M332 306 v-14 h12 v14z" fill="#fef3c7" /><path d="M322 294 q16 -26 32 0z" fill="#ef4444" /></g><circle cx="332" cy="288" r="2.5" fill="#fff" /><circle cx="343" cy="286" r="2.5" fill="#fff" />
    </>
  ),
  sakura: (
    <>
      <rect width="400" height="340" fill="#dbeafe" />{cloud(200, 54, 0.9)}{cloud(312, 100, 0.7)}
      <path d="M96 226 L200 96 L304 226z" fill="#93b4e0" /><path d="M160 146 L200 96 L240 146 l-14 -6 l-12 12 l-14 -10 l-14 10 l-12 -12z" fill="#fff" />
      <path d="M0 222 q200 -26 400 0 v120 H0z" fill="#86efac" /><path d="M0 252 q200 -14 400 0 v90 H0z" fill="#4ade80" />
      {tree(38, 276, 1.5, ['#fbcfe8', '#f9a8d4', '#fce7f3'])}{tree(366, 276, 1.5, ['#f9a8d4', '#fbcfe8', '#fce7f3'])}
      <path d="M18 306 l22 -26 h84 l-14 26z" fill="#fff" stroke="#fda4af" strokeWidth="3" strokeLinejoin="round" /><path d="M38 296 h70 M50 286 h66" stroke="#fda4af" strokeWidth="4" />
      <rect x="54" y="276" width="26" height="16" rx="4" fill="#dc2626" stroke="#7f1d1d" strokeWidth="2.5" /><circle cx="94" cy="289" r="5" fill="#fff" stroke="#f472b6" strokeWidth="2.5" /><circle cx="103" cy="289" r="5" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2.5" />
      {range(20).map((i) => <ellipse key={i} cx={(i * 59) % 400} cy={262 + ((i * 31) % 70)} rx="4" ry="2.4" fill="#fbcfe8" />)}
      {falling(12, '#f9a8d4')}
    </>
  ),
  camping: (
    <>
      <rect width="400" height="340" fill="#1e1b4b" /><circle cx="316" cy="56" r="22" fill="#fef9c3" /><circle cx="307" cy="50" r="20" fill="#1e1b4b" />{stars(34, 160)}
      <path d="M0 210 l80 -76 l60 54 l70 -80 l90 84 l50 -40 l60 50 v120 H0z" fill="#312e81" />
      {[16, 128, 270, 392].map((x, i) => <path key={x} d={`M${x} ${150 + (i % 2) * 18} l30 96 h-60z`} fill="#14532d" />)}
      <path d="M0 246 q200 -20 400 0 v100 H0z" fill="#166534" />
      <g strokeLinejoin="round" strokeWidth="3" stroke="#9a3412"><path d="M10 286 L66 182 L128 286z" fill="#fb923c" /><path d="M66 182 L48 286 h38z" fill="#fef08a" /><path d="M66 182 L48 286 h10z M66 182 L86 286 h-10z" fill="#fdba74" /></g>
      <circle cx="342" cy="270" r="56" fill="#f97316" opacity="0.22" />
      <path d="M318 294 l48 -14 M318 280 l48 14" stroke="#7c4a1e" strokeWidth="9" strokeLinecap="round" />
      <g className="pet-chew"><path d="M342 220 q26 30 14 56 q-14 12 -28 0 q-14 -20 4 -34 q2 10 6 10 q8 -12 4 -32z" fill="#f97316" /><path d="M342 248 q14 16 6 28 q-8 6 -14 0 q-6 -12 8 -28z" fill="#fde047" /></g>
      {range(7).map((i) => <circle key={i} className="pet-twinkle" cx={[20, 110, 150, 250, 290, 380, 200][i]} cy={[222, 232, 206, 212, 236, 214, 192][i]} r="3" fill="#bef264" style={{ animationDelay: `${-i * 0.5}s` }} />)}
    </>
  ),
  nightmarket: (
    <>
      <rect width="400" height="340" fill="#1e293b" />{stars(16, 60)}
      <g fill="#334155"><rect x="0" y="70" width="70" height="160" /><rect x="76" y="100" width="60" height="130" /><rect x="262" y="90" width="62" height="140" /><rect x="330" y="60" width="70" height="170" /></g>
      {range(18).map((i) => <rect key={i} x={[12, 40, 88, 112, 274, 300, 342, 372][i % 8]} y={84 + ((i * 41) % 90)} width="10" height="12" fill="#fde68a" opacity="0.8" />)}
      <path d="M0 42 q100 40 200 6 q100 34 200 -6" fill="none" stroke="#64748b" strokeWidth="2.5" />
      {[[40, 78, '面'], [116, 82, '茶'], [284, 82, '包'], [360, 78, '鱼']].map(([x, y, c]) => lantern(x, y, 0.85, c))}
      {range(9).map((i) => <circle key={`d${i}`} className="pet-twinkle" cx={18 + i * 45} cy={i % 2 ? 58 : 52} r="4" fill={['#fde047', '#f472b6', '#5eead4'][i % 3]} style={{ animationDelay: `${-i * 0.4}s` }} />)}
      <rect y="236" width="400" height="104" fill="#475569" /><path d="M0 270 h400 M0 306 h400" stroke="#64748b" strokeWidth="3" />
      {[[0, '#ef4444', '小吃'], [272, '#0d9488', '奶茶']].map(([x, c, t]) => (
        <g key={x} strokeLinejoin="round">
          <rect x={x + 8} y="160" width="112" height="110" fill="#fef3c7" stroke="#78350f" strokeWidth="3" /><rect x={x} y="216" width="128" height="62" fill={c} stroke="#1f2937" strokeWidth="3" />
          {range(6).map((i) => <path key={i} d={`M${x - 4 + i * 22.7} 146 h22.7 v26 q-11 14 -22.7 0z`} fill={i % 2 ? '#fff' : c} stroke="#1f2937" strokeWidth="2" />)}
          <text x={x + 64} y="256" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff">{t}</text>
        </g>
      ))}
      <g><path d="M28 214 v-22 M52 214 v-22 M76 214 v-22" stroke="#a16207" strokeWidth="3" />{[28, 52, 76].map((x) => <g key={x} fill="#c2410c"><circle cx={x} cy="194" r="6" /><circle cx={x} cy="205" r="6" /></g>)}</g>
      {[296, 322, 348].map((x, i) => <path key={x} d={`M${x} 190 h18 l-3 25 h-12z`} fill={['#f9a8d4', '#d6a45c', '#86efac'][i]} stroke="#1f2937" strokeWidth="2" />)}
      {[24, 60, 96].map((x) => <path key={x} className="pet-drift" d={`M${x} 184 q-7 -10 0 -18 q6 -8 0 -16`} fill="none" stroke="#fff" strokeWidth="3" opacity="0.4" strokeLinecap="round" />)}
    </>
  ),
  desert: (
    <>
      <rect width="400" height="340" fill="#fed7aa" /><circle cx="86" cy="78" r="34" fill="#fef08a" />
      <path d="M0 214 q80 -76 160 -20 q90 -84 240 6 v140 H0z" fill="#f5b562" /><path d="M160 194 q30 -30 74 -36 q-24 40 20 66 q-60 -4 -94 -30z" fill="#e59a41" />
      <path d="M0 250 q120 -50 230 -10 q90 -30 170 0 v110 H0z" fill="#eaa14b" /><path d="M0 286 q160 -40 400 -6 v66 H0z" fill="#fbc77d" />
      <g fill="#a3713c" stroke="#7c4a1e" strokeWidth="2.5" strokeLinejoin="round"><path d="M296 176 h84 v44 h-84z" fill="#d6a45c" /><path d="M306 176 v-22 h64 v22z" fill="#c98b45" /><path d="M318 154 v-18 h40 v18z" fill="#d6a45c" />{roof(338, 138, 34, 20, '#92400e', '#5b2a0a')}<path d="M330 220 v-20 a8 8 0 0 1 16 0 v20z" fill="#5b2a0a" /></g>
      {[[22, 236, 1], [78, 244, 0.85]].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`} fill="#b87333" stroke="#7c4a1e" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M6 44 v-24 h6 v24z M20 44 v-22 h6 v22z M36 44 v-22 h6 v22z M46 44 v-24 h6 v24z" /><path d="M2 22 q0 -14 10 -14 q6 -16 13 0 q8 -15 14 0 q14 -1 13 -20 q-1 -8 8 -8 q10 0 9 7 q-3 4 -10 3 q2 34 -16 34 h-34 q-7 0 -7 -2z" />
          <path d="M20 8 h12 v14 h-12z" fill="#ef4444" /><circle cx="59" cy="-15" r="1.6" fill="#1f2937" stroke="none" />
        </g>
      ))}
      <g fill="#22c55e" stroke="#166534" strokeWidth="3" strokeLinejoin="round"><path d="M352 310 v-52 q0 -12 10 -12 q10 0 10 12 v52z" /><path d="M352 290 h-12 q-8 0 -8 -10 v-10 q6 -8 11 0 v8 h9z M372 282 h10 q6 0 6 -8 v-10 q-6 -6 -10 0 v8 h-6z" /></g><circle cx="362" cy="244" r="5" fill="#f472b6" />
    </>
  ),
  funpark: (
    <>
      <rect width="400" height="340" fill="#bfdbfe" />{cloud(196, 44, 0.8)}{cloud(330, 70, 0.7)}
      <g strokeLinecap="round"><path d="M92 144 L52 270 M92 144 L132 270" stroke="#7c3aed" strokeWidth="8" /><circle cx="92" cy="144" r="76" fill="none" stroke="#a78bfa" strokeWidth="8" /><circle cx="92" cy="144" r="58" fill="none" stroke="#c4b5fd" strokeWidth="4" />
        {range(8).map((i) => { const a = (i * Math.PI) / 4; const x = 92 + 76 * Math.cos(a); const y = 144 + 76 * Math.sin(a); return <g key={i}><path d={`M92 144 L${x.toFixed(1)} ${y.toFixed(1)}`} stroke="#c4b5fd" strokeWidth="4" /><path d={`M${(x - 13).toFixed(1)} ${(y + 2).toFixed(1)} h26 v10 q-13 14 -26 0z M${(x - 11).toFixed(1)} ${(y + 1).toFixed(1)} q11 -18 22 0z`} fill={['#ef4444', '#fbbf24', '#34d399', '#60a5fa'][i % 4]} stroke="#fff" strokeWidth="2" /></g> })}
        <circle cx="92" cy="144" r="12" fill="#fde047" stroke="#7c3aed" strokeWidth="4" /></g>
      <path d="M212 270 q10 -140 56 -142 q34 0 48 60 q18 60 90 -70" fill="none" stroke="#ef4444" strokeWidth="8" /><path d="M236 180 v90 M268 132 v138 M304 160 v110 M340 214 v56 M376 172 v98" stroke="#fca5a5" strokeWidth="5" />
      <g transform="translate(290 142) rotate(50)"><rect x="-22" y="-14" width="24" height="15" rx="5" fill="#2563eb" /><rect x="5" y="-14" width="24" height="15" rx="5" fill="#fbbf24" /></g>
      <path d="M0 252 q200 -14 400 0 v90 H0z" fill="#86efac" /><path d="M130 340 q30 -60 36 -86 h68 q6 26 36 86z" fill="#fde68a" />
      <g strokeLinejoin="round" stroke="#9f1239" strokeWidth="3"><rect x="306" y="234" width="74" height="52" fill="#fff1f2" /><path d="M296 236 L343 190 L390 236z" fill="#f43f5e" /><path d="M328 206 L320 236 h46 L358 206 L343 190z" fill="#fff" /></g><text x="343" y="272" textAnchor="middle" fontSize="24" fontWeight="700" fill="#be123c">票</text>
      {[[30, 214, '#f472b6'], [46, 200, '#fbbf24'], [18, 196, '#34d399']].map(([x, y, c]) => <g key={x}><path d={`M${x} ${y + 14} L32 288`} stroke="#94a3b8" strokeWidth="2" /><ellipse cx={x} cy={y} rx="12" ry="15" fill={c} /></g>)}
    </>
  ),
  guilin: (
    <>
      <rect width="400" height="340" fill="#e0f2fe" /><circle cx="312" cy="62" r="24" fill="#fecaca" />{cloud(160, 60, 0.9)}
      {[[20, 96, 44], [104, 118, 34], [186, 82, 40], [262, 112, 36], [350, 78, 50]].map(([x, y, w]) => <path key={x} d={`M${x - w} 214 q4 ${-(214 - y) * 0.7} ${w * 0.7} ${-(214 - y)} q${w * 0.35} -10 ${w * 0.62} 4 q${w * 0.6} ${(214 - y) * 0.4} ${w * 0.7} ${210 - y}z`} fill="#a7d3c5" />)}
      {[[62, 128, 52], [318, 122, 56], [228, 158, 34]].map(([x, y, w]) => <path key={x} d={`M${x - w} 220 q4 ${-(220 - y) * 0.7} ${w * 0.7} ${-(220 - y)} q${w * 0.35} -10 ${w * 0.62} 4 q${w * 0.6} ${(220 - y) * 0.4} ${w * 0.7} ${216 - y}z`} fill="#5fa88f" />)}
      <ellipse cx="200" cy="196" rx="190" ry="12" fill="#fff" opacity="0.6" />
      <rect y="214" width="400" height="126" fill="#7cc7c0" /><path d="M20 236 h70 M300 230 h80 M40 262 h40 M320 306 h60 M10 316 h70" stroke="#c7ede6" strokeWidth="4" strokeLinecap="round" />
      <g className="pet-sway"><path d="M288 262 q50 14 104 -4 l-6 10 q-46 14 -92 4z" fill="#c98b45" stroke="#78350f" strokeWidth="2.5" /><path d="M318 262 q-4 -26 10 -28 q12 2 10 28z" fill="#1d4ed8" /><circle cx="328" cy="226" r="8" fill="#fcd9b6" /><path d="M312 224 l16 -12 l16 12z" fill="#eab765" stroke="#92400e" strokeWidth="2" /><path d="M342 200 L352 292" stroke="#78350f" strokeWidth="3.5" /><path d="M374 258 q-2 -14 8 -14 q6 -6 10 0 l-6 3 q2 10 -4 12z" fill="#1f2937" /></g>
      <path d="M104 340 q10 -34 96 -34 q86 0 96 34z" fill="#eab765" /><path d="M118 318 h164 M108 330 h184" stroke="#a16207" strokeWidth="3" />
      {[4, 26, 48].map((x, i) => <path key={x} d={`M${x} 340 q${6 + i * 3} -60 ${14 + i * 2} -${108 - i * 20} M${x + 4} 300 q18 -14 30 -8 M${x + 8} 276 q-18 -10 -26 0`} fill="none" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />)}
    </>
  ),
  hoian: (
    <>
      <rect width="400" height="340" fill="#3b2a63" /><circle cx="204" cy="50" r="22" fill="#fef9c3" />{stars(14, 70)}
      {[[-14, '#fbbf24'], [272, '#facc15']].map(([x, c]) => (
        <g key={x} stroke="#78350f" strokeWidth="3" strokeLinejoin="round">
          <rect x={x} y="116" width="142" height="138" fill={c} /><path d={`M${x - 12} 120 l22 -30 h122 l22 30z`} fill="#9a5b3a" /><path d={`M${x - 6} 186 h154 l8 14 h-170z`} fill="#9a5b3a" />
          {[14, 58, 102].map((d) => <g key={d}><rect x={x + d} y="132" width="28" height="42" fill="#14532d" /><path d={`M${x + d + 14} 132 v42`} stroke="#86efac" strokeWidth="2" /></g>)}
          <rect x={x + 14} y="208" width="50" height="46" fill="#7c2d12" /><rect x={x + 78} y="208" width="50" height="46" fill="#7c2d12" /><path d={`M${x + 39} 208 v46 M${x + 103} 208 v46`} />
        </g>
      ))}
      {range(5).map((i) => <circle key={i} cx={6 + i * 30} cy="122" r="11" fill="#ec4899" />)}{range(4).map((i) => <circle key={`g${i}`} cx={14 + i * 32} cy="131" r="7" fill="#16a34a" />)}
      <path d="M0 74 q200 60 400 0" fill="none" stroke="#a78bfa" strokeWidth="2" />
      {[[36, 98, '#fde047'], [96, 112, '#5eead4'], [160, 120, '#f472b6'], [240, 120, '#fb923c'], [304, 112, '#a3e635'], [364, 98, '#ef4444']].map(([x, y, c], i) => <g key={x} className="pet-sway" style={{ animationDelay: `${-i * 0.6}s` }}><path d={`M${x} ${y - 16} v6 M${x} ${y + 15} v14`} stroke="#fde68a" strokeWidth="2.5" /><path d={`M${x} ${y - 12} q19 12 0 28 q-19 -16 0 -28z M${x - 14} ${y} q14 -10 28 0 q-14 22 -28 0z`} fill={c} /></g>)}
      <rect y="252" width="400" height="90" fill="#1e3a8a" /><path d="M0 252 h400 v8 H0z" fill="#78716c" />
      {[[30, 284, '#fde047'], [84, 310, '#f472b6'], [312, 288, '#fb923c'], [366, 314, '#fde047'], [118, 276, '#5eead4'], [282, 318, '#f472b6']].map(([x, y, c]) => <g key={x}><ellipse cx={x} cy={y + 6} rx="17" ry="4" fill={c} opacity="0.35" /><path d={`M${x - 12} ${y - 2} l3 8 h18 l3 -8 l-7 4 l-5 -7 l-5 7z`} fill={c} /><circle className="pet-twinkle" cx={x} cy={y - 8} r="3.5" fill="#fff7ed" /></g>)}
      <path d="M96 340 q20 -32 104 -32 q84 0 104 32z" fill="#a8a29e" />
    </>
  ),
  lijiang: (
    <>
      <rect width="400" height="340" fill="#bfe3fb" /><path d="M40 190 L150 70 L190 108 L236 52 L370 190z" fill="#8fb1cf" /><path d="M118 105 L150 70 L190 108 L236 52 L282 100 l-20 -4 l-16 18 l-18 -14 l-20 20 l-22 -14 l-24 14 l-14 -22z" fill="#fff" />{cloud(70, 74, 0.8)}{cloud(330, 60, 0.7)}
      <path d="M0 200 q200 -34 400 0 v60 H0z" fill="#6dbb74" />
      {[[58, 1], [342, -1]].map(([cx]) => (
        <g key={cx} strokeLinejoin="round" strokeWidth="3" stroke="#5b2a0a">
          <rect x={cx - 64} y="150" width="128" height="108" fill="#d6a45c" /><rect x={cx - 64} y="222" width="128" height="36" fill="#e7e5e4" />
          {roof(cx, 156, 84, 40, '#64748b', '#334155')}
          {[-48, -12, 24].map((d) => <g key={d}><rect x={cx + d} y="168" width="26" height="40" fill="#7c2d12" /><path d={`M${cx + d + 13} 168 v40 M${cx + d} 188 h26`} stroke="#fcd34d" strokeWidth="2" /></g>)}
        </g>
      ))}
      {[[16, 184], [98, 184], [302, 184], [384, 184]].map(([x, y]) => lantern(x, y, 0.7))}
      <path d="M0 256 h400 v90 H0z" fill="#a8a29e" />{range(5).map((r) => <path key={r} d={`M0 ${262 + r * 17} h400 ${range(9).map((i) => `M${i * 50 + (r % 2) * 25} ${262 + r * 17} v17`).join(' ')}`} stroke="#8a8480" strokeWidth="2.5" fill="none" />)}
      <path d="M300 340 q-10 -50 26 -84 h56 q-32 44 -18 84z" fill="#60a5fa" /><path d="M322 316 q14 -6 28 0 M330 288 q12 -5 24 0" fill="none" stroke="#dbeafe" strokeWidth="4" strokeLinecap="round" />
      {flower(22, 270, '#f472b6', 1.1)}{flower(52, 284, '#a78bfa', 1)}{flower(92, 276, '#fb7185', 0.9)}
    </>
  ),
  palace: (
    <>
      <rect width="400" height="340" fill="#bae6fd" />{cloud(70, 56, 0.9)}{cloud(330, 46, 0.8)}
      <rect x="56" y="142" width="288" height="76" fill="#b91c1c" stroke="#7f1d1d" strokeWidth="3" />
      {roof(200, 146, 176, 40, '#fbbf24', '#b45309')}<rect x="104" y="86" width="192" height="24" fill="#1d4ed8" /><path d="M104 98 h192" stroke="#34d399" strokeWidth="5" strokeDasharray="10 8" />{roof(200, 92, 132, 46, '#f59e0b', '#b45309')}
      <path d="M130 48 q-6 -16 6 -18 M270 48 q6 -16 -6 -18" fill="none" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
      {range(8).map((i) => <rect key={i} x={66 + i * 37} y="146" width="10" height="72" fill="#7f1d1d" />)}{range(7).map((i) => <rect key={`d${i}`} x={81 + i * 37} y="164" width="17" height="54" fill="#dc2626" stroke="#fbbf24" strokeWidth="2" />)}
      <rect x="176" y="112" width="48" height="24" rx="2" fill="#1e3a8a" stroke="#fbbf24" strokeWidth="3" /><text x="200" y="130" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fde047">故宫</text>
      {[[30, 218, 340, 16], [14, 234, 372, 16], [-2, 250, 404, 18]].map(([x, y, w, h]) => <g key={y}><rect x={x} y={y} width={w} height={h} fill="#f5f5f4" stroke="#a8a29e" strokeWidth="2.5" />{range(Math.floor(w / 26)).map((i) => <path key={i} d={`M${x + 13 + i * 26} ${y - 5} v10`} stroke="#d6d3d1" strokeWidth="6" strokeLinecap="round" />)}</g>)}
      <rect y="268" width="400" height="74" fill="#d6d3d1" /><path d="M150 218 h100 l34 124 H116z" fill="#e7e5e4" stroke="#a8a29e" strokeWidth="2.5" /><path d="M176 218 h48 l12 124 h-72z" fill="#dc2626" />
      {[48, 352].map((x) => <g key={x} stroke="#92400e" strokeWidth="2.5" strokeLinejoin="round"><rect x={x - 26} y="300" width="52" height="18" fill="#a8a29e" stroke="#78716c" /><path d={`M${x - 20} 300 q-4 -26 10 -30 h20 q14 4 10 30z`} fill="#fbbf24" />{range(10).map((i) => <circle key={i} cx={x + 17 * Math.cos(i * 0.628)} cy={258 + 17 * Math.sin(i * 0.628)} r="7" fill="#d97706" />)}<circle cx={x} cy="258" r="15" fill="#fbbf24" /><path d={`M${x - 8} 266 q8 6 16 0`} fill="none" /><circle cx={x - 6} cy="256" r="2.4" fill="#451a03" /><circle cx={x + 6} cy="256" r="2.4" fill="#451a03" /></g>)}
    </>
  ),
  icecity: (
    <>
      <rect width="400" height="340" fill="#172554" /><path className="pet-twinkle" d="M0 60 q100 -50 200 0 q100 50 200 -10 v36 q-100 56 -200 8 q-100 -46 -200 6z" fill="#34d399" opacity="0.35" /><path d="M0 100 q120 -50 220 0 q90 36 180 -14 v20 q-90 50 -180 12 q-100 -46 -220 6z" fill="#a78bfa" opacity="0.3" />{stars(26, 130)}
      {[[8, 128, 74, '#7dd3fc'], [84, 160, 48, '#c4b5fd'], [268, 156, 50, '#f9a8d4'], [320, 120, 76, '#67e8f9']].map(([x, y, w, c]) => (
        <g key={x} stroke="#e0f2fe" strokeWidth="2.5" strokeLinejoin="round">
          <rect x={x} y={y} width={w} height={262 - y} fill={c} opacity="0.85" /><path d={`M${x - 4} ${y} L${x + w / 2} ${y - 56} L${x + w + 4} ${y}z`} fill={c} /><path d={`M${x + w / 2} ${y - 56} v-14`} />
          <path d={`M${x} ${y + 26} h${w} M${x} ${y + 54} h${w} M${x} ${y + 82} h${w}`} opacity="0.7" /><path d={`M${x + w / 2 - 10} 262 v-24 a10 10 0 0 1 20 0 v24z`} fill="#1e40af" />
          <path d={`M${x + 8} ${y + 8} l10 0 l-8 12z`} fill="#fff" stroke="none" opacity="0.7" />
        </g>
      ))}
      <path d="M0 256 q200 -22 400 0 v90 H0z" fill="#e0f2fe" /><path d="M0 292 q200 -20 400 0 v50 H0z" fill="#fff" />
      <g stroke="#7dd3fc" strokeWidth="3"><circle cx="52" cy="296" r="22" fill="#fff" /><circle cx="52" cy="264" r="16" fill="#fff" /></g><path d="M52 266 l16 4 l-16 3z" fill="#fb923c" /><circle cx="46" cy="260" r="2.4" fill="#1f2937" /><circle cx="58" cy="260" r="2.4" fill="#1f2937" /><path d="M36 278 q16 9 32 0" fill="none" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" />
      <g stroke="#1e3a8a" strokeWidth="2.5" fill="#bae6fd" strokeLinejoin="round"><path d="M316 304 h62 v-10 q8 0 8 -10 h-10 l-8 8 h-44 q-10 0 -8 12z" /></g><text x="346" y="284" textAnchor="middle" fontSize="28" fontWeight="700" fill="#0284c7">冰</text>
      {falling(14, '#fff', 3)}
    </>
  ),
  candyland: (
    <>
      <rect width="400" height="340" fill="#fce7f3" /><path d="M-20 240 A220 200 0 0 1 420 240" fill="none" stroke="#fca5a5" strokeWidth="14" /><path d="M-6 240 A206 186 0 0 1 406 240" fill="none" stroke="#fde68a" strokeWidth="14" /><path d="M8 240 A192 172 0 0 1 392 240" fill="none" stroke="#a7f3d0" strokeWidth="14" /><path d="M22 240 A178 158 0 0 1 378 240" fill="none" stroke="#c4b5fd" strokeWidth="14" />
      {cloud(110, 104, 0.9, '#fff')}{cloud(290, 92, 0.8, '#fbcfe8')}
      <path d="M0 236 q70 -60 140 -8 q70 -40 130 0 q70 -50 130 6 v110 H0z" fill="#f9a8d4" /><path d="M0 268 q200 -30 400 0 v80 H0z" fill="#a7f3d0" />
      {[[40, 176, 34, '#f43f5e'], [104, 206, 22, '#8b5cf6'], [366, 168, 32, '#0ea5e9']].map(([x, y, r, c]) => <g key={x}><path d={`M${x} ${y} V290`} stroke="#fff" strokeWidth="9" strokeLinecap="round" /><circle cx={x} cy={y} r={r} fill={c} /><path d={`M${x} ${y} q${r * 0.3} ${-r * 0.4} ${r * 0.5} 0 q0 ${r * 0.6} ${-r * 0.7} ${r * 0.4} q${-r * 0.5} ${-r * 0.7} ${r * 0.1} ${-r * 1.1} q${r * 0.9} 0 ${r * 0.9} ${r * 0.8}`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>)}
      <g strokeLinejoin="round" stroke="#92400e" strokeWidth="3"><rect x="278" y="214" width="66" height="66" fill="#d6a45c" /><path d="M266 220 L311 168 L356 220z" fill="#fff" stroke="#f9a8d4" /><rect x="300" y="244" width="22" height="36" rx="10" fill="#7c2d12" /></g>{[[290, 212, '#ef4444'], [311, 206, '#22c55e'], [332, 212, '#3b82f6'], [311, 186, '#fbbf24']].map(([x, y, c]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5.5" fill={c} />)}
      <path d="M382 300 v-50 q0 -18 -14 -18 q-14 0 -14 16" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" /><path d="M382 300 v-50 q0 -18 -14 -18 q-14 0 -14 16" fill="none" stroke="#ef4444" strokeWidth="12" strokeDasharray="9 11" />
      {[[22, 306, '#f472b6'], [78, 318, '#fbbf24'], [330, 320, '#a78bfa']].map(([x, y, c]) => <g key={x} fill={c}><path d={`M${x - 10} ${y} l-14 -9 v18z M${x + 10} ${y} l14 -9 v18z`} /><circle cx={x} cy={y} r="12" /><path d={`M${x - 5} ${y - 6} q5 5 0 12`} fill="none" stroke="#fff" strokeWidth="3" /></g>)}
      {[[70, 60], [330, 40], [200, 90]].map(([x, y]) => heart(x, y, '#fb7185'))}
    </>
  ),
  cloudland: (
    <>
      <rect width="400" height="340" fill="#93c5fd" /><circle cx="66" cy="70" r="30" fill="#fef08a" />{stars(12, 60)}
      <path d="M150 230 A160 160 0 0 1 420 90" fill="none" stroke="#fca5a5" strokeWidth="10" /><path d="M160 232 A150 150 0 0 1 424 100" fill="none" stroke="#fde68a" strokeWidth="10" /><path d="M170 234 A140 140 0 0 1 428 110" fill="none" stroke="#a7f3d0" strokeWidth="10" />
      <g transform="translate(330 76)"><g className="pet-drift"><path d="M-34 0 a34 34 0 0 1 68 0 q-6 24 -24 36 h-20 q-18 -12 -24 -36z" fill="#ef4444" /><path d="M-14 -31 a34 34 0 0 1 28 0 q6 44 -4 67 h-20 q-10 -23 -4 -67z" fill="#fde047" /><path d="M-10 36 l3 14 M10 36 l-3 14" stroke="#78350f" strokeWidth="2" /><rect x="-10" y="48" width="20" height="15" rx="3" fill="#b45309" /></g></g>
      <g strokeLinejoin="round" stroke="#b45309" strokeWidth="2.5"><rect x="28" y="172" width="70" height="54" fill="#fef3c7" />{roof(63, 176, 52, 26, '#fbbf24', '#b45309')}<rect x="42" y="132" width="42" height="24" fill="#fef3c7" />{roof(63, 136, 36, 24, '#fbbf24', '#b45309')}<path d="M55 226 v-22 a8 8 0 0 1 16 0 v22z" fill="#dc2626" /></g>
      {range(9).map((i) => <circle key={i} cx={i * 50} cy={248 + (i % 2) * 8} r="34" fill="#e0e7ff" />)}<rect y="252" width="400" height="90" fill="#e0e7ff" />
      {range(8).map((i) => <circle key={`w${i}`} cx={24 + i * 52} cy={286 + (i % 2) * 6} r="32" fill="#fff" />)}<rect y="290" width="400" height="52" fill="#fff" />
      {butterfly(118, 150, '#f9a8d4', '#be185d', -2)}{butterfly(268, 196, '#fde68a', '#b45309', -5)}
    </>
  )
}
