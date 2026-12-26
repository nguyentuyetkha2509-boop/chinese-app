import { HANG_NGA } from './hangNga'
import { KIEU } from './kieu'
import { SON_TINH } from './sonTinh'
import { TAM_CAM } from './tamCam'

export const TALES = [KIEU, TAM_CAM, SON_TINH, HANG_NGA]
export const taleVoice = (tale, who) => tale.voices[who] ?? 'narrator'
