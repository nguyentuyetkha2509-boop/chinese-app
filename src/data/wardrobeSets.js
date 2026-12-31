// Do theo bo: moi bo 4 mon moi di cung mot khung canh co san. Hinh o petArt/setOutfits.jsx, tra theo key.
// key khong duoc trung voi cac file wardrobe khac vi do da mua luu theo key.
export const SET_WARDROBE = [
  { key: 'tigerhat', slot: 'head', hanzi: '虎头帽', pinyin: 'hǔtóumào', meaning: 'mũ đầu hổ', cost: 90 },
  { key: 'tetcoat', slot: 'body', hanzi: '红棉袄', pinyin: "hóng mián'ǎo", meaning: 'áo bông đỏ', cost: 110 },
  { key: 'redpacket', slot: 'hand', hanzi: '红包', pinyin: 'hóngbāo', meaning: 'bao lì xì', cost: 30 },
  { key: 'lionling', slot: 'pal', hanzi: '醒狮', pinyin: 'xǐngshī', meaning: 'lân nhỏ', cost: 120 },
  { key: 'swimcap', slot: 'head', hanzi: '泳帽', pinyin: 'yǒngmào', meaning: 'mũ bơi', cost: 35 },
  { key: 'hawaiishirt', slot: 'body', hanzi: '花衬衫', pinyin: 'huā chènshān', meaning: 'áo sơ mi hoa', cost: 50 },
  { key: 'watermelon', slot: 'hand', hanzi: '西瓜', pinyin: 'xīguā', meaning: 'dưa hấu', cost: 30 },
  { key: 'surfboard', slot: 'back', hanzi: '冲浪板', pinyin: 'chōnglàngbǎn', meaning: 'ván lướt sóng', cost: 75 },
  { key: 'earmuffs', slot: 'head', hanzi: '耳罩', pinyin: 'ěrzhào', meaning: 'bịt tai giữ ấm', cost: 45 },
  { key: 'wintercoat', slot: 'body', hanzi: '大衣', pinyin: 'dàyī', meaning: 'áo khoác dạ', cost: 95 },
  { key: 'cocoa', slot: 'hand', hanzi: '热可可', pinyin: 'rè kěkě', meaning: 'ca cao nóng', cost: 35 },
  { key: 'fawn', slot: 'pal', hanzi: '小鹿', pinyin: 'xiǎolù', meaning: 'nai con', cost: 110 },
  { key: 'herohat', slot: 'head', hanzi: '侠客帽', pinyin: 'xiákèmào', meaning: 'nón hiệp khách', cost: 75 },
  { key: 'herorobe', slot: 'body', hanzi: '侠客服', pinyin: 'xiákèfú', meaning: 'áo hiệp khách', cost: 140 },
  { key: 'sword', slot: 'hand', hanzi: '宝剑', pinyin: 'bǎojiàn', meaning: 'bảo kiếm', cost: 130 },
  { key: 'pony', slot: 'pal', hanzi: '小马', pinyin: 'xiǎomǎ', meaning: 'ngựa con', cost: 150 },
  { key: 'moonpin', slot: 'head', hanzi: '月亮发饰', pinyin: 'yuèliang fàshì', meaning: 'cài tóc mặt trăng', cost: 100 },
  { key: 'fairydress', slot: 'body', hanzi: '仙女裙', pinyin: 'xiānnǚqún', meaning: 'váy tiên nữ', cost: 180 },
  { key: 'mooncake', slot: 'hand', hanzi: '月饼', pinyin: 'yuèbing', meaning: 'bánh trung thu', cost: 40 },
  { key: 'ribbons', slot: 'back', hanzi: '飘带', pinyin: 'piāodài', meaning: 'dải lụa bay', cost: 120 }
]

// items co the lay ca mon cu; mon cuoi la khung canh.
export const OUTFIT_SETS = [
  { key: 'summer', hanzi: '夏天', pinyin: 'xiàtiān', meaning: 'mùa hè', items: ['swimcap', 'hawaiishirt', 'watermelon', 'surfboard', 'beach'] },
  { key: 'winter', hanzi: '冬天', pinyin: 'dōngtiān', meaning: 'mùa đông', items: ['earmuffs', 'wintercoat', 'cocoa', 'fawn', 'snow'] },
  { key: 'tet', hanzi: '过年', pinyin: 'guònián', meaning: 'ăn Tết', items: ['tigerhat', 'tetcoat', 'redpacket', 'lionling', 'newyear'] },
  { key: 'hero', hanzi: '大侠', pinyin: 'dàxiá', meaning: 'đại hiệp', items: ['herohat', 'herorobe', 'sword', 'pony', 'guilin'] },
  { key: 'moon', hanzi: '中秋节', pinyin: 'Zhōngqiū Jié', meaning: 'Trung thu', items: ['moonpin', 'fairydress', 'mooncake', 'ribbons', 'moonland'] }
]
