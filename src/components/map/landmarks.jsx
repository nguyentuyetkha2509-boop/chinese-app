// Hinh ve dia danh tren ban do phieu luu. Moi hinh dung quanh goc (0,0) o giua chan, y am la len
// cao, nam gon trong khung rong 124 va cao 88 de khong de len con duong ben canh.
import { ART_H } from './landmarksH'

export const INK = '#33284a'
export const E = { stroke: INK, strokeWidth: 2, strokeLinejoin: 'round', strokeLinecap: 'round' }
export const T = { stroke: INK, strokeWidth: 1.3, strokeLinejoin: 'round', strokeLinecap: 'round' }

const range = (n) => Array.from({ length: n }, (_, i) => i)

export const Tree = ({ x = 0, y = 0, s = 1, c = '#4caf6e' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-2.5" y="-12" width="5" height="12" fill="#8a5a3c" {...T} />
    <circle cx="0" cy="-22" r="13" fill={c} {...E} />
    <circle cx="-4" cy="-26" r="3.4" fill="#fff" opacity="0.4" />
  </g>
)
export const Fir = ({ x = 0, y = 0, s = 1, snow }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-2.5" y="-8" width="5" height="8" fill="#8a5a3c" {...T} />
    <path d="M-13 -7 L0 -24 L13 -7z M-10 -18 L0 -34 L10 -18z" fill={snow ? '#d9ecf7' : '#2f8f63'} {...E} />
  </g>
)
export const Bamboo = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-8, 34], [0, 44], [8, 30]].map(([bx, h]) => (
      <g key={bx}><rect x={bx - 2.5} y={-h} width="5" height={h} rx="2" fill="#6cc070" {...T} /><path d={`M${bx - 2.5} ${-h * 0.4} h5 M${bx - 2.5} ${-h * 0.7} h5 M${bx + 2} ${-h * 0.8} q9 -7 11 1 q-6 4 -11 -1`} fill="#4caf6e" {...T} /></g>
    ))}
  </g>
)
export const Cactus = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-4 0 V-28 a4 4 0 0 1 8 0 V0z M-4 -10 h-6 v-9 M4 -14 h6 v-8" fill="#4caf6e" {...E} /></g>
)

export const Cloud = ({ x, y, s = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-16 0 a7 7 0 0 1 3 -13 a10 10 0 0 1 18 -3 a8 8 0 0 1 11 16z" fill="#fff" {...T} />

const Panes = ({ x, y, cols, rows, dx = 11, dy = 12, w = 7, h = 8, fill = '#fff3b8' }) => range(cols * rows).map((i) => (
  <rect key={i} x={x + (i % cols) * dx} y={y + Math.floor(i / cols) * dy} width={w} height={h} rx="1" fill={fill} {...T} strokeWidth="0.8" />
))
export const Sign = ({ y, text, w = 50, fill = '#fff', color = INK, size = 11 }) => (
  <g><rect x={-w / 2} y={y - 12} width={w} height="16" rx="4" fill={fill} {...T} /><text x="0" y={y} textAnchor="middle" fontSize={size} fontWeight="800" fill={color}>{text}</text></g>
)

// Tiem nho co mai hien soc: dung chung cho cac quan, khac nhau o mau, chu bien va mon bay truoc cua
export const Shop = ({ c, d = '#fff', wall = '#fff6e6', sign, icon }) => (
  <>
    <rect x="-46" y="-56" width="92" height="56" rx="3" fill={wall} {...E} />
    <path d="M-52 -56 L-44 -76 H44 L52 -56z" fill={c} {...E} />
    <Sign y={-62} text={sign} w={sign.length * 13 + 12} />
    {range(8).map((i) => <path key={i} d={`M${-52 + i * 13} -56 h13 v7 a6.5 5 0 0 1 -13 0z`} fill={i % 2 ? d : c} {...T} />)}
    <rect x="-38" y="-36" width="42" height="24" rx="2" fill="#cfeaff" {...T} />
    <text x="-17" y="-17" textAnchor="middle" fontSize="19">{icon}</text>
    <rect x="14" y="-38" width="22" height="38" rx="2" fill={c} {...T} /><circle cx="32" cy="-18" r="1.6" fill="#ffd95e" />
  </>
)
// Nha cao tang kinh
export const Tower = ({ c = '#8ec5f4', sign, icon }) => (
  <>
    <rect x="-48" y="-46" width="30" height="46" rx="2" fill="#d9e6f5" {...E} /><Panes x={-43} y={-40} cols={2} rows={3} />
    <rect x="-20" y="-84" width="42" height="84" rx="3" fill={c} {...E} /><Panes x={-14} y={-66} cols={3} rows={4} fill="#eaf7ff" />
    <rect x="20" y="-58" width="28" height="58" rx="2" fill="#f7d9c4" {...E} /><Panes x={24} y={-51} cols={2} rows={4} />
    <rect x="-7" y="-14" width="16" height="14" fill="#fff" {...T} />
    <Sign y={-71} text={sign} w={sign.length * 11 + 6} size={9.5} />
    {icon && <text x="40" y="0" textAnchor="middle" fontSize="20">{icon}</text>}
  </>
)
// Toa nha cong cong co cot da
const Hall = ({ c = '#f4e6cf', roof = '#c98b52', sign, icon }) => (
  <>
    <rect x="-52" y="-6" width="104" height="6" fill="#d8cdbd" {...E} />
    <rect x="-46" y="-46" width="92" height="40" fill={c} {...E} />
    {[-38, -18, 10, 30].map((x) => <rect key={x} x={x} y="-44" width="8" height="38" rx="2" fill="#fff" {...T} />)}
    <rect x="-7" y="-28" width="14" height="22" rx="6" fill="#8a5a3c" {...T} />
    <path d="M-54 -46 L0 -78 L54 -46z" fill={roof} {...E} />
    <text x="0" y="-52" textAnchor="middle" fontSize="15">{icon}</text>
    <Sign y={-34} text={sign} w={sign.length * 12 + 8} size={10} />
  </>
)
const Eave = ({ y, w, c }) => <path d={`M${-w / 2 - 9} ${y + 3} q7 -2 13 -14 H${w / 2 - 4} q6 12 13 14 q-6 3 -11 1 H${-w / 2 + 2} q-5 2 -11 -1z`} fill={c} {...E} />
// Lau mai cong: co cung, chua, nha hat
const Pagoda = ({ c = '#e85d5d', roof = '#f0b429', tiers = 2, sign, icon }) => (
  <>
    <rect x="-52" y="-7" width="104" height="7" fill="#e6ddd0" {...E} />
    <rect x="-42" y="-36" width="84" height="29" fill={c} {...E} />
    {[-34, -20, 14, 28].map((x) => <rect key={x} x={x} y="-34" width="6" height="27" fill="#fff" opacity="0.35" />)}
    <rect x="-9" y="-26" width="18" height="19" fill="#7a2f2f" {...T} />
    <Eave y={-38} w={96} c={roof} />
    <rect x="-28" y="-62" width="56" height="14" fill={c} {...E} />
    <Sign y={-52} text={sign} w={sign.length * 11 + 8} size={9} />
    <Eave y={-63} w={66} c={roof} />
    {tiers > 2 && <><rect x="-14" y="-82" width="28" height="8" fill={c} {...E} /><Eave y={-81} w={32} c={roof} /></>}
    {icon && <text x="50" y="1" textAnchor="middle" fontSize="20">{icon}</text>}
  </>
)
const Lanterns = ({ y = -40, xs = [-44, 44] }) => xs.map((x) => (
  <g key={x}><path d={`M${x} ${y - 14} v6 M${x} ${y + 10} v7`} {...T} /><ellipse cx={x} cy={y + 1} rx="8" ry="9" fill="#ef4444" {...T} /><path d={`M${x - 5} ${y - 8} h10 M${x - 5} ${y + 10} h10`} stroke="#ffd95e" strokeWidth="3" /></g>
))
const Peaks = ({ c = '#7fae8c', snow }) => (
  <>
    <path d="M-62 0 L-32 -52 L-6 -8 L18 -84 L62 0z" fill={c} {...E} />
    {snow && <path d="M-43 -33 L-32 -52 L-20 -32 l-6 4 l-6 -5 l-6 5z M2 -34 L18 -84 L37 -47 l-7 6 l-7 -7 l-8 8 l-6 -6z" fill="#fff" {...T} />}
  </>
)
const Water = ({ y = -18, h = 18, w = 124, c = '#5bb8ea' }) => (
  <g><rect x={-w / 2} y={y} width={w} height={h} rx="8" fill={c} {...E} /><path d={`M${-w / 2 + 12} ${y + 8} q5 -4 10 0 t10 0 M${w / 2 - 40} ${y + 11} q5 -4 10 0 t10 0`} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" /></g>
)
const Boat = ({ x, y, sail = '#fff' }) => <g transform={`translate(${x} ${y})`}><path d="M0 -6 V-28 L14 -10z" fill={sail} {...T} /><path d="M-15 -6 H17 L11 4 H-9z" fill="#c98b52" {...T} /></g>
const ArchBridge = ({ y = 0 }) => <path transform={`translate(0 ${y})`} d="M-50 0 Q0 -52 50 0 H34 Q0 -30 -34 0z" fill="#e9dcc7" {...E} />

const Skyline = ({ night, extra }) => (
  <>
    {[[-58, 40, '#7c6fd0'], [-40, 58, '#5aa0e0'], [22, 66, '#e07ab0'], [42, 46, '#6fb8a8']].map(([x, h, c]) => <g key={x}><rect x={x} y={-h} width="18" height={h} rx="2" fill={c} {...E} /><Panes x={x + 3.5} y={-h + 6} cols={2} rows={Math.floor((h - 8) / 10)} dx={6.5} dy={10} w={4.5} h={6} fill={night ? '#ffe48a' : '#eaf7ff'} /></g>)}
    <path d="M-13 0 L-2 -36 M13 0 L2 -36" {...E} strokeWidth="3" /><rect x="-2.5" y="-86" width="5" height="70" fill="#e8d9f2" {...T} />
    <circle cx="0" cy="-28" r="11" fill="#f06ba8" {...E} /><circle cx="0" cy="-58" r="8" fill="#f06ba8" {...E} />
    {extra}
  </>
)
const Homes = ({ sign, icon }) => (
  <>
    {[[-34, '#ffd9a8', '#e8792b'], [30, '#cfe8ff', '#3b6fd4']].map(([x, w, r]) => (
      <g key={x} transform={`translate(${x} 0)`}><rect x="-24" y="-36" width="48" height="36" fill={w} {...E} /><path d="M-30 -36 L0 -64 L30 -36z" fill={r} {...E} /><rect x="-7" y="-20" width="14" height="20" rx="2" fill="#8a5a3c" {...T} /><rect x="-19" y="-28" width="9" height="9" fill="#fff3b8" {...T} /><rect x="10" y="-28" width="9" height="9" fill="#fff3b8" {...T} /></g>
    ))}
    <Sign y={-68} text={sign} w={sign.length * 12 + 8} size={10} fill="#ffd95e" />
    <text x="-2" y="2" textAnchor="middle" fontSize="18">{icon}</text>
  </>
)

const ART = {
  park: () => <><Tree x={-44} s={1.3} /><Tree x={46} s={1.1} c="#7cc46a" /><ellipse cx="2" cy="-5" rx="30" ry="8" fill="#bfe9ff" {...E} /><path d="M-3 -8 V-26 H7 V-8" fill="#e6ddd0" {...E} /><path d="M2 -28 q-16 -18 -20 14 M2 -28 q16 -18 20 14 M2 -28 v-10" fill="none" stroke="#5bb8ea" strokeWidth="3" strokeLinecap="round" /><text x="26" y="2" fontSize="14">🌷</text><text x="-32" y="3" fontSize="14">🌻</text></>,
  market: () => <>{[[-34, '#ef4444', '🍎'], [4, '#22a06b', '🥬'], [40, '#f0a020', '🍉']].map(([x, c, f], i) => <g key={x} transform={`translate(${x} ${i === 1 ? -14 : 0})`}><path d="M-17 -14 V-44 M17 -14 V-44" {...E} /><rect x="-19" y="-18" width="38" height="18" fill="#d9a56b" {...E} /><text x="0" y="-15" textAnchor="middle" fontSize="15">{f}</text><path d="M-23 -40 L-17 -56 H17 L23 -40z" fill={c} {...E} /><path d="M-8 -56 L-9 -40 M8 -56 L9 -40" stroke="#fff" strokeWidth="5" /></g>)}</>,
  train: () => <><rect x="-54" y="-54" width="60" height="44" fill="#ffe3c2" {...E} /><path d="M-60 -54 L-24 -78 L12 -54z" fill="#e85d5d" {...E} /><circle cx="-24" cy="-62" r="6.5" fill="#fff" {...T} /><path d="M-24 -62 v-4 M-24 -62 h3" {...T} /><Panes x={-46} y={-42} cols={4} rows={1} w={8} h={12} dx={12} /><path d="M-62 -2 H62 M-62 -7 H62" stroke="#8a5a3c" strokeWidth="2.5" /><g transform="translate(26 -8)"><rect x="-22" y="-22" width="50" height="18" rx="4" fill="#22a06b" {...E} /><rect x="-22" y="-34" width="20" height="14" rx="2" fill="#22a06b" {...E} /><rect x="-18" y="-30" width="11" height="8" fill="#cfeaff" {...T} /><rect x="14" y="-32" width="7" height="10" fill="#ef4444" {...T} />{[-13, 4, 20].map((x) => <circle key={x} cx={x} cy="-3" r="6" fill="#ffd95e" {...E} />)}</g><Cloud x={52} y={-46} s={0.6} /></>,
  beach: () => <><path d="M-62 0 Q-30 -26 62 -14 V0z" fill="#ffe2a0" {...E} /><Water y={-34} h={18} /><path d="M-62 0 Q-20 -24 62 -12 V0z" fill="#ffe2a0" {...E} /><Boat x={32} y={-26} sail="#ff8f8f" /><path d="M-34 -6 q4 -28 -4 -48" fill="none" stroke="#8a5a3c" strokeWidth="6" strokeLinecap="round" /><path d="M-38 -54 q-20 -8 -24 8 q12 -8 24 -8 q-8 -16 8 -20 q-6 10 -8 20 q14 -12 24 2 q-12 -4 -24 -2" fill="#4caf6e" {...E} /><path d="M4 -6 V-30" {...E} /><path d="M-14 -28 a18 13 0 0 1 36 0z" fill="#ef4444" {...E} /></>,
  teahouse: () => <><Pagoda c="#d9a56b" roof="#22806b" sign="茶馆" /><Lanterns y={-24} /></>,
  greatwall: () => <><path d="M-62 0 Q-30 -46 0 -30 T62 -40 V0z" fill="#8fc27a" {...E} /><path d="M-60 -10 L-30 -36 L0 -28 L34 -50 L62 -44 V-28 L34 -34 L0 -10 L-30 -18 L-60 6z" fill="#e0c398" {...E} />{[[-30, -36], [34, -50]].map(([x, y]) => <g key={x}><rect x={x - 12} y={y - 22} width="24" height="38" fill="#d3b07e" {...E} /><path d={`M${x - 15} ${y - 22} v-8 h7 v5 h5 v-5 h6 v5 h5 v-5 h7 v8z`} fill="#d3b07e" {...E} /><rect x={x - 4} y={y - 12} width="8" height="11" rx="4" fill={INK} /></g>)}<path d="M34 -80 V-88 l13 4 l-13 4" fill="#ef4444" {...T} /></>,
  hotpot: () => <><Shop c="#dc2626" d="#ffd95e" sign="火锅" icon="🍲" /><Cloud x={-30} y={-78} s={0.5} /></>,
  snow: () => <><Peaks c="#9db7d6" snow /><Fir x={-46} s={0.9} snow /><Fir x={48} s={0.8} snow /><g transform="translate(-10 0)"><circle cx="0" cy="-9" r="9" fill="#fff" {...E} /><circle cx="0" cy="-23" r="6.5" fill="#fff" {...E} /><path d="M-4 -30 h8 v-5 h-8z" fill={INK} /></g></>,
  newhome: () => <Homes sign="看房" icon="🔑" />,
  library: () => <Hall roof="#3b6fd4" sign="图书馆" icon="📖" />,
  nightmarket: () => <><path d="M-58 -58 Q0 -40 58 -58" fill="none" {...T} />{[-44, -22, 0, 22, 44].map((x, i) => <circle key={x} cx={x} cy={-50 + (i === 2 ? 5 : i % 4 ? 3 : 0)} r="6.5" fill={i % 2 ? '#ffd95e' : '#ef4444'} {...T} />)}{[[-34, '#e85d5d', '🍢'], [2, '#8b5cf6', '🍜'], [38, '#f0a020', '🍡']].map(([x, c, f]) => <g key={x} transform={`translate(${x} 0)`}><rect x="-16" y="-17" width="32" height="17" fill="#ffe08a" {...E} /><text x="0" y="-14" textAnchor="middle" fontSize="15">{f}</text><path d="M-20 -30 L-15 -42 H15 L20 -30z" fill={c} {...E} /></g>)}</>,
  zoo: () => <><path d="M-54 0 V-44 H-38 V0 M38 0 V-44 H54 V0" fill="#d9a56b" {...E} /><path d="M-60 -44 Q0 -86 60 -44 V-32 Q0 -72 -60 -32z" fill="#4caf6e" {...E} /><text x="0" y="-48" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">动物园</text><text x="-16" y="0" textAnchor="middle" fontSize="28">🦒</text><text x="17" y="0" textAnchor="middle" fontSize="24">🦁</text></>,
  supermarket: () => <Shop c="#f0882b" sign="超市" icon="🛒" />,
  bakery: () => <Shop c="#c98b52" d="#fff0d6" sign="面包店" icon="🥐" />,
  cinema: () => <><rect x="-50" y="-66" width="100" height="66" rx="4" fill="#5b3aa8" {...E} /><rect x="-38" y="-56" width="76" height="32" rx="3" fill="#fff" {...E} /><text x="0" y="-34" textAnchor="middle" fontSize="17">🎬🍿</text>{range(9).map((i) => <circle key={i} cx={-44 + i * 11} cy="-61" r="2.4" fill={i % 2 ? '#fff' : '#ffd95e'} />)}<rect x="-14" y="-19" width="28" height="19" fill="#ffd95e" {...E} /><path d="M0 -19 V0" {...T} /><Sign y={-68} text="电影院" w={50} fill="#ef4444" color="#fff" /></>,
  school: () => <><rect x="-54" y="-44" width="108" height="44" fill="#ffd9a8" {...E} /><rect x="-18" y="-60" width="36" height="60" fill="#ffe9cf" {...E} /><path d="M-24 -60 L0 -80 L24 -60z" fill="#e85d5d" {...E} /><circle cx="0" cy="-64" r="6" fill="#fff" {...T} /><Panes x={-48} y={-36} cols={2} rows={2} dx={14} dy={16} w={9} h={10} fill="#cfeaff" /><Panes x={24} y={-36} cols={2} rows={2} dx={14} dy={16} w={9} h={10} fill="#cfeaff" /><rect x="-8" y="-20" width="16" height="20" fill="#8a5a3c" {...T} /><Sign y={-30} text="学校" w={32} /><path d="M46 -44 V-80 l15 5 l-15 6" fill="#ef4444" {...T} /></>,
  hospital: () => <><rect x="-50" y="-54" width="100" height="54" rx="3" fill="#fff" {...E} /><rect x="-20" y="-76" width="40" height="76" rx="3" fill="#f1fbff" {...E} /><path d="M-4 -70 h8 v7 h7 v8 h-7 v7 h-8 v-7 h-7 v-8 h7z" fill="#ef4444" {...T} /><Panes x={-44} y={-46} cols={2} rows={3} fill="#bfe3ff" /><Panes x={26} y={-46} cols={2} rows={3} fill="#bfe3ff" /><rect x="-9" y="-18" width="18" height="18" fill="#8ec5f4" {...T} /><Sign y={-27} text="医院" w={32} /></>,
  barber: () => <><Shop c="#ec4899" sign="理发店" icon="💈" /></>,
  amusement: () => <><path d="M-22 0 L-8 -46 L6 0" fill="none" {...E} strokeWidth="3.5" /><circle cx="-8" cy="-46" r="34" fill="none" {...E} strokeWidth="3" />{range(8).map((i) => { const a = (i * Math.PI) / 4; const x = -8 + Math.cos(a) * 34; const y = -46 + Math.sin(a) * 34; return <g key={i}><path d={`M-8 -46 L${x} ${y}`} {...T} /><circle cx={x} cy={y} r="6.5" fill={['#ef4444', '#ffd95e', '#4cc38a', '#5aa9ff'][i % 4]} {...T} /></g> })}<path d="M30 0 V-26 H58 V0z" fill="#fff" {...E} /><path d="M26 -26 L44 -46 L62 -26z" fill="#8b5cf6" {...E} /><text x="44" y="-5" textAnchor="middle" fontSize="16">🎠</text></>,
  orchard: () => <>{[[-42, 0, 1.2], [44, 0, 1.15], [0, -4, 1.7]].map(([x, y, s]) => <g key={x}><Tree x={x} y={y} s={s} c="#5bb560" />{[[-6, -20], [6, -25], [1, -14]].map(([a, b]) => <circle key={a} cx={x + a * s} cy={y + b * s} r="3.4" fill="#ef4444" {...T} />)}</g>)}<text x="22" y="2" fontSize="16">🧺</text></>,
  birthday: () => <><rect x="-40" y="-26" width="80" height="26" rx="5" fill="#f9a8d4" {...E} /><rect x="-28" y="-46" width="56" height="21" rx="5" fill="#fff" {...E} /><path d="M-28 -40 q7 9 14 0 t14 0 t14 0 t14 0 V-46 H-28z" fill="#f472b6" {...T} />{[-14, 0, 14].map((x) => <g key={x}><rect x={x - 2} y="-60" width="4" height="15" fill="#5aa9ff" {...T} /><path d={`M${x} -70 q5 6 0 9 q-5 -3 0 -9`} fill="#ffb02e" {...T} /></g>)}<text x="-52" y="-34" textAnchor="middle" fontSize="24">🎈</text><text x="52" y="-34" textAnchor="middle" fontSize="24">🎈</text></>,
  airport: () => <><rect x="-56" y="-26" width="76" height="26" rx="4" fill="#d9e6f5" {...E} /><Panes x={-50} y={-19} cols={6} rows={1} w={8} h={10} fill="#8ec5f4" /><path d="M36 0 V-46 H48 V0z" fill="#e6ddd0" {...E} /><path d="M28 -46 L32 -62 H52 L56 -46z" fill="#8ec5f4" {...E} /><g transform="translate(-14 -56) rotate(-14)"><path d="M-34 -4 Q-36 -14 -22 -11 H22 Q36 -8 34 -1 Q30 4 -26 3z" fill="#fff" {...E} /><path d="M-4 0 L-16 16 H-7 L12 0z M-32 -8 L-38 -22 H-29 L-20 -10z" fill="#ef4444" {...T} />{[-10, 0, 10, 20].map((x) => <circle key={x} cx={x} cy="-5" r="2" fill="#5bb8ea" />)}</g></>,
  salesoffice: () => <><Tower sign="售楼处" c="#ffb56b" /><path d="M46 -58 V-86 H8 M46 -80 L30 -86 M14 -86 v10" fill="none" stroke="#f0a020" strokeWidth="3.5" strokeLinecap="round" /></>,
  hotel: () => <Tower sign="酒店" c="#f2a7c3" icon="🧳" />,
  showflat: () => <><rect x="-50" y="-64" width="100" height="64" rx="3" fill="#fff6e6" {...E} /><rect x="-42" y="-56" width="84" height="48" fill="#dff1ff" {...T} /><rect x="-42" y="-18" width="84" height="10" fill="#d9a56b" {...T} /><rect x="-30" y="-30" width="42" height="14" rx="5" fill="#f28b82" {...E} /><path d="M26 -16 V-42 M18 -42 h16 l-4 -10 h-8z" fill="#ffd95e" {...T} /><rect x="-22" y="-50" width="18" height="12" fill="#8fd6a4" {...T} /><Sign y={-64} text="样板间" w={50} fill="#ffd95e" /></>,
  subway: () => <><path d="M-46 0 V-34 Q-46 -62 0 -62 Q46 -62 46 -34 V0z" fill="#d9e6f5" {...E} /><path d="M-32 0 V-26 Q-32 -46 0 -46 Q32 -46 32 -26 V0z" fill="#3a3658" {...E} /><g><rect x="-22" y="-36" width="44" height="34" rx="8" fill="#5aa9ff" {...E} /><rect x="-16" y="-30" width="32" height="13" rx="3" fill="#eaf7ff" {...T} /><circle cx="-13" cy="-9" r="3" fill="#ffd95e" /><circle cx="13" cy="-9" r="3" fill="#ffd95e" /></g><Sign y={-62} text="地铁" w={36} fill="#ef4444" color="#fff" /></>,
  resale: () => <><Homes sign="二手房" icon="🚲" /></>,
  cafe: () => <><Shop c="#7a4b2a" d="#f4e0c4" sign="咖啡" icon="☕" /></>,
  office: () => <Tower sign="办公楼" c="#7fb8d8" icon="💼" />,
  museum: () => <Hall roof="#b08968" sign="博物馆" icon="🏺" />,
  moving: () => <><rect x="-54" y="-50" width="66" height="40" rx="3" fill="#fff" {...E} /><path d="M12 -38 H36 L48 -22 V-10 H12z" fill="#ef4444" {...E} /><path d="M19 -33 H33 L40 -22 H19z" fill="#cfeaff" {...T} /><text x="-21" y="-23" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>搬家</text>{[-36, 30].map((x) => <circle key={x} cx={x} cy="-8" r="8.5" fill={INK} stroke="#fff" strokeWidth="3" />)}<rect x="-20" y="-68" width="20" height="17" fill="#d9a56b" {...E} /><path d="M-10 -68 v17" stroke="#ffe08a" strokeWidth="4" /></>,
  gym: () => <><rect x="-50" y="-58" width="100" height="58" rx="4" fill="#ffd95e" {...E} /><Sign y={-44} text="健身房" w={54} /><path d="M-28 -18 H28" stroke={INK} strokeWidth="5" />{[-30, -22, 22, 30].map((x) => <rect key={x} x={x - 4} y={Math.abs(x) > 25 ? -28 : -33} width="8" height={Math.abs(x) > 25 ? 20 : 30} rx="3" fill="#ef4444" {...E} />)}</>,
  bank: () => <Hall roof="#22806b" c="#fdf3d7" sign="银行" icon="💰" />,
  flowershop: () => <><Shop c="#f472b6" sign="花店" icon="💐" /><text x="-56" y="2" fontSize="15">🌷🌻</text></>,
  contract: () => <><Tower sign="签约" c="#9ad0c2" /><g transform="translate(34 -4) rotate(8)"><rect x="-16" y="-38" width="32" height="38" rx="2" fill="#fff" {...E} /><path d="M-10 -30 h20 M-10 -23 h20 M-10 -16 h12" {...T} /><circle cx="7" cy="-8" r="6" fill="none" stroke="#ef4444" strokeWidth="2.4" /></g></>,
  petshop: () => <><Shop c="#22a6a0" sign="宠物店" icon="🐶" /><text x="50" y="2" textAnchor="middle" fontSize="20">🐱</text></>,
  renovation: () => <><Homes sign="装修" icon="🧱" /><path d="M46 0 L54 -58 M58 0 L62 -58 M48 -14 h10 M50 -28 h9 M52 -42 h8" fill="none" stroke="#c98b52" strokeWidth="3" strokeLinecap="round" /></>,
  hotspring: () => <><Peaks c="#a9bdd8" snow /><ellipse cx="0" cy="-8" rx="50" ry="13" fill="#b9a99a" {...E} /><ellipse cx="0" cy="-9" rx="40" ry="8.5" fill="#7fdbe6" {...E} />{[-16, 2, 20].map((x) => <path key={x} d={`M${x} -18 q-6 -8 0 -14 t0 -14`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />)}<text x="-24" y="-7" textAnchor="middle" fontSize="15">🐵</text></>,
  propertymgmt: () => <Tower sign="物业" c="#a8c98a" icon="🔧" />,
  camping: () => <><Fir x={-48} s={1.5} /><Fir x={50} s={1.35} /><path d="M-36 0 L-4 -44 L28 0z" fill="#f0882b" {...E} /><path d="M-16 0 L-4 -30 L8 0z" fill="#7a3d12" {...T} /><text x="38" y="1" textAnchor="middle" fontSize="20">🔥</text></>,
  housingfair: () => <><path d="M-54 0 V-32 L0 -66 L54 -32 V0z" fill="#fff" {...E} />{range(6).map((i) => i % 2 === 0 && <path key={i} d={`M${-54 + i * 18} 0 V-32 L0 -66 L${-36 + i * 18} -32 V0z`} fill="#ef4444" {...T} />)}<Sign y={-28} text="房展会" w={52} fill="#ffd95e" /><path d="M0 -66 V-84 l14 5 l-14 5" fill="#5aa9ff" {...T} /><rect x="-10" y="-18" width="20" height="18" fill={INK} /></>,
  bund: () => <><g transform="translate(0 -14) scale(0.86)"><Skyline night /></g><Water y={-16} h={16} c="#3f63b8" /><g transform="translate(-24 -8)"><path d="M-18 -4 H20 L13 5 H-12z" fill="#fff" {...T} /><rect x="-9" y="-12" width="19" height="8" fill="#ffd95e" {...T} /></g></>,
  springfestival: () => <><path d="M-46 0 V-60 H-36 V0 M36 0 V-60 H46 V0" fill="#dc2626" {...E} /><Eave y={-60} w={104} c="#f0b429" /><rect x="-36" y="-56" width="72" height="13" fill="#dc2626" {...E} /><text x="0" y="-45.5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffe08a">新年快乐</text><Lanterns y={-28} xs={[-24, 24]} /><text x="0" y="1" textAnchor="middle" fontSize="28">🐲</text><text x="-56" y="-66" fontSize="18">🎆</text></>,
  westlake: () => <><path d="M-62 -16 Q-34 -50 -6 -18 Q24 -56 62 -16z" fill="#8fc9a6" {...E} /><Water y={-20} h={20} c="#7fd0e6" /><ArchBridge y={-8} /><g transform="translate(44 -20)"><path d="M-7 0 V-34 H7 V0z" fill="#e0a070" {...T} /><path d="M-11 -10 h22 M-11 -22 h22 M-10 -34 L0 -48 L10 -34z" fill="#8a4b2a" {...E} /></g><Boat x={-42} y={-6} sail="#e0a070" /></>,
  midautumn: () => <><circle cx="0" cy="-50" r="33" fill="#ffe48a" {...E} /><circle cx="-11" cy="-58" r="5" fill="#f3cf63" /><circle cx="12" cy="-44" r="7" fill="#f3cf63" /><path d="M-62 0 Q0 -30 62 0z" fill="#5a4b9a" {...E} /><text x="-8" y="-10" textAnchor="middle" fontSize="25">🐰</text><text x="20" y="-6" textAnchor="middle" fontSize="18">🥮</text><Lanterns y={-28} xs={[-48, 48]} /></>,
  forbiddencity: () => <Pagoda sign="故宫" tiers={3} />,
  opera: () => <Pagoda c="#8b3a62" roof="#4c3b8f" sign="京剧" icon="🎭" />,
  guilin: () => <>{[[-46, 50, 15], [-16, 76, 17], [18, 60, 16], [46, 80, 15]].map(([x, h, w]) => <path key={x} d={`M${x - w} -10 Q${x - w + 2} ${-h} ${x} ${-h} Q${x + w - 2} ${-h} ${x + w} -10z`} fill={x % 4 ? '#6fb588' : '#8ccaa0'} {...E} />)}<Water y={-18} h={18} c="#7fd0e6" /><g transform="translate(-4 -6)"><path d="M-22 0 Q0 8 22 0" fill="none" stroke="#c98b52" strokeWidth="5" strokeLinecap="round" /><circle cx="4" cy="-16" r="4" fill="#ffd9a8" {...T} /><path d="M-4 -19 L4 -27 L12 -19z" fill="#e8c36b" {...T} /><path d="M0 -12 h8 l2 11 h-12z" fill="#5a6fb0" {...T} /></g></>,
  shaolin: () => <><g transform="translate(0 -6)"><Peaks c="#a8cf9a" /></g><g transform="scale(0.84)"><Pagoda c="#d9683c" roof="#5c6b73" sign="少林寺" /></g><text x="48" y="1" textAnchor="middle" fontSize="20">🥋</text></>,
  terracotta: () => <><path d="M-60 0 Q0 -74 60 0z" fill="#c9a26b" {...E} /><path d="M-46 0 V-30 H46 V0z" fill="#7a5a3a" {...E} />{[-32, -11, 11, 32].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M-7 0 V-15 q7 -6 14 0 V0z" fill="#d8b98c" {...T} /><circle cx="0" cy="-22" r="5.5" fill="#e6cda5" {...T} /><path d="M-3 -27 q3 -7 6 0z" fill="#b08968" {...T} /></g>)}<Sign y={-40} text="兵马俑" w={50} /></>,
  chocolate: () => <><rect x="-50" y="-40" width="82" height="40" fill="#8a5a3c" {...E} /><path d="M-50 -40 L-34 -56 V-40 L-14 -56 V-40 L6 -56 V-40" fill="#a9744f" {...E} /><rect x="36" y="-70" width="15" height="70" fill="#c98b52" {...E} /><Cloud x={46} y={-74} s={0.6} /><path d="M-50 -32 q8 14 14 2 q7 16 14 0 q7 12 14 0 q8 14 14 0 q8 14 14 0 q6 10 12 0 V-40 H-50z" fill="#5a3220" {...T} /><text x="-10" y="-3" textAnchor="middle" fontSize="17">🍫🍬</text></>,
  lijiang: () => <><g transform="translate(0 -4)"><Peaks c="#a9bdd8" snow /></g>{[[-36, '#d9a56b'], [0, '#e0b98a'], [36, '#d9a56b']].map(([x, c]) => <g key={x} transform={`translate(${x} 0)`}><rect x="-15" y="-24" width="30" height="24" fill={c} {...E} /><Eave y={-26} w={34} c="#5c6b73" /><rect x="-5" y="-14" width="10" height="14" fill="#7a3d12" {...T} /></g>)}<Lanterns y={-14} xs={[-18, 18]} /></>,
  robotcity: () => <Skyline night extra={<><text x="-28" y="2" textAnchor="middle" fontSize="26">🤖</text><text x="30" y="-68" textAnchor="middle" fontSize="19">🛸</text></>} />,
  harbin: () => <><g fill="#bfe6fb"><path d="M-52 0 V-38 h9 v-8 h8 v8 h9 V0z M26 0 V-38 h9 v-8 h8 v8 h9 V0z" {...E} /><path d="M-26 0 V-54 H26 V0z" {...E} /><path d="M-32 -54 Q-26 -76 0 -86 Q26 -76 32 -54z" fill="#8fd0f5" {...E} /></g><path d="M-9 0 V-18 a9 9 0 0 1 18 0 V0z" fill="#5a8fd8" {...E} /><Panes x={-19} y={-46} cols={4} rows={1} fill="#f9a8d4" /><path d="M-46 -30 l6 -4 M34 -28 l8 -5 M-18 -66 l10 -8" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><text x="-40" y="2" textAnchor="middle" fontSize="18">⛄</text></>,
  dinosaur: () => <><path d="M-18 0 L8 -58 H32 L60 0z" fill="#a06a4a" {...E} /><path d="M8 -58 H32 L40 -40 q-5 6 -8 -4 q-5 14 -10 0 q-6 10 -12 -2 q-4 6 -8 0z" fill="#ff6b3d" {...T} /><Cloud x={22} y={-64} s={0.8} /><text x="-34" y="1" textAnchor="middle" fontSize="42">🦕</text></>,
  zhangjiajie: () => <>{[[-48, 62, 18], [-20, 84, 17], [10, 70, 16], [38, 86, 20]].map(([x, h, w]) => <g key={x}><path d={`M${x - w / 2} 0 V${-h + 6} q${w / 2} -8 ${w} 0 V0z`} fill="#c2a27c" {...E} /><path d={`M${x - w / 2 - 3} ${-h + 8} q${w / 2 + 3} -20 ${w + 6} 0z`} fill="#4caf6e" {...E} /></g>)}<path d="M-62 -52 L62 -64" {...T} /><rect x="-10" y="-54" width="15" height="11" rx="3" fill="#ef4444" {...T} /><Cloud x={-36} y={-8} s={0.9} /><Cloud x={26} y={-4} s={1} /></>,
  dragonpalace: () => <><rect x="-60" y="-84" width="120" height="84" rx="16" fill="#3f8fd0" {...E} /><g transform="translate(0 -4) scale(0.76)"><Pagoda c="#7fdbe6" roof="#f472b6" sign="龙宫" /></g><text x="-44" y="-52" textAnchor="middle" fontSize="17">🐠</text><text x="45" y="-58" textAnchor="middle" fontSize="17">🐙</text>{[[-30, -72], [28, -74], [50, -36]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="none" stroke="#fff" strokeWidth="1.6" />)}</>,
  dunhuang: () => <><path d="M-62 0 Q-36 -52 -4 -20 Q26 -66 62 0z" fill="#f0b765" {...E} /><path d="M-4 -20 Q8 -8 4 0 H62 Q30 -62 -4 -20" fill="#dc9a45" {...T} /><path d="M-24 0 q26 -13 50 0 q-24 8 -50 0" fill="#5bb8ea" {...T} /><text x="-34" y="-8" textAnchor="middle" fontSize="28">🐫</text><circle cx="40" cy="-70" r="11" fill="#ff8f4d" {...E} /></>,
  wuxiainn: () => <><Pagoda c="#c98b52" roof="#6b4a3a" sign="客栈" icon="🐎" /><path d="M-52 -7 V-56 h12 l-4 7 l4 7 h-12" fill="#ef4444" {...T} /></>,
  suzhou: () => <><circle cx="-24" cy="-32" r="28" fill="#fff" {...E} /><circle cx="-24" cy="-32" r="19" fill="#bfe8a8" {...E} /><path d="M-30 -14 q4 -20 -4 -28 M-32 -30 q10 -2 14 -10" fill="none" stroke="#8a5a3c" strokeWidth="3" />{[[-34, -42], [-18, -40], [-26, -46]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#f9a8d4" {...T} />)}<ellipse cx="28" cy="-6" rx="32" ry="8" fill="#7fd0e6" {...E} /><rect x="14" y="-32" width="4" height="26" fill="#c0392b" {...T} /><rect x="40" y="-32" width="4" height="26" fill="#c0392b" {...T} /><g transform="translate(29 0)"><Eave y={-34} w={42} c="#5c6b73" /></g><text x="30" y="-2" textAnchor="middle" fontSize="11">🐟</text></>,
  moon: () => <><path d="M-62 0 Q-40 -34 0 -32 T62 0z" fill="#d9d6e8" {...E} />{[[-34, -12, 7], [-8, -20, 5], [24, -9, 8]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.5} fill="#b3aecb" {...T} />)}<g transform="translate(26 -22)"><path d="M-9 0 V-30 Q0 -56 9 -30 V0z" fill="#fff" {...E} /><path d="M-9 -10 L-18 4 H-9 M9 -10 L18 4 H9" fill="#ef4444" {...E} /><circle cx="0" cy="-26" r="5" fill="#5bb8ea" {...T} /></g><circle cx="-38" cy="-66" r="14" fill="#5bb8ea" {...E} /><path d="M-46 -70 q7 -6 12 0 q-2 8 -8 6z M-36 -60 q6 -3 8 2 q-4 5 -8 -2" fill="#4caf6e" /></>,
  chengdu: () => <><Bamboo x={-48} s={1.5} /><Bamboo x={48} s={1.4} /><Pagoda c="#4caf6e" roof="#22806b" tiers={3} sign="成都" /><text x="0" y="1" textAnchor="middle" fontSize="25">🐼</text></>
}

// Nha cua gau, diem xuat phat
export const PandaHome = () => (
  <><Bamboo x={-50} s={1.2} /><rect x="-32" y="-40" width="64" height="40" fill="#ffe9cf" {...E} /><circle cx="-28" cy="-66" r="10" fill={INK} /><circle cx="28" cy="-66" r="10" fill={INK} /><path d="M-42 -38 Q-34 -76 0 -76 Q34 -76 42 -38z" fill="#fff" {...E} /><ellipse cx="-13" cy="-55" rx="6" ry="7" fill={INK} /><ellipse cx="13" cy="-55" rx="6" ry="7" fill={INK} /><circle cx="-12" cy="-56" r="2" fill="#fff" /><circle cx="14" cy="-56" r="2" fill="#fff" /><ellipse cx="0" cy="-47" rx="4" ry="2.6" fill={INK} /><path d="M-10 0 V-20 a10 10 0 0 1 20 0 V0z" fill="#8b5cf6" {...E} /><Tree x={48} s={0.9} /></>
)

// Noi moi them ma chua co hinh ve rieng thi van hien duoc bang bieu tuong cua no
export default function Landmark({ trip }) {
  const Art = ART[trip.key] ?? ART_H[trip.key]
  return Art ? <Art /> : <><path d="M-54 0 Q0 -30 54 0z" fill="#8fc27a" {...E} /><text x="0" y="-12" textAnchor="middle" fontSize="50">{trip.emoji}</text></>
}
export const DRAWN = Object.keys(ART)
