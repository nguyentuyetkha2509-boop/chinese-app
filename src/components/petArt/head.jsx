// Mu, no, do doi dau. Ve theo toa do dau gau trong PandaPet: dau la hinh elip tam (100, 88).
// Dinh khung ve la y = -8, tu giai doan 3 dau khong ha xuong nua nen khong mon nao duoc vuot len tren.
const FLOWER = 'M-4.1 -5.7 A5 5 0 1 1 4.1 -5.7 A5 5 0 1 1 6.7 2.2 A5 5 0 1 1 0 7 A5 5 0 1 1 -6.7 2.2 A5 5 0 1 1 -4.1 -5.7z'

export const HEAD_ITEMS = {
  bow: (
    <g stroke="#be185d" strokeWidth="3" strokeLinejoin="round">
      <path d="M140 36 l-23 -14 q-6 13 0 27z M140 36 l23 -14 q6 13 0 27z" fill="#f472b6" />
      <circle cx="140" cy="36" r="7" fill="#fbcfe8" />
    </g>
  ),
  strawhat: (
    <g stroke="#b45309" strokeWidth="3">
      <path d="M68 40 q2 -36 32 -36 q30 0 32 36z" fill="#fde68a" />
      <path d="M67 34 q33 10 66 0 l1 9 q-34 10 -68 0z" fill="#ef4444" stroke="none" />
      <ellipse cx="100" cy="44" rx="58" ry="9" fill="#fbbf24" />
    </g>
  ),
  helmet: (
    <g stroke="#b45309" strokeWidth="3">
      <path d="M56 46 q2 -42 44 -42 q42 0 44 42z" fill="#fbbf24" />
      <path d="M92 5 h16 v40 h-16z" fill="#fde68a" />
      <rect x="48" y="41" width="104" height="10" rx="5" fill="#f59e0b" />
    </g>
  ),
  crown: (
    <g stroke="#b45309" strokeWidth="3" strokeLinejoin="round">
      <path d="M68 42 l-6 -34 l20 16 l18 -24 l18 24 l20 -16 l-6 34z" fill="#fbbf24" />
      <circle cx="100" cy="30" r="5" fill="#ec4899" />
      <circle cx="80" cy="33" r="3.5" fill="#3b82f6" />
      <circle cx="120" cy="33" r="3.5" fill="#14b8a6" />
    </g>
  ),
  wreath: (
    <g strokeLinejoin="round" strokeWidth="2.5">
      <path d="M46 62 q54 -52 108 0" fill="none" stroke="#15803d" strokeWidth="6" strokeLinecap="round" />
      <path d="M62 40 q-2 -14 10 -16 q6 10 -2 18z M84 34 q-2 -14 6 -18 q8 6 4 18z M106 34 q-4 -12 4 -18 q8 4 6 18z M130 42 q-8 -8 -2 -18 q12 2 10 16z" fill="#86efac" stroke="#15803d" />
      {[[51, 57, '#fde047', '#ca8a04'], [74, 42, '#f9a8d4', '#be185d'], [126, 42, '#c4b5fd', '#6d28d9'], [149, 57, '#fdba74', '#c2410c']].map(([x, y, fill, line]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d={FLOWER} fill={fill} stroke={line} />
          <circle r="3.8" fill="#fff" />
        </g>
      ))}
      <g transform="translate(100 36) scale(1.35)">
        <path d={FLOWER} fill="#fb7185" stroke="#be123c" strokeWidth="2" />
        <circle r="4" fill="#fef08a" />
      </g>
    </g>
  ),
  beret: (
    <g stroke="#9f1239" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M104 10 q0 -8 7 -11" fill="none" strokeWidth="6" />
      <path d="M52 50 q-22 -10 -8 -26 q18 -20 62 -18 q50 2 54 26 q2 14 -16 20z" fill="#f43f5e" />
      <path d="M58 26 q12 -10 30 -11" fill="none" stroke="#fda4af" strokeWidth="5" />
      <path d="M51 48 q49 -14 94 0 q4 9 -3 9 q-43 -13 -88 0 q-7 -1 -3 -9z" fill="#be123c" />
    </g>
  ),
  partyhat: (
    <g transform="rotate(8 100 44)" stroke="#6d28d9" strokeWidth="3" strokeLinejoin="round">
      <path d="M70 41 L100 2 L130 41 q-30 12 -60 0z" fill="#a78bfa" />
      <path d="M83 24 q16 8 28 -8 l7 10 q-20 18 -43 9z" fill="#fde047" stroke="none" />
      <path d="M70 41 L100 2 L130 41 q-30 12 -60 0z" fill="none" />
      <circle cx="86" cy="41" r="3" fill="#f9a8d4" stroke="none" />
      <circle cx="101" cy="42" r="3" fill="#5eead4" stroke="none" />
      <circle cx="116" cy="40" r="3" fill="#f9a8d4" stroke="none" />
      <circle cx="100" cy="6" r="8" fill="#f472b6" stroke="#be185d" />
    </g>
  ),
  ballcap: (
    <g stroke="#1d4ed8" strokeWidth="3" strokeLinejoin="round">
      <path d="M54 48 q0 -42 46 -42 q46 0 46 42z" fill="#60a5fa" />
      <path d="M74 46 q0 -38 26 -40 q26 2 26 40z" fill="#fff" />
      <path d="M100 15 l4 8 l9 1.3 l-6.5 6.2 l1.6 8.9 l-8.1 -4.2 l-8.1 4.2 l1.6 -8.9 l-6.5 -6.2 l9 -1.300z" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
      <path d="M52 46 q48 -12 96 0 q12 11 2 16 q-50 -14 -100 0 q-10 -5 2 -16z" fill="#3b82f6" />
      <path d="M60 50 q18 -5 34 -5" fill="none" stroke="#bfdbfe" strokeLinecap="round" />
      <circle cx="100" cy="5" r="5" fill="#3b82f6" />
    </g>
  ),
  propeller: (
    <g stroke="#15803d" strokeWidth="3" strokeLinejoin="round">
      <path d="M96 4 h8 v26 h-8z" fill="#fde047" stroke="#a16207" />
      <path d="M80 37 q0 -14 20 -14 q20 0 20 14 q-20 6 -40 0z" fill="#fbbf24" stroke="#a16207" />
      <path d="M100 6 q-14 -13 -40 -7 q-9 5 -1 11 q24 7 41 -4z" fill="#86efac" />
      <path d="M100 6 q14 13 40 7 q9 -5 1 -11 q-24 -7 -41 4z" fill="#4ade80" />
      <path d="M66 5 q10 -3 18 -1 M134 7 q-8 2 -16 0" fill="none" stroke="#dcfce7" strokeLinecap="round" />
      <circle cx="100" cy="6" r="5" fill="#fde047" stroke="#a16207" />
    </g>
  ),
  beanie: (
    <g stroke="#0f766e" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M53 50 q0 -38 47 -38 q47 0 47 38z" fill="#2dd4bf" />
      <path d="M61 30 l10 7 l10 -9 l10 9 l9 -9 l9 9 l10 -9 l10 9 l10 -7" fill="none" stroke="#fff" strokeWidth="4.5" />
      <path d="M52 44 q48 -10 96 0 q6 1 5 8 q-1 9 -7 8 q-46 -11 -92 0 q-6 1 -7 -8 q-1 -7 5 -8z" fill="#fef3c7" />
      <path d="M66 45 v8 M83 42 v8 M100 41 v8 M117 42 v8 M134 45 v8" fill="none" strokeWidth="2.5" />
      <path d="M91 15.5 a6 6 0 0 1 -3 -10 a6 6 0 0 1 7 -8 a6 6 0 0 1 10 0 a6 6 0 0 1 7 8 a6 6 0 0 1 -3 10 a9 6 0 0 1 -18 0z" fill="#fb923c" stroke="#c2410c" />
      <path d="M95 5 q2 -4 6 -4" fill="none" stroke="#fed7aa" />
    </g>
  ),
  conehat: (
    <g stroke="#a16207" strokeWidth="3" strokeLinejoin="round">
      <path d="M100 -4 L164 42 q2 5 -5 7 q-59 14 -118 0 q-7 -2 -5 -7z" fill="#fef3c7" />
      <path d="M81 11 q19 6 38 0 M64 24 q36 10 72 0 M48 36 q52 13 104 0" fill="none" stroke="#e2b95b" strokeWidth="2.5" />
      <g stroke="#be185d" strokeWidth="2">
        <path d="M100 39 q-16 2 -19 -11 q12 0 19 11 q7 -11 19 -11 q-3 13 -19 11z" fill="#f9a8d4" />
        <path d="M100 39 q-11 -10 0 -21 q11 11 0 21z" fill="#fbcfe8" />
      </g>
    </g>
  ),
  chefhat: (
    <g stroke="#64748b" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M68 40 q-24 0 -22 -18 q3 -16 22 -13 q8 -13 32 -13 q24 0 32 13 q19 -3 22 13 q2 18 -22 18z" fill="#fff" />
      <path d="M82 18 q4 6 3 14 M118 18 q-4 6 -3 14 M100 14 v18" fill="none" stroke="#cbd5e1" />
      <path d="M66 35 q34 -7 68 0 v15 q-34 -8 -68 0z" fill="#e2e8f0" />
      <path d="M100 45 q-9 -5 -5 -9 q3 -2 5 1 q2 -3 5 -1 q4 4 -5 9z" fill="#fb7185" stroke="none" />
    </g>
  ),
  bunnyears: (
    <g stroke="#db2777" strokeWidth="3" strokeLinejoin="round">
      <path d="M68 38 q-18 -38 -3 -42 q18 -2 23 38z" fill="#fff" />
      <path d="M73 30 q-10 -26 -5 -27 q8 1 12 25z" fill="#f9a8d4" stroke="none" />
      <path d="M112 34 q2 -36 20 -38 q22 0 30 26 q2 9 -6 8 q-12 -8 -22 -12 q-4 10 -4 20z" fill="#fff" />
      <path d="M134 18 q-4 -12 4 -15 q14 4 19 22 q-10 -7 -23 -7z" fill="#f9a8d4" stroke="none" />
      <path d="M44 62 q56 -58 112 0" fill="none" strokeWidth="9" strokeLinecap="round" />
      <path d="M44 62 q56 -58 112 0" fill="none" stroke="#f472b6" strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  santahat: (
    <g stroke="#991b1b" strokeWidth="3" strokeLinejoin="round">
      <path d="M58 48 Q66 2 104 -4 Q148 -4 173 30 L159 37 Q144 22 128 20 Q138 32 140 48z" fill="#ef4444" />
      <path d="M73 30 q8 -18 26 -24" fill="none" stroke="#fca5a5" strokeWidth="5" strokeLinecap="round" />
      <path d="M52 42 q48 -12 96 0 q9 3 7 10 q-2 9 -9 8 q-46 -12 -92 0 q-7 1 -9 -8 q-2 -7 7 -10z" fill="#fff" stroke="#94a3b8" />
      <circle cx="168" cy="37" r="11" fill="#fff" stroke="#94a3b8" />
    </g>
  ),
  headchick: (
    <g stroke="#ca8a04" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M100 4 q-7 -6 -2 -9 M101 4 q1 -7 7 -7" fill="none" />
            <path d="M72 26 q0 -24 28 -24 q28 0 28 24 q0 16 -28 16 q-28 0 -28 -16z" fill="#fde047" />
      <path d="M73 20 q-14 2 -11 14 q9 3 16 -4z M127 20 q14 2 11 14 q-9 3 -16 -4z" fill="#facc15" />
      <circle cx="90" cy="16" r="3.5" fill="#33284a" stroke="none" />
      <circle cx="110" cy="16" r="3.5" fill="#33284a" stroke="none" />
      <circle cx="84" cy="23" r="3.5" fill="#fb923c" stroke="none" opacity="0.6" />
      <circle cx="116" cy="23" r="3.5" fill="#fb923c" stroke="none" opacity="0.6" />
      <path d="M94 20 q6 -4 12 0 q-3 7 -6 7 q-3 0 -6 -7z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
      <path d="M85 43 v-4 M90 43 v-4 M110 43 v-4 M115 43 v-4" stroke="#ea580c" strokeWidth="4.5" />
    </g>
  ),
  headphones: (
    <g stroke="#6d28d9" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M34 80 C30 4 170 4 166 80" fill="none" strokeWidth="13" />
      <path d="M34 80 C30 4 170 4 166 80" fill="none" stroke="#a78bfa" strokeWidth="7" />
      <path d="M74 27 q26 -8 52 0" fill="none" stroke="#ede9fe" />
      <rect x="32" y="70" width="13" height="38" rx="6.5" fill="#ddd6fe" />
      <rect x="155" y="70" width="13" height="38" rx="6.5" fill="#ddd6fe" />
      <path d="M35 68 q-20 0 -20 21 q0 21 20 21z M165 68 q20 0 20 21 q0 21 -20 21z" fill="#a78bfa" />
      <path d="M27 95 q-7 -5 -4 -9 q2 -2 4 1 q2 -3 4 -1 q3 4 -4 9z M173 95 q-7 -5 -4 -9 q2 -2 4 1 q2 -3 4 -1 q3 4 -4 9z" fill="#fff" stroke="none" />
    </g>
  ),
  gradcap: (
    <g stroke="#1e1b4b" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M62 24 v24 q38 -9 76 0 v-24z" fill="#4338ca" />
      <path d="M100 -4 L170 17 L100 38 L30 17z" fill="#6366f1" />
      <path d="M48 17 L98 2" fill="none" stroke="#a5b4fc" strokeWidth="4" />
      <path d="M100 17 L150 25 V40" fill="none" stroke="#b45309" strokeWidth="5" />
      <path d="M100 17 L150 25 V40" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
      <path d="M145 40 h10 l3 18 h-16z" fill="#fbbf24" stroke="#b45309" />
      <circle cx="100" cy="17" r="4.5" fill="#fbbf24" stroke="#b45309" />
    </g>
  ),
  phoenixcrown: (
    <g stroke="#b45309" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M44 54 v36 M156 54 v36" fill="none" strokeWidth="3" />
      {[44, 156].map((x) => (
        <g key={x} fill="#fff">
          <circle cx={x} cy="66" r="4.5" />
          <circle cx={x} cy="77" r="4.5" />
          <path d={`M${x - 5} 87 h10 l2 13 h-14z`} fill="#ef4444" stroke="#991b1b" />
        </g>
      ))}
      <path d="M58 48 Q30 48 26 24 Q42 30 48 20 Q58 26 62 40z M142 48 Q170 48 174 24 Q158 30 152 20 Q142 26 138 40z" fill="#fbbf24" />
      <path d="M58 48 q-4 -44 42 -44 q46 0 42 44z" fill="#22d3ee" stroke="#0e7490" />
      <path d="M100 42 Q72 40 68 20 Q80 22 84 12 Q94 14 100 4 Q106 14 116 12 Q120 22 132 20 Q128 40 100 42z" fill="#fbbf24" />
      <path d="M100 38 q-13 -10 0 -22 q13 12 0 22z" fill="#ef4444" stroke="#991b1b" />
      {[[62, 21], [78, 7], [100, 1], [122, 7], [138, 21]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill="#fb7185" stroke="#be123c" />)}
      <path d="M50 44 q50 -11 100 0 q5 12 -2 15 q-48 -12 -96 0 q-7 -3 -2 -15z" fill="#fde047" />
      <path d="M68 48.5 h.1 M84 46.5 h.1 M100 46 h.1 M116 46.5 h.1 M132 48.5 h.1" stroke="#0d9488" strokeWidth="7" />
    </g>
  )
}
