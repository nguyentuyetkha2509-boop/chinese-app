// Ai doc bang giong nao trong cac ban thu san (public/voices). Ten giong khai bao cach tao o scripts/voices/make.py.
// Doi giong hoac them loi thoai thi chay lai scripts/voices (xem dau file make.py), chua thu thi app tu doc bang giong may.
import { RADIO_CAST_2B } from './listening2b'
import { RADIO_CAST_3 } from './listening3'
import { RADIO_CAST_4 } from './listening4'
import { RADIO_CAST_5 } from './listening5'
import { RADIO_CAST_6 } from './listening6'
import { DIALOGUE_CAST } from './dialogueCast'

export const NARRATOR = 'narrator'

// Nguoi hoc tu chon vai cua minh la nu hay nam
export const ME_VOICES = { female: 'woman', male: 'boy' }
export const SERIES_VOICES = { yu: 'girl', granny: 'granny', chen: 'grandpa', bro: 'uncle', man: 'man', dad: 'man', aunt: 'aunt' }

export const FILM_VOICES = {
  panda: 'cub', bunny: 'kidgirl', puppy: 'kidboy', kitten: 'tot', duckling: 'tiny', penguin: 'kidboy', snowman: 'uncle',
  robot: 'robot', babydragon: 'boy', hedgehog: 'kidgirl', redpanda: 'woman', owl: 'grandpa'
}
// Hai nhan vat trung giong ma gap nhau trong cung mot phim thi doi mot ben
const FILM_EXCEPTIONS = { dragon: { babydragon: 'kidboy' } }
export const filmVoice = (film, who) => FILM_EXCEPTIONS[film.key]?.[who] ?? FILM_VOICES[who] ?? NARRATOR

// Dai gau truc: mac dinh A la nu tre, B la nam tre
const RADIO = {
  ...RADIO_CAST_2B,
  ...RADIO_CAST_3,
  ...RADIO_CAST_4,
  ...RADIO_CAST_5,
  ...RADIO_CAST_6,
  'dai-mua-banh-bao': ['woman', 'uncle'],
  'dai-troi-lanh': ['kidboy', 'aunt'],
  'dai-taxi': ['man', 'woman'],
  'dai-goi-me': ['aunt', 'youngman'],
  'dai-hoc-bai': ['aunt', 'kidboy'],
  'dai-con-hoi': ['aunt', 'kidgirl'],
  'dai-bac-si': ['uncle', 'youngman'],
  'dai-doi-xe': ['girl', 'boy'],
  'dai-thi': ['girl', 'boy'],
  'dai-ten-gi': ['girl', 'boy'],
  'dai-meo-an-ca': ['woman', 'boy']
}
export const seriesVoice = (who, me) => (who === 'me' ? ME_VOICES[me] : SERIES_VOICES[who]) ?? NARRATOR

export const radioVoice = (key, speaker) => (RADIO[key] ?? ['woman', 'youngman'])[speaker === 'B' ? 1 : 0]

// Hoi thoai cu khai bao giong o dialogueCast.js, hoi thoai moi ghi ngay trong bai (voices)
export const dialogueVoice = (dialogue, speaker) =>
  dialogue.voices?.[speaker] ?? DIALOGUE_CAST[dialogue.key]?.[speaker === 'B' ? 1 : 0] ?? null
