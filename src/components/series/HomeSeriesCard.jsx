import { Link } from 'react-router-dom'
import KieuPerson from '../kieu/people'
import KieuScene from '../kieu/scenes'
import SeriesScene from './scenes'

const POSTERS = [
  { to: '/phim-bo', title: 'Lá thư của bà', art: <SeriesScene name="town" className="absolute inset-0" /> },
  { to: '/truyen-kieu', title: 'Truyện Kiều', art: <><span className="absolute inset-0"><KieuScene name="garden" /></span><span className="absolute inset-x-0 bottom-0 flex h-[80%] justify-center"><KieuPerson name="kieu" mood="calm" /></span></> }
]

export default function HomeSeriesCard() {
  return (
    <div className="mt-3 grid grid-cols-2 gap-3">
      {POSTERS.map((p) => (
        <Link key={p.to} to={p.to} className="relative block h-44 overflow-hidden rounded-2xl shadow-md">
          {p.art}
          <span className="absolute inset-0 bg-gradient-to-t from-[#120f38] via-[#120f38]/10 to-transparent" />
          <span className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-white">
            <span className="text-lg leading-tight">{p.title}</span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sun-400 text-base text-gray-900" aria-hidden="true">▶</span>
          </span>
        </Link>
      ))}
    </div>
  )
}
