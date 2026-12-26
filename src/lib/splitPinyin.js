// Tach phien am viet lien thanh tung am tiet, giu dau thanh: "Xiǎoxiǎo xióngmāo" -> ["Xiǎo", "xiǎo", "xióng", "māo"].
// "dàngāo" tach dung thanh dàn-gāo vi g truoc nguyen am thuoc ve am sau. Khong xu ly 儿 dinh vao am truoc.
const SYLLABLE = /(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[aeiou]+(?:ng(?![aeiou])|[nr](?![aeiou]))?/g

export function splitPinyin(text) {
  const marked = [...text.normalize('NFC')]
  const plain = marked.map((c) => c.normalize('NFD')[0].toLowerCase()).join('')
  return [...plain.matchAll(SYLLABLE)].map((m) => marked.slice(m.index, m.index + m[0].length).join(''))
}
