import { MOC_LAN } from './mocLan'
import { TRUONG_HAN_CA } from './truongHanCa'
import { NHI_DO_MAI } from './nhiDoMai'
import { TONG_TRAN } from './tongTran'
import { HANG_NGA } from './hangNga'
import { KIEU } from './kieu'
import { LUC_VAN_TIEN } from './lucVanTien'
import { SON_TINH } from './sonTinh'
import { TAM_CAM } from './tamCam'

export const TALES = [KIEU, LUC_VAN_TIEN, TAM_CAM, SON_TINH, HANG_NGA, MOC_LAN, TRUONG_HAN_CA, NHI_DO_MAI, TONG_TRAN]
// Giong ngam tho chu Han
const POET = 'poet'
export const taleVoice = (tale, who) => tale.voices[who] ?? 'narrator'
// Cau can doc cua mot canh: [giong, chu Han, phien am]; canh tho tieng Viet thi khong co
export const shotLine = (tale, { who, line, poem }) =>
  poem ? [POET, poem.lines.join(''), poem.pinyin.join(' ')] : line ? [taleVoice(tale, who), line[0], line[1]] : null
