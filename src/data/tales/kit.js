// Soan canh cho phim truyen. Luat day du ghi o dau file kieu.js.
export const say = (who) => (hanzi, pinyin, meaning, stage = {}) => ({ who, line: [hanzi, pinyin, meaning], ...stage })
export const verse = (a, b, stage = {}) => ({ verse: [a, b], ...stage })
// Tho tieng Trung: hai ve, co giong ngam; phien am va nghia chi hien khi nguoi xem dung lai hoac bat phu de
export const poem = (lines, pinyin, meaning, stage = {}) => ({ poem: { lines, pinyin, meaning }, ...stage })
