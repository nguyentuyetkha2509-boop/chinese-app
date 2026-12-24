// Hinh hoc ban do phieu luu, toa do tren khung rong 360. Con duong di tu duoi len, moi noi mot ben.
// Diem -1 la nha cua gau. Ham thuan, tinh thang cong thuc nen khong can do SVG trong trang.
export const MAP_W = 360
export const STEP = 150
const FOOT = 110

export const heightOf = (count) => FOOT + 95 + count * STEP + 120
// Nam o ben trai hay phai: gau di zic zac, canh vat nam ben con lai
export const isLeft = (i) => ((i % 2) + 2) % 2 === 0
export function stopAt(i, height) {
  return { x: isLeft(i) ? 88 : 272, y: height - FOOT - (i + 1) * STEP }
}
export const artX = (i) => (isLeft(i) ? 266 : 94)

// Vi tri tren duong: t = 2.5 la giua noi 2 va noi 3
export function walkAt(t, height) {
  const i = Math.floor(t)
  const u = t - i
  const a = stopAt(i, height)
  if (!u) return a
  const b = stopAt(i + 1, height)
  const v = 1 - u
  const mid = (a.y + b.y) / 2
  const at = (p, q, r, s) => v * v * v * p + 3 * v * v * u * q + 3 * v * u * u * r + u * u * u * s
  return { x: at(a.x, a.x, b.x, b.x), y: at(a.y, mid, mid, b.y) }
}

export function roadPath(from, to, height) {
  const a = stopAt(from, height)
  let d = `M${a.x} ${a.y}`
  for (let i = from; i < to; i++) {
    const p = stopAt(i, height)
    const q = stopAt(i + 1, height)
    const mid = (p.y + q.y) / 2
    d += ` C${p.x} ${mid} ${q.x} ${mid} ${q.x} ${q.y}`
  }
  return d
}

// Di cang xa thi di cang nhanh, de quay lai noi cu khong phai cho lau
export const walkTime = (from, to) => Math.min(3200, 500 + Math.abs(to - from) * 750)
