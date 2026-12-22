// Ti le than theo giai doan lon: be thi dau to than nho. Dung chung cho hinh ve va man tam.
export const BODY_SCALE = [0.72, 0.82, 0.92, 1, 1]
export const headShift = (stage) => Math.round((1 - BODY_SCALE[stage]) * 76)
