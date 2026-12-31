import { BODY_WARDROBE } from './wardrobeBody'
import { HEAD_WARDROBE } from './wardrobeHead'
import { MORE_WARDROBE } from './wardrobeMore'
import { ROOM_WARDROBE } from './wardrobeRooms'
import { OUTFIT_SETS, SET_WARDROBE } from './wardrobeSets'
import { WEAR_WARDROBE } from './wardrobeWear'

// Noi dung tro choi Nuoi gau truc: mon an, do dung, cau noi. Ten nao cung co chu Han va
// phien am vi muc dich la hoc tu qua viec cham gau.

export const FOODS = [
  { key: 'zhuzi', emoji: '🎋', hanzi: '竹子', pinyin: 'zhúzi', meaning: 'cây trúc', cost: 0, fill: 15, love: 1 },
  { key: 'pingguo', emoji: '🍎', hanzi: '苹果', pinyin: 'píngguǒ', meaning: 'quả táo', cost: 3, fill: 20, love: 3 },
  { key: 'jidan', emoji: '🥚', hanzi: '鸡蛋', pinyin: 'jīdàn', meaning: 'trứng gà', cost: 3, fill: 20, love: 3 },
  { key: 'xigua', emoji: '🍉', hanzi: '西瓜', pinyin: 'xīguā', meaning: 'dưa hấu', cost: 4, fill: 22, love: 4 },
  { key: 'mifan', emoji: '🍚', hanzi: '米饭', pinyin: 'mǐfàn', meaning: 'cơm trắng', cost: 4, fill: 30, love: 3 },
  { key: 'miantiao', emoji: '🍜', hanzi: '面条', pinyin: 'miàntiáo', meaning: 'mì sợi', cost: 6, fill: 35, love: 5 },
  { key: 'jiaozi', emoji: '🥟', hanzi: '饺子', pinyin: 'jiǎozi', meaning: 'sủi cảo', cost: 6, fill: 35, love: 5 },
  { key: 'bingqilin', emoji: '🍦', hanzi: '冰淇淋', pinyin: 'bīngqílín', meaning: 'kem', cost: 6, fill: 12, love: 7 },
  { key: 'naicha', emoji: '🧋', hanzi: '奶茶', pinyin: 'nǎichá', meaning: 'trà sữa', cost: 8, fill: 15, love: 9 },
  { key: 'dangao', emoji: '🍰', hanzi: '蛋糕', pinyin: 'dàngāo', meaning: 'bánh kem', cost: 8, fill: 25, love: 8 },
  { key: 'yuebing', emoji: '🥮', hanzi: '月饼', pinyin: 'yuèbing', meaning: 'bánh trung thu', cost: 10, fill: 30, love: 10 },
  { key: 'huoguo', emoji: '🍲', hanzi: '火锅', pinyin: 'huǒguō', meaning: 'lẩu', cost: 12, fill: 50, love: 11 }
]

// slot: moi vi tri chi deo mot mon. 'room' la khung canh phia sau, 'pal' la ban nho dung canh.
export const SLOTS = [
  { key: 'head', label: 'Mũ', hanzi: '帽子' },
  { key: 'face', label: 'Kính', hanzi: '眼镜' },
  { key: 'neck', label: 'Cổ', hanzi: '脖子' },
  { key: 'body', label: 'Áo', hanzi: '衣服' },
  { key: 'back', label: 'Lưng', hanzi: '后背' },
  { key: 'hand', label: 'Cầm tay', hanzi: '手里' },
  { key: 'pal', label: 'Bạn nhỏ', hanzi: '朋友' },
  { key: 'room', label: 'Cảnh', hanzi: '地方' }
]
export const ITEMS = [...HEAD_WARDROBE, ...WEAR_WARDROBE, ...BODY_WARDROBE, ...ROOM_WARDROBE, ...MORE_WARDROBE, ...SET_WARDROBE]
export const SETS = OUTFIT_SETS.map((s) => ({ ...s, items: s.items.map((k) => ITEMS.find((it) => it.key === k)) }))

export const STAGES = [
  { min: 0, name: 'Gấu sơ sinh' },
  { min: 40, name: 'Gấu nhí' },
  { min: 130, name: 'Gấu thiếu niên' },
  { min: 300, name: 'Gấu trưởng thành' },
  { min: 600, name: 'Đại hiệp gấu trúc' }
]

export const LINES = {
  hungry: [{ hanzi: '我饿了！', pinyin: 'Wǒ è le!', meaning: 'Mình đói rồi!' }],
  dirty: [{ hanzi: '我想洗澡。', pinyin: 'Wǒ xiǎng xǐzǎo.', meaning: 'Mình muốn tắm.' }],
  bored: [{ hanzi: '陪我玩吧！', pinyin: 'Péi wǒ wán ba!', meaning: 'Chơi với mình đi!' }],
  happy: [
    { hanzi: '我很开心！', pinyin: 'Wǒ hěn kāixīn!', meaning: 'Mình vui lắm!' },
    { hanzi: '我喜欢你！', pinyin: 'Wǒ xǐhuan nǐ!', meaning: 'Mình thích bạn!' },
    { hanzi: '你真好！', pinyin: 'Nǐ zhēn hǎo!', meaning: 'Bạn thật tốt!' },
    { hanzi: '我们一起加油！', pinyin: 'Wǒmen yìqǐ jiāyóu!', meaning: 'Mình cùng cố gắng nhé!' },
    { hanzi: '今天你学习了吗？', pinyin: 'Jīntiān nǐ xuéxí le ma?', meaning: 'Hôm nay bạn học chưa?' },
    { hanzi: '哈哈，好痒！', pinyin: 'Hāhā, hǎo yǎng!', meaning: 'Haha, nhột quá!' }
  ],
  sleepy: [{ hanzi: '晚安！', pinyin: "Wǎn'ān!", meaning: 'Chúc ngủ ngon!' }],
  full: [{ hanzi: '我吃饱了！', pinyin: 'Wǒ chībǎo le!', meaning: 'Mình no rồi!' }],
  eat: [
    { hanzi: '真好吃！', pinyin: 'Zhēn hǎochī!', meaning: 'Ngon thật!' },
    { hanzi: '谢谢你！', pinyin: 'Xièxie nǐ!', meaning: 'Cảm ơn bạn!' }
  ],
  favorite: [{ hanzi: '这是我最想吃的！', pinyin: 'Zhè shì wǒ zuì xiǎng chī de!', meaning: 'Đúng món mình thèm nhất!' }],
  bath: [{ hanzi: '好舒服！', pinyin: 'Hǎo shūfu!', meaning: 'Dễ chịu quá!' }],
  gift: [{ hanzi: '你太棒了！', pinyin: 'Nǐ tài bàng le!', meaning: 'Bạn giỏi quá!' }],
  wear: [{ hanzi: '好看吗？', pinyin: 'Hǎokàn ma?', meaning: 'Đẹp không?' }],
  play: [{ hanzi: '太好玩了！', pinyin: 'Tài hǎowán le!', meaning: 'Vui quá đi!' }],
  study: [{ hanzi: '我爱上学！', pinyin: 'Wǒ ài shàngxué!', meaning: 'Mình thích đi học!' }],
  hello: [{ hanzi: '你好，我来了！', pinyin: 'Nǐ hǎo, wǒ lái le!', meaning: 'Xin chào, mình đến rồi đây!' }],
  grow: [{ hanzi: '我长大了！', pinyin: 'Wǒ zhǎngdà le!', meaning: 'Mình lớn rồi!' }]
}

// Cho gau nho ky khi tam. Nguoi choi phai hieu ten bo phan moi ky dung cho.
export const BATH_PARTS = [
  { key: 'head', hanzi: '洗洗头！', pinyin: 'Xǐxi tóu!', meaning: 'Gội đầu nào!' },
  { key: 'face', hanzi: '洗洗脸！', pinyin: 'Xǐxi liǎn!', meaning: 'Rửa mặt nào!' },
  { key: 'ear', hanzi: '洗洗耳朵！', pinyin: 'Xǐxi ěrduo!', meaning: 'Rửa tai nào!' },
  { key: 'hand', hanzi: '洗洗手！', pinyin: 'Xǐxi shǒu!', meaning: 'Rửa tay nào!' },
  { key: 'belly', hanzi: '洗洗肚子！', pinyin: 'Xǐxi dùzi!', meaning: 'Rửa bụng nào!' }
]

export const BATH_LINES = {
  tickle: { hanzi: '哈哈，不是这里！', pinyin: 'Hāhā, bú shì zhèlǐ!', meaning: 'Haha, không phải chỗ này!' },
  praise: { hanzi: '真舒服！', pinyin: 'Zhēn shūfu!', meaning: 'Dễ chịu thật!' },
  rinse: { hanzi: '冲冲水！', pinyin: 'Chōngchong shuǐ!', meaning: 'Xả nước nào!' },
  shake: { hanzi: '摇一摇！', pinyin: 'Yáo yi yáo!', meaning: 'Lắc lắc nào!' },
  clean: { hanzi: '我香香的！', pinyin: 'Wǒ xiāngxiāng de!', meaning: 'Mình thơm phức rồi!' },
  duck: { hanzi: '小鸭子！', pinyin: 'Xiǎo yāzi!', meaning: 'Vịt con!' }
}

// Cac tro choi cung gau. leaves: so la toi da kiem duoc moi ngay o tro do; het van choi tiep duoc.
export const GAMES = [
  { key: 'merge', emoji: '💥', hanzi: '拼字爆爆', pinyin: 'pīn zì bào bào', meaning: 'Ghép chữ', leaves: 15, unit: 'chữ' },
  { key: 'catch', emoji: '🎋', hanzi: '接竹子', pinyin: 'jiē zhúzi', meaning: 'Hứng trúc', leaves: 15, unit: 'cây' },
  { key: 'hide', emoji: '🙈', hanzi: '捉迷藏', pinyin: 'zhuōmícáng', meaning: 'Trốn tìm', leaves: 10, unit: 'lần' },
  { key: 'dance', emoji: '💃', hanzi: '跳舞', pinyin: 'tiàowǔ', meaning: 'Nhảy múa', leaves: 10, unit: 'nhịp' },
  // school: tro luyen doc, co them o gio ra choi trong truong
  { key: 'find', emoji: '🔎', hanzi: '找朋友', pinyin: 'zhǎo péngyou', meaning: 'Tìm bạn', leaves: 10, unit: 'bạn', school: true, about: 'Đọc lời tả, tìm đúng bạn gấu' },
  { key: 'tidy', emoji: '🧹', hanzi: '收拾房间', pinyin: 'shōushi fángjiān', meaning: 'Dọn phòng', leaves: 10, unit: 'việc', school: true, about: 'Đọc lời nhờ, đặt đồ đúng chỗ' },
  { key: 'truth', emoji: '⚡', hanzi: '对还是错', pinyin: 'duì háishi cuò', meaning: 'Đúng hay sai', leaves: 15, unit: 'câu', school: true, about: 'Đọc nhanh trong 60 giây' }
]

// Cho tron. at la phan vi tri di kem de cau mach nghe tu nhien (sau cay, duoi ghe...).
const BEHIND = { hanzi: '后面', pinyin: 'hòumiàn', meaning: 'sau' }
const INSIDE = { hanzi: '里面', pinyin: 'lǐmiàn', meaning: 'trong' }
const UNDER = { hanzi: '下面', pinyin: 'xiàmiàn', meaning: 'dưới' }
export const HIDE_SPOTS = [
  { emoji: '🌳', hanzi: '树', pinyin: 'shù', meaning: 'cái cây', at: BEHIND },
  { emoji: '🏠', hanzi: '房子', pinyin: 'fángzi', meaning: 'ngôi nhà', at: BEHIND },
  { emoji: '🚗', hanzi: '汽车', pinyin: 'qìchē', meaning: 'ô tô', at: BEHIND },
  { emoji: '🚪', hanzi: '门', pinyin: 'mén', meaning: 'cánh cửa', at: BEHIND },
  { emoji: '🛋️', hanzi: '沙发', pinyin: 'shāfā', meaning: 'ghế sofa', at: BEHIND },
  { emoji: '📺', hanzi: '电视', pinyin: 'diànshì', meaning: 'tivi', at: BEHIND },
  { emoji: '🌻', hanzi: '花', pinyin: 'huā', meaning: 'bông hoa', at: BEHIND },
  { emoji: '📦', hanzi: '箱子', pinyin: 'xiāngzi', meaning: 'cái thùng', at: INSIDE },
  { emoji: '🎒', hanzi: '书包', pinyin: 'shūbāo', meaning: 'cặp sách', at: INSIDE },
  { emoji: '🚌', hanzi: '公共汽车', pinyin: 'gōnggòng qìchē', meaning: 'xe buýt', at: INSIDE },
  { emoji: '🪑', hanzi: '椅子', pinyin: 'yǐzi', meaning: 'cái ghế', at: UNDER },
  { emoji: '🛏️', hanzi: '床', pinyin: 'chuáng', meaning: 'cái giường', at: UNDER },
  { emoji: '☂️', hanzi: '雨伞', pinyin: 'yǔsǎn', meaning: 'cái ô', at: UNDER }
]

// Ai do nhay ra khi mo nham cho
export const SURPRISES = [
  { emoji: '🐸', hanzi: '青蛙', pinyin: 'qīngwā', meaning: 'con ếch' },
  { emoji: '🐱', hanzi: '小猫', pinyin: 'xiǎomāo', meaning: 'mèo con' },
  { emoji: '🐶', hanzi: '小狗', pinyin: 'xiǎogǒu', meaning: 'cún con' },
  { emoji: '🐦', hanzi: '小鸟', pinyin: 'xiǎoniǎo', meaning: 'chim non' },
  { emoji: '🐭', hanzi: '老鼠', pinyin: 'lǎoshǔ', meaning: 'con chuột' },
  { emoji: '🐰', hanzi: '兔子', pinyin: 'tùzi', meaning: 'con thỏ' },
  { emoji: '🦋', hanzi: '蝴蝶', pinyin: 'húdié', meaning: 'con bướm' },
  { emoji: '👻', hanzi: '鬼', pinyin: 'guǐ', meaning: 'con ma' }
]

export const DANCE_PADS = [
  { key: 'red', hanzi: '红', pinyin: 'hóng', meaning: 'đỏ', note: 523.25, trick: 'pet-jump', color: 'bg-red-500' },
  { key: 'yellow', hanzi: '黄', pinyin: 'huáng', meaning: 'vàng', note: 659.25, trick: 'pet-wiggle', color: 'bg-gold-400' },
  { key: 'blue', hanzi: '蓝', pinyin: 'lán', meaning: 'xanh dương', note: 783.99, trick: 'pet-spin', color: 'bg-sky-500' },
  { key: 'green', hanzi: '绿', pinyin: 'lǜ', meaning: 'xanh lá', note: 1046.5, trick: 'pet-shake', color: 'bg-emerald-500' }
]

// Phan ung rieng cua tung mon, de moi bua deu co cai de cho xem. tint: mat do len hay tai xanh.
export const FOOD_REACTIONS = {
  zhuzi: { fx: '🎋', hanzi: '真脆！', pinyin: 'Zhēn cuì!', meaning: 'Giòn thật!' },
  pingguo: { fx: '🍎', hanzi: '好甜！', pinyin: 'Hǎo tián!', meaning: 'Ngọt quá!' },
  jidan: { fx: '🐣', hanzi: '真香！', pinyin: 'Zhēn xiāng!', meaning: 'Thơm thật!' },
  xigua: { fx: '💦', hanzi: '水真多！', pinyin: 'Shuǐ zhēn duō!', meaning: 'Nhiều nước ghê!' },
  mifan: { fx: '🍚', hanzi: '再来一碗！', pinyin: 'Zài lái yì wǎn!', meaning: 'Cho thêm bát nữa!' },
  miantiao: { fx: '🍜', hanzi: '好长啊！', pinyin: 'Hǎo cháng a!', meaning: 'Sợi mì dài quá!' },
  jiaozi: { fx: '♨️', hanzi: '好烫！', pinyin: 'Hǎo tàng!', meaning: 'Nóng quá!', tint: 'hot' },
  bingqilin: { fx: '❄️', hanzi: '好冰！', pinyin: 'Hǎo bīng!', meaning: 'Lạnh buốt!', tint: 'cold' },
  naicha: { fx: '🧋', hanzi: '真好喝！', pinyin: 'Zhēn hǎohē!', meaning: 'Uống ngon ghê!' },
  dangao: { fx: '🎂', hanzi: '太好吃了！', pinyin: 'Tài hǎochī le!', meaning: 'Ngon quá đi mất!' },
  yuebing: { fx: '🌕', hanzi: '分你一半！', pinyin: 'Fēn nǐ yíbàn!', meaning: 'Chia bạn một nửa nè!' },
  huoguo: { fx: '🔥', hanzi: '好辣！', pinyin: 'Hǎo là!', meaning: 'Cay quá!', tint: 'hot' }
}

export const MEAL_LINES = {
  tease: { hanzi: '别走，给我吧！', pinyin: 'Bié zǒu, gěi wǒ ba!', meaning: 'Đừng đi, cho mình đi mà!' },
  burp: { hanzi: '嗝～不好意思！', pinyin: 'Gé~ Bù hǎoyìsi!', meaning: 'Ợ~ Ngại quá!' }
}
