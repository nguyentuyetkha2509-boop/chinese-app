// Soan canh cho phim truyen. Luat day du ghi o dau file kieu.js.
export const say = (who) => (hanzi, pinyin, meaning, stage = {}) => ({ who, line: [hanzi, pinyin, meaning], ...stage })
export const verse = (a, b, stage = {}) => ({ verse: [a, b], ...stage })
