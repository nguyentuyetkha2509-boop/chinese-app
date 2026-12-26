// Vat trang tri dung chung cho cac canh phim truyen. Glow, Grad, Lantern, Rain nam o ../series/scenes.
export const range = (n) => Array.from({ length: n }, (_, i) => i)
export const Stars = ({ n = 34, h = 300 }) => <g fill="#fff">{range(n).map((i) => <circle key={i} className={i % 3 ? '' : 'film-twinkle'} style={{ animationDelay: `${-(i % 7) * 0.5}s` }} cx={(i * 97) % 400} cy={(i * 61) % h} r={i % 5 ? 1 : 1.9} opacity="0.85" />)}</g>
export const Moon = ({ x, y, r, id }) => <><circle cx={x} cy={y} r={r * 3.2} fill={`url(#${id})`} className="film-glow" /><circle cx={x} cy={y} r={r} fill="#fff8dc" /><g fill="#e9dcb0" opacity="0.6"><circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.2} /><circle cx={x + r * 0.35} cy={y + r * 0.25} r={r * 0.28} /><circle cx={x - r * 0.1} cy={y + r * 0.5} r={r * 0.13} /></g></>
export const Petals = ({ fill = '#ffc2d4', n = 12 }) => <g fill={fill}>{range(n).map((i) => <path key={i} className="film-petal" style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${8 + (i % 4) * 2}s` }} d={`M${70 + ((i * 83) % 420)} ${-20 - (i % 3) * 20}q8-6 12 2-4 8-12-2Z`} />)}</g>
export const Mist = ({ y, fill = '#fff', o = 0.35 }) => <g className="film-drift" fill={fill} opacity={o}><ellipse cx="90" cy={y} rx="170" ry="16" /><ellipse cx="320" cy={y + 22} rx="190" ry="14" /></g>
export const Birds = ({ stroke = '#4b3a5c' }) => <g className="film-birds" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round">{[[0, 170], [24, 184], [46, 164]].map(([x, y]) => <path key={x} d={`M${x} ${y}q6-8 11 0 5-8 11 0`} />)}</g>
export const Cloud = ({ x, y, s = 1, fill = '#fff', o = 0.8 }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} opacity={o}><path d="M0 0h92q14-2 12-14t-18-10q-4-18-24-16-16-14-32 0-20-2-20 14Q-6-22-8-10T0 0Z" /></g>

export function Willow({ x, flip, color = '#7fb765', trunk = '#6b4a3a' }) {
  return (
    <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-30 560q22-150 6-270-10-90 30-150l16 6q-34 70-22 146 14 130 14 268Z" fill={trunk} />
      {range(9).map((i) => <path key={i} className="film-sway" style={{ transformOrigin: `${10 + i * 14}px 110px`, animationDelay: `${-i * 0.6}s` }} d={`M${-20 + i * 17} ${118 - (i % 3) * 14}q${14 + i} ${70 + (i % 4) * 16} ${2 - i} ${180 + ((i * 37) % 90)}`} fill="none" stroke={color} strokeWidth={7 - (i % 3)} strokeLinecap="round" strokeDasharray="13 5" />)}
      <ellipse cx="34" cy="98" rx="86" ry="42" fill={color} /><ellipse cx="0" cy="84" rx="52" ry="34" fill="#fff" opacity="0.14" />
    </g>
  )
}
export function Blossom({ x, y, flip, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0q34 4 62 26t66 14M46 14q14-26 40-32M88 38q18 14 42 40" fill="none" stroke="#5b3540" strokeWidth="9" strokeLinecap="round" />
      {[[30, 0, 18], [62, 18, 22], [86, -14, 19], [100, 36, 20], [126, 34, 17], [130, 74, 15], [56, 44, 13], [12, 14, 15]].map(([cx, cy, r], i) => <g key={i}><circle cx={cx} cy={cy} r={r} fill={i % 2 ? '#ff9fbb' : '#ffc4d5'} /><circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.4} fill="#fff" opacity="0.45" /></g>)}
    </g>
  )
}
// Mai ngoi cong
export const Roof = ({ x, y, w, h = 34, fill = '#3b3a63', edge = '#6a69a6' }) => <g><path d={`M${x - 26} ${y}q26-4 40-${h}h${w - 28}q14 ${h - 4} 40 ${h}-14 6-26 4H${x}q-12 2-26-4Z`} fill={fill} /><path d={`M${x - 26} ${y}q18 8 26 4h${w}q12 4 26-4`} fill="none" stroke={edge} strokeWidth="4" strokeLinecap="round" />{range(Math.floor(w / 16)).map((i) => <path key={i} d={`M${x + 10 + i * 16} ${y - h + 6}v${h - 8}`} stroke={edge} strokeWidth="1.6" opacity="0.5" />)}</g>
export const Lattice = ({ x, y, w, h, light = '#ffd98a', bar = '#6b3527', id }) => <g><rect x={x} y={y} width={w} height={h} fill={light} className={id ? 'film-glow' : ''} /><g stroke={bar} strokeWidth="3.4" fill="none"><rect x={x} y={y} width={w} height={h} strokeWidth="6" /><path d={range(Math.round(w / 18) - 1).map((i) => `M${x + ((i + 1) * w) / Math.round(w / 18)} ${y}v${h}`).join('') + range(Math.round(h / 22) - 1).map((i) => `M${x} ${y + ((i + 1) * h) / Math.round(h / 22)}h${w}`).join('')} /></g></g>
