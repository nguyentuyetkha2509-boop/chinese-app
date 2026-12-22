// Hinh hoc cua man tam. Toa do theo khung ve cua PandaPet (viewBox 0 -8 200 232).
// Phai di theo dung phep bien doi cua PandaPet: be thi than nho lai quanh (100, 212) va
// dau tut xuong, neu khong thi ky dung cho ma van bi bao sai.
import { BODY_SCALE, headShift } from './petShape'

const HEAD_TOP_Y = 60

export function partAt(x, y, stage) {
  const hy = y - headShift(stage)
  if (Math.hypot(Math.abs(x - 100) - 52, hy - 42) < 25) return 'ear'
  if (((x - 100) / 70) ** 2 + ((hy - 88) / 60) ** 2 <= 1) return hy < HEAD_TOP_Y ? 'head' : 'face'
  const s = BODY_SCALE[stage]
  const bx = Math.abs(x - 100) / s
  const by = 212 + (y - 212) / s
  if (bx > 78 || by < 125 || by > 215) return null
  return bx > 32 ? 'hand' : 'belly'
}

// Tam vung can ky, de ve vong goi y
export function partSpots(key, stage) {
  const shift = headShift(stage)
  const s = BODY_SCALE[stage]
  const body = (x, y) => [100 + (x - 100) * s, 212 + (y - 212) * s]
  return {
    head: [[100, 46 + shift, 24]],
    face: [[100, 100 + shift, 34]],
    ear: [[48, 40 + shift, 20], [152, 40 + shift, 20]],
    hand: [[...body(54, 168), 20 * s], [...body(146, 168), 20 * s]],
    belly: [[...body(100, 172), 24 * s]]
  }[key]
}
