// Hoi thoai du lich cho ban do Hanh trinh (data/journey.js), hien o muc Du lich trong dialogues.js.
// Vai B luon la nguoi hoc di du lich. Ten rieng va mon an ngoai HSK (外滩, 小笼包, 丝巾) co y giu lai.
export const TRAVEL_DIALOGUES = [
  {
    key: 'dl-nhap-canh',
    icon: '🛂',
    title: 'Nhập cảnh ở sân bay',
    level: 'HSK2',
    roles: { A: 'Nhân viên', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '您好！请给我您的护照。', pinyin: 'Nín hǎo! Qǐng gěi wǒ nín de hùzhào.', meaning: 'Chào anh/chị! Cho tôi xem hộ chiếu.' },
      { speaker: 'B', hanzi: '给您。', pinyin: 'Gěi nín.', meaning: 'Đây ạ.' },
      { speaker: 'A', hanzi: '您来上海做什么？', pinyin: 'Nín lái Shànghǎi zuò shénme?', meaning: 'Anh/chị đến Thượng Hải làm gì?' },
      { speaker: 'B', hanzi: '我来旅游。', pinyin: 'Wǒ lái lǚyóu.', meaning: 'Tôi đến du lịch.' },
      { speaker: 'A', hanzi: '您住几天？', pinyin: 'Nín zhù jǐ tiān?', meaning: 'Anh/chị ở mấy ngày?' },
      { speaker: 'B', hanzi: '五天。', pinyin: 'Wǔ tiān.', meaning: 'Năm ngày.' },
      { speaker: 'A', hanzi: '好了。欢迎来上海！', pinyin: 'Hǎo le. Huānyíng lái Shànghǎi!', meaning: 'Xong rồi. Chào mừng đến Thượng Hải!' },
      { speaker: 'B', hanzi: '谢谢！', pinyin: 'Xièxie!', meaning: 'Cảm ơn!' }
    ]
  },
  {
    key: 'dl-taxi-san-bay',
    icon: '🚕',
    title: 'Taxi từ sân bay',
    level: 'HSK2',
    roles: { A: 'Bác tài', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '师傅，您好！我要去这个酒店。', pinyin: 'Shīfu, nín hǎo! Wǒ yào qù zhège jiǔdiàn.', meaning: 'Chào bác tài! Cháu muốn đến khách sạn này.' },
      { speaker: 'A', hanzi: '好的，请上车！你是来旅游的吗？', pinyin: 'Hǎo de, qǐng shàngchē! Nǐ shì lái lǚyóu de ma?', meaning: 'Được, mời lên xe! Cháu đến du lịch à?' },
      { speaker: 'B', hanzi: '是，我第一次来上海。', pinyin: 'Shì, wǒ dì-yī cì lái Shànghǎi.', meaning: 'Vâng, lần đầu cháu đến Thượng Hải.' },
      { speaker: 'A', hanzi: '欢迎，欢迎！', pinyin: 'Huānyíng, huānyíng!', meaning: 'Chào mừng, chào mừng!' },
      { speaker: 'B', hanzi: '师傅，到酒店要多长时间？', pinyin: 'Shīfu, dào jiǔdiàn yào duō cháng shíjiān?', meaning: 'Bác ơi, đến khách sạn mất bao lâu ạ?' },
      { speaker: 'A', hanzi: '五十分钟。你可以休息一下。', pinyin: 'Wǔshí fēnzhōng. Nǐ kěyǐ xiūxi yíxià.', meaning: 'Năm mươi phút. Cháu nghỉ một chút đi.' },
      { speaker: 'B', hanzi: '好的，谢谢您！', pinyin: 'Hǎo de, xièxie nín!', meaning: 'Vâng, cảm ơn bác!' },
      { speaker: 'A', hanzi: '到了！酒店就在前面。', pinyin: 'Dào le! Jiǔdiàn jiù zài qiánmiàn.', meaning: 'Đến rồi! Khách sạn ở ngay phía trước.' }
    ]
  },
  {
    key: 'dl-hoi-duong',
    icon: '🧭',
    title: 'Hỏi đường tới khách sạn',
    level: 'HSK2',
    roles: { A: 'Người đi đường', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '请问，这个酒店在哪儿？', pinyin: 'Qǐngwèn, zhège jiǔdiàn zài nǎr?', meaning: 'Xin hỏi, khách sạn này ở đâu ạ?' },
      { speaker: 'A', hanzi: '往前走，再往右走。', pinyin: 'Wǎng qián zǒu, zài wǎng yòu zǒu.', meaning: 'Đi thẳng, rồi rẽ phải.' },
      { speaker: 'B', hanzi: '远不远？', pinyin: 'Yuǎn bu yuǎn?', meaning: 'Có xa không ạ?' },
      { speaker: 'A', hanzi: '不远，走五分钟就到。', pinyin: 'Bù yuǎn, zǒu wǔ fēnzhōng jiù dào.', meaning: 'Không xa, đi năm phút là tới.' },
      { speaker: 'B', hanzi: '是那个很高的楼吗？', pinyin: 'Shì nàge hěn gāo de lóu ma?', meaning: 'Có phải tòa nhà rất cao kia không ạ?' },
      { speaker: 'A', hanzi: '不是，酒店在它的旁边。', pinyin: 'Bú shì, jiǔdiàn zài tā de pángbiān.', meaning: 'Không phải, khách sạn ở bên cạnh nó.' },
      { speaker: 'B', hanzi: '知道了，谢谢您！', pinyin: 'Zhīdào le, xièxie nín!', meaning: 'Tôi biết rồi, cảm ơn anh/chị!' },
      { speaker: 'A', hanzi: '不客气！', pinyin: 'Bú kèqi!', meaning: 'Không có gì!' }
    ]
  },
  {
    key: 'dl-nhan-phong',
    icon: '🏨',
    title: 'Nhận phòng khách sạn',
    level: 'HSK2',
    roles: { A: 'Lễ tân', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '您好！请问您叫什么名字？', pinyin: 'Nín hǎo! Qǐngwèn nín jiào shénme míngzi?', meaning: 'Xin chào! Xin hỏi anh/chị tên gì ạ?' },
      { speaker: 'B', hanzi: '我叫李安。我在网上订了一个房间。', pinyin: 'Wǒ jiào Lǐ Ān. Wǒ zài wǎngshàng dìng le yí gè fángjiān.', meaning: 'Tôi tên Lý An. Tôi có đặt một phòng trên mạng.' },
      { speaker: 'A', hanzi: '找到了。一个人，住四个晚上，对吗？', pinyin: 'Zhǎodào le. Yí gè rén, zhù sì gè wǎnshang, duì ma?', meaning: 'Thấy rồi ạ. Một người, ở bốn đêm, đúng không ạ?' },
      { speaker: 'B', hanzi: '对。房间里能上网吗？', pinyin: 'Duì. Fángjiān lǐ néng shàngwǎng ma?', meaning: 'Đúng. Trong phòng có vào mạng được không?' },
      { speaker: 'A', hanzi: '能。您的房间在八楼，这是房卡。', pinyin: 'Néng. Nín de fángjiān zài bā lóu, zhè shì fángkǎ.', meaning: 'Được ạ. Phòng của anh/chị ở tầng tám, đây là thẻ phòng.' },
      { speaker: 'B', hanzi: '几点吃早饭？', pinyin: 'Jǐ diǎn chī zǎofàn?', meaning: 'Mấy giờ ăn sáng?' },
      { speaker: 'A', hanzi: '早上七点到十点，在二楼。', pinyin: 'Zǎoshang qī diǎn dào shí diǎn, zài èr lóu.', meaning: 'Từ bảy giờ đến mười giờ sáng, ở tầng hai.' },
      { speaker: 'B', hanzi: '好的，谢谢！', pinyin: 'Hǎo de, xièxie!', meaning: 'Vâng, cảm ơn!' }
    ]
  },
  {
    key: 'dl-an-sang',
    icon: '🥟',
    title: 'Ăn sáng tiểu long bao',
    level: 'HSK2',
    roles: { A: 'Chủ quán', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '您好！您想吃什么？', pinyin: 'Nín hǎo! Nín xiǎng chī shénme?', meaning: 'Chào bạn! Bạn muốn ăn gì?' },
      { speaker: 'B', hanzi: '这里什么最好吃？', pinyin: 'Zhèli shénme zuì hǎochī?', meaning: 'Ở đây món gì ngon nhất?' },
      { speaker: 'A', hanzi: '小笼包！我们的小笼包很有名。', pinyin: 'Xiǎolóngbāo! Wǒmen de xiǎolóngbāo hěn yǒumíng.', meaning: 'Tiểu long bao! Tiểu long bao quán tôi nổi tiếng lắm.' },
      { speaker: 'B', hanzi: '好，我要小笼包，还要一杯热茶。', pinyin: 'Hǎo, wǒ yào xiǎolóngbāo, hái yào yì bēi rè chá.', meaning: 'Được, cho tôi tiểu long bao và một cốc trà nóng.' },
      { speaker: 'A', hanzi: '一共三十块。', pinyin: 'Yígòng sānshí kuài.', meaning: 'Tổng cộng ba mươi tệ.' },
      { speaker: 'B', hanzi: '给您钱。', pinyin: 'Gěi nín qián.', meaning: 'Gửi cô tiền.' },
      { speaker: 'A', hanzi: '慢慢吃，小心，很热！', pinyin: 'Mànmàn chī, xiǎoxīn, hěn rè!', meaning: 'Ăn từ từ nhé, cẩn thận, nóng lắm!' },
      { speaker: 'B', hanzi: '真好吃！明天我还来！', pinyin: 'Zhēn hǎochī! Míngtiān wǒ hái lái!', meaning: 'Ngon thật! Mai tôi lại đến!' }
    ]
  },
  {
    key: 'dl-chup-anh',
    icon: '📸',
    title: 'Nhờ chụp ảnh ở Bến Thượng Hải',
    level: 'HSK2',
    roles: { A: 'Người đi đường', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '你好！能帮我照相吗？', pinyin: 'Nǐ hǎo! Néng bāng wǒ zhàoxiàng ma?', meaning: 'Chào bạn! Chụp ảnh giúp mình được không?' },
      { speaker: 'A', hanzi: '可以！你站在这儿吧。', pinyin: 'Kěyǐ! Nǐ zhàn zài zhèr ba.', meaning: 'Được chứ! Bạn đứng ở đây đi.' },
      { speaker: 'B', hanzi: '我想照后边的高楼。', pinyin: 'Wǒ xiǎng zhào hòubian de gāo lóu.', meaning: 'Mình muốn chụp cả mấy tòa nhà cao phía sau.' },
      { speaker: 'A', hanzi: '没问题。笑一笑！一、二、三！', pinyin: 'Méi wèntí. Xiào yi xiào! Yī, èr, sān!', meaning: 'Không vấn đề. Cười lên nào! Một, hai, ba!' },
      { speaker: 'B', hanzi: '谢谢你！照片真好看！', pinyin: 'Xièxie nǐ! Zhàopiàn zhēn hǎokàn!', meaning: 'Cảm ơn bạn! Ảnh đẹp thật!' },
      { speaker: 'A', hanzi: '不客气。晚上这里更好看。', pinyin: 'Bú kèqi. Wǎnshang zhèli gèng hǎokàn.', meaning: 'Không có gì. Buổi tối ở đây còn đẹp hơn.' },
      { speaker: 'B', hanzi: '真的吗？晚上我再来！', pinyin: 'Zhēnde ma? Wǎnshang wǒ zài lái!', meaning: 'Thật à? Tối mình lại đến!' }
    ]
  },
  {
    key: 'dl-mua-qua',
    icon: '🎁',
    title: 'Mua quà ở đường Nam Kinh',
    level: 'HSK2',
    roles: { A: 'Người bán', B: 'Bạn' },
    lines: [
      { speaker: 'A', hanzi: '欢迎！您想买什么？', pinyin: 'Huānyíng! Nín xiǎng mǎi shénme?', meaning: 'Chào mừng! Bạn muốn mua gì?' },
      { speaker: 'B', hanzi: '我想给妈妈买一个礼物。', pinyin: 'Wǒ xiǎng gěi māma mǎi yí gè lǐwù.', meaning: 'Mình muốn mua một món quà cho mẹ.' },
      { speaker: 'A', hanzi: '这条红丝巾怎么样？', pinyin: 'Zhè tiáo hóng sījīn zěnmeyàng?', meaning: 'Chiếc khăn lụa đỏ này thì sao?' },
      { speaker: 'B', hanzi: '很漂亮！多少钱？', pinyin: 'Hěn piàoliang! Duōshao qián?', meaning: 'Đẹp quá! Bao nhiêu tiền?' },
      { speaker: 'A', hanzi: '两百块。', pinyin: 'Liǎngbǎi kuài.', meaning: 'Hai trăm tệ.' },
      { speaker: 'B', hanzi: '太贵了，便宜一点儿吧！', pinyin: 'Tài guì le, piányi yìdiǎnr ba!', meaning: 'Đắt quá, rẻ một chút đi!' },
      { speaker: 'A', hanzi: '一百八十块，行吗？', pinyin: 'Yìbǎi bāshí kuài, xíng ma?', meaning: 'Một trăm tám mươi tệ, được không?' },
      { speaker: 'B', hanzi: '行，我买一条。', pinyin: 'Xíng, wǒ mǎi yì tiáo.', meaning: 'Được, mình mua một chiếc.' }
    ]
  },
  {
    key: 'dl-mua-ve',
    icon: '🗼',
    title: 'Mua vé lên tháp Minh Châu',
    level: 'HSK2',
    roles: { A: 'Người bán vé', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '您好！一张票多少钱？', pinyin: 'Nín hǎo! Yì zhāng piào duōshao qián?', meaning: 'Xin chào! Một vé bao nhiêu tiền?' },
      { speaker: 'A', hanzi: '两百块。您要几张？', pinyin: 'Liǎngbǎi kuài. Nín yào jǐ zhāng?', meaning: 'Hai trăm tệ. Bạn cần mấy vé?' },
      { speaker: 'B', hanzi: '一张。在上面能看见外滩吗？', pinyin: 'Yì zhāng. Zài shàngmiàn néng kànjiàn Wàitān ma?', meaning: 'Một vé. Ở trên đó có nhìn thấy Bến Thượng Hải không?' },
      { speaker: 'A', hanzi: '能！今天天气好，能看得很远。', pinyin: 'Néng! Jīntiān tiānqì hǎo, néng kàn de hěn yuǎn.', meaning: 'Có! Hôm nay trời đẹp, nhìn được rất xa.' },
      { speaker: 'B', hanzi: '太好了！从哪儿上去？', pinyin: 'Tài hǎo le! Cóng nǎr shàngqu?', meaning: 'Tuyệt quá! Lên từ đâu ạ?' },
      { speaker: 'A', hanzi: '从左边进去，坐电梯。', pinyin: 'Cóng zuǒbian jìnqu, zuò diàntī.', meaning: 'Vào từ bên trái, đi thang máy.' },
      { speaker: 'B', hanzi: '知道了，谢谢！', pinyin: 'Zhīdào le, xièxie!', meaning: 'Mình biết rồi, cảm ơn!' }
    ]
  },
  {
    key: 'dl-di-thuyen',
    icon: '🛶',
    title: 'Đi thuyền ở cổ trấn',
    level: 'HSK2',
    roles: { A: 'Người chèo thuyền', B: 'Bạn' },
    lines: [
      { speaker: 'B', hanzi: '请问，坐船多少钱？', pinyin: 'Qǐngwèn, zuò chuán duōshao qián?', meaning: 'Xin hỏi, đi thuyền bao nhiêu tiền?' },
      { speaker: 'A', hanzi: '一个人八十块，二十分钟。', pinyin: 'Yí gè rén bāshí kuài, èrshí fēnzhōng.', meaning: 'Một người tám mươi tệ, hai mươi phút.' },
      { speaker: 'B', hanzi: '好，我坐！这个地方真漂亮！', pinyin: 'Hǎo, wǒ zuò! Zhège dìfang zhēn piàoliang!', meaning: 'Được, mình đi! Chỗ này đẹp thật!' },
      { speaker: 'A', hanzi: '你是从哪儿来的？', pinyin: 'Nǐ shì cóng nǎr lái de?', meaning: 'Bạn từ đâu đến?' },
      { speaker: 'B', hanzi: '我是从越南来的，明天就回国。', pinyin: 'Wǒ shì cóng Yuènán lái de, míngtiān jiù huí guó.', meaning: 'Mình từ Việt Nam đến, mai là về nước rồi.' },
      { speaker: 'A', hanzi: '你喜欢上海吗？', pinyin: 'Nǐ xǐhuan Shànghǎi ma?', meaning: 'Bạn có thích Thượng Hải không?' },
      { speaker: 'B', hanzi: '非常喜欢！', pinyin: 'Fēicháng xǐhuan!', meaning: 'Rất thích!' },
      { speaker: 'A', hanzi: '欢迎下次再来！', pinyin: 'Huānyíng xiàcì zài lái!', meaning: 'Lần sau lại đến nhé!' }
    ]
  }
]
