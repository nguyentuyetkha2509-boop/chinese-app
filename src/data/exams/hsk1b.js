// De thi thu HSK1 so 2. Quy uoc soan de nam o dau src/data/exams.js.
export const HSK1_B = {
  key: 'hsk1-2', hsk: 1, title: 'Đề số 2', pinyin: true,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 12,
      parts: [
        {
          type: 'choice', kind: 'pic', guide: 'Nghe một từ hoặc cụm từ, chọn hình đúng',
          items: [
            { say: '看 电视', o: ['📺', '📖', '📞'], vi: 'xem tivi' },
            { say: '吃 面包', o: ['🍞', '🍚', '🥚'], vi: 'ăn bánh mì' },
            { say: '三 个 鸡蛋', o: ['🥚🥚🥚', '🥚', '🥚🥚'], vi: 'ba quả trứng' },
            { say: '坐 火车', o: ['🚄', '✈️', '🚗'], vi: 'đi tàu hỏa' },
            { say: '睡觉', o: ['😴', '🏃', '🎤'], vi: 'ngủ' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe câu hỏi, chọn câu trả lời hợp nhất',
          items: [
            { say: '你 是 哪 国 人 ？', o: ['我 是 中国 人 。', '我 在 学校 。', '我 有 朋友 。'], vi: 'Bạn là người nước nào?' },
            { say: '今天 星期 几 ？', o: ['星期三 。', '三 月 。', '三 点 。'], vi: 'Hôm nay thứ mấy?' },
            { say: '谢谢 你 帮 我 。', o: ['不客气 。', '对不起 。', '请进 。'], vi: 'Cảm ơn bạn đã giúp mình.' },
            { say: '你 儿子 几 岁 了 ？', o: ['他 五 岁 。', '他 有 五 本 书 。', '他 五 点 回来 。'], vi: 'Con trai bạn mấy tuổi rồi?' },
            { say: '我们 一起 去 看 电影 ， 好 吗 ？', o: ['好 ， 几 点 去 ？', '电影院 很 大 。', '我 在 看 书 。'], vi: 'Chúng mình cùng đi xem phim nhé?' }
          ]
        },
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: '🐟',
          items: [
            { say: '女： 你 早饭 吃 了 什么 ？/男： 我 吃 了 一 个 鸡蛋 。', a: '🥚', vi: 'Bữa sáng bạn ăn gì? Mình ăn một quả trứng.' },
            { say: '男： 外边 天气 好 吗 ？/女： 在 下雨 ， 别 出去 了 。', a: '🌧️', vi: 'Bên ngoài trời đẹp không? Đang mưa, đừng ra ngoài.' },
            { say: '女： 你 的 书包 里 有 什么 ？/男： 有 三 本 书 。', a: '🎒', vi: 'Trong cặp của bạn có gì? Có ba quyển sách.' },
            { say: '男： 我 病 了 ， 今天 不 去 上班 了 。/女： 好 ， 在 家 休息 吧 。', a: '🤒', vi: 'Tôi ốm rồi, hôm nay không đi làm. Được, ở nhà nghỉ đi.' },
            { say: '女： 你 会 打 什么 球 ？/男： 你 看 ， 就 是 这个 球 。', a: '🏀', vi: 'Bạn biết chơi bóng gì? Bạn xem, chính là quả bóng này.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe một câu và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '我 哥哥 在 北京 工作 ， 今年 不 回 家 。', q: '哥哥 在 哪儿 工作 ？', o: ['北京', '学校', '家里'], vi: 'Anh trai tôi làm việc ở Bắc Kinh, năm nay không về nhà. Hỏi: Anh trai làm việc ở đâu?' },
            { say: '我 下午 四 点 下课 ， 五 点 去 打球 。', q: '他 几 点 下课 ？', o: ['四 点', '五 点', '三 点'], vi: 'Chiều 4 giờ tôi tan học, 5 giờ đi chơi bóng. Hỏi: Anh ấy tan học lúc mấy giờ?' },
            { say: '这个 菜 很 好吃 ， 是 我 奶奶 做 的 。', q: '这个 菜 是 谁 做 的 ？', o: ['奶奶', '妈妈', '姐姐'], vi: 'Món này rất ngon, là bà tôi nấu. Hỏi: Món này ai nấu?' },
            { say: '我 想 喝 水 ， 不 想 喝 牛奶 。', q: '她 想 喝 什么 ？', o: ['水', '牛奶', '茶'], vi: 'Tôi muốn uống nước, không muốn uống sữa. Hỏi: Cô ấy muốn uống gì?' },
            { say: '他 是 新 来 的 老师 ， 教 我们 汉语 。', q: '他 是 做 什么 的 ？', o: ['老师', '医生', '学生'], vi: 'Thầy ấy là giáo viên mới, dạy chúng tôi tiếng Hán. Hỏi: Thầy ấy làm nghề gì?' }
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 20,
      parts: [
        {
          type: 'pool', kind: 'pic', guide: 'Đọc câu, chọn hình đúng. Mỗi hình dùng một lần', extra: '🚄',
          items: [
            { text: '桌子 上 有 很多 水果 。', a: '🍇', vi: 'Trên bàn có nhiều hoa quả.' },
            { text: '他 在 给 朋友 打 电话 。', a: '📞', vi: 'Anh ấy đang gọi điện cho bạn.' },
            { text: '孩子 们 在 学校 门口 。', a: '🏫', vi: 'Bọn trẻ ở cổng trường.' },
            { text: '我 坐 飞机 去 国外 。', a: '✈️', vi: 'Tôi đi máy bay ra nước ngoài.' },
            { text: '房间 里 有 床 ， 没有 桌子 。', a: '🛏️', vi: 'Trong phòng có giường, không có bàn.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu trả lời hợp với câu hỏi. Mỗi câu dùng một lần', extra: '我 没有 哥哥 。',
          items: [
            { text: '你 爸爸 做 什么 工作 ？', a: '他 是 医生 。', vi: 'Bố bạn làm nghề gì? Bố mình là bác sĩ.' },
            { text: '你 怎么 去 机场 ？', a: '我 打车 去 。', vi: 'Bạn ra sân bay bằng gì? Mình đi taxi.' },
            { text: '你 学 汉语 多少 年 了 ？', a: '两 年 了 。', vi: 'Bạn học tiếng Hán bao nhiêu năm rồi? Hai năm rồi.' },
            { text: '我 的 钱包 在 哪儿 ？', a: '在 你 的 书包 里 。', vi: 'Ví của mình ở đâu? Ở trong cặp của bạn.' },
            { text: '这 本 书 好看 吗 ？', a: '好看 ， 你 也 看 吧 。', vi: 'Quyển sách này hay không? Hay, bạn cũng đọc đi.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần', extra: '唱',
          items: [
            { text: '请 给 我 两 ___ 水 。', a: '杯', vi: 'Cho tôi hai cốc nước.' },
            { text: '这个 字 太 难 了 ， 我 不 会 ___ 。', a: '写', vi: 'Chữ này khó quá, tôi không biết viết.' },
            { text: '我 今天 很 ___ ， 没有 时间 吃饭 。', a: '忙', vi: 'Hôm nay tôi rất bận, không có thời gian ăn cơm.' },
            { text: '女： 这个 手机 太 ___ 了 ！/男： 是 ， 要 九千 块 钱 。', a: '贵', vi: 'Điện thoại này đắt quá! Đúng vậy, tận 9000 tệ.' },
            { text: '男： 你 ___ 不 吃 了 ？/女： 我 不 饿 。', a: '怎么', vi: 'Sao bạn không ăn nữa? Mình không đói.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn ngắn, trả lời câu hỏi có dấu ★',
          items: [
            { text: '我 和 妹妹 都 是 学生 。 我 上 大学 ， 她 上 中学 。 我们 都 喜欢 听 歌 。', q: '她们 都 喜欢 做 什么 ？', o: ['听 歌', '看 书', '打球'], vi: 'Tôi và em gái đều là học sinh sinh viên. Tôi học đại học, em học trung học. Hai chị em đều thích nghe nhạc. Hỏi: Họ đều thích làm gì?' },
            { text: '学校 前边 有 一 个 小 饭店 。 那儿 的 面条儿 很 好吃 ， 也 不 贵 ， 我 和 同学 常常 去 。', q: '小 饭店 在 哪儿 ？', o: ['学校 前边', '学校 里边', '他 家 旁边'], vi: 'Trước trường có một quán ăn nhỏ. Mì ở đó rất ngon, cũng không đắt, tôi và bạn học hay đến. Hỏi: Quán ăn nhỏ ở đâu?' },
            { text: '爸爸 ， 我 和 妈妈 去 医院 看 奶奶 了 ， 晚上 八 点 回来 。 你 先 吃 晚饭 吧 。', q: '他们 去 医院 做 什么 ？', o: ['看 奶奶', '看病', '吃 晚饭'], vi: 'Bố ơi, con và mẹ đi bệnh viện thăm bà, 8 giờ tối về. Bố ăn tối trước nhé. Hỏi: Họ đến bệnh viện làm gì?' },
            { text: '今天 是 一 月 一 日 ， 新年 第一 天 。 我 不 上班 ， 在 家里 休息 ， 真 高兴 ！', q: '他 今天 做 什么 ？', o: ['在 家 休息', '去 上班', '看 朋友'], vi: 'Hôm nay là mùng 1 tháng 1, ngày đầu năm mới. Tôi không đi làm, nghỉ ở nhà, vui quá! Hỏi: Hôm nay anh ấy làm gì?' },
            { text: '李 老师 上午 有 课 ， 下午 在 学校 的 图书馆 看 书 。 你 找 他 ， 就 下午 去 吧 。', q: '下午 李 老师 在 哪儿 ？', o: ['图书馆', '家里', '书店'], vi: 'Buổi sáng thầy Lý có tiết, buổi chiều đọc sách ở thư viện trường. Bạn tìm thầy thì chiều hãy đến. Hỏi: Buổi chiều thầy Lý ở đâu?' }
          ]
        }
      ]
    }
  ]
}
