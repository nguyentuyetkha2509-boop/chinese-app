import { MORE_SCENES } from './petArt/moreRooms'
import { SCENES } from './petArt/rooms'

// Khung canh sau lung gau. Ve bang SVG cho nhe va phong to khong vo.
export default function PetScene({ room }) {
  return (
    <svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      {SCENES[room] || MORE_SCENES[room] || SCENES.forest}
    </svg>
  )
}
