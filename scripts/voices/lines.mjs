// Liet ke moi cau can thu: node (qua esbuild) scripts/voices/lines.mjs > lines.json
import { FILMS } from '../../src/data/films'
import { DIALOGUE_GROUPS } from '../../src/data/dialogues'
import { LETTERS } from '../../src/data/letters'
import { STORIES } from '../../src/data/stories'
import { EPISODES, LADDERS } from '../../src/data/listening'
import { SERIES } from '../../src/data/series'
import { shotLine, TALES } from '../../src/data/tales'
import { dialogueVoice, filmVoice, ME_VOICES, NARRATOR, radioVoice, seriesVoice } from '../../src/data/voiceCast'
import { voiceId } from '../../src/lib/voiceId'

const out = new Map()
const add = (voice, text, pinyin) => out.set(voiceId(voice, text), { id: voiceId(voice, text), voice, text, pinyin })

function beat(b) {
  // Loi cua nguoi hoc thu ca hai giong
  const say = (who, line) => Object.keys(ME_VOICES).forEach((me) => add(seriesVoice(who, me), line[0], line[1]))
  if (b.line) say(b.who, b.line)
  b.choice?.forEach((c) => {
    say('me', c.line)
    c.then.forEach(beat)
  })
}
// Cau nghe thu luc chon giong
Object.values(ME_VOICES).forEach((voice) => add(voice, '你好！', 'Nǐ hǎo!'))
SERIES.episodes.forEach((e) => {
  e.beats.forEach(beat)
  e.words.forEach(([text, pinyin]) => add(NARRATOR, text, pinyin))
})
FILMS.forEach((f) => f.shots.forEach((s) => add(filmVoice(f, s.who), s.line[0], s.line[1])))
TALES.forEach((t) => t.episodes.forEach((e) => e.shots.map((s) => shotLine(t, s)).filter(Boolean).forEach((l) => add(...l))))
EPISODES.forEach((e) => {
  e.lines.forEach((l) => add(radioVoice(e.key, l.speaker), l.hanzi, l.pinyin))
  for (const l of [e.ask, e.answer]) add(NARRATOR, l.hanzi, l.pinyin)
})
const read = (l) => add(NARRATOR, l.hanzi, l.pinyin)
LADDERS.forEach((x) => x.lines.forEach(read))
STORIES.forEach((s) => s.chapters.forEach((c) => c.lines.forEach(read)))
LETTERS.forEach((x) => x.paragraphs.forEach(read))
DIALOGUE_GROUPS.forEach((g) => g.items.forEach((d) => d.lines.forEach((l) => add(dialogueVoice(d, l.speaker), l.hanzi, l.pinyin))))
console.log(JSON.stringify([...out.values()]))
