// Ao (BODY), do cam tay phai (HAND), ban nho dung canh (PAL). Ve theo toa do than gau, tam bung (100, 168).
const INK = '#33284a'

// Mep ngoai cua ao trung khit vien than gau nen khong ho bung, khong thua vai.
const RX = 50.5
const RY = 43.5
const half = (y) => Math.round(RX * Math.sqrt(1 - ((y - 168) / RY) ** 2) * 10) / 10

// Dai vai ngang than tu y1 den y2, hai dau om theo bung, mep vong xuong cho tron.
export const band = (y1, y2, sag = 4) => {
  const a = half(y1)
  const b = half(y2)
  return `M${100 - a} ${y1} Q100 ${y1 + sag * 2} ${100 + a} ${y1} A${RX} ${RY} 0 0 1 ${100 + b} ${y2} Q100 ${y2 + sag * 2} ${100 - b} ${y2} A${RX} ${RY} 0 0 1 ${100 - a} ${y1}z`
}
// Than ao tu vai xuong gau o y.
export const top = (y, sag = 4) => {
  const b = half(y)
  return `M${100 - b} ${y} A${RX} ${RY} 0 1 1 ${100 + b} ${y} Q100 ${y + sag * 2} ${100 - b} ${y}z`
}
export const FULL = { cx: 100, cy: 168, rx: RX, ry: RY }

export const BODY_ITEMS = {
  tshirt: (
    <g stroke="#0f766e" strokeWidth="3" strokeLinejoin="round">
      <path d={top(192)} fill="#5eead4" />
      <path d="M76 141 q24 22 48 0" fill="none" stroke="#ccfbf1" strokeWidth="6" />
      <path d="M100 186 q-19 -11 -17 -21 q2 -9 10 -8 q5 1 7 6 q2 -5 7 -6 q8 -1 10 8 q2 10 -17 21z" fill="#f43f5e" stroke="#fff" />
      <path d="M89 166 q1 -4 4 -4" fill="none" stroke="#fecdd3" strokeLinecap="round" />
    </g>
  ),
  overalls: (
    <g stroke="#1e40af" strokeWidth="3" strokeLinejoin="round">
      <path d={top(182)} fill="#fde047" stroke="#ca8a04" />
      <path d="M78 141 q22 17 44 0" fill="none" stroke="#ca8a04" />
      <path d={band(177, 206, 2)} fill="#60a5fa" />
      <path d="M62 137 l10 -4 l13 26 l-9 4z M138 137 l-10 -4 l-13 26 l9 4z" fill="#3b82f6" />
      <path d="M75 157 h50 l4 26 h-58z" fill="#60a5fa" />
      <path d="M74 182 h52" stroke="#60a5fa" strokeWidth="8" />
      <path d="M89 168 h22 v9 q-11 9 -22 0z" fill="#93c5fd" strokeWidth="2.5" />
      <circle cx="81" cy="161" r="4" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
      <circle cx="119" cy="161" r="4" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
    </g>
  ),
  sweater: (
    <g strokeLinejoin="round">
      <path d={top(194)} fill="#a78bfa" />
      <path d={band(150, 157)} fill="#fef3c7" />
      <path d={band(164, 171)} fill="#f9a8d4" />
      <path d={band(178, 185)} fill="#fef3c7" />
      <path d={top(194)} fill="none" stroke="#6d28d9" strokeWidth="3" />
      <path d="M72 137 q28 26 56 0 v8 q-28 25 -56 0z" fill="#8b5cf6" stroke="#6d28d9" strokeWidth="3" />
      <path d="M84 148 v5 M92 151 v5 M100 152 v5 M108 151 v5 M116 148 v5" stroke="#6d28d9" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  jersey: (
    <g strokeLinejoin="round">
      <path d={top(190)} fill="#fff" />
      <path d="M66 139 Q74 132 82 128 V196 Q72 195 62 191z M91 125 h18 V197 h-18z M118 128 Q126 132 134 139 L138 191 Q128 195 118 196z" fill="#38bdf8" />
      <path d={top(190)} fill="none" stroke="#0369a1" strokeWidth="3" />
      <path d={band(188, 207, 2)} fill="#1e3a8a" stroke="#172554" strokeWidth="3" />
      <path d="M80 138 L100 157 L120 138" fill="#fff" stroke="#0369a1" strokeWidth="3" />
      <g fill="#fff" stroke="#fff" strokeWidth="11"><circle cx="100" cy="168" r="5" /><circle cx="100" cy="180" r="6" /></g>
      <g fill="#fff" stroke="#dc2626" strokeWidth="4.5"><circle cx="100" cy="168" r="5" /><circle cx="100" cy="180" r="6.5" /></g>
    </g>
  ),
  raincoat: (
    <g stroke="#b45309" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#facc15" />
      <path d={band(196, 203, 2)} fill="#fef9c3" stroke="none" />
      <ellipse {...FULL} fill="none" />
      <path d="M100 150 V211" fill="none" />
      <path d="M62 136 q38 30 76 0 q4 9 -6 15 q-18 11 -32 6 q-14 5 -32 -6 q-10 -6 -6 -15z" fill="#fde047" />
      <path d="M73 171 h16 v5 h-16z M111 171 h16 v5 h-16z" fill="#fde047" strokeWidth="2.5" />
      <g fill="#38bdf8" stroke="#0369a1" strokeWidth="2"><circle cx="100" cy="167" r="4" /><circle cx="100" cy="180" r="4" /><circle cx="100" cy="193" r="4" /></g>
    </g>
  ),
  suit: (
    <g stroke="#1e3a8a" strokeWidth="3" strokeLinejoin="round">
      <ellipse {...FULL} fill="#4f7cf0" />
      <path d="M76 134 h48 l-24 50z" fill="#fff" />
      <path d="M95 147 h10 l-2 7 h-6z M97 154 h6 l5 17 l-8 9 l-8 -9z" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <path d="M66 135 l13 -3 l21 52 l-23 -19 l5 -5 l-11 -4z M134 135 l-13 -3 l-21 52 l23 -19 l-5 -5 l11 -4z" fill="#3059cf" />
      <path d="M100 184 V211" fill="none" />
      <circle cx="107" cy="190" r="3.5" fill="#fbbf24" stroke="#b45309" strokeWidth="2" />
      <path d="M116 174 l3 -6 l4 4 l4 -4 l2 6z" fill="#fff" strokeWidth="2" />
    </g>
  ),
  tangjacket: (
    <g stroke="#991b1b" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#ef4444" />
      <g fill="#dc2626" stroke="#fbbf24" strokeWidth="2.5">
        <circle cx="77" cy="171" r="8" /><circle cx="123" cy="171" r="8" />
        <path d="M77 166 v10 M72 171 h10 M123 166 v10 M118 171 h10" />
      </g>
      <path d={band(197, 203, 2)} fill="#fbbf24" stroke="none" />
      <ellipse {...FULL} fill="none" />
      <path d="M100 150 V211" fill="none" />
      <path d="M77 135 q23 20 46 0 l1 8 q-8 10 -24 12 q-16 -2 -24 -12z" fill="#fbbf24" stroke="#b45309" />
      <path d="M91 162 h18 M91 174 h18 M91 186 h18" stroke="#fbbf24" strokeWidth="4" />
      <g fill="#fde68a" stroke="#b45309" strokeWidth="1.5"><circle cx="100" cy="162" r="3.5" /><circle cx="100" cy="174" r="3.5" /><circle cx="100" cy="186" r="3.5" /></g>
    </g>
  ),
  aodai: (
    <g stroke="#be185d" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#f472b6" />
      <path d="M80 135 h40 v13 q-7 9 -20 12 q-13 -3 -20 -12z" fill="#fbcfe8" />
      <path d="M100 148 v12" />
      <path d="M104 159 q14 1 24 12" fill="none" />
      <g fill="#fbbf24" stroke="none"><circle cx="109" cy="160" r="2.5" /><circle cx="117" cy="163" r="2.5" /><circle cx="125" cy="169" r="2.5" /></g>
      <path d="M99 191 Q96 201 101 209" fill="none" stroke="#15803d" />
      <g fill="#fff" stroke="#db2777" strokeWidth="2">
        <path d="M99 191 q-17 0 -18 -13 q12 0 18 13z M99 191 q17 0 18 -13 q-12 0 -18 13z" />
        <path d="M99 192 q-13 -8 -9 -20 q9 6 9 20z M99 192 q13 -8 9 -20 q-9 6 -9 20z" fill="#fce7f3" />
        <path d="M99 192 q-8 -12 0 -24 q8 12 0 24z" />
      </g>
    </g>
  ),
  dragonrobe: (
    <g stroke="#b45309" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <ellipse {...FULL} fill="#fcd34d" />
      <path d={band(196, 211, 0)} fill="#2563eb" stroke="none" />
      <path d="M62 205 q6 -8 12 0 q6 -8 12 0 q7 -8 14 0 q7 -8 14 0 q6 -8 12 0 q6 -8 12 0" fill="none" stroke="#e0f2fe" strokeWidth="3.5" />
      <ellipse {...FULL} fill="none" />
      <path d="M70 132 q30 24 60 0 l2 5 q-13 11 -32 12 q-19 -1 -32 -12z" fill="#dc2626" stroke="#991b1b" />
      <path d="M112 176 q17 3 13 10 q-9 8 -25 7 q-18 1 -24 -7 q-3 -8 3 -12" fill="none" stroke="#166534" strokeWidth="10" />
      <path d="M112 176 q17 3 13 10 q-9 8 -25 7 q-18 1 -24 -7 q-3 -8 3 -12" fill="none" stroke="#22c55e" strokeWidth="5.5" />
      <path d="M92 164 l-5 -12 M89 157 l-8 -1 M108 164 l5 -12 M111 157 l8 -1" fill="none" stroke="#92400e" strokeWidth="3.5" />
      <path d="M100 160 l9 1 l9 -1 l-2 7 l6 5 l-7 3 l1 7 l-16 4 l-16 -4 l1 -7 l-7 -3 l6 -5 l-2 -7 l9 1z" fill="#ef4444" stroke="#991b1b" strokeWidth="2" />
      <path d="M90 167 q10 -7 20 0 l1 7 q4 11 -11 11 q-15 0 -11 -11z" fill="#4ade80" stroke="#166534" strokeWidth="2" />
      <path d="M92 179 q-7 6 -13 1 M108 179 q7 6 13 1" fill="none" stroke="#fff" strokeWidth="2" />
      <g fill="#fff" stroke="none"><circle cx="95" cy="171" r="3.5" /><circle cx="105" cy="171" r="3.5" /></g>
      <g fill={INK} stroke="none"><circle cx="95.5" cy="171.5" r="2" /><circle cx="104.5" cy="171.5" r="2" /><circle cx="97" cy="178.5" r="1.2" /><circle cx="103" cy="178.5" r="1.2" /></g>
      <path d="M91 166 l7 2 M109 166 l-7 2" stroke="#166534" strokeWidth="2.5" />
    </g>
  )
}

// Ban chan de len can cam cho ra dang nam chat, cung mau voi canh tay nen lien khoi.
export const paw = (
  <g>
    <ellipse cx="154" cy="179" rx="10" ry="8.5" fill={INK} />
    <path d="M157 174 q5 1 5 5 M154 179 q5 1 5 5" fill="none" stroke="#6b5a8a" strokeWidth="2" strokeLinecap="round" />
  </g>
)

export const HAND_ITEMS = {
  lollipop: (
    <g strokeLinecap="round">
      <path d="M150 194 L171 138" stroke="#94a3b8" strokeWidth="7" />
      <path d="M150 194 L171 138" stroke="#fff" strokeWidth="3" />
      <circle cx="177" cy="121" r="17.5" fill="#fb7185" stroke="#be123c" strokeWidth="3" />
      <path d="M177 121 q4 -5 7 0 q2 8 -7 9 q-11 0 -10 -11 q2 -10 13 -9 q10 2 11 12" fill="none" stroke="#fff" strokeWidth="4" />
      {paw}
    </g>
  ),
  fan: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M153 182 L145 141 A42 42 0 0 1 195 184z" fill="#fef3c7" stroke="#b91c1c" strokeWidth="3" />
      <path d="M153 182 L145 141 A42 42 0 0 1 195 184z" fill="none" stroke="#b91c1c" strokeWidth="3" />
      <path d="M150 163 A20 20 0 0 1 172 183 L153 182z" fill="#ef4444" stroke="#b91c1c" strokeWidth="2.5" />
      <path d="M153 182 L159 140 M153 182 L174 146 M153 182 L187 158 M153 182 L194 171" stroke="#b91c1c" strokeWidth="1.8" />
      <g fill="#f472b6"><circle cx="172" cy="152" r="4.5" /><circle cx="180" cy="155" r="4.5" /><circle cx="179" cy="163" r="4.5" /><circle cx="171" cy="164" r="4.5" /><circle cx="167" cy="157.5" r="4.5" /></g>
      <circle cx="174" cy="158" r="3.5" fill="#fde047" />
      {paw}
    </g>
  ),
  tanghulu: (
    <g strokeLinecap="round">
      <path d="M149 197 L189 92" stroke="#a16207" strokeWidth="4.5" />
      <g fill="#ef4444" stroke="#991b1b" strokeWidth="3">
        <circle cx="164" cy="157" r="9.5" /><circle cx="170" cy="141" r="9.5" /><circle cx="176" cy="125" r="9.5" /><circle cx="182" cy="109" r="9.5" />
      </g>
      <path d="M160 154 q1 -3 4 -3 M166 138 q1 -3 4 -3 M172 122 q1 -3 4 -3 M178 106 q1 -3 4 -3" fill="none" stroke="#fff" strokeWidth="3" />
      {paw}
    </g>
  ),
  bouquet: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M146 137 q-7 -10 2 -15 q9 0 9 11z M190 152 q10 0 8 -10 q-6 -7 -13 0z" fill="#4ade80" stroke="#15803d" strokeWidth="2.5" />
      <path d="M150 192 L146 142 L188 160 L161 194z" fill="#fef9c3" stroke="#ca8a04" strokeWidth="3" />
      <path d="M155 186 L164 153" stroke="#ca8a04" strokeWidth="2" />
      {[[153, 139, '#f472b6', '#be185d'], [183, 152, '#c084fc', '#7e22ce'], [172, 128, '#fb7185', '#be123c']].map(([x, y, fill, line]) => (
        <g key={x} transform={`translate(${x} ${y})`} stroke={line} strokeWidth="2.2">
          {[0, 72, 144, 216, 288].map((a) => <circle key={a} cy="-7" r="5.5" fill={fill} transform={`rotate(${a})`} />)}
          <circle r="4.5" fill="#fde047" stroke="#ca8a04" />
        </g>
      ))}
      <circle cx="168" cy="147" r="5.5" fill="#fff" stroke="#f9a8d4" strokeWidth="2.5" />
      {paw}
      <path d="M160 187 l12 -4 l-1 12z M160 187 l-4 12 l10 0z" fill="#f472b6" stroke="#be185d" strokeWidth="2.5" />
    </g>
  ),
  microphone: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M148 193 L158 148 L174 154 L157 196 q-7 3 -9 -3z" fill="#8b5cf6" stroke="#5b21b6" strokeWidth="3" />
      <circle cx="171" cy="138" r="15" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
      <path d="M161 130 l19 18 M168 125 l16 15 M182 129 l-19 18 M175 125 l-16 15" stroke="#94a3b8" strokeWidth="2" />
      <path d="M156 146 l21 8" stroke="#fbbf24" strokeWidth="6" />
      <path d="M187 176 v-15 l8 -3 v14" fill="none" stroke="#ec4899" strokeWidth="2.5" />
      <circle cx="184.5" cy="176" r="3.5" fill="#ec4899" /><circle cx="192.5" cy="172" r="3.5" fill="#ec4899" />
      {paw}
    </g>
  ),
  umbrella: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M172 132 L152 191 q-3 10 7 11 q7 0 8 -7" fill="none" stroke="#92400e" strokeWidth="5" />
      <g transform="translate(-2 7) rotate(17 173 126)" stroke="#1d4ed8" strokeWidth="3">
        <path d="M174 96 v-7" />
        <path d="M151 131 q-1 -34 23 -35 q24 1 23 35 q-6 -6 -12 0 q-5.5 -6 -11 0 q-5.5 -6 -11 0 q-6 -6 -12 0z" fill="#38bdf8" />
        <path d="M163 131 q0 -27 11 -35 q11 8 11 35 q-5.5 -6 -11 0 q-5.5 -6 -11 0z" fill="#fef08a" />
      </g>
      {paw}
    </g>
  ),
  lantern: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M147 193 L179 126" stroke="#92400e" strokeWidth="5" />
      <path d="M179 126 v14" stroke="#b45309" strokeWidth="2.5" />
      <path d="M179 175 v18 M175 178 v11 M183 178 v11" stroke="#f59e0b" strokeWidth="3" />
      <ellipse cx="179" cy="158" rx="17" ry="15" fill="#ef4444" stroke="#991b1b" strokeWidth="3" />
      <ellipse cx="179" cy="158" rx="8" ry="15" fill="#fca5a5" stroke="#991b1b" strokeWidth="2" />
      <path d="M171 142 h16 M171 174 h16" stroke="#fbbf24" strokeWidth="6" />
      {paw}
    </g>
  ),
  housekey: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g transform="rotate(20 154 180)">
        <path d="M151 142 h8 v68 h-8z M159 190 h11 v7 h-5 v5 h5 v7 h-11z" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
        <circle cx="155" cy="125" r="20" fill="#fbbf24" stroke="#b45309" strokeWidth="3" />
        <path d="M155 111 l12 11 h-3 v12 h-18 v-12 h-3z" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
        <path d="M155 133 v-5" stroke="#ef4444" strokeWidth="5" />
        <path d="M140 122 q2 -8 8 -11" fill="none" stroke="#fef3c7" strokeWidth="3.5" />
      </g>
      {paw}
    </g>
  ),
  goldstaff: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M146 201 L189 89" stroke="#991b1b" strokeWidth="13" />
      <path d="M146 201 L189 89" stroke="#ef4444" strokeWidth="7" />
      <path d="M147 198 L143 208 M181 110 L190 86" stroke="#b45309" strokeWidth="17" />
      <path d="M147 198 L143 208 M181 110 L190 86" stroke="#fbbf24" strokeWidth="11" />
      <path d="M177 107 l10 4 M181 97 l10 4" stroke="#b45309" strokeWidth="2.5" />
      <path d="M169 142 q6 0 7 -7 M163 158 q6 0 7 -7" fill="none" stroke="#fde047" strokeWidth="3" />
      <path d="M188 128 q1 7 7 8 q-6 1 -7 8 q-1 -7 -7 -8 q6 -1 7 -8z" fill="#fde047" stroke="#d97706" strokeWidth="1.5" />
      {paw}
    </g>
  )
}

// Mat hai cham sang va ma hong dung chung cho cac ban nho.
export const face = (x, y, gap = 6, r = 3) => (
  <g stroke="none">
    <ellipse cx={x - gap - 3.5} cy={y + 5.5} rx="3" ry="2" fill="#fb7185" opacity="0.7" />
    <ellipse cx={x + gap + 3.5} cy={y + 5.5} rx="3" ry="2" fill="#fb7185" opacity="0.7" />
    {[x - gap, x + gap].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={y} r={r} fill={INK} />
        <circle cx={cx + 1} cy={y - 1.2} r={r * 0.4} fill="#fff" />
      </g>
    ))}
  </g>
)

export const PAL_ITEMS = {
  duckling: (
    <g stroke="#ca8a04" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M15 211 l-5 3 h10z M30 211 l-5 3 h10z" fill="#fb923c" stroke="#c2410c" />
      <path d="M6 192 q-5 1 -3 -5 q8 -2 10 3 q24 -5 28 7 q0 15 -18 15 q-18 0 -17 -20z" fill="#fde047" />
      <path d="M12 198 q4 10 14 5 q3 -6 -2 -8z" fill="#facc15" />
      <circle cx="25" cy="177" r="15" fill="#fde047" />
      <path d="M23 163 q-5 -7 1 -9 q0 4 5 3 q-2 2 -2 5" fill="#fde047" />
      {face(26, 176, 7)}
      <path d="M20 181 q6 -5 12 0 q3 4 -6 5 q-9 -1 -6 -5z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
    </g>
  ),
  bunny: (
    <g stroke="#db2777" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="38" cy="204" r="5" fill="#fff" />
      <path d="M15 175 q-9 -21 0 -24 q8 0 6 23z M31 175 q10 -21 1 -24 q-8 0 -7 23z" fill="#fff" />
      <path d="M15.5 170 q-3 -12 0 -13 M31 170 q4 -12 1 -13" fill="none" stroke="#f9a8d4" strokeWidth="3.5" />
      <ellipse cx="23" cy="202" rx="13" ry="11.5" fill="#fff" />
      <circle cx="23" cy="182" r="15" fill="#fff" />
      {face(23, 181, 7)}
      <path d="M21 185.5 h4 l-2 2.500z" fill="#f472b6" strokeWidth="1.5" />
      <ellipse cx="16" cy="211.5" rx="5.5" ry="3" fill="#fff" /><ellipse cx="30" cy="211.5" rx="5.5" ry="3" fill="#fff" />
      <path d="M23 209 l-5 -12 q5 -4 10 0z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
      <path d="M23 196 q-5 -5 -6 -2 M23 196 q5 -5 6 -2" fill="none" stroke="#16a34a" />
    </g>
  ),
  kitten: (
    <g stroke="#c2410c" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M33 207 q12 0 9 -13" fill="none" strokeWidth="8" />
      <path d="M33 207 q12 0 9 -13" fill="none" stroke="#fb923c" strokeWidth="3.5" />
      <ellipse cx="22" cy="202" rx="13" ry="11.5" fill="#fdba74" />
      <ellipse cx="22" cy="205" rx="7" ry="8" fill="#fff" stroke="none" />
      <path d="M8 177 l-1 -18 l11 8 q4 -1 8 0 l11 -8 l-1 18z" fill="#fb923c" />
      <ellipse cx="22" cy="180" rx="17" ry="14" fill="#fdba74" />
      <path d="M22 167.5 v6 M16 168.5 v4 M28 168.5 v4" />
      {face(22, 180, 7.5)}
      <path d="M18.5 185 q2 3 3.5 0 q1.5 3 3.5 0" fill="none" strokeWidth="1.8" />
      <ellipse cx="15" cy="211.5" rx="5" ry="3" fill="#fff" /><ellipse cx="29" cy="211.5" rx="5" ry="3" fill="#fff" />
      <path d="M12 193.5 q10 5 20 0" fill="none" stroke="#2563eb" strokeWidth="3.5" />
      <circle cx="22" cy="197.5" r="3" fill="#fde047" stroke="#a16207" strokeWidth="1.5" />
    </g>
  ),
  penguin: (
    <g stroke="#1e3a8a" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="15" cy="211.5" rx="6" ry="3" fill="#fb923c" stroke="#c2410c" /><ellipse cx="31" cy="211.5" rx="6" ry="3" fill="#fb923c" stroke="#c2410c" />
      <path d="M8 190 q-7 6 -5 14 q6 -1 8 -7z M38 190 q7 6 5 14 q-6 -1 -8 -7z" fill="#3b82f6" />
      <path d="M23 159 q17 0 17 25 q2 27 -17 27 q-19 0 -17 -27 q0 -25 17 -25z" fill="#3b82f6" />
      <path d="M23 176 q-4 -7 -9 -5 q-7 6 -1 14 q-3 22 10 22 q13 0 10 -22 q6 -8 -1 -14 q-5 -2 -9 5z" fill="#fff" stroke="none" />
      {face(23, 178, 6.5)}
      <path d="M19 182.5 h8 l-4 5z" fill="#fb923c" stroke="#c2410c" strokeWidth="1.8" />
      <path d="M9 191 q14 7 28 0" fill="none" stroke="#ef4444" strokeWidth="5" />
      <path d="M31 194 l2 9" stroke="#ef4444" strokeWidth="5" />
    </g>
  ),
  robot: (
    <g stroke="#0f766e" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M23 166 v-8" />
      <circle className="pet-twinkle" cx="23" cy="156" r="4" fill="#f43f5e" stroke="#9f1239" />
      <path d="M9 197 q-6 2 -5 9 M37 197 q6 2 5 9" fill="none" strokeWidth="4.5" />
      <path d="M12 207 h9 v7 h-11z M25 207 h9 l2 7 h-11z" fill="#0d9488" />
      <rect x="10" y="190" width="26" height="19" rx="6" fill="#99f6e4" />
      <path d="M2 176 h42 v7 h-42z" fill="#0d9488" />
      <rect x="5" y="166" width="36" height="26" rx="9" fill="#5eead4" />
      <rect x="10" y="171" width="26" height="16" rx="6" fill="#134e4a" stroke="none" />
      <path d="M15 179 q2.5 -5 5 0 M26 179 q2.5 -5 5 0 M20.5 183 q2.5 2 5 0" fill="none" stroke="#fde047" />
      <path d="M23 205 q-6 -4 -5 -7 q3 -3 5 0 q2 -3 5 0 q1 3 -5 7z" fill="#f43f5e" stroke="none" />
    </g>
  ),
  babydragon: (
    <g stroke="#15803d" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M31 210 q13 2 11 -11 l3 -4 l-7 -2 l-3 6 l3 1 q0 5 -8 2z" fill="#4ade80" />
      <path d="M11 196 q-10 -1 -9 -13 q5 1 6 4 q4 -1 7 4z M34 196 q10 -1 10 -13 q-5 1 -6 4 q-4 -1 -7 4z" fill="#fde047" stroke="#ca8a04" />
      <ellipse cx="22" cy="202" rx="13" ry="11.5" fill="#4ade80" />
      <ellipse cx="22" cy="204" rx="7.5" ry="8.5" fill="#fef9c3" stroke="none" />
      <path d="M18 202 h8 M18 206 h8" stroke="#fbbf24" strokeWidth="2" />
      <path d="M12 168 q-7 -6 -5 -15 q3 5 7 5 q2 4 4 8z M32 168 q7 -6 5 -15 q-3 5 -7 5 q-2 4 -4 8z" fill="#fbbf24" stroke="#b45309" />
      <path d="M17 167 l1 -8 l4 4 l4 -4 l1 8z" fill="#ef4444" stroke="#991b1b" />
      <path d="M22 165 q16 0 16 13 q0 15 -16 15 q-16 0 -16 -15 q0 -13 16 -13z" fill="#4ade80" />
      <ellipse cx="22" cy="186" rx="9.5" ry="5.5" fill="#bbf7d0" stroke="none" />
      {face(22, 176, 7.5, 3.4)}
      <path d="M19 184 v0.1 M25 184 v0.1" />
      <path d="M18 188 q4 3 8 0" fill="none" strokeWidth="2" />
      <ellipse cx="15" cy="211.5" rx="5.5" ry="3" fill="#4ade80" /><ellipse cx="29" cy="211.5" rx="5.5" ry="3" fill="#4ade80" />
    </g>
  )
}
