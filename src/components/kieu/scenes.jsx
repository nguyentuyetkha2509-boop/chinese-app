// Khung canh phim Truyen Kieu, khung 400x720. Vat quan trong nam trong x 50-350, duoi y 540 la cho phu de.
// Canh nao co ban dem thi doi bang mau theo `night`.
import { Glow, Grad, Lantern, Rain } from '../series/scenes'

const range = (n) => Array.from({ length: n }, (_, i) => i)
const Stars = ({ n = 34, h = 300 }) => <g fill="#fff">{range(n).map((i) => <circle key={i} className={i % 3 ? '' : 'film-twinkle'} style={{ animationDelay: `${-(i % 7) * 0.5}s` }} cx={(i * 97) % 400} cy={(i * 61) % h} r={i % 5 ? 1 : 1.9} opacity="0.85" />)}</g>
const Moon = ({ x, y, r, id }) => <><circle cx={x} cy={y} r={r * 3.2} fill={`url(#${id})`} className="film-glow" /><circle cx={x} cy={y} r={r} fill="#fff8dc" /><g fill="#e9dcb0" opacity="0.6"><circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.2} /><circle cx={x + r * 0.35} cy={y + r * 0.25} r={r * 0.28} /><circle cx={x - r * 0.1} cy={y + r * 0.5} r={r * 0.13} /></g></>
const Petals = ({ fill = '#ffc2d4', n = 12 }) => <g fill={fill}>{range(n).map((i) => <path key={i} className="film-petal" style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${8 + (i % 4) * 2}s` }} d={`M${70 + ((i * 83) % 420)} ${-20 - (i % 3) * 20}q8-6 12 2-4 8-12-2Z`} />)}</g>
const Mist = ({ y, fill = '#fff', o = 0.35 }) => <g className="film-drift" fill={fill} opacity={o}><ellipse cx="90" cy={y} rx="170" ry="16" /><ellipse cx="320" cy={y + 22} rx="190" ry="14" /></g>
const Birds = ({ stroke = '#4b3a5c' }) => <g className="film-birds" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round">{[[0, 170], [24, 184], [46, 164]].map(([x, y]) => <path key={x} d={`M${x} ${y}q6-8 11 0 5-8 11 0`} />)}</g>
const Cloud = ({ x, y, s = 1, fill = '#fff', o = 0.8 }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={o}><path d="M0 0h92q14-2 12-14t-18-10q-4-18-24-16-16-14-32 0-20-2-20 14Q-6-22-8-10T0 0Z" /></g>

function Willow({ x, flip, color = '#7fb765', trunk = '#6b4a3a' }) {
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-30 560q22-150 6-270-10-90 30-150l16 6q-34 70-22 146 14 130 14 268Z" fill={trunk} />
      {range(9).map((i) => <path key={i} className="film-sway" style={{ transformOrigin: `${10 + i * 14}px 110px`, animationDelay: `${-i * 0.6}s` }} d={`M${-20 + i * 17} ${118 - (i % 3) * 14}q${14 + i} ${70 + (i % 4) * 16} ${2 - i} ${180 + ((i * 37) % 90)}`} fill="none" stroke={color} strokeWidth={7 - (i % 3)} strokeLinecap="round" strokeDasharray="13 5" />)}
      <ellipse cx="34" cy="98" rx="86" ry="42" fill={color} /><ellipse cx="0" cy="84" rx="52" ry="34" fill="#fff" opacity="0.14" />
    </g>
  )
}
function Blossom({ x, y, flip, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0q34 4 62 26t66 14M46 14q14-26 40-32M88 38q18 14 42 40" fill="none" stroke="#5b3540" strokeWidth="9" strokeLinecap="round" />
      {[[30, 0, 18], [62, 18, 22], [86, -14, 19], [100, 36, 20], [126, 34, 17], [130, 74, 15], [56, 44, 13], [12, 14, 15]].map(([cx, cy, r], i) => <g key={i}><circle cx={cx} cy={cy} r={r} fill={i % 2 ? '#ff9fbb' : '#ffc4d5'} /><circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.4} fill="#fff" opacity="0.45" /></g>)}
    </g>
  )
}
// Mai ngoi cong
const Roof = ({ x, y, w, h = 34, fill = '#3b3a63', edge = '#6a69a6' }) => <g><path d={`M${x - 26} ${y}q26-4 40-${h}h${w - 28}q14 ${h - 4} 40 ${h}-14 6-26 4H${x}q-12 2-26-4Z`} fill={fill} /><path d={`M${x - 26} ${y}q18 8 26 4h${w}q12 4 26-4`} fill="none" stroke={edge} strokeWidth="4" strokeLinecap="round" />{range(Math.floor(w / 16)).map((i) => <path key={i} d={`M${x + 10 + i * 16} ${y - h + 6}v${h - 8}`} stroke={edge} strokeWidth="1.6" opacity="0.5" />)}</g>
const Lattice = ({ x, y, w, h, light = '#ffd98a', bar = '#6b3527', id }) => <g><rect x={x} y={y} width={w} height={h} fill={light} className={id ? 'film-glow' : ''} /><g stroke={bar} strokeWidth="3.4" fill="none"><rect x={x} y={y} width={w} height={h} strokeWidth="6" /><path d={range(Math.round(w / 18) - 1).map((i) => `M${x + ((i + 1) * w) / Math.round(w / 18)} ${y}v${h}`).join('') + range(Math.round(h / 22) - 1).map((i) => `M${x} ${y + ((i + 1) * h) / Math.round(h / 22)}h${w}`).join('')} /></g></g>

function Spring({ night }) {
  const c = night ? { sky: ['#0e1440', '#34306f', '#6a4a86'], far: '#2a2c62', mid: '#1f3055', near: '#17324a', water: '#3a4f92', willow: '#2f6258' } : { sky: ['#7cc7ee', '#cfeef2', '#ffe6d6'], far: '#a9cfd8', mid: '#8cc58e', near: '#6fae62', water: '#8ed6e6', willow: '#8cc46a' }
  return (
    <>
      <defs><Grad id="k-sp" stops={[[0, c.sky[0]], [0.55, c.sky[1]], [1, c.sky[2]]]} /><Glow id="k-sun" color={night ? '#cfd8ff' : '#fff3b8'} /></defs>
      <rect width="400" height="720" fill="url(#k-sp)" />
      {night ? <><Stars /><Moon x={280} y={120} r={26} id="k-sun" /></> : <><circle cx="286" cy="116" r="90" fill="url(#k-sun)" className="film-glow" /><circle cx="286" cy="116" r="24" fill="#fff6cf" /><g className="film-drift"><Cloud x={40} y={130} /><Cloud x={210} y={210} s={0.8} o={0.6} /></g><Birds /></>}
      <path d="M0 340q60-90 120-30 50-80 120-10 60-60 160 20v140H0Z" fill={c.far} /><path d="M0 390q110-60 210-10 100-40 190 10v120H0Z" fill={c.mid} />
      {/* Cau da va dong suoi */}
      <path d="M0 470q200-30 400 0v80H0Z" fill={c.water} /><g className="film-shimmer" stroke="#fff" strokeWidth="2.4" opacity="0.6" strokeLinecap="round"><path d="M60 492h40M180 504h54M290 490h34M120 520h30" /></g>
      <path d="M150 482q90-86 180 0h-26q-64-54-128 0Z" fill={night ? '#8b86b5' : '#e9dcc8'} /><path d="M156 462q84-74 168 0" fill="none" stroke={night ? '#6d689b' : '#c9b596'} strokeWidth="6" />{range(6).map((i) => <path key={i} d={`M${172 + i * 27} ${452 - [0, 12, 17, 17, 12, 0][i]}v18`} stroke={night ? '#6d689b' : '#c9b596'} strokeWidth="5" />)}
      <path d="M0 520q150-26 400 6v200H0Z" fill={c.near} />{range(26).map((i) => <circle key={i} cx={(i * 71) % 400} cy={540 + ((i * 47) % 150)} r={3 + (i % 3)} fill={['#ffd0dc', '#fff3b0', '#fff'][i % 3]} opacity={night ? 0.35 : 0.9} />)}
      <Willow x={34} color={c.willow} /><Blossom x={410} y={250} flip s={1.1} /><Petals />
    </>
  )
}

function Garden() {
  return (
    <>
      <defs><Grad id="k-g" stops={[[0, '#101a55'], [0.5, '#3b3a94'], [1, '#8a5aa8']]} /><Glow id="k-gm" color="#fff2c0" /><Glow id="s-lamp" color="#ffb25a" a={0.7} /></defs>
      <rect width="400" height="720" fill="url(#k-g)" /><Stars /><Moon x={200} y={186} r={74} id="k-gm" />
      <Cloud x={20} y={250} s={1.3} fill="#b9a6e8" o={0.35} /><Cloud x={250} y={150} s={1.1} fill="#cdbdf2" o={0.28} />
      {/* Tuong hoa vien voi cua tron */}
      <path fillRule="evenodd" d="M0 352h400v220H0ZM200 372a94 94 0 1 0 .1 0Z" fill="#d9cdea" /><circle cx="200" cy="466" r="94" fill="none" stroke="#7a62a8" strokeWidth="9" /><circle cx="200" cy="466" r="89" fill="#5a4a9a" opacity="0.4" /><path d="M120 510q80-40 160 0v50H120Z" fill="#3a5a72" />
      <Roof x={-20} y={354} w={440} h={26} fill="#39325f" edge="#8276b8" />
      {[42, 358].map((x) => <g key={x} fill="none" stroke="#7a62a8" strokeWidth="4"><rect x={x - 22} y="412" width="44" height="56" fill="#8d7bbf" /><path d={`M${x - 22} 440h44M${x} 412v56M${x - 22} 412l44 56M${x + 22} 412l-44 56`} strokeWidth="2.6" /></g>)}
      <path d="M0 556q200-22 400 0v170H0Z" fill="#2b2a63" /><path d="M150 560h100l50 160H100Z" fill="#8f82c4" opacity="0.5" />
      <Blossom x={-8} y={196} s={1.35} /><Blossom x={408} y={280} flip s={1.15} /><Lantern x={66} y={392} r={12} /><Lantern x={334} y={392} r={12} wait={2} />
      <g fill="#ffef9a">{range(9).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i}s` }} cx={40 + ((i * 83) % 330)} cy={440 + ((i * 41) % 110)} r="2.6" />)}</g><Petals fill="#ffd3e2" n={9} />
    </>
  )
}

function House({ night }) {
  return (
    <>
      <defs><Grad id="k-hw" stops={night ? [[0, '#1c1838'], [1, '#43294a']] : [[0, '#c98d5c'], [1, '#e9c08a']]} /><Grad id="k-hf" stops={night ? [[0, '#3a2234'], [1, '#170f22']] : [[0, '#8d5233'], [1, '#53291f']]} /><Glow id="k-hl" color="#ffc267" /></defs>
      <rect width="400" height="720" fill="url(#k-hw)" />
      <path d="M0 40h400v26H0Z" fill="#5b2c20" /><path d="M0 74h400" stroke="#8d4a30" strokeWidth="6" />{[26, 374].map((x) => <g key={x}><rect x={x - 17} y="60" width="34" height="460" fill={night ? '#5a2430' : '#a83e32'} /><path d={`M${x - 9} 60v460`} stroke="#fff" strokeWidth="4" opacity="0.13" /><rect x={x - 22} y="500" width="44" height="22" rx="4" fill="#c9b596" /></g>)}
      {night ? <g><circle cx="140" cy="200" r="70" fill="#26357c" /><Moon x={158} y={182} r={17} id="k-hl" /></g> : <circle cx="140" cy="200" r="70" fill="#cfeaf0" />}
      <path d="M78 224q30-26 62 0t66-4v32q-34 24-66 20t-62-20Z" fill={night ? '#182555' : '#8fc07c'} opacity="0.9" /><circle cx="140" cy="200" r="70" fill="none" stroke="#6b3527" strokeWidth="11" /><path d="M140 130v140M70 200h140M92 150l96 100M188 150l-96 100" stroke="#6b3527" strokeWidth="4" />
      {/* Tranh chu */}
      <g transform="translate(246 116)"><rect width="84" height="186" rx="2" fill={night ? '#bba98d' : '#fbf1d9'} /><path d="M-6 0h96M-6 186h96" stroke="#7a3b26" strokeWidth="9" strokeLinecap="round" /><text x="42" y="86" textAnchor="middle" fontSize="58" fill="#3a2430" lang="zh-CN">家</text><path d="M14 150q18-34 30-10t28-14" stroke="#7a8a78" strokeWidth="5" fill="none" /><rect x="60" y="160" width="14" height="14" fill="#c8362b" /></g>
      <path d="M0 500h400v220H0Z" fill="url(#k-hf)" />
      <path d="M96 404h208" stroke="#7a3f28" strokeWidth="16" strokeLinecap="round" /><path d="M116 410v104M284 410v104" stroke="#5b2c20" strokeWidth="13" /><path d="M116 440q84 26 168 0" fill="none" stroke="#5b2c20" strokeWidth="6" />
      <g transform="translate(136 362)"><path d="M0 34q-8-26 14-30h16q22 4 14 30Z" fill="#3f8fb0" /><path d="M8 20q14-10 28 0" stroke="#e9f6fb" strokeWidth="3.4" fill="none" /></g>
      <circle cx="250" cy="352" r={night ? 170 : 60} fill="url(#k-hl)" opacity={night ? 0.7 : 0.35} className="film-glow" /><path d="M243 396v-30h14v30Z" fill="#e2414a" /><path className="film-talk" style={{ transformOrigin: '250px 366px' }} d="M250 340q12 16 0 26-12-10 0-26Z" fill="#ffd45a" /><path d="M234 398h32" stroke="#caa15a" strokeWidth="6" strokeLinecap="round" />
    </>
  )
}

function Road({ night }) {
  const c = night ? ['#0d1238', '#2a2a66', '#574a86', '#242a5a', '#1a2048', '#12173a', '#3b3a68'] : ['#5a4a9a', '#e88a7a', '#ffd08a', '#9a6a94', '#6d4a78', '#4a3260', '#c79a78']
  return (
    <>
      <defs><Grad id="k-r" stops={[[0, c[0]], [0.4, c[1]], [0.7, c[2]]]} /><Glow id="k-rs" color={night ? '#dfe6ff' : '#fff0b0'} /></defs>
      <rect width="400" height="720" fill="url(#k-r)" />{night ? <><Stars n={46} h={320} /><Moon x={296} y={130} r={24} id="k-rs" /></> : <><circle cx="200" cy="330" r="140" fill="url(#k-rs)" className="film-glow" /><circle cx="200" cy="330" r="40" fill="#fff0c0" /><Birds stroke="#4a2f55" /></>}
      <g className="film-drift"><Cloud x={30} y={170} fill={night ? '#6f6cb0' : '#ffc4a8'} o={0.45} /><Cloud x={230} y={230} s={1.2} fill={night ? '#6f6cb0' : '#ffb09a'} o={0.35} /></g>
      <path d="M-10 400l60-90 40 40 60-110 70 120 50-60 60 70 80-60v180H-10Z" fill={c[3]} /><Mist y={404} o={night ? 0.14 : 0.3} /><path d="M-10 450q80-80 150-20 90-70 160 0 60-40 110 0v110H-10Z" fill={c[4]} />
      <path d="M0 500q200-40 400 0v220H0Z" fill={c[5]} /><path d="M186 484q-10 40-90 110-40 40-60 130h330q-20-90-70-130-80-60-84-110Z" fill={c[6]} opacity="0.75" />
      {/* Xe ngua di ve phia chan troi */}
      <g className="film-boat"><g transform="translate(176 436)" fill={night ? '#0b0e26' : '#2f1c3a'}><path d="M0 34V8q14-16 40 0v26Z" /><path d="M-6 8q26-26 52 0Z" /><circle cx="8" cy="38" r="10" /><circle cx="33" cy="38" r="10" /><path d="M42 26l22-6 8-14 8 4-4 12v20h-4V30H62v14h-4V30l-16 2Z" /><rect x="13" y="13" width="12" height="11" fill="#ffc96a" /></g></g>
      <Willow x={20} color={night ? '#24405a' : '#7a4a68'} trunk={night ? '#10122c' : '#3a2348'} />
    </>
  )
}

function Red() {
  return (
    <>
      <defs><Grad id="k-t" stops={[[0, '#1a0d33'], [0.5, '#4d1a4a'], [1, '#8f2b4c']]} /><Glow id="s-lamp" color="#ff9a4a" a={0.75} /><Glow id="k-tl" color="#ffb45a" /><Grad id="k-tw" stops={[[0, '#a52a38'], [1, '#5e1430']]} /></defs>
      <rect width="400" height="720" fill="url(#k-t)" /><Stars n={24} h={120} /><circle cx="200" cy="330" r="240" fill="url(#k-tl)" opacity="0.55" className="film-glow" />
      {[[126, 148, 118], [96, 208, 240], [66, 268, 372]].map(([x, w, y], i) => (
        <g key={y}><rect x={x} y={y} width={w} height="96" fill="url(#k-tw)" />{range(2 + i).map((k) => <Lattice key={k} id="g" x={x + 14 + (k * (w - 20)) / (2 + i)} y={y + 20} w={(w - 20) / (2 + i) - 10} h={52} />)}<path d={`M${x - 8} ${y + 82}h${w + 16}`} stroke="#ffcf6a" strokeWidth="5" /><Roof x={x - 14} y={y} w={w + 28} h={40} fill="#2d1a45" edge="#d9824a" /></g>
      ))}
      <rect x="66" y="468" width="268" height="60" fill="url(#k-tw)" /><g transform="translate(156 104)"><rect width="88" height="0" /></g>
      <path d="M0 520h400v200H0Z" fill="#2a1030" /><path d="M150 520h100l70 200H80Z" fill="#c23048" opacity="0.6" />
      {[[40, 330, 0], [360, 330, 1], [92, 250, 2], [308, 250, 3], [124, 440, 1.4], [276, 440, 2.4], [30, 470, 3.3], [370, 470, 0.6]].map(([x, y, w]) => <Lantern key={`${x}${y}`} x={x} y={y} r={13} wait={w} />)}
    </>
  )
}

function Sea({ night }) {
  return (
    <>
      <defs><Grad id="k-s" stops={night ? [[0, '#0b1140'], [0.6, '#33408c'], [1, '#6f7cc4']] : [[0, '#5b5fae'], [0.35, '#f08f86'], [0.6, '#ffd79a']]} /><Grad id="k-sw" stops={night ? [[0, '#3b4f9c'], [1, '#0f1842']] : [[0, '#f7b98c'], [0.3, '#7a83bd'], [1, '#2a3a78']]} /><Glow id="k-ss" color={night ? '#dfe8ff' : '#fff1b8'} /></defs>
      <rect width="400" height="720" fill="url(#k-s)" />{night ? <><Stars /><Moon x={250} y={170} r={32} id="k-ss" /></> : <><circle cx="250" cy="352" r="150" fill="url(#k-ss)" className="film-glow" /><circle cx="250" cy="352" r="38" fill="#fff2c4" /><Birds stroke="#5b3a66" /></>}
      <g className="film-drift"><Cloud x={150} y={120} s={1.3} fill={night ? '#7a86c8' : '#ffc0ae'} o={0.5} /><Cloud x={260} y={250} fill={night ? '#7a86c8' : '#ffd3b4'} o={0.5} /></g>
      <path d="M200 372l44-34 34 20 40-40 82 54Z" fill={night ? '#25306e' : '#b87a92'} opacity="0.8" /><rect y="370" width="400" height="350" fill="url(#k-sw)" />
      <g className="film-shimmer" stroke={night ? '#dfe8ff' : '#fff3cf'} strokeLinecap="round" opacity="0.75">{range(13).map((i) => <path key={i} strokeWidth={2 + i * 0.25} d={`M${250 - 14 - i * 5 + ((i * 19) % 16)} ${380 + i * 15}h${26 + i * 7}`} />)}</g>
      <g className="film-boat"><g transform="translate(270 366)"><path d="M0 26h58q-6 16-18 16H16Q4 42 0 26Z" fill="#4a2b3f" /><path d="M28 24V-26q30 14 28 46Z" fill="#fff1dc" /><path d="M25 24V-20Q4 0 4 20Z" fill="#f3cfae" /></g></g>
      {/* Lau Ngung Bich */}
      <g><path d="M-20 560l20-60h150l30 60v160H-20Z" fill={night ? '#1a1a3e' : '#54406a'} />{[[0, 330, 124], [0, 424, 146]].map(([x, y, w]) => <g key={y}><rect x={x} y={y} width={w} height="80" fill={night ? '#5a2440' : '#a8434a'} /><Lattice id="g" x={14} y={y + 18} w={w - 60} h={46} /><path d={`M${w - 14} ${y}v80`} stroke="#ffcf6a" strokeWidth="5" /><Roof x={-20} y={y} w={w + 24} h={38} fill="#33305c" edge="#8c86c8" /></g>)}<path d="M0 504h164M0 484h164" stroke="#ffcf6a" strokeWidth="5" />{range(9).map((i) => <path key={i} d={`M${i * 20} 484v20`} stroke="#ffcf6a" strokeWidth="3" />)}</g>
      <path d="M0 580q100-30 200 10t200-10v140H0Z" fill={night ? '#11173c' : '#2c2f5e'} />
    </>
  )
}

function Mansion() {
  return (
    <>
      <defs><Grad id="k-m" stops={[[0, '#12323a'], [1, '#1f5a56']]} /><Grad id="k-mf" stops={[[0, '#2f2433'], [1, '#120c1c']]} /><Glow id="k-ml" color="#ffd07a" /></defs>
      <rect width="400" height="720" fill="url(#k-m)" /><path d="M0 0h400v58H0Z" fill="#3a1722" /><path d="M0 60h400M0 74h400" stroke="#d9a84a" strokeWidth="4" />
      {/* Binh phong nui song */}
      <g><rect x="76" y="136" width="248" height="280" fill="#e9dcb8" /><path d="M76 330l40-70 26 34 40-96 44 100 30-46 68 90v74H76Z" fill="#5e8f8c" opacity="0.75" /><path d="M76 372q60-36 124-6t124-14v64H76Z" fill="#37686a" opacity="0.8" /><circle cx="262" cy="186" r="23" fill="#d8694a" /><g fill="none" stroke="#4b1f28" strokeWidth="9"><rect x="76" y="136" width="248" height="280" /><path d="M138 136v280M200 136v280M262 136v280" strokeWidth="6" /></g><path d="M66 128h268" stroke="#d9a84a" strokeWidth="8" strokeLinecap="round" /></g>
      {[30, 370].map((x) => <g key={x}><rect x={x - 20} y="58" width="40" height="462" fill="#6e1f2e" /><path d={`M${x} 90q-14 60 0 110t0 110 0 110`} stroke="#d9a84a" strokeWidth="5" fill="none" /><rect x={x - 26} y="500" width="52" height="24" rx="4" fill="#b8a684" /></g>)}
      <path d="M0 512h400v210H0Z" fill="url(#k-mf)" /><path d="M110 524h180l70 200H40Z" fill="#7a2338" /><path d="M124 534h152l54 180H70Z" fill="none" stroke="#d9a84a" strokeWidth="4" />
      {[74, 326].map((x) => <g key={x}><circle cx={x} cy="410" r="90" fill="url(#k-ml)" opacity="0.7" className="film-glow" /><path d={`M${x} 510v-80`} stroke="#d9a84a" strokeWidth="6" /><path d={`M${x - 18} 432h36l-7-40h-22Z`} fill="#fff0c0" stroke="#d9a84a" strokeWidth="3" /></g>)}
      <g className="film-steam" fill="none" stroke="#fff" strokeWidth="3" opacity="0.5"><path d="M196 470q-12-20 0-36t0-34" /></g><path d="M176 480h48l-8 32h-32Z" fill="#a8803a" /><path d="M170 480h60" stroke="#e0b85a" strokeWidth="7" strokeLinecap="round" />
    </>
  )
}

const Flag = ({ x, y, h = 190, fill = '#d8362f', torn, wait = 0 }) => <g><path d={`M${x} ${y}v${h}`} stroke="#4a2a22" strokeWidth="6" strokeLinecap="round" /><g className="film-sway" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${-wait}s` }}><path d={torn ? `M${x} ${y + 6}h60l-14 22 18 20-30 4 6 26-40-8Z` : `M${x} ${y + 6}q36-14 76 4l-14 34 14 34q-40-16-76-2Z`} fill={fill} />{!torn && <text x={x + 32} y={y + 57} textAnchor="middle" fontSize="38" fill="#ffe9b0" lang="zh-CN">徐</text>}</g></g>

function Camp() {
  return (
    <>
      <defs><Grad id="k-c" stops={[[0, '#3f7fc0'], [0.5, '#ffcf8a'], [0.75, '#ff9d5c']]} /><Glow id="k-cs" color="#fff3b8" /></defs>
      <rect width="400" height="720" fill="url(#k-c)" /><circle cx="200" cy="290" r="170" fill="url(#k-cs)" className="film-glow" /><circle cx="200" cy="290" r="44" fill="#fff6d0" /><Birds /><g className="film-drift"><Cloud x={30} y={120} o={0.6} /><Cloud x={250} y={180} s={0.9} o={0.5} /></g>
      <path d="M0 400l70-110 50 60 70-120 80 130 50-60 80 90v120H0Z" fill="#b9705c" /><path d="M0 440q100-60 200-16t200-14v110H0Z" fill="#94583f" />
      {/* Hang quan phia xa */}
      <g fill="#5a3226">{range(20).map((i) => <g key={i} transform={`translate(${4 + i * 20.6} ${436 + (i % 2) * 7})`}><circle cx="6" r="5.4" /><path d="M-1 6h14l2 24H-3Z" /><path d="M15 26V-26" stroke="#5a3226" strokeWidth="2" /><path d="M12-24l3-11 3 11Z" fill="#fff0cf" /></g>)}</g>
      <path d="M0 470q200-24 400 0v250H0Z" fill="#d9a066" /><path d="M0 540q200-24 400 10v170H0Z" fill="#b97a48" />
      {[[66, 474, 1], [334, 474, -1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s} 1)`}><path d="M-74 60L0-50l74 110Z" fill="#f3dfb8" /><path d="M0-50l74 110H20Z" fill="#d6b886" /><path d="M-18 60L0 2l18 58Z" fill="#6b3a2a" /><circle cy="-52" r="6" fill="#d8362f" /></g>)}
      <Flag x={46} y={230} /><Flag x={286} y={210} wait={2} fill="#c22f3a" />
    </>
  )
}
function War() {
  return (
    <>
      <defs><Grad id="k-w" stops={[[0, '#1d1230'], [0.5, '#7a2438'], [0.8, '#e0653a']]} /><Glow id="k-wf" color="#ff9a4a" /></defs>
      <rect width="400" height="720" fill="url(#k-w)" /><circle cx="200" cy="420" r="230" fill="url(#k-wf)" className="film-glow" /><rect className="film-flash" width="400" height="720" fill="#fff" opacity="0" />
      <g className="film-drift"><Cloud x={-10} y={150} s={1.9} fill="#2a1836" o={0.8} /><Cloud x={210} y={220} s={1.7} fill="#3a1c3c" o={0.7} /></g>
      <path d="M0 420l80-90 60 50 70-100 80 110 110-70v160H0Z" fill="#4a1a34" /><path d="M0 480q200-40 400 0v240H0Z" fill="#2a1024" />
      <Flag x={62} y={290} torn /><Flag x={300} y={260} h={230} torn wait={1.5} fill="#a8262f" /><g stroke="#1a0a18" strokeWidth="5" strokeLinecap="round"><path d="M120 500l24-90M340 510l-30-80M20 520l30-70" /></g>
      <g fill="#ffb45a">{range(18).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.6}s` }} cx={(i * 67) % 400} cy={300 + ((i * 53) % 230)} r={1.6 + (i % 3)} />)}</g>
    </>
  )
}

function River() {
  return (
    <>
      <defs><Grad id="k-v" stops={[[0, '#0a1030'], [0.6, '#27356f'], [1, '#4a5c9c']]} /><Glow id="k-vm" color="#dfe8ff" /></defs>
      <rect width="400" height="720" fill="url(#k-v)" /><Stars n={20} h={200} /><Moon x={120} y={140} r={26} id="k-vm" /><g className="film-drift"><Cloud x={60} y={180} s={1.6} fill="#46548f" o={0.7} /><Cloud x={220} y={110} s={1.4} fill="#3a4680" o={0.7} /></g>
      <path d="M0 350l90-60 70 40 100-70 140 80v90H0Z" fill="#18224f" />
      {[[380, '#33468c', 0], [420, '#283a7a', 3], [468, '#1e2d66', 6], [520, '#152252', 1]].map(([y, f, w]) => <g key={y} className="film-shimmer" style={{ animationDelay: `${-w}s` }}><path d={`M-20 ${y}${range(6).map(() => 'q18-26 37-6t37 6').join('')}V720H-20Z`} fill={f} /><path d={`M-20 ${y}${range(6).map(() => 'q18-26 37-6t37 6').join('')}`} fill="none" stroke="#b9c9f5" strokeWidth="3" opacity="0.5" /></g>)}
      <g className="film-boat"><g transform="translate(226 366)"><path d="M0 34h120q-12 30-34 30H30Q8 64 0 34Z" fill="#0e1330" /><path d="M24 34q4-34 36-34t36 34Z" fill="#2b2140" /><rect x="50" y="12" width="20" height="22" fill="#ffc96a" className="film-glow" /></g></g><Rain x={0} y={0} w={400} h={560} n={30} />
    </>
  )
}

function Temple() {
  return (
    <>
      <defs><Grad id="k-p" stops={[[0, '#ffe0c0'], [0.4, '#d8efdc'], [1, '#8fc4a8']]} /><Glow id="k-ps" color="#fff6cf" /></defs>
      <rect width="400" height="720" fill="url(#k-p)" /><circle cx="110" cy="130" r="120" fill="url(#k-ps)" className="film-glow" /><circle cx="110" cy="130" r="26" fill="#fff8dd" /><Birds stroke="#5a7a70" />
      <path d="M0 330q60-150 120-60 40-90 100 20 60-80 180 30v140H0Z" fill="#a4cdb8" /><Mist y={330} o={0.6} /><path d="M0 400q120-70 220-20 100-40 180 10v120H0Z" fill="#79b08f" />
      {/* Chua nho */}
      <g><path d="M104 500h192v-90H104Z" fill="#f0d9a8" /><path d="M176 500v-64q24-26 48 0v64Z" fill="#6b3527" /><path d="M184 500v-60q16-16 32 0v60Z" fill="#ffd98a" className="film-glow" />{[122, 250].map((x) => <Lattice key={x} x={x} y={432} w={36} h={44} light="#fff3d0" bar="#8d4a30" />)}{[104, 296].map((x) => <path key={x} d={`M${x} 410v92`} stroke="#a83e32" strokeWidth="10" />)}<Roof x={86} y={412} w={228} h={58} fill="#5b6f6a" edge="#93aaa2" /><Roof x={140} y={352} w={120} h={42} fill="#5b6f6a" edge="#93aaa2" /><circle cx="200" cy="304" r="8" fill="#d9a84a" /></g>
      <path d="M0 498q200-20 400 0v224H0Z" fill="#6fa872" /><path d="M172 502h56l46 218H126Z" fill="#e8d9b4" opacity="0.85" />
      {[14, 38, 366, 390].map((x, i) => <g key={x} className="film-sway" style={{ transformOrigin: `${x}px 560px`, animationDelay: `${-i}s` }}><path d={`M${x} 580V60`} stroke="#5f9a5a" strokeWidth="11" />{range(8).map((k) => <path key={k} d={`M${x - 6} ${110 + k * 60}h12`} stroke="#d6efb8" strokeWidth="3" />)}{range(7).map((k) => <path key={`l${k}`} d={`M${x} ${100 + k * 58}q${x < 200 ? 34 : -34}-10 ${x < 200 ? 50 : -50} 18q${x < 200 ? -30 : 30} 2 ${x < 200 ? -50 : 50}-18Z`} fill="#77b765" />)}</g>)}
      <Mist y={520} o={0.4} />
    </>
  )
}

const SCENES = { spring: Spring, garden: Garden, house: House, road: Road, red: Red, sea: Sea, mansion: Mansion, camp: Camp, war: War, river: River, temple: Temple }

export default function KieuScene({ name, night = false }) {
  const Art = SCENES[name]
  return <svg viewBox="0 0 400 720" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true"><Art night={night} /></svg>
}
