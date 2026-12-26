import { HANG_NGA } from './hangNga'
import { KIEU } from './kieu'
import { LUC_VAN_TIEN } from './lucVanTien'
import { SON_TINH } from './sonTinh'
import { TAM_CAM } from './tamCam'

export const TALES = [KIEU, LUC_VAN_TIEN, TAM_CAM, SON_TINH, HANG_NGA]
export const taleVoice = (tale, who) => tale.voices[who] ?? 'narrator'
