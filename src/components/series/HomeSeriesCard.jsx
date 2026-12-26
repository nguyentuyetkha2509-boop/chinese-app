import { Link } from 'react-router-dom'
import { SERIES } from '../../data/series'
import { nextEpisode, SERIES_KEY } from '../../lib/series'
import { loadJSON } from '../../lib/storage'
import SeriesScene from './scenes'

export default function HomeSeriesCard() {
  const next = nextEpisode(loadJSON(SERIES_KEY, {}), SERIES)
  const episode = SERIES.episodes[next]
  return (
    <Link to="/phim-bo" className="relative mt-3 block h-40 overflow-hidden rounded-2xl shadow-md">
      <SeriesScene name="town" className="absolute inset-0" />
      <span className="absolute inset-0 bg-gradient-to-t from-[#120f38] via-[#120f38]/20 to-transparent" />
      <span className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3 text-white">
        <span>
          <span className="block text-2xl leading-tight" lang="zh-CN">{SERIES.title[0]}</span>
          <span className="block text-sm">{episode ? `Tập ${next + 1}: ${episode.title[2]}` : SERIES.title[2]}</span>
        </span>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sun-400 text-xl text-gray-900" aria-hidden="true">▶</span>
      </span>
    </Link>
  )
}
