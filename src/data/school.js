// Truong hoc cua gau: bai doc theo lop va noi dung ba tro choi luyen doc.
//
// Moi bai doc: lines la [chu Han, phien am, nghia]; quiz la [cau hoi, phien am, nghia,
// chi so dong co cau tra loi, 3 lua chon], lua chon DAU TIEN la dung va se duoc xao khi hien thi.
// kind: story (doan van) | notice (thong bao, tin rao) | chat (tin nhan) chi doi cach trinh bay.
// Tien do luu theo key (pet.school) nen khong doi key.
import { GRADE_1, GRADE_2 } from './schoolA'
import { GRADE_3, GRADE_4 } from './schoolB'
import { GRADE_5, GRADE_6 } from './schoolC'
import { TRUTHS_5, TRUTHS_6 } from './schoolTruths'

export const GRADES = [
  { key: 1, hanzi: '一年级', pinyin: 'yī niánjí', label: 'Lớp 1', level: 'HSK1', lessons: GRADE_1 },
  { key: 2, hanzi: '二年级', pinyin: 'èr niánjí', label: 'Lớp 2', level: 'HSK2', lessons: GRADE_2 },
  { key: 3, hanzi: '三年级', pinyin: 'sān niánjí', label: 'Lớp 3', level: 'HSK3', lessons: GRADE_3 },
  { key: 4, hanzi: '四年级', pinyin: 'sì niánjí', label: 'Lớp 4', level: 'HSK4', lessons: GRADE_4 },
  { key: 5, hanzi: '五年级', pinyin: 'wǔ niánjí', label: 'Lớp 5', level: 'HSK5', lessons: GRADE_5 },
  { key: 6, hanzi: '六年级', pinyin: 'liù niánjí', label: 'Lớp 6', level: 'HSK6', lessons: GRADE_6 }
]

// Tro Tim ban: dac diem cua tung ban gau. key trung voi key trong tu do de dung lai hinh ve.
export const FIND_SLOTS = {
  head: {
    wear: ['它戴着', 'Tā dàizhe', 'Bạn ấy đội'],
    not: ['它戴的不是', 'Tā dài de bú shì', 'Thứ bạn ấy đội không phải là'],
    none: ['它没戴帽子。', 'Tā méi dài màozi.', 'Bạn ấy không đội mũ.'],
    items: {
      strawhat: ['草帽', 'cǎomào', 'mũ rơm'],
      helmet: ['安全帽', 'ānquánmào', 'mũ bảo hộ'],
      crown: ['皇冠', 'huángguān', 'vương miện'],
      santahat: ['圣诞帽', 'shèngdànmào', 'mũ Giáng sinh'],
      chefhat: ['厨师帽', 'chúshīmào', 'mũ đầu bếp'],
      beanie: ['毛线帽', 'máoxiànmào', 'mũ len']
    }
  },
  face: {
    wear: ['它戴着', 'Tā dàizhe', 'Bạn ấy đeo'],
    not: ['它戴的不是', 'Tā dài de bú shì', 'Thứ bạn ấy đeo không phải là'],
    none: ['它没戴眼镜。', 'Tā méi dài yǎnjìng.', 'Bạn ấy không đeo kính.'],
    items: {
      glasses: ['红色的眼镜', 'hóngsè de yǎnjìng', 'kính màu đỏ'],
      sunglasses: ['墨镜', 'mòjìng', 'kính râm'],
      heartglasses: ['爱心眼镜', 'àixīn yǎnjìng', 'kính trái tim']
    }
  },
  body: {
    wear: ['它穿着', 'Tā chuānzhe', 'Bạn ấy mặc'],
    not: ['它穿的不是', 'Tā chuān de bú shì', 'Thứ bạn ấy mặc không phải là'],
    none: ['它没穿衣服。', 'Tā méi chuān yīfu.', 'Bạn ấy không mặc áo.'],
    items: {
      tshirt: ['T恤', 'T xù', 'áo thun'],
      sweater: ['毛衣', 'máoyī', 'áo len'],
      suit: ['西装', 'xīzhuāng', 'bộ vest'],
      raincoat: ['黄色的雨衣', 'huángsè de yǔyī', 'áo mưa màu vàng'],
      aodai: ['粉色的奥黛', 'fěnsè de àodài', 'áo dài màu hồng']
    }
  },
  hand: {
    wear: ['它手里拿着', 'Tā shǒu li názhe', 'Bạn ấy cầm trên tay'],
    not: ['它拿的不是', 'Tā ná de bú shì', 'Thứ bạn ấy cầm không phải là'],
    none: ['它手里什么都没有。', 'Tā shǒu li shénme dōu méiyǒu.', 'Tay bạn ấy không cầm gì.'],
    items: {
      bouquet: ['花', 'huā', 'hoa'],
      umbrella: ['雨伞', 'yǔsǎn', 'ô'],
      lantern: ['灯笼', 'dēnglong', 'đèn lồng'],
      housekey: ['房子钥匙', 'fángzi yàoshi', 'chìa khóa nhà'],
      lollipop: ['棒棒糖', 'bàngbàngtáng', 'kẹo mút']
    }
  },
  pal: {
    wear: ['它旁边有', 'Tā pángbiān yǒu', 'Bên cạnh bạn ấy có'],
    not: ['它的朋友不是', 'Tā de péngyou bú shì', 'Bạn của bạn ấy không phải là'],
    none: ['它旁边没有朋友。', 'Tā pángbiān méiyǒu péngyou.', 'Bên cạnh bạn ấy không có bạn nào.'],
    items: {
      duckling: ['小鸭子', 'xiǎo yāzi', 'vịt con'],
      bunny: ['小兔子', 'xiǎo tùzi', 'thỏ con'],
      kitten: ['小猫', 'xiǎomāo', 'mèo con'],
      penguin: ['小企鹅', 'xiǎo qǐ’é', 'chim cánh cụt con']
    }
  }
}

// Tro Don phong. name: goi thang ten. hint: ta vat, nguoi choi phai doc hieu moi biet la vat nao,
// nen moi hint chi duoc dung voi dung mot vat trong danh sach.
export const TIDY_THINGS = [
  { emoji: '🍎', name: ['苹果', 'píngguǒ', 'quả táo'], hint: ['红色的水果', 'hóngsè de shuǐguǒ', 'loại quả màu đỏ'] },
  { emoji: '🍌', name: ['香蕉', 'xiāngjiāo', 'quả chuối'], hint: ['黄色的水果', 'huángsè de shuǐguǒ', 'loại quả màu vàng'] },
  { emoji: '📘', name: ['蓝色的书', 'lánsè de shū', 'quyển sách màu xanh dương'], hint: ['可以看的东西', 'kěyǐ kàn de dōngxi', 'thứ để đọc'] },
  { emoji: '🥛', name: ['牛奶', 'niúnǎi', 'cốc sữa'], hint: ['可以喝的东西', 'kěyǐ hē de dōngxi', 'thứ uống được'] },
  { emoji: '👟', name: ['鞋', 'xié', 'chiếc giày'], hint: ['穿在脚上的东西', 'chuān zài jiǎo shang de dōngxi', 'thứ đi vào chân'] },
  { emoji: '🧢', name: ['帽子', 'màozi', 'cái mũ'], hint: ['戴在头上的东西', 'dài zài tóu shang de dōngxi', 'thứ đội trên đầu'] },
  { emoji: '☂️', name: ['雨伞', 'yǔsǎn', 'cái ô'], hint: ['下雨的时候用的东西', 'xià yǔ de shíhou yòng de dōngxi', 'thứ dùng khi trời mưa'] },
  { emoji: '📱', name: ['手机', 'shǒujī', 'điện thoại'], hint: ['能打电话的东西', 'néng dǎ diànhuà de dōngxi', 'thứ gọi điện được'] },
  { emoji: '⚽', name: ['足球', 'zúqiú', 'quả bóng đá'], hint: ['可以踢的东西', 'kěyǐ tī de dōngxi', 'thứ để đá'] },
  { emoji: '🔑', name: ['钥匙', 'yàoshi', 'chìa khóa'], hint: ['开门用的东西', 'kāimén yòng de dōngxi', 'thứ dùng để mở cửa'] },
  { emoji: '🎂', name: ['蛋糕', 'dàngāo', 'bánh kem'], hint: ['过生日的时候吃的东西', 'guò shēngrì de shíhou chī de dōngxi', 'món ăn khi mừng sinh nhật'] },
  { emoji: '🐱', name: ['小猫', 'xiǎomāo', 'mèo con'], hint: ['喜欢吃鱼的动物', 'xǐhuan chī yú de dòngwù', 'con vật thích ăn cá'] },
  { emoji: '🐰', name: ['兔子', 'tùzi', 'con thỏ'], hint: ['耳朵很长的动物', 'ěrduo hěn cháng de dòngwù', 'con vật có tai rất dài'] },
  { emoji: '🐟', name: ['鱼', 'yú', 'con cá'], hint: ['在水里游的动物', 'zài shuǐ li yóu de dòngwù', 'con vật bơi trong nước'] }
]

// x, y: tam cho dat do, theo phan tram khung hinh cua mon do go
export const TIDY_PLACES = [
  { key: 'table', spots: [
    { x: 50, y: 24, text: ['桌子上面', 'zhuōzi shàngmiàn', 'lên trên bàn'] },
    { x: 50, y: 74, text: ['桌子下面', 'zhuōzi xiàmiàn', 'xuống dưới gầm bàn'] }
  ] },
  { key: 'chair', spots: [
    { x: 46, y: 30, text: ['椅子上面', 'yǐzi shàngmiàn', 'lên trên ghế'] },
    { x: 46, y: 78, text: ['椅子下面', 'yǐzi xiàmiàn', 'xuống dưới gầm ghế'] }
  ] },
  { key: 'bed', spots: [
    { x: 62, y: 28, text: ['床上面', 'chuáng shàngmiàn', 'lên trên giường'] },
    { x: 50, y: 80, text: ['床下面', 'chuáng xiàmiàn', 'xuống dưới gầm giường'] }
  ] },
  { key: 'box', spots: [
    { x: 32, y: 40, text: ['箱子里面', 'xiāngzi lǐmiàn', 'vào trong thùng'] },
    { x: 81, y: 70, text: ['箱子旁边', 'xiāngzi pángbiān', 'bên cạnh cái thùng'] }
  ] }
]

// Tro Dung hay sai: [chu Han, phien am, nghia, dung hay sai]. Moi cap mot danh sach.
export const TRUTHS = [
  [
    ['鱼在水里。', 'Yú zài shuǐ li.', 'Cá ở trong nước.', true],
    ['一个星期有七天。', 'Yí gè xīngqī yǒu qī tiān.', 'Một tuần có bảy ngày.', true],
    ['熊猫喜欢吃竹子。', 'Xióngmāo xǐhuan chī zhúzi.', 'Gấu trúc thích ăn trúc.', true],
    ['医生在医院工作。', 'Yīshēng zài yīyuàn gōngzuò.', 'Bác sĩ làm việc ở bệnh viện.', true],
    ['妈妈的妈妈是外婆。', 'Māma de māma shì wàipó.', 'Mẹ của mẹ là bà ngoại.', true],
    ['我们用眼睛看。', 'Wǒmen yòng yǎnjing kàn.', 'Chúng ta nhìn bằng mắt.', true],
    ['苹果是水果。', 'Píngguǒ shì shuǐguǒ.', 'Táo là hoa quả.', true],
    ['下雨的时候要打伞。', 'Xià yǔ de shíhou yào dǎ sǎn.', 'Khi trời mưa phải che ô.', true],
    ['学生在学校学习。', 'Xuéshēng zài xuéxiào xuéxí.', 'Học sinh học ở trường.', true],
    ['十比八大。', 'Shí bǐ bā dà.', 'Mười lớn hơn tám.', true],
    ['小猫会开汽车。', 'Xiǎomāo huì kāi qìchē.', 'Mèo con biết lái ô tô.', false],
    ['我们用耳朵吃饭。', 'Wǒmen yòng ěrduo chīfàn.', 'Chúng ta ăn cơm bằng tai.', false],
    ['一年有十个月。', 'Yì nián yǒu shí gè yuè.', 'Một năm có mười tháng.', false],
    ['桌子会说中文。', 'Zhuōzi huì shuō Zhōngwén.', 'Cái bàn biết nói tiếng Trung.', false],
    ['爸爸是女的。', 'Bàba shì nǚ de.', 'Bố là nữ.', false],
    ['我们晚上吃早饭。', 'Wǒmen wǎnshang chī zǎofàn.', 'Chúng ta ăn sáng vào buổi tối.', false],
    ['小狗有五条腿。', 'Xiǎogǒu yǒu wǔ tiáo tuǐ.', 'Cún con có năm cái chân.', false],
    ['米饭是喝的。', 'Mǐfàn shì hē de.', 'Cơm là thứ để uống.', false],
    ['火车在天上飞。', 'Huǒchē zài tiān shang fēi.', 'Tàu hỏa bay trên trời.', false],
    ['三加三是七。', 'Sān jiā sān shì qī.', 'Ba cộng ba là bảy.', false]
  ],
  [
    ['西瓜比苹果大。', 'Xīguā bǐ píngguǒ dà.', 'Dưa hấu to hơn táo.', true],
    ['飞机比自行车快。', 'Fēijī bǐ zìxíngchē kuài.', 'Máy bay nhanh hơn xe đạp.', true],
    ['生病的时候应该多休息。', 'Shēngbìng de shíhou yīnggāi duō xiūxi.', 'Khi ốm nên nghỉ ngơi nhiều.', true],
    ['夏天很热，冬天很冷。', 'Xiàtiān hěn rè, dōngtiān hěn lěng.', 'Mùa hè nóng, mùa đông lạnh.', true],
    ['吃饭以前要洗手。', 'Chīfàn yǐqián yào xǐshǒu.', 'Trước khi ăn phải rửa tay.', true],
    ['太阳从东边出来。', 'Tàiyáng cóng dōngbiān chūlái.', 'Mặt trời mọc ở phía đông.', true],
    ['坐飞机要先去机场。', 'Zuò fēijī yào xiān qù jīchǎng.', 'Đi máy bay thì phải ra sân bay trước.', true],
    ['熊猫是黑色和白色的。', 'Xióngmāo shì hēisè hé báisè de.', 'Gấu trúc có màu đen và trắng.', true],
    ['弟弟比哥哥年轻。', 'Dìdi bǐ gēge niánqīng.', 'Em trai trẻ hơn anh trai.', true],
    ['渴了就想喝水。', 'Kě le jiù xiǎng hē shuǐ.', 'Khát thì muốn uống nước.', true],
    ['今天是星期一，明天是星期天。', 'Jīntiān shì xīngqīyī, míngtiān shì xīngqītiān.', 'Hôm nay thứ hai, mai là chủ nhật.', false],
    ['冰淇淋比茶热。', 'Bīngqílín bǐ chá rè.', 'Kem nóng hơn trà.', false],
    ['大象比老鼠小。', 'Dàxiàng bǐ lǎoshǔ xiǎo.', 'Voi nhỏ hơn chuột.', false],
    ['我们用鼻子听音乐。', 'Wǒmen yòng bízi tīng yīnyuè.', 'Chúng ta nghe nhạc bằng mũi.', false],
    ['小鸟住在水里。', 'Xiǎoniǎo zhù zài shuǐ li.', 'Chim non sống dưới nước.', false],
    ['一百块比一千块多。', 'Yìbǎi kuài bǐ yìqiān kuài duō.', 'Một trăm tệ nhiều hơn một nghìn tệ.', false],
    ['困了就应该去跑步。', 'Kùn le jiù yīnggāi qù pǎobù.', 'Buồn ngủ thì nên đi chạy bộ.', false],
    ['中午以后是早上。', 'Zhōngwǔ yǐhòu shì zǎoshang.', 'Sau buổi trưa là buổi sáng.', false],
    ['两点半是两点十五分。', 'Liǎng diǎn bàn shì liǎng diǎn shíwǔ fēn.', 'Hai rưỡi là hai giờ mười lăm.', false],
    ['看书要把眼睛关上。', 'Kàn shū yào bǎ yǎnjing guānshang.', 'Đọc sách thì phải nhắm mắt lại.', false]
  ],
  [
    ['如果下大雨，路上会很湿。', 'Rúguǒ xià dàyǔ, lùshang huì hěn shī.', 'Nếu mưa to thì đường sẽ ướt.', true],
    ['冰箱可以让食物更新鲜。', 'Bīngxiāng kěyǐ ràng shíwù gèng xīnxiān.', 'Tủ lạnh giúp thức ăn tươi hơn.', true],
    ['坐电梯比爬楼梯轻松。', 'Zuò diàntī bǐ pá lóutī qīngsōng.', 'Đi thang máy nhẹ nhàng hơn leo cầu thang.', true],
    ['迟到的意思是来得太晚。', 'Chídào de yìsi shì lái de tài wǎn.', 'Đi muộn nghĩa là đến trễ quá.', true],
    ['租房子的人每个月要付房租。', 'Zū fángzi de rén měi gè yuè yào fù fángzū.', 'Người thuê nhà mỗi tháng phải trả tiền thuê.', true],
    ['经常锻炼对身体有好处。', 'Jīngcháng duànliàn duì shēntǐ yǒu hǎochù.', 'Tập thể dục thường xuyên có lợi cho sức khỏe.', true],
    ['邻居是住在你家附近的人。', 'Línjū shì zhù zài nǐ jiā fùjìn de rén.', 'Hàng xóm là người sống gần nhà bạn.', true],
    ['月亮晚上比较容易看见。', 'Yuèliang wǎnshang bǐjiào róngyì kànjiàn.', 'Mặt trăng thường dễ thấy hơn vào buổi tối.', true],
    ['只要努力，中文就会越来越好。', 'Zhǐyào nǔlì, Zhōngwén jiù huì yuè lái yuè hǎo.', 'Chỉ cần cố gắng, tiếng Trung sẽ ngày càng tốt.', true],
    ['一个小时比半个小时长。', 'Yí gè xiǎoshí bǐ bàn gè xiǎoshí cháng.', 'Một tiếng dài hơn nửa tiếng.', true],
    ['因为很饿，所以他什么都不想吃。', 'Yīnwèi hěn è, suǒyǐ tā shénme dōu bù xiǎng chī.', 'Vì rất đói nên anh ấy chẳng muốn ăn gì.', false],
    ['十楼比二十楼高。', 'Shí lóu bǐ èrshí lóu gāo.', 'Tầng mười cao hơn tầng hai mươi.', false],
    ['图书馆里应该大声唱歌。', 'Túshūguǎn li yīnggāi dàshēng chànggē.', 'Trong thư viện nên hát thật to.', false],
    ['把牛奶放进火里会变冷。', 'Bǎ niúnǎi fàng jìn huǒ li huì biàn lěng.', 'Cho sữa vào lửa thì sữa sẽ lạnh đi.', false],
    ['司机的工作是给病人看病。', 'Sījī de gōngzuò shì gěi bìngrén kànbìng.', 'Công việc của tài xế là khám bệnh cho bệnh nhân.', false],
    ['离得越近，走路的时间越长。', 'Lí de yuè jìn, zǒulù de shíjiān yuè cháng.', 'Càng gần thì đi bộ càng lâu.', false],
    ['打折以后，东西会更贵。', 'Dǎzhé yǐhòu, dōngxi huì gèng guì.', 'Sau khi giảm giá, đồ sẽ đắt hơn.', false],
    ['除了熊猫，所有动物都不吃东西。', 'Chúle xióngmāo, suǒyǒu dòngwù dōu bù chī dōngxi.', 'Ngoài gấu trúc ra, mọi con vật đều không ăn gì.', false],
    ['人必须先起床，然后才能睡醒。', 'Rén bìxū xiān qǐchuáng, ránhòu cái néng shuìxǐng.', 'Người ta phải ra khỏi giường trước rồi mới tỉnh ngủ được.', false],
    ['忘记密码以后，开门更方便。', 'Wàngjì mìmǎ yǐhòu, kāimén gèng fāngbiàn.', 'Quên mật mã rồi thì mở cửa càng tiện.', false]
  ],
  [
    ['签合同以前，应该仔细看内容。', 'Qiān hétong yǐqián, yīnggāi zǐxì kàn nèiróng.', 'Trước khi ký hợp đồng nên đọc kỹ nội dung.', true],
    ['顶楼是一栋楼最高的一层。', 'Dǐnglóu shì yí dòng lóu zuì gāo de yì céng.', 'Tầng thượng là tầng cao nhất của một tòa nhà.', true],
    ['值得买的意思是买了不后悔。', 'Zhídé mǎi de yìsi shì mǎile bú hòuhuǐ.', 'Đáng mua nghĩa là mua rồi không hối hận.', true],
    ['养成好习惯需要时间。', 'Yǎngchéng hǎo xíguàn xūyào shíjiān.', 'Tạo thói quen tốt cần có thời gian.', true],
    ['诚实的人不会故意骗人。', 'Chéngshí de rén bú huì gùyì piàn rén.', 'Người thật thà không cố ý lừa ai.', true],
    ['面积越大，房价一般越高。', 'Miànjī yuè dà, fángjià yìbān yuè gāo.', 'Diện tích càng lớn, giá nhà thường càng cao.', true],
    ['节约用水对环境有好处。', 'Jiéyuē yòng shuǐ duì huánjìng yǒu hǎochù.', 'Tiết kiệm nước có lợi cho môi trường.', true],
    ['经验往往是从失败中得到的。', 'Jīngyàn wǎngwǎng shì cóng shībài zhōng dédào de.', 'Kinh nghiệm thường có được từ thất bại.', true],
    ['堵车的时候，坐地铁可能更快。', 'Dǔchē de shíhou, zuò dìtiě kěnéng gèng kuài.', 'Khi tắc đường, đi tàu điện ngầm có thể nhanh hơn.', true],
    ['即使下雨，室内运动也能进行。', 'Jíshǐ xià yǔ, shìnèi yùndòng yě néng jìnxíng.', 'Dù trời mưa vẫn tập được trong nhà.', true],
    ['房东是付房租的人。', 'Fángdōng shì fù fángzū de rén.', 'Chủ nhà là người trả tiền thuê nhà.', false],
    ['既然已经买了票，就不能上车。', 'Jìrán yǐjīng mǎile piào, jiù bù néng shàng chē.', 'Đã mua vé rồi thì không được lên xe.', false],
    ['塑料袋扔在海里对鱼很好。', 'Sùliàodài rēng zài hǎi li duì yú hěn hǎo.', 'Vứt túi ni lông xuống biển rất tốt cho cá.', false],
    ['竞争越激烈，成功越容易。', 'Jìngzhēng yuè jīliè, chénggōng yuè róngyì.', 'Cạnh tranh càng gay gắt càng dễ thành công.', false],
    ['免费的意思是价格特别高。', 'Miǎnfèi de yìsi shì jiàgé tèbié gāo.', 'Miễn phí nghĩa là giá đặc biệt cao.', false],
    ['安静的小区到处都是噪音。', 'Ānjìng de xiǎoqū dàochù dōu shì zàoyīn.', 'Khu dân cư yên tĩnh thì chỗ nào cũng ồn.', false],
    ['不管多努力，水平都会越来越差。', 'Bùguǎn duō nǔlì, shuǐpíng dōu huì yuè lái yuè chà.', 'Dù cố gắng đến đâu, trình độ cũng ngày càng kém.', false],
    ['降价就是把价格提高。', 'Jiàngjià jiùshì bǎ jiàgé tígāo.', 'Giảm giá là nâng giá lên.', false],
    ['为了省钱，他每天都买最贵的东西。', 'Wèile shěng qián, tā měi tiān dōu mǎi zuì guì de dōngxi.', 'Để tiết kiệm, ngày nào anh ấy cũng mua đồ đắt nhất.', false],
    ['没电的手机也能一直打电话。', 'Méi diàn de shǒujī yě néng yìzhí dǎ diànhuà.', 'Điện thoại hết pin vẫn gọi mãi được.', false]
  ],
  TRUTHS_5,
  TRUTHS_6
]
