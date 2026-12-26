// Do vat cam tren tay trong phim bo, khung 240x200, hien to giua man.
const range5 = [0, 1, 2, 3, 4]
const Paper = ({ x = 0, w = 240, children }) => <g transform={`translate(${x} 0)`}><rect x="6" y="10" width={w - 12} height="180" rx="4" fill="#f3e2bd" /><rect x="13" y="17" width={w - 26} height="166" rx="3" fill="none" stroke="#c89d62" strokeWidth="2" />{children}</g>

function MapArt({ half }) {
  return (
    <g>
      <defs><clipPath id="p-half"><path d="M0 0h118l-9 24 13 26-12 28 11 26-13 28 12 28-10 40H0Z" /></clipPath></defs>
      <g clipPath={half ? 'url(#p-half)' : undefined}>
        <Paper>
          <path d="M20 150q40-30 70-8t60-20 70 0" fill="none" stroke="#6fa9c0" strokeWidth="9" opacity="0.8" />
          <path d="M34 92l24-40 20 30 16-22 26 40Z" fill="#a9b88a" stroke="#6d7d55" strokeWidth="2.5" /><path d="M150 84l28-46 34 46Z" fill="#8fa678" stroke="#6d7d55" strokeWidth="2.5" />
          <path d="M40 170q30-34 60-30t40-40 42-38" fill="none" stroke="#b5432f" strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" />
          <path d="M168 60l22 12m0-12l-22 12" transform="translate(4 -8)" stroke="#c8281e" strokeWidth="6" strokeLinecap="round" />
          <path d="M84 132q14-16 28 0" fill="none" stroke="#7a5a3c" strokeWidth="5" />
          <text x="66" y="118" fontSize="15" fill="#5b3a22" textAnchor="middle" lang="zh-CN">水乡</text><text x="180" y="112" fontSize="15" fill="#5b3a22" textAnchor="middle" lang="zh-CN">山</text>
          <g transform="translate(34 40)" stroke="#5b3a22" strokeWidth="2" fill="none"><circle r="12" /><path d="M0-16v32M-16 0h32" /></g>
        </Paper>
      </g>
      {half && <path d="M118 0l-9 24 13 26-12 28 11 26-13 28 12 28-10 40" fill="none" stroke="#b78a55" strokeWidth="3" />}
    </g>
  )
}

function Mini({ x, hair, top, bun, hat }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-30 176q-2-56 30-60 32 4 30 60Z" fill={top} /><rect x="-7" y="98" width="14" height="20" fill="#d9ab85" />
      {bun && <path d="M-25 82q-6 40 4 44h42q10-4 4-44Z" fill={hair} />}
      <ellipse cy="84" rx="21" ry="25" fill="#f0cba6" /><path d="M-23 82q-2-32 23-32t23 32q-8-16-14-18-14 8-32 18Z" fill={hair} />{bun && <circle cx="-2" cy="44" r="10" fill={hair} />}
      {hat}
      <path d="M-13 84q5-6 10 0M3 84q5-6 10 0M-7 95q7 7 14 0" fill="none" stroke="#4b2f22" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  )
}
const Photo = () => (
  <g transform="rotate(-4 120 100)"><rect x="22" y="4" width="196" height="194" fill="#f6efdf" /><rect x="34" y="16" width="172" height="164" fill="#c9ab80" /><path d="M34 126q40-50 84-20t88-30v104H34Z" fill="#a88a62" /><g style={{ filter: 'sepia(0.6)' }}><Mini x={88} hair="#4b3527" top="#c98f74" bun /><Mini x={154} hair="#33261e" top="#6f7a68" /></g></g>
)
const Back = ({ all }) => (
  <g transform="rotate(3 120 100)"><rect x="22" y="4" width="196" height="194" fill="#efe3c8" /><g fontSize="31" fill="#3b2a55" textAnchor="middle" lang="zh-CN"><text x="120" y="66">他姓陈。</text>{all && <g className="animate-pop-in"><text x="120" y="126" fill="#c4261d">他不是</text><text x="120" y="168" fill="#c4261d">好人！</text></g>}</g></g>
)
const Today = () => (
  <g transform="rotate(-3 120 100)"><rect x="22" y="4" width="196" height="194" fill="#fff" /><rect x="34" y="16" width="172" height="148" fill="#8fd0f5" />
    <circle cx="180" cy="42" r="13" fill="#fff0a8" /><path d="M44 110h152v54H44Z" fill="#c4392e" /><path d="M34 112q14-4 20-22h132q6 18 20 22Z" fill="#e8a33a" /><path d="M66 84q10-2 14-16h80q4 14 14 16Z" fill="#e8a33a" />{[60, 90, 146, 176].map((x) => <rect key={x} x={x} y="118" width="8" height="46" fill="#7d1f1a" />)}
    <g transform="translate(0 -10)"><Mini x={120} hair="#e9ecef" top="#e0528a" bun hat={<g><rect x="-19" y="76" width="16" height="12" rx="4" fill="#1b1b26" /><rect x="3" y="76" width="16" height="12" rx="4" fill="#1b1b26" /><path d="M-4 80h8" stroke="#1b1b26" strokeWidth="3" /></g>} /><path d="M148 128l16-22" stroke="#e0528a" strokeWidth="11" strokeLinecap="round" /><path d="M164 104l-5-15M165 104l7-13" stroke="#f0cba6" strokeWidth="5" strokeLinecap="round" /></g>
    <path d="M34 164h172v28H34Z" fill="#fff" /><text x="120" y="186" textAnchor="middle" fontSize="16" fill="#c4392e" lang="zh-CN">昨天 · 北京</text></g>
)

const Box = ({ open }) => (
  <g>
    {open && <g className="film-glow"><path d="M40 92L-20-60h280L200 92Z" fill="#ffe08a" opacity="0.5" /></g>}
    {open ? <path d="M30 92L52 34h136l22 58Z" fill="#6e2320" stroke="#f0c25c" strokeWidth="4" /> : <path d="M30 92q0-46 34-46h112q34 0 34 46Z" fill="#a5342e" stroke="#f0c25c" strokeWidth="4" />}
    <rect x="26" y="90" width="188" height="96" rx="8" fill="#8e2a26" stroke="#f0c25c" strokeWidth="4" />
    {open && <g transform="translate(62 66) rotate(-6)"><rect width="104" height="42" fill="#fdf3da" /><path d="M0 0l52 26 52-26" fill="none" stroke="#c89d62" strokeWidth="3" /></g>}
    <path d="M28 96h184v88q0 0-6 0H34q-6 0-6 0Z" fill="#8e2a26" /><g fill="none" stroke="#f0c25c" strokeWidth="3"><path d="M44 172v-20q0-10 10-10M196 172v-20q0-10-10-10M44 112q0 12 12 12M196 112q0 12-12 12" /><circle cx="76" cy="146" r="12" /><circle cx="164" cy="146" r="12" /></g>
    <rect x="98" y={open ? 118 : 84} width="44" height="46" rx="8" fill="#f0c25c" /><path d={`M120 ${open ? 136 : 102}v14`} stroke="#6e2320" strokeWidth="6" strokeLinecap="round" /><circle cx="120" cy={open ? 134 : 100} r="6" fill="#6e2320" />
  </g>
)
const Phone = ({ children, ring }) => <g className={ring ? 'pet-shiver' : ''}><rect x="70" y="0" width="100" height="198" rx="17" fill="#17161f" /><rect x="77" y="9" width="86" height="180" rx="11" fill="#3b2f7a" />{children}</g>
const CallButtons = () => <><circle cx="98" cy="164" r="12" fill="#e5484d" /><circle cx="142" cy="164" r="12" fill="#3dbb6d" /></>
const Name = ({ children }) => <text x="120" y="122" textAnchor="middle" fontSize="20" fill="#fff" lang="zh-CN">{children}</text>

const Glasses = <g fill="none" stroke="#4b3a2c" strokeWidth="2"><circle cx="-8" cy="84" r="8" /><circle cx="8" cy="84" r="8" /></g>
const Family = () => (
  <g transform="rotate(-2 120 100)"><rect x="2" y="4" width="236" height="194" fill="#fff" /><rect x="12" y="14" width="216" height="160" fill="#d9383b" /><circle cx="120" cy="48" r="29" fill="#f0c25c" /><text x="120" y="60" textAnchor="middle" fontSize="33" fill="#c4262e" lang="zh-CN">囍</text>
    <clipPath id="p-fam"><rect x="12" y="14" width="216" height="160" /></clipPath>
    <g clipPath="url(#p-fam)"><g transform="translate(0 14)"><Mini x={42} hair="#1c1822" top="#33354a" /><Mini x={198} hair="#e9ecef" top="#8f4f33" /></g><g transform="translate(0 6)"><Mini x={94} hair="#e9ecef" top="#e8475f" bun /><Mini x={146} hair="#e9ecef" top="#2f6d74" hat={Glasses} /></g><g transform="translate(66 74) scale(0.9)"><Mini x={60} hair="#3a2540" top="#ffc94a" /></g></g></g>
)

const PROPS = {
  family: Family,
  note: () => <Paper x={30} w={180}><g fontSize="22" fill="#c4262e" lang="zh-CN" textAnchor="middle"><text x="60" y="62" transform="rotate(-8 60 62)">八点</text><text x="118" y="92" transform="rotate(6 118 92)">在长城</text><text x="56" y="126" transform="rotate(5 56 126)">见</text><text x="110" y="156" transform="rotate(-5 110 156)">今天晚上</text></g></Paper>,
  paper: () => <Paper x={30} w={180}><path d="M28 52h124M28 82h124M28 112h124M28 142h80" stroke="#d9bd8a" strokeWidth="2" /><path d="M138 158q-20-14-10-26 8-6 10 4 2-10 10-4 10 12-10 26Z" fill="#e8475f" /></Paper>,
  mail: () => <g><rect x="16" y="36" width="208" height="136" rx="6" fill="#efe0bf" stroke="#b78a55" strokeWidth="3" /><path d="M18 40l102 72 102-72" fill="none" stroke="#b78a55" strokeWidth="3" /><circle cx="120" cy="106" r="19" fill="#2c2a3f" /><text x="120" y="114" textAnchor="middle" fontSize="21" fill="#f0c25c" lang="zh-CN">？</text><text x="66" y="158" textAnchor="middle" fontSize="19" fill="#3b2a55" lang="zh-CN">西安</text></g>,
  lock: () => <g><rect x="30" y="0" width="180" height="198" rx="10" fill="#6b3524" stroke="#3a1a14" strokeWidth="6" /><path d="M120 0v198" stroke="#3a1a14" strokeWidth="5" />{[24, 176].map((y) => range5.map((i) => <circle key={`${y}${i}`} cx={48 + i * 36} cy={y} r="7" fill="#e0b04e" />))}<path d="M94 92V72q0-28 26-28t26 28v20" fill="none" stroke="#cfd5dd" strokeWidth="12" /><rect x="76" y="88" width="88" height="66" rx="12" fill="#f0c25c" /><circle cx="120" cy="121" r="21" fill="#fff" stroke="#8a5a1c" strokeWidth="4" /><path d="M120 121V108M120 121h9" stroke="#3a1a14" strokeWidth="4" strokeLinecap="round" /></g>,
  car: () => <g><path d="M6 140q0-34 34-38l26-52q6-12 20-12h72q14 0 22 12l24 50q32 4 32 40v14H6Z" fill="#f2b431" /><path d="M6 128h230v26H6Z" fill="#2f7d5b" /><path d="M72 98l20-42q3-6 10-6h14v48ZM126 50h30q8 0 12 7l20 41h-62Z" fill="#cfeaf7" /><clipPath id="p-car"><path d="M66 98l20-46h84l22 46Z" /></clipPath><g clipPath="url(#p-car)"><g transform="translate(46 12) scale(0.62)"><Mini x={78} hair="#e9ecef" top="#e8475f" bun /></g><g transform="translate(66 12) scale(0.62)"><Mini x={134} hair="#e9ecef" top="#8f4f33" /></g></g><path d="M121 48v52" stroke="#c98f1f" strokeWidth="7" /><circle cx="58" cy="156" r="22" fill="#23212e" /><circle cx="58" cy="156" r="10" fill="#cfd5dd" /><circle cx="184" cy="156" r="22" fill="#23212e" /><circle cx="184" cy="156" r="10" fill="#cfd5dd" /><rect x="98" y="24" width="46" height="16" rx="4" fill="#fff" /><text x="121" y="37" textAnchor="middle" fontSize="13" fill="#c4262e" lang="zh-CN">北京</text></g>,
  box: () => <Box />,
  open: () => <Box open />,
  chest: () => <Box />,
  chestOpen: () => <><Box open /><g transform="translate(70 40) scale(0.34)"><Photo /></g><g transform="translate(116 34) rotate(12) scale(0.34)"><Photo /></g></>,
  letter: () => <Paper x={30} w={180}><g fontSize="19" fill="#4a2f22" lang="zh-CN"><text x="26" y="48">孩子，你好！</text><text x="26" y="78">我不在家了。</text><text x="26" y="108">请你去水乡，</text><text x="26" y="138">找一个人。</text></g><rect x="128" y="146" width="24" height="24" fill="#c8362b" /><text x="140" y="164" textAnchor="middle" fontSize="16" fill="#fff" lang="zh-CN">奶</text></Paper>,
  half: () => <g transform="translate(58 0)"><MapArt half /></g>,
  map: () => <MapArt />,
  photo: Photo,
  back1: () => <Back />,
  back2: () => <Back all />,
  today: Today,
  phone: () => <Phone ring><circle cx="120" cy="66" r="27" fill="#ffd45a" /><text x="120" y="76" textAnchor="middle" fontSize="27" fill="#5b3b10" lang="zh-CN">雨</text><Name>小雨</Name><CallButtons /></Phone>,
  sorry: () => <Phone><text x="120" y="42" textAnchor="middle" fontSize="16" fill="#fff" lang="zh-CN">小雨</text><rect x="83" y="66" width="74" height="42" rx="11" fill="#fff" /><text x="120" y="93" textAnchor="middle" fontSize="19" fill="#3b2f7a" lang="zh-CN">对不起</text></Phone>,
  call: () => <Phone ring><circle cx="120" cy="66" r="27" fill="#ff8fb5" /><text x="120" y="77" textAnchor="middle" fontSize="30" fill="#5b1030" lang="zh-CN">？</text><Name>010-****</Name><CallButtons /></Phone>,
  tea: () => <g><g fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.6">{[92, 120, 148].map((x, i) => <path key={x} className="film-steam" style={{ animationDelay: `${-i}s` }} d={`M${x} 60q-12-14 0-28t0-26`} />)}</g><path d="M50 84h140q-4 88-70 88T50 84Z" fill="#eef6f1" /><ellipse cx="120" cy="85" rx="70" ry="15" fill="#fff" /><ellipse cx="120" cy="87" rx="59" ry="10" fill="#b46d2c" /><path d="M72 122q14-16 28 0t28 0 28 0" fill="none" stroke="#3f86ad" strokeWidth="6" strokeLinecap="round" /><ellipse cx="120" cy="184" rx="66" ry="10" fill="#d5e6de" /></g>,
  bun: () => <g><path d="M36 150q-8-104 84-108 92 4 84 108-84 34-168 0Z" fill="#fff6e8" /><path d="M120 44q-6 24-34 40M120 44q0 26-8 46M120 44q8 24 34 40M120 44q18 12 50 22M120 44q-18 12-50 22" fill="none" stroke="#e5cfae" strokeWidth="5" strokeLinecap="round" /><path d="M206 92q-34-6-34 18-22 4-10 26 4 22 40 18Z" fill="#8c4a36" /><path d="M200 98q-22-2-22 16-18 6-8 20" fill="none" stroke="#fff6e8" strokeWidth="8" /><ellipse cx="120" cy="176" rx="104" ry="15" fill="#c98b4a" /><path d="M20 172h200" stroke="#a5662f" strokeWidth="4" strokeDasharray="10 5" /></g>
}

export default function SeriesProp({ name }) {
  const Art = PROPS[name]
  return <svg viewBox="0 0 240 200" className="w-full overflow-visible drop-shadow-2xl" aria-hidden="true"><Art /></svg>
}
