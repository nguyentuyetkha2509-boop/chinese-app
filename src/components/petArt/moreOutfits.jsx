// Dot trang phuc thu hai. Toa do theo gau trong PandaPet: dau la elip tam (100, 88), bung tam (100, 168),
// tay phai cam do quanh (150, 185), ban nho dung goc trai duoi. Khung ve tu y = -8 den 224.
import { band, face, FULL, paw, top } from './body'
import { SET_ITEMS } from './setOutfits'
import { mirrored, starPoints } from './wear'

const HEART = 'M0 9 q-14 -9 -10 -16 q5 -6 10 1 q5 -7 10 -1 q4 7 -10 16z'

const HEAD = {
  frogcap: (
    <g stroke="#15803d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {[72, 128].map((x) => (
        <g key={x}>
          <circle cx={x} cy="13" r="15" fill="#4ade80" />
          <circle cx={x} cy="12" r="9" fill="#fff" strokeWidth="2" />
          <circle cx={x} cy="13" r="4.5" fill="#1f2937" stroke="none" />
        </g>
      ))}
      <path d="M46 54 q4 -40 54 -40 q50 0 54 40 q-54 -16 -108 0z" fill="#4ade80" />
      <path d="M84 30 q16 9 32 0" fill="none" />
      <ellipse cx="70" cy="34" rx="6" ry="3.5" fill="#f9a8d4" stroke="none" /><ellipse cx="130" cy="34" rx="6" ry="3.5" fill="#f9a8d4" stroke="none" />
    </g>
  ),
  cowboyhat: (
    <g stroke="#78350f" strokeWidth="3" strokeLinejoin="round">
      <path d="M66 42 q0 -38 18 -40 q10 -1 16 6 q6 -7 16 -6 q18 2 18 40z" fill="#c2843f" />
      <path d="M66 32 q34 10 68 0 v10 q-34 9 -68 0z" fill="#7c2d12" stroke="none" />
      <path d="M30 34 q12 14 36 7 q34 9 68 0 q24 7 36 -7 q-4 24 -34 23 q-36 -6 -72 0 q-30 1 -34 -23z" fill="#d99a55" />
      <polygon points={starPoints(100, 38, 8, 3.6)} fill="#fde047" stroke="#a16207" strokeWidth="1.5" />
    </g>
  ),
  piratehat: (
    <g stroke="#0f172a" strokeWidth="3" strokeLinejoin="round">
      <path d="M36 50 q2 -30 32 -40 q32 -18 64 0 q30 10 32 40 q-64 -22 -128 0z" fill="#334155" />
      <path d="M38 49 q62 -22 124 0" fill="none" stroke="#fbbf24" strokeWidth="5" />
      <g stroke="#94a3b8" strokeWidth="1.5">
        <path d="M84 33 l32 -14 M84 19 l32 14" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
        <circle cx="100" cy="20" r="10" fill="#fff" /><rect x="94" y="27" width="12" height="7" rx="2" fill="#fff" />
        <circle cx="96" cy="20" r="2.6" fill="#0f172a" /><circle cx="104" cy="20" r="2.6" fill="#0f172a" />
      </g>
    </g>
  ),
  wizardhat: (
    <g stroke="#4c1d95" strokeWidth="3" strokeLinejoin="round">
      <path d="M64 44 Q84 18 92 2 Q112 -10 134 6 Q118 6 118 16 Q124 30 138 44 Q100 56 64 44z" fill="#7c3aed" />
      <path d="M68 36 Q100 48 131 36 L138 45 Q100 58 62 45z" fill="#fbbf24" stroke="none" />
      <ellipse cx="100" cy="48" rx="60" ry="9" fill="#6d28d9" />
      <polygon points={starPoints(98, 24, 8, 3.6)} fill="#fde047" stroke="none" />
      <polygon points={starPoints(113, 9, 4.5, 2)} fill="#fde047" stroke="none" />
      <circle cx="84" cy="33" r="2.5" fill="#fde047" stroke="none" />
    </g>
  ),
  hairpin: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <circle cx="100" cy="20" r="20" fill="#33284a" />
      <path d="M86 16 q14 -14 28 0" fill="none" stroke="#6b5a8a" strokeWidth="3" />
      <path d="M62 30 L142 10" stroke="#b45309" strokeWidth="7" /><path d="M62 30 L142 10" stroke="#fbbf24" strokeWidth="3.5" />
      <g transform="translate(146 10)" stroke="#be185d" strokeWidth="2">
        {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy="-8" rx="6" ry="8" fill="#f9a8d4" transform={`rotate(${r})`} />)}
        <circle r="4" fill="#fde047" stroke="none" />
      </g>
      <path d="M146 22 v20 M155 19 v16" stroke="#fbbf24" strokeWidth="2" />
      <circle cx="146" cy="44" r="4" fill="#5eead4" stroke="#0f766e" strokeWidth="1.5" /><circle cx="155" cy="37" r="4" fill="#fb7185" stroke="#be123c" strokeWidth="1.5" />
      <path d="M80 34 q20 9 40 0" fill="none" stroke="#ef4444" strokeWidth="6" />
    </g>
  ),
  lionhat: (
    <g strokeLinejoin="round">
      {/* Bom tua ra sau, chua mat gau o giua */}
      <path d="M38 88 q-14 -8 -5 -21 q-9 -16 9 -23 q-1 -19 18 -19 q5 -18 22 -13 q8 -14 18 -14 q10 0 18 14 q17 -5 22 13 q19 0 18 19 q18 7 9 23 q9 13 -5 21 q-8 -42 -62 -42 q-54 0 -62 42z" fill="#f59e0b" stroke="#b45309" strokeWidth="3" />
      <path d="M52 62 q-6 -10 4 -16 M72 42 q-4 -12 7 -15 M148 62 q6 -10 -4 -16 M128 42 q4 -12 -7 -15 M100 37 v-17" fill="none" stroke="#fde68a" strokeWidth="4" strokeLinecap="round" />
      {[60, 140].map((x) => <g key={x}><circle cx={x} cy="25" r="12" fill="#fbbf24" stroke="#b45309" strokeWidth="3" /><circle cx={x} cy="26" r="5" fill="#fb923c" /></g>)}
    </g>
  )
}

const FACE = {
  facemask: (
    <g stroke="#0284c7" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M68 106 L37 96 M68 128 L48 126 M132 106 L163 96 M132 128 L152 126" fill="none" stroke="#e0f2fe" />
      <path d="M68 102 q32 -10 64 0 v24 q-32 20 -64 0z" fill="#bae6fd" />
      <path d="M76 113 q24 -5 48 0 M76 123 q24 6 48 0" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
    </g>
  ),
  heartsticker: (
    <g stroke="#fff" strokeWidth="2.5" strokeLinejoin="round">
      <g transform="translate(52 109) rotate(-12)"><path d={HEART} fill="#f43f5e" /></g>
      <g transform="translate(148 109) rotate(12)"><path d={HEART} fill="#f43f5e" /></g>
      <polygon points={starPoints(100, 58, 9, 4)} fill="#fbbf24" />
    </g>
  ),
  mustache: (
    <path d="M100 113 q-9 -8 -19 0 q-8 7 -18 -1 q2 18 20 17 q12 -1 17 -9 q5 8 17 9 q18 1 20 -17 q-10 8 -18 1 q-10 -8 -19 0z" fill="#78350f" stroke="#451a03" strokeWidth="2.5" strokeLinejoin="round" />
  ),
  glasses3d: (
    <g strokeLinejoin="round">
      <path d="M46 70 h108 l-4 32 h-36 q-6 -14 -14 -14 q-8 0 -14 14 h-36z" fill="#fff" stroke="#475569" strokeWidth="3.5" />
      <path d="M55 77 h34 l-6 18 h-25z" fill="#ef4444" opacity="0.85" /><path d="M111 77 h34 l-3 18 h-25z" fill="#3b82f6" opacity="0.85" />
      <path d="M60 81 h9 l-6 9z M116 81 h9 l-6 9z" fill="#fff" opacity="0.6" />
    </g>
  ),
  eyepatch: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M39 66 Q92 54 159 104" fill="none" stroke="#0f172a" strokeWidth="5" />
      <path d="M105 72 q22 -5 41 9 q2 27 -20 29 q-22 -3 -21 -38z" fill="#1e293b" stroke="#64748b" strokeWidth="2.5" />
      <path d="M113 80 q10 -2 18 2" fill="none" stroke="#94a3b8" strokeWidth="3" />
    </g>
  )
}

const NECK = {
  bib: (
    <g stroke="#0e7490" strokeWidth="3" strokeLinejoin="round">
      <path d="M62 134 q38 24 76 0 q8 44 -38 50 q-46 -6 -38 -50z" fill="#cffafe" />
      <path d="M69 150 q0 24 31 27 q31 -3 31 -27" fill="none" stroke="#67e8f9" strokeDasharray="5 5" />
      <path d="M92 164 q8 -9 16 0 q-8 9 -16 0z M108 164 l8 -5 v10z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
    </g>
  ),
  neckpillow: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M50 122 q-6 32 28 38 q14 0 16 -10 q6 -4 12 0 q2 10 16 10 q34 -6 28 -38z" fill="#a5b4fc" stroke="#4338ca" strokeWidth="3" />
      <path d="M61 146 q6 7 14 8 M139 146 q-6 7 -14 8" fill="none" stroke="#e0e7ff" strokeWidth="4" />
      <circle cx="82" cy="157" r="2.5" fill="#4338ca" /><circle cx="118" cy="157" r="2.5" fill="#4338ca" />
    </g>
  ),
  camera: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M60 134 L78 160 M140 134 L122 160" fill="none" stroke="#7c2d12" strokeWidth="5" />
      <path d="M90 153 l4 -7 h12 l4 7z" fill="#475569" stroke="#1e293b" strokeWidth="3" />
      <rect x="72" y="152" width="56" height="35" rx="7" fill="#64748b" stroke="#1e293b" strokeWidth="3" />
      <path d="M74 162 h52" stroke="#fca5a5" strokeWidth="4" />
      <circle cx="100" cy="171" r="13" fill="#1e293b" stroke="#e2e8f0" strokeWidth="3" /><circle cx="100" cy="171" r="6.5" fill="#38bdf8" /><circle cx="97" cy="168" r="2.5" fill="#fff" />
      <circle cx="120" cy="159" r="2.8" fill="#fde047" />
    </g>
  ),
  jade: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M60 134 Q78 154 100 158 Q122 154 140 134" fill="none" stroke="#b91c1c" strokeWidth="4" />
      <path d="M100 186 v18 M95 186 l-2 15 M105 186 l2 15" stroke="#dc2626" strokeWidth="3" />
      <circle cx="100" cy="173" r="11" fill="none" stroke="#047857" strokeWidth="11" /><circle cx="100" cy="173" r="11" fill="none" stroke="#6ee7b7" strokeWidth="6.5" />
      <path d="M92 167 q3 -5 8 -5" fill="none" stroke="#ecfdf5" strokeWidth="2.5" />
      <circle cx="100" cy="158" r="4" fill="#fbbf24" stroke="#b45309" strokeWidth="1.5" />
    </g>
  )
}

const BODY = {
  apron: (
    <g stroke="#be185d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M78 136 L82 153 M122 136 L118 153 M68 172 L51 168 M132 172 L149 168" fill="none" strokeWidth="5" />
      <path d="M80 152 h40 l2 18 q14 4 14 20 q0 16 -36 17 q-36 -1 -36 -17 q0 -16 14 -20z" fill="#fce7f3" />
      <path d="M84 182 h32 v9 q-16 12 -32 0z" fill="#f9a8d4" strokeWidth="2.5" />
      <g transform="translate(100 164)" strokeWidth="1.5"><path d={HEART} fill="#f43f5e" /></g>
    </g>
  ),
  pajamas: (
    <g stroke="#4338ca" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#a5b4fc" />
      {[[70, 158], [82, 184], [122, 162], [130, 184], [66, 178]].map(([x, y]) => <polygon key={x} points={starPoints(x, y, 6, 2.7)} fill="#fef08a" stroke="none" />)}
      <path d="M114 176 a7 7 0 1 0 5 9 a6 6 0 0 1 -5 -9z" fill="#fef9c3" stroke="none" />
      <path d="M100 152 V211" fill="none" />
      <path d="M78 135 q22 8 44 0 l3 10 q-12 14 -25 7 q-13 7 -25 -7z" fill="#e0e7ff" />
      {[165, 180, 195].map((y) => <circle key={y} cx="107" cy={y} r="2.8" fill="#fff" strokeWidth="1.5" />)}
    </g>
  ),
  downjacket: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#fb923c" />
      <g fill="none" stroke="#c2410c" strokeWidth="3"><path d="M53 154 q24 9 47 6 q23 3 47 -6 M50 172 q25 9 50 6 q25 3 50 -6 M56 190 q22 9 44 6 q22 3 44 -6" /><path d="M100 150 V211" /><ellipse {...FULL} /></g>
      <path d="M64 148 q6 -6 14 -6 M61 165 q7 3 14 3" fill="none" stroke="#fed7aa" strokeWidth="4" />
      <path d="M66 136 q34 28 68 0 q8 9 -4 16 q-30 18 -60 0 q-12 -7 -4 -16z" fill="#fff7ed" stroke="#fdba74" strokeWidth="3" />
      <path d="M100 160 v9" stroke="#fde047" strokeWidth="5" />
    </g>
  ),
  sailor: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={top(194)} fill="#fff" stroke="#1e40af" strokeWidth="3" />
      <path d={band(182, 188)} fill="#3b82f6" />
      <path d="M62 138 q38 -10 76 0 l-4 26 l-18 -5 l-16 13 l-16 -13 l-18 5z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="3" />
      <path d="M69 145 l3 12 l13 -3 l15 12 l15 -12 l13 3 l3 -12" fill="none" stroke="#fff" strokeWidth="2.5" />
      <path d="M100 170 L85 163 v18z M100 170 L115 163 v18z M98 172 l-7 17 l9 -5 l9 5 l-7 -17z" fill="#ef4444" stroke="#991b1b" strokeWidth="2.5" />
      <circle cx="100" cy="171" r="4.5" fill="#f87171" stroke="#991b1b" strokeWidth="2" />
    </g>
  ),
  whitecoat: (
    <g stroke="#64748b" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#f8fafc" />
      <path d="M78 134 h44 l-22 42z" fill="#7dd3fc" /><path d="M70 135 l11 -3 l19 46 l-20 -14 l4 -5 l-11 -4z M130 135 l-11 -3 l-19 46 l20 -14 l-4 -5 l11 -4z" fill="#fff" />
      <path d="M100 178 V211" fill="none" />
      <path d="M81 142 q-8 32 6 34 M119 142 q6 20 2 30" fill="none" stroke="#334155" strokeWidth="4" />
      <circle cx="89" cy="180" r="6.5" fill="#cbd5e1" stroke="#334155" />
      <rect x="112" y="180" width="21" height="16" rx="3" fill="#fff" strokeWidth="2.5" /><path d="M122.5 184 v8 M118.5 188 h8" stroke="#ef4444" strokeWidth="3.5" />
    </g>
  ),
  qipao: (
    <g stroke="#115e59" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#14b8a6" />
      {[[74, 178], [124, 186], [116, 160], [84, 197]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`} stroke="none">
          {[0, 72, 144, 216, 288].map((r) => <circle key={r} cy="-4.5" r="3.6" fill="#fecdd3" transform={`rotate(${r})`} />)}
          <circle r="2.5" fill="#fbbf24" />
        </g>
      ))}
      <path d={band(199, 204, 2)} fill="#fbbf24" stroke="none" />
      <ellipse {...FULL} fill="none" />
      <path d="M80 135 q20 14 40 0 l1 10 q-21 15 -42 0z" fill="#0d9488" stroke="#fbbf24" />
      <path d="M100 151 q4 14 -14 17 q-16 4 -25 14" fill="none" stroke="#fbbf24" strokeWidth="4" />
      <g fill="#fde68a" stroke="#b45309" strokeWidth="1.5"><circle cx="100" cy="153" r="3.5" /><circle cx="88" cy="167" r="3.5" /><circle cx="70" cy="174" r="3.5" /></g>
    </g>
  ),
  hanfu: (
    <g stroke="#9d174d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#fda4af" />
      <path d={band(182, 207, 2)} fill="#fff1f2" stroke="none" />
      <path d="M66 187 l-3 14 M80 189 l-2 18 M120 189 l2 18 M134 187 l3 14" stroke="#fda4af" strokeWidth="2.5" />
      <ellipse {...FULL} fill="none" />
      {/* Vat ben trai cua gau (ben phai nguoi nhin) phai de len tren thanh hinh chu y; ve nguoc lai la do liem */}
      <path d="M79 131 L117 173 L127 169 L89 128z" fill="#fff" /><path d="M121 131 L78 174 L69 169 L111 128z" fill="#fff" />
      <path d="M116 134 L74 172" stroke="#f43f5e" strokeWidth="3" />
      <path d={band(172, 184, 3)} fill="#be123c" />
      <path d="M97 184 l-7 24 M103 184 l7 24" stroke="#fbbf24" strokeWidth="5" /><path d="M100 183 q-16 -11 -17 0 q1 10 17 0 q16 10 17 0 q-1 -11 -17 0z" fill="#fbbf24" stroke="#b45309" strokeWidth="2.5" />
    </g>
  ),
  spacesuit: (
    <g stroke="#475569" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#f1f5f9" />
      <path d={band(192, 199, 2)} fill="#f97316" stroke="none" /><ellipse {...FULL} fill="none" />
      <path d="M62 137 q38 28 76 0 l3 10 q-41 30 -82 0z" fill="#cbd5e1" />
      <rect x="77" y="163" width="46" height="26" rx="6" fill="#94a3b8" />
      <circle cx="87" cy="172" r="4" fill="#ef4444" strokeWidth="1.5" /><circle cx="99" cy="172" r="4" fill="#fde047" strokeWidth="1.5" /><circle cx="111" cy="172" r="4" fill="#4ade80" strokeWidth="1.5" />
      <path d="M85 182 h30" stroke="#e0f2fe" />
      <path d="M123 178 q16 0 13 -18" fill="none" stroke="#f97316" strokeWidth="4" />
      <rect x="59" y="158" width="13" height="9" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" /><polygon points={starPoints(65.5, 162.5, 3.6, 1.6)} fill="#fde047" stroke="none" />
    </g>
  )
}

const BACK = {
  hikingbag: (
    <g strokeLinejoin="round" strokeWidth="3" stroke="#14532d">
      <rect x="18" y="80" width="164" height="26" rx="13" fill="#fb923c" stroke="#9a3412" /><circle cx="31" cy="93" r="6" fill="#fed7aa" stroke="#9a3412" /><circle cx="169" cy="93" r="6" fill="#fed7aa" stroke="#9a3412" />
      <rect x="22" y="104" width="156" height="102" rx="26" fill="#22c55e" />
      <path d="M22 140 q78 26 156 0" fill="none" /><rect x="7" y="148" width="30" height="46" rx="9" fill="#86efac" /><rect x="163" y="148" width="30" height="46" rx="9" fill="#86efac" />
      <path d="M34 80 v28 M166 80 v28" stroke="#451a03" strokeWidth="6" /><path d="M176 148 v-14 h9 v14z" fill="#38bdf8" stroke="#0369a1" />
    </g>
  ),
  kite: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M30 78 Q60 130 60 160" fill="none" stroke="#94a3b8" strokeWidth="2.5" />
      <g transform="translate(29 38) rotate(-14) scale(0.86)">
        <path d="M0 -44 L24 -8 L0 42 L-24 -8z" fill="#f87171" stroke="#991b1b" strokeWidth="3" />
        <path d="M0 -44 L24 -8 H0z M0 42 L-24 -8 H0z" fill="#fde047" /><path d="M0 -44 V42 M-24 -8 H24" stroke="#991b1b" strokeWidth="2.5" />
      </g>
      <path className="pet-sway" d="M38 74 q-26 20 -14 36 q14 20 -8 40 M12 104 l22 8 M34 104 l-22 10 M8 138 l22 8 M30 136 l-22 12" fill="none" stroke="#3b82f6" strokeWidth="5" />
    </g>
  ),
  turtleshell: (
    <g strokeLinejoin="round" stroke="#14532d" strokeWidth="4">
      <ellipse cx="100" cy="152" rx="88" ry="66" fill="#fde68a" stroke="#a16207" /><ellipse cx="100" cy="149" rx="78" ry="60" fill="#4ade80" />
      <path d="M36 116 L58 134 L50 170 L28 172 M164 116 L142 134 L150 170 L172 172 M58 134 L76 92 M142 134 L124 92 M50 170 L70 204 M150 170 L130 204" fill="none" stroke="#15803d" />
    </g>
  ),
  guitar: (
    <g strokeLinejoin="round" strokeLinecap="round" transform="translate(2 0)">
      <path d="M64 176 L168 40" stroke="#78350f" strokeWidth="15" /><path d="M64 176 L168 40" stroke="#b45309" strokeWidth="9" />
      <path d="M160 44 l16 -26 q12 0 16 12 l-20 24z" fill="#92400e" stroke="#451a03" strokeWidth="3" />
      {[[170, 22], [178, 14], [187, 38], [194, 29]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />)}
      <path d="M74 130 q-26 -20 -44 0 q-12 16 -4 30 q-26 6 -20 30 q10 26 46 18 q40 -10 50 -40z" fill="#f59e0b" stroke="#92400e" strokeWidth="4" />
      <path d="M18 178 q2 20 26 20" fill="none" stroke="#fde68a" strokeWidth="4" />
    </g>
  ),
  rocket: (
    <g strokeLinejoin="round" strokeLinecap="round">
      {mirrored(
        <g>
          <path className="pet-twinkle" d="M12 176 q12 46 22 0z" fill="#fb923c" /><path d="M17 176 q6 24 12 0z" fill="#fef08a" />
          <path d="M8 146 l-6 26 l10 -4z" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
          <path d="M8 104 q15 -44 30 0 v70 h-30z" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
          <path d="M9 101 q14 -40 28 0z" fill="#ef4444" stroke="#991b1b" strokeWidth="3" /><circle cx="23" cy="124" r="8" fill="#7dd3fc" stroke="#475569" strokeWidth="3" />
          <path d="M8 158 h30" stroke="#ef4444" strokeWidth="6" /><path d="M36 150 h34" stroke="#475569" strokeWidth="8" />
        </g>
      )}
    </g>
  )
}

const HAND = {
  milktea: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M172 134 L179 108" stroke="#be185d" strokeWidth="7" /><path d="M172 134 L179 108" stroke="#f9a8d4" strokeWidth="3.5" />
      <path d="M150 134 h38 l-5 50 q-14 5 -28 0z" fill="#e7b98a" stroke="#92400e" strokeWidth="3" /><path d="M151 135 h36 l-1 12 h-34z" fill="#fff7ed" />
      <g fill="#451a03">{[[160, 178], [168, 180], [176, 178], [164, 171], [172, 172], [179, 170]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.6" />)}</g>
      <rect x="146" y="128" width="46" height="8" rx="4" fill="#fbcfe8" stroke="#be185d" strokeWidth="2.5" />
      {paw}
    </g>
  ),
  book: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(12 168 160)">
        <path d="M168 140 q-14 -8 -28 -2 v42 q14 -6 28 2 q14 -8 28 -2 v-42 q-14 -6 -28 2z" fill="#3b82f6" stroke="#1e40af" strokeWidth="3" />
        <path d="M168 143 q-11 -7 -23 -2 v33 q12 -4 23 3 q11 -7 23 -3 v-33 q-12 -5 -23 2z" fill="#fff" stroke="#93c5fd" strokeWidth="2" />
        <path d="M168 143 v34" stroke="#93c5fd" strokeWidth="2" /><path d="M150 150 h11 M150 157 h11 M150 164 h8 M175 157 h11 M175 164 h11" stroke="#94a3b8" strokeWidth="2.5" />
        <text x="180" y="153" fontSize="10" fontWeight="700" textAnchor="middle" fill="#dc2626">书</text>
      </g>
      {paw}
    </g>
  ),
  writingbrush: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M146 200 L176 128" stroke="#713f12" strokeWidth="9" /><path d="M146 200 L176 128" stroke="#d6a45c" strokeWidth="4.5" />
      <path d="M170 128 l13 5 q9 -14 5 -33 q-16 10 -18 28z" fill="#fef3c7" stroke="#713f12" strokeWidth="3" /><path d="M178 113 q7 -8 10 -13 q3 12 -1 21z" fill="#1f2937" />
      <path d="M169 129 l14 6" stroke="#dc2626" strokeWidth="6" />
      {paw}
    </g>
  ),
  suitcase: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M154 184 V158 h28 v22" fill="none" stroke="#475569" strokeWidth="5" />
      <rect x="144" y="176" width="50" height="38" rx="8" fill="#f472b6" stroke="#9d174d" strokeWidth="3" />
      <path d="M156 178 v34 M169 178 v34 M182 178 v34" stroke="#fbcfe8" strokeWidth="3" />
      <circle cx="154" cy="217" r="4" fill="#334155" /><circle cx="185" cy="217" r="4" fill="#334155" />
      <g transform="translate(176 196) rotate(10)"><rect x="-8" y="-6" width="16" height="12" rx="2" fill="#fde047" stroke="#a16207" strokeWidth="1.5" /><path d="M-4 0 h8 M1 -3 l4 3 l-4 3" fill="none" stroke="#a16207" strokeWidth="1.8" /></g>
      <circle cx="158" cy="166" r="8" fill="#33284a" />
    </g>
  ),
  magicwand: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M148 198 L174 134" stroke="#7e22ce" strokeWidth="8" /><path d="M148 198 L174 134" stroke="#e9d5ff" strokeWidth="3" />
      <path d="M170 142 q-18 14 -12 30 M178 142 q14 12 10 28" fill="none" stroke="#f472b6" strokeWidth="3.5" />
      <polygon points={starPoints(179, 118, 19, 9)} fill="#fde047" stroke="#ca8a04" strokeWidth="3" />
      <g className="pet-twinkle" fill="#fbbf24"><circle cx="156" cy="112" r="3" /><circle cx="192" cy="146" r="3" /><circle cx="164" cy="92" r="2.5" /></g>
      {paw}
    </g>
  )
}

const PAL = {
  puppy: (
    <g stroke="#92400e" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M36 204 q12 -4 8 -14" fill="none" strokeWidth="6" /><path d="M36 204 q12 -4 8 -14" fill="none" stroke="#fcd9a4" strokeWidth="2.5" />
      <ellipse cx="23" cy="202" rx="14" ry="12" fill="#fcd9a4" /><ellipse cx="23" cy="205" rx="7" ry="8" fill="#fff" stroke="none" />
      <circle cx="23" cy="180" r="16" fill="#fcd9a4" />
      <path d="M10 169 q-10 2 -6 20 q8 2 10 -10z M36 169 q10 2 6 20 q-8 2 -10 -10z" fill="#b45309" />
      {face(23, 178, 7)}
      <ellipse cx="23" cy="185" rx="4" ry="2.8" fill="#451a03" stroke="none" /><path d="M23 188 v2 q-4 3 -6 0 M23 190 q4 3 6 0" fill="none" strokeWidth="1.8" />
      <path d="M12 194 q11 7 22 0" fill="none" stroke="#ef4444" strokeWidth="4" /><circle cx="23" cy="199" r="3" fill="#fbbf24" strokeWidth="1.5" />
      <ellipse cx="16" cy="212" rx="5.5" ry="3" fill="#fff" /><ellipse cx="30" cy="212" rx="5.5" ry="3" fill="#fff" />
    </g>
  ),
  hedgehog: (
    <g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5">
      <path d="M6 208 l-3 -8 l5 -2 l-4 -8 l7 0 l-2 -9 l8 3 l1 -9 l7 5 l5 -8 l4 8 l8 -4 l0 9 l8 0 l-3 8 l6 4 l-5 11z" fill="#92400e" stroke="#451a03" />
      <path d="M12 212 q-6 -26 14 -27 q18 0 18 14 l5 5 q-2 8 -12 8z" fill="#fde8c8" stroke="#92400e" />
      {face(29, 199, 6)}
      <circle cx="48.5" cy="203.5" r="3" fill="#451a03" /><path d="M34 206 q4 3 7 0" fill="none" stroke="#92400e" strokeWidth="1.8" />
      <g stroke="#991b1b" strokeWidth="2"><circle cx="24" cy="172" r="7" fill="#ef4444" /><path d="M24 165 q1 -4 4 -4" fill="none" stroke="#15803d" /></g>
      <ellipse cx="18" cy="213" rx="5" ry="2.5" fill="#fde8c8" stroke="#92400e" strokeWidth="2" /><ellipse cx="34" cy="213" rx="5" ry="2.5" fill="#fde8c8" stroke="#92400e" strokeWidth="2" />
    </g>
  ),
  snowman: (
    <g strokeLinejoin="round" strokeLinecap="round" stroke="#7dd3fc" strokeWidth="2.5">
      <path d="M9 198 L1 188 M37 198 L46 187" stroke="#78350f" strokeWidth="3.5" />
      <circle cx="23" cy="200" r="15" fill="#fff" /><circle cx="23" cy="177" r="12.5" fill="#fff" />
      <path d="M12 168 h22 M16 167 v-14 h14 v14z" fill="#334155" stroke="#0f172a" strokeWidth="3" /><path d="M16 163 h14" stroke="#ef4444" strokeWidth="4" />
      <circle cx="19" cy="175" r="1.9" fill="#1f2937" stroke="none" /><circle cx="28" cy="175" r="1.9" fill="#1f2937" stroke="none" />
      <path d="M23 178 l12 3 l-12 2z" fill="#fb923c" stroke="#c2410c" strokeWidth="1.5" />
      <path d="M12 187 q11 6 22 0 M30 189 l3 13" fill="none" stroke="#22c55e" strokeWidth="5" />
      <circle cx="21" cy="199" r="2" fill="#1f2937" stroke="none" /><circle cx="21" cy="207" r="2" fill="#1f2937" stroke="none" />
    </g>
  ),
  owl: (
    <g stroke="#78350f" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M8 168 l0 -13 l12 7 h7 l12 -7 l0 13 q6 34 -4 40 q-12 7 -23 0 q-10 -6 -4 -40z" fill="#c08457" />
      <ellipse cx="23.5" cy="197" rx="10" ry="12" fill="#fde8c8" stroke="none" /><path d="M19 191 l3 3 l3 -3 M24 197 l3 3 l3 -3 M17 199 l3 3 l3 -3" fill="none" strokeWidth="1.8" />
      <circle cx="16" cy="175" r="8.5" fill="#fff" /><circle cx="31" cy="175" r="8.5" fill="#fff" />
      <circle cx="17" cy="175" r="4.5" fill="#1f2937" stroke="none" /><circle cx="30" cy="175" r="4.5" fill="#1f2937" stroke="none" /><circle cx="18.5" cy="173.5" r="1.6" fill="#fff" stroke="none" /><circle cx="31.5" cy="173.5" r="1.6" fill="#fff" stroke="none" />
      <path d="M21 180 h5 l-2.5 6z" fill="#fbbf24" strokeWidth="1.5" />
      <path d="M7 184 q-5 12 2 20 M40 184 q5 12 -2 20" fill="none" strokeWidth="4" />
      <path d="M16 212 v3 M20 212 v3 M27 212 v3 M31 212 v3" stroke="#f59e0b" strokeWidth="3" />
    </g>
  ),
  redpanda: (
    <g stroke="#7c2d12" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M34 208 q20 2 16 -22 q-2 -10 -9 -4 q-4 6 -3 14z" fill="#ea580c" /><path d="M41 189 l9 -1 M40 198 l9 1" stroke="#fed7aa" strokeWidth="4" />
      <ellipse cx="22" cy="203" rx="14" ry="11" fill="#7c2d12" />
      <path d="M8 172 l-3 -16 l13 7z M36 172 l3 -16 l-13 7z" fill="#fff" />
      <circle cx="22" cy="180" r="17" fill="#ea580c" />
      <path d="M6 184 q2 -8 10 -6 q0 10 6 12 q6 -2 6 -12 q8 -2 10 6 q-2 13 -16 13 q-14 0 -16 -13z" fill="#fff" stroke="none" />
      <path d="M11 169 q4 -4 7 0 M26 169 q4 -4 7 0" fill="none" stroke="#fff" strokeWidth="4" />
      {face(22, 179, 7)}
      <ellipse cx="22" cy="186" rx="3.5" ry="2.5" fill="#451a03" stroke="none" /><path d="M18 190 q4 3 8 0" fill="none" strokeWidth="1.8" />
      <ellipse cx="15" cy="212" rx="5.5" ry="3" fill="#451a03" /><ellipse cx="29" cy="212" rx="5.5" ry="3" fill="#451a03" />
    </g>
  )
}

export const MORE_ITEMS = { ...HEAD, ...FACE, ...NECK, ...BODY, ...BACK, ...HAND, ...PAL, ...SET_ITEMS }
