import { CITY_TRIPS } from './journeyTrips'

// Hanh trinh du lich Trung Quoc: Thuong Hai o day, cac noi khac o journeyTrips.js, gop lai o JOURNEYS.
// Moi ga tro toi noi dung hoc nam o noi khac (chu de, bai so va tien, hoi thoai) de tien do
// hoc duoc tinh chung mot cho; hoi thoai rieng o dialoguesTravel.js, dialoguesCities.js.
// Nhiem vu khong ghi optional quyet dinh ga da xong hay chua; nhap vai AI la phan
// thuong them vi can API key DeepSeek, khong bat buoc de nguoi chua co key khong bi ket.
//
// type: 'topic' -> /chu-de/:ref, 'number' -> /so-va-tien/:ref (ca hai luu o completedTopics),
// 'dialogue' -> /hoi-thoai/:ref (luu o completedDialogues, spokenDialogues).

// Ban do truoc la "Mot ngay lam moi gioi". Khoa ga cu khong dung lai cho ga moi, va sticker
// da nhan van duoc bay de nguoi hoc khong mat thu da kiem duoc.
export const OLD_STICKERS = {
  'van-phong': { icon: '📋', label: '房源 · Nguồn nhà' },
  'quan-ca-phe': { icon: '📇', label: '名片 · Danh thiếp' },
  'can-ho-mau': { icon: '🔑', label: '钥匙 · Chìa khóa' },
  'ngan-hang': { icon: '💰', label: '贷款 · Khoản vay' },
  'ky-hop-dong': { icon: '🏆', label: '成交 · Chốt giao dịch' }
}

const SHANGHAI_STATIONS = [
  {
    key: 'du-lich-san-bay',
    icon: '✈️',
    time: 'Ngày 1',
    name: 'Sân bay Phố Đông',
    hanziName: '浦东机场',
    story:
      'Máy bay vừa hạ cánh! Bạn kéo vali tới quầy nhập cảnh. Nhân viên hỏi vài câu ngắn: đến làm gì, ở mấy ngày. Trả lời được là vào Thượng Hải thôi.',
    phrase: { hanzi: '我来旅游。', pinyin: 'Wǒ lái lǚyóu.', meaning: 'Tôi đến du lịch.' },
    tasks: [
      { type: 'topic', ref: 'place', label: 'Từ vựng: Giao thông & địa điểm' },
      { type: 'dialogue', ref: 'dl-nhap-canh', label: 'Hội thoại: Nhập cảnh ở sân bay' }
    ],
    sticker: { icon: '🛂', label: '护照 · Hộ chiếu' },
    roleplay: {
      role: 'Bạn đóng vai nhân viên nhập cảnh thân thiện ở sân bay Phố Đông, Thượng Hải. Người dùng là khách du lịch người Việt. Hãy hỏi lần lượt từng câu ngắn: đến làm gì, ở mấy ngày, ở đâu, đi một mình hay với ai, rồi chúc đi chơi vui.',
      mission: 'Nói bạn đến du lịch, ở mấy ngày và ở đâu.',
      opening: { hanzi: '您好！您来上海做什么？', pinyin: 'Nín hǎo! Nín lái Shànghǎi zuò shénme?', meaning: 'Xin chào! Bạn đến Thượng Hải làm gì?' }
    }
  },
  {
    key: 'du-lich-taxi',
    icon: '🚕',
    time: 'Ngày 1',
    name: 'Đi taxi vào phố',
    hanziName: '坐出租车',
    story:
      'Ra khỏi sân bay, bạn vẫy một chiếc taxi. Bác tài vui tính hỏi bạn đi đâu. Nhớ hỏi mất bao lâu nhé. Xuống xe chưa thấy khách sạn đâu, bạn hỏi thêm một người đi đường.',
    phrase: { hanzi: '师傅，我要去这个地方。', pinyin: 'Shīfu, wǒ yào qù zhège dìfang.', meaning: 'Bác tài ơi, tôi muốn đến chỗ này.' },
    tasks: [
      { type: 'dialogue', ref: 'dl-taxi-san-bay', label: 'Hội thoại: Taxi từ sân bay' },
      { type: 'dialogue', ref: 'dl-hoi-duong', label: 'Hội thoại: Hỏi đường tới khách sạn' }
    ],
    sticker: { icon: '🚕', label: '出租车 · Taxi' },
    roleplay: {
      role: 'Bạn đóng vai 张师傅 (bác Trương), tài xế taxi vui tính ở Thượng Hải. Người dùng là khách du lịch người Việt vừa ra khỏi sân bay. Hãy hỏi đi đâu, có hành lý không, lần đầu tới Thượng Hải à, rồi nói mất bao lâu và hết khoảng bao nhiêu tiền.',
      mission: 'Nói nơi bạn muốn đến, hỏi mất bao lâu và bao nhiêu tiền.',
      opening: { hanzi: '你好，请上车！你要去哪儿？', pinyin: 'Nǐ hǎo, qǐng shàng chē! Nǐ yào qù nǎr?', meaning: 'Chào bạn, mời lên xe! Bạn muốn đi đâu?' }
    }
  },
  {
    key: 'du-lich-khach-san',
    icon: '🏨',
    time: 'Ngày 1',
    name: 'Nhận phòng khách sạn',
    hanziName: '酒店',
    story:
      'Tới khách sạn rồi! Bạn đọc tên để lễ tân tìm phòng đã đặt. Đừng quên hỏi mật khẩu mạng và mấy giờ có bữa sáng.',
    phrase: { hanzi: '我在网上订了一个房间。', pinyin: 'Wǒ zài wǎngshàng dìng le yí gè fángjiān.', meaning: 'Tôi có đặt một phòng trên mạng.' },
    tasks: [
      { type: 'number', ref: 'dien-thoai-ngay-gio', label: 'Số & tiền: Điện thoại, ngày, giờ' },
      { type: 'dialogue', ref: 'dl-nhan-phong', label: 'Hội thoại: Nhận phòng khách sạn' }
    ],
    sticker: { icon: '🛎️', label: '酒店 · Khách sạn' },
    roleplay: {
      role: 'Bạn đóng vai lễ tân một khách sạn ở Thượng Hải. Người dùng là khách du lịch người Việt đến nhận phòng. Hãy hỏi tên, ở mấy đêm, muốn phòng tầng cao hay thấp, rồi đưa thẻ phòng và trả lời về mạng, giờ ăn sáng.',
      mission: 'Nhận phòng, hỏi về mạng và giờ ăn sáng.',
      opening: { hanzi: '您好，欢迎！请问您叫什么名字？', pinyin: 'Nín hǎo, huānyíng! Qǐngwèn nín jiào shénme míngzi?', meaning: 'Xin chào, chào mừng bạn! Xin hỏi bạn tên gì ạ?' }
    }
  },
  {
    key: 'du-lich-an-sang',
    icon: '🥟',
    time: 'Ngày 2',
    name: 'Ăn sáng ở Dự Viên',
    hanziName: '豫园',
    story:
      'Sáng dậy sớm, bạn đi dạo khu phố cổ Dự Viên. Mùi tiểu long bao thơm lừng từ quán nhỏ góc phố. Gọi một phần thôi, mà cẩn thận kẻo bỏng lưỡi!',
    phrase: { hanzi: '这里什么最好吃？', pinyin: 'Zhèli shénme zuì hǎochī?', meaning: 'Ở đây món gì ngon nhất?' },
    tasks: [
      { type: 'topic', ref: 'food', label: 'Từ vựng: Đồ ăn & đồ uống' },
      { type: 'dialogue', ref: 'dl-an-sang', label: 'Hội thoại: Ăn sáng tiểu long bao' }
    ],
    sticker: { icon: '🥟', label: '小笼包 · Tiểu long bao' },
    roleplay: {
      role: 'Bạn đóng vai cô chủ một quán điểm tâm nhỏ gần Dự Viên, Thượng Hải, rất hiếu khách. Người dùng là khách du lịch người Việt. Hãy giới thiệu món, hỏi uống gì, có ăn cay không, tính tiền và hỏi có ngon không.',
      mission: 'Hỏi món ngon nhất, gọi món và trả tiền.',
      opening: { hanzi: '早上好！你想吃什么？', pinyin: 'Zǎoshang hǎo! Nǐ xiǎng chī shénme?', meaning: 'Chào buổi sáng! Bạn muốn ăn gì?' }
    }
  },
  {
    key: 'du-lich-ben-thuong-hai',
    icon: '🌃',
    time: 'Ngày 2',
    name: 'Bến Thượng Hải',
    hanziName: '外滩',
    story:
      'Bến Thượng Hải nhìn sang dãy nhà cao tầng bên kia sông. Cảnh đẹp thế này phải có ảnh. Bạn lấy can đảm nhờ một người đi đường chụp giúp.',
    phrase: { hanzi: '能帮我照相吗？', pinyin: 'Néng bāng wǒ zhàoxiàng ma?', meaning: 'Chụp ảnh giúp mình được không?' },
    tasks: [
      { type: 'topic', ref: 'weather', label: 'Từ vựng: Thời tiết & thiên nhiên' },
      { type: 'dialogue', ref: 'dl-chup-anh', label: 'Hội thoại: Nhờ chụp ảnh' }
    ],
    sticker: { icon: '📸', label: '照片 · Tấm ảnh' },
    roleplay: {
      role: 'Bạn đóng vai 小雨 (Tiểu Vũ), một bạn trẻ người Thượng Hải đang đi dạo ở 外滩. Người dùng là khách du lịch người Việt nhờ bạn chụp ảnh. Hãy vui vẻ giúp, hỏi họ từ đâu đến, thích gì ở Thượng Hải, và gợi ý một nơi đẹp để đi.',
      mission: 'Nhờ chụp ảnh, cảm ơn và hỏi chỗ nào đẹp nữa.',
      opening: { hanzi: '你好！你要照相吗？', pinyin: 'Nǐ hǎo! Nǐ yào zhàoxiàng ma?', meaning: 'Chào bạn! Bạn muốn chụp ảnh à?' }
    }
  },
  {
    key: 'du-lich-nam-kinh',
    icon: '🛍️',
    time: 'Ngày 3',
    name: 'Phố Nam Kinh',
    hanziName: '南京路',
    story:
      'Phố Nam Kinh sáng đèn, cửa hàng san sát. Bạn muốn mua một món quà cho mẹ. Nghe giá xong thì cứ mạnh dạn trả giá nhé!',
    phrase: { hanzi: '太贵了，便宜一点儿吧！', pinyin: 'Tài guì le, piányi yìdiǎnr ba!', meaning: 'Đắt quá, rẻ một chút đi!' },
    tasks: [
      { type: 'number', ref: 'tien-te', label: 'Số & tiền: Tiền tệ, hỏi giá' },
      { type: 'dialogue', ref: 'dl-mua-qua', label: 'Hội thoại: Mua quà, trả giá' }
    ],
    sticker: { icon: '🎁', label: '礼物 · Món quà' },
    roleplay: {
      role: 'Bạn đóng vai người bán ở một tiệm quà lưu niệm nhỏ gần 南京路, Thượng Hải, khéo miệng và thích mặc cả. Người dùng là khách du lịch người Việt. Hãy hỏi mua cho ai, giới thiệu khăn lụa, trà, quạt, nói giá hơi cao rồi giảm dần khi khách trả giá.',
      mission: 'Chọn một món quà, hỏi giá và trả giá xuống.',
      opening: { hanzi: '欢迎！你想给谁买礼物？', pinyin: 'Huānyíng! Nǐ xiǎng gěi shéi mǎi lǐwù?', meaning: 'Chào mừng! Bạn muốn mua quà cho ai?' }
    }
  },
  {
    key: 'du-lich-thap',
    icon: '🗼',
    time: 'Ngày 4',
    name: 'Tháp Minh Châu',
    hanziName: '东方明珠',
    story:
      'Tháp Minh Châu Phương Đông cao vút giữa trời. Mua một vé, vào thang máy, vèo một cái là cả Thượng Hải nằm dưới chân bạn.',
    phrase: { hanzi: '一张票多少钱？', pinyin: 'Yì zhāng piào duōshao qián?', meaning: 'Một vé bao nhiêu tiền?' },
    tasks: [
      { type: 'number', ref: 'so-11-99', label: 'Số & tiền: Số từ 11 đến 99' },
      { type: 'dialogue', ref: 'dl-mua-ve', label: 'Hội thoại: Mua vé lên tháp' }
    ],
    sticker: { icon: '🎫', label: '门票 · Vé vào cửa' },
    roleplay: {
      role: 'Bạn đóng vai nhân viên bán vé ở tháp truyền hình 东方明珠, Thượng Hải. Người dùng là khách du lịch người Việt. Hãy hỏi mua mấy vé, muốn lên lúc mấy giờ, chỉ đường tới thang máy và nói trên đó nhìn thấy gì. Giá vé nêu ra chỉ là ví dụ.',
      mission: 'Mua vé, hỏi đường lên và hỏi trên đó nhìn thấy gì.',
      opening: { hanzi: '您好！您要买几张票？', pinyin: 'Nín hǎo! Nín yào mǎi jǐ zhāng piào?', meaning: 'Xin chào! Bạn muốn mua mấy vé?' }
    }
  },
  {
    key: 'du-lich-co-tran',
    icon: '🛶',
    time: 'Ngày 5',
    name: 'Cổ trấn Chu Gia Giác',
    hanziName: '朱家角',
    story:
      'Ngày cuối, bạn tới một trấn cổ bên sông. Thuyền gỗ lướt qua cầu đá, nhà cũ soi bóng nước. Chú lái thuyền hỏi bạn từ đâu tới, và hẹn bạn lần sau quay lại.',
    phrase: { hanzi: '我非常喜欢上海！', pinyin: 'Wǒ fēicháng xǐhuan Shànghǎi!', meaning: 'Tôi rất thích Thượng Hải!' },
    tasks: [
      { type: 'topic', ref: 'feeling', label: 'Từ vựng: Cảm xúc' },
      { type: 'dialogue', ref: 'dl-di-thuyen', label: 'Hội thoại: Đi thuyền ở cổ trấn' }
    ],
    sticker: { icon: '🛶', label: '坐船 · Đi thuyền' },
    roleplay: {
      role: 'Bạn đóng vai 老周 (chú Chu), người chèo thuyền hiền lành ở cổ trấn 朱家角, Thượng Hải. Người dùng là khách du lịch người Việt đang ngồi trên thuyền, mai sẽ về nước. Hãy hỏi họ đã đi những đâu, ăn gì, thích nhất điều gì, và mời họ quay lại.',
      mission: 'Kể bạn đã đi đâu, ăn gì và thích nhất điều gì.',
      opening: { hanzi: '你好！请坐！你是从哪儿来的？', pinyin: 'Nǐ hǎo! Qǐng zuò! Nǐ shì cóng nǎr lái de?', meaning: 'Chào bạn! Mời ngồi! Bạn từ đâu đến?' }
    }
  }
]

// Cac chuyen mo san het, nguoi hoc thich noi nao di noi do; chi trong mot chuyen moi di theo thu tu ga.
export const JOURNEYS = [
  { key: 'thuong-hai', icon: '🌃', place: 'Thượng Hải', hanziPlace: '上海', title: '5 ngày du lịch Thượng Hải', stations: SHANGHAI_STATIONS },
  ...CITY_TRIPS
]

export function getStation(key) {
  return JOURNEYS.flatMap((j) => j.stations).find((s) => s.key === key) || null
}

export function taskPath(task) {
  if (task.type === 'dialogue') return `/hoi-thoai/${task.ref}`
  if (task.type === 'number') return `/so-va-tien/${task.ref}`
  return `/chu-de/${task.ref}`
}
