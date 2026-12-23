// Noi dung tro "Gau mo tiem" (熊猫商店): tu quay hang nho len sieu thi lon.
// Cau tieng Trung luon la [chu Han, pinyin, nghia].

// [chu Han, pinyin, nghia, emoji, luong tu, pinyin luong tu, loai tieng Viet, gia (te)]
const g = (h, p, v, emoji, m, mp, mv, price) => ({ h, p, v, emoji, m, mp, mv, price })

export const GOODS = {
  water: g('水', 'shuǐ', 'nước', '💧', '瓶', 'píng', 'chai', 2),
  bread: g('面包', 'miànbāo', 'bánh mì', '🍞', '个', 'gè', 'cái', 5),
  egg: g('鸡蛋', 'jīdàn', 'trứng gà', '🥚', '个', 'gè', 'quả', 1),
  apple: g('苹果', 'píngguǒ', 'táo', '🍎', '个', 'gè', 'quả', 3),
  bun: g('包子', 'bāozi', 'bánh bao', '🥟', '个', 'gè', 'cái', 2),
  tea: g('茶', 'chá', 'trà', '🍵', '杯', 'bēi', 'cốc', 4),

  cola: g('可乐', 'kělè', 'coca', '🥤', '瓶', 'píng', 'chai', 4),
  juice: g('果汁', 'guǒzhī', 'nước hoa quả', '🧃', '瓶', 'píng', 'chai', 6),
  milk: g('牛奶', 'niúnǎi', 'sữa bò', '🥛', '瓶', 'píng', 'chai', 6),
  icecream: g('冰淇淋', 'bīngqílín', 'kem', '🍦', '个', 'gè', 'cây', 5),
  cookie: g('饼干', 'bǐnggān', 'bánh quy', '🍪', '包', 'bāo', 'gói', 7),
  chocolate: g('巧克力', 'qiǎokèlì', 'sô cô la', '🍫', '块', 'kuài', 'thanh', 8),
  candy: g('糖', 'táng', 'kẹo', '🍬', '包', 'bāo', 'gói', 5),
  popcorn: g('爆米花', 'bàomǐhuā', 'bỏng ngô', '🍿', '包', 'bāo', 'gói', 9),
  coffee: g('咖啡', 'kāfēi', 'cà phê', '☕', '杯', 'bēi', 'cốc', 10),
  noodles: g('方便面', 'fāngbiànmiàn', 'mì ăn liền', '🍜', '碗', 'wǎn', 'bát', 6),
  bubble: g('奶茶', 'nǎichá', 'trà sữa', '🧋', '杯', 'bēi', 'cốc', 12),

  lunchbox: g('盒饭', 'héfàn', 'cơm hộp', '🍱', '份', 'fèn', 'suất', 18),
  corn: g('玉米', 'yùmǐ', 'ngô', '🌽', '根', 'gēn', 'bắp', 5),
  hotdog: g('热狗', 'règǒu', 'bánh mì kẹp xúc xích', '🌭', '个', 'gè', 'cái', 8),
  umbrella: g('雨伞', 'yǔsǎn', 'ô che mưa', '☂️', '把', 'bǎ', 'cái', 25),
  mask: g('口罩', 'kǒuzhào', 'khẩu trang', '😷', '包', 'bāo', 'gói', 10),
  cap: g('帽子', 'màozi', 'mũ', '🧢', '顶', 'dǐng', 'cái', 30),
  sunglasses: g('墨镜', 'mòjìng', 'kính râm', '🕶️', '副', 'fù', 'cái', 35),
  toothbrush: g('牙刷', 'yáshuā', 'bàn chải đánh răng', '🪥', '把', 'bǎ', 'cái', 8),
  paper: g('卫生纸', 'wèishēngzhǐ', 'giấy vệ sinh', '🧻', '卷', 'juǎn', 'cuộn', 4),
  soap: g('香皂', 'xiāngzào', 'xà phòng thơm', '🧼', '块', 'kuài', 'bánh', 6),

  battery: g('电池', 'diànchí', 'pin', '🔋', '节', 'jié', 'cục', 5),
  earphones: g('耳机', 'ěrjī', 'tai nghe', '🎧', '副', 'fù', 'chiếc', 60),
  bulb: g('灯泡', 'dēngpào', 'bóng đèn', '💡', '个', 'gè', 'cái', 12),
  torch: g('手电筒', 'shǒudiàntǒng', 'đèn pin', '🔦', '个', 'gè', 'cái', 28),
  pencil: g('铅笔', 'qiānbǐ', 'bút chì', '✏️', '支', 'zhī', 'cây', 2),
  notebook: g('本子', 'běnzi', 'quyển vở', '📒', '个', 'gè', 'quyển', 6),
  scissors: g('剪刀', 'jiǎndāo', 'kéo', '✂️', '把', 'bǎ', 'cái', 12),
  ruler: g('尺子', 'chǐzi', 'thước kẻ', '📏', '把', 'bǎ', 'cái', 4),
  cake: g('蛋糕', 'dàngāo', 'bánh ngọt', '🍰', '块', 'kuài', 'miếng', 20),
  sandwich: g('三明治', 'sānmíngzhì', 'bánh sandwich', '🥪', '个', 'gè', 'cái', 15),
  donut: g('甜甜圈', 'tiántiánquān', 'bánh donut', '🍩', '个', 'gè', 'cái', 9),

  banana: g('香蕉', 'xiāngjiāo', 'chuối', '🍌', '根', 'gēn', 'quả', 2),
  watermelon: g('西瓜', 'xīguā', 'dưa hấu', '🍉', '个', 'gè', 'quả', 30),
  grape: g('葡萄', 'pútáo', 'nho', '🍇', '串', 'chuàn', 'chùm', 18),
  strawberry: g('草莓', 'cǎoméi', 'dâu tây', '🍓', '盒', 'hé', 'hộp', 28),
  cabbage: g('白菜', 'báicài', 'cải thảo', '🥬', '棵', 'kē', 'cây', 6),
  tomato: g('西红柿', 'xīhóngshì', 'cà chua', '🍅', '个', 'gè', 'quả', 2),
  carrot: g('胡萝卜', 'húluóbo', 'cà rốt', '🥕', '根', 'gēn', 'củ', 2),
  potato: g('土豆', 'tǔdòu', 'khoai tây', '🥔', '个', 'gè', 'củ', 2),
  shampoo: g('洗发水', 'xǐfàshuǐ', 'dầu gội', '🧴', '瓶', 'píng', 'chai', 35),
  broom: g('扫把', 'sàobǎ', 'cái chổi', '🧹', '把', 'bǎ', 'cái', 22),
  basket: g('篮子', 'lánzi', 'cái giỏ', '🧺', '个', 'gè', 'cái', 26),

  beef: g('牛肉', 'niúròu', 'thịt bò', '🥩', '块', 'kuài', 'miếng', 50),
  chicken: g('鸡腿', 'jītuǐ', 'đùi gà', '🍗', '个', 'gè', 'cái', 12),
  fish: g('鱼', 'yú', 'cá', '🐟', '条', 'tiáo', 'con', 35),
  shrimp: g('虾', 'xiā', 'tôm', '🦐', '盒', 'hé', 'hộp', 45),
  rice: g('大米', 'dàmǐ', 'gạo', '🌾', '袋', 'dài', 'túi', 60),
  salt: g('盐', 'yán', 'muối', '🧂', '包', 'bāo', 'gói', 3),
  honey: g('蜂蜜', 'fēngmì', 'mật ong', '🍯', '瓶', 'píng', 'lọ', 40),
  garlic: g('大蒜', 'dàsuàn', 'tỏi', '🧄', '头', 'tóu', 'củ', 2),
  socks: g('袜子', 'wàzi', 'tất', '🧦', '双', 'shuāng', 'đôi', 10),
  scarf: g('围巾', 'wéijīn', 'khăn quàng', '🧣', '条', 'tiáo', 'cái', 45),
  gloves: g('手套', 'shǒutào', 'găng tay', '🧤', '双', 'shuāng', 'đôi', 25),
  teddy: g('玩具熊', 'wánjùxióng', 'gấu bông', '🧸', '个', 'gè', 'con', 68)
}

export const START_GOODS = ['water', 'bread', 'egg', 'apple', 'bun', 'tea']

const gear = (key, emoji, name, cost, goods) => ({ key, emoji, name, cost, goods })

// Xay them quanh tiem, mua luc nao cung duoc tu chang do tro di. tip: them % tien boa,
// clients: them khach moi ca, room: suc chua moi mon.
const build = (key, emoji, name, stage, cost, gain) => ({ key, emoji, name, stage, cost, ...gain })
export const BUILDS = [
  build('sign', '🪧', ['灯箱招牌', 'dēngxiāng zhāopai', 'Biển hiệu đèn'], 0, 30, { tip: 10 }),
  build('tables', '⛱️', ['门口桌椅', 'ménkǒu zhuōyǐ', 'Bàn ghế trước cửa'], 0, 50, { clients: 1 }),
  build('store', '📦', ['仓库', 'cāngkù', 'Nhà kho'], 1, 90, { room: 10 }),
  build('cat', '🐱', ['招财猫', 'zhāocáimāo', 'Mèo thần tài'], 1, 120, { tip: 10 }),
  build('lights', '🎊', ['彩灯', 'cǎidēng', 'Dây đèn màu'], 2, 160, { tip: 10 }),
  build('scooter', '🛵', ['外卖车', 'wàimài chē', 'Xe giao hàng'], 2, 220, { clients: 1 }),
  build('parking', '🅿️', ['停车场', 'tíngchēchǎng', 'Bãi đỗ xe'], 3, 350, { clients: 1 }),
  build('screen', '📺', ['广告屏', 'guǎnggào píng', 'Màn hình quảng cáo'], 3, 400, { tip: 10 }),
  build('cafe', '☕', ['楼顶咖啡厅', 'lóudǐng kāfēitīng', 'Quán cà phê sân thượng'], 4, 700, { clients: 1 }),
  build('garden', '🌷', ['花园', 'huāyuán', 'Vườn hoa'], 4, 600, { tip: 10 })
]

// Moi chang mua du ke hang thi duoc len chang sau. up: tien de nang cap tu chang do.
export const STAGES = [
  {
    key: 'kiosk', name: ['小卖部', 'xiǎomàibù', 'Quầy hàng nhỏ'], level: 'HSK1', up: 100, gear: [
      gear('fridge', '🧊', ['冰箱', 'bīngxiāng', 'Tủ lạnh'], 40, ['cola', 'juice', 'milk', 'icecream']),
      gear('snack', '🍿', ['零食架', 'língshí jià', 'Kệ đồ ăn vặt'], 60, ['cookie', 'chocolate', 'candy', 'popcorn']),
      gear('kettle', '♨️', ['热水机', 'rèshuǐ jī', 'Máy nước nóng'], 80, ['coffee', 'noodles', 'bubble'])
    ]
  },
  {
    key: 'store', name: ['便利店', 'biànlìdiàn', 'Cửa hàng tiện lợi'], level: 'HSK2', up: 250, gear: [
      gear('microwave', '🍱', ['微波炉', 'wēibōlú', 'Lò vi sóng'], 120, ['lunchbox', 'corn', 'hotdog']),
      gear('outdoor', '☂️', ['出门用品', 'chūmén yòngpǐn', 'Kệ đồ ra đường'], 150, ['umbrella', 'mask', 'cap', 'sunglasses']),
      gear('daily', '🪥', ['日用品', 'rìyòngpǐn', 'Kệ đồ hằng ngày'], 180, ['toothbrush', 'paper', 'soap'])
    ]
  },
  {
    key: 'allday', name: ['24小时便利店', 'èrshísì xiǎoshí biànlìdiàn', 'Cửa hàng 24 giờ'], level: 'HSK3', up: 500, gear: [
      gear('tech', '🔋', ['电子用品', 'diànzǐ yòngpǐn', 'Kệ đồ điện'], 260, ['battery', 'earphones', 'bulb', 'torch']),
      gear('study', '✏️', ['文具', 'wénjù', 'Kệ văn phòng phẩm'], 280, ['pencil', 'notebook', 'scissors', 'ruler']),
      gear('bakery', '🍰', ['面包房', 'miànbāofáng', 'Góc bánh tươi'], 320, ['cake', 'sandwich', 'donut'])
    ]
  },
  {
    key: 'market', name: ['超市', 'chāoshì', 'Siêu thị'], level: 'HSK4', up: 900, gear: [
      gear('fruit', '🍉', ['水果区', 'shuǐguǒ qū', 'Khu hoa quả'], 450, ['banana', 'watermelon', 'grape', 'strawberry']),
      gear('veg', '🥬', ['蔬菜区', 'shūcài qū', 'Khu rau củ'], 500, ['cabbage', 'tomato', 'carrot', 'potato']),
      gear('clean', '🧹', ['清洁用品', 'qīngjié yòngpǐn', 'Khu đồ dọn dẹp'], 550, ['shampoo', 'broom', 'basket'])
    ]
  },
  {
    key: 'mega', name: ['大型超市', 'dàxíng chāoshì', 'Đại siêu thị'], level: 'HSK5', up: 1500, gear: [
      gear('meat', '🥩', ['肉类和海鲜', 'ròulèi hé hǎixiān', 'Khu thịt và hải sản'], 800, ['beef', 'chicken', 'fish', 'shrimp']),
      gear('grain', '🌾', ['粮油调料', 'liángyóu tiáoliào', 'Khu gạo và gia vị'], 900, ['rice', 'salt', 'honey', 'garlic']),
      gear('clothes', '🧸', ['衣物和玩具', 'yīwù hé wánjù', 'Khu quần áo và đồ chơi'], 1000, ['socks', 'scarf', 'gloves', 'teddy'])
    ]
  }
]

export const ALL_GEAR = STAGES.flatMap((s) => s.gear)

export const CLIENTS = [
  ['🐰', ['兔子小姐', 'Tùzi xiǎojiě', 'Cô Thỏ']], ['🦊', ['狐狸先生', 'Húli xiānsheng', 'Anh Cáo']], ['🐷', ['小猪', 'Xiǎozhū', 'Heo Con']],
  ['🐸', ['青蛙同学', 'Qīngwā tóngxué', 'Bạn Ếch']], ['🐯', ['老虎大哥', 'Lǎohǔ dàgē', 'Anh Hổ']], ['🐑', ['羊奶奶', 'Yáng nǎinai', 'Bà Cừu']],
  ['🐵', ['小猴子', 'Xiǎo hóuzi', 'Khỉ Con']], ['🐱', ['猫小姐', 'Māo xiǎojiě', 'Cô Mèo']], ['🐶', ['小狗', 'Xiǎogǒu', 'Cún Con']], ['🦉', ['猫头鹰老师', 'Māotóuyīng lǎoshī', 'Thầy Cú']]
]

// Khach khong noi ten hang, phai hieu hoan canh. ok: moi mon deu dung duoc, lay mot mon la xong.
export const RIDDLES = [
  { ok: ['water', 'tea', 'cola', 'juice'], stage: 0, say: ['我很渴，想喝点儿东西。', 'Wǒ hěn kě, xiǎng hē diǎnr dōngxi.', 'Mình khát quá, muốn uống chút gì đó.'] },
  { ok: ['apple', 'banana', 'watermelon', 'grape', 'strawberry'], stage: 0, say: ['医生说我要多吃水果。', 'Yīshēng shuō wǒ yào duō chī shuǐguǒ.', 'Bác sĩ bảo mình phải ăn nhiều hoa quả.'] },
  { ok: ['icecream'], stage: 0, say: ['天气太热了，我想吃又冰又甜的东西。', 'Tiānqì tài rè le, wǒ xiǎng chī yòu bīng yòu tián de dōngxi.', 'Trời nóng quá, mình muốn ăn món gì vừa lạnh vừa ngọt.'] },
  { ok: ['milk'], stage: 0, say: ['我的小猫饿了，它想喝白色的东西。', 'Wǒ de xiǎomāo è le, tā xiǎng hē báisè de dōngxi.', 'Mèo con của mình đói, nó muốn uống thứ gì màu trắng.'] },
  { ok: ['coffee', 'tea'], stage: 0, say: ['我昨天没睡好，现在很困，可是还要工作。', 'Wǒ zuótiān méi shuì hǎo, xiànzài hěn kùn, kěshì hái yào gōngzuò.', 'Hôm qua mình ngủ không ngon, giờ buồn ngủ lắm mà vẫn phải làm việc.'] },
  { ok: ['popcorn'], stage: 1, say: ['我们要去看电影，看电影的时候吃什么好呢？', 'Wǒmen yào qù kàn diànyǐng, kàn diànyǐng de shíhou chī shénme hǎo ne?', 'Bọn mình sắp đi xem phim, xem phim thì ăn gì ngon nhỉ?'] },
  { ok: ['noodles'], stage: 1, say: ['有热水吗？我想吃面，三分钟就能吃的那种。', 'Yǒu rèshuǐ ma? Wǒ xiǎng chī miàn, sān fēnzhōng jiù néng chī de nà zhǒng.', 'Có nước nóng không? Mình muốn ăn mì, loại ba phút là ăn được ấy.'] },
  { ok: ['lunchbox'], stage: 1, say: ['中午没时间做饭，我想买有米饭也有菜的。', 'Zhōngwǔ méi shíjiān zuòfàn, wǒ xiǎng mǎi yǒu mǐfàn yě yǒu cài de.', 'Trưa không có thời gian nấu, mình muốn mua loại có cả cơm cả thức ăn.'] },
  { ok: ['umbrella'], stage: 1, say: ['外面下雨了，我怎么回家啊？', 'Wàimiàn xià yǔ le, wǒ zěnme huí jiā a?', 'Bên ngoài mưa rồi, mình về nhà kiểu gì đây?'] },
  { ok: ['toothbrush'], stage: 1, say: ['我来旅游，忘了带刷牙的东西。', 'Wǒ lái lǚyóu, wàngle dài shuāyá de dōngxi.', 'Mình đi du lịch, quên mang đồ đánh răng.'] },
  { ok: ['soap'], stage: 1, say: ['孩子的手太脏了，我想买洗手的东西。', 'Háizi de shǒu tài zāng le, wǒ xiǎng mǎi xǐ shǒu de dōngxi.', 'Tay con mình bẩn quá, mình muốn mua thứ để rửa tay.'] },
  { ok: ['paper'], stage: 1, say: ['不好意思，洗手间里没有纸了！', 'Bù hǎoyìsi, xǐshǒujiān lǐ méiyǒu zhǐ le!', 'Ngại quá, trong nhà vệ sinh hết giấy rồi!'] },
  { ok: ['mask'], stage: 1, say: ['我感冒了，不想让别人也生病。', 'Wǒ gǎnmào le, bù xiǎng ràng biérén yě shēngbìng.', 'Mình bị cảm, không muốn làm người khác ốm theo.'] },
  { ok: ['sunglasses', 'cap'], stage: 1, say: ['太阳太大了，我的眼睛不舒服。', 'Tàiyáng tài dà le, wǒ de yǎnjing bù shūfu.', 'Nắng quá, mắt mình khó chịu.'] },
  { ok: ['battery'], stage: 2, say: ['遥控器没电了，不能看电视了。', 'Yáokòngqì méi diàn le, bù néng kàn diànshì le.', 'Điều khiển hết pin, không xem tivi được nữa.'] },
  { ok: ['earphones'], stage: 2, say: ['我想在地铁上听音乐，但是不想影响别人。', 'Wǒ xiǎng zài dìtiě shàng tīng yīnyuè, dànshì bù xiǎng yǐngxiǎng biérén.', 'Mình muốn nghe nhạc trên tàu điện ngầm nhưng không muốn làm phiền người khác.'] },
  { ok: ['bulb'], stage: 2, say: ['房间里的灯坏了，我想自己换一个。', 'Fángjiān lǐ de dēng huài le, wǒ xiǎng zìjǐ huàn yí gè.', 'Đèn trong phòng hỏng rồi, mình muốn tự thay cái khác.'] },
  { ok: ['torch'], stage: 2, say: ['我们晚上要去爬山，路上一盏灯也没有。', 'Wǒmen wǎnshang yào qù páshān, lùshang yì zhǎn dēng yě méiyǒu.', 'Tối nay bọn mình đi leo núi, trên đường chẳng có ngọn đèn nào.'] },
  { ok: ['ruler'], stage: 2, say: ['明天有数学课，我想知道这张纸有多长。', 'Míngtiān yǒu shùxué kè, wǒ xiǎng zhīdào zhè zhāng zhǐ yǒu duō cháng.', 'Mai có tiết toán, mình muốn biết tờ giấy này dài bao nhiêu.'] },
  { ok: ['scissors'], stage: 2, say: ['这个盒子我打不开，有没有可以剪的东西？', 'Zhège hézi wǒ dǎ bu kāi, yǒu méiyǒu kěyǐ jiǎn de dōngxi?', 'Cái hộp này mình không mở được, có gì cắt được không?'] },
  { ok: ['notebook'], stage: 2, say: ['老师让我们把生词都写下来，可是我没有纸了。', 'Lǎoshī ràng wǒmen bǎ shēngcí dōu xiě xiàlái, kěshì wǒ méiyǒu zhǐ le.', 'Cô bảo chép hết từ mới lại mà mình hết giấy rồi.'] },
  { ok: ['cake'], stage: 2, say: ['今天是我妈妈的生日，我想给她一个惊喜！', 'Jīntiān shì wǒ māma de shēngrì, wǒ xiǎng gěi tā yí gè jīngxǐ!', 'Hôm nay sinh nhật mẹ mình, mình muốn làm mẹ bất ngờ!'] },
  { ok: ['carrot'], stage: 3, say: ['我家的兔子最喜欢吃什么？它是橙色的，长长的。', 'Wǒ jiā de tùzi zuì xǐhuan chī shénme? Tā shì chéngsè de, chángcháng de.', 'Con thỏ nhà mình thích ăn gì nhất? Thứ đó màu cam, dài dài.'] },
  { ok: ['tomato'], stage: 3, say: ['我想做中国家常菜，鸡蛋已经有了，还差一种红色的。', 'Wǒ xiǎng zuò Zhōngguó jiācháng cài, jīdàn yǐjīng yǒu le, hái chà yì zhǒng hóngsè de.', 'Mình muốn nấu món nhà kiểu Trung Quốc, có trứng rồi, còn thiếu một thứ màu đỏ.'] },
  { ok: ['potato'], stage: 3, say: ['孩子想吃薯条，我打算自己在家做。', 'Háizi xiǎng chī shǔtiáo, wǒ dǎsuàn zìjǐ zài jiā zuò.', 'Con mình muốn ăn khoai tây chiên, mình định tự làm ở nhà.'] },
  { ok: ['watermelon'], stage: 3, say: ['我要最大的水果，外面是绿的，里面是红的。', 'Wǒ yào zuì dà de shuǐguǒ, wàimiàn shì lǜ de, lǐmiàn shì hóng de.', 'Mình muốn loại quả to nhất, ngoài xanh trong đỏ.'] },
  { ok: ['shampoo'], stage: 3, say: ['我刚运动完，头发都湿了，得好好洗一洗。', 'Wǒ gāng yùndòng wán, tóufa dōu shī le, děi hǎohǎo xǐ yi xǐ.', 'Mình vừa tập xong, tóc ướt hết, phải gội cho sạch.'] },
  { ok: ['broom'], stage: 3, say: ['客人马上就到，可是地上还很脏！', 'Kèrén mǎshàng jiù dào, kěshì dìshang hái hěn zāng!', 'Khách sắp đến rồi mà sàn nhà vẫn bẩn quá!'] },
  { ok: ['fish'], stage: 4, say: ['过年的时候，桌上一定要有它，因为“年年有余”。', 'Guònián de shíhou, zhuō shàng yídìng yào yǒu tā, yīnwèi “niánnián yǒu yú”.', 'Tết đến trên bàn nhất định phải có nó, vì “năm nào cũng dư dả”.'] },
  { ok: ['salt'], stage: 4, say: ['汤的味道太淡了，好像忘了放什么。', 'Tāng de wèidào tài dàn le, hǎoxiàng wàngle fàng shénme.', 'Canh nhạt quá, hình như quên cho gì đó.'] },
  { ok: ['honey'], stage: 4, say: ['我嗓子疼，想喝点儿甜的热水，但是不想放糖。', 'Wǒ sǎngzi téng, xiǎng hē diǎnr tián de rèshuǐ, dànshì bù xiǎng fàng táng.', 'Mình đau họng, muốn uống nước ấm ngọt ngọt nhưng không muốn cho đường.'] },
  { ok: ['rice'], stage: 4, say: ['家里的米吃完了，今天晚上没办法做饭。', 'Jiā lǐ de mǐ chī wán le, jīntiān wǎnshang méi bànfǎ zuòfàn.', 'Nhà hết gạo rồi, tối nay không nấu cơm được.'] },
  { ok: ['gloves'], stage: 4, say: ['我骑车上班，早上风大，手指都冻红了。', 'Wǒ qí chē shàngbān, zǎoshang fēng dà, shǒuzhǐ dōu dòng hóng le.', 'Mình đạp xe đi làm, sáng gió to, ngón tay lạnh đỏ cả lên.'] },
  { ok: ['scarf'], stage: 4, say: ['北方冬天特别冷，我怕脖子着凉。', 'Běifāng dōngtiān tèbié lěng, wǒ pà bózi zháoliáng.', 'Miền Bắc mùa đông rất lạnh, mình sợ bị lạnh cổ.'] },
  { ok: ['teddy'], stage: 4, say: ['我女儿晚上不敢一个人睡，我想给她找个毛茸茸的朋友。', 'Wǒ nǚ\'ér wǎnshang bù gǎn yí gè rén shuì, wǒ xiǎng gěi tā zhǎo gè máoróngróng de péngyou.', 'Con gái mình tối không dám ngủ một mình, mình muốn tìm cho bé một người bạn lông xù.'] },
  { ok: ['socks'], stage: 4, say: ['在家不穿鞋，脚有点儿冷。', 'Zài jiā bù chuān xié, jiǎo yǒudiǎnr lěng.', 'Ở nhà không đi giày, chân hơi lạnh.'] }
]

// Tin buoi sang: doan mon se ban chay. ok: cac mon hop ly, con lai la mon gay nhieu.
export const NEWS = [
  { icon: '📻', ok: ['water', 'cola', 'juice', 'icecream', 'watermelon', 'sunglasses', 'cap'], say: ['今天天气非常热。', 'Jīntiān tiānqì fēicháng rè.', 'Hôm nay trời cực kỳ nóng.'] },
  { icon: '📻', ok: ['tea', 'coffee', 'noodles', 'bubble', 'bun', 'scarf', 'gloves', 'socks'], say: ['今天很冷，大家都想吃点儿热的、喝点儿热的。', 'Jīntiān hěn lěng, dàjiā dōu xiǎng chī diǎnr rè de, hē diǎnr rè de.', 'Hôm nay rất lạnh, ai cũng muốn ăn uống thứ gì nóng.'] },
  { icon: '💬', ok: ['bread', 'egg', 'bun', 'milk', 'sandwich'], say: ['附近的饭馆今天早上不开门，大家没地方吃早饭。', 'Fùjìn de fànguǎn jīntiān zǎoshang bù kāimén, dàjiā méi dìfang chī zǎofàn.', 'Quán ăn gần đây sáng nay nghỉ, mọi người không có chỗ ăn sáng.'] },
  { icon: '🏫', ok: ['apple', 'banana', 'grape', 'strawberry', 'watermelon'], say: ['学校告诉学生：每天吃一个水果，身体好。', 'Xuéxiào gàosu xuésheng: měi tiān chī yí gè shuǐguǒ, shēntǐ hǎo.', 'Nhà trường nhắc học sinh: mỗi ngày ăn một loại quả thì khỏe.'] },
  { icon: '📻', ok: ['umbrella'], say: ['下午有大雨，出门的人要小心。', 'Xiàwǔ yǒu dà yǔ, chūmén de rén yào xiǎoxīn.', 'Chiều có mưa to, ai ra ngoài nhớ cẩn thận.'] },
  { icon: '🎬', ok: ['popcorn', 'cola'], say: ['旁边的电影院今天买一张票，送一张票。', 'Pángbiān de diànyǐngyuàn jīntiān mǎi yì zhāng piào, sòng yì zhāng piào.', 'Rạp phim bên cạnh hôm nay mua một vé tặng một vé.'] },
  { icon: '🏢', ok: ['coffee', 'noodles', 'lunchbox', 'bubble'], say: ['对面公司今天要加班到晚上十点。', 'Duìmiàn gōngsī jīntiān yào jiābān dào wǎnshang shí diǎn.', 'Công ty đối diện hôm nay tăng ca đến 10 giờ tối.'] },
  { icon: '🏫', ok: ['pencil', 'notebook', 'ruler'], say: ['明天附近的学校开学。', 'Míngtiān fùjìn de xuéxiào kāixué.', 'Ngày mai trường học gần đây khai giảng.'] },
  { icon: '💡', ok: ['torch', 'battery'], say: ['通知：今天晚上八点到十一点停电。', 'Tōngzhī: jīntiān wǎnshang bā diǎn dào shíyī diǎn tíngdiàn.', 'Thông báo: tối nay từ 8 giờ đến 11 giờ mất điện.'] },
  { icon: '💝', ok: ['chocolate', 'cake', 'teddy'], say: ['今天是情人节，很多人想送礼物。', 'Jīntiān shì Qíngrén Jié, hěn duō rén xiǎng sòng lǐwù.', 'Hôm nay là lễ Tình nhân, nhiều người muốn tặng quà.'] },
  { icon: '🌫️', ok: ['mask'], say: ['今天空气质量很差，请大家出门保护好自己。', 'Jīntiān kōngqì zhìliàng hěn chà, qǐng dàjiā chūmén bǎohù hǎo zìjǐ.', 'Hôm nay chất lượng không khí rất kém, mọi người ra ngoài nhớ bảo vệ mình.'] },
  { icon: '🧳', ok: ['toothbrush', 'soap', 'shampoo'], say: ['一个旅游团住进了旁边的宾馆，可是宾馆不提供洗漱用品。', 'Yí gè lǚyóu tuán zhùjìnle pángbiān de bīnguǎn, kěshì bīnguǎn bù tígōng xǐshù yòngpǐn.', 'Một đoàn du lịch vừa vào khách sạn bên cạnh, nhưng khách sạn không có đồ vệ sinh cá nhân.'] },
  { icon: '🥗', ok: ['cabbage', 'tomato', 'carrot', 'potato'], say: ['市场今天休息，附近的人买不到新鲜蔬菜。', 'Shìchǎng jīntiān xiūxi, fùjìn de rén mǎi bu dào xīnxiān shūcài.', 'Chợ hôm nay nghỉ, người quanh đây không mua được rau tươi.'] },
  { icon: '🧨', ok: ['fish', 'beef', 'shrimp', 'chicken', 'rice'], say: ['后天就是春节，家家都在准备年夜饭。', 'Hòutiān jiù shì Chūn Jié, jiājiā dōu zài zhǔnbèi niányèfàn.', 'Ngày kia là Tết, nhà nhà đều chuẩn bị bữa cơm tất niên.'] },
  { icon: '❄️', ok: ['scarf', 'gloves', 'socks'], say: ['气温突然降了十度，很多人没带够衣服。', 'Qìwēn tūrán jiàngle shí dù, hěn duō rén méi dàigòu yīfu.', 'Nhiệt độ đột ngột giảm 10 độ, nhiều người không mang đủ quần áo.'] },
  { icon: '🧽', ok: ['broom', 'soap', 'basket'], say: ['这个周末小区举行大扫除活动。', 'Zhège zhōumò xiǎoqū jǔxíng dà sǎochú huódòng.', 'Cuối tuần này khu nhà tổ chức tổng vệ sinh.'] }
]

export const HELLOS = [['你好！', 'Nǐ hǎo!', 'Xin chào!'], ['老板，', 'Lǎobǎn,', 'Chủ quán ơi,'], ['熊猫老板，早！', 'Xióngmāo lǎobǎn, zǎo!', 'Chào buổi sáng chủ quán gấu!'], ['您好！', 'Nín hǎo!', 'Xin chào ạ!']]
export const THANKS = [
  ['谢谢老板！', 'Xièxie lǎobǎn!', 'Cảm ơn chủ quán!'], ['太好了，就是这个！', 'Tài hǎo le, jiù shì zhège!', 'Tuyệt quá, đúng thứ này!'],
  ['你真懂我！', 'Nǐ zhēn dǒng wǒ!', 'Bạn hiểu mình ghê!'], ['明天我还来！', 'Míngtiān wǒ hái lái!', 'Mai mình lại đến!'], ['这家店真不错！', 'Zhè jiā diàn zhēn búcuò!', 'Cửa hàng này hay thật!']
]
export const WRONGS = [
  ['不对，不对。', 'Bú duì, bú duì.', 'Không phải, không phải.'], ['嗯……我要的不是这个。', 'Ng… wǒ yào de bú shì zhège.', 'Ừm… mình không cần thứ này.'], ['您再看看？', 'Nín zài kànkan?', 'Bạn xem lại giúp nhé?']
]
