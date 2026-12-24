// De thi thu HSK1 so 1. Quy uoc soan de nam o dau src/data/exams.js.
export const HSK1_A = {
  key: 'hsk1-1', hsk: 1, title: 'Đề số 1', pinyin: true,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 12,
      parts: [
        {
          type: 'choice', kind: 'pic', guide: 'Nghe một từ hoặc cụm từ, chọn hình đúng',
          items: [
            { say: '喝 茶', o: ['🍵', '🍚', '📖'], vi: 'uống trà' },
            { say: '打 电话', o: ['📞', '📺', '🚗'], vi: 'gọi điện thoại' },
            { say: '两 本 书', o: ['📕📕', '📕', '📕📕📕'], vi: 'hai quyển sách' },
            { say: '坐 飞机', o: ['✈️', '🚄', '🚕'], vi: 'đi máy bay' },
            { say: '下雨 了', o: ['🌧️', '☀️', '💨'], vi: 'trời mưa rồi' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe câu hỏi, chọn câu trả lời hợp nhất',
          items: [
            { say: '你 叫 什么 名字 ？', o: ['我 叫 王 小月 。', '我 是 学生 。', '她 很 高兴 。'], vi: 'Bạn tên là gì?' },
            { say: '现在 几 点 ？', o: ['八 点 半 。', '八 月 一 日 。', '八 块 钱 。'], vi: 'Bây giờ là mấy giờ?' },
            { say: '你 家 有 几 口 人 ？', o: ['四 口 人 。', '四 岁 了 。', '四 个 小时 。'], vi: 'Nhà bạn có mấy người?' },
            { say: '你 怎么 去 学校 ？', o: ['走路 去 。', '七 点 去 。', '和 同学 去 。'], vi: 'Bạn đến trường bằng cách nào?' },
            { say: '对不起 ， 我 来 晚 了 。', o: ['没关系 。', '不客气 。', '再见 。'], vi: 'Xin lỗi, tôi đến muộn.' }
          ]
        },
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: '🏀',
          items: [
            { say: '女： 你 想 吃 什么 ？/男： 我 想 吃 面条儿 。', a: '🍜', vi: 'Bạn muốn ăn gì? Mình muốn ăn mì.' },
            { say: '男： 你 哥哥 在 哪儿 工作 ？/女： 他 是 医生 ， 在 医院 工作 。', a: '👨‍⚕️', vi: 'Anh trai bạn làm ở đâu? Anh ấy là bác sĩ, làm ở bệnh viện.' },
            { say: '女： 今天 是 你 的 生日 吗 ？/男： 是 ， 我 今天 二十 岁 了 。', a: '🎂', vi: 'Hôm nay là sinh nhật bạn à? Ừ, hôm nay mình 20 tuổi.' },
            { say: '男： 你 妈妈 在 做 什么 ？/女： 她 在 房间 里 睡觉 。', a: '😴', vi: 'Mẹ bạn đang làm gì? Mẹ đang ngủ trong phòng.' },
            { say: '女： 我 的 新 衣服 好看 吗 ？/男： 很 好看 ， 我 也 喜欢 。', a: '👗', vi: 'Bộ đồ mới của mình đẹp không? Đẹp lắm, mình cũng thích.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe một câu và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '我 明天 上午 去 图书馆 看 书 。', q: '他 明天 上午 去 哪儿 ？', o: ['图书馆', '书店', '学校'], vi: 'Sáng mai tôi đi thư viện đọc sách. Hỏi: Sáng mai anh ấy đi đâu?' },
            { say: '我 弟弟 今年 六 岁 ， 我 十 岁 。', q: '弟弟 今年 几 岁 ？', o: ['六 岁', '十 岁', '四 岁'], vi: 'Em trai tôi năm nay 6 tuổi, tôi 10 tuổi. Hỏi: Em trai mấy tuổi?' },
            { say: '今天 太 冷 了 ， 我 不 想 出去 。', q: '她 说 今天 怎么 了 ？', o: ['太 冷 了', '太 热 了', '下雨 了'], vi: 'Hôm nay lạnh quá, tôi không muốn ra ngoài. Hỏi: Cô ấy nói hôm nay thế nào?' },
            { say: '爸爸 坐 火车 去 北京 ， 妈妈 在 家 。', q: '爸爸 怎么 去 北京 ？', o: ['坐 火车', '坐 飞机', '开车'], vi: 'Bố đi tàu hỏa đến Bắc Kinh, mẹ ở nhà. Hỏi: Bố đến Bắc Kinh bằng gì?' },
            { say: '我 星期六 休息 ， 星期天 要 上班 。', q: '她 什么 时候 上班 ？', o: ['星期天', '星期六', '星期五'], vi: 'Thứ Bảy tôi nghỉ, Chủ nhật phải đi làm. Hỏi: Khi nào cô ấy đi làm?' }
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 20,
      parts: [
        {
          type: 'pool', kind: 'pic', guide: 'Đọc câu, chọn hình đúng. Mỗi hình dùng một lần', extra: '🍎',
          items: [
            { text: '请 给 我 一 杯 牛奶 。', a: '🥛', vi: 'Cho tôi một cốc sữa.' },
            { text: '他们 在 上课 。', a: '👩‍🏫', vi: 'Họ đang học trong lớp.' },
            { text: '他 很 喜欢 唱歌 。', a: '🎤', vi: 'Anh ấy rất thích hát.' },
            { text: '她 病 了 ， 在 家 休息 。', a: '🤒', vi: 'Cô ấy ốm, đang nghỉ ở nhà.' },
            { text: '爸爸 开车 去 机场 。', a: '🚗', vi: 'Bố lái xe ra sân bay.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu trả lời hợp với câu hỏi. Mỗi câu dùng một lần', extra: '不 ， 我 不 会 开车 。',
          items: [
            { text: '你 喝 水 吗 ？', a: '谢谢 ， 我 不 渴 。', vi: 'Bạn uống nước không? Cảm ơn, mình không khát.' },
            { text: '那个 人 是 谁 ？', a: '他 是 我们 的 中文 老师 。', vi: 'Người kia là ai? Đó là thầy tiếng Trung của bọn mình.' },
            { text: '这个 书包 多少 钱 ？', a: '九十 块 钱 。', vi: 'Cặp sách này bao nhiêu tiền? 90 tệ.' },
            { text: '你 的 手机 在 哪儿 ？', a: '在 桌子 上 。', vi: 'Điện thoại của bạn ở đâu? Ở trên bàn.' },
            { text: '你 什么 时候 回 家 ？', a: '晚上 七 点 。', vi: 'Khi nào bạn về nhà? 7 giờ tối.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần', extra: '远',
          items: [
            { text: '我 ___ 你 的 姐姐 ， 她 是 我 的 同学 。', a: '认识', vi: 'Tôi quen chị của bạn, chị ấy là bạn học của tôi.' },
            { text: '我 家 有 三 ___ 房间 。', a: '个', vi: 'Nhà tôi có ba căn phòng.' },
            { text: '他 每天 七 点 ___ ， 八 点 上班 。', a: '起床', vi: 'Mỗi ngày anh ấy 7 giờ dậy, 8 giờ đi làm.' },
            { text: '女： 你 的 中文 ___ 好 ！/男： 谢谢 你 。', a: '真', vi: 'Tiếng Trung của bạn giỏi thật! Cảm ơn bạn.' },
            { text: '女： 请问 ， 洗手间 在 哪儿 ？/男： 在 商店 ___ 。', a: '旁边', vi: 'Xin hỏi nhà vệ sinh ở đâu? Ở bên cạnh cửa hàng.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn ngắn, trả lời câu hỏi có dấu ★',
          items: [
            { text: '我 有 一 个 姐姐 和 一 个 弟弟 。 姐姐 是 老师 ， 弟弟 是 学生 。', q: '姐姐 做 什么 工作 ？', o: ['老师', '学生', '医生'], vi: 'Tôi có một chị và một em trai. Chị là giáo viên, em là học sinh. Hỏi: Chị làm nghề gì?' },
            { text: '昨天 我 和 朋友 去 商场 买 东西 。 他 买 了 新 衣服 ， 我 买 了 一 个 杯子 。', q: '“ 我 ” 买 了 什么 ？', o: ['杯子', '衣服', '手机'], vi: 'Hôm qua tôi và bạn đi trung tâm thương mại. Bạn mua quần áo mới, tôi mua một cái cốc. Hỏi: "Tôi" mua gì?' },
            { text: '小月 ， 我 现在 在 开会 ， 不 能 打 电话 。 下午 三 点 我 给 你 打 ， 好 吗 ？', q: '他 现在 在 做 什么 ？', o: ['开会', '打 电话', '睡觉'], vi: 'Tiểu Nguyệt, giờ mình đang họp, không gọi điện được. 3 giờ chiều mình gọi cho bạn nhé? Hỏi: Bây giờ anh ấy đang làm gì?' },
            { text: '我 住 的 地方 很 好 ， 旁边 有 车站 ， 也 有 医院 和 书店 。 那儿 没有 电影院 。', q: '他 家 旁边 没有 什么 ？', o: ['电影院', '车站', '书店'], vi: 'Chỗ tôi ở rất tốt, bên cạnh có bến xe, có bệnh viện và hiệu sách. Ở đó không có rạp phim. Hỏi: Cạnh nhà anh ấy không có gì?' },
            { text: '我 学习 中文 一 年 了 。 我 会 说 ， 也 会 听 。 汉字 太 难 了 ， 很多 我 都 不 会 写 。', q: '他 觉得 什么 难 ？', o: ['写 汉字', '说 中文', '听 中文'], vi: 'Tôi học tiếng Trung một năm rồi. Tôi biết nói, biết nghe. Chữ Hán khó quá, nhiều chữ tôi không biết viết. Hỏi: Anh ấy thấy gì khó?' }
          ]
        }
      ]
    }
  ]
}
