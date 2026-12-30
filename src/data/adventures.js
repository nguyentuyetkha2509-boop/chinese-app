// Phieu luu cung gau: moi chuyen di mot noi, gap 5 nhan vat, moi nguoi noi mot cau va nguoi choi
// chon cau dap. Moi ngay mo them mot chuyen theo dung thu tu mang nay, chuyen cu choi lai duoc.
//
// Moi canh (scenes) co dung 3 lua chon, lua chon DAU TIEN la dung va se duoc xao khi hien thi.
// Lua chon sai khong lam thua: reply cua no la cau phan ung ngo nghinh, roi cho chon lai.
// Hai lua chon sai phai sai ro rang theo nghia cua cau hoi, khong duoc cung hop ly.
import { ADVENTURES_A } from './adventuresA'
import { ADVENTURES_B } from './adventuresB'
import { ADVENTURES_C } from './adventuresC'
import { ADVENTURES_D } from './adventuresD'
import { ADVENTURES_E } from './adventuresE'
import { ADVENTURES_F } from './adventuresF'
import { ADVENTURES_G } from './adventuresG'
import { ADVENTURES_H } from './adventuresH'

const PARK = {
  key: 'park',
  level: 'HSK1',
  emoji: '🌳',
  hanzi: '公园',
  pinyin: 'gōngyuán',
  meaning: 'Công viên',
  sky: 'day', // day | sunset | night | snow | indoor
  decor: ['🌳', '🌷', '⛲', '🌳', '🌻'],
  intro: 'Hôm nay trời đẹp, gấu muốn ra công viên kết bạn mới.',
  scenes: [
    {
      who: { emoji: '🐰', hanzi: '小兔子', pinyin: 'xiǎo tùzi', meaning: 'thỏ con' },
      say: { hanzi: '你好！你叫什么名字？', pinyin: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', meaning: 'Chào bạn! Bạn tên là gì?' },
      options: [
        { hanzi: '我叫熊猫。', pinyin: 'Wǒ jiào Xióngmāo.', meaning: 'Mình tên là Gấu Trúc.', reply: { hanzi: '很高兴认识你！', pinyin: 'Hěn gāoxìng rènshi nǐ!', meaning: 'Rất vui được quen bạn!' } },
        { hanzi: '我吃米饭。', pinyin: 'Wǒ chī mǐfàn.', meaning: 'Mình ăn cơm.', reply: { hanzi: '你的名字是米饭？', pinyin: 'Nǐ de míngzi shì mǐfàn?', meaning: 'Tên bạn là Cơm Trắng hả?' } },
        { hanzi: '现在八点。', pinyin: 'Xiànzài bā diǎn.', meaning: 'Bây giờ là tám giờ.', reply: { hanzi: '我没问时间啊！', pinyin: 'Wǒ méi wèn shíjiān a!', meaning: 'Mình có hỏi giờ đâu!' } }
      ]
    },
    {
      who: { emoji: '🐶', hanzi: '小狗', pinyin: 'xiǎogǒu', meaning: 'cún con' },
      say: { hanzi: '我们一起玩球，好吗？', pinyin: 'Wǒmen yìqǐ wán qiú, hǎo ma?', meaning: 'Mình cùng chơi bóng nhé?' },
      options: [
        { hanzi: '好啊，一起玩！', pinyin: 'Hǎo a, yìqǐ wán!', meaning: 'Được đó, cùng chơi nào!', reply: { hanzi: '太好了！球来了！', pinyin: 'Tài hǎo le! Qiú lái le!', meaning: 'Tuyệt quá! Bóng tới nè!' } },
        { hanzi: '球很好吃。', pinyin: 'Qiú hěn hǎochī.', meaning: 'Bóng ngon lắm.', reply: { hanzi: '别吃我的球！', pinyin: 'Bié chī wǒ de qiú!', meaning: 'Đừng ăn bóng của mình!' } },
        { hanzi: '他是老师。', pinyin: 'Tā shì lǎoshī.', meaning: 'Ông ấy là thầy giáo.', reply: { hanzi: '老师在哪儿？', pinyin: 'Lǎoshī zài nǎr?', meaning: 'Thầy giáo ở đâu cơ?' } }
      ]
    },
    {
      who: { emoji: '👵', hanzi: '奶奶', pinyin: 'nǎinai', meaning: 'bà cụ' },
      say: { hanzi: '小熊猫，你渴不渴？喝水吧！', pinyin: 'Xiǎo xióngmāo, nǐ kě bu kě? Hē shuǐ ba!', meaning: 'Gấu trúc nhỏ ơi, cháu khát không? Uống nước đi!' },
      options: [
        { hanzi: '谢谢奶奶！', pinyin: 'Xièxie nǎinai!', meaning: 'Cháu cảm ơn bà!', reply: { hanzi: '不客气，真可爱！', pinyin: 'Bú kèqi, zhēn kě\'ài!', meaning: 'Không có gì, đáng yêu quá!' } },
        { hanzi: '对不起奶奶！', pinyin: 'Duìbuqǐ nǎinai!', meaning: 'Cháu xin lỗi bà!', reply: { hanzi: '你做错什么了？', pinyin: 'Nǐ zuòcuò shénme le?', meaning: 'Cháu làm sai gì à?' } },
        { hanzi: '奶奶再见！', pinyin: 'Nǎinai zàijiàn!', meaning: 'Tạm biệt bà!', reply: { hanzi: '别走，先喝水！', pinyin: 'Bié zǒu, xiān hē shuǐ!', meaning: 'Đừng đi, uống nước đã!' } }
      ]
    },
    {
      who: { emoji: '👦', hanzi: '小朋友', pinyin: 'xiǎopéngyǒu', meaning: 'bạn nhỏ' },
      say: { hanzi: '你会爬树吗？', pinyin: 'Nǐ huì pá shù ma?', meaning: 'Bạn biết trèo cây không?' },
      options: [
        { hanzi: '会，我爬得很快！', pinyin: 'Huì, wǒ pá de hěn kuài!', meaning: 'Biết chứ, mình trèo nhanh lắm!', reply: { hanzi: '哇，你真厉害！', pinyin: 'Wa, nǐ zhēn lìhai!', meaning: 'Oa, bạn giỏi thật!' } },
        { hanzi: '树不会爬我。', pinyin: 'Shù bú huì pá wǒ.', meaning: 'Cây không biết trèo mình.', reply: { hanzi: '哈哈，树当然不会！', pinyin: 'Hāhā, shù dāngrán bú huì!', meaning: 'Haha, cây thì tất nhiên là không!' } },
        { hanzi: '今天星期三。', pinyin: 'Jīntiān xīngqīsān.', meaning: 'Hôm nay thứ tư.', reply: { hanzi: '星期三也能爬树！', pinyin: 'Xīngqīsān yě néng pá shù!', meaning: 'Thứ tư cũng trèo cây được mà!' } }
      ]
    },
    {
      who: { emoji: '🦆', hanzi: '小鸭子', pinyin: 'xiǎo yāzi', meaning: 'vịt con' },
      say: { hanzi: '天黑了，你怎么回家？', pinyin: 'Tiān hēi le, nǐ zěnme huí jiā?', meaning: 'Trời tối rồi, bạn về nhà bằng gì?' },
      options: [
        { hanzi: '我走路回家。', pinyin: 'Wǒ zǒulù huí jiā.', meaning: 'Mình đi bộ về nhà.', reply: { hanzi: '路上小心！这个送给你。', pinyin: 'Lùshang xiǎoxīn! Zhège sòng gěi nǐ.', meaning: 'Đi đường cẩn thận! Tặng bạn cái này.' } },
        { hanzi: '我家有五口人。', pinyin: 'Wǒ jiā yǒu wǔ kǒu rén.', meaning: 'Nhà mình có năm người.', reply: { hanzi: '他们都来接你吗？', pinyin: 'Tāmen dōu lái jiē nǐ ma?', meaning: 'Họ đều đến đón bạn à?' } },
        { hanzi: '我是昨天。', pinyin: 'Wǒ shì zuótiān.', meaning: 'Mình là hôm qua.', reply: { hanzi: '嗯？你累了吧？', pinyin: 'Ńg? Nǐ lèi le ba?', meaning: 'Hửm? Bạn mệt rồi phải không?' } }
      ]
    }
  ],
  souvenir: { emoji: '🌷', hanzi: '花', pinyin: 'huā', meaning: 'bông hoa' }
}

// Xen ke hai nhom cung cap do de cac noi lien nhau khong cung mot kieu
const weave = (a, b) => a.flatMap((trip, i) => [trip, b[i]])

const BASE = [PARK, ...ADVENTURES_A, ...ADVENTURES_B]
const ofLevel = (list, level) => list.filter((a) => a.level === level)

// Mo khoa theo thu tu nay, cap do tang dan. Thanh Do la ve que nen luon o cuoi.
// Them noi moi thi chen truoc Thanh Do; noi da di luu theo key nen doi thu tu khong mat tien do.
export const ADVENTURES = [
  ...ofLevel(BASE, 'HSK1'),
  ...ofLevel(ADVENTURES_H, 'HSK1'),
  ...BASE.filter((a) => a.level !== 'HSK1' && a.key !== 'chengdu'),
  ...ADVENTURES_C,
  ...weave(ADVENTURES_D, ADVENTURES_E),
  ...weave(ADVENTURES_F, ADVENTURES_G),
  ...ofLevel(ADVENTURES_H, 'HSK5'),
  ...ofLevel(ADVENTURES_H, 'HSK6'),
  ...BASE.filter((a) => a.key === 'chengdu')
]
