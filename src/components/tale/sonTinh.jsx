// Phim Son Tinh Thuy Tinh: nhan vat va canh ve kieu truyen thuyet thoi Hung Vuong (long chim, trong dong, nha san mai thuyen).
// Moi id trong SVG deu co tien to st- vi nhieu phim cung nam trong mot trang.
import { Face } from '../series/people'
import { Glow, Grad, Rain } from '../series/scenes'
import { GOLD, HAIR } from './peopleKit'
import { Birds, Cloud, Mist, Moon, Petals, range, Stars } from './sceneKit'

// ---------- Vat dung chung ----------
const star = (n, r, k = 0.42) => range(n * 2).map((i) => `${i ? 'L' : 'M'}${(Math.sin((i * Math.PI) / n) * (i % 2 ? r * k : r)).toFixed(1)} ${(-Math.cos((i * Math.PI) / n) * (i % 2 ? r * k : r)).toFixed(1)}`).join('') + 'Z'

// Mat trong dong: sao 14 canh, vong hoa van, chim lac bay vong
function Drum({ x, y, r, birds = true, base = '#b9792f', line = '#ffe2a0' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
      <circle r="100" fill={base} /><circle r="100" fill="none" stroke={line} strokeWidth="5" />
      <circle r="88" fill="none" stroke={line} strokeWidth="7" strokeDasharray="3 6" opacity="0.8" />{birds && range(8).map((i) => <path key={i} transform={`rotate(${i * 45}) translate(0 -66)`} d="M-20 2q10-10 20-4l16-5-10 8 14 9-16-3-8 9-2-10Z" fill={line} />)}
      <circle r="50" fill="none" stroke={line} strokeWidth="4" /><circle r="42" fill="none" stroke={line} strokeWidth="5" strokeDasharray="2 5" opacity="0.8" /><path d={star(12, 34)} fill={line} /><circle r="8" fill={base} />
    </g>
  )
}
const Hands = ({ y = 428, light, dark }) => <><ellipse cx="142" cy={y} rx="15" ry="12" fill={light} /><ellipse cx="160" cy={y + 3} rx="15" ry="12" fill={dark} /></>
const Skin = ({ id, c }) => <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></linearGradient>
const Head = ({ id }) => <path d="M96 146c0-44 24-64 54-64s54 20 54 64c0 52-26 90-54 90s-54-38-54-90Z" fill={`url(#${id}-s)`} />
const Neck = ({ id }) => <><path d="M130 220h40v46l26 14q-46 40-92 0l26-14Z" fill={`url(#${id}-s)`} /><path d="M131 226q19 20 38 0v14q-19 16-38 0Z" fill="#8a3f2a" opacity="0.22" /></>
const Ears = ({ fill }) => <g fill={fill}><ellipse cx="95" cy="162" rx="9" ry="14" /><ellipse cx="205" cy="162" rx="9" ry="14" /></g>
// Mot chiec long chim, goc o (0,0), huong len tren
const Plume = ({ x, y, a, l, w = 12, fill, tip }) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M0 0Q${-w} ${-l * 0.55} 0 ${-l}Q${w} ${-l * 0.55} 0 0Z`} fill={fill} /><path d={`M0 ${-l}q${-w * 0.7} ${l * 0.22} 0 ${l * 0.34}q${w * 0.7} ${-l * 0.12} 0 ${-l * 0.34}Z`} fill={tip} /><path d={`M0 0V${-l * 0.9}`} stroke="#fff" strokeWidth="1.4" opacity="0.5" /></g>

// ---------- Nhan vat ----------
function SonArt({ mood, talking }) {
  const id = 'st-son'
  return (
    <>
      <defs><Skin id={id} c={['#f6cfa4', '#d99a6a']} /><Grad id="st-son-v" stops={[[0, '#3f8a57'], [1, '#17442f']]} /><Grad id="st-son-f" stops={[[0, '#d98a3c'], [1, '#8f4a1c']]} /><Glow id="st-son-g" color="#c9ff9a" /></defs>
      {/* Khoac da ho phia sau */}
      <path d="M66 300q-46 90-40 220h248q6-130-40-220-84-40-168 0Z" fill="url(#st-son-f)" /><g stroke="#4a2412" strokeWidth="9" strokeLinecap="round" fill="none"><path d="M50 352q14 2 20 14M40 402q16 2 24 14M34 452q18 2 26 14M250 352q-14 2-20 14M260 402q-16 2-24 14M266 452q-18 2-26 14" /></g>
      <path d="M92 190q-22-60 0-100 20-34 58-34t58 34q22 40 0 100l18 74q-20-4-28-18-48 20-96 0-8 14-28 18Z" fill={HAIR} />
      <path d="M86 520q-8-90-14-150-6-60 14-82 30-18 64-22 34 4 64 22 20 22 14 82-6 60-14 150Z" fill="url(#st-son-v)" />
      <Neck id={id} />
      <path d="M98 282l44 96M202 282l-44 96" stroke={GOLD} strokeWidth="7" /><path d="M86 290l60 92-54 24ZM214 290l-60 92 54 24Z" fill="#205c3d" opacity="0.7" />
      <Drum x={150} y={346} r={39} birds={false} />
      <path d="M84 400q66 20 132 0v36q-66 20-132 0Z" fill="#7a2f1c" /><path d="M84 404q66 20 132 0M84 432q66 20 132 0" fill="none" stroke={GOLD} strokeWidth="4" /><path d="M122 440h56l10 80h-76Z" fill="#c4502c" /><path d="M134 446v74M150 448v72M166 446v74" stroke={GOLD} strokeWidth="3" strokeDasharray="8 5" />
      {/* Da ho vat vai */}
      <path d="M62 316q8-44 62-50l-4 34q-22 6-32 34-14-6-26-18ZM238 316q-8-44-62-50l4 34q22 6 32 34 14-6 26-18Z" fill="url(#st-son-f)" /><path d="M76 306l18 10M92 288l12 14M224 306l-18 10M208 288l-12 14" stroke="#4a2412" strokeWidth="7" strokeLinecap="round" />
      <path d="M74 326Q46 372 60 416t86 14" fill="none" stroke="url(#st-son-s)" strokeWidth="32" strokeLinecap="round" strokeLinejoin="round" /><path d="M226 326Q262 366 256 414" fill="none" stroke="#d99a6a" strokeWidth="32" strokeLinecap="round" />
      <path d="M46 364l32 10M240 364l30-8" stroke={GOLD} strokeWidth="11" strokeLinecap="round" />
      {/* Gay than */}
      <circle cx="262" cy="196" r="70" fill="url(#st-son-g)" className="film-glow" /><path d="M258 520q8-140 0-300" stroke="#6b4022" strokeWidth="13" strokeLinecap="round" fill="none" /><path d="M258 236q-26-14-22-42 4-24 26-26 24 2 26 26 0 18-12 26" stroke="#6b4022" strokeWidth="10" fill="none" strokeLinecap="round" /><path d="M262 174l15 20-15 24-15-24Z" fill="#9dffb0" /><path d="M262 174l15 20h-30Z" fill="#e6ffe0" /><path d="M238 218q-16 0-20 14 16 4 20-14Z" fill="#7bc25a" />
      <ellipse cx="257" cy="418" rx="19" ry="15" fill="#f0c092" />
      <Ears fill="#d99a6a" /><Head id={id} />
      <Face id={id} mood={mood} talking={talking} eye="#6b4a1c" brow={HAIR} lip="#a8564c" blush="#ff9a6a" />
      <path d="M128 189q12-7 22-1 10-6 22 1" fill="none" stroke={HAIR} strokeWidth="5" strokeLinecap="round" /><path d="M142 214q8 5 16 0-2 16-8 20-6-4-8-20Z" fill={HAIR} />
      {/* Con mat thu ba */}
      <circle cx="150" cy="112" r="22" fill="url(#st-son-g)" className="film-glow" /><g className="film-blink" style={{ transformOrigin: '150px 112px' }}><path d="M150 97q17 15 0 30-17-15 0-30Z" fill="#fff6cf" stroke="#c9862c" strokeWidth="2.6" /><ellipse cx="150" cy="112" rx="4.6" ry="8" fill="#2f9a56" /><circle cx="151.5" cy="109" r="1.8" fill="#fff" /></g>
      <path d="M92 160c-10-66 18-94 58-94s68 28 58 94c-6-30-16-46-34-60q-24-10-48 0c-18 14-28 30-34 60Z" fill={HAIR} />
      <Plume x={118} y={74} a={-38} l={58} fill="#4f9a4a" tip="#ffd45a" /><Plume x={182} y={74} a={38} l={58} fill="#4f9a4a" tip="#ffd45a" /><Plume x={132} y={68} a={-18} l={70} fill="#6fbf58" tip="#ff9a3c" /><Plume x={168} y={68} a={18} l={70} fill="#6fbf58" tip="#ff9a3c" />
      <path d="M96 96q54-34 108 0l-5 14q-49-26-98 0Z" fill={GOLD} /><path d="M102 98q48-26 96 0" fill="none" stroke="#8f4a1c" strokeWidth="3" strokeDasharray="4 5" /><path d="M150 40l17 24-17 18-17-18Z" fill="#8fd46a" stroke={GOLD} strokeWidth="4" />
    </>
  )
}

const Curl = ({ x, y, s = 1, flip, w = 9, c = '#2f9fb0' }) => <path transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} d="M0 0q-20 22-6 42 18 14 26-4 2-16-13-14-8 4-2 11" fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />
function ThuyArt({ mood, talking }) {
  const id = 'st-thuy'
  const angry = mood === 'calm' || mood === 'shock'
  return (
    <>
      <defs><Skin id={id} c={['#d6f1ea', '#8fc9cb']} /><Grad id="st-thuy-a" stops={[[0, '#2fa8c4'], [1, '#123a7a']]} /><Grad id="st-thuy-h" stops={[[0, '#53d3cf'], [1, '#12587f']]} /><Glow id="st-thuy-g" color="#8ff0ff" /><pattern id="st-scale" width="24" height="20" patternUnits="userSpaceOnUse"><path d="M0 0q0 14 12 14T24 0M-12 10q0 14 12 14t12-14M12 10q0 14 12 14t12-14" fill="none" stroke="#9ff0f2" strokeWidth="2.4" opacity="0.75" /></pattern></defs>
      {/* Ao choang song */}
      <path d="M70 296Q14 380 6 520h288q-8-140-64-224-80-40-160 0Z" fill="#0f2f66" /><g className="film-shimmer" fill="none" stroke="#5fc9e6" strokeWidth="4" opacity="0.6" strokeLinecap="round"><path d="M34 420q14-14 26 0M22 460q14-14 26 0t26 0M240 420q14-14 26 0M226 460q14-14 26 0t26 0" /></g>
      {/* Toc nhu song */}
      <path d="M150 48c-66 0-88 48-82 98 4 40-30 60-24 100 6 34 36 30 34 58h144c-2-28 28-24 34-58 6-40-28-60-24-100 6-50-16-98-82-98Z" fill="url(#st-thuy-h)" />
      <g className="film-sway" style={{ transformOrigin: '150px 120px' }}><Curl x={66} y={196} s={1.3} c="#3fc0c4" /><Curl x={54} y={250} s={1.1} c="#7fe3dc" w={7} /><Curl x={234} y={196} s={1.3} flip c="#3fc0c4" /><Curl x={246} y={250} s={1.1} flip c="#7fe3dc" w={7} /></g>
      <path d="M84 520q-8-90-14-150-6-60 16-82 30-18 64-22 34 4 64 22 22 22 16 82-6 60-14 150Z" fill="url(#st-thuy-a)" /><path d="M84 520q-8-90-14-150-6-60 16-82 30-18 64-22 34 4 64 22 22 22 16 82-6 60-14 150Z" fill="url(#st-scale)" />
      <Neck id={id} /><path d="M96 284q54 44 108 0" fill="none" stroke={GOLD} strokeWidth="8" />{range(5).map((i) => <circle key={i} cx={110 + i * 20} cy={[298, 306, 309, 306, 298][i]} r="6.5" fill="#fff6ea" />)}
      <circle cx="150" cy="350" r="48" fill="url(#st-thuy-g)" className="film-glow" /><path d="M150 380c-34-10-34-46-22-56l10 12 12-18 12 18 10-12c12 10 12 46-22 56Z" fill="#ffd2c4" stroke="#e58a7c" strokeWidth="4" /><circle cx="150" cy="354" r="12" fill="#fff" />
      <path d="M82 404q68 20 136 0v32q-68 20-136 0Z" fill="#0e2a5e" /><path d="M82 407q68 20 136 0" fill="none" stroke={GOLD} strokeWidth="4" />
      {/* Giap vai hinh vay ca */}
      <path d="M124 270q-54 0-72 50l-26-14q14 34 40 40 14-34 52-42ZM176 270q54 0 72 50l26-14q-14 34-40 40-14-34-52-42Z" fill="#46c3cf" stroke="#0f3f78" strokeWidth="4" strokeLinejoin="round" /><path d="M104 282q-24 10-36 40M196 282q24 10 36 40" stroke="#c8fbff" strokeWidth="3" fill="none" />
      <path d="M226 330Q256 372 240 414t-84 16" fill="none" stroke="#1d6fa0" strokeWidth="33" strokeLinecap="round" /><path d="M74 330Q38 366 44 412" fill="none" stroke="#1d6fa0" strokeWidth="33" strokeLinecap="round" /><path d="M226 330Q256 372 240 414t-84 16M74 330Q38 366 44 412" fill="none" stroke="#7fe3ec" strokeWidth="26" strokeDasharray="3 11" opacity="0.5" />
      {/* Dinh ba */}
      <path d="M42 520V214" stroke="#c98f2e" strokeWidth="11" strokeLinecap="round" /><path d="M42 232V150M12 172q0 52 30 52t30-52" fill="none" stroke={GOLD} strokeWidth="10" strokeLinecap="round" /><path d="M42 134l11 24H31ZM12 156l10 22H2ZM72 156l10 22H62Z" fill="#fff0b8" /><circle cx="42" cy="232" r="9" fill="#5ff0ff" className="film-glow" /><ellipse cx="43" cy="418" rx="19" ry="15" fill="#b5dfdc" />
      {/* Tai vay */}
      <path d="M100 140q-34-22-50-14 14 8 14 18-12 0-20 8 16 4 20 12-8 4-10 12 24 10 48-4ZM200 140q34-22 50-14-14 8-14 18 12 0 20 8-16 4-20 12 8 4 10 12-24 10-48-4Z" fill="#46c3cf" stroke="#12587f" strokeWidth="3" strokeLinejoin="round" />
      <Head id={id} />
      <Face id={id} mood={mood} talking={false} eye="#1569a8" brow={angry ? 'none' : '#17697f'} lip="none" blush="#5fb4d8" />
      {angry && <path d="M104 128l34 14M196 128l-34 14" stroke="#17697f" strokeWidth="9" strokeLinecap="round" />}
      {/* Rau quan xanh ri */}
      <path d="M97 168q0 74 53 92 53-18 53-92-10 24-28 20-14-10-25 0-11-10-25 0-18 4-28-20Z" fill="url(#st-thuy-h)" />
      {[[112, 208, 0], [130, 224, 0], [148, 234, 0], [170, 224, 1], [188, 208, 1]].map(([x, y, f], i) => <Curl key={x} x={x} y={y} s={0.95} flip={f} w={9} c={i % 2 ? '#7fe3dc' : '#2f9fb0'} />)}
      <Curl x={132} y={188} s={0.6} w={11} c="#7fe3dc" /><Curl x={168} y={188} s={0.6} flip w={11} c="#7fe3dc" />
      {talking ? <ellipse className="film-talk" style={{ transformOrigin: '150px 206px' }} cx="150" cy="206" rx="12" ry="9" fill="#5a1f45" /> : <path d={mood === 'sad' ? 'M140 210q10-8 20 0' : mood === 'happy' ? 'M138 201q12 12 24 0' : 'M141 206h18'} stroke="#0f4660" strokeWidth="5" strokeLinecap="round" fill="none" />}
      <path d="M92 160c-10-66 18-92 58-92s68 26 58 92c-6-24-14-36-24-46-12 6-22 4-34-6-12 10-22 12-34 6-10 10-18 22-24 46Z" fill="url(#st-thuy-h)" /><path d="M112 92q36-26 72-6" stroke="#b6fff4" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.6" />
      {/* Mu san ho */}
      <g stroke="#ff7f6b" strokeWidth="9" strokeLinecap="round" fill="none"><path d="M112 74q-10-24-26-34M104 54l-2-22M188 74q10-24 26-34M196 54l2-22M130 64q-4-22-12-34M170 64q4-22 12-34" /></g><path d="M96 90q54-34 108 0l-4 13q-50-28-100 0Z" fill={GOLD} /><path d="M150 26q15 18 15 32a15 15 0 0 1-30 0q0-14 15-32Z" fill="#5ff0ff" stroke="#fff" strokeWidth="3" />
    </>
  )
}

function MiArt({ mood, talking }) {
  const id = 'st-mi'
  return (
    <>
      <defs><Skin id={id} c={['#ffe9da', '#f8cbb2']} /><Grad id="st-mi-a" stops={[[0, '#ffb84d'], [1, '#e2703a']]} /><Grad id="st-mi-y" stops={[[0, '#f0476a'], [1, '#b01f4a']]} /></defs>
      <path d="M150 58c-62 0-78 48-76 98 2 64-24 140-14 230h180c10-90-12-166-14-230 2-50-14-98-76-98Z" fill={HAIR} /><path d="M82 220q-10 70-8 150M218 220q10 70 8 150" stroke="#4a3350" strokeWidth="5" fill="none" />
      <path d="M94 520q-6-70-6-130 0-60 10-100 24-20 52-20t52 20q10 40 10 100 0 60-6 130Z" fill="url(#st-mi-y)" />
      <Neck id={id} />
      {/* Yem: co tron, day buoc */}
      <path d="M118 250q32 60 64 0l20 40q-52 34-104 0Z" fill={`url(#${id}-s)`} /><path d="M104 296q46 34 92 0" fill="none" stroke={GOLD} strokeWidth="5" />
      <g transform="translate(150 356)" fill={GOLD}><path d="M-34 6q18-18 34-6l28-10-16 14 22 14-26-4-14 16-4-18Z" /></g>
      {/* Ao tu than mo vat */}
      <path d="M116 268Q84 274 78 304 66 400 58 520h54q-14-130 8-250ZM184 268q32 6 38 36 12 96 20 216h-54q14-130-8-250Z" fill="url(#st-mi-a)" /><path d="M118 270q-22 120-7 250M182 270q22 120 7 250" stroke="#fff0b8" strokeWidth="6" fill="none" strokeDasharray="12 4" />
      <path d="M88 398q62 18 124 0v28q-62 18-124 0Z" fill="#2f9a86" /><path d="M136 424q-14 50-8 96h20q-4-50 4-96ZM156 424q12 50 10 96h18q0-50-14-96Z" fill="#48bfa6" />
      <path d="M86 312Q52 366 62 412t82 18" fill="none" stroke="#f2933f" strokeWidth="35" strokeLinecap="round" /><path d="M214 312Q248 366 238 412t-82 18" fill="none" stroke="#e8823a" strokeWidth="35" strokeLinecap="round" /><path d="M112 424l12 28M188 424l-12 28" stroke="#fff0b8" strokeWidth="6" strokeLinecap="round" /><Hands y={434} light="#ffe9da" dark="#f8cbb2" />
      <g fill="none" stroke={GOLD} strokeWidth="4"><path d="M118 256q32 34 64 0" /></g>{range(7).map((i) => <circle key={i} cx={114 + i * 12} cy={268 + [0, 10, 16, 18, 16, 10, 0][i]} r="5" fill={i % 2 ? '#48bfa6' : '#fff4dc'} />)}
      <Head id={id} /><Face id={id} mood={mood} talking={talking} eye="#5b3524" brow={HAIR} lip="#d23a56" />
      <path d="M93 164c-8-68 20-90 57-90s65 22 57 90c-4-30-24-54-57-66-33 12-53 36-57 66Z" fill={HAIR} /><path d="M112 96q14-14 34-16" stroke="#6a4a66" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Mu long chim lac */}
      {[[-56, 58], [-38, 76], [-19, 90], [0, 100], [19, 90], [38, 76], [56, 58]].map(([a, l], i) => <Plume key={a} x={150 + a * 0.55} y={78 + Math.abs(a) * 0.12} a={a} l={l * 0.78} w={13} fill={['#ff8a5c', '#fff3dc', '#f0476a', '#fff3dc', '#f0476a', '#fff3dc', '#ff8a5c'][i]} tip={i % 2 ? '#48bfa6' : '#ffd45a'} />)}
      <path d="M97 98q53-40 106 0l-6 13q-47-32-94 0Z" fill={GOLD} /><Drum x={150} y={80} r={14} birds={false} base="#c2453a" />
      <g className="film-sway" style={{ transformOrigin: '96px 100px' }}><path d="M97 104v52" stroke={GOLD} strokeWidth="3" /><circle cx="97" cy="128" r="5" fill="#fff4dc" /><circle cx="97" cy="160" r="7" fill="#48bfa6" /></g><g className="film-sway" style={{ transformOrigin: '204px 100px' }}><path d="M203 104v52" stroke={GOLD} strokeWidth="3" /><circle cx="203" cy="128" r="5" fill="#fff4dc" /><circle cx="203" cy="160" r="7" fill="#48bfa6" /></g>
      <g fill="none" stroke={GOLD} strokeWidth="4"><circle cx="97" cy="198" r="8" /><circle cx="203" cy="198" r="8" /></g>
    </>
  )
}

function VuaArt({ mood, talking }) {
  const id = 'st-vua'
  const W = '#eef0f2'
  return (
    <>
      <defs><Skin id={id} c={['#f8d9b8', '#dfa67c']} /><Grad id="st-vua-r" stops={[[0, '#c9362e'], [1, '#741426']]} /><Grad id="st-vua-c" stops={[[0, '#f7c653'], [1, '#c07a25']]} /></defs>
      <path d="M72 292Q22 380 20 520h260q-2-140-52-228-78-34-156 0Z" fill="url(#st-vua-c)" /><path d="M36 440q12-70 40-120M264 440q-12-70-40-120" stroke="#fff0b8" strokeWidth="4" fill="none" strokeDasharray="10 6" />
      <path d="M92 180c-12-70 14-104 58-104s70 34 58 104q0 40 10 58-68 24-136 0 10-18 10-58Z" fill="#cfd3d9" />
      <path d="M84 520q-8-90-10-150-2-56 16-82 28-18 60-20 32 2 60 20 18 26 16 82-2 60-10 150Z" fill="url(#st-vua-r)" /><Neck id={id} />
      <path d="M150 300v220" stroke={GOLD} strokeWidth="16" /><path d="M150 300v220" stroke="#8a2a1c" strokeWidth="4" strokeDasharray="7 7" /><path d="M84 286q66 56 132 0l6 26q-72 56-144 0Z" fill={GOLD} /><path d="M90 304q60 42 120 0" fill="none" stroke="#a3581c" strokeWidth="4" strokeDasharray="5 6" />
      <Drum x={150} y={372} r={34} birds={false} />
      <path d="M82 410q68 20 136 0v28q-68 20-136 0Z" fill="#2f6f5a" /><path d="M82 413q68 20 136 0" fill="none" stroke={GOLD} strokeWidth="4" />
      <path d="M80 318Q42 370 56 416t88 18" fill="none" stroke="#a82832" strokeWidth="38" strokeLinecap="round" /><path d="M220 318Q258 370 244 416t-88 18" fill="none" stroke="#8f1f2e" strokeWidth="38" strokeLinecap="round" /><path d="M104 418l10 36M196 418l-10 36" stroke={GOLD} strokeWidth="9" strokeLinecap="round" /><Hands y={440} light="#f8d9b8" dark="#e8b68c" />
      <Ears fill="#e3ad84" /><Head id={id} /><Face id={id} mood={mood} talking={talking} eye="#5a4a3c" brow={W} lip="#a8564c" blush="#ff9a7a" />
      <path d="M97 172q2 60 34 72 2 60 19 94 17-34 19-94 32-12 34-72-8 22-26 20-14-14-27-3-13-11-27 3-18 2-26-20Zm37 26q16 7 32 0-3 19-16 19t-16-19Z" fill={W} fillRule="evenodd" /><path d="M134 246q4 34 12 60M166 246q-4 34-12 60M110 216q8 14 20 20M190 216q-8 14-20 20" stroke="#bcc3cc" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M93 156c-6-58 18-84 57-84s63 26 57 84c-6-22-14-34-26-44h-62c-12 10-20 22-26 44Z" fill="#dfe2e6" />
      {/* Mu long chim cao kieu nguoi tren trong dong */}
      {[-62, -46, -31, -15, 0, 15, 31, 46, 62].map((a, i) => <Plume key={a} x={150 + a * 0.6} y={92} a={a * 0.9} l={104 - Math.abs(a) * 0.5} w={15} fill={i % 2 ? '#fff6e0' : '#e2473a'} tip={i % 2 ? '#2f9a86' : '#ffd45a'} />)}
      <path d="M93 116q57-36 114 0l3-26q-60-38-120 0Z" fill={GOLD} /><path d="M98 102q52-30 104 0" stroke="#a3581c" strokeWidth="4" strokeDasharray="4 5" fill="none" /><path d="M150 66l13 18-13 18-13-18Z" fill="#e2473a" stroke="#fff0b8" strokeWidth="3" />
    </>
  )
}

function HauArt({ mood, talking }) {
  const id = 'st-hau'
  // Be gai thap hon nguoi lon mot cai dau
  return (
    <g transform="translate(18 74) scale(.88)">
      <defs><Skin id={id} c={['#ffe3cb', '#f2b98f']} /><Grad id="st-hau-a" stops={[[0, '#9ed06a'], [1, '#4f8f48']]} /></defs>
      <path d="M90 180c-12-70 14-108 60-108s72 38 60 108l-4 60H94Z" fill="#2a1a1c" />
      <path d="M92 520q-6-90-8-140-2-60 14-88 24-22 52-22t52 22q16 28 14 88-2 50-8 140Z" fill="url(#st-hau-a)" /><Neck id={id} /><path d="M116 262q34 64 68 0l18 28-30 108h-44L98 290Z" fill="#fff1d6" /><path d="M116 262q34 50 68 0" stroke="#e2703a" strokeWidth="6" fill="none" /><path d="M106 284l22 116M194 284l-22 116" stroke="#3a7238" strokeWidth="6" />
      <path d="M86 398q64 18 128 0v26q-64 18-128 0Z" fill="#e2703a" />
      <path d="M88 316Q54 366 64 410t80 18" fill="none" stroke="#7fb858" strokeWidth="34" strokeLinecap="round" /><path d="M212 316Q246 366 236 410t-80 18" fill="none" stroke="#6aa64c" strokeWidth="34" strokeLinecap="round" />
      {/* Quat mo */}
      <g className="film-sway" style={{ transformOrigin: '156px 440px' }}><path d="M156 446l24-60" stroke="#8a5a2c" strokeWidth="7" strokeLinecap="round" /><path d="M180 396q-34-24-12-62 40-10 56 24-4 36-44 38Z" fill="#e8cf8a" stroke="#a87a3a" strokeWidth="4" /><path d="M180 392l-6-52M182 392l18-50M184 392l32-34" stroke="#a87a3a" strokeWidth="2.4" /></g><Hands y={436} light="#ffe3cb" dark="#f2b98f" />
      <Head id={id} /><Face id={id} mood={mood} talking={talking} eye="#4a2c1c" brow="#3a2420" lip="#d8506a" blush="#ff7a7a" />
      {[86, 214].map((x) => <g key={x}><circle cx={x} cy="82" r="27" fill="#2a1a1c" /><path d={`M${x - 17} 100q17 12 34 0`} stroke="#ff6b5a" strokeWidth="8" fill="none" strokeLinecap="round" /><path d={`M${x - 10} 70q8-10 18-4`} stroke="#6a4a46" strokeWidth="4" fill="none" strokeLinecap="round" /></g>)}
      <path d="M94 158c-8-60 16-86 56-86s64 26 56 86c-2-16-6-26-12-34H106c-6 8-10 18-12 34Z" fill="#2a1a1c" /><path d="M120 90q14-10 34-8" stroke="#6a4a46" strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  )
}

function DanArt({ mood, talking }) {
  const id = 'st-dan'
  return (
    <>
      <defs><Skin id={id} c={['#eebb8c', '#c4824f']} /><Grad id="st-dan-a" stops={[[0, '#8a5a3c'], [1, '#4f2f22']]} /><Grad id="st-non" stops={[[0, '#fff2c4'], [1, '#d9a95a']]} /></defs>
      {/* Cuoc vac vai */}
      <path d="M244 520L214 190" stroke="#a87440" strokeWidth="12" strokeLinecap="round" /><path d="M196 196l44-8 26 46q-22 6-34-2l-10-22-22 4Z" fill="#8d99a6" stroke="#4f5b68" strokeWidth="3" />
      <path d="M94 190c-10-60 10-100 56-100s66 40 56 100Z" fill="#2a1f1c" />
      <path d="M80 520q-6-90-8-146-2-62 18-86 28-20 60-20t60 20q20 24 18 86-2 56-8 146Z" fill="url(#st-dan-a)" /><Neck id={id} /><path d="M122 262l28 62 28-62 12 12-32 84v162h-16V358l-32-84Z" fill="#6e4530" />{[368, 412, 456].map((y) => <circle key={y} cx="150" cy={y} r="6" fill="#e8cf8a" />)}
      <path d="M96 276q54 60 108 0l10 14q-60 74-128 0Z" fill="#f4efe2" /><g stroke="#2f3a4a" strokeWidth="4"><path d="M100 288l12-10M118 304l10-12M140 314l4-14M162 314l-4-14M184 304l-10-12M200 288l-12-10" /></g>
      <path d="M78 318Q42 370 56 414t88 18" fill="none" stroke="#7a4d34" strokeWidth="37" strokeLinecap="round" /><path d="M222 318Q256 350 238 404" fill="none" stroke="#6a402b" strokeWidth="37" strokeLinecap="round" /><path d="M108 428q20 8 40 6" stroke="#d99a66" strokeWidth="24" strokeLinecap="round" /><ellipse cx="234" cy="412" rx="19" ry="16" fill="#d99a66" />
      <Ears fill="#c98a58" /><Head id={id} /><Face id={id} mood={mood} talking={talking} eye="#3f2a1c" brow="#3a2a24" lip="#9a4a3c" blush="#ff8a5a" />
      <path d="M124 191q14-9 26-2 12-7 26 2-12 3-26 1-14 2-26-1Z" fill="#3a2a24" /><path d="M136 219h28" stroke="#3a2a24" strokeWidth="3" strokeDasharray="2 4" /><path d="M98 152q-6-24 4-40h96q10 16 4 40-8-20-16-26h-72q-8 6-16 26Z" fill="#2a1f1c" />
      {/* Non la */}
      <path d="M150 18L36 122q114 34 228 0Z" fill="url(#st-non)" /><path d="M36 122q114 34 228 0-114 12-228 0Z" fill="#a87a3a" /><g fill="none" stroke="#c9954a" strokeWidth="2.6"><path d="M124 42q26 8 52 0M100 64q50 14 100 0M76 86q74 20 148 0M54 106q96 26 192 0" /></g><path d="M98 134q-10 100 52 106 62-6 52-106" fill="none" stroke="#e2473a" strokeWidth="4" />
    </>
  )
}

// Mat con vat: net to, de thuong
function PetEyes({ x1, x2, y, r = 13, mood, id }) {
  if (mood === 'happy') return <g fill="none" stroke="#2b1b2e" strokeWidth="6" strokeLinecap="round">{[x1, x2].map((x) => <path key={x} d={`M${x - r} ${y + 3}q${r}-${r * 1.3} ${r * 2} 0`} />)}</g>
  return <g>{[x1, x2].map((x) => <g key={`${id}${x}`} className="film-blink" style={{ transformOrigin: `${x}px ${y}px` }}><ellipse cx={x} cy={y} rx={r} ry={r * 1.15} fill="#fff" stroke="#2b1b2e" strokeWidth="3" /><circle cx={x} cy={y + 1} r={mood === 'shock' ? r * 0.4 : r * 0.66} fill="#2b1b2e" /><circle cx={x + r * 0.25} cy={y - r * 0.3} r={r * 0.24} fill="#fff" /></g>)}</g>
}
function VoiArt({ mood, talking }) {
  const tusk = [[-1, 72, 60], [-1, 58, 82], [-1, 42, 98], [-1, 24, 108], [1, 24, 108], [1, 42, 98], [1, 58, 82], [1, 72, 60]]
  return (
    <>
      <defs><Grad id="st-voi-b" stops={[[0, '#a9b6cc'], [1, '#62708f']]} /><Grad id="st-voi-t" stops={[[0, '#c4cfe0'], [1, '#7583a2']]} /></defs>
      <path d="M36 520q-14-190 40-240 74-40 148 0 54 50 40 240Z" fill="#5a6886" />
      {[0, 1].map((k) => <g key={k} transform={k ? 'translate(300 0) scale(-1 1)' : undefined}><g className="film-sway" style={{ transformOrigin: '78px 170px' }}><path d="M84 104q-66-46-96 14-20 60 14 124 30 34 56-4 20-34 34-46Z" fill="url(#st-voi-b)" /><path d="M72 130q-42-30-64 10-14 46 10 88 18 14 32-10 10-24 24-38Z" fill="#e8b0b4" opacity="0.75" /></g></g>)}
      <path d="M150 74c-66 0-88 50-84 104 4 60 34 96 84 96s80-36 84-96c4-54-18-104-84-104Z" fill="url(#st-voi-t)" />
      {/* Chin nga: tam chiec hai ben, mot chiec giua voi */}
      {tusk.map(([s, x, l], i) => <path key={i} d={`M${150 + s * (x - 8)} ${226 + (72 - x) * 0.3}q${s * 6} ${l * 0.8} ${s * 34} ${l}q${s * -6} ${-l * 0.5} ${s * -14} ${-l - 4}Z`} fill={i % 2 ? '#fff8e6' : '#f1ddb0'} stroke="#b8995c" strokeWidth="2.5" strokeLinejoin="round" />)}
      <path d="M120 186q30-16 60 0 4 90-8 132-6 30 14 34 14 0 16-16l22 4q-2 40-40 38-42-4-40-60 2-60-24-132Z" fill="url(#st-voi-t)" stroke="#56637f" strokeWidth="3" /><g stroke="#56637f" strokeWidth="3" fill="none" strokeLinecap="round"><path d="M130 236q18 8 40 0M136 262q16 8 36 0M140 288q14 8 30 0M144 314q12 6 24 2" /></g>
      <path d="M150 210q-10 30 0 58 10-28 0-58Z" fill="#fff8e6" stroke="#b8995c" strokeWidth="2.5" />
      <ellipse cx="96" cy="196" rx="14" ry="8" fill="#ff9aa0" opacity="0.6" /><ellipse cx="204" cy="196" rx="14" ry="8" fill="#ff9aa0" opacity="0.6" />
      <PetEyes x1={106} x2={194} y={168} mood={mood} id="voi" /><g stroke="#4f5b78" strokeWidth="5" strokeLinecap="round">{mood === 'sad' ? <path d="M90 146l24-8M210 146l-24-8" /> : <path d="M92 142q12-8 24-2M208 142q-12-8-24-2" fill="none" />}</g>
      {talking && <g className="film-talk" style={{ transformOrigin: '150px 208px' }} fill="#8a2f45"><path d="M96 208q14 6 26-2-2 24-14 24t-12-22ZM204 208q-14 6-26-2 2 24 14 24t12-22Z" /></g>}
      {/* Khan do deo tran */}
      <path d="M88 92q62-40 124 0l-14 24q-48 34-96 0Z" fill="#d8413a" /><path d="M102 116q48 34 96 0" stroke={GOLD} strokeWidth="6" fill="none" /><Drum x={150} y={102} r={20} birds={false} />{[112, 131, 169, 188].map((x) => <g key={x}><path d={`M${x} ${x === 112 || x === 188 ? 124 : 132}v12`} stroke={GOLD} strokeWidth="3" /><circle cx={x} cy={x === 112 || x === 188 ? 138 : 147} r="4.5" fill={GOLD} /></g>)}
      <path d="M140 74q-6-18 4-24M152 74q0-18 8-22" stroke="#56637f" strokeWidth="4" fill="none" strokeLinecap="round" />
    </>
  )
}
function GaArt({ mood, talking }) {
  return (
    <>
      <defs><Grad id="st-ga-b" stops={[[0, '#ffb03a'], [1, '#c4351f']]} /><Grad id="st-ga-t" stops={[[0, '#2f8f86'], [1, '#1c2f6a']]} /></defs>
      {/* Duoi cong */}
      <g className="film-sway" style={{ transformOrigin: '200px 340px' }} fill="none" strokeLinecap="round"><path d="M196 330Q290 300 262 170" stroke="url(#st-ga-t)" strokeWidth="26" /><path d="M200 340Q318 320 300 214" stroke="#48bfa6" strokeWidth="20" /><path d="M196 320Q250 270 226 160" stroke="#e2473a" strokeWidth="18" /><path d="M204 352Q320 360 322 276" stroke="#2f5fae" strokeWidth="17" /></g>
      <path d="M150 440v80M172 440l4 80" stroke="#f0a52a" strokeWidth="13" strokeLinecap="round" />
      <path d="M96 210q-34 90-14 150 26 86 100 84 62-6 66-84 0-46-44-60-26-10-28-90Z" fill="url(#st-ga-b)" /><path d="M92 236q28 26 78-4 6 40 24 58-40 40-112 14Z" fill="#ffd25a" /><g fill="none" stroke="#e08a24" strokeWidth="4" strokeLinecap="round"><path d="M98 262q4 14 0 28M116 266q4 14 0 30M136 264q4 14 2 30M156 256q4 16 8 30" /></g>
      <path d="M150 330q50-24 84 14-12 62-70 54-30-20-14-68Z" fill="url(#st-ga-t)" /><path d="M168 348q24-8 46 8M168 366q22-4 38 8" stroke="#9ff0dc" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Chan co len khoe chin cua */}
      <path d="M110 410Q64 408 58 350" stroke="#f0a52a" strokeWidth="14" strokeLinecap="round" fill="none" /><g transform="translate(56 336)">{range(9).map((i) => <path key={i} transform={`rotate(${-104 + i * 26})`} d="M-7-6Q-8-34 8-56 7-32 7-6Z" fill={i % 2 ? '#ffe08a' : '#ffc23c'} stroke="#a8661a" strokeWidth="2.4" strokeLinejoin="round" />)}<path d="M-15-2q0-15 15-15t15 15q-2 16-15 24-13-8-15-24Z" fill="#f0a52a" stroke="#a8661a" strokeWidth="2.4" /><path d="M-8 2h16M-6 9h12" stroke="#a8661a" strokeWidth="2" /></g>
      <path d="M92 152q0-54 48-54t48 54q0 60-20 96-36 20-70 0-6-50-6-96Z" fill="#ff9a34" /><path d="M96 220q16 22 26 4 14 24 26 0 12 20 24-6" fill="none" stroke="#ffd25a" strokeWidth="10" strokeLinecap="round" />
      <path d="M100 116q-20-30 6-44 2-34 32-28 20-26 38 2 30 0 20 36 12 24-8 40Q140 84 100 116Z" fill="#e2293a" /><path d="M116 88q2-20 16-24M146 78q0-18 12-22" stroke="#ff7a80" strokeWidth="5" fill="none" strokeLinecap="round" />
      <PetEyes x1={118} x2={164} y={148} r={14} mood={mood} id="ga" />{mood !== 'happy' && <path d="M100 126l30 8M182 126l-30 8" stroke="#8a2a14" strokeWidth="6" strokeLinecap="round" />}
      <path d="M116 176q24-26 50 0-22 16-50 0Z" fill="#ffd23c" stroke="#b8741a" strokeWidth="3" />{talking ? <path className="film-talk" style={{ transformOrigin: '140px 182px' }} d="M120 181q20 32 42 0-20 10-42 0Z" fill="#b8741a" /> : <path d="M124 182q16 14 34 0-16 6-34 0Z" fill="#e09a24" />}
      <path d="M126 192q-12 24 2 34 14-10 6-32ZM148 194q-8 22 8 32 12-12 2-34Z" fill="#e2293a" /><g transform="translate(142 240)" fill="#e2473a"><path d="M0 0l-28-13v26ZM0 0l28-13v26Z" /><circle r="7" fill={GOLD} /></g>
    </>
  )
}
function NguaArt({ mood, talking }) {
  return (
    <>
      <defs><Grad id="st-ng-b" stops={[[0, '#fff8ee'], [1, '#d3b9a8']]} /><Grad id="st-ng-m" stops={[[0, '#ff5a3a'], [1, '#b01530']]} /></defs>
      {/* Chin lon bom do */}
      <g className="film-sway" style={{ transformOrigin: '180px 100px' }}>{range(9).map((i) => <path key={i} d={`M${150 + i * 9} ${66 + i * 26}q${60 + (i % 3) * 12} ${-34 + i * 2} ${108 - i * 3} ${20 + i * 3}q-34-8-44 26-26 14-${50 - i * 2} 4Z`} fill={i % 2 ? '#ff7a4a' : 'url(#st-ng-m)'} stroke="#8f1226" strokeWidth="2" strokeLinejoin="round" />)}</g>
      <path d="M60 520q-4-90 30-150 26-50 20-110l80-140q56 60 54 170 26 90 16 230Z" fill="url(#st-ng-b)" /><path d="M210 210q26 60 18 130" stroke="#c0a090" strokeWidth="4" fill="none" />
      <path d="M116 70l-4-44 32 32ZM168 62l18-38 12 44Z" fill="#f2e2d4" stroke="#b89a88" strokeWidth="3" strokeLinejoin="round" /><path d="M120 62l-1-22 14 18ZM176 60l8-20 6 24Z" fill="#f0a0a0" />
      <path d="M108 100q34-54 88-20 22 40 6 96-14 40-46 62-14 52-54 52-46-2-42-50 4-32 20-60 10-44 28-80Z" fill="url(#st-ng-b)" stroke="#c0a090" strokeWidth="2.5" />
      <path d="M62 232q38-24 88 6-10 50-50 52-44 0-38-58Z" fill="#f0c6bc" /><ellipse cx="84" cy="246" rx="5.5" ry="7" fill="#8a5a58" /><ellipse cx="118" cy="248" rx="5.5" ry="7" fill="#8a5a58" />
      {talking ? <ellipse className="film-talk" style={{ transformOrigin: '100px 270px' }} cx="100" cy="271" rx="15" ry="10" fill="#8a2f45" /> : <path d={mood === 'sad' ? 'M84 274q16-10 32 0' : 'M82 266q18 16 38 0'} stroke="#8a5a58" strokeWidth="5" fill="none" strokeLinecap="round" />}
      <PetEyes x1={118} x2={172} y={146} mood={mood} id="ng" /><ellipse cx="104" cy="178" rx="12" ry="7" fill="#ff9aa0" opacity="0.6" /><ellipse cx="172" cy="180" rx="12" ry="7" fill="#ff9aa0" opacity="0.6" />
      <path d="M138 66q-22 22-10 52 14-10 16-24 6 18 20 20 6-28-6-50Z" fill="url(#st-ng-m)" />
      <path d="M78 206q44-20 86 14M100 118q-24 44-22 88M190 190q-14 20-26 30" stroke="#2f9a86" strokeWidth="8" fill="none" strokeLinecap="round" /><circle cx="78" cy="208" r="9" fill={GOLD} /><circle cx="164" cy="220" r="9" fill={GOLD} />
      <path d="M96 350q60 50 146-20l6 26q-88 72-160 22Z" fill="#d8413a" /><path d="M94 366q66 44 152-20" stroke={GOLD} strokeWidth="5" fill="none" />{[120, 154, 190, 222].map((x, i) => <circle key={x} cx={x} cy={[388, 392, 382, 362][i]} r="8" fill={GOLD} />)}
    </>
  )
}
const art = (Art) => ({ Art })
export const people = { 'st-son': art(SonArt), 'st-thuy': art(ThuyArt), 'st-mi': art(MiArt), 'st-vua': art(VuaArt), 'st-hau': art(HauArt), 'st-dan': art(DanArt), 'st-voi': art(VoiArt), 'st-ga': art(GaArt), 'st-ngua': art(NguaArt) }

// ---------- Canh ----------
// Nha san mai cong hinh thuyen nhu tren trong dong; goc la giua chan mai
function BoatHouse({ x, y, s = 1, roof = 'url(#st-roof)', wall = '#a5602f', dark = '#5b2c1c', light = '#ffd98a', leg = 62 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-92, -46, 0, 46, 92].map((k) => <path key={k} d={`M${k} 66v${leg}`} stroke={dark} strokeWidth="11" />)}<path d={`M-20 74L-34 ${66 + leg}M20 74L34 ${66 + leg}`} stroke={dark} strokeWidth="6" />{range(Math.floor(leg / 14)).map((i) => <path key={i} d={`M${-23 - i * 3.2} ${84 + i * 14}h${46 + i * 6.4}`} stroke={dark} strokeWidth="5" />)}
      <path d="M-108-8h216v72H-108Z" fill={wall} /><path d="M-108-8h216v26H-108Z" fill="#000" opacity="0.25" />{[-84, -48, 48, 84].map((k) => <g key={k}><rect x={k - 12} y="14" width="24" height="30" fill={light} className="film-glow" /><path d={`M${k} 14v30M${k - 12} 29h24`} stroke={dark} strokeWidth="3" /></g>)}<path d="M-22 64V10h44v54Z" fill={dark} /><path d="M-15 64V17h30v47Z" fill={light} opacity="0.85" />
      <path d="M-122 64h244v12h-244Z" fill={dark} /><path d="M-122 52h100M22 52h100" stroke={dark} strokeWidth="4" />{range(5).map((i) => <path key={i} d={`M${-116 + i * 22} 52v14M${28 + i * 22} 52v14`} stroke={dark} strokeWidth="4" />)}
      <path d="M-184-122Q0-66 184-122 160-52 136 6 0-12-136 6-160-52-184-122Z" fill={roof} /><g fill="none" stroke={dark} strokeWidth="2" opacity="0.45">{range(13).map((i) => <path key={i} d={`M${-156 + i * 26} ${-112 + 20 * (1 - ((i - 6) / 6) ** 2)}L${-120 + i * 20} ${-2}`} />)}<path d="M-166-74Q0-32 166-74M-150-36Q0-10 150-36" /></g>
      <path d="M-196-130Q0-68 196-130" fill="none" stroke="#e8b552" strokeWidth="9" strokeLinecap="round" /><path d="M-138 6Q0-12 138 6" fill="none" stroke="#e8b552" strokeWidth="7" strokeLinecap="round" />
      {/* Chim lac dau hai dau mai */}
      {[-1, 1].map((k) => <path key={k} transform={`translate(${k * 190} -134) scale(${k} 1)`} d="M-22 6q-4-24 16-28 4-14 14-14l28-4-24 12q2 24-12 34Z" fill="#e8b552" />)}<g transform="translate(0 -98)"><path d="M-14 0q14-30 28 0Z" fill="#e8b552" /></g>
    </g>
  )
}
const Palm = ({ x, y, h = 170, s = 1, wait = 0, leaf = '#3f9a5a', trunk = '#7a5236' }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}><path d={`M-5 0q10-${h / 2} 2-${h}h8q8 ${h / 2} 5 ${h}Z`} fill={trunk} /><g className="film-sway" style={{ transformOrigin: `2px ${-h}px`, animationDelay: `${-wait}s` }}>{[-150, -118, -88, -58, -24, 14, -186].map((a) => <path key={a} transform={`translate(2 ${-h}) rotate(${a})`} d="M0 0q34-20 76 4-40-4-76 6Z" fill={leaf} />)}<g fill="#e2843a"><circle cx="-4" cy={-h + 6} r="5" /><circle cx="6" cy={-h + 8} r="5" /></g></g></g>
)
const Banner = ({ x, y, h, fill, wait = 0 }) => <g><path d={`M${x} ${y}v${h}`} stroke="#5b2c1c" strokeWidth="6" strokeLinecap="round" /><g className="film-sway" style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${-wait}s` }}><path d={`M${x} ${y + 4}q22-8 42 0v78l-14 14-8-12-8 12-12-14Z`} fill={fill} /><path d={`M${x + 4} ${y + 12}h34`} stroke={GOLD} strokeWidth="4" /><g transform={`translate(${x + 21} ${y + 44})`}><circle r="15" fill="none" stroke={GOLD} strokeWidth="3" /><path d={star(8, 11)} fill={GOLD} /></g></g></g>

function Palace({ night }) {
  const c = night ? { sky: ['#0d1a48', '#3a3a86', '#a3608f'], far: '#28336e', mid: '#1d3a5c', land: '#3a3f6a', path: '#6a6590' } : { sky: ['#3fa3c4', '#bfe6cf', '#ffe2a0'], far: '#8cc4b4', mid: '#4f9f78', land: '#d9a65c', path: '#f3d696' }
  return (
    <>
      <defs><Grad id={`st-pa${night ? 'n' : ''}`} stops={[[0, c.sky[0]], [0.45, c.sky[1]], [0.75, c.sky[2]]]} /><Grad id="st-roof" stops={[[0, '#c9863c'], [1, '#7a3f1f']]} /><Glow id="st-pag" color={night ? '#e6ecff' : '#fff4b0'} /><Glow id="st-fire" color="#ffb04a" /></defs>
      <rect width="400" height="720" fill={`url(#st-pa${night ? 'n' : ''})`} />
      {night ? <><Stars /><Moon x={310} y={116} r={22} id="st-pag" /></> : <><circle cx="200" cy="170" r="190" fill="url(#st-pag)" className="film-glow" /><Birds stroke="#2f6a6a" /></>}
      <g className="film-drift"><Cloud x={26} y={128} s={1.2} fill={night ? '#7a78b8' : '#fff'} o={night ? 0.4 : 0.8} /><Cloud x={266} y={196} fill={night ? '#7a78b8' : '#fff'} o={night ? 0.35 : 0.7} /></g>
      <path d="M-10 330q40-90 90-60 30-90 90-40 60-50 100 10 60-60 140 30v140H-10Z" fill={c.far} /><Mist y={332} o={night ? 0.14 : 0.45} /><path d="M-10 390q90-70 190-24 110-50 230 0v120H-10Z" fill={c.mid} />
      <Palm x={48} y={450} h={210} leaf={night ? '#23605a' : '#3f9a5a'} /><Palm x={360} y={450} h={190} s={-0.95} wait={2} leaf={night ? '#23605a' : '#46a55c'} /><Palm x={20} y={460} h={150} s={0.9} wait={1} leaf={night ? '#1d504e' : '#2f8552'} />
      <BoatHouse x={96} y={352} s={0.42} /><BoatHouse x={312} y={352} s={0.42} />
      <BoatHouse x={200} y={300} s={0.94} />
      <path d="M0 442q200-28 400 0v280H0Z" fill={c.land} /><path d="M150 430h100l86 290H64Z" fill={c.path} />
      <Banner x={34} y={276} h={190} fill="#c9362e" /><Banner x={326} y={276} h={190} fill="#2f7f6d" wait={2} />
      {/* Trong dong tren be */}
      <g transform="translate(200 470)"><path d="M-52-24q-6 24 8 34-10 14-12 34H56q-2-20-12-34 14-10 8-34Z" fill="#8f5a22" /><path d="M-50-8h100M-44 12h88" stroke="#ffe2a0" strokeWidth="3" strokeDasharray="5 4" /><ellipse cy="-26" rx="54" ry="15" fill="#c98a38" stroke="#ffe2a0" strokeWidth="3" /><ellipse cy="-26" rx="32" ry="8" fill="none" stroke="#ffe2a0" strokeWidth="2.6" /><path transform="translate(0 -26) scale(1 .34)" d={star(10, 18)} fill="#ffe2a0" /></g>
      {[96, 304].map((x, i) => <g key={x}><circle cx={x} cy="424" r="66" fill="url(#st-fire)" className="film-glow" style={{ animationDelay: `${-i}s` }} /><path d={`M${x - 15} 440h30l-8 16 6 50h-26l6-50Z`} fill="#6b3a20" /><path className="film-talk" style={{ transformOrigin: `${x}px 440px`, animationDuration: '1.1s' }} d={`M${x} 396q22 26 10 44h-20q-12-18 10-44Z`} fill="#ff8a3a" /><path d={`M${x} 418q9 12 4 22h-8q-5-10 4-22Z`} fill="#ffe88a" /></g>)}
    </>
  )
}

// Ngon nui phep dang di: chan nui sang len, bui bay
function WalkingMount({ x, y, s, c, wait }) {
  return (
    <g className="film-boat" style={{ animationDelay: `${-wait}s`, animationDuration: '7s' }}><g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy="14" rx="112" ry="26" fill="url(#st-mg)" className="film-glow" /><path d="M-100 0Q-70-60-54-120q18-60 50-86 30 20 52 78 20 70 54 128-24 24-50 14-30 30-58 10-40 22-60-6-24 6-34-18Z" fill={c[1]} /><path d="M-100 0Q-70-60-54-120q18-60 50-86 6 60-12 104-20 50-18 116-40 14-66-14Z" fill={c[0]} /><path d="M-54-120q18-60 50-86 24 16 42 58-14 16-24 0-10 24-24 6-20 26-44 22Z" fill="#fffbe6" opacity="0.9" />
      <g stroke={c[2]} strokeWidth="5" strokeLinecap="round" fill="none"><path d="M-60-50q10-20 26-24M-20-80q14-10 24-4M20-40q16-14 34-4M-46-14q18-12 40-4" /></g>{range(7).map((i) => <path key={i} transform={`translate(${-70 + i * 22} ${-6 + (i % 3) * 5})`} d="M-9 0L0-22 9 0Z" fill={c[2]} />)}
      <g fill="#7a5a3c">{[[-84, 26, 7], [-50, 36, 10], [-6, 32, 8], [36, 38, 11], [76, 28, 7]].map(([a, b, r]) => <path key={a} className="film-steam" style={{ animationDelay: `${a / 30}s` }} d={`M${a} ${b}l${r}-${r} ${r} ${r * 0.7}-${r * 0.6} ${r}h-${r}Z`} />)}</g>
    </g></g>
  )
}
function Mount() {
  return (
    <>
      <defs><Grad id="st-mt" stops={[[0, '#1f7a7a'], [0.4, '#9fd6a0'], [0.7, '#fff0b0']]} /><Glow id="st-mg" color="#d9ff7a" /><Glow id="st-ms" color="#fffbc4" /></defs>
      <rect width="400" height="720" fill="url(#st-mt)" /><circle cx="200" cy="210" r="210" fill="url(#st-ms)" className="film-glow" />
      <g stroke="#fffbd0" strokeWidth="16" opacity="0.18">{range(12).map((i) => <path key={i} transform={`rotate(${i * 30} 200 210)`} d="M200 150V-260" />)}</g>
      <g className="film-drift"><Cloud x={20} y={110} s={1.3} o={0.75} /><Cloud x={258} y={148} s={1.1} o={0.65} /></g>
      {/* Tan Vien ba dinh, dinh giua xoe nhu tan */}
      <path d="M-10 420q40-60 70-118 20-24 40 6l26 30q26-96 40-134-10-16 12-20h44q22 4 12 20 16 50 40 134l28-34q20-26 40 2 30 56 70 114v60H-10Z" fill="#6fae94" /><path d="M176 184h48q22 4 12 20-34-16-72 0-10-16 12-20Z" fill="#fffbe6" opacity="0.8" /><Mist y={318} o={0.55} /><Birds stroke="#1f5a50" />
      <path d="M-10 420q100-70 210-20 110-46 210 6v100H-10Z" fill="#4f9f6e" />
      <WalkingMount x={74} y={346} s={0.78} c={['#5fc07a', '#2f7f5a', '#1c5a44']} wait={0} /><WalkingMount x={320} y={330} s={0.88} c={['#58b48a', '#2a7466', '#175048']} wait={3} /><WalkingMount x={204} y={448} s={0.98} c={['#8fd46a', '#3f9450', '#22683c']} wait={5} />
      {/* Vong phep */}
      <g fill="none" stroke="#eaff9a" strokeLinecap="round" className="film-shimmer"><path d="M20 470q180 60 360-14" strokeWidth="5" opacity="0.7" /><path d="M50 250Q200 330 356 232" strokeWidth="3.5" opacity="0.7" strokeDasharray="30 10 4 10" /></g>
      <path d="M0 500q200-40 400 0v222H0Z" fill="#2f7a4c" /><path d="M0 560q200-30 400 10v150H0Z" fill="#1d5538" />{range(14).map((i) => <path key={i} transform={`translate(${12 + i * 30} ${532 + (i % 3) * 12}) scale(${1 + (i % 3) * 0.2})`} d="M-12 0L0-34 12 0Z" fill="#1d5538" />)}
      <g fill="#f6ffb0">{range(18).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.7}s` }} cx={(i * 71) % 400} cy={240 + ((i * 53) % 280)} r={1.8 + (i % 3)} />)}</g>
    </>
  )
}

// Ngon song lon cuon ngon, bot trang; quay mat sang trai, flip de quay sang phai
function BigWave({ x, y, s = 1, flip, c = ['#1f7f9f', '#0f3f72'], id, wait = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <defs><Grad id={id} stops={[[0, c[0]], [1, c[1]]]} /></defs>
      <g className="film-sway" style={{ transformOrigin: '60px 260px', animationDelay: `${-wait}s` }}>
        <path d="M260 280Q250 60 130-10 40-54-40 0q-46 34-38 84 6 30 34 26-14-30 12-54 40-26 76 14 40 60-60 210Z" fill={`url(#${id})`} />
        <g fill="none" stroke="#a9ecf2" strokeLinecap="round" opacity="0.75"><path d="M224 270Q210 90 110 30 50 0-4 26" strokeWidth="6" /><path d="M184 272Q180 130 104 66 60 34 20 46" strokeWidth="5" /><path d="M140 274Q156 170 104 104" strokeWidth="5" /><path d="M96 274Q130 210 110 150" strokeWidth="4" /></g>
        <g fill="#f2ffff">{[[-40, 4, 17], [-14, -14, 17], [16, -28, 16], [50, -34, 15], [84, -30, 13], [114, -18, 11], [-62, 28, 17], [-76, 56, 15], [-74, 82, 13], [-60, 102, 10], [-44, 112, 7], [-30, 14, 10], [0, 0, 9], [34, -14, 10], [68, -18, 8], [-52, 48, 10], [-58, 74, 9], [-26, -26, 8], [34, -48, 8], [-78, 34, 8], [-90, 72, 7]].map(([a, b, r]) => <circle key={`${a}${b}`} cx={a} cy={b} r={r} />)}</g><g fill="#fff" className="film-steam">{[[-96, 60, 5], [-90, 96, 7], [-70, 128, 5], [-104, 26, 4], [-60, -10, 5], [-46, 136, 4]].map(([a, b, r]) => <circle key={a} cx={a} cy={b} r={r} />)}</g>
      </g>
    </g>
  )
}
const Sea = ({ y, fill, foam = '#cfeef5', wait = 0, a = 22 }) => {
  const d = `M-40 ${y}${range(9).map((i) => `q${26 + (i % 2) * 6} ${a} 54 ${i % 2 ? 5 : -5}`).join('')}`
  return <g className="film-shimmer" style={{ animationDelay: `${-wait}s` }}><path d={`${d}V730H-40Z`} fill={fill} /><path d={d} fill="none" stroke={foam} strokeWidth="4" strokeLinejoin="round" opacity="0.75" /><path d={d} transform="translate(12 16)" fill="none" stroke={foam} strokeWidth="2.5" strokeDasharray="30 24" strokeLinecap="round" opacity="0.4" /></g>
}
// Rong nuoc kieu rong thoi Ly: than uon nhieu khuc, bom bay
function WaterDragon({ x, y, s = 1, flip, body = 'url(#st-drg)' }) {
  const d = 'M210 330C330 300 330 220 240 210S120 160 190 110 300 40 210 10 96 6 74 40'
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><g className="film-boat" style={{ animationDuration: '8s' }}>
      <path d={d} fill="none" stroke="#dffcff" strokeWidth="52" strokeLinecap="round" opacity="0.35" /><path d={d} fill="none" stroke="#fff" strokeWidth="58" strokeDasharray="4 16" opacity="0.5" /><path d={d} fill="none" stroke={body} strokeWidth="42" strokeLinecap="round" /><path d={d} fill="none" stroke="#c9fbff" strokeWidth="30" strokeDasharray="3 11" opacity="0.55" /><path d={d} fill="none" stroke="#effeff" strokeWidth="8" opacity="0.65" transform="translate(5 9)" />
      <g className="film-sway" style={{ transformOrigin: '76px 40px' }} fill="none" stroke="#dffcff" strokeWidth="9" strokeLinecap="round"><path d="M90 14q30-30 62-22M98 30q40-16 70-2M92 52q36 8 60 34" /><path d="M82 6q14-34 40-44M66 2Q64-34 82-50" stroke="#ffe08a" strokeWidth="8" /></g>
      <path d="M104 6Q78-20 44 0 20 6-6 18q-18 4-12 18 6 8 24 6l24 2-34 12q-4 12 12 16 40 6 72-10 30-20 24-56Z" fill="#2f93b8" stroke="#dffcff" strokeWidth="4" strokeLinejoin="round" /><path d="M12 42l34 0-36 14Z" fill="#7d2340" /><path d="M10 40l6 9 6-9 6 8 6-8" fill="#fff" /><circle cx="60" cy="18" r="10" fill="#fff6b0" className="film-glow" /><circle cx="57" cy="19" r="4.5" fill="#7a1c2c" /><path d="M42 6l30 2" stroke="#0f3f72" strokeWidth="6" strokeLinecap="round" /><path d="M-6 24q-34-14-46 12M0 30q-30 10-30 36" fill="none" stroke="#dffcff" strokeWidth="4.5" strokeLinecap="round" /><circle cx="-6" cy="24" r="3" fill="#0f3f72" />
    </g></g>
  )
}
const Bolt = ({ x, y, s = 1, wait = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g className="film-flash" style={{ animationDelay: `${-wait}s`, animationDuration: '3.6s' }}><path d="M20 0L-14 74H6L-24 148 40 58H16L48 0Z" fill="#fff8c8" /></g><path d="M20 0L-14 74H6L-24 148 40 58H16L48 0Z" fill="#fff3a0" opacity="0.5" className="film-twinkle" style={{ animationDelay: `${-wait}s` }} /></g>
const Puffs = ({ y, fill, r, wait }) => <g className="film-drift" style={{ animationDelay: `${-wait}s` }} fill={fill}><rect x="-80" y="-10" width="540" height={y + 6} />{range(9).map((i) => <ellipse key={i} cx={-70 + i * 62} cy={y + ((i * 37) % 26) - 8} rx={r + ((i * 13) % 16)} ry={r * 0.62 + ((i * 7) % 12)} />)}</g>
const DarkClouds = ({ a, b }) => <><Puffs y={128} fill={b} r={50} wait={7} /><Puffs y={76} fill={a} r={46} wait={0} /></>

function Storm() {
  return (
    <>
      <defs><Grad id="st-sts" stops={[[0, '#0a1a38'], [0.45, '#1c5570'], [0.75, '#6fb8a8']]} /><Glow id="st-stg" color="#b8fff0" /><Grad id="st-drg" stops={[[0, '#7fe3ee'], [1, '#1c5fa0']]} /></defs>
      <rect width="400" height="720" fill="url(#st-sts)" /><circle cx="200" cy="330" r="200" fill="url(#st-stg)" opacity="0.7" className="film-glow" />
      {/* Voi rong */}
      <g className="film-sway" style={{ transformOrigin: '330px 440px' }}><path d="M270 120q110 26 120 0-10 50-40 90 16 60-12 100 10 50-6 100h-16q-10-60 4-100-20-60 0-100-40-40-50-90Z" fill="#cfeff0" opacity="0.45" /><path d="M286 150q50 20 88-4M300 190q30 14 60-6M314 240q20 10 34-4M314 290q14 8 26-4M314 340q12 8 22-4" stroke="#fff" strokeWidth="5" fill="none" opacity="0.7" strokeLinecap="round" /></g>
      <Bolt x={70} y={130} s={1.35} /><Bolt x={262} y={140} s={1.1} wait={2} /><DarkClouds a="#0f2444" b="#1f4260" />
      <WaterDragon x={44} y={166} s={0.86} /><Sea y={420} fill="#1f6f8a" wait={2} a={18} />
      <BigWave id="st-w1" x={330} y={330} s={0.85} c={['#2f9fb0', '#12557f']} wait={1} />
      <Sea y={492} fill="#165a80" wait={4} a={22} /><BigWave id="st-w2" x={60} y={424} s={0.72} flip c={['#2a8fae', '#0f3f72']} wait={3} /><Sea y={556} fill="#0f3a66" wait={1} a={20} />
      <Rain x={0} y={0} w={430} h={620} n={46} /><rect className="film-flash" width="400" height="720" fill="#eaffff" opacity="0" />
    </>
  )
}

const Fish = ({ x, y, s = 1, c, wait = 0 }) => <g className="film-boat" style={{ animationDelay: `${-wait}s`, animationDuration: '7s' }}><g transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}><path d="M-24 0q22-26 50-2l18-14q-4 16 0 32l-18-14Q-2 26-24 0Z" fill={c} /><path d="M2-12q10 12 0 24M12-9q8 9 0 18" stroke="#fff" strokeWidth="4" fill="none" opacity="0.8" /><circle cx="-12" cy="-3" r="3.4" fill="#1a1a2e" /></g></g>
const Coral = ({ x, y, s = 1, c, wait = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g className="film-sway" style={{ transformOrigin: '0px 0px', animationDelay: `${-wait}s` }} fill="none" stroke={c} strokeWidth="13" strokeLinecap="round"><path d="M0 0V-96M0-34q-32-6-34-46M0-54q32-4 32-46M-33-66q-16-10-14-28M32-86q18-6 18-24" /></g></g>
function Deep() {
  return (
    <>
      <defs><Grad id="st-dp" stops={[[0, '#4fe0d8'], [0.35, '#1c8fb8'], [1, '#132a68']]} /><Glow id="st-dpg" color="#fff6c0" /><Grad id="st-dpr" stops={[[0, '#ff9fb0'], [1, '#a03a86']]} /></defs>
      <rect width="400" height="720" fill="url(#st-dp)" /><g className="film-glow" fill="#eaffff" opacity="0.22"><path d="M60 0h50L20 520h-90ZM170 0h44l-20 520h-90ZM280 0h60l120 520H330Z" /></g>
      <path d="M-10 420q50-90 110-60 60-70 120-20 60-60 200 60v120H-10Z" fill="#1a6a9a" opacity="0.8" />
      {/* Cung dien vo oc */}
      <circle cx="200" cy="270" r="180" fill="url(#st-dpg)" opacity="0.55" className="film-glow" />
      <g><path d="M92 470V330h216v140Z" fill="#8a4f9f" />{[92, 146, 200, 254, 308].map((x) => <path key={x} d={`M${x} 330v140`} stroke="#ffd2e0" strokeWidth="13" />)}<path d="M176 470v-74q24-34 48 0v74Z" fill="#fff2b8" className="film-glow" /><path d="M66 340q10-80 134-84 124 4 134 84-34-14-54 0-26-14-54 0-26-14-52 0-26-14-54 0-24-14-54 0Z" fill="url(#st-dpr)" /><path d="M200 258v76M150 264l-26 70M250 264l26 70M108 286l-28 46M292 286l28 46" stroke="#ffe0ea" strokeWidth="4" /><path d="M140 262q6-58 60-60 54 2 60 60-30-10-60 0-30-10-60 0Z" fill="url(#st-dpr)" /><path d="M200 204v54M170 212l-12 44M230 212l12 44" stroke="#ffe0ea" strokeWidth="4" /><circle cx="200" cy="184" r="20" fill="#fffbe8" /><circle cx="194" cy="178" r="6" fill="#fff" />
        {[74, 326].map((x) => <g key={x}><path d={`M${x - 18} 470q-6-90 18-170 24 80 18 170Z`} fill="#c25a96" /><path d={`M${x - 15} 420q15 10 30 0M${x - 13} 384q13 8 26 0M${x - 9} 350q9 6 18 0`} stroke="#ffe0ea" strokeWidth="5" fill="none" /></g>)}</g>
      <Fish x={90} y={170} c="#ffb03a" /><Fish x={130} y={204} s={0.7} c="#ffd25a" wait={1} /><Fish x={60} y={222} s={0.6} c="#ff8a4a" wait={2} /><Fish x={300} y={130} s={-1.2} c="#ff6b7d" wait={3} /><Fish x={330} y={226} s={-0.7} c="#7ff0d0" wait={4} />
      {/* Sua */}
      <g className="film-breathe"><g transform="translate(262 196)"><path d="M-24 0q0-30 24-30t24 30q-8 8-16 0-8 8-16 0-8 8-16 0Z" fill="#f3c6ff" opacity="0.85" /><path d="M-14 4q-8 18 2 34M0 4q8 20 0 40M14 4q8 18-2 34" stroke="#f3c6ff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" /></g></g>
      <path d="M0 480q100-34 200-10t200-14v270H0Z" fill="#23407f" /><Coral x={40} y={520} s={1.4} c="#ff6b7d" /><Coral x={352} y={516} s={1.25} c="#ffb04a" wait={2} /><Coral x={96} y={536} s={0.8} c="#c77bff" wait={1} /><Coral x={300} y={536} s={0.8} c="#4fe0b8" wait={3} />
      {[14, 384].map((x) => <path key={x} className="film-sway" style={{ transformOrigin: `${x}px 540px` }} d={`M${x} 540q-22-60 0-120t0-120 0-90`} stroke="#2fae8a" strokeWidth="13" fill="none" strokeLinecap="round" />)}
      <g fill="none" stroke="#eaffff" strokeWidth="2.6">{range(18).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.6}s` }} cx={20 + ((i * 67) % 370)} cy={130 + ((i * 59) % 360)} r={3 + (i % 4) * 1.8} />)}</g>
    </>
  )
}

const BigTree = ({ x, s = 1, flip, fill, moss }) => <g transform={`translate(${x} 0) scale(${flip ? -s : s} ${s})`}><path d="M-60 0h84q-14 120 4 240-6 130 34 220 14 44 50 60V730H-70Z" fill={fill} /><path d="M10 130q60-14 96-70M16 220q46-6 74-40" stroke={fill} strokeWidth="22" fill="none" strokeLinecap="round" /><path d="M14 60q-8 90 4 180M-20 40q-6 180 10 330M20 330q8 70 30 120" stroke={moss} strokeWidth="6" fill="none" opacity="0.6" strokeLinecap="round" />{[[60, 126], [92, 84], [48, 214]].map(([a, b], i) => <path key={a} className="film-sway" style={{ transformOrigin: `${a}px ${b}px`, animationDelay: `${-i}s` }} d={`M${a} ${b}q10 40-2 ${70 + i * 18}`} stroke={moss} strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="10 5" />)}</g>
function Forest() {
  return (
    <>
      <defs><Grad id="st-fo" stops={[[0, '#0c1440'], [0.5, '#24508a'], [0.75, '#5fb0a0']]} /><Glow id="st-fom" color="#e8fff0" /><Glow id="st-fog" color="#7ffff0" /></defs>
      <rect width="400" height="720" fill="url(#st-fo)" /><Stars /><Moon x={206} y={176} r={56} id="st-fom" />
      <g className="film-drift"><Cloud x={60} y={226} s={1.2} fill="#8fb8d8" o={0.35} /><Cloud x={236} y={134} fill="#8fb8d8" o={0.3} /></g>
      <path d="M-10 380l60-90 50 40 70-110 60 90 60-50 60 60 60-30v160H-10Z" fill="#234a80" /><Mist y={372} fill="#a8f0e0" o={0.3} />
      {range(12).map((i) => <path key={i} transform={`translate(${10 + i * 35} ${440 + (i % 2) * 12}) scale(${1 + (i % 3) * 0.24})`} d="M-22 0L-8-36h-8L0-84 16-36H8L22 0Z" fill={i % 2 ? '#1c4a66' : '#1a3f60'} />)}
      {/* Bong voi va ngua tren doi */}
      <g fill="#12304e" transform="translate(132 410)"><path d="M0 0v-30q4-24 34-24h20q8-16 26-12 20 4 20 26-2 20 6 32-12 4-16-10-2-10-6-14-6 6-14 6V0H58v-20H20V0Z" /></g><path d="M0 424q110-30 210-4t190-10v320H0Z" fill="#143a50" />
      <path d="M150 720q30-120 60-160t-10-84q-6-30 26-50h10q-20 30-8 54 34 40 40 90 10 80 90 150Z" fill="#6fd8e0" opacity="0.7" /><g className="film-shimmer" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7"><path d="M214 470h14M212 510h26M218 548h34" /></g>
      <BigTree x={24} s={1} fill="#0c2338" moss="#2f8f78" /><BigTree x={382} s={1.05} flip fill="#0a1e34" moss="#2a7f78" />
      <g fill="#0c2338"><path d="M-20 60q60-40 120 0t120-10 100 10 100-10V0H-20Z" /></g><g fill="#123a48"><path d="M-20 44q50-24 110 0t110-14 120 14 100-14V0H-20Z" /></g>
      {/* Nam phat sang */}
      {[[66, 516, 1.3], [92, 530, 0.8], [330, 512, 1.2], [304, 530, 0.85], [44, 536, 0.8]].map(([x, y, s], i) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><circle cy="-16" r="42" fill="url(#st-fog)" opacity="0.6" className="film-glow" style={{ animationDelay: `${-i}s` }} /><path d="M-5 0v-18H5V0Z" fill="#dffcf0" /><path d="M-22-16q4-24 22-24t22 24q-22 8-44 0Z" fill={i % 2 ? '#ff8fd0' : '#5ff0e0'} /><g fill="#fff"><circle cx="-8" cy="-26" r="3" /><circle cx="7" cy="-30" r="3.6" /></g></g>)}
      <g fill="#fff59a">{range(24).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.5}s` }} cx={30 + ((i * 73) % 340)} cy={220 + ((i * 47) % 300)} r={1.8 + (i % 3) * 0.9} />)}</g>
      <g fill="#ffe08a" className="film-blink"><circle cx="62" cy="300" r="4.5" /><circle cx="76" cy="300" r="4.5" /></g>
    </>
  )
}

// Doan ruoc di tren duong nui, ve bong mau nho
const Walker = ({ x, y, c, hat }) => <g transform={`translate(${x} ${y})`}><path d="M-7 0q0-22 7-22t7 22Z" fill={c} /><circle cy="-27" r="5.5" fill="#f3cfa8" />{hat ? <path d="M-11-29L0-39 11-29Z" fill="#ffe9a8" /> : <path d="M-5-30l-4-12 7 6 2-10 3 10 6-6-3 12Z" fill="#e2473a" />}</g>
function Dawn() {
  return (
    <>
      <defs><Grad id="st-dw" stops={[[0, '#6a5ac0'], [0.3, '#ff9fae'], [0.6, '#ffe2a0']]} /><Glow id="st-dws" color="#fff6c4" /><Grad id="st-dwp" stops={[[0, '#ffe9b8'], [1, '#e8a86a']]} /></defs>
      <rect width="400" height="720" fill="url(#st-dw)" /><circle cx="200" cy="260" r="220" fill="url(#st-dws)" className="film-glow" /><g stroke="#fff3c0" strokeWidth="18" opacity="0.2">{range(14).map((i) => <path key={i} transform={`rotate(${i * 25.7} 200 260)`} d="M200 190V-240" />)}</g><Drum x={200} y={260} r={62} base="#ffc65a" line="#fff6d0" />
      <g className="film-drift"><Cloud x={10} y={140} s={1.4} fill="#ffd9d0" /><Cloud x={250} y={112} s={1.2} fill="#ffe6d6" /><Cloud x={300} y={220} s={0.8} fill="#fff0dc" /></g><Birds stroke="#8a3a5c" />
      <path d="M-10 340l70-100 50 60 40 30h100l60-50 50-60 70 90v140H-10Z" fill="#c98ab8" /><Mist y={336} o={0.7} /><path d="M-10 400q80-90 160-40 80 40 130-14 60-40 140 20v140H-10Z" fill="#8f6fae" /><Mist y={404} o={0.6} />
      <path d="M-10 450q110-60 220-20 110-30 210 6v300H-10Z" fill="#4f9f74" /><path d="M400 392Q240 400 150 424T60 470q20 30 150 40t200 60v70Q300 570 160 546T6 470q10-50 130-74t264-28Z" fill="url(#st-dwp)" />
      {/* Voi, kieu, ngua, ga va dan ruoc */}
      <g className="film-boat" style={{ animationDuration: '14s' }}>
        <g transform="translate(76 450)"><path d="M0 0v-26q2-22 30-22h14q6-14 22-11 18 4 17 24 0 16 7 26-10 4-14-8l-4-12q-5 5-12 5V0H48v-16H16V0Z" fill="#7a88a8" /><path d="M10-46h34v16H10Z" fill="#d8413a" /><path d="M8-50q19-34 38 0Z" fill="#ffd25a" /><path d="M74-30q14 8 22 4M72-26q12 12 20 10" stroke="#fff8e6" strokeWidth="3" fill="none" /></g>
        <g transform="translate(204 424)"><path d="M-34-14h68" stroke="#7a3a20" strokeWidth="5" strokeLinecap="round" /><path d="M-18-8v-28h36v28Z" fill="#d8413a" /><path d="M-26-34q26-34 52 0Z" fill="#ffd25a" /><path d="M-9-10v-18q9-10 18 0v18Z" fill="#fff0c8" /></g><Walker x={168} y={428} c="#2f9a86" /><Walker x={242} y={420} c="#f2933f" />
        <g transform="translate(268 414)"><path d="M0 0v-20q14-8 30-4l10-22 14 4 4 10-12 4-6 16V0h-5v-12H6V0Z" fill="#fff4ea" /><path d="M30-24l10-22 4-4-4 26-6 8Z" fill="#e2473a" /><path d="M0-20q-12 4-10 18" stroke="#e2473a" strokeWidth="4" fill="none" /></g>
        <Walker x={340} y={404} c="#c9362e" hat /><Walker x={364} y={402} c="#4f7fc0" hat />
        {[[150, 430, '#e2473a'], [254, 418, '#2f9a86'], [330, 404, '#f2933f']].map(([x, y, f]) => <g key={x}><path d={`M${x} ${y}v-66`} stroke="#5b2c1c" strokeWidth="3" /><path className="film-sway" style={{ transformOrigin: `${x}px ${y - 66}px` }} d={`M${x} ${y - 66}q14-6 30 2l-8 10 8 10q-16-6-30 0Z`} fill={f} /></g>)}
      </g>
      <Banner x={24} y={330} h={200} fill="#d8413a" /><Banner x={338} y={322} h={200} fill="#c2457a" wait={2} />
      <path d="M0 600q200-50 400 0v120H0Z" fill="#2f7a5a" />{range(18).map((i) => <circle key={i} cx={(i * 71) % 400} cy={520 + ((i * 31) % 90)} r={3 + (i % 3)} fill={['#ffd0dc', '#fff3b0', '#fff'][i % 3]} />)}<Petals fill="#ff9fb4" n={16} />
    </>
  )
}

function Battle() {
  return (
    <>
      <defs><Grad id="st-bt" stops={[[0, '#1a0f3c'], [0.4, '#7a2456'], [0.7, '#ff9a4a']]} /><Glow id="st-btg" color="#fff0a0" /><Glow id="st-btm" color="#c9ff7a" /><Grad id="st-btr" stops={[[0, '#a8e070'], [0.4, '#3f8f5a'], [1, '#163f3c']]} /><Grad id="st-drg" stops={[[0, '#7fe3ee'], [1, '#1c5fa0']]} /></defs>
      <rect width="400" height="720" fill="url(#st-bt)" /><circle cx="196" cy="300" r="190" fill="url(#st-btg)" className="film-glow" />
      <Bolt x={184} y={110} s={1.4} /><Bolt x={330} y={130} wait={1.7} /><Bolt x={36} y={120} wait={2.8} /><DarkClouds a="#241046" b="#4a1c56" />
      {/* Nui moc cao, chan nui phat sang */}
      <circle cx="80" cy="360" r="190" fill="url(#st-btm)" opacity="0.65" className="film-glow" /><g className="film-breathe"><path d="M-30 560V330l30-70 16 20 34-116 18 14 22-62 26 66 14-12 30 110 20-10 24 80 20 60 10 170Z" fill="url(#st-btr)" /><path d="M50 164l18 14 22-62 6 90-20 60 10 120-40 160H-30V330l30-70 16 20Z" fill="#0f3a34" opacity="0.4" /><path d="M66 180l24-64 26 66-12 18-12-14-12 18Z" fill="#fffbe0" /><g stroke="#e6ff9a" strokeWidth="4" fill="none" strokeLinecap="round" className="film-glow"><path d="M34 260l14 40-10 50 18 60M122 220l-10 50 20 50-8 70M168 330l-16 40 12 50" /></g>
        {[[18, 330], [58, 350], [100, 320], [146, 360], [78, 400], [30, 420], [128, 430]].map(([x, y]) => <path key={x} d={`M${x - 12} ${y}l12-34 12 34Z`} fill="#0f3a34" />)}</g>
      <Sea y={430} fill="#1f5f96" wait={2} a={20} />
      <WaterDragon x={156} y={196} s={0.82} /><BigWave id="st-b1" x={336} y={316} s={0.95} c={['#3fb0c9', '#12408a']} wait={2} />
      {/* Da va nuoc va nhau */}
      <g fill="#fff" className="film-burst" style={{ transformOrigin: '196px 330px' }}>{range(16).map((i) => <circle key={i} cx={196 + Math.cos(i * 0.4) * (40 + (i % 3) * 18)} cy={330 + Math.sin(i * 0.4) * (40 + (i % 3) * 18)} r={3 + (i % 4)} />)}</g>
      <g fill="#6a5a4a" stroke="#d9ff8a" strokeWidth="2.5">{[[150, 236, 15], [206, 268, 11], [178, 304, 18], [232, 190, 9], [128, 182, 9]].map(([x, y, r], i) => <path key={x} className="film-mote" style={{ animationDuration: '4s', animationDelay: `${-i * 0.8}s` }} d={`M${x} ${y}l${r}-${r} ${r} ${r * 0.5}-${r * 0.3} ${r}-${r} ${r * 0.4}Z`} />)}</g>
      <Sea y={500} fill="#164a80" wait={4} a={16} /><BigWave id="st-b2" x={352} y={440} s={0.62} c={['#2f8fbc', '#0f2f6a']} wait={1} /><Sea y={556} fill="#0f2f62" wait={1} a={20} />
      <Rain x={0} y={0} w={430} h={620} n={36} /><g fill="#ffd27a">{range(16).map((i) => <circle key={i} className="film-mote" style={{ animationDelay: `${-i * 0.6}s` }} cx={(i * 67) % 400} cy={200 + ((i * 53) % 280)} r={1.6 + (i % 3)} />)}</g><rect className="film-flash" width="400" height="720" fill="#fff" opacity="0" />
    </>
  )
}

const Hut = ({ x, y, s = 1, night }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-52 0v-46h104V0Z" fill={night ? '#6a4a4a' : '#e8c890'} /><path d="M-12 0v-34h24V0Z" fill="#6b3a24" /><rect x="24" y="-34" width="18" height="16" fill="#ffd98a" className="film-glow" /><rect x="-42" y="-34" width="18" height="16" fill="#ffd98a" className="film-glow" /><path d="M-72-40q14-50 40-60h64q26 10 40 60-72-14-144 0Z" fill={night ? '#6a5240' : '#c9953f'} /><path d="M-60-50q60-12 120 0M-48-72q48-10 96 0M-20-98l-14 50M20-98l14 50M0-98v48" stroke={night ? '#4a3628' : '#96662a'} strokeWidth="2.6" fill="none" /></g>
const BambooClump = ({ x, night, flip }) => <g transform={`translate(${x} 0) scale(${flip ? -1 : 1} 1)`}>{range(5).map((i) => <g key={i} className="film-sway" style={{ transformOrigin: `${i * 13}px 520px`, animationDelay: `${-i * 0.7}s` }}><path d={`M${i * 13} 520Q${i * 14 - 6} 300 ${i * 26} ${150 + i * 22}`} stroke={night ? ['#1d4a48', '#235a50'][i % 2] : ['#4f9a4a', '#6fb558'][i % 2]} strokeWidth="9" fill="none" />{range(6).map((k) => <path key={k} d={`M${i * 15} ${180 + i * 20 + k * 40}q30-12 46 8-26 4-46-8Z`} fill={night ? '#1f5a50' : '#7fc460'} />)}</g>)}</g>
function Village({ night }) {
  const c = night ? ['#101638', '#2b3f70', '#7a5a78', '#24386a', '#1f4a58', '#2a5068'] : ['#5fb8ea', '#cfeef2', '#fff2c8', '#9fcfd0', '#7fc47f', '#a8d860']
  return (
    <>
      <defs><Grad id={`st-vl${night ? 'n' : ''}`} stops={[[0, c[0]], [0.45, c[1]], [0.7, c[2]]]} /><Glow id="st-vlg" color="#fff6c4" /><Glow id="st-vlf" color="#ffb04a" /></defs>
      <rect width="400" height="720" fill={`url(#st-vl${night ? 'n' : ''})`} />
      {night ? <DarkClouds a="#141c40" b="#2a3560" /> : <><circle cx="96" cy="136" r="110" fill="url(#st-vlg)" className="film-glow" /><circle cx="96" cy="136" r="26" fill="#fff8d8" />
        {/* Cau vong sau mua */}
        <g fill="none" strokeWidth="9" opacity="0.6">{['#ff7a7a', '#ffb45a', '#ffe66a', '#7fd88a', '#6fb8f0', '#b08af0'].map((f, i) => <path key={f} d={`M${60 + i * 9} 380a${150 - i * 9} ${190 - i * 9} 0 0 1 ${300 - i * 18} 0`} stroke={f} />)}</g>
        <g className="film-drift"><Cloud x={150} y={130} s={1.1} /><Cloud x={286} y={196} s={0.9} o={0.7} /></g><Birds />
        <g className="film-sway" style={{ transformOrigin: '250px 420px' }}><path d="M250 420Q300 260 316 150" stroke="#fff" strokeWidth="1.4" fill="none" /><path d="M316 118l22 30-22 34-22-34Z" fill="#e2473a" /><path d="M316 118v64M294 148h44" stroke="#ffe08a" strokeWidth="3" /><path d="M316 182q12 16 0 30t2 26" stroke="#ffd25a" strokeWidth="4" fill="none" /></g></>}
      <path d="M-10 380l40-70 34 16 40-96 20-16h36l20 16 36 90 40-40 40 50 40-30 90 80v80H-10Z" fill={c[3]} /><Mist y={360} o={night ? 0.12 : 0.6} /><path d="M-10 400q100-50 200-10 110-40 220 10v90H-10Z" fill={c[4]} />
      <Palm x={286} y={432} h={150} s={0.8} leaf={night ? '#1f5a50' : '#4fa55a'} /><Palm x={306} y={436} h={120} s={-0.8} wait={2} leaf={night ? '#1f5a50' : '#5fb560'} /><Hut x={236} y={438} s={0.85} night={night} /><Hut x={128} y={432} s={0.7} night={night} /><Hut x={334} y={452} night={night} s={0.95} />
      {night ? (
        <>
          <Sea y={452} fill="#1c4f7a" wait={1} a={16} /><BigWave id="st-v1" x={350} y={372} s={0.5} c={['#3f93b0', '#163f70']} />
          {/* De dat va dan lang cam duoc */}
          <path d="M-10 540l40-52h330l50 52v190H-10Z" fill="#6a4430" /><path d="M30 488h330" stroke="#a5714a" strokeWidth="9" strokeLinecap="round" />{range(26).map((i) => <ellipse key={i} cx={20 + ((i * 29) % 370)} cy={504 + (i % 3) * 16} rx="17" ry="9" fill={i % 2 ? '#8a5c3e' : '#7a4f36'} stroke="#4a2c20" strokeWidth="2" />)}
          {[[60, '#8a5a3c'], [112, '#2f6f5a'], [164, '#7a3a4a'], [222, '#8a5a3c'], [276, '#3f5a8a'], [330, '#7a5a2c']].map(([x, f], i) => <g key={x}><g transform={`translate(${x} 488) scale(1.5)`}><Walker x={0} y={0} c={f} hat /></g>{i % 2 ? <><path d={`M${x - 22} 456h44`} stroke="#c9954a" strokeWidth="4" strokeLinecap="round" /><path d={`M${x - 28} 474l6-18 6 18ZM${x + 16} 474l6-18 6 18Z`} fill="#a5714a" /></> : <><circle cx={x + 18} cy="426" r="40" fill="url(#st-vlf)" className="film-glow" style={{ animationDelay: `${-i}s` }} /><path d={`M${x + 16} 470l2-36`} stroke="#5b2c1c" strokeWidth="5" /><path d={`M${x + 18} 408q12 16 5 28h-10q-7-12 5-28Z`} fill="#ff9a3a" /><path d={`M${x + 18} 420q5 8 2 16h-4q-3-8 2-16Z`} fill="#fff0a0" /></>}</g>)}
          <Rain x={0} y={0} w={430} h={560} n={40} />
        </>
      ) : (
        <>
          {/* Ruong bac thang, trau, dong nuoc hien hoa */}
          {[['#c9e06a', 452], ['#a5d052', 482], ['#84bf4c', 516], ['#62a848', 556]].map(([f, y], i) => <g key={y}><path d={`M-10 ${y}q100-${24 - i * 3} 210 0t210-6V730H-10Z`} fill={f} /><path d={`M-10 ${y + 6}q100-${24 - i * 3} 210 0t210-6`} stroke="#f2ffc4" strokeWidth="4" fill="none" opacity="0.8" /></g>)}
          <path d="M-10 500q90 20 170 0t240 26v26q-150-40-240-20T-10 528Z" fill="#7fd0ea" /><g className="film-shimmer" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8"><path d="M40 516h34M180 512h40M300 524h36" /></g>
          <g transform="translate(186 480)" fill="#5a5666"><path d="M-30 0v-16q0-18 24-18h26q8-8 20-4l10 8-6 10-14 2-2 18h-7v-12h-38V0h-6l-2-10Z" /><path d="M32-36q-4-14-18-14M44-36q6-12 18-10" stroke="#3a3644" strokeWidth="5" fill="none" strokeLinecap="round" /><g transform="translate(-2 -32) scale(.9)"><Walker x={0} y={0} c="#e2703a" hat /></g></g>
          {range(16).map((i) => <circle key={i} cx={(i * 71) % 400} cy={560 + ((i * 31) % 60)} r={3 + (i % 3)} fill={['#ffd0dc', '#fff3b0', '#fff'][i % 3]} />)}<Petals fill="#fff0a8" n={8} />
        </>
      )}
      <BambooClump x={-14} night={night} /><BambooClump x={414} flip night={night} />
    </>
  )
}

export const scenes = { 'st-palace': Palace, 'st-mount': Mount, 'st-storm': Storm, 'st-deep': Deep, 'st-forest': Forest, 'st-dawn': Dawn, 'st-battle': Battle, 'st-village': Village }
