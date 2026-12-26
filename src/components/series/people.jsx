// Nhan vat phim bo, ve nua nguoi trong khung 300x520. Mat, may, mieng dung chung de moi nguoi deu
// co du net mat; toc, ao, tuoi thi rieng.
function Eye({ x, mood, color, id }) {
  if (mood === 'happy') return <path d={`M${x - 13} 160q13-17 26 0`} fill="none" stroke="#2b1b2e" strokeWidth="5" strokeLinecap="round" />
  const big = mood === 'shock'
  const look = mood === 'think' ? 4 : 0
  return (
    <g className="film-blink" style={{ transformOrigin: `${x}px 158px` }}>
      <ellipse cx={x} cy="158" rx="13" ry={big ? 17 : 14.5} fill="#fff" />
      <clipPath id={`${id}-${x}`}><ellipse cx={x} cy="158" rx="13" ry={big ? 17 : 14.5} /></clipPath>
      <g clipPath={`url(#${id}-${x})`}>
        <ellipse cx={x + look} cy={159 - look} rx={big ? 6.5 : 9.5} ry={big ? 8 : 12.5} fill={color} />
        <ellipse cx={x + look} cy={160 - look} rx={big ? 3.4 : 5} ry={big ? 4.4 : 7} fill="#1a0f1d" />
        <circle cx={x + look + 3.6} cy={154 - look} r={big ? 2.2 : 3.8} fill="#fff" /><circle cx={x + look - 3.6} cy={165 - look} r="1.8" fill="#fff" opacity="0.85" />
        <path d={`M${x - 14} 142h28v5q-14-4-28 0Z`} fill="#2b1b2e" opacity="0.22" />
      </g>
      <path d={`M${x - 15} ${big ? 148 : 152}q15-${big ? 14 : 12} 30 0`} fill="none" stroke="#2b1b2e" strokeWidth="4.6" strokeLinecap="round" />
    </g>
  )
}

const BROWS = { sad: [-7, 3], shock: [-6, -6], think: [2, -5], happy: [-3, -3] }
export function Face({ id, mood, talking, eye, brow, lip = '#c4505e', blush = '#ff8f8f' }) {
  const [inner, outer] = BROWS[mood] ?? [0, 0]
  return (
    <g>
      <ellipse cx="112" cy="180" rx="13" ry="7.5" fill={blush} opacity="0.42" /><ellipse cx="188" cy="180" rx="13" ry="7.5" fill={blush} opacity="0.42" />
      <Eye x={124} mood={mood} color={eye} id={id} /><Eye x={176} mood={mood} color={eye} id={id} />
      <g fill="none" stroke={brow} strokeWidth="4.4" strokeLinecap="round"><path d={`M109 ${134 + outer}Q122 ${127 + outer / 2} 137 ${134 + inner}`} /><path d={`M191 ${134 + outer}Q178 ${127 + outer / 2} 163 ${134 + inner}`} /></g>
      <path d="M150 172q4 8-2 10" fill="none" stroke="#b56f5c" strokeWidth="2.6" strokeLinecap="round" />
      {talking
        ? <g className="film-talk" style={{ transformOrigin: '150px 197px' }}><path d="M138 194q12-4 24 0-2 16-12 16t-12-16Z" fill="#7d2337" /><path d="M143 206q7-6 14 0-3 4-7 4t-7-4Z" fill="#f08a92" /></g>
        : mood === 'shock' ? <ellipse cx="150" cy="200" rx="6" ry="8" fill="#7d2337" />
          : <path d={mood === 'sad' ? 'M139 203q11-9 22 0' : mood === 'think' ? 'M142 200q8-2 15 1' : 'M137 195q13 13 26 0'} fill="none" stroke={lip} strokeWidth="4" strokeLinecap="round" />}
      {mood === 'sad' && <path className="film-tear" d="M118 176q-7 11 0 14 7-3 0-14Z" fill="#8fd3ff" />}
    </g>
  )
}

function Yu(p) {
  return (
    <>
      <defs>
        <linearGradient id="yu-hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a2f4f" /><stop offset="1" stopColor="#24172f" /></linearGradient>
        <linearGradient id="yu-coat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd45a" /><stop offset="1" stopColor="#ee9a2e" /></linearGradient>
        <linearGradient id="yu-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe5d3" /><stop offset="1" stopColor="#f8c5ab" /></linearGradient>
      </defs>
      <path d="M150 58c-66 0-82 52-80 104 2 58-20 116 2 158h156c22-42 0-100 2-158 2-52-14-104-80-104Z" fill="url(#yu-hair)" />
      <path d="M58 520q-14-168 12-206 18-28 80-36 62 8 80 36 26 38 12 206Z" fill="url(#yu-coat)" />
      <path d="M84 296q18-46 66-46t66 46q-26 30-66 30t-66-30Z" fill="#f2b13c" /><path d="M98 292q18-28 52-28t52 28q-20 18-52 18t-52-18Z" fill="#c97a1f" />
      <path d="M130 228h40v44q-20 26-40 0Z" fill="#efb296" /><path d="M118 284q32 22 64 0l-8 26h-48Z" fill="#fff" />
      <path d="M150 312v208" stroke="#c97a1f" strokeWidth="4" />{[350, 400, 450].map((y) => <circle key={y} cx="162" cy={y} r="6" fill="#fff3cf" />)}
      <path d="M86 340q-10 90-6 180M214 340q10 90 6 180" stroke="#d98525" strokeWidth="4" fill="none" />
      <path d="M96 146c0-44 24-64 54-64s54 20 54 64c0 52-26 90-54 90s-54-38-54-90Z" fill="url(#yu-skin)" />
      <Face {...p} id="yu" eye="#7a4a2c" brow="#4a2f3f" />
      <path d="M92 162c-8-66 18-94 58-94s66 28 58 94c-6-22-14-38-26-50-4 14-12 20-20 22 4-8 6-14 6-22-18 20-40 26-56 26 4-4 8-8 10-14-14 8-24 20-30 38Z" fill="url(#yu-hair)" />
      <path d="M104 98q34-26 82-8" fill="none" stroke="#a57aa8" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
      <path d="M88 160q-12 60 2 118M212 160q12 60-2 118" stroke="url(#yu-hair)" strokeWidth="17" fill="none" strokeLinecap="round" />
      <g transform="translate(196 104)"><path d="M0 0q-14-14-18 0t18 6q14 8 18-4T0 0Z" fill="#ff6b7d" /><circle r="4" fill="#ffd0d6" /></g>
    </>
  )
}

// Hai anh em giong het nhau, chi khac ao va kinh. id khac nhau vi co canh ca hai cung hien.
function Chen({ id = 'ch', robe = ['#3f7f82', '#1f4a56'], glasses = true, ...p }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-robe`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={robe[0]} /><stop offset="1" stopColor={robe[1]} /></linearGradient>
        <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d3b6" /><stop offset="1" stopColor="#e0aa88" /></linearGradient>
      </defs>
      <path d="M40 520q-8-170 22-204 22-26 88-36 66 10 88 36 30 34 22 204Z" fill={`url(#${id}-robe)`} />
      <path d="M126 226h48v48q-24 24-48 0Z" fill="#cf9674" />
      <path d="M116 272l34 34 34-34 16 12-50 58-50-58Z" fill="#f4ead6" /><path d="M150 342v178" stroke="#f4ead6" strokeWidth="3" opacity="0.5" />
      {[370, 412, 454].map((y) => <g key={y} stroke="#f0c25c" strokeWidth="5" strokeLinecap="round"><path d={`M134 ${y}h32`} /><circle cx="150" cy={y} r="3.5" fill="#f0c25c" /></g>)}
      <g fill="none" stroke="#79b3b0" strokeWidth="3" opacity="0.6"><path d="M80 420q14-18 28 0t-14 18-14-18ZM196 460q14-18 28 0t-14 18-14-18Z" /></g>
      <ellipse cx="94" cy="164" rx="10" ry="15" fill="#e0aa88" /><ellipse cx="206" cy="164" rx="10" ry="15" fill="#e0aa88" />
      <path d="M94 142c0-46 24-66 56-66s56 20 56 66c0 60-28 96-56 96s-56-36-56-96Z" fill={`url(#${id}-skin)`} />
      <path d="M90 150q-10-60 26-78 34-18 68 0 36 18 26 78-6-34-18-44-42 12-84 0-12 10-18 44Z" fill="#eef0f2" /><path d="M118 80q30-12 62 0" stroke="#c5ccd4" strokeWidth="4" fill="none" />
      <circle cx="150" cy="58" r="17" fill="#eef0f2" /><path d="M126 66h48" stroke="#8b4a2f" strokeWidth="6" strokeLinecap="round" />
      <Face {...p} id={id} eye="#4f4033" brow="#dfe3e8" lip="#a5534a" blush="#f0906f" />
      <g fill="none" stroke="#c08a6a" strokeWidth="2.4" strokeLinecap="round"><path d="M132 112q18-5 36 0M136 102q14-4 28 0M100 164l-7-4M100 170h-8M200 164l7-4M200 170h8" /></g>
      <path d="M124 190q14-10 26-2 12-8 26 2 6 10 10 10-16 4-36-7-20 11-36 7 4 0 10-10Z" fill="#f7f8f9" /><path d="M128 212q22 14 44 0 6 38-22 66-28-28-22-66Z" fill="#f1f3f5" /><path d="M140 224q2 24 10 40M160 224q-2 24-10 40" stroke="#cfd5db" strokeWidth="2.5" fill="none" />
      {glasses && <g fill="none" stroke="#4c4238" strokeWidth="3"><circle cx="124" cy="160" r="20" /><circle cx="176" cy="160" r="20" /><path d="M144 158q6-4 12 0M104 158l-10-4M196 158l10-4" /></g>}
    </>
  )
}

const Bro = (p) => <Chen {...p} id="br" robe={['#a8623c', '#5f2f24']} glasses={false} />

function Man({ hat = true, ...p }) {
  return (
    <>
      <defs>
        <linearGradient id="mn-coat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3a3c52" /><stop offset="1" stopColor="#14141f" /></linearGradient>
        <linearGradient id="mn-skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c99a80" /><stop offset="0.5" stopColor="#edc4a6" /><stop offset="1" stopColor="#d9a486" /></linearGradient>
      </defs>
      <path d="M28 520q-6-170 26-206 24-24 96-34 72 10 96 34 32 36 26 206Z" fill="url(#mn-coat)" />
      <path d="M126 226h48v50q-24 22-48 0Z" fill="#b9856a" /><path d="M112 270l38 60 38-60 6 250h-88Z" fill="#23232f" /><path d="M112 266l-22 44 60 70M188 266l22 44-60 70" fill="none" stroke="#565a76" strokeWidth="9" strokeLinejoin="round" />
      <path d="M96 146c0-44 24-64 54-64s54 20 54 64c0 58-26 92-54 92s-54-34-54-92Z" fill="url(#mn-skin)" />
      <path d="M92 152q-6-40 10-54h96q16 14 10 54-8-18-12-30H104q-4 12-12 30Z" fill="#1c1822" />
      <Face {...p} id="mn" eye="#3d5a78" brow="#1c1822" lip="#94504a" blush="#d98a70" />
      <path d="M128 214q22 10 44 0-4 14-22 14t-22-14Z" fill="#4a3f45" opacity="0.4" />
      {hat ? (
        <>
        <path d="M66 112q84 34 168 0 8-8-8-14-76-16-152 0-16 6-8 14Z" fill="#12121b" /><path d="M96 98q-2-58 54-58t54 58q-54 14-108 0Z" fill="#262838" /><path d="M97 88q53 14 106 0v12q-53 14-106 0Z" fill="#8c3040" />
          <path d="M96 118q54 18 108 0v18q-54 12-108 0Z" fill="#000" opacity="0.25" />
        </>
      ) : <path d="M92 146q-10-76 58-80t58 80q-4-28-18-40-30 6-52-8-14 24-34 24-8 8-12 24Z" fill="#1c1822" />}
    </>
  )
}

const Dad = (p) => <Man {...p} hat={false} />

function Granny({ hair = ['#f7f8fa', '#cfd5dd'], coat = ['#e8475f', '#a81f45'], old = true, id = 'gr', ...p }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-coat`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={coat[0]} /><stop offset="1" stopColor={coat[1]} /></linearGradient>
        <linearGradient id={`${id}-skin`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbe0c8" /><stop offset="1" stopColor="#eebb9b" /></linearGradient>
        <linearGradient id={`${id}-hair`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={hair[0]} /><stop offset="1" stopColor={hair[1]} /></linearGradient>
      </defs>
      <circle cx="150" cy="58" r="30" fill={`url(#${id}-hair)`} /><path d="M112 46l76 20" stroke="#e0a93c" strokeWidth="5" strokeLinecap="round" /><circle cx="110" cy="45" r="8" fill="#3fae8d" /><path d="M108 52v18" stroke="#e0a93c" strokeWidth="2.5" /><circle cx="108" cy="73" r="4" fill="#ff6b7d" />
      <path d="M88 156q-8-86 62-88t62 88q0 36-12 56H100q-12-20-12-56Z" fill={`url(#${id}-hair)`} />
      <path d="M46 520q-8-168 20-202 24-28 84-38 60 10 84 38 28 34 20 202Z" fill={`url(#${id}-coat)`} />
      <path d="M128 226h44v50q-22 22-44 0Z" fill="#dda482" />
      <path d="M118 262q32 26 64 0l6 26q-38 26-76 0Z" fill={coat[1]} stroke="#f0c25c" strokeWidth="4" /><path d="M150 304q36 34 34 100v116" fill="none" stroke="#f0c25c" strokeWidth="5" />
      {[340, 392].map((y, i) => <path key={y} d={`M${168 + i * 12} ${y}h22`} stroke="#f0c25c" strokeWidth="6" strokeLinecap="round" />)}
      {[[96, 380], [128, 450], [86, 470], [220, 460]].map(([x, y]) => <g key={y + x} transform={`translate(${x} ${y})`} fill="#ffd0d8" opacity="0.85">{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy="-9" rx="6" ry="9" transform={`rotate(${r})`} />)}<circle r="4" fill="#f0c25c" /></g>)}
      <g fill="#fbf3e4" stroke="#d9c7a8" strokeWidth="1">{[-36, -24, -12, 0, 12, 24, 36].map((x) => <circle key={x} cx={150 + x} cy={300 + 16 - (x * x) / 90} r="6" />)}</g>
      <path d="M95 146c0-44 25-62 55-62s55 18 55 62c0 58-27 90-55 90s-55-32-55-90Z" fill={`url(#${id}-skin)`} />
      <path d="M92 152q-4-68 58-70 62 2 58 70-8-34-46-50-8 26-70 50Z" fill={`url(#${id}-hair)`} />
      <Face {...p} id={id} eye="#6a4630" brow={old ? '#b9bec7' : '#3a2a30'} blush="#ff8d86" lip="#d0405a" />
      {old && <g fill="none" stroke="#cf9676" strokeWidth="2.4" strokeLinecap="round"><path d="M103 166l-6-4M103 172h-7M197 166l6-4M197 172h7M126 190q-5 6-4 13M174 190q5 6 4 13" /></g>}
      <circle cx="94" cy="180" r="5" fill="#3fae8d" /><circle cx="206" cy="180" r="5" fill="#3fae8d" />
    </>
  )
}
const Aunt = (p) => <Granny {...p} id="au" hair={['#4a3440', '#231820']} coat={['#f0554a', '#b3252b']} old={false} />

const PEOPLE = { yu: Yu, chen: Chen, man: Man, bro: Bro, dad: Dad, granny: Granny, aunt: Aunt }

// Long thang vao svg cua canh, dung khi hai nguoi cung dung trong mot canh cham duoc
export function PersonAt({ name, x, y, h }) {
  const Art = PEOPLE[name]
  return <svg x={x} y={y} width={(h * 300) / 520} height={h} viewBox="0 0 300 520" overflow="visible"><Art mood="calm" /></svg>
}

export default function SeriesPerson({ name, mood, talking }) {
  const Art = PEOPLE[name]
  return (
    <svg viewBox="0 0 300 520" className="film-breathe h-full overflow-visible" aria-hidden="true">
      <Art mood={mood} talking={talking} />
    </svg>
  )
}
