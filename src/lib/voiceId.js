// Ten file cua mot cau da thu: bam tu giong va chu, nen sua loi thoai la tu doi file, khong bao gio phat nham cau cu.
export function voiceId(voice, text) {
  let a = 0x811c9dc5
  let b = 0x1234567
  for (const c of `${voice}|${text}`) {
    a = Math.imul(a ^ c.codePointAt(0), 0x01000193) >>> 0
    b = Math.imul(b ^ c.codePointAt(0), 0x85ebca6b) >>> 0
    b = (b ^ (b >>> 13)) >>> 0
  }
  return a.toString(36) + b.toString(36)
}
