// Nhac nen phim, lap vong. Dung the audio rieng voi giong doc de hai tieng chong len nhau;
// am luong da ha san trong file vi iPhone khong cho chinh volume bang ma.
import { enablePlaybackAudio } from './audioSession'

let audio = null
let current = null

// PHAI goi lan dau ngay trong lan cham, neu khong iPhone khong cho phat
export function startMusic(name) {
  if (!name) return stopMusic()
  enablePlaybackAudio()
  audio ??= Object.assign(new Audio(), { loop: true })
  if (current !== name) {
    current = name
    audio.src = `${import.meta.env.BASE_URL}music/kieu-${name}.mp3`
  }
  // Khong co nhac thi phim van chay binh thuong
  audio.play().catch(() => {})
  return undefined
}

export function stopMusic() {
  audio?.pause()
}
