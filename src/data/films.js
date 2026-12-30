// Phim hoat hinh ngan cho rap phim cua gau. Kich ban tu viet, chuyen doi thuong, khong lay tu phim that.
//
// cast: id -> { art, name }. art la 'panda' hoac key cua ban nho trong tu do (PAL).
// shots: moi canh mot cau. Trang thai san khau DON TU canh truoc: chi ghi cai thay doi.
//   room: khung canh (key trong ROOM_WARDROBE), dark: toi den
//   put: { id: { x (0-100), y (cao hon mat dat), h (chieu cao %), mood, worn, flip, do } | null } ; null la roi canh.
//        id khong co trong cast la dao cu, ghi emoji. do la lop dong tac pet-*, chi chay trong canh do.
//   who: nguoi noi, bo trong la loi dan. feel: net mat gau khan gia.
// quiz: dung 3 cau, moi cau 3 dap an, dap an dau tien la dung (se xao khi hien).
import { FILMS_MORE } from './filmsMore'

const NAMES = {
  panda: ['小熊猫', 'Xiǎo Xióngmāo', 'Gấu Trúc'],
  bunny: ['小兔', 'Xiǎotù', 'Thỏ'],
  puppy: ['小狗', 'Xiǎogǒu', 'Cún'],
  kitten: ['小猫', 'Xiǎomāo', 'Mèo'],
  duckling: ['小鸭', 'Xiǎoyā', 'Vịt'],
  penguin: ['小企鹅', "Xiǎo Qǐ'é", 'Cánh Cụt'],
  snowman: ['雪人', 'Xuěrén', 'Người Tuyết'],
  robot: ['机器人', 'Jīqìrén', 'Rô-bốt'],
  babydragon: ['小龙', 'Xiǎolóng', 'Rồng Con'],
  hedgehog: ['刺猬', 'Cìwei', 'Nhím'],
  redpanda: ['小红', 'Xiǎohóng', 'Tiểu Hồng'],
  owl: ['猫头鹰', 'Māotóuyīng', 'Cú Mèo']
}
const cast = (...keys) => Object.fromEntries(keys.map((k) => [k, { art: k, name: NAMES[k] }]))

export const FILMS = [
  {
    key: 'birthday', level: 1, title: ['小兔的生日', 'Xiǎotù de shēngrì', 'Sinh nhật của Thỏ'], cover: '🎂', cast: cast('bunny', 'panda', 'puppy'),
    shots: [
      { room: 'garden', put: { bunny: { x: 50, do: 'pet-jump' } }, line: ['今天是小兔的生日。', 'Jīntiān shì Xiǎotù de shēngrì.', 'Hôm nay là sinh nhật Thỏ.'] },
      { put: { bunny: { x: 26 }, panda: { x: 72 } }, who: 'bunny', line: ['你好！今天是几月几号？', 'Nǐ hǎo! Jīntiān shì jǐ yuè jǐ hào?', 'Chào bạn! Hôm nay là ngày mấy tháng mấy?'] },
      { put: { panda: { x: 80, do: 'pet-wiggle' } }, who: 'panda', line: ['我不知道，我很忙。再见！', 'Wǒ bù zhīdào, wǒ hěn máng. Zàijiàn!', 'Mình không biết, mình bận lắm. Tạm biệt!'] },
      { put: { panda: null, puppy: { x: 72 } }, who: 'puppy', line: ['我也很忙。再见！', 'Wǒ yě hěn máng. Zàijiàn!', 'Mình cũng bận lắm. Tạm biệt!'] },
      { put: { puppy: null, bunny: { x: 50, do: 'pet-shiver' } }, feel: 'sad', who: 'bunny', line: ['没有人记得我的生日。', 'Méiyǒu rén jìde wǒ de shēngrì.', 'Chẳng ai nhớ sinh nhật mình cả.'] },
      { room: 'bedroom', dark: true, put: { bunny: { x: 20 } }, feel: 'sad', line: ['小兔回到家，家里很黑。', 'Xiǎotù huídào jiā, jiā li hěn hēi.', 'Thỏ về đến nhà, trong nhà tối om.'] },
      { dark: false, put: { bunny: { x: 20, do: 'pet-jump' }, panda: { x: 78, mood: 'love', worn: { head: 'partyhat' }, do: 'pet-jump' }, puppy: { x: 56, do: 'pet-jump' }, cake: { emoji: '🎂', x: 40, h: 20 } }, feel: 'love', who: 'panda', line: ['生日快乐！', 'Shēngrì kuàilè!', 'Chúc mừng sinh nhật!'] },
      { who: 'bunny', line: ['你们都在我家！', 'Nǐmen dōu zài wǒ jiā!', 'Các bạn đều ở nhà mình!'] },
      { put: { panda: { do: 'pet-wiggle' } }, who: 'panda', feel: 'love', line: ['我们今天很忙，忙着做蛋糕！', 'Wǒmen jīntiān hěn máng, mángzhe zuò dàngāo!', 'Hôm nay tụi mình bận lắm, bận làm bánh kem!'] },
      { put: { bunny: { do: 'pet-jump' }, h1: { emoji: '💗', x: 34, y: 46, h: 14, do: 'pet-bubble' }, h2: { emoji: '🎈', x: 60, y: 52, h: 18, do: 'pet-bubble' } }, feel: 'love', who: 'bunny', line: ['谢谢！我太高兴了！', 'Xièxie! Wǒ tài gāoxìng le!', 'Cảm ơn! Mình vui quá đi mất!'] }
    ],
    quiz: [
      { q: ['今天是谁的生日？', 'Jīntiān shì shéi de shēngrì?', 'Hôm nay là sinh nhật ai?'], options: [['小兔', 'Xiǎotù', 'Thỏ'], ['小狗', 'Xiǎogǒu', 'Cún'], ['小熊猫', 'Xiǎo Xióngmāo', 'Gấu Trúc']] },
      { q: ['朋友们在忙什么？', 'Péngyoumen zài máng shénme?', 'Các bạn bận việc gì?'], options: [['做蛋糕', 'zuò dàngāo', 'làm bánh kem'], ['睡觉', 'shuìjiào', 'ngủ'], ['买书', 'mǎi shū', 'mua sách']] },
      { q: ['小兔家里为什么很黑？', 'Xiǎotù jiā li wèi shénme hěn hēi?', 'Vì sao nhà Thỏ tối om?'], options: [['朋友们在等他', 'péngyoumen zài děng tā', 'các bạn đang đợi bạn ấy'], ['家里没有灯', 'jiā li méiyǒu dēng', 'nhà không có đèn'], ['小兔在睡觉', 'Xiǎotù zài shuìjiào', 'Thỏ đang ngủ']] }
    ]
  },
  {
    key: 'umbrella', level: 1, title: ['我的雨伞呢？', 'Wǒ de yǔsǎn ne?', 'Ô của mình đâu rồi?'], cover: '☂️', cast: cast('panda', 'kitten', 'duckling'),
    shots: [
      { room: 'bedroom', put: { panda: { x: 50, worn: { hand: 'umbrella' } } }, line: ['外面下雨了，小熊猫想出去。', 'Wàimiàn xià yǔ le, Xiǎo Xióngmāo xiǎng chūqù.', 'Bên ngoài mưa rồi, Gấu Trúc muốn ra ngoài.'] },
      { put: { panda: { do: 'pet-wiggle', mood: 'open' } }, who: 'panda', line: ['我的雨伞呢？雨伞在哪儿？', 'Wǒ de yǔsǎn ne? Yǔsǎn zài nǎr?', 'Ô của mình đâu? Cái ô ở đâu nhỉ?'] },
      { room: 'kitchen', put: { panda: { x: 28 }, kitten: { x: 74 } }, who: 'panda', line: ['小猫，你看见我的雨伞了吗？', 'Xiǎomāo, nǐ kànjiàn wǒ de yǔsǎn le ma?', 'Mèo ơi, bạn có thấy ô của mình không?'] },
      { put: { kitten: { do: 'pet-jump' } }, feel: 'love', who: 'kitten', line: ['看见了，它在……', 'Kànjiàn le, tā zài…', 'Thấy rồi, nó ở…'] },
      { put: { panda: { x: 88 } }, who: 'panda', line: ['没关系，我去那边找！', 'Méi guānxi, wǒ qù nàbiān zhǎo!', 'Không sao, mình ra kia tìm!'] },
      { room: 'garden', put: { kitten: null, panda: { x: 26 }, duckling: { x: 74, do: 'pet-jump' }, rain: { emoji: '🌧️', x: 50, y: 58, h: 30, do: 'pet-drift' } }, who: 'panda', line: ['下雨了，我没有雨伞，怎么办？', 'Xià yǔ le, wǒ méiyǒu yǔsǎn, zěnme bàn?', 'Mưa rồi, mình không có ô, làm sao đây?'] },
      { who: 'duckling', line: ['你的手里是什么？', 'Nǐ de shǒu li shì shénme?', 'Trong tay bạn là gì vậy?'] },
      { put: { panda: { mood: 'open', do: 'pet-shiver' } }, feel: 'love', who: 'panda', line: ['啊！是我的雨伞！', 'À! Shì wǒ de yǔsǎn!', 'A! Là ô của mình!'] },
      { put: { panda: { x: 40, mood: 'love' }, duckling: { x: 60 } }, feel: 'love', who: 'panda', line: ['小鸭，我们一起走吧！', 'Xiǎoyā, wǒmen yìqǐ zǒu ba!', 'Vịt ơi, tụi mình cùng đi nhé!'] },
      { put: { duckling: { do: 'pet-jump' } }, who: 'duckling', feel: 'love', line: ['谢谢，可是我喜欢下雨！', 'Xièxie, kěshì wǒ xǐhuan xià yǔ!', 'Cảm ơn, nhưng mà mình thích mưa!'] }
    ],
    quiz: [
      { q: ['小熊猫在找什么？', 'Xiǎo Xióngmāo zài zhǎo shénme?', 'Gấu Trúc đang tìm gì?'], options: [['雨伞', 'yǔsǎn', 'cái ô'], ['手机', 'shǒujī', 'điện thoại'], ['衣服', 'yīfu', 'quần áo']] },
      { q: ['雨伞在哪儿？', 'Yǔsǎn zài nǎr?', 'Cái ô ở đâu?'], options: [['在他的手里', 'zài tā de shǒu li', 'trong tay bạn ấy'], ['在小猫家', 'zài Xiǎomāo jiā', 'ở nhà Mèo'], ['在床下面', 'zài chuáng xiàmiàn', 'dưới gầm giường']] },
      { q: ['小鸭喜欢什么？', 'Xiǎoyā xǐhuan shénme?', 'Vịt thích gì?'], options: [['下雨', 'xià yǔ', 'trời mưa'], ['睡觉', 'shuìjiào', 'ngủ'], ['雨伞', 'yǔsǎn', 'cái ô']] }
    ]
  },
  {
    key: 'swim', level: 2, title: ['小鸭学游泳', 'Xiǎoyā xué yóuyǒng', 'Vịt con học bơi'], cover: '🏊', cast: cast('duckling', 'panda', 'penguin'),
    shots: [
      { room: 'beach', put: { duckling: { x: 30, do: 'pet-shiver' } }, line: ['小鸭不会游泳，他很怕水。', 'Xiǎoyā bú huì yóuyǒng, tā hěn pà shuǐ.', 'Vịt con không biết bơi, bạn ấy rất sợ nước.'] },
      { put: { panda: { x: 72, worn: { face: 'goggles' }, do: 'pet-jump' } }, who: 'panda', line: ['别怕，我来教你！', 'Bié pà, wǒ lái jiāo nǐ!', 'Đừng sợ, để mình dạy cho!'] },
      { put: { panda: { do: 'pet-wiggle' } }, who: 'panda', line: ['先动手，再动脚，很容易！', 'Xiān dòng shǒu, zài dòng jiǎo, hěn róngyì!', 'Trước tiên động tay, rồi động chân, dễ lắm!'] },
      { who: 'duckling', line: ['你游得好吗？', 'Nǐ yóu de hǎo ma?', 'Bạn bơi giỏi không?'] },
      { put: { panda: { x: 80, mood: 'love' } }, who: 'panda', line: ['当然！你看我！', 'Dāngrán! Nǐ kàn wǒ!', 'Tất nhiên! Nhìn mình này!'] },
      { put: { panda: { x: 74, y: -26, mood: 'open', do: 'pet-shiver' }, splash: { emoji: '💦', x: 74, y: 24, h: 20, do: 'pet-bubble' } }, feel: 'open', who: 'panda', line: ['救命！水太深了！', 'Jiùmìng! Shuǐ tài shēn le!', 'Cứu với! Nước sâu quá!'] },
      { put: { duckling: { x: 58, y: 2, do: 'pet-walk' } }, feel: 'open', line: ['小鸭忘了害怕，跳到了水里。', 'Xiǎoyā wàngle hàipà, tiàodàole shuǐ li.', 'Vịt con quên cả sợ, nhảy ào xuống nước.'] },
      { put: { splash: null, panda: { x: 66, y: 4, mood: 'sad' }, duckling: { x: 38, do: 'pet-jump' } }, feel: 'love', who: 'panda', line: ['谢谢你！你会游泳了！', 'Xièxie nǐ! Nǐ huì yóuyǒng le!', 'Cảm ơn bạn! Bạn biết bơi rồi kìa!'] },
      { put: { duckling: { do: 'pet-spin' } }, feel: 'love', who: 'duckling', line: ['真的！我会游泳了！', 'Zhēn de! Wǒ huì yóuyǒng le!', 'Thật rồi! Mình biết bơi rồi!'] },
      { put: { penguin: { x: 14 }, panda: { mood: 'happy' } }, who: 'penguin', line: ['那么，谁来教小熊猫？', 'Nàme, shéi lái jiāo Xiǎo Xióngmāo?', 'Vậy ai sẽ dạy Gấu Trúc đây?'] }
    ],
    quiz: [
      { q: ['小鸭开始的时候怎么样？', 'Xiǎoyā kāishǐ de shíhou zěnmeyàng?', 'Lúc đầu Vịt con thế nào?'], options: [['他怕水', 'tā pà shuǐ', 'bạn ấy sợ nước'], ['他很累', 'tā hěn lèi', 'bạn ấy rất mệt'], ['他很饿', 'tā hěn è', 'bạn ấy rất đói']] },
      { q: ['谁真的不会游泳？', 'Shéi zhēn de bú huì yóuyǒng?', 'Ai mới thật sự không biết bơi?'], options: [['小熊猫', 'Xiǎo Xióngmāo', 'Gấu Trúc'], ['小企鹅', "Xiǎo Qǐ'é", 'Cánh Cụt'], ['小鸭', 'Xiǎoyā', 'Vịt']] },
      { q: ['小鸭为什么跳到水里？', 'Xiǎoyā wèi shénme tiàodào shuǐ li?', 'Vì sao Vịt con nhảy xuống nước?'], options: [['他想帮小熊猫', 'tā xiǎng bāng Xiǎo Xióngmāo', 'bạn ấy muốn giúp Gấu Trúc'], ['他想洗澡', 'tā xiǎng xǐzǎo', 'bạn ấy muốn tắm'], ['天气太热了', 'tiānqì tài rè le', 'trời nóng quá']] }
    ]
  },
  {
    key: 'cookie', level: 2, title: ['谁吃了我的饼干？', 'Shéi chīle wǒ de bǐnggān?', 'Ai ăn bánh quy của mình?'], cover: '🍪', cast: cast('panda', 'kitten', 'robot'),
    shots: [
      { room: 'kitchen', put: { panda: { x: 60, do: 'pet-jump' }, box: { emoji: '🍪', x: 30, h: 20 } }, who: 'panda', line: ['这些饼干我明天吃。', 'Zhèxiē bǐnggān wǒ míngtiān chī.', 'Chỗ bánh quy này mai mình ăn.'] },
      { put: { box: { emoji: '🍽️', x: 30, h: 18 }, panda: { mood: 'open', do: 'pet-shiver' } }, feel: 'open', who: 'panda', line: ['第二天早上，饼干没有了！', "Dì-èr tiān zǎoshang, bǐnggān méiyǒu le!", 'Sáng hôm sau, bánh quy biến mất rồi!'] },
      { put: { kitten: { x: 26 }, box: null }, who: 'panda', line: ['小猫，是你吃的吗？', 'Xiǎomāo, shì nǐ chī de ma?', 'Mèo, là bạn ăn phải không?'] },
      { put: { kitten: { do: 'pet-wiggle' } }, who: 'kitten', line: ['不是我，我只喜欢吃鱼。', 'Bú shì wǒ, wǒ zhǐ xǐhuan chī yú.', 'Không phải mình, mình chỉ thích ăn cá.'] },
      { put: { kitten: { x: 12 }, robot: { x: 34 } }, who: 'robot', line: ['也不是我，我不吃东西。', 'Yě bú shì wǒ, wǒ bù chī dōngxi.', 'Cũng không phải mình, mình không ăn gì cả.'] },
      { put: { robot: { do: 'pet-jump' } }, who: 'robot', line: ['但是我晚上拍了一个视频。', 'Dànshì wǒ wǎnshang pāile yí gè shìpín.', 'Nhưng buổi tối mình có quay một đoạn video.'] },
      { dark: true, put: { kitten: null, robot: null, panda: { x: 70, mood: 'sleep', do: 'pet-walk' }, zzz: { emoji: '💤', x: 84, y: 48, h: 14, do: 'pet-bubble' }, box: { emoji: '🍪', x: 30, h: 20 } }, feel: 'open', line: ['视频里，有人慢慢走进厨房。', 'Shìpín li, yǒu rén mànmān zǒujìn chúfáng.', 'Trong video, có ai đó chầm chậm đi vào bếp.'] },
      { put: { panda: { x: 44, mood: 'eat' }, box: { emoji: '🍪', x: 30, h: 10 } }, feel: 'love', line: ['他睡着了，可是嘴在吃饼干！', 'Tā shuìzháo le, kěshì zuǐ zài chī bǐnggān!', 'Bạn ấy ngủ say, vậy mà miệng đang ăn bánh quy!'] },
      { dark: false, put: { zzz: null, box: null, panda: { x: 64, mood: 'sad', do: 'pet-shiver' }, kitten: { x: 14, do: 'pet-jump' }, robot: { x: 34 } }, feel: 'love', who: 'panda', line: ['啊？原来是我自己吃的！', 'Á? Yuánlái shì wǒ zìjǐ chī de!', 'Hả? Hóa ra là tự mình ăn!'] },
      { put: { panda: { mood: 'happy' } }, who: 'kitten', feel: 'love', line: ['下次把饼干放在我家吧！', 'Xià cì bǎ bǐnggān fàng zài wǒ jiā ba!', 'Lần sau để bánh quy ở nhà mình đi!'] }
    ],
    quiz: [
      { q: ['是谁吃了饼干？', 'Shì shéi chīle bǐnggān?', 'Ai đã ăn bánh quy?'], options: [['小熊猫自己', 'Xiǎo Xióngmāo zìjǐ', 'chính Gấu Trúc'], ['小猫', 'Xiǎomāo', 'Mèo'], ['机器人', 'Jīqìrén', 'Rô-bốt']] },
      { q: ['小猫喜欢吃什么？', 'Xiǎomāo xǐhuan chī shénme?', 'Mèo thích ăn gì?'], options: [['鱼', 'yú', 'cá'], ['饼干', 'bǐnggān', 'bánh quy'], ['蛋糕', 'dàngāo', 'bánh kem']] },
      { q: ['他们怎么知道的？', 'Tāmen zěnme zhīdào de?', 'Làm sao các bạn biết được?'], options: [['他们看了视频', 'tāmen kànle shìpín', 'các bạn xem video'], ['他们问了妈妈', 'tāmen wènle māma', 'các bạn hỏi mẹ'], ['小猫看见了', 'Xiǎomāo kànjiàn le', 'Mèo nhìn thấy']] }
    ]
  },
  {
    key: 'snowman', level: 2, title: ['雪人的夏天', 'Xuěrén de xiàtiān', 'Mùa hè của Người Tuyết'], cover: '⛄', cast: cast('snowman', 'panda', 'penguin'),
    shots: [
      { room: 'snow', put: { snowman: { x: 34 }, panda: { x: 68, worn: { head: 'beanie', neck: 'scarf' } } }, line: ['冬天，小熊猫和雪人是好朋友。', 'Dōngtiān, Xiǎo Xióngmāo hé Xuěrén shì hǎo péngyou.', 'Mùa đông, Gấu Trúc và Người Tuyết là bạn thân.'] },
      { put: { snowman: { do: 'pet-jump' } }, who: 'snowman', line: ['我真想看看夏天！', 'Wǒ zhēn xiǎng kànkan xiàtiān!', 'Mình rất muốn được thấy mùa hè!'] },
      { put: { panda: { mood: 'sad' } }, feel: 'sad', who: 'panda', line: ['可是夏天很热，你会不见的。', 'Kěshì xiàtiān hěn rè, nǐ huì bú jiàn de.', 'Nhưng mùa hè nóng lắm, bạn sẽ tan mất.'] },
      { room: 'garden', put: { panda: { x: 66, worn: {}, mood: 'sad' }, snowman: { x: 34, h: 24, do: 'pet-shiver' } }, feel: 'sad', line: ['春天来了，雪人越来越小。', 'Chūntiān lái le, Xuěrén yuè lái yuè xiǎo.', 'Mùa xuân đến, Người Tuyết ngày càng nhỏ đi.'] },
      { put: { penguin: { x: 14, do: 'pet-walk' } }, who: 'penguin', feel: 'open', line: ['我有办法！我家有一个大冰箱。', 'Wǒ yǒu bànfǎ! Wǒ jiā yǒu yí gè dà bīngxiāng.', 'Mình có cách! Nhà mình có một cái tủ lạnh to.'] },
      { room: 'icecity', put: { penguin: { x: 14 }, snowman: { x: 40, h: 40, do: 'pet-jump' }, panda: { x: 74, mood: 'love', worn: { neck: 'scarf' } } }, feel: 'love', line: ['冰箱里真冷，雪人又变大了。', 'Bīngxiāng li zhēn lěng, Xuěrén yòu biàn dà le.', 'Trong tủ lạnh lạnh thật, Người Tuyết lại to ra.'] },
      { room: 'beach', put: { penguin: null, snowman: null, panda: { x: 60, worn: { face: 'sunglasses', head: 'strawhat', neck: 'camera' } } }, line: ['夏天，小熊猫去海边拍了很多照片。', 'Xiàtiān, Xiǎo Xióngmāo qù hǎibiān pāile hěn duō zhàopiàn.', 'Mùa hè, Gấu Trúc ra biển chụp rất nhiều ảnh.'] },
      { room: 'icecity', put: { snowman: { x: 34, h: 38 }, panda: { x: 70, worn: { neck: 'scarf' }, mood: 'happy' }, photo: { emoji: '🏖️', x: 52, y: 22, h: 18, do: 'pet-bubble' } }, who: 'panda', line: ['你看，这就是夏天！', 'Nǐ kàn, zhè jiù shì xiàtiān!', 'Bạn xem, đây chính là mùa hè!'] },
      { put: { snowman: { do: 'pet-spin' } }, feel: 'love', who: 'snowman', line: ['真漂亮！谢谢你，我的朋友。', 'Zhēn piàoliang! Xièxie nǐ, wǒ de péngyou.', 'Đẹp quá! Cảm ơn bạn, bạn của mình.'] }
    ],
    quiz: [
      { q: ['雪人想看什么？', 'Xuěrén xiǎng kàn shénme?', 'Người Tuyết muốn xem gì?'], options: [['夏天', 'xiàtiān', 'mùa hè'], ['电影', 'diànyǐng', 'phim'], ['月亮', 'yuèliang', 'mặt trăng']] },
      { q: ['雪人后来住在哪儿？', 'Xuěrén hòulái zhù zài nǎr?', 'Sau đó Người Tuyết ở đâu?'], options: [['大冰箱里', 'dà bīngxiāng li', 'trong tủ lạnh to'], ['海边', 'hǎibiān', 'bờ biển'], ['花园里', 'huāyuán li', 'trong vườn']] },
      { q: ['小熊猫给雪人看了什么？', 'Xiǎo Xióngmāo gěi Xuěrén kànle shénme?', 'Gấu Trúc cho Người Tuyết xem gì?'], options: [['照片', 'zhàopiàn', 'ảnh chụp'], ['一本书', 'yì běn shū', 'một quyển sách'], ['一件衣服', 'yí jiàn yīfu', 'một chiếc áo']] }
    ]
  },
  {
    key: 'dragon', level: 3, title: ['小龙不会喷火', 'Xiǎolóng bú huì pēn huǒ', 'Rồng con không biết phun lửa'], cover: '🐲', cast: cast('babydragon', 'panda', 'owl'),
    shots: [
      { room: 'cloudland', put: { babydragon: { x: 50, do: 'pet-shiver' } }, feel: 'sad', line: ['别的龙都会喷火，只有小龙不会。', 'Bié de lóng dōu huì pēn huǒ, zhǐyǒu Xiǎolóng bú huì.', 'Rồng khác đều biết phun lửa, chỉ có Rồng Con là không.'] },
      { room: 'camping', put: { babydragon: { x: 28 }, panda: { x: 66, worn: { back: 'hikingbag' } } }, who: 'panda', line: ['别难过，我们去问猫头鹰吧。', 'Bié nánguò, wǒmen qù wèn Māotóuyīng ba.', 'Đừng buồn, tụi mình đi hỏi Cú Mèo nhé.'] },
      { put: { owl: { x: 90, y: 34, do: 'pet-jump' }, panda: { x: 54 } }, who: 'owl', line: ['多运动，多练习，就会了。', 'Duō yùndòng, duō liànxí, jiù huì le.', 'Vận động nhiều, luyện tập nhiều là được.'] },
      { room: 'greatwall', put: { owl: null, babydragon: { x: 30, do: 'pet-walk' }, panda: { x: 68, mood: 'open', do: 'pet-walk' } }, line: ['他们每天跑步，可是只喷出了一点儿水。', 'Tāmen měi tiān pǎobù, kěshì zhǐ pēnchūle yìdiǎnr shuǐ.', 'Ngày nào hai bạn cũng chạy bộ, nhưng chỉ phun ra được chút nước.'] },
      { room: 'kitchen', put: { panda: { x: 70, mood: 'happy', worn: { head: 'chefhat' } }, babydragon: { x: 26 }, pot: { emoji: '🍲', x: 47, h: 22 } }, who: 'panda', line: ['累了吧？来吃火锅！', 'Lèi le ba? Lái chī huǒguō!', 'Mệt rồi hả? Lại ăn lẩu nào!'] },
      { put: { babydragon: { do: 'pet-jump' }, chili: { emoji: '🌶️', x: 47, y: 34, h: 16, do: 'pet-bubble' } }, feel: 'open', who: 'babydragon', line: ['这个红红的是什么？真香！', 'Zhège hónghóng de shì shénme? Zhēn xiāng!', 'Cái đỏ đỏ này là gì vậy? Thơm quá!'] },
      { put: { chili: null, babydragon: { do: 'pet-shiver' }, panda: { mood: 'open' } }, feel: 'open', who: 'babydragon', line: ['啊！太辣了！', 'À! Tài là le!', 'Á! Cay quá!'] },
      { put: { fire: { emoji: '🔥', x: 41, y: 12, h: 30, do: 'pet-bubble' }, pot: null, babydragon: { do: 'pet-wiggle' } }, feel: 'love', line: ['小龙张开嘴，喷出了大火！', 'Xiǎolóng zhāngkāi zuǐ, pēnchūle dà huǒ!', 'Rồng Con há miệng, phun ra một ngọn lửa lớn!'] },
      { room: 'camping', put: { fire: { emoji: '🍢', x: 47, h: 18 }, panda: { x: 70, mood: 'love', worn: {} }, babydragon: { x: 24, do: 'pet-spin' } }, feel: 'love', who: 'panda', line: ['太好了，以后我们不用买打火机了！', 'Tài hǎo le, yǐhòu wǒmen búyòng mǎi dǎhuǒjī le!', 'Tuyệt quá, từ nay tụi mình khỏi phải mua bật lửa!'] }
    ],
    quiz: [
      { q: ['小龙为什么难过？', 'Xiǎolóng wèi shénme nánguò?', 'Vì sao Rồng Con buồn?'], options: [['他不会喷火', 'tā bú huì pēn huǒ', 'bạn ấy không biết phun lửa'], ['他没有朋友', 'tā méiyǒu péngyou', 'bạn ấy không có bạn'], ['他生病了', 'tā shēngbìng le', 'bạn ấy bị ốm']] },
      { q: ['跑步以后，小龙喷出了什么？', 'Pǎobù yǐhòu, Xiǎolóng pēnchūle shénme?', 'Sau khi chạy bộ, Rồng Con phun ra gì?'], options: [['一点儿水', 'yìdiǎnr shuǐ', 'một chút nước'], ['大火', 'dà huǒ', 'ngọn lửa lớn'], ['花', 'huā', 'hoa']] },
      { q: ['小龙最后怎么会喷火的？', 'Xiǎolóng zuìhòu zěnme huì pēn huǒ de?', 'Cuối cùng Rồng Con phun được lửa nhờ đâu?'], options: [['他吃了很辣的东西', 'tā chīle hěn là de dōngxi', 'bạn ấy ăn đồ rất cay'], ['他跑得很快', 'tā pǎo de hěn kuài', 'bạn ấy chạy rất nhanh'], ['他喝了很多水', 'tā hēle hěn duō shuǐ', 'bạn ấy uống nhiều nước']] }
    ]
  },
  {
    key: 'moon', level: 3, title: ['月亮是蛋糕吗？', 'Yuèliang shì dàngāo ma?', 'Mặt trăng là bánh kem à?'], cover: '🌙', cast: cast('hedgehog', 'panda', 'bunny'),
    shots: [
      { room: 'camping', put: { hedgehog: { x: 30 }, panda: { x: 68 } }, who: 'hedgehog', line: ['你看，月亮少了一半！', 'Nǐ kàn, yuèliang shǎole yíbàn!', 'Nhìn kìa, mặt trăng mất một nửa rồi!'] },
      { put: { panda: { mood: 'open' } }, who: 'panda', line: ['一定是有人吃了，月亮是蛋糕做的！', 'Yídìng shì yǒu rén chī le, yuèliang shì dàngāo zuò de!', 'Chắc chắn có người ăn rồi, mặt trăng làm bằng bánh kem đó!'] },
      { put: { hedgehog: { do: 'pet-jump' } }, feel: 'love', who: 'hedgehog', line: ['那我们快去吃吧！', 'Nà wǒmen kuài qù chī ba!', 'Vậy tụi mình mau đi ăn thôi!'] },
      { room: 'cloudland', put: { panda: { x: 58, y: 20, worn: { back: 'rocket', face: 'goggles' }, mood: 'love', do: 'pet-shiver' }, hedgehog: { x: 26, y: 26 } }, feel: 'open', line: ['他们坐火箭，飞过了白云。', 'Tāmen zuò huǒjiàn, fēiguòle báiyún.', 'Hai bạn ngồi tên lửa, bay qua những đám mây trắng.'] },
      { room: 'moonland', put: { panda: { x: 68, y: 4, worn: { body: 'spacesuit' }, mood: 'sad' }, hedgehog: { x: 28, y: 4 } }, who: 'hedgehog', feel: 'sad', line: ['这里只有石头，没有蛋糕。', 'Zhèlǐ zhǐyǒu shítou, méiyǒu dàngāo.', 'Ở đây chỉ có đá, không có bánh kem.'] },
      { put: { hedgehog: { x: 14 }, bunny: { x: 40, do: 'pet-jump' }, noodle: { emoji: '🍜', x: 53, h: 16 }, panda: { x: 78, mood: 'open' } }, who: 'bunny', line: ['欢迎来到月亮面馆！', 'Huānyíng láidào Yuèliang Miànguǎn!', 'Chào mừng đến quán mì Mặt Trăng!'] },
      { who: 'bunny', line: ['我在这里开店，三年没有客人了。', 'Wǒ zài zhèlǐ kāi diàn, sān nián méiyǒu kèrén le.', 'Mình mở quán ở đây, ba năm rồi không có khách.'] },
      { put: { panda: { mood: 'eat' }, hedgehog: { do: 'pet-wiggle' } }, feel: 'love', who: 'panda', line: ['这是我吃过的最好吃的面！', 'Zhè shì wǒ chīguo de zuì hǎochī de miàn!', 'Đây là món mì ngon nhất mình từng ăn!'] },
      { put: { panda: { mood: 'love' }, bunny: { do: 'pet-jump' } }, feel: 'love', who: 'panda', line: ['我们明天带所有的朋友来！', 'Wǒmen míngtiān dài suǒyǒu de péngyou lái!', 'Mai tụi mình dẫn tất cả bạn bè đến!'] }
    ],
    quiz: [
      { q: ['他们为什么要去月亮上？', 'Tāmen wèi shénme yào qù yuèliang shang?', 'Vì sao hai bạn lên mặt trăng?'], options: [['想吃蛋糕', 'xiǎng chī dàngāo', 'muốn ăn bánh kem'], ['想看石头', 'xiǎng kàn shítou', 'muốn xem đá'], ['想睡觉', 'xiǎng shuìjiào', 'muốn ngủ']] },
      { q: ['小兔在月亮上做什么？', 'Xiǎotù zài yuèliang shang zuò shénme?', 'Thỏ làm gì trên mặt trăng?'], options: [['开面馆', 'kāi miànguǎn', 'mở quán mì'], ['学习', 'xuéxí', 'học bài'], ['做蛋糕', 'zuò dàngāo', 'làm bánh kem']] },
      { q: ['面馆几年没有客人了？', 'Miànguǎn jǐ nián méiyǒu kèrén le?', 'Quán mì mấy năm không có khách?'], options: [['三年', 'sān nián', 'ba năm'], ['一年', 'yì nián', 'một năm'], ['十年', 'shí nián', 'mười năm']] }
    ]
  },
  {
    key: 'thief', level: 3, title: ['夜市里的小偷', 'Yèshì li de xiǎotōu', 'Kẻ trộm ở chợ đêm'], cover: '🏮', cast: cast('redpanda', 'panda', 'puppy'),
    shots: [
      { room: 'nightmarket', put: { panda: { x: 66, worn: { hand: 'tanghulu', head: 'chefhat' } } }, who: 'panda', line: ['糖葫芦！又大又甜的糖葫芦！', 'Tánghúlu! Yòu dà yòu tián de tánghúlu!', 'Kẹo hồ lô đây! Kẹo hồ lô vừa to vừa ngọt đây!'] },
      { put: { redpanda: { x: 26, do: 'pet-walk' }, panda: { worn: { head: 'chefhat' }, mood: 'open' }, candy: { emoji: '🍡', x: 38, y: 16, h: 14 } }, feel: 'open', who: 'panda', line: ['小偷！别跑！', 'Xiǎotōu! Bié pǎo!', 'Kẻ trộm! Đừng chạy!'] },
      { room: 'shanghai', put: { redpanda: { x: 74, do: 'pet-walk' }, candy: { emoji: '🍡', x: 86, y: 16, h: 14 }, panda: { x: 24, do: 'pet-walk' } }, feel: 'open', line: ['小熊猫跑过了三条街。', 'Xiǎo Xióngmāo pǎoguòle sān tiáo jiē.', 'Gấu Trúc chạy đuổi qua ba con phố.'] },
      { room: 'autumn', put: { redpanda: { x: 46 }, candy: { emoji: '🍡', x: 60, y: 10, h: 14 }, puppy: { x: 74, do: 'pet-shiver' }, panda: { x: 12, mood: 'open' } }, feel: 'sad', line: ['在公园里，他看见了一只又瘦又小的狗。', 'Zài gōngyuán li, tā kànjiànle yì zhī yòu shòu yòu xiǎo de gǒu.', 'Trong công viên, bạn ấy thấy một chú chó vừa gầy vừa nhỏ.'] },
      { who: 'redpanda', feel: 'sad', line: ['对不起，他两天没吃东西了。', 'Duìbuqǐ, tā liǎng tiān méi chī dōngxi le.', 'Xin lỗi, bạn ấy hai ngày chưa ăn gì rồi.'] },
      { put: { panda: { x: 18, mood: 'sad' } }, who: 'panda', line: ['你为什么不告诉我呢？', 'Nǐ wèi shénme bú gàosu wǒ ne?', 'Sao bạn không nói với mình?'] },
      { room: 'nightmarket', put: { candy: null, panda: { x: 74, mood: 'love', worn: { head: 'chefhat' } }, puppy: { x: 20, do: 'pet-jump' }, redpanda: { x: 44 }, food: { emoji: '🍜', x: 32, h: 14 } }, feel: 'love', who: 'panda', line: ['来，先吃饱，再说别的。', 'Lái, xiān chībǎo, zài shuō bié de.', 'Nào, ăn no trước đã, rồi nói chuyện khác.'] },
      { put: { redpanda: { do: 'pet-jump' } }, who: 'redpanda', line: ['我可以在这里工作，把钱还给你。', 'Wǒ kěyǐ zài zhèlǐ gōngzuò, bǎ qián huán gěi nǐ.', 'Mình có thể làm việc ở đây để trả lại tiền cho bạn.'] },
      { put: { food: null, redpanda: { x: 48, do: 'pet-wiggle' }, puppy: { x: 20, do: 'pet-jump' }, l1: { emoji: '🏮', x: 34, y: 48, h: 18, do: 'pet-sway' } }, feel: 'love', line: ['后来，这个店有了三个老板。', 'Hòulái, zhège diàn yǒule sān gè lǎobǎn.', 'Về sau, tiệm này có tới ba ông chủ.'] }
    ],
    quiz: [
      { q: ['小红为什么拿糖葫芦？', 'Xiǎohóng wèi shénme ná tánghúlu?', 'Vì sao Tiểu Hồng lấy kẹo hồ lô?'], options: [['想给小狗吃', 'xiǎng gěi Xiǎogǒu chī', 'muốn cho Cún ăn'], ['想卖给别人', 'xiǎng mài gěi biérén', 'muốn bán cho người khác'], ['自己很饿', 'zìjǐ hěn è', 'chính mình rất đói']] },
      { q: ['小狗几天没吃东西了？', 'Xiǎogǒu jǐ tiān méi chī dōngxi le?', 'Cún mấy ngày chưa ăn gì?'], options: [['两天', 'liǎng tiān', 'hai ngày'], ['三天', 'sān tiān', 'ba ngày'], ['五天', 'wǔ tiān', 'năm ngày']] },
      { q: ['最后，小红怎么还钱？', 'Zuìhòu, Xiǎohóng zěnme huán qián?', 'Cuối cùng Tiểu Hồng trả tiền bằng cách nào?'], options: [['在店里工作', 'zài diàn li gōngzuò', 'làm việc trong tiệm'], ['问妈妈要钱', 'wèn māma yào qián', 'xin tiền mẹ'], ['卖小狗', 'mài Xiǎogǒu', 'bán Cún']] }
    ]
  },
  ...FILMS_MORE
]
