// Phim Hang Nga, su tich Trung thu: ba ke cho chau nghe dem ram, 3 tap. Luat soan ghi o dau file kieu.js.
// Canh hn-desert ban "dem" la luc chi con mot mat troi; hn-fly ban "dem" la luc trang tron, hai nguoi nhin thay nhau; hn-wait la san nha dem, trong trang co bong Hang Nga.
import { say, verse } from './kit'

const n = say(undefined)
const [nga, nghe, mong, mau, tho, cuong, sun, be, ba] = ['nga', 'nghe', 'mong', 'mau', 'tho', 'cuong', 'sun', 'be', 'ba'].map((k) => say(`hn-${k}`))

export const HANG_NGA = {
  key: 'hang-nga',
  title: ['嫦娥的故事', "Cháng'é de gùshi", 'Hằng Nga'],
  hero: 'hn-nga',
  poster: 'hn-fly',
  voices: {
    'hn-nga': 'woman', 'hn-nghe': 'hero', 'hn-mong': 'man', 'hn-mau': 'lady', 'hn-tho': 'tiny', 'hn-cuong': 'uncle', 'hn-sun': 'tot', 'hn-be': 'kidgirl', 'hn-ba': 'granny'
  },
  cast: {
    'hn-nga': ['嫦娥', 'Hằng Nga'], 'hn-nghe': ['后羿', 'Hậu Nghệ'], 'hn-mong': ['蓬蒙', 'Bồng Mông'], 'hn-mau': ['西王母', 'Tây Vương Mẫu'],
    'hn-tho': ['玉兔', 'Thỏ Ngọc'], 'hn-cuong': ['吴刚', 'Ngô Cương'], 'hn-sun': ['太阳', 'Mặt trời út'], 'hn-be': ['小女孩儿', 'Cháu gái'], 'hn-ba': ['奶奶', 'Bà']
  },
  episodes: [
    {
      title: ['十个太阳', 'Shí gè tàiyáng', 'Mười mặt trời'], cover: 'hn-desert',
      shots: [
        verse('Ông giẳng ông giăng,', 'Xuống chơi với tôi.', { scene: 'hn-fest', music: 'warm' }),
        be('奶奶，月亮上有人吗？', 'Nǎinai, yuèliang shang yǒu rén ma?', 'Bà ơi, trên trăng có người không ạ?', { on: 'hn-be:l:think hn-ba:r:happy' }),
        ba('有啊！有一个人，叫嫦娥。', "Yǒu a! Yǒu yí gè rén, jiào Cháng'é.", 'Có chứ! Có một người tên là Hằng Nga.', { on: 'hn-be:l:happy hn-ba:r:happy' }),
        n('很久以前，天上有十个太阳。', 'Hěn jiǔ yǐqián, tiānshang yǒu shí gè tàiyáng.', 'Ngày xửa ngày xưa, trên trời có tận mười mặt trời.', { scene: 'hn-desert', music: 'sad' }),
        nga('太热了！没有水，怎么办？', 'Tài rè le! Méiyǒu shuǐ, zěnme bàn?', 'Nóng quá! Không còn nước nữa, làm sao đây?', { on: 'hn-nga:c:sad' }),
        nghe('别怕！我有弓，也有箭！', 'Bié pà! Wǒ yǒu gōng, yě yǒu jiàn!', 'Đừng sợ! Ta có cung, cũng có tên đây!', { on: 'hn-nga:l:shock hn-nghe:r:calm' }),
        n('一个，两个……九个太阳掉下来了！', 'Yí gè, liǎng gè... jiǔ gè tàiyáng diào xiàlái le!', 'Một, rồi hai... chín mặt trời rơi xuống!', { scene: 'hn-fall', on: 'hn-nghe:c:calm:play', sfx: 'thunder' }),
        sun('别射我！我会听话的！', 'Bié shè wǒ! Wǒ huì tīnghuà de!', 'Đừng bắn em! Em sẽ ngoan mà!', { on: 'hn-sun:l:shock hn-nghe:r:calm' }),
        nghe('好。你早上来，晚上回家。', 'Hǎo. Nǐ zǎoshang lái, wǎnshang huí jiā.', 'Được. Sáng thì đến, tối thì về nhà nhé.', { on: 'hn-sun:l:happy hn-nghe:r:happy' }),
        nga('谢谢你！咦，你的脸怎么红了？', 'Xièxie nǐ! Yí, nǐ de liǎn zěnme hóng le?', 'Cảm ơn chàng! Ơ, sao mặt chàng đỏ thế?', { scene: 'hn-desert', night: true, music: 'warm', on: 'hn-nga:l:happy hn-nghe:r:shock' }),
        nghe('因为……因为天太热了！', 'Yīnwèi... yīnwèi tiān tài rè le!', 'Tại... tại trời nóng quá đấy!', { on: 'hn-nga:l:happy hn-nghe:r:think' }),
        n('后来，他们结婚了，每天都很高兴。', 'Hòulái, tāmen jiéhūn le, měi tiān dōu hěn gāoxìng.', 'Rồi họ nên vợ nên chồng, ngày nào cũng vui.', { scene: 'hn-home', on: 'hn-nga:l:happy hn-nghe:r:happy' }),
        mau('后羿，吃了这个药，你能飞上天。', 'Hòuyì, chī le zhège yào, nǐ néng fēi shàng tiān.', 'Hậu Nghệ, uống thuốc này, ngươi sẽ bay được lên trời.', { scene: 'hn-kunlun', on: 'hn-nghe:l:calm hn-mau:r:happy' }),
        nghe('太好了！我和嫦娥一起吃！', "Tài hǎo le! Wǒ hé Cháng'é yìqǐ chī!", 'Tốt quá! Con sẽ uống cùng Hằng Nga!', { on: 'hn-nghe:l:happy hn-mau:r:calm' }),
        mau('不行。这个药，只够一个人吃。', 'Bù xíng. Zhège yào, zhǐ gòu yí gè rén chī.', 'Không được. Thuốc này chỉ đủ cho một người thôi.', { music: 'sad', on: 'hn-nghe:l:shock hn-mau:r:calm' }),
        nghe('一个人？那嫦娥怎么办？', "Yí gè rén? Nà Cháng'é zěnme bàn?", 'Một người? Vậy Hằng Nga thì sao?', { on: 'hn-nghe:c:sad' })
      ],
      quiz: [
        { q: ['以前，天上有几个太阳？', 'Yǐqián, tiānshang yǒu jǐ gè tàiyáng?', 'Ngày xưa trên trời có mấy mặt trời?'], options: [['十个', 'shí gè', 'mười'], ['两个', 'liǎng gè', 'hai'], ['五个', 'wǔ gè', 'năm']] },
        { q: ['最后一个太阳说什么？', 'Zuìhòu yí gè tàiyáng shuō shénme?', 'Mặt trời cuối cùng nói gì?'], options: [['别射我！', 'Bié shè wǒ!', 'Đừng bắn em!'], ['我想吃饭！', 'Wǒ xiǎng chī fàn!', 'Em muốn ăn cơm!'], ['我不怕你！', 'Wǒ bú pà nǐ!', 'Em không sợ anh!']] },
        { q: ['那个药够几个人吃？', 'Nàge yào gòu jǐ gè rén chī?', 'Thuốc đó đủ cho mấy người?'], options: [['一个人', 'yí gè rén', 'một người'], ['两个人', 'liǎng gè rén', 'hai người'], ['十个人', 'shí gè rén', 'mười người']] }
      ]
    },
    {
      title: ['飞上月亮', 'Fēi shàng yuèliang', 'Bay lên trăng'], cover: 'hn-fly',
      shots: [
        n('后羿回家了，给嫦娥看那个药。', "Hòuyì huí jiā le, gěi Cháng'é kàn nàge yào.", 'Hậu Nghệ về nhà, đưa thuốc cho Hằng Nga xem.', { scene: 'hn-home', music: 'warm', on: 'hn-nga:l:calm hn-nghe:r:happy' }),
        nga('吃了它，你就能飞上天了！', 'Chī le tā, nǐ jiù néng fēi shàng tiān le!', 'Uống vào là chàng bay được lên trời đấy!', { on: 'hn-nga:l:happy hn-nghe:r:think' }),
        nghe('我不飞。天上没有你。', 'Wǒ bù fēi. Tiānshang méiyǒu nǐ.', 'Ta không bay đâu. Trên trời làm gì có nàng.', { on: 'hn-nga:l:shock hn-nghe:r:happy' }),
        nga('那我把药放好，谁也不给。', 'Nà wǒ bǎ yào fàng hǎo, shéi yě bù gěi.', 'Vậy em cất thật kỹ, không đưa cho ai hết.', { on: 'hn-nga:l:happy hn-nghe:r:happy' }),
        n('后羿的学生蓬蒙，在门外听见了。', 'Hòuyì de xuésheng Péngméng, zài mén wài tīngjiàn le.', 'Bồng Mông, học trò của Hậu Nghệ, đứng ngoài cửa nghe được.', { music: 'sad', on: 'hn-mong:c:think' }),
        mong('飞上天？哈哈，这个药我要了！', 'Fēi shàng tiān? Hāha, zhège yào wǒ yào le!', 'Bay lên trời à? Ha ha, thuốc này ta lấy!', { on: 'hn-mong:c:happy' }),
        nghe('今天八月十五，我早点儿回来。', 'Jīntiān bā yuè shíwǔ, wǒ zǎodiǎnr huílái.', 'Hôm nay rằm tháng Tám, ta sẽ về sớm.', { music: 'warm', on: 'hn-nga:l:happy hn-nghe:r:happy' }),
        nga('好，我做好饭等你！', 'Hǎo, wǒ zuò hǎo fàn děng nǐ!', 'Vâng, em nấu cơm chờ chàng!'),
        mong('开门！快把药给我！', 'Kāi mén! Kuài bǎ yào gěi wǒ!', 'Mở cửa! Mau đưa thuốc cho ta!', { night: true, music: 'sad', sfx: 'knock', on: 'hn-nga:l:shock hn-mong:r:calm' }),
        nga('不行！这不是你的药！', 'Bù xíng! Zhè bú shì nǐ de yào!', 'Không được! Thuốc này không phải của ngươi!', { on: 'hn-nga:l:calm hn-mong:r:happy' }),
        nga('不能给坏人！我自己吃！', 'Bù néng gěi huàirén! Wǒ zìjǐ chī!', 'Không thể để kẻ xấu lấy được! Mình uống vậy!', { on: 'hn-nga:c:think', sfx: 'heart' }),
        n('嫦娥吃了药，飞起来了！', "Cháng'é chī le yào, fēi qǐlái le!", 'Hằng Nga uống thuốc, rồi bay bổng lên!', { scene: 'hn-fly', on: 'hn-nga:c:shock', sfx: 'magic' }),
        verse('Vầng trăng ai xẻ làm đôi,', 'Nửa in gối chiếc nửa soi dặm trường.'),
        nga('后羿！我不想离开你！', 'Hòuyì! Wǒ bù xiǎng líkāi nǐ!', 'Hậu Nghệ ơi! Em không muốn xa chàng!', { on: 'hn-nga:c:sad' }),
        nghe('我回来了！嫦娥，你在哪儿？', "Wǒ huílái le! Cháng'é, nǐ zài nǎr?", 'Ta về rồi đây! Hằng Nga, nàng đâu rồi?', { scene: 'hn-wait', on: 'hn-nghe:l:shock' }),
        n('他往天上一看，月亮里有一个人！', 'Tā wǎng tiānshang yí kàn, yuèliang li yǒu yí gè rén!', 'Chàng nhìn lên trời: trong trăng có một người!', { on: 'hn-nghe:l:sad' })
      ],
      quiz: [
        { q: ['后羿为什么不想飞？', 'Hòuyì wèi shénme bù xiǎng fēi?', 'Vì sao Hậu Nghệ không muốn bay?'], options: [['天上没有嫦娥', "tiānshang méiyǒu Cháng'é", 'trên trời không có Hằng Nga'], ['他太累了', 'tā tài lèi le', 'chàng mệt quá'], ['药不好吃', 'yào bù hǎochī', 'thuốc không ngon']] },
        { q: ['蓬蒙想要什么？', 'Péngméng xiǎng yào shénme?', 'Bồng Mông muốn lấy gì?'], options: [['药', 'yào', 'thuốc'], ['水果', 'shuǐguǒ', 'hoa quả'], ['钱', 'qián', 'tiền']] },
        { q: ['嫦娥飞到哪儿了？', "Cháng'é fēi dào nǎr le?", 'Hằng Nga bay đến đâu?'], options: [['月亮上', 'yuèliang shang', 'lên mặt trăng'], ['山上', 'shān shang', 'lên núi'], ['海边', 'hǎi biān', 'ra bờ biển']] }
      ]
    },
    {
      title: ['中秋节', 'Zhōngqiū Jié', 'Tết Trung thu'], cover: 'hn-moon',
      shots: [
        n('月亮上很冷，也很安静。', 'Yuèliang shang hěn lěng, yě hěn ānjìng.', 'Trên cung trăng rất lạnh, và rất vắng.', { scene: 'hn-moon', music: 'sad', on: 'hn-nga:c:sad' }),
        tho('你好！你来帮我做药吗？', 'Nǐ hǎo! Nǐ lái bāng wǒ zuò yào ma?', 'Chào chị! Chị đến giúp em làm thuốc ạ?', { music: 'warm', on: 'hn-nga:l:shock hn-tho:r:happy' }),
        nga('小兔子！你做了多长时间了？', 'Xiǎo tùzi! Nǐ zuò le duō cháng shíjiān le?', 'Thỏ con! Em làm bao lâu rồi?', { on: 'hn-nga:l:happy hn-tho:r:calm:play' }),
        tho('一千年了，还没做好呢！', 'Yì qiān nián le, hái méi zuò hǎo ne!', 'Một nghìn năm rồi mà vẫn chưa xong!', { on: 'hn-nga:l:shock hn-tho:r:happy:play' }),
        cuong('唉，我一砍，这棵树又长好了！', 'Ài, wǒ yì kǎn, zhè kē shù yòu zhǎng hǎo le!', 'Haizz, ta cứ chặt là cái cây này lại liền!', { on: 'hn-tho:l:calm hn-cuong:r:sad' }),
        tho('他每天都说这句话！', 'Tā měi tiān dōu shuō zhè jù huà!', 'Ngày nào chú ấy cũng nói câu này!', { on: 'hn-tho:l:happy hn-cuong:r:shock' }),
        nga('有你们真好。可是，我想家了。', 'Yǒu nǐmen zhēn hǎo. Kěshì, wǒ xiǎng jiā le.', 'Có mọi người thật vui. Nhưng ta nhớ nhà rồi.', { on: 'hn-nga:l:sad hn-tho:r:sad' }),
        n('后羿也想她，每天晚上看月亮。', 'Hòuyì yě xiǎng tā, měi tiān wǎnshang kàn yuèliang.', 'Hậu Nghệ cũng nhớ nàng, đêm nào cũng ngắm trăng.', { scene: 'hn-wait', music: 'sad', on: 'hn-nghe:l:sad' }),
        nghe('嫦娥，这是你爱吃的水果和饼。', "Cháng'é, zhè shì nǐ ài chī de shuǐguǒ hé bǐng.", 'Hằng Nga, đây là trái cây với bánh nàng thích.', { on: 'hn-nghe:l:calm' }),
        nga('后羿！我看见你了！', 'Hòuyì! Wǒ kànjiàn nǐ le!', 'Hậu Nghệ! Em nhìn thấy chàng rồi!', { scene: 'hn-fly', night: true, music: 'warm', sfx: 'magic', on: 'hn-nga:l:happy hn-nghe:r:shock' }),
        nghe('嫦娥！我也看见你了！', "Cháng'é! Wǒ yě kànjiàn nǐ le!", 'Hằng Nga! Ta cũng thấy nàng rồi!', { on: 'hn-nga:l:happy hn-nghe:r:happy' }),
        n('从那以后，八月十五就是中秋节。', 'Cóng nà yǐhòu, bā yuè shíwǔ jiù shì Zhōngqiū Jié.', 'Từ đó, rằm tháng Tám thành Tết Trung thu.', { scene: 'hn-fest' }),
        ba('你看，树下还有一个放牛的人！', 'Nǐ kàn, shù xià hái yǒu yí gè fàngniú de rén!', 'Cháu nhìn kìa, dưới gốc cây còn có chú Cuội chăn trâu!', { on: 'hn-be:l:happy hn-ba:r:happy' }),
        verse('Chú Cuội ngồi gốc cây đa,', 'Để trâu ăn lúa gọi cha ời ời.'),
        ba('月亮圆了，一家人要在一起。', 'Yuèliang yuán le, yìjiārén yào zài yìqǐ.', 'Trăng tròn rồi, cả nhà phải ở bên nhau.', { on: 'hn-be:l:calm hn-ba:r:happy' }),
        be('爸爸妈妈，快来吃月饼！', 'Bàba māma, kuài lái chī yuèbing!', 'Bố ơi, mẹ ơi, mau ra ăn bánh Trung thu!', { on: 'hn-be:c:happy' })
      ],
      quiz: [
        { q: ['小兔子在做什么？', 'Xiǎo tùzi zài zuò shénme?', 'Thỏ con đang làm gì?'], options: [['做药', 'zuò yào', 'làm thuốc'], ['做饭', 'zuò fàn', 'nấu cơm'], ['睡觉', 'shuìjiào', 'ngủ']] },
        { q: ['后羿给嫦娥准备了什么？', "Hòuyì gěi Cháng'é zhǔnbèi le shénme?", 'Hậu Nghệ chuẩn bị gì cho Hằng Nga?'], options: [['水果和饼', 'shuǐguǒ hé bǐng', 'trái cây và bánh'], ['衣服', 'yīfu', 'quần áo'], ['牛奶和鸡蛋', 'niúnǎi hé jīdàn', 'sữa và trứng']] },
        { q: ['中秋节是哪一天？', 'Zhōngqiū Jié shì nǎ yì tiān?', 'Tết Trung thu là ngày nào?'], options: [['八月十五', 'bā yuè shíwǔ', 'rằm tháng Tám'], ['一月一号', 'yī yuè yī hào', 'mùng một tháng Một'], ['五月五号', 'wǔ yuè wǔ hào', 'mùng năm tháng Năm']] }
      ]
    }
  ]
}
