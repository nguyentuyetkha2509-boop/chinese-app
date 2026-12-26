// Trang suc, toc mai dung chung cho nhan vat phim truyen
export const GOLD = '#f0c25c'
export const HAIR = '#1f1722'

export function Flower({ x, y, r = 9, fill = '#ff8fa8' }) {
  return <g transform={`translate(${x} ${y})`} fill={fill}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy={-r * 0.8} rx={r * 0.55} ry={r * 0.8} transform={`rotate(${a})`} />)}<circle r={r * 0.4} fill="#ffe08a" /></g>
}
export const Pearls = ({ x, y }) => <g className="film-sway" style={{ transformOrigin: `${x}px ${y}px` }}><path d={`M${x} ${y}v34`} stroke={GOLD} strokeWidth="2" />{[12, 22, 32].map((d) => <circle key={d} cx={x} cy={y + d} r="3.6" fill="#fff4e2" />)}<circle cx={x} cy={y + 41} r="4.6" fill="#ff6b7d" /></g>

export const Bangs = ({ fill }) => <path d="M93 158c-8-64 20-84 57-84s65 20 57 84c-3-28-22-50-57-62-35 12-54 34-57 62Z" fill={fill} />
