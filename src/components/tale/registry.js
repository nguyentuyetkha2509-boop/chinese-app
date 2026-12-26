// Nhan vat va boi canh rieng cua tung phim. Khoa phai khac nhau giua cac phim nen dat tien to (tc-, st-, hn-, lv-).
import * as hangNga from './hangNga'
import * as sonTinh from './sonTinh'
import * as tamCam from './tamCam'

export const EXTRA_PEOPLE = { ...hangNga.people, ...sonTinh.people, ...tamCam.people }
export const EXTRA_SCENES = { ...hangNga.scenes, ...sonTinh.scenes, ...tamCam.scenes }
