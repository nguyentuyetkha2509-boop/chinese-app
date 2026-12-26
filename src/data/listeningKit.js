// Khuon cho bai nghe ranh tay, luat soan ghi o dau listening.js
const text = ([hanzi, pinyin, meaning]) => ({ hanzi, pinyin, meaning })

export const ladder = (level, key, icon, title, ...lines) => ({ key: `ghep-${key}`, level, icon, title, lines: lines.map(text) })

export const episode = (level, key, icon, title, lines, ask, answer) => ({
  key: `dai-${key}`,
  level,
  icon,
  title,
  lines: lines.map(([speaker, ...rest]) => ({ speaker, ...text(rest) })),
  ask: text(ask),
  answer: text(answer)
})
