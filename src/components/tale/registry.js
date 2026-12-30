// Nhan vat va boi canh rieng cua tung phim. Khoa phai khac nhau giua cac phim nen dat tien to (tc-, st-, hn-, lv-, ml-, th-, nm-, tt-).
import * as mocLan from './mocLan'
import * as truongHanCa from './truongHanCa'
import * as nhiDoMai from './nhiDoMai'
import * as tongTran from './tongTran'
import * as hangNga from './hangNga'
import * as lucVanTien from './lucVanTien'
import * as sonTinh from './sonTinh'
import * as tamCam from './tamCam'

export const EXTRA_PEOPLE = { ...tamCam.people, ...sonTinh.people, ...hangNga.people, ...lucVanTien.people, ...mocLan.people, ...truongHanCa.people, ...nhiDoMai.people, ...tongTran.people }
export const EXTRA_SCENES = { ...tamCam.scenes, ...sonTinh.scenes, ...hangNga.scenes, ...lucVanTien.scenes, ...mocLan.scenes, ...truongHanCa.scenes, ...nhiDoMai.scenes, ...tongTran.scenes }
