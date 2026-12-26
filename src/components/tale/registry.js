// Nhan vat va boi canh rieng cua tung phim. Khoa phai khac nhau giua cac phim nen dat tien to (tc-, st-, hn-, lv-).
import * as hangNga from './hangNga'
import * as lucVanTien from './lucVanTien'
import * as sonTinh from './sonTinh'
import * as tamCam from './tamCam'

export const EXTRA_PEOPLE = { ...tamCam.people, ...sonTinh.people, ...hangNga.people, ...lucVanTien.people }
export const EXTRA_SCENES = { ...tamCam.scenes, ...sonTinh.scenes, ...hangNga.scenes, ...lucVanTien.scenes }
