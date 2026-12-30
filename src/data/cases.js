// Vu an cua Tham tu gau. Cot truyen va nhan vat tu soan, khong lay tu tac pham nao.
//
// Moi doan chu la [chu Han, phien am, nghia]. Mot vu gom:
// - clues: 5 manh moi, suspects: 3 nhan vat, moi nguoi noi 3 cau (says).
// - lies: cau noi doi (suspect, say = vi tri cau) va cac manh moi vach duoc no (clues, dung mon nao cung
//   duoc). Moi cau con lai phai la that hoac khong manh moi nao cai lai, neu khong nguoi choi se oan.
// - solve: cau hoi phan an, lua chon DAU TIEN la dung va se duoc xao; clue la manh moi de goi y khi sai.
// - card: chu tren tam the cua 月影. Nam chu cua nam vu dau ghep thanh 月圆夜竹林, dan toi vu cuoi.
// Luat choi cong bang: moi dieu can de pha an deu phai nam trong clues va says.
// Khong co nguoi chet, dong co luon hieu duoc. Tien do luu theo key (pet.cases) nen khong doi key.
import { CASES_A } from './casesA'
import { CASES_B } from './casesB'
import { CASES_C } from './casesC'
import { CASES_D } from './casesD'
import { CASES_E } from './casesE'

const CASES_FIRST = [
  {
    key: 'mooncake', level: 'HSK2', emoji: '🥮', room: 'kitchen',
    title: ['消失的月饼', 'Xiāoshī de yuèbing', 'Chiếc bánh trung thu biến mất'],
    intro: [
      ['今天下午，厨房里的大月饼不见了！', 'Jīntiān xiàwǔ, chúfáng li de dà yuèbing bú jiàn le!', 'Chiều nay, chiếc bánh trung thu to trong bếp biến mất!'],
      ['两点的时候，月饼还在桌子上。', 'Liǎng diǎn de shíhou, yuèbing hái zài zhuōzi shang.', 'Lúc hai giờ, bánh vẫn còn trên bàn.'],
      ['四点的时候，桌子上什么都没有了。', 'Sì diǎn de shíhou, zhuōzi shang shénme dōu méiyǒu le.', 'Lúc bốn giờ, trên bàn chẳng còn gì nữa.'],
      ['是谁拿走的呢？', 'Shì shéi názǒu de ne?', 'Ai đã lấy đi nhỉ?']
    ],
    clues: [
      { key: 'weather', emoji: '📱', name: ['天气', 'tiānqì', 'thời tiết'], lines: [
        ['今天的天气：上午晴天。', 'Jīntiān de tiānqì: shàngwǔ qíngtiān.', 'Thời tiết hôm nay: buổi sáng trời nắng.'],
        ['下午两点到五点，下大雨。', 'Xiàwǔ liǎng diǎn dào wǔ diǎn, xià dàyǔ.', 'Hai giờ đến năm giờ chiều, mưa to.']
      ] },
      { key: 'box', emoji: '🗑️', name: ['月饼盒子', 'yuèbing hézi', 'hộp bánh'], lines: [
        ['垃圾桶里有月饼的盒子。', 'Lājītǒng li yǒu yuèbing de hézi.', 'Trong thùng rác có hộp bánh trung thu.'],
        ['盒子上有几根白色的毛。', 'Hézi shang yǒu jǐ gēn báisè de máo.', 'Trên hộp có mấy sợi lông màu trắng.']
      ] },
      { key: 'umbrella', emoji: '☂️', name: ['雨伞', 'yǔsǎn', 'chiếc ô'], lines: [
        ['厨房门口有一把湿的雨伞。', 'Chúfáng ménkǒu yǒu yì bǎ shī de yǔsǎn.', 'Trước cửa bếp có một chiếc ô ướt.'],
        ['雨伞上写着“小兔”。', 'Yǔsǎn shang xiězhe “Xiǎotù”.', 'Trên ô viết chữ “Thỏ con”.']
      ] },
      { key: 'letter', emoji: '✉️', name: ['一封信', 'yì fēng xìn', 'một lá thư'], lines: [
        ['小兔：奶奶生病了。', 'Xiǎotù: nǎinai shēngbìng le.', 'Thỏ con: bà nội ốm rồi.'],
        ['她什么都不想吃，只想吃月饼。', 'Tā shénme dōu bù xiǎng chī, zhǐ xiǎng chī yuèbing.', 'Bà chẳng muốn ăn gì, chỉ muốn ăn bánh trung thu.']
      ] },
      { key: 'dentist', emoji: '🦷', name: ['医院的纸条', 'yīyuàn de zhǐtiáo', 'giấy hẹn bệnh viện'], lines: [
        ['小猪，今天下午两点到四点看牙。', 'Xiǎozhū, jīntiān xiàwǔ liǎng diǎn dào sì diǎn kàn yá.', 'Lợn con, khám răng từ hai giờ đến bốn giờ chiều nay.'],
        ['医生写：他今天来了。', 'Yīshēng xiě: tā jīntiān lái le.', 'Bác sĩ ghi: hôm nay cậu ấy có đến.']
      ] }
    ],
    suspects: [
      { key: 'pig', emoji: '🐷', name: ['小猪', 'Xiǎozhū', 'Lợn con'], says: [
        ['我最喜欢吃月饼了！', 'Wǒ zuì xǐhuan chī yuèbing le!', 'Mình thích ăn bánh trung thu nhất!'],
        ['可是今天我的牙很疼。', 'Kěshì jīntiān wǒ de yá hěn téng.', 'Nhưng hôm nay răng mình đau lắm.'],
        ['下午三点我在医院。', 'Xiàwǔ sān diǎn wǒ zài yīyuàn.', 'Ba giờ chiều mình ở bệnh viện.']
      ] },
      { key: 'rabbit', emoji: '🐰', name: ['小兔', 'Xiǎotù', 'Thỏ con'], says: [
        ['下午三点，我坐在公园里看书。', 'Xiàwǔ sān diǎn, wǒ zuò zài gōngyuán li kàn shū.', 'Ba giờ chiều, mình ngồi đọc sách trong công viên.'],
        ['今天我没来过厨房。', 'Jīntiān wǒ méi láiguo chúfáng.', 'Hôm nay mình chưa từng vào bếp.'],
        ['我每天都吃胡萝卜。', 'Wǒ měi tiān dōu chī húluóbo.', 'Ngày nào mình cũng ăn cà rốt.']
      ] },
      { key: 'cat', emoji: '🐱', name: ['小黄猫', 'Xiǎo Huángmāo', 'Mèo vàng'], says: [
        ['我的毛是黄色的，很漂亮吧？', 'Wǒ de máo shì huángsè de, hěn piàoliang ba?', 'Lông mình màu vàng, đẹp không?'],
        ['我喜欢吃鱼，不喜欢吃甜的。', 'Wǒ xǐhuan chī yú, bù xǐhuan chī tián de.', 'Mình thích ăn cá, không thích đồ ngọt.'],
        ['下雨天我只想睡觉。', 'Xià yǔ tiān wǒ zhǐ xiǎng shuìjiào.', 'Ngày mưa mình chỉ muốn ngủ.']
      ] }
    ],
    lies: [
      { suspect: 'rabbit', say: 0, clues: ['weather', 'umbrella'], reply: ['啊，下雨了吗？我、我记错了！', 'À, xià yǔ le ma? Wǒ, wǒ jìcuò le!', 'A, trời mưa à? Mình, mình nhớ nhầm!'] },
      { suspect: 'rabbit', say: 1, clues: ['umbrella', 'box'], reply: ['好吧，我来过。对不起……', 'Hǎo ba, wǒ láiguo. Duìbuqǐ…', 'Được rồi, mình có vào. Mình xin lỗi…'] }
    ],
    solve: [
      { q: ['谁拿走了月饼？', 'Shéi názǒule yuèbing?', 'Ai đã lấy bánh trung thu?'], clue: 'box', options: [['小兔', 'Xiǎotù', 'Thỏ con'], ['小猪', 'Xiǎozhū', 'Lợn con'], ['小黄猫', 'Xiǎo Huángmāo', 'Mèo vàng']] },
      { q: ['为什么要拿月饼？', 'Wèishénme yào ná yuèbing?', 'Vì sao lại lấy bánh?'], clue: 'letter', options: [['想送给生病的奶奶', 'xiǎng sòng gěi shēngbìng de nǎinai', 'muốn tặng bà đang ốm'], ['自己太饿了', 'zìjǐ tài è le', 'tự mình đói quá'], ['想卖给小猪', 'xiǎng mài gěi Xiǎozhū', 'muốn bán cho Lợn con']] }
    ],
    truth: [
      ['小兔的奶奶病了，只想吃月饼。', 'Xiǎotù de nǎinai bìng le, zhǐ xiǎng chī yuèbing.', 'Bà của Thỏ con ốm, chỉ muốn ăn bánh trung thu.'],
      ['小兔没有钱，不好意思说，就偷偷拿走了。', 'Xiǎotù méiyǒu qián, bù hǎoyìsi shuō, jiù tōutōu názǒu le.', 'Thỏ con không có tiền, ngại nói ra nên lén lấy đi.'],
      ['大家没有生气，还一起去看奶奶。', 'Dàjiā méiyǒu shēngqì, hái yìqǐ qù kàn nǎinai.', 'Mọi người không giận, còn cùng nhau đi thăm bà.'],
      ['可是，桌子下面怎么有一张卡片？', 'Kěshì, zhuōzi xiàmiàn zěnme yǒu yì zhāng kǎpiàn?', 'Nhưng sao dưới gầm bàn lại có một tấm thẻ?']
    ],
    card: '月'
  },
  {
    key: 'lockedroom', level: 'HSK3', emoji: '🏆', room: 'study',
    title: ['锁着的书房', 'Suǒzhe de shūfáng', 'Căn phòng khóa kín'],
    intro: [
      ['猴老板的金杯不见了！', 'Hóu lǎobǎn de jīnbēi bú jiàn le!', 'Chiếc cúp vàng của ông chủ Khỉ biến mất!'],
      ['书房在三楼，门是锁着的，钥匙只有一把。', 'Shūfáng zài sān lóu, mén shì suǒzhe de, yàoshi zhǐ yǒu yì bǎ.', 'Phòng sách ở tầng ba, cửa khóa, chìa chỉ có một chiếc.'],
      ['门口一直有大象，没有人进去过。', 'Ménkǒu yìzhí yǒu Dàxiàng, méiyǒu rén jìnqùguo.', 'Trước cửa luôn có Voi, không ai từng vào.'],
      ['小偷是怎么把金杯拿出去的？', 'Xiǎotōu shì zěnme bǎ jīnbēi ná chūqù de?', 'Tên trộm mang cúp ra ngoài bằng cách nào?']
    ],
    clues: [
      { key: 'window', emoji: '🪟', name: ['窗户', 'chuānghu', 'cửa sổ'], lines: [
        ['窗户开着，但是只开了十厘米。', 'Chuānghu kāizhe, dànshì zhǐ kāile shí límǐ.', 'Cửa sổ mở, nhưng chỉ mở mười xăng-ti-mét.'],
        ['金杯有三十厘米宽，出不去。', 'Jīnbēi yǒu sānshí límǐ kuān, chū bu qù.', 'Cúp vàng rộng ba mươi xăng-ti-mét, không lọt ra được.']
      ] },
      { key: 'pot', emoji: '🪴', name: ['大花盆', 'dà huāpén', 'chậu hoa to'], lines: [
        ['花盆里的土是新的，花都歪了。', 'Huāpén li de tǔ shì xīn de, huā dōu wāi le.', 'Đất trong chậu còn mới, hoa nghiêng hết cả.'],
        ['旁边有一副手套，上面写着“猴”。', 'Pángbiān yǒu yí fù shǒutào, shàngmiàn xiězhe “Hóu”.', 'Bên cạnh có một đôi găng tay, trên đó viết chữ “Khỉ”.']
      ] },
      { key: 'insurance', emoji: '📄', name: ['保险合同', 'bǎoxiǎn hétong', 'hợp đồng bảo hiểm'], lines: [
        ['如果金杯被偷，保险公司给十万块。', 'Rúguǒ jīnbēi bèi tōu, bǎoxiǎn gōngsī gěi shíwàn kuài.', 'Nếu cúp vàng bị trộm, công ty bảo hiểm trả một trăm nghìn tệ.'],
        ['合同是上个星期刚买的。', 'Hétong shì shàng gè xīngqī gāng mǎi de.', 'Hợp đồng vừa mua tuần trước.']
      ] },
      { key: 'scale', emoji: '⚖️', name: ['金杯的介绍', 'jīnbēi de jièshào', 'giới thiệu chiếc cúp'], lines: [
        ['这个金杯重八公斤。', 'Zhège jīnbēi zhòng bā gōngjīn.', 'Chiếc cúp này nặng tám ki-lô-gam.'],
        ['一般的小动物都拿不动。', 'Yìbān de xiǎo dòngwù dōu ná bu dòng.', 'Con vật nhỏ bình thường đều không nhấc nổi.']
      ] },
      { key: 'bill', emoji: '💸', name: ['银行的信', 'yínháng de xìn', 'thư ngân hàng'], lines: [
        ['猴先生，您的商店今年没有赚钱。', 'Hóu xiānsheng, nín de shāngdiàn jīnnián méiyǒu zhuànqián.', 'Ông Khỉ, cửa hàng của ông năm nay không có lãi.'],
        ['请在这个月还九万块。', 'Qǐng zài zhège yuè huán jiǔwàn kuài.', 'Vui lòng trả chín mươi nghìn tệ trong tháng này.']
      ] }
    ],
    suspects: [
      { key: 'monkey', emoji: '🐵', name: ['猴老板', 'Hóu lǎobǎn', 'Ông chủ Khỉ'], says: [
        ['这个金杯是我爸爸留给我的。', 'Zhège jīnbēi shì wǒ bàba liú gěi wǒ de.', 'Chiếc cúp này là bố tôi để lại cho tôi.'],
        ['小偷一定是从窗户把金杯拿走的！', 'Xiǎotōu yídìng shì cóng chuānghu bǎ jīnbēi názǒu de!', 'Chắc chắn tên trộm mang cúp đi qua cửa sổ!'],
        ['我最近没碰过那个花盆。', 'Wǒ zuìjìn méi pèngguo nàge huāpén.', 'Dạo này tôi chưa đụng vào chậu hoa đó.']
      ] },
      { key: 'bird', emoji: '🐦', name: ['小鸟', 'Xiǎoniǎo', 'Chim nhỏ'], says: [
        ['我每天都从三楼的窗户外面飞过。', 'Wǒ měi tiān dōu cóng sān lóu de chuānghu wàimiàn fēiguò.', 'Ngày nào mình cũng bay qua ngoài cửa sổ tầng ba.'],
        ['我见过那个金杯，真漂亮。', 'Wǒ jiànguo nàge jīnbēi, zhēn piàoliang.', 'Mình từng thấy chiếc cúp đó, đẹp thật.'],
        ['我连一个苹果都拿不动。', 'Wǒ lián yí gè píngguǒ dōu ná bu dòng.', 'Đến một quả táo mình còn không nhấc nổi.']
      ] },
      { key: 'elephant', emoji: '🐘', name: ['大象', 'Dàxiàng', 'Voi'], says: [
        ['我一直站在门口，没去过别的地方。', 'Wǒ yìzhí zhàn zài ménkǒu, méi qùguo bié de dìfang.', 'Tôi đứng trước cửa suốt, không đi chỗ nào khác.'],
        ['今天只有猴老板进去过。', 'Jīntiān zhǐyǒu Hóu lǎobǎn jìnqùguo.', 'Hôm nay chỉ có ông chủ Khỉ từng vào.'],
        ['他出来的时候，手里什么都没有。', 'Tā chūlái de shíhou, shǒu li shénme dōu méiyǒu.', 'Lúc ông ấy ra, trên tay không có gì.']
      ] }
    ],
    lies: [
      { suspect: 'monkey', say: 1, clues: ['window'], reply: ['什么？窗户只开了十厘米？糟糕……', 'Shénme? Chuānghu zhǐ kāile shí límǐ? Zāogāo…', 'Cái gì? Cửa sổ chỉ mở mười xăng-ti-mét à? Chết rồi…'] },
      { suspect: 'monkey', say: 2, clues: ['pot'], reply: ['那、那不是我的手套！……好吧，是我的。', 'Nà, nà bú shì wǒ de shǒutào! … Hǎo ba, shì wǒ de.', 'Đó, đó không phải găng tay của tôi!… Thôi được, là của tôi.'] }
    ],
    solve: [
      { q: ['金杯现在在哪儿？', 'Jīnbēi xiànzài zài nǎr?', 'Chiếc cúp vàng giờ ở đâu?'], clue: 'pot', options: [['还在书房里，在花盆的土下面', 'hái zài shūfáng li, zài huāpén de tǔ xiàmiàn', 'vẫn trong phòng sách, dưới lớp đất của chậu hoa'], ['被小鸟拿走了', 'bèi Xiǎoniǎo názǒu le', 'bị Chim nhỏ lấy đi rồi'], ['在大象的家里', 'zài Dàxiàng de jiā li', 'ở nhà của Voi']] },
      { q: ['谁是“小偷”？', 'Shéi shì “xiǎotōu”?', 'Ai là “tên trộm”?'], clue: 'pot', options: [['猴老板自己', 'Hóu lǎobǎn zìjǐ', 'chính ông chủ Khỉ'], ['小鸟', 'Xiǎoniǎo', 'Chim nhỏ'], ['大象', 'Dàxiàng', 'Voi']] },
      { q: ['他为什么这样做？', 'Tā wèishénme zhèyàng zuò?', 'Vì sao ông ta làm vậy?'], clue: 'insurance', options: [['想要保险公司的钱', 'xiǎng yào bǎoxiǎn gōngsī de qián', 'muốn tiền của công ty bảo hiểm'], ['不喜欢这个金杯', 'bù xǐhuan zhège jīnbēi', 'không thích chiếc cúp này'], ['想跟大象开玩笑', 'xiǎng gēn Dàxiàng kāi wánxiào', 'muốn đùa với Voi']] }
    ],
    truth: [
      ['金杯根本没有离开过书房！', 'Jīnbēi gēnběn méiyǒu líkāiguo shūfáng!', 'Chiếc cúp hoàn toàn chưa rời khỏi phòng sách!'],
      ['猴老板把它埋在花盆里，然后说有小偷。', 'Hóu lǎobǎn bǎ tā mái zài huāpén li, ránhòu shuō yǒu xiǎotōu.', 'Ông chủ Khỉ chôn nó trong chậu hoa rồi bảo có trộm.'],
      ['他欠银行很多钱，想用这个办法还钱。', 'Tā qiàn yínháng hěn duō qián, xiǎng yòng zhège bànfǎ huán qián.', 'Ông ta nợ ngân hàng nhiều tiền, muốn dùng cách này để trả.'],
      ['花盆下面，又有一张卡片，还有一根棕色的羽毛。', 'Huāpén xiàmiàn, yòu yǒu yì zhāng kǎpiàn, hái yǒu yì gēn zōngsè de yǔmáo.', 'Dưới chậu hoa lại có một tấm thẻ, và một chiếc lông vũ màu nâu.']
    ],
    card: '圆'
  },
  {
    key: 'haunted', level: 'HSK3', emoji: '👻', room: 'newhome',
    title: ['闹鬼的房子', 'Nàoguǐ de fángzi', 'Căn nhà có ma'],
    intro: [
      ['牛先生要卖房子，可是没有人敢买。', 'Niú xiānsheng yào mài fángzi, kěshì méiyǒu rén gǎn mǎi.', 'Ông Trâu muốn bán nhà, nhưng không ai dám mua.'],
      ['大家都说，半夜墙里有奇怪的声音。', 'Dàjiā dōu shuō, bànyè qiáng li yǒu qíguài de shēngyīn.', 'Mọi người đều nói nửa đêm trong tường có tiếng lạ.'],
      ['已经有五个客人被吓跑了。', 'Yǐjīng yǒu wǔ gè kèren bèi xiàpǎo le.', 'Đã có năm người khách bị dọa chạy mất.'],
      ['真的有鬼吗？我们去看看！', 'Zhēn de yǒu guǐ ma? Wǒmen qù kànkan!', 'Có ma thật không? Mình đi xem nào!']
    ],
    clues: [
      { key: 'speaker', emoji: '🔊', name: ['小音箱', 'xiǎo yīnxiāng', 'chiếc loa nhỏ'], lines: [
        ['墙后面藏着一个小音箱。', 'Qiáng hòumiàn cángzhe yí gè xiǎo yīnxiāng.', 'Sau bức tường giấu một chiếc loa nhỏ.'],
        ['它的电线一直连到隔壁胡太太家。', 'Tā de diànxiàn yìzhí liándào gébì Hú tàitai jiā.', 'Dây điện của nó nối sang tận nhà bà Hồ bên cạnh.']
      ] },
      { key: 'receipt', emoji: '🧾', name: ['购物小票', 'gòuwù xiǎopiào', 'hóa đơn mua hàng'], lines: [
        ['小音箱，一个，三百块。', 'Xiǎo yīnxiāng, yí gè, sānbǎi kuài.', 'Loa nhỏ, một chiếc, ba trăm tệ.'],
        ['客人的名字：胡太太。', 'Kèren de míngzi: Hú tàitai.', 'Tên khách hàng: bà Hồ.']
      ] },
      { key: 'chat', emoji: '💬', name: ['手机短信', 'shǒujī duǎnxìn', 'tin nhắn điện thoại'], lines: [
        ['胡太太：“别着急，他很快就会降价。”', 'Hú tàitai: “Bié zháojí, tā hěn kuài jiù huì jiàngjià.”', 'Bà Hồ: “Đừng sốt ruột, ông ấy sắp giảm giá rồi.”'],
        ['“等价格最低的时候，我就把它买下来。”', '“Děng jiàgé zuì dī de shíhou, wǒ jiù bǎ tā mǎi xiàlái.”', '“Đợi lúc giá thấp nhất, tôi sẽ mua lại nó.”']
      ] },
      { key: 'drum', emoji: '🥁', name: ['修理店的纸条', 'xiūlǐdiàn de zhǐtiáo', 'giấy của tiệm sửa'], lines: [
        ['楼上小鼠的鼓坏了，这个月都在店里修。', 'Lóushàng Xiǎoshǔ de gǔ huài le, zhège yuè dōu zài diàn li xiū.', 'Trống của Chuột ở tầng trên bị hỏng, cả tháng nay để ở tiệm sửa.'],
        ['下个月才能来取。', 'Xià gè yuè cái néng lái qǔ.', 'Tháng sau mới lấy được.']
      ] },
      { key: 'price', emoji: '🏷️', name: ['卖房广告', 'mài fáng guǎnggào', 'tin rao bán nhà'], lines: [
        ['原来的价格：三百万。', 'Yuánlái de jiàgé: sānbǎi wàn.', 'Giá ban đầu: ba triệu tệ.'],
        ['现在的价格：两百二十万，已经降了两次。', 'Xiànzài de jiàgé: liǎngbǎi èrshí wàn, yǐjīng jiàngle liǎng cì.', 'Giá hiện tại: hai triệu hai trăm nghìn tệ, đã giảm hai lần.']
      ] }
    ],
    suspects: [
      { key: 'ox', emoji: '🐮', name: ['牛先生', 'Niú xiānsheng', 'Ông Trâu'], says: [
        ['我想搬去跟女儿一起住，所以要卖房。', 'Wǒ xiǎng bānqù gēn nǚ’ér yìqǐ zhù, suǒyǐ yào mài fáng.', 'Tôi muốn chuyển đến ở cùng con gái nên cần bán nhà.'],
        ['我在这儿住了二十年，从来没见过鬼。', 'Wǒ zài zhèr zhùle èrshí nián, cónglái méi jiànguo guǐ.', 'Tôi ở đây hai mươi năm, chưa từng thấy ma.'],
        ['为了卖出去，我只好降价。', 'Wèile mài chūqù, wǒ zhǐhǎo jiàngjià.', 'Để bán được, tôi đành phải giảm giá.']
      ] },
      { key: 'mouse', emoji: '🐭', name: ['小鼠', 'Xiǎoshǔ', 'Chuột'], says: [
        ['我住在楼上，喜欢打鼓。', 'Wǒ zhù zài lóushàng, xǐhuan dǎgǔ.', 'Mình ở tầng trên, thích đánh trống.'],
        ['可是我的鼓坏了，这个月没打过。', 'Kěshì wǒ de gǔ huài le, zhège yuè méi dǎguo.', 'Nhưng trống của mình hỏng rồi, tháng này chưa đánh lần nào.'],
        ['半夜的声音也吵得我睡不着！', 'Bànyè de shēngyīn yě chǎo de wǒ shuì bu zháo!', 'Tiếng động nửa đêm cũng làm mình không ngủ được!']
      ] },
      { key: 'fox', emoji: '🦊', name: ['胡太太', 'Hú tàitai', 'Bà Hồ'], says: [
        ['我是他的邻居，在隔壁住了三年。', 'Wǒ shì tā de línjū, zài gébì zhùle sān nián.', 'Tôi là hàng xóm của ông ấy, ở nhà bên đã ba năm.'],
        ['音箱？我从来没买过那种东西。', 'Yīnxiāng? Wǒ cónglái méi mǎiguo nà zhǒng dōngxi.', 'Loa à? Tôi chưa từng mua thứ đó.'],
        ['那套房子，送给我我都不要！', 'Nà tào fángzi, sòng gěi wǒ wǒ dōu bú yào!', 'Căn nhà đó, cho tôi tôi cũng chẳng lấy!']
      ] }
    ],
    lies: [
      { suspect: 'fox', say: 1, clues: ['receipt', 'speaker'], reply: ['哎呀，小票怎么在你那儿？', 'Āiyā, xiǎopiào zěnme zài nǐ nàr?', 'Ôi, sao hóa đơn lại ở chỗ cậu?'] },
      { suspect: 'fox', say: 2, clues: ['chat'], reply: ['你怎么看到我的短信了？！', 'Nǐ zěnme kàndào wǒ de duǎnxìn le?!', 'Sao cậu lại thấy tin nhắn của tôi?!'] }
    ],
    solve: [
      { q: ['半夜的声音是什么？', 'Bànyè de shēngyīn shì shénme?', 'Tiếng động nửa đêm là gì?'], clue: 'speaker', options: [['音箱放出来的声音', 'yīnxiāng fàng chūlái de shēngyīn', 'tiếng phát ra từ loa'], ['小鼠打鼓的声音', 'Xiǎoshǔ dǎgǔ de shēngyīn', 'tiếng Chuột đánh trống'], ['真的有鬼', 'zhēn de yǒu guǐ', 'có ma thật']] },
      { q: ['是谁做的？', 'Shì shéi zuò de?', 'Ai đã làm?'], clue: 'receipt', options: [['胡太太', 'Hú tàitai', 'Bà Hồ'], ['牛先生', 'Niú xiānsheng', 'Ông Trâu'], ['小鼠', 'Xiǎoshǔ', 'Chuột']] },
      { q: ['她的目的是什么？', 'Tā de mùdì shì shénme?', 'Mục đích của bà ta là gì?'], clue: 'chat', options: [['让房子降价，自己便宜地买', 'ràng fángzi jiàngjià, zìjǐ piányi de mǎi', 'làm nhà giảm giá để tự mua rẻ'], ['让牛先生早点儿睡觉', 'ràng Niú xiānsheng zǎo diǎnr shuìjiào', 'để ông Trâu ngủ sớm hơn'], ['跟客人开玩笑', 'gēn kèren kāi wánxiào', 'đùa với khách']] }
    ],
    truth: [
      ['世界上没有鬼，只有一个小音箱。', 'Shìjiè shang méiyǒu guǐ, zhǐyǒu yí gè xiǎo yīnxiāng.', 'Trên đời không có ma, chỉ có một chiếc loa nhỏ.'],
      ['胡太太想便宜地买房，所以每天半夜吓人。', 'Hú tàitai xiǎng piányi de mǎi fáng, suǒyǐ měi tiān bànyè xiàrén.', 'Bà Hồ muốn mua nhà giá rẻ nên đêm nào cũng dọa người.'],
      ['真相出来以后，房子三天就卖出去了，还是原来的价格！', 'Zhēnxiàng chūlái yǐhòu, fángzi sān tiān jiù mài chūqù le, háishi yuánlái de jiàgé!', 'Sự thật được làm rõ, căn nhà bán được trong ba ngày, vẫn đúng giá ban đầu!'],
      ['窗户边上，又是那种卡片和棕色的羽毛……', 'Chuānghu biān shang, yòu shì nà zhǒng kǎpiàn hé zōngsè de yǔmáo…', 'Bên cửa sổ, lại là tấm thẻ ấy và chiếc lông vũ màu nâu…']
    ],
    card: '夜'
  },
  {
    key: 'photo', level: 'HSK3', emoji: '📷', room: 'classroom',
    title: ['照片里的时间', 'Zhàopiàn li de shíjiān', 'Thời gian trong bức ảnh'],
    intro: [
      ['学校的玻璃奖杯被打破了！', 'Xuéxiào de bōli jiǎngbēi bèi dǎpò le!', 'Chiếc cúp thủy tinh của trường bị vỡ rồi!'],
      ['下午三点，老师听见很大的声音。', 'Xiàwǔ sān diǎn, lǎoshī tīngjiàn hěn dà de shēngyīn.', 'Ba giờ chiều, thầy nghe thấy một tiếng rất to.'],
      ['小狗说他有照片，可以证明自己不在那儿。', 'Xiǎogǒu shuō tā yǒu zhàopiàn, kěyǐ zhèngmíng zìjǐ bú zài nàr.', 'Cún nói cậu ấy có ảnh chứng minh mình không ở đó.'],
      ['照片会说谎吗？', 'Zhàopiàn huì shuōhuǎng ma?', 'Ảnh có biết nói dối không?']
    ],
    clues: [
      { key: 'photo', emoji: '🖼️', name: ['小狗的照片', 'Xiǎogǒu de zhàopiàn', 'bức ảnh của Cún'], lines: [
        ['小狗在家里笑，墙上的钟是三点。', 'Xiǎogǒu zài jiā li xiào, qiáng shang de zhōng shì sān diǎn.', 'Cún cười ở trong nhà, đồng hồ trên tường chỉ ba giờ.'],
        ['可是窗户外面，天已经黑了。', 'Kěshì chuānghu wàimiàn, tiān yǐjīng hēi le.', 'Nhưng ngoài cửa sổ, trời đã tối.']
      ] },
      { key: 'sunset', emoji: '🌇', name: ['日历', 'rìlì', 'tờ lịch'], lines: [
        ['今天是星期五。', 'Jīntiān shì xīngqīwǔ.', 'Hôm nay là thứ sáu.'],
        ['太阳下午六点才下山。', 'Tàiyáng xiàwǔ liù diǎn cái xiàshān.', 'Sáu giờ chiều mặt trời mới lặn.']
      ] },
      { key: 'log', emoji: '📋', name: ['门口的记录', 'ménkǒu de jìlù', 'sổ ghi ở cổng'], lines: [
        ['两点半，小猴回家了。', 'Liǎng diǎn bàn, Xiǎohóu huí jiā le.', 'Hai rưỡi, Khỉ con về nhà.'],
        ['两点五十分，小狗拿着足球进了学校。', 'Liǎng diǎn wǔshí fēn, Xiǎogǒu názhe zúqiú jìnle xuéxiào.', 'Hai giờ năm mươi, Cún cầm bóng đá vào trường.']
      ] },
      { key: 'ball', emoji: '⚽', name: ['足球', 'zúqiú', 'quả bóng đá'], lines: [
        ['破了的奖杯旁边有一个足球。', 'Pòle de jiǎngbēi pángbiān yǒu yí gè zúqiú.', 'Bên chiếc cúp vỡ có một quả bóng đá.'],
        ['足球上有一点儿玻璃。', 'Zúqiú shang yǒu yìdiǎnr bōli.', 'Trên bóng dính một ít thủy tinh.']
      ] },
      { key: 'doctor', emoji: '🩹', name: ['医生的信', 'yīshēng de xìn', 'thư của bác sĩ'], lines: [
        ['小熊的脚受伤了。', 'Xiǎoxióng de jiǎo shòushāng le.', 'Chân của Gấu nâu bị thương.'],
        ['两个星期不能走路，要在家休息。', 'Liǎng gè xīngqī bù néng zǒulù, yào zài jiā xiūxi.', 'Hai tuần không được đi lại, phải nghỉ ở nhà.']
      ] }
    ],
    suspects: [
      { key: 'dog', emoji: '🐶', name: ['小狗', 'Xiǎogǒu', 'Cún'], says: [
        ['这张照片是下午三点在家拍的。', 'Zhè zhāng zhàopiàn shì xiàwǔ sān diǎn zài jiā pāi de.', 'Bức ảnh này chụp ở nhà lúc ba giờ chiều.'],
        ['今天放学以后，我没有再回学校。', 'Jīntiān fàngxué yǐhòu, wǒ méiyǒu zài huí xuéxiào.', 'Hôm nay sau khi tan học, mình không quay lại trường nữa.'],
        ['我是足球队的，踢得最好！', 'Wǒ shì zúqiúduì de, tī de zuì hǎo!', 'Mình ở đội bóng đá, đá giỏi nhất!']
      ] },
      { key: 'monkey', emoji: '🐒', name: ['小猴', 'Xiǎohóu', 'Khỉ con'], says: [
        ['今天是我打扫教室。', 'Jīntiān shì wǒ dǎsǎo jiàoshì.', 'Hôm nay đến lượt mình quét lớp.'],
        ['我走的时候，奖杯还好好的。', 'Wǒ zǒu de shíhou, jiǎngbēi hái hǎohāo de.', 'Lúc mình đi, chiếc cúp vẫn còn nguyên.'],
        ['三点以前我就回家了。', 'Sān diǎn yǐqián wǒ jiù huí jiā le.', 'Trước ba giờ mình đã về nhà rồi.']
      ] },
      { key: 'bear', emoji: '🐻', name: ['小熊', 'Xiǎoxióng', 'Gấu nâu'], says: [
        ['我也是足球队的。', 'Wǒ yě shì zúqiúduì de.', 'Mình cũng ở đội bóng đá.'],
        ['可是我的脚很疼，今天没来学校。', 'Kěshì wǒ de jiǎo hěn téng, jīntiān méi lái xuéxiào.', 'Nhưng chân mình đau lắm, hôm nay không đến trường.'],
        ['小狗有一个新的足球。', 'Xiǎogǒu yǒu yí gè xīn de zúqiú.', 'Cún có một quả bóng mới.']
      ] }
    ],
    lies: [
      { suspect: 'dog', say: 0, clues: ['photo', 'sunset'], reply: ['天黑了？我、我忘了看窗户！', 'Tiān hēi le? Wǒ, wǒ wàngle kàn chuānghu!', 'Trời tối à? Mình, mình quên nhìn cửa sổ!'] },
      { suspect: 'dog', say: 1, clues: ['log'], reply: ['原来门口有记录啊……', 'Yuánlái ménkǒu yǒu jìlù a…', 'Hóa ra ở cổng có ghi sổ à…'] }
    ],
    solve: [
      { q: ['奖杯是怎么破的？', 'Jiǎngbēi shì zěnme pò de?', 'Chiếc cúp vỡ thế nào?'], clue: 'ball', options: [['被足球打破的', 'bèi zúqiú dǎpò de', 'bị bóng đá làm vỡ'], ['被风吹倒的', 'bèi fēng chuīdǎo de', 'bị gió thổi đổ'], ['打扫的时候掉下来的', 'dǎsǎo de shíhou diào xiàlái de', 'rơi xuống lúc quét dọn']] },
      { q: ['是谁踢的球？', 'Shì shéi tī de qiú?', 'Ai đã đá bóng?'], clue: 'log', options: [['小狗', 'Xiǎogǒu', 'Cún'], ['小熊', 'Xiǎoxióng', 'Gấu nâu'], ['小猴', 'Xiǎohóu', 'Khỉ con']] },
      { q: ['照片里为什么是三点？', 'Zhàopiàn li wèishénme shì sān diǎn?', 'Vì sao trong ảnh là ba giờ?'], clue: 'photo', options: [['他晚上把钟调到了三点', 'tā wǎnshang bǎ zhōng tiáodàole sān diǎn', 'buổi tối cậu ấy chỉnh đồng hồ về ba giờ'], ['照片真的是三点拍的', 'zhàopiàn zhēn de shì sān diǎn pāi de', 'ảnh đúng là chụp lúc ba giờ'], ['那天三点天就黑了', 'nà tiān sān diǎn tiān jiù hēi le', 'hôm đó ba giờ trời đã tối']] }
    ],
    truth: [
      ['小狗在教室里踢球，不小心打破了奖杯。', 'Xiǎogǒu zài jiàoshì li tī qiú, bù xiǎoxīn dǎpòle jiǎngbēi.', 'Cún đá bóng trong lớp, lỡ làm vỡ chiếc cúp.'],
      ['他很害怕，晚上回家把钟调慢，拍了一张照片。', 'Tā hěn hàipà, wǎnshang huí jiā bǎ zhōng tiáomàn, pāile yì zhāng zhàopiàn.', 'Cậu ấy sợ lắm, tối về nhà chỉnh đồng hồ chậm lại rồi chụp một tấm ảnh.'],
      ['老师说：“打破东西没关系，说谎才不好。”', 'Lǎoshī shuō: “Dǎpò dōngxi méi guānxi, shuōhuǎng cái bù hǎo.”', 'Thầy nói: “Làm vỡ đồ không sao, nói dối mới là không tốt.”'],
      ['黑板上，有人用红笔留下了第四张卡片。', 'Hēibǎn shang, yǒu rén yòng hóngbǐ liúxiàle dì sì zhāng kǎpiàn.', 'Trên bảng đen, có người để lại tấm thẻ thứ tư viết bằng bút đỏ.']
    ],
    card: '竹'
  },
  {
    key: 'deed', level: 'HSK4', emoji: '🏚️', room: 'bedroom',
    title: ['老房子的密码', 'Lǎo fángzi de mìmǎ', 'Mật mã của căn nhà cổ'],
    intro: [
      ['林爷爷住院了，他的房产证却从保险箱里消失了。', 'Lín yéye zhùyuàn le, tā de fángchǎnzhèng què cóng bǎoxiǎnxiāng li xiāoshī le.', 'Ông Lâm nằm viện, nhưng sổ nhà của ông lại biến mất khỏi két sắt.'],
      ['保险箱没有坏，小偷知道密码。', 'Bǎoxiǎnxiāng méiyǒu huài, xiǎotōu zhīdào mìmǎ.', 'Két không hỏng, tên trộm biết mật mã.'],
      ['更奇怪的是，有人拿着合同，说房子已经卖了！', 'Gèng qíguài de shì, yǒu rén názhe hétong, shuō fángzi yǐjīng mài le!', 'Lạ hơn nữa, có người cầm hợp đồng nói nhà đã bán rồi!'],
      ['可是林爷爷说，他从来没想过卖房。', 'Kěshì Lín yéye shuō, tā cónglái méi xiǎngguo mài fáng.', 'Nhưng ông Lâm nói ông chưa từng nghĩ đến chuyện bán nhà.']
    ],
    clues: [
      { key: 'riddle', emoji: '🔐', name: ['密码提示', 'mìmǎ tíshì', 'gợi ý mật mã'], lines: [
        ['密码是四个数字，是一个节日。', 'Mìmǎ shì sì gè shùzì, shì yí gè jiérì.', 'Mật mã là bốn chữ số, là một ngày lễ.'],
        ['那天月亮最圆，全家人一起吃月饼。', 'Nà tiān yuèliang zuì yuán, quán jiā rén yìqǐ chī yuèbing.', 'Hôm đó trăng tròn nhất, cả nhà cùng ăn bánh trung thu.']
      ] },
      { key: 'ticket', emoji: '🎫', name: ['火车票', 'huǒchēpiào', 'vé tàu'], lines: [
        ['乘客：林小灰。时间：昨天上午九点。', 'Chéngkè: Lín Xiǎohuī. Shíjiān: zuótiān shàngwǔ jiǔ diǎn.', 'Hành khách: Lâm Tiểu Hôi. Thời gian: chín giờ sáng hôm qua.'],
        ['车票掉在保险箱旁边。', 'Chēpiào diào zài bǎoxiǎnxiāng pángbiān.', 'Vé tàu rơi bên cạnh két sắt.']
      ] },
      { key: 'contract', emoji: '📝', name: ['卖房合同', 'mài fáng hétong', 'hợp đồng bán nhà'], lines: [
        ['卖方签名：林爷爷。日期：昨天下午三点。', 'Màifāng qiānmíng: Lín yéye. Rìqī: zuótiān xiàwǔ sān diǎn.', 'Bên bán ký tên: ông Lâm. Ngày giờ: ba giờ chiều hôm qua.'],
        ['买方熊老板已经付了二十万定金。', 'Mǎifāng Xióng lǎobǎn yǐjīng fùle èrshí wàn dìngjīn.', 'Bên mua là ông chủ Gấu đã trả hai trăm nghìn tệ tiền cọc.']
      ] },
      { key: 'hospital', emoji: '🏥', name: ['医院记录', 'yīyuàn jìlù', 'hồ sơ bệnh viện'], lines: [
        ['林爷爷昨天下午两点到五点做手术。', 'Lín yéye zuótiān xiàwǔ liǎng diǎn dào wǔ diǎn zuò shǒushù.', 'Ông Lâm phẫu thuật từ hai giờ đến năm giờ chiều hôm qua.'],
        ['手术以后，他一直睡到晚上。', 'Shǒushù yǐhòu, tā yìzhí shuìdào wǎnshang.', 'Sau phẫu thuật, ông ngủ một mạch đến tối.']
      ] },
      { key: 'phone', emoji: '📱', name: ['一条短信', 'yì tiáo duǎnxìn', 'một tin nhắn'], lines: [
        ['林小灰，你欠的二十万什么时候还？', 'Lín Xiǎohuī, nǐ qiàn de èrshí wàn shénme shíhou huán?', 'Lâm Tiểu Hôi, hai trăm nghìn tệ cậu nợ bao giờ trả?'],
        ['他回答：“明天就有钱了，我打开箱子了，密码是〇八一五。”', 'Tā huídá: “Míngtiān jiù yǒu qián le, wǒ dǎkāi xiāngzi le, mìmǎ shì líng bā yī wǔ.”', 'Hắn trả lời: “Mai là có tiền, tôi mở được két rồi, mật mã là 0815.”']
      ] }
    ],
    suspects: [
      { key: 'wolf', emoji: '🐺', name: ['林小灰', 'Lín Xiǎohuī', 'Lâm Tiểu Hôi, cháu trai'], says: [
        ['我在外地工作，这个月还没回来过。', 'Wǒ zài wàidì gōngzuò, zhège yuè hái méi huíláiguo.', 'Tôi làm việc ở xa, tháng này chưa về lần nào.'],
        ['保险箱的密码？爷爷没告诉过我，我不知道。', 'Bǎoxiǎnxiāng de mìmǎ? Yéye méi gàosuguo wǒ, wǒ bù zhīdào.', 'Mật mã két à? Ông chưa từng nói, tôi không biết.'],
        ['合同是爷爷昨天下午亲手签的。', 'Hétong shì yéye zuótiān xiàwǔ qīnshǒu qiān de.', 'Hợp đồng là chính tay ông ký chiều hôm qua.']
      ] },
      { key: 'boss', emoji: '🐻', name: ['熊老板', 'Xióng lǎobǎn', 'Ông chủ Gấu, người mua'], says: [
        ['我找这样的老房子找了很久了。', 'Wǒ zhǎo zhèyàng de lǎo fángzi zhǎole hěn jiǔ le.', 'Tôi tìm căn nhà cổ như thế này lâu lắm rồi.'],
        ['我没见过林爷爷，是他的家人把合同给我的。', 'Wǒ méi jiànguo Lín yéye, shì tā de jiārén bǎ hétong gěi wǒ de.', 'Tôi chưa gặp ông Lâm, người nhà ông ấy đưa hợp đồng cho tôi.'],
        ['我已经付了定金，我也是受害者！', 'Wǒ yǐjīng fùle dìngjīn, wǒ yě shì shòuhàizhě!', 'Tôi trả tiền cọc rồi, tôi cũng là người bị hại!']
      ] },
      { key: 'goose', emoji: '🦢', name: ['白阿姨', 'Bái āyí', 'Cô Bạch, người giúp việc'], says: [
        ['我在这儿工作十年了，林爷爷像我的家人。', 'Wǒ zài zhèr gōngzuò shí nián le, Lín yéye xiàng wǒ de jiārén.', 'Tôi làm ở đây mười năm rồi, ông Lâm như người nhà của tôi.'],
        ['昨天我一整天都在医院陪他。', 'Zuótiān wǒ yì zhěng tiān dōu zài yīyuàn péi tā.', 'Hôm qua cả ngày tôi ở bệnh viện chăm ông.'],
        ['林爷爷每年都等全家人回来过中秋节。', 'Lín yéye měi nián dōu děng quán jiā rén huílái guò Zhōngqiūjié.', 'Năm nào ông Lâm cũng đợi cả nhà về ăn Tết Trung thu.']
      ] }
    ],
    lies: [
      { suspect: 'wolf', say: 0, clues: ['ticket', 'phone'], reply: ['我、我只回来了一会儿！', 'Wǒ, wǒ zhǐ huílái le yíhuìr!', 'Tôi, tôi chỉ về một lát thôi!'] },
      { suspect: 'wolf', say: 1, clues: ['phone'], reply: ['我只是猜的！中秋节是八月十五，谁都知道！', 'Wǒ zhǐshì cāi de! Zhōngqiūjié shì bāyuè shíwǔ, shéi dōu zhīdào!', 'Tôi chỉ đoán thôi! Trung thu là rằm tháng tám, ai chẳng biết!'] },
      { suspect: 'wolf', say: 2, clues: ['hospital'], reply: ['做手术？没有人告诉我……', 'Zuò shǒushù? Méiyǒu rén gàosu wǒ…', 'Phẫu thuật à? Không ai nói cho tôi biết…'] }
    ],
    solve: [
      { q: ['密码是哪个节日？', 'Mìmǎ shì nǎge jiérì?', 'Mật mã là ngày lễ nào?'], clue: 'riddle', options: [['中秋节，八月十五', 'Zhōngqiūjié, bāyuè shíwǔ', 'Tết Trung thu, rằm tháng tám'], ['春节，正月初一', 'Chūnjié, zhēngyuè chūyī', 'Tết Nguyên đán, mùng một tháng giêng'], ['国庆节，十月一号', 'Guóqìngjié, shíyuè yī hào', 'Quốc khánh Trung Quốc, ngày một tháng mười']] },
      { q: ['合同上的签名是怎么回事？', 'Hétong shang de qiānmíng shì zěnme huí shì?', 'Chữ ký trên hợp đồng là sao?'], clue: 'hospital', options: [['签名是假的，那时林爷爷在做手术', 'qiānmíng shì jiǎ de, nàshí Lín yéye zài zuò shǒushù', 'chữ ký giả, lúc đó ông Lâm đang phẫu thuật'], ['林爷爷在医院里签的', 'Lín yéye zài yīyuàn li qiān de', 'ông Lâm ký trong bệnh viện'], ['熊老板替他签的', 'Xióng lǎobǎn tì tā qiān de', 'ông chủ Gấu ký thay']] },
      { q: ['林小灰为什么要卖爷爷的房子？', 'Lín Xiǎohuī wèishénme yào mài yéye de fángzi?', 'Vì sao Lâm Tiểu Hôi muốn bán nhà của ông?'], clue: 'phone', options: [['他欠了别人二十万', 'tā qiànle biéren èrshí wàn', 'hắn nợ người ta hai trăm nghìn tệ'], ['他想给爷爷换大房子', 'tā xiǎng gěi yéye huàn dà fángzi', 'hắn muốn đổi nhà to cho ông'], ['房子太旧了，不安全', 'fángzi tài jiù le, bù ānquán', 'nhà cũ quá, không an toàn']] }
    ],
    truth: [
      ['林小灰欠了钱，就偷了房产证，还假签了爷爷的名字。', 'Lín Xiǎohuī qiànle qián, jiù tōule fángchǎnzhèng, hái jiǎ qiānle yéye de míngzi.', 'Lâm Tiểu Hôi nợ tiền nên trộm sổ nhà, còn ký giả tên ông.'],
      ['签名是假的，所以这份合同没有用，定金也要还给熊老板。', 'Qiānmíng shì jiǎ de, suǒyǐ zhè fèn hétong méiyǒu yòng, dìngjīn yě yào huán gěi Xióng lǎobǎn.', 'Chữ ký giả nên hợp đồng này vô dụng, tiền cọc cũng phải trả lại ông chủ Gấu.'],
      ['买房以前，一定要见到真正的房主！', 'Mǎi fáng yǐqián, yídìng yào jiàndào zhēnzhèng de fángzhǔ!', 'Trước khi mua nhà, nhất định phải gặp chủ nhà thật!'],
      ['保险箱里，第五张卡片正在等着我们。', 'Bǎoxiǎnxiāng li, dì wǔ zhāng kǎpiàn zhèngzài děngzhe wǒmen.', 'Trong két sắt, tấm thẻ thứ năm đang đợi chúng ta.']
    ],
    card: '林'
  },
  {
    key: 'moonshadow', level: 'HSK4', emoji: '🎭', room: 'forest',
    title: ['竹林里的月影', 'Zhúlín li de Yuèyǐng', 'Nguyệt Ảnh trong rừng trúc'],
    intro: [
      ['五张卡片，五个字：月、圆、夜、竹、林。', 'Wǔ zhāng kǎpiàn, wǔ gè zì: yuè, yuán, yè, zhú, lín.', 'Năm tấm thẻ, năm chữ: nguyệt, viên, dạ, trúc, lâm.'],
      ['每张卡片后面都写着一个名字：月影。', 'Měi zhāng kǎpiàn hòumiàn dōu xiězhe yí gè míngzi: Yuèyǐng.', 'Sau mỗi tấm thẻ đều viết một cái tên: Nguyệt Ảnh.'],
      ['今晚月亮最圆，竹林里来了三个人。', 'Jīnwǎn yuèliang zuì yuán, zhúlín li láile sān gè rén.', 'Đêm nay trăng tròn nhất, trong rừng trúc có ba người đến.'],
      ['谁才是真正的月影？', 'Shéi cái shì zhēnzhèng de Yuèyǐng?', 'Ai mới là Nguyệt Ảnh thật?']
    ],
    clues: [
      { key: 'feather', emoji: '🪶', name: ['棕色的羽毛', 'zōngsè de yǔmáo', 'lông vũ màu nâu'], lines: [
        ['好几个现场都有这样的羽毛。', 'Hǎojǐ gè xiànchǎng dōu yǒu zhèyàng de yǔmáo.', 'Mấy hiện trường đều có chiếc lông vũ như thế này.'],
        ['月影一定有翅膀，所以能从窗户进出。', 'Yuèyǐng yídìng yǒu chìbǎng, suǒyǐ néng cóng chuānghu jìnchū.', 'Nguyệt Ảnh chắc chắn có cánh, nên ra vào được qua cửa sổ.']
      ] },
      { key: 'cards', emoji: '🃏', name: ['五张卡片', 'wǔ zhāng kǎpiàn', 'năm tấm thẻ'], lines: [
        ['卡片上的字是用红笔写的，写得很漂亮。', 'Kǎpiàn shang de zì shì yòng hóngbǐ xiě de, xiě de hěn piàoliang.', 'Chữ trên thẻ viết bằng bút đỏ, rất đẹp.'],
        ['卡片都是半夜一点以后放的。', 'Kǎpiàn dōu shì bànyè yì diǎn yǐhòu fàng de.', 'Các tấm thẻ đều được đặt sau một giờ đêm.']
      ] },
      { key: 'homework', emoji: '📕', name: ['作业本', 'zuòyèběn', 'vở bài tập'], lines: [
        ['猫头鹰老师用红笔写：“你进步很大！”', 'Māotóuyīng lǎoshī yòng hóngbǐ xiě: “Nǐ jìnbù hěn dà!”', 'Thầy Cú viết bằng bút đỏ: “Em tiến bộ nhiều lắm!”'],
        ['这个“大”字，和卡片上的字很像。', 'Zhège “dà” zì, hé kǎpiàn shang de zì hěn xiàng.', 'Chữ “đại” này rất giống nét chữ trên thẻ.']
      ] },
      { key: 'diary', emoji: '📔', name: ['同学的日记', 'tóngxué de rìjì', 'nhật ký của bạn học'], lines: [
        ['最近猫头鹰老师上课的时候总是睡着。', 'Zuìjìn Māotóuyīng lǎoshī shàngkè de shíhou zǒngshì shuìzháo.', 'Dạo này thầy Cú cứ ngủ gật trong giờ dạy.'],
        ['昨天半夜两点，我看见老师从窗户外面飞过。', 'Zuótiān bànyè liǎng diǎn, wǒ kànjiàn lǎoshī cóng chuānghu wàimiàn fēiguò.', 'Hai giờ đêm qua, mình thấy thầy bay ngang ngoài cửa sổ.']
      ] },
      { key: 'ad', emoji: '📜', name: ['旧报纸', 'jiù bàozhǐ', 'tờ báo cũ'], lines: [
        ['三十年前，名侦探“月影”突然不见了。', 'Sānshí nián qián, míng zhēntàn “Yuèyǐng” tūrán bú jiàn le.', 'Ba mươi năm trước, danh thám “Nguyệt Ảnh” đột nhiên biến mất.'],
        ['他说过：“等我找到聪明的学生，我会回来。”', 'Tā shuōguo: “Děng wǒ zhǎodào cōngming de xuésheng, wǒ huì huílái.”', 'Ông từng nói: “Khi nào tìm được học trò thông minh, tôi sẽ trở lại.”']
      ] }
    ],
    suspects: [
      { key: 'fox', emoji: '🦊', name: ['胡太太', 'Hú tàitai', 'Bà Hồ'], says: [
        ['别看我！我只是来散步的。', 'Bié kàn wǒ! Wǒ zhǐshì lái sànbù de.', 'Đừng nhìn tôi! Tôi chỉ đến đi dạo thôi.'],
        ['我有红色的毛，没有羽毛。', 'Wǒ yǒu hóngsè de máo, méiyǒu yǔmáo.', 'Tôi có bộ lông màu đỏ, không có lông vũ.'],
        ['那件事以后，我再也不骗人了。', 'Nà jiàn shì yǐhòu, wǒ zài yě bú piàn rén le.', 'Sau chuyện đó, tôi không lừa ai nữa.']
      ] },
      { key: 'owl', emoji: '🦉', name: ['猫头鹰老师', 'Māotóuyīng lǎoshī', 'Thầy Cú'], says: [
        ['我每天晚上十点就睡觉，一直睡到早上。', 'Wǒ měi tiān wǎnshang shí diǎn jiù shuìjiào, yìzhí shuìdào zǎoshang.', 'Tối nào thầy cũng ngủ từ mười giờ, ngủ một mạch đến sáng.'],
        ['我从来不用红笔写字。', 'Wǒ cónglái bú yòng hóngbǐ xiě zì.', 'Thầy chưa bao giờ viết bằng bút đỏ.'],
        ['我当老师已经三十年了。', 'Wǒ dāng lǎoshī yǐjīng sānshí nián le.', 'Thầy làm giáo viên đã ba mươi năm rồi.']
      ] },
      { key: 'monkey', emoji: '🐵', name: ['猴老板', 'Hóu lǎobǎn', 'Ông chủ Khỉ'], says: [
        ['我把钱都还给银行了，现在每天努力工作。', 'Wǒ bǎ qián dōu huán gěi yínháng le, xiànzài měi tiān nǔlì gōngzuò.', 'Tôi trả hết tiền cho ngân hàng rồi, giờ ngày nào cũng chăm chỉ làm việc.'],
        ['我写字很难看，你看过就知道了。', 'Wǒ xiě zì hěn nánkàn, nǐ kànguo jiù zhīdào le.', 'Chữ tôi xấu lắm, cậu xem là biết.'],
        ['我爬树很快，但是我不会飞。', 'Wǒ pá shù hěn kuài, dànshì wǒ bú huì fēi.', 'Tôi trèo cây rất nhanh, nhưng tôi không biết bay.']
      ] }
    ],
    lies: [
      { suspect: 'owl', say: 0, clues: ['diary'], reply: ['哈哈，你连这个都查到了？', 'Hāhā, nǐ lián zhège dōu chádào le?', 'Haha, đến chuyện này em cũng tra ra à?'] },
      { suspect: 'owl', say: 1, clues: ['homework'], reply: ['看来，我教了一个好学生。', 'Kànlái, wǒ jiāole yí gè hǎo xuésheng.', 'Xem ra, thầy đã dạy được một học trò giỏi.'] }
    ],
    solve: [
      { q: ['五张卡片的意思是什么？', 'Wǔ zhāng kǎpiàn de yìsi shì shénme?', 'Năm tấm thẻ có nghĩa là gì?'], clue: 'cards', options: [['月亮圆的晚上，在竹林见', 'yuèliang yuán de wǎnshang, zài zhúlín jiàn', 'đêm trăng tròn, gặp ở rừng trúc'], ['月饼很圆，竹子很高', 'yuèbing hěn yuán, zhúzi hěn gāo', 'bánh trung thu tròn, cây trúc cao'], ['晚上不要去竹林', 'wǎnshang bú yào qù zhúlín', 'buổi tối đừng đến rừng trúc']] },
      { q: ['谁是月影？', 'Shéi shì Yuèyǐng?', 'Ai là Nguyệt Ảnh?'], clue: 'feather', options: [['猫头鹰老师', 'Māotóuyīng lǎoshī', 'Thầy Cú'], ['胡太太', 'Hú tàitai', 'Bà Hồ'], ['猴老板', 'Hóu lǎobǎn', 'Ông chủ Khỉ']] },
      { q: ['月影为什么留下卡片？', 'Yuèyǐng wèishénme liúxià kǎpiàn?', 'Vì sao Nguyệt Ảnh để lại thẻ?'], clue: 'ad', options: [['想找一个聪明的学生', 'xiǎng zhǎo yí gè cōngming de xuésheng', 'muốn tìm một học trò thông minh'], ['想偷更多的东西', 'xiǎng tōu gèng duō de dōngxi', 'muốn trộm thêm nhiều thứ'], ['想吓大家一跳', 'xiǎng xià dàjiā yí tiào', 'muốn dọa mọi người giật mình']] }
    ],
    truth: [
      ['原来，三十年前的名侦探就是猫头鹰老师！', 'Yuánlái, sānshí nián qián de míng zhēntàn jiùshì Māotóuyīng lǎoshī!', 'Hóa ra danh thám ba mươi năm trước chính là thầy Cú!'],
      ['每次有案子，他都先到现场，给你留下一张卡片。', 'Měi cì yǒu ànzi, tā dōu xiān dào xiànchǎng, gěi nǐ liúxià yì zhāng kǎpiàn.', 'Mỗi lần có vụ án, thầy đều đến hiện trường trước, để lại cho bạn một tấm thẻ.'],
      ['“你读懂了每一条线索。从今天起，你就是新的月影！”', '“Nǐ dúdǒngle měi yì tiáo xiànsuǒ. Cóng jīntiān qǐ, nǐ jiùshì xīn de Yuèyǐng!”', '“Em đã đọc hiểu từng manh mối. Từ hôm nay, em chính là Nguyệt Ảnh mới!”'],
      ['这时候，电话响了。新的案子来了……', 'Zhè shíhou, diànhuà xiǎng le. Xīn de ànzi lái le…', 'Đúng lúc đó, điện thoại reo. Một vụ án mới đã đến…']
    ],
    card: '影'
  }
]

// Moi mua la mot chuoi 6 vu mo lan luot, co bi an rieng; cac mua mo san de chon theo trinh do.
export const SEASONS = [
  { key: 'moon', emoji: '🌕', name: 'Bí ẩn Nguyệt Ảnh', level: 'HSK2-4', who: '月影', whoMeaning: 'Nguyệt Ảnh', cases: CASES_FIRST },
  { key: 'oldtown', emoji: '🏮', name: 'Phố cổ', level: 'HSK1-2', who: '花先生', whoMeaning: 'Ông Hoa', cases: CASES_C },
  { key: 'train', emoji: '🚄', name: 'Chuyến tàu đêm', level: 'HSK2-3', who: '夜行客', whoMeaning: 'Dạ Hành Khách', cases: CASES_B },
  { key: 'homes', emoji: '🏢', name: 'Khu Ánh Trăng', level: 'HSK3-4', who: '灯下人', whoMeaning: 'Người Dưới Đèn', cases: CASES_A },
  { key: 'office', emoji: '🔐', name: 'Mật mã công ty', level: 'HSK4-5', who: '墨先生', whoMeaning: 'Mặc tiên sinh', cases: CASES_D },
  { key: 'library', emoji: '📚', name: 'Thư viện trăm năm', level: 'HSK6', who: '无名氏', whoMeaning: 'Vô Danh Thị', cases: CASES_E }
].filter((s) => s.cases.length > 0)

export const CASES = SEASONS.flatMap((s) => s.cases)
