// Cac chuyen du lich ngoai Thuong Hai cho ban do Hanh trinh, gop vao JOURNEYS o journey.js.
// Moi noi 4 ga, moi ga mot bai tu vung hoac so co san va mot hoi thoai rieng (dialoguesCities.js).
// Gia tien trong bai chi la vi du. Chu de nhieu tu tren HSK2 de optional, keo nguoi moi hoc bi ket o ga.
export const CITY_TRIPS = [
  {
    key: 'bac-kinh',
    icon: '🏯',
    place: 'Bắc Kinh',
    hanziPlace: '北京',
    title: '4 ngày ở Bắc Kinh',
    stations: [
      {
        key: 'dl-bac-kinh-truong-thanh',
        icon: '🏔️',
        time: 'Ngày 1',
        name: 'Leo Trường Thành',
        hanziName: '长城',
        story: 'Trường Thành uốn lượn trên núi, bậc đá dốc mỏi cả chân. Leo một đoạn, bạn gặp một bác lớn tuổi leo khỏe hơn mình, bác cười và mời bạn nghỉ cùng.',
        phrase: { hanzi: '太累了，我们休息一下吧！', pinyin: 'Tài lèi le, wǒmen xiūxi yíxià ba!', meaning: 'Mệt quá, mình nghỉ một chút đi!' },
        tasks: [
          { type: 'topic', ref: 'activity', label: 'Từ vựng: Hoạt động' },
          { type: 'dialogue', ref: 'dl-truong-thanh', label: 'Hội thoại: Leo Trường Thành' }
        ],
        sticker: { icon: '🏔️', label: '长城 · Trường Thành' },
        roleplay: {
          role: 'Bạn đóng vai một bác lớn tuổi người Bắc Kinh vui tính đang leo Trường Thành. Người dùng là khách du lịch người Việt leo cùng. Hãy hỏi họ có mệt không, từ đâu đến, và rủ leo tiếp.',
          mission: 'Nói bạn có mệt không, từ đâu đến và hỏi còn xa không.',
          opening: { hanzi: '你好！你累不累？', pinyin: 'Nǐ hǎo! Nǐ lèi bu lèi?', meaning: 'Chào cháu! Cháu có mệt không?' }
        }
      },
      {
        key: 'dl-bac-kinh-co-cung',
        icon: '🏯',
        time: 'Ngày 2',
        name: 'Tham quan Cố Cung',
        hanziName: '故宫',
        story: 'Tường đỏ ngói vàng, sân rộng mênh mông. Nơi này đông khách nên phải đặt vé trước, tới cổng thì đưa hộ chiếu.',
        phrase: { hanzi: '我在网上买了票。', pinyin: 'Wǒ zài wǎngshàng mǎi le piào.', meaning: 'Tôi đã mua vé trên mạng.' },
        tasks: [
          { type: 'number', ref: 'thu-tu-phan-tram', label: 'Số & tiền: Thứ tự, phần trăm' },
          { type: 'dialogue', ref: 'dl-co-cung', label: 'Hội thoại: Vào Cố Cung' }
        ],
        sticker: { icon: '🏯', label: '故宫 · Cố Cung' },
        roleplay: {
          role: 'Bạn đóng vai nhân viên soát vé thân thiện ở cổng Cố Cung, Bắc Kinh. Người dùng là khách du lịch người Việt. Hãy hỏi hộ chiếu, hỏi đi mấy người, chỉ đường vào và nhắc giờ đóng cửa.',
          mission: 'Đưa hộ chiếu, hỏi lối vào và giờ đóng cửa.',
          opening: { hanzi: '您好！请给我您的护照。', pinyin: 'Nín hǎo! Qǐng gěi wǒ nín de hùzhào.', meaning: 'Xin chào! Cho tôi xem hộ chiếu của bạn.' }
        }
      },
      {
        key: 'dl-bac-kinh-ho-dong',
        icon: '🚲',
        time: 'Ngày 3',
        name: 'Dạo ngõ Hồ Đồng',
        hanziName: '胡同',
        story: 'Rẽ khỏi phố lớn là những con ngõ nhỏ yên tĩnh. Một bà cụ ngồi trước cửa thấy bạn chụp ảnh con mèo, bà bắt chuyện ngay.',
        phrase: { hanzi: '您在这里住了多少年了？', pinyin: 'Nín zài zhèli zhù le duōshao nián le?', meaning: 'Bà sống ở đây bao nhiêu năm rồi ạ?' },
        tasks: [
          { type: 'topic', ref: 'family', label: 'Từ vựng: Gia đình & con người' },
          { type: 'dialogue', ref: 'dl-ho-dong', label: 'Hội thoại: Trò chuyện trong ngõ Hồ Đồng' }
        ],
        sticker: { icon: '🐱', label: '胡同 · Ngõ nhỏ' },
        roleplay: {
          role: 'Bạn đóng vai một bà cụ hiền lành sống trong ngõ Hồ Đồng ở Bắc Kinh, có nuôi một con mèo. Người dùng là khách du lịch người Việt đi ngang. Hãy hỏi thăm họ, kể về nhà mình và con mèo, hỏi về gia đình họ.',
          mission: 'Khen con mèo và hỏi bà sống ở đây bao lâu rồi.',
          opening: { hanzi: '你好！你喜欢我的猫吗？', pinyin: 'Nǐ hǎo! Nǐ xǐhuan wǒ de māo ma?', meaning: 'Chào cháu! Cháu thích con mèo của bà à?' }
        }
      },
      {
        key: 'dl-bac-kinh-vit-quay',
        icon: '🦆',
        time: 'Ngày 4',
        name: 'Ăn vịt quay',
        hanziName: '烤鸭',
        story: 'Tối cuối ở Bắc Kinh phải có vịt quay. Đầu bếp thái từng lát mỏng, bạn cuốn bánh mà chưa biết cuốn sao cho đúng.',
        phrase: { hanzi: '这个怎么吃？', pinyin: 'Zhège zěnme chī?', meaning: 'Món này ăn thế nào?' },
        tasks: [
          { type: 'number', ref: 'so-0-10', label: 'Số & tiền: Số từ 0 đến 10' },
          { type: 'dialogue', ref: 'dl-vit-quay', label: 'Hội thoại: Gọi vịt quay' }
        ],
        sticker: { icon: '🦆', label: '烤鸭 · Vịt quay' },
        roleplay: {
          role: 'Bạn đóng vai phục vụ một quán vịt quay ở Bắc Kinh. Người dùng là khách du lịch người Việt. Hãy hỏi đi mấy người, gợi ý gọi nửa con hay một con, hỏi uống gì và chỉ cách cuốn bánh.',
          mission: 'Gọi món vịt quay và nhờ chỉ cách ăn.',
          opening: { hanzi: '欢迎！您几位？', pinyin: 'Huānyíng! Nín jǐ wèi?', meaning: 'Chào mừng! Mình đi mấy người ạ?' }
        }
      }
    ]
  },
  {
    key: 'thanh-do',
    icon: '🐼',
    place: 'Thành Đô',
    hanziPlace: '成都',
    title: '4 ngày ở Thành Đô',
    stations: [
      {
        key: 'dl-thanh-do-gau-truc',
        icon: '🐼',
        time: 'Ngày 1',
        name: 'Thăm gấu trúc',
        hanziName: '大熊猫基地',
        story: 'Gấu trúc chăm ăn nhất vào buổi sáng, nên bạn dậy thật sớm. Đến nơi, một bé gấu đang ôm cây trúc nhai rôm rốp.',
        phrase: { hanzi: '它在吃什么？', pinyin: 'Tā zài chī shénme?', meaning: 'Nó đang ăn gì thế?' },
        tasks: [
          { type: 'topic', ref: 'animals', label: 'Từ vựng: Động vật', optional: true },
          { type: 'dialogue', ref: 'dl-gau-truc', label: 'Hội thoại: Hỏi chuyện gấu trúc' }
        ],
        sticker: { icon: '🐼', label: '大熊猫 · Gấu trúc' },
        roleplay: {
          role: 'Bạn đóng vai nhân viên chăm sóc gấu trúc vui vẻ ở Thành Đô. Người dùng là khách du lịch người Việt rất mê gấu trúc. Hãy kể gấu ăn gì, ngủ bao lâu, mấy tuổi và hỏi họ thích con nào.',
          mission: 'Hỏi gấu mấy tuổi, thích ăn gì và đang làm gì.',
          opening: { hanzi: '你好！你喜欢大熊猫吗？', pinyin: 'Nǐ hǎo! Nǐ xǐhuan dàxióngmāo ma?', meaning: 'Chào bạn! Bạn thích gấu trúc không?' }
        }
      },
      {
        key: 'dl-thanh-do-lau-cay',
        icon: '🌶️',
        time: 'Ngày 2',
        name: 'Ăn lẩu cay',
        hanziName: '火锅',
        story: 'Nồi lẩu đỏ rực sôi sùng sục. Người Thành Đô bảo "hơi cay thôi", bạn ăn một miếng rồi tìm nước uống ngay.',
        phrase: { hanzi: '我不能吃太辣的。', pinyin: 'Wǒ bù néng chī tài là de.', meaning: 'Tôi không ăn được cay quá.' },
        tasks: [
          { type: 'topic', ref: 'food', label: 'Từ vựng: Đồ ăn & đồ uống' },
          { type: 'dialogue', ref: 'dl-lau-cay', label: 'Hội thoại: Ăn lẩu Thành Đô' }
        ],
        sticker: { icon: '🌶️', label: '火锅 · Lẩu' },
        roleplay: {
          role: 'Bạn đóng vai chủ quán lẩu nhiệt tình ở Thành Đô. Người dùng là khách du lịch người Việt. Hãy hỏi ăn cay được không, gợi ý món nhúng, hỏi uống gì và trêu vui khi họ kêu cay.',
          mission: 'Nói bạn ăn cay được tới đâu và gọi vài món.',
          opening: { hanzi: '你能吃辣的吗？', pinyin: 'Nǐ néng chī là de ma?', meaning: 'Bạn ăn cay được không?' }
        }
      },
      {
        key: 'dl-thanh-do-quan-tra',
        icon: '🍵',
        time: 'Ngày 3',
        name: 'Uống trà trong công viên',
        hanziName: '茶馆',
        story: 'Ghế tre, chén trà có nắp, mấy bác đánh cờ dưới bóng cây. Ở Thành Đô, ngồi uống trà cả buổi chiều là chuyện bình thường.',
        phrase: { hanzi: '这儿有人吗？', pinyin: 'Zhèr yǒu rén ma?', meaning: 'Chỗ này có ai ngồi chưa ạ?' },
        tasks: [
          { type: 'topic', ref: 'time', label: 'Từ vựng: Số đếm & thời gian' },
          { type: 'dialogue', ref: 'dl-quan-tra', label: 'Hội thoại: Ngồi quán trà' }
        ],
        sticker: { icon: '🍵', label: '茶馆 · Quán trà' },
        roleplay: {
          role: 'Bạn đóng vai một bác người Thành Đô thích uống trà ở quán trà trong công viên. Người dùng là khách du lịch người Việt ngồi cùng bàn. Hãy hỏi họ thích trà gì, ở Thành Đô mấy ngày, và kể mình ngồi đây cả buổi chiều.',
          mission: 'Hỏi trà nào ngon và trò chuyện về một ngày ở đây.',
          opening: { hanzi: '请坐！你喜欢喝茶吗？', pinyin: 'Qǐng zuò! Nǐ xǐhuan hē chá ma?', meaning: 'Mời ngồi! Cháu thích uống trà không?' }
        }
      },
      {
        key: 'dl-thanh-do-bien-mat',
        icon: '🎭',
        time: 'Ngày 4',
        name: 'Xem kịch biến mặt',
        hanziName: '川剧变脸',
        story: 'Sân khấu sáng đèn. Diễn viên phẩy tay một cái, mặt nạ đỏ thành xanh, nhanh tới mức bạn dụi mắt vẫn không hiểu.',
        phrase: { hanzi: '太快了，我没看清楚！', pinyin: 'Tài kuài le, wǒ méi kàn qīngchu!', meaning: 'Nhanh quá, mình không nhìn kịp!' },
        tasks: [
          { type: 'topic', ref: 'color', label: 'Từ vựng: Màu sắc' },
          { type: 'dialogue', ref: 'dl-bien-mat', label: 'Hội thoại: Xem biến mặt' }
        ],
        sticker: { icon: '🎭', label: '变脸 · Biến mặt' },
        roleplay: {
          role: 'Bạn đóng vai một bạn trẻ người Thành Đô ngồi cạnh người dùng trong nhà hát xem kịch biến mặt. Người dùng là khách du lịch người Việt. Hãy hỏi họ thấy hay không, thích mặt màu gì, xem ở đâu lần đầu chưa.',
          mission: 'Nói cảm nghĩ và mặt nạ màu nào bạn thích nhất.',
          opening: { hanzi: '你是第一次看变脸吗？', pinyin: 'Nǐ shì dì-yī cì kàn biànliǎn ma?', meaning: 'Bạn xem biến mặt lần đầu à?' }
        }
      }
    ]
  },
  {
    key: 'tay-an',
    icon: '🏺',
    place: 'Tây An',
    hanziPlace: '西安',
    title: '4 ngày ở Tây An',
    stations: [
      {
        key: 'dl-tay-an-binh-ma-dung',
        icon: '🗿',
        time: 'Ngày 1',
        name: 'Xem tượng binh mã',
        hanziName: '兵马俑',
        story: 'Hàng nghìn chiến binh bằng đất đứng thẳng hàng dưới hầm. Nhìn kỹ mới thấy không gương mặt nào giống gương mặt nào.',
        phrase: { hanzi: '他们的脸都不一样！', pinyin: 'Tāmen de liǎn dōu bù yíyàng!', meaning: 'Mặt họ không ai giống ai!' },
        tasks: [
          { type: 'number', ref: 'tram-nghin-van', label: 'Số & tiền: Trăm, nghìn, vạn' },
          { type: 'dialogue', ref: 'dl-binh-ma-dung', label: 'Hội thoại: Xem tượng binh mã' }
        ],
        sticker: { icon: '🗿', label: '兵马俑 · Tượng binh mã' },
        roleplay: {
          role: 'Bạn đóng vai hướng dẫn viên ở khu tượng binh mã, Tây An. Người dùng là khách du lịch người Việt. Hãy nói chuyện thật đơn giản: tượng hơn 2000 năm tuổi, mỗi mặt một khác, và hỏi họ thấy thế nào.',
          mission: 'Hỏi tượng bao nhiêu tuổi và nói điều bạn thấy lạ.',
          opening: { hanzi: '你们好！你看，这里有很多人！', pinyin: 'Nǐmen hǎo! Nǐ kàn, zhèli yǒu hěn duō rén!', meaning: 'Chào các bạn! Nhìn này, ở đây có rất nhiều người!' }
        }
      },
      {
        key: 'dl-tay-an-tuong-thanh',
        icon: '🚴',
        time: 'Ngày 2',
        name: 'Đạp xe trên tường thành',
        hanziName: '城墙',
        story: 'Tường thành Tây An rộng tới mức đạp xe được. Bạn thuê một chiếc, gió mát rượi, một bên phố cổ, một bên phố mới.',
        phrase: { hanzi: '我想租一辆自行车。', pinyin: 'Wǒ xiǎng zū yí liàng zìxíngchē.', meaning: 'Tôi muốn thuê một chiếc xe đạp.' },
        tasks: [
          { type: 'topic', ref: 'travel', label: 'Từ vựng: Du lịch', optional: true },
          { type: 'dialogue', ref: 'dl-tuong-thanh', label: 'Hội thoại: Thuê xe đạp' }
        ],
        sticker: { icon: '🚴', label: '城墙 · Tường thành' },
        roleplay: {
          role: 'Bạn đóng vai người cho thuê xe đạp trên tường thành Tây An. Người dùng là khách du lịch người Việt. Hãy hỏi thuê mấy chiếc, mấy tiếng, nói giá ví dụ và dặn đi chậm, trả xe đúng giờ.',
          mission: 'Thuê xe, hỏi giá và giờ trả xe.',
          opening: { hanzi: '您好！要自行车吗？', pinyin: 'Nín hǎo! Yào zìxíngchē ma?', meaning: 'Xin chào! Bạn cần xe đạp không?' }
        }
      },
      {
        key: 'dl-tay-an-pho-an-vat',
        icon: '🥙',
        time: 'Ngày 3',
        name: 'Phố ăn vặt',
        hanziName: '回民街',
        story: 'Cả con phố thơm mùi thịt nướng và bánh nóng. Bạn chọn món nổi tiếng nhất: bánh mì kẹp thịt kiểu Tây An.',
        phrase: { hanzi: '我要一个，不要辣的。', pinyin: 'Wǒ yào yí gè, búyào là de.', meaning: 'Cho tôi một cái, không cay.' },
        tasks: [
          { type: 'number', ref: 'tien-te', label: 'Số & tiền: Tiền tệ, hỏi giá' },
          { type: 'dialogue', ref: 'dl-pho-an-vat', label: 'Hội thoại: Mua bánh kẹp thịt' }
        ],
        sticker: { icon: '🥙', label: '肉夹馍 · Bánh kẹp thịt' },
        roleplay: {
          role: 'Bạn đóng vai người bán bánh kẹp thịt ở phố ăn vặt Tây An, nói to và vui. Người dùng là khách du lịch người Việt. Hãy hỏi mua mấy cái, ăn cay không, ăn ở đây hay mang đi, rồi tính tiền.',
          mission: 'Mua bánh, nói ăn cay hay không và trả tiền.',
          opening: { hanzi: '来，来！你要几个？', pinyin: 'Lái, lái! Nǐ yào jǐ gè?', meaning: 'Lại đây, lại đây! Bạn lấy mấy cái?' }
        }
      },
      {
        key: 'dl-tay-an-han-phuc',
        icon: '👘',
        time: 'Ngày 4',
        name: 'Mặc Hán phục dạo đêm',
        hanziName: '大唐不夜城',
        story: 'Đêm xuống, phố Đại Đường rực đèn, ai cũng mặc Hán phục. Bạn vào tiệm thuê một bộ, soi gương mà suýt không nhận ra mình.',
        phrase: { hanzi: '我能试试这件吗？', pinyin: 'Wǒ néng shìshi zhè jiàn ma?', meaning: 'Tôi thử bộ này được không?' },
        tasks: [
          { type: 'topic', ref: 'shopping', label: 'Từ vựng: Mua sắm & tiền bạc', optional: true },
          { type: 'dialogue', ref: 'dl-han-phuc', label: 'Hội thoại: Thuê Hán phục' }
        ],
        sticker: { icon: '👘', label: '汉服 · Hán phục' },
        roleplay: {
          role: 'Bạn đóng vai chủ tiệm cho thuê Hán phục ở Tây An, rất khéo khen. Người dùng là khách du lịch người Việt. Hãy hỏi thích màu gì, gợi ý hai bộ, mời mặc thử, nói giá ví dụ và giờ trả đồ.',
          mission: 'Chọn màu, xin mặc thử và hỏi giờ trả đồ.',
          opening: { hanzi: '欢迎！你喜欢什么颜色？', pinyin: 'Huānyíng! Nǐ xǐhuan shénme yánsè?', meaning: 'Chào mừng! Bạn thích màu gì?' }
        }
      }
    ]
  },
  {
    key: 'que-lam',
    icon: '⛰️',
    place: 'Quế Lâm',
    hanziPlace: '桂林',
    title: '4 ngày ở Quế Lâm',
    stations: [
      {
        key: 'dl-que-lam-ly-giang',
        icon: '🎋',
        time: 'Ngày 1',
        name: 'Đi bè trên Ly Giang',
        hanziName: '漓江',
        story: 'Bè trôi nhẹ giữa hai hàng núi đá xanh. Chú lái bè bảo bạn lấy tờ 20 tệ ra: phong cảnh in trên đó chính là chỗ này!',
        phrase: { hanzi: '这里的山和水真漂亮！', pinyin: 'Zhèli de shān hé shuǐ zhēn piàoliang!', meaning: 'Núi và nước ở đây đẹp thật!' },
        tasks: [
          { type: 'topic', ref: 'weather', label: 'Từ vựng: Thời tiết & thiên nhiên' },
          { type: 'dialogue', ref: 'dl-ly-giang', label: 'Hội thoại: Đi bè trên Ly Giang' }
        ],
        sticker: { icon: '🎋', label: '漓江 · Ly Giang' },
        roleplay: {
          role: 'Bạn đóng vai chú lái bè trên sông Ly Giang, Quế Lâm. Người dùng là khách du lịch người Việt. Hãy chỉ núi giống con vật gì, kể về tờ 20 tệ có in cảnh ở đây, hỏi họ thấy đẹp không.',
          mission: 'Khen cảnh đẹp và hỏi ngọn núi trước mặt tên gì.',
          opening: { hanzi: '请坐好！你看，前面的山漂亮吗？', pinyin: 'Qǐng zuò hǎo! Nǐ kàn, qiánmiàn de shān piàoliang ma?', meaning: 'Ngồi vững nhé! Nhìn kìa, núi phía trước đẹp không?' }
        }
      },
      {
        key: 'dl-que-lam-bun-que-lam',
        icon: '🍜',
        time: 'Ngày 2',
        name: 'Ăn bún Quế Lâm',
        hanziName: '桂林米粉',
        story: 'Người Quế Lâm ăn sáng bằng bún. Quán nhỏ, khách xếp hàng dài, gia vị thì tự thêm lấy.',
        phrase: { hanzi: '我要一碗米粉。', pinyin: 'Wǒ yào yì wǎn mǐfěn.', meaning: 'Cho tôi một tô bún.' },
        tasks: [
          { type: 'topic', ref: 'cooking', label: 'Từ vựng: Nấu ăn & hương vị', optional: true },
          { type: 'dialogue', ref: 'dl-bun-que-lam', label: 'Hội thoại: Ăn bún Quế Lâm' }
        ],
        sticker: { icon: '🍜', label: '米粉 · Bún gạo' },
        roleplay: {
          role: 'Bạn đóng vai cô bán bún ở Quế Lâm buổi sáng đông khách. Người dùng là khách du lịch người Việt. Hãy hỏi tô lớn hay nhỏ, có thêm trứng không, chỉ chỗ lấy gia vị, và hỏi bún Việt Nam có giống không.',
          mission: 'Gọi một tô bún và kể Việt Nam cũng có bún.',
          opening: { hanzi: '早上好！你要大碗还是小碗？', pinyin: 'Zǎoshang hǎo! Nǐ yào dà wǎn háishi xiǎo wǎn?', meaning: 'Chào buổi sáng! Bạn lấy tô lớn hay tô nhỏ?' }
        }
      },
      {
        key: 'dl-que-lam-duong-soc',
        icon: '🚲',
        time: 'Ngày 3',
        name: 'Đạp xe ở Dương Sóc',
        hanziName: '阳朔',
        story: 'Đường nhỏ chạy giữa đồng lúa và núi đá. Đạp một hồi thì hết đường, bạn đành hỏi một bạn nhỏ đang dắt trâu.',
        phrase: { hanzi: '请问，去阳朔怎么走？', pinyin: 'Qǐngwèn, qù Yángshuò zěnme zǒu?', meaning: 'Cho hỏi, đi Dương Sóc đường nào?' },
        tasks: [
          { type: 'topic', ref: 'place', label: 'Từ vựng: Giao thông & địa điểm' },
          { type: 'dialogue', ref: 'dl-duong-soc', label: 'Hội thoại: Hỏi đường giữa đồng' }
        ],
        sticker: { icon: '🌾', label: '阳朔 · Dương Sóc' },
        roleplay: {
          role: 'Bạn đóng vai một bạn nhỏ mười tuổi ở Dương Sóc, đang dắt trâu về nhà. Người dùng là khách du lịch người Việt đạp xe bị lạc. Hãy chỉ đường thật đơn giản (trái, phải, thẳng), hỏi họ từ đâu đến.',
          mission: 'Hỏi đường về phố và cảm ơn bạn nhỏ.',
          opening: { hanzi: '你好！你要去哪儿？', pinyin: 'Nǐ hǎo! Nǐ yào qù nǎr?', meaning: 'Chào anh chị! Anh chị muốn đi đâu?' }
        }
      },
      {
        key: 'dl-que-lam-ruong-bac-thang',
        icon: '🌄',
        time: 'Ngày 4',
        name: 'Ruộng bậc thang Long Tích',
        hanziName: '龙脊梯田',
        story: 'Ruộng xếp tầng tới tận mây. Bạn ngủ một đêm ở nhà gỗ trên núi, chủ nhà rủ sáng mai dậy sớm ngắm mặt trời mọc.',
        phrase: { hanzi: '明天早上几点起床？', pinyin: 'Míngtiān zǎoshang jǐ diǎn qǐchuáng?', meaning: 'Sáng mai mấy giờ dậy ạ?' },
        tasks: [
          { type: 'topic', ref: 'environment', label: 'Từ vựng: Môi trường & thiên nhiên', optional: true },
          { type: 'dialogue', ref: 'dl-ruong-bac-thang', label: 'Hội thoại: Ngủ lại trên núi' }
        ],
        sticker: { icon: '🌄', label: '梯田 · Ruộng bậc thang' },
        roleplay: {
          role: 'Bạn đóng vai chủ nhà nghỉ bằng gỗ trên núi Long Tích, Quế Lâm. Người dùng là khách du lịch người Việt ở lại một đêm. Hãy hỏi họ ăn tối chưa, dặn trời lạnh, rủ sáng mai xem mặt trời mọc.',
          mission: 'Hỏi mấy giờ mặt trời mọc và nhờ gọi dậy.',
          opening: { hanzi: '你吃晚饭了吗？', pinyin: 'Nǐ chī wǎnfàn le ma?', meaning: 'Bạn ăn tối chưa?' }
        }
      }
    ]
  },
  {
    key: 'cap-nhi-tan',
    icon: '❄️',
    place: 'Cáp Nhĩ Tân',
    hanziPlace: '哈尔滨',
    title: '4 ngày ở Cáp Nhĩ Tân',
    stations: [
      {
        key: 'dl-cap-nhi-tan-ao-am',
        icon: '🧥',
        time: 'Ngày 1',
        name: 'Mua áo ấm',
        hanziName: '买冬衣',
        story: 'Bước ra khỏi ga, lạnh hơn âm hai mươi độ! Áo mang theo mỏng quá, việc đầu tiên là đi mua áo khoác thật dày.',
        phrase: { hanzi: '有没有厚一点儿的衣服？', pinyin: 'Yǒu méiyǒu hòu yìdiǎnr de yīfu?', meaning: 'Có áo nào dày hơn không ạ?' },
        tasks: [
          { type: 'topic', ref: 'clothes', label: 'Từ vựng: Quần áo & thời trang', optional: true },
          { type: 'dialogue', ref: 'dl-ao-am', label: 'Hội thoại: Mua áo ấm' }
        ],
        sticker: { icon: '🧥', label: '大衣 · Áo khoác dày' },
        roleplay: {
          role: 'Bạn đóng vai người bán áo ấm ở Cáp Nhĩ Tân. Người dùng là khách du lịch người Việt đang rét run. Hãy hỏi họ có lạnh không, giới thiệu áo dày, mũ, găng tay, hỏi cỡ và mời thử.',
          mission: 'Nói bạn lạnh thế nào, chọn áo và hỏi giá.',
          opening: { hanzi: '外面很冷吧？快进来！', pinyin: 'Wàimiàn hěn lěng ba? Kuài jìnlai!', meaning: 'Ngoài trời lạnh lắm nhỉ? Vào đây nhanh lên!' }
        }
      },
      {
        key: 'dl-cap-nhi-tan-thanh-pho-bang',
        icon: '🏰',
        time: 'Ngày 2',
        name: 'Lâu đài băng',
        hanziName: '冰雪大世界',
        story: 'Lâu đài cao bằng băng, đèn đủ màu chiếu từ bên trong. Có cả cầu trượt băng dài hun hút, ai cũng cười vang.',
        phrase: { hanzi: '我第一次看见雪！', pinyin: 'Wǒ dì-yī cì kànjiàn xuě!', meaning: 'Lần đầu tiên mình thấy tuyết!' },
        tasks: [
          { type: 'topic', ref: 'color', label: 'Từ vựng: Màu sắc' },
          { type: 'dialogue', ref: 'dl-thanh-pho-bang', label: 'Hội thoại: Chơi ở lâu đài băng' }
        ],
        sticker: { icon: '🏰', label: '冰雪 · Băng tuyết' },
        roleplay: {
          role: 'Bạn đóng vai một bạn trẻ người Cáp Nhĩ Tân đang chơi ở công viên băng. Người dùng là khách du lịch người Việt lần đầu thấy băng tuyết. Hãy rủ họ chơi cầu trượt băng, hỏi có sợ không, có lạnh không.',
          mission: 'Nói đây là lần đầu bạn thấy tuyết và rủ chơi cầu trượt.',
          opening: { hanzi: '你是第一次看见雪吗？', pinyin: 'Nǐ shì dì-yī cì kànjiàn xuě ma?', meaning: 'Bạn thấy tuyết lần đầu à?' }
        }
      },
      {
        key: 'dl-cap-nhi-tan-kem-mua-dong',
        icon: '🍦',
        time: 'Ngày 3',
        name: 'Ăn kem giữa mùa đông',
        hanziName: '中央大街',
        story: 'Trời âm độ mà cả phố xếp hàng mua kem que. Bạn nghĩ họ đùa, cho tới khi cắn thử một miếng.',
        phrase: { hanzi: '这么冷，你们还吃冰棍？', pinyin: 'Zhème lěng, nǐmen hái chī bīnggùn?', meaning: 'Lạnh thế này mà các bạn vẫn ăn kem à?' },
        tasks: [
          { type: 'topic', ref: 'feeling', label: 'Từ vựng: Cảm xúc' },
          { type: 'dialogue', ref: 'dl-kem-mua-dong', label: 'Hội thoại: Ăn kem giữa mùa đông' }
        ],
        sticker: { icon: '🍦', label: '冰棍 · Kem que' },
        roleplay: {
          role: 'Bạn đóng vai người bán kem que trên phố Trung Ương, Cáp Nhĩ Tân, hài hước. Người dùng là khách du lịch người Việt ngạc nhiên vì ăn kem giữa trời âm độ. Hãy mời mua, nói đùa rằng ở đây kem không cần tủ lạnh.',
          mission: 'Hỏi vì sao lạnh vẫn ăn kem và mua một que.',
          opening: { hanzi: '来一个冰棍吧！很好吃！', pinyin: 'Lái yí gè bīnggùn ba! Hěn hǎochī!', meaning: 'Mua một que kem đi! Ngon lắm!' }
        }
      },
      {
        key: 'dl-cap-nhi-tan-truot-tuyet',
        icon: '⛷️',
        time: 'Ngày 4',
        name: 'Học trượt tuyết',
        hanziName: '滑雪',
        story: 'Đi giày vào, đứng lên, ngã. Đứng lên, lại ngã. Thầy dạy cười hiền: ai mới học cũng vậy.',
        phrase: { hanzi: '我不会滑雪，请您教我。', pinyin: 'Wǒ bú huì huáxuě, qǐng nín jiāo wǒ.', meaning: 'Em không biết trượt tuyết, nhờ thầy dạy em.' },
        tasks: [
          { type: 'topic', ref: 'sport', label: 'Từ vựng: Thể thao & sở thích', optional: true },
          { type: 'dialogue', ref: 'dl-truot-tuyet', label: 'Hội thoại: Học trượt tuyết' }
        ],
        sticker: { icon: '⛷️', label: '滑雪 · Trượt tuyết' },
        roleplay: {
          role: 'Bạn đóng vai thầy dạy trượt tuyết kiên nhẫn ở Cáp Nhĩ Tân. Người dùng là khách du lịch người Việt trượt lần đầu. Hãy hỏi đã trượt bao giờ chưa, dặn từng bước đơn giản, động viên khi họ ngã.',
          mission: 'Nói bạn chưa biết trượt và nhờ thầy dạy chậm thôi.',
          opening: { hanzi: '你好！你会滑雪吗？', pinyin: 'Nǐ hǎo! Nǐ huì huáxuě ma?', meaning: 'Chào em! Em biết trượt tuyết không?' }
        }
      }
    ]
  },
  {
    key: 'van-nam',
    icon: '🌸',
    place: 'Vân Nam',
    hanziPlace: '云南',
    title: '4 ngày ở Vân Nam',
    stations: [
      {
        key: 'dl-van-nam-con-minh',
        icon: '🍇',
        time: 'Ngày 1',
        name: 'Chợ hoa quả Côn Minh',
        hanziName: '昆明',
        story: 'Côn Minh bốn mùa như xuân, chợ nào cũng đầy hoa và trái cây. Cô bán hàng mời bạn nếm thử, nếm một hồi thì no luôn.',
        phrase: { hanzi: '这个甜不甜？', pinyin: 'Zhège tián bu tián?', meaning: 'Quả này có ngọt không?' },
        tasks: [
          { type: 'topic', ref: 'fruit', label: 'Từ vựng: Trái cây', optional: true },
          { type: 'dialogue', ref: 'dl-con-minh', label: 'Hội thoại: Mua trái cây' }
        ],
        sticker: { icon: '🍇', label: '水果 · Hoa quả' },
        roleplay: {
          role: 'Bạn đóng vai cô bán trái cây ở chợ Côn Minh. Người dùng là khách du lịch người Việt. Hãy mời nếm thử, hỏi thích ngọt hay chua, nói giá theo cân (ví dụ) và hỏi trái cây Việt Nam có gì ngon.',
          mission: 'Hỏi quả nào ngọt, trả giá và mua hai cân.',
          opening: { hanzi: '来看看！你喜欢吃什么水果？', pinyin: 'Lái kànkan! Nǐ xǐhuan chī shénme shuǐguǒ?', meaning: 'Vào xem đi! Bạn thích ăn quả gì?' }
        }
      },
      {
        key: 'dl-van-nam-dai-ly',
        icon: '🌊',
        time: 'Ngày 2',
        name: 'Hồ Nhĩ Hải, Đại Lý',
        hanziName: '大理洱海',
        story: 'Hồ xanh ngắt, mây trắng sà xuống tận núi. Bạn quen một bạn cũng đi du lịch một mình, hai người rủ nhau đi quanh hồ.',
        phrase: { hanzi: '你也是一个人来的吗？', pinyin: 'Nǐ yě shì yí gè rén lái de ma?', meaning: 'Bạn cũng đi một mình à?' },
        tasks: [
          { type: 'topic', ref: 'object', label: 'Từ vựng: Đồ vật' },
          { type: 'dialogue', ref: 'dl-dai-ly', label: 'Hội thoại: Kết bạn bên hồ' }
        ],
        sticker: { icon: '🌊', label: '洱海 · Hồ Nhĩ Hải' },
        roleplay: {
          role: 'Bạn đóng vai một bạn trẻ người Trung Quốc đang du lịch một mình ở Đại Lý. Người dùng là khách du lịch người Việt. Hãy làm quen, hỏi họ đi mấy ngày, đã đi đâu, và rủ mai đi chơi cùng.',
          mission: 'Làm quen, kể bạn đã đi đâu và rủ đi cùng.',
          opening: { hanzi: '你好！你也是来旅游的吗？', pinyin: 'Nǐ hǎo! Nǐ yě shì lái lǚyóu de ma?', meaning: 'Chào bạn! Bạn cũng đến du lịch à?' }
        }
      },
      {
        key: 'dl-van-nam-le-giang',
        icon: '🏮',
        time: 'Ngày 3',
        name: 'Phố cổ Lệ Giang',
        hanziName: '丽江古城',
        story: 'Đèn lồng đỏ, suối chảy bên hiên, ngõ nào nhìn cũng giống nhau. Dạo một hồi, bạn không tìm được đường về nhà nghỉ nữa.',
        phrase: { hanzi: '我找不到我的酒店了。', pinyin: 'Wǒ zhǎo bu dào wǒ de jiǔdiàn le.', meaning: 'Tôi không tìm thấy khách sạn của mình nữa.' },
        tasks: [
          { type: 'number', ref: 'dien-thoai-ngay-gio', label: 'Số & tiền: Điện thoại, ngày, giờ' },
          { type: 'dialogue', ref: 'dl-le-giang', label: 'Hội thoại: Lạc trong phố cổ' }
        ],
        sticker: { icon: '🏮', label: '古城 · Phố cổ' },
        roleplay: {
          role: 'Bạn đóng vai chủ quán trà tốt bụng ở phố cổ Lệ Giang. Người dùng là khách du lịch người Việt bị lạc, không tìm được nhà nghỉ. Hãy hỏi tên nhà nghỉ, số điện thoại, rồi gọi giúp và mời uống trà trong lúc chờ.',
          mission: 'Nói bạn bị lạc, đọc số điện thoại nhà nghỉ và cảm ơn.',
          opening: { hanzi: '你好！你在找什么？', pinyin: 'Nǐ hǎo! Nǐ zài zhǎo shénme?', meaning: 'Chào bạn! Bạn đang tìm gì thế?' }
        }
      },
      {
        key: 'dl-van-nam-nui-tuyet',
        icon: '🏔️',
        time: 'Ngày 4',
        name: 'Núi tuyết Ngọc Long',
        hanziName: '玉龙雪山',
        story: 'Cáp treo đưa bạn lên tận đỉnh trắng xóa. Không khí loãng nên phải đi thật chậm, nhưng cảnh trước mắt thì đáng từng bước.',
        phrase: { hanzi: '我有点儿不舒服。', pinyin: 'Wǒ yǒudiǎnr bù shūfu.', meaning: 'Tôi thấy hơi khó chịu trong người.' },
        tasks: [
          { type: 'topic', ref: 'body', label: 'Từ vựng: Cơ thể người', optional: true },
          { type: 'dialogue', ref: 'dl-nui-tuyet', label: 'Hội thoại: Trên núi tuyết' }
        ],
        sticker: { icon: '🗻', label: '雪山 · Núi tuyết' },
        roleplay: {
          role: 'Bạn đóng vai hướng dẫn viên chu đáo trên núi tuyết Ngọc Long, Vân Nam. Người dùng là khách du lịch người Việt đang hơi mệt vì núi cao. Hãy hỏi họ thấy thế nào, dặn đi chậm, nghỉ, uống nước, rồi rủ chụp ảnh.',
          mission: 'Nói bạn thấy trong người thế nào và xin nghỉ một chút.',
          opening: { hanzi: '你怎么样？头疼不疼？', pinyin: 'Nǐ zěnmeyàng? Tóu téng bu téng?', meaning: 'Bạn thấy thế nào? Có đau đầu không?' }
        }
      }
    ]
  }
]
