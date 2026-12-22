import { Link } from 'react-router-dom'
import { useProgress } from '../store/ProgressContext'
import { giftsReady, isNight, leavesOf, stageIndex, topNeed, usePet } from '../lib/pet'
import PandaPet from './PandaPet'
import PetScene from './PetScene'

const NEED_TEXT = { food: 'đang đói bụng', clean: 'muốn đi tắm', joy: 'muốn chơi với bạn' }

export default function HomePetCard() {
  const { xp, dailyXp } = useProgress()
  const [pet] = usePet()
  const need = pet && topNeed(pet.needs)
  const night = isNight()

  let text = 'Có một bé gấu đang chờ bạn đón về'
  if (pet) {
    const gifts = giftsReady(pet, dailyXp)
    if (gifts > 0) text = `Có ${gifts} hộp quà chờ bạn mở!`
    else if (need) text = `${pet.name} ${NEED_TEXT[need]}`
    else text = night ? `${pet.name} đang ngủ ngon` : `${pet.name} đang rất vui`
  }

  return (
    <Link to="/nuoi-gau-truc" className="relative mt-3 flex items-end overflow-hidden rounded-2xl shadow-md">
      <PetScene room={pet?.worn.room} />
      <PandaPet
        mood={need ? 'sad' : night && pet ? 'sleep' : 'happy'}
        stage={pet ? stageIndex(pet.love) : 0}
        worn={pet?.worn}
        dirty={pet ? pet.needs.clean < 45 : false}
        className="relative ml-2 h-28 w-28 shrink-0"
      />
      <span className="relative m-3 flex-1 self-center rounded-2xl bg-white/95 p-3">
        <span className="block text-base text-brand-800">{pet ? text : 'Nuôi gấu trúc'}</span>
        <span className="block text-xs text-gray-600">{pet ? `🎋 ${leavesOf(pet, xp)} lá trúc` : text}</span>
      </span>
    </Link>
  )
}
