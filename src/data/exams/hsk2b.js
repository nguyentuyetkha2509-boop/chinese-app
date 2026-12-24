// De thi thu HSK2 so 2. Quy uoc soan de nam o dau src/data/exams.js.
export const HSK2_B = {
  key: 'hsk2-2', hsk: 2, title: 'Đề số 2', pinyin: true,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 17,
      parts: [
        {
          type: 'choice', kind: 'pic', guide: 'Nghe một câu, chọn hình đúng',
          items: [
            { say: '我 家 的 猫 最 喜欢 在 椅子 上 睡觉 。', o: ['🐱', '🐶', '🐟'], vi: 'Con mèo nhà tôi thích ngủ trên ghế nhất.' },
            { say: '姐姐 正在 洗 头发 呢 。', o: ['🧴', '🍳', '🧺'], vi: 'Chị đang gội đầu.' },
            { say: '下午 我们 去 打 网球 ， 你 来 吗 ？', o: ['🎾', '🏀', '⚽'], vi: 'Chiều bọn mình đi đánh tennis, bạn đến không?' },
            { say: '他 骑 自行车 去 上班 。', o: ['🚲', '🚇', '🚗'], vi: 'Anh ấy đạp xe đi làm.' },
            { say: '晚上 的 星星 真 多 啊 ！', o: ['🌌', '🌞', '⛅'], vi: 'Buổi tối nhiều sao thật!' }
          ]
        },
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: '🚕',
          items: [
            { say: '男： 你 看 什么 呢 ？/女： 我 在 看 报纸 上 的 新闻 。', a: '📰', vi: 'Bạn xem gì thế? Mình đang đọc tin tức trên báo.' },
            { say: '女： 这个 鞋 多少 钱 ？/男： 两百 块 ， 现在 买 很 便宜 。', a: '👟', vi: 'Đôi giày này bao nhiêu tiền? 200 tệ, mua bây giờ rất rẻ.' },
            { say: '男： 明天 我们 几 点 去 爬山 ？/女： 早 一点儿 ， 六 点 吧 。', a: '⛰️', vi: 'Mai mấy giờ mình đi leo núi? Sớm một chút, 6 giờ nhé.' },
            { say: '女： 你 想 吃 饺子 还是 面条儿 ？/男： 饺子 ， 我 最 爱 吃 饺子 了 。', a: '🥟', vi: 'Bạn muốn ăn sủi cảo hay mì? Sủi cảo, mình thích sủi cảo nhất.' },
            { say: '男： 这个 药 怎么 吃 ？/女： 一 天 三 次 ， 一 次 两 片 。', a: '💊', vi: 'Thuốc này uống thế nào? Một ngày ba lần, mỗi lần hai viên.' }
          ]
        },
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: null, same: true,
          items: [
            { say: '女： 你 的 脚 怎么 了 ？/男： 昨天 打球 的 时候 碰到 了 ， 有点儿 疼 。', a: '🦶', vi: 'Chân bạn sao vậy? Hôm qua chơi bóng bị va, hơi đau.' },
            { say: '男： 你 每天 都 去 游泳 吗 ？/女： 是 啊 ， 夏天 在 水 里 最 凉快 了 。', a: '🏊', vi: 'Ngày nào bạn cũng đi bơi à? Ừ, mùa hè ở dưới nước mát nhất.' },
            { say: '女： 外边 太 黑 了 ， 开 一下 灯 吧 。/男： 好 ， 我 马上 去 开 。', a: '💡', vi: 'Bên ngoài tối quá, bật đèn lên đi. Được, mình bật ngay.' },
            { say: '男： 你 弟弟 长大 以后 想 做 什么 ？/女： 他 想 当 司机 ， 开 大 车 。', a: '🚚', vi: 'Em trai bạn lớn lên muốn làm gì? Em muốn làm tài xế, lái xe to.' },
            { say: '女： 一 斤 鸡蛋 多少 钱 ？/男： 五 块 ， 都 是 今天 早上 的 。', a: '🥚', vi: 'Một cân trứng bao nhiêu tiền? 5 tệ, đều là trứng sáng nay.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '男： 你好 ， 我 想 借 这 两 本 书 。/女： 好 的 ， 请 给 我 看看 你 的 学生卡 。', q: '他们 可能 在 哪儿 ？', o: ['图书馆', '医院', '车站'], vi: 'Chào chị, em muốn mượn hai quyển sách này. Được, cho chị xem thẻ sinh viên. Hỏi: Họ có thể đang ở đâu?' },
            { say: '女： 你 不 是 说 今天 很 晚 才 回来 吗 ？/男： 经理 让 我 先 回来 ， 明天 再 做 。', q: '男 的 今天 怎么 了 ？', o: ['早 回家 了', '生病 了', '去 旅行 了'], vi: 'Anh chẳng bảo hôm nay rất muộn mới về sao? Giám đốc cho anh về trước, mai làm tiếp. Hỏi: Hôm nay người nam thế nào?' },
            { say: '男： 你 怎么 买 了 这么 多 菜 ？/女： 晚上 有 三 个 朋友 来 家里 吃饭 。', q: '晚上 谁 来 吃饭 ？', o: ['朋友', '同事', '家人'], vi: 'Sao em mua nhiều đồ ăn thế? Tối nay có ba người bạn đến nhà ăn cơm. Hỏi: Tối nay ai đến ăn cơm?' },
            { say: '女： 从 这儿 到 机场 要 多 长 时间 ？/男： 坐 地铁 四十 分钟 ， 打车 一 个 小时 。', q: '坐 地铁 去 机场 要 多 长 时间 ？', o: ['四十 分钟', '一 个 小时', '十四 分钟'], vi: 'Từ đây ra sân bay mất bao lâu? Đi tàu điện ngầm 40 phút, taxi một tiếng. Hỏi: Đi tàu điện ngầm mất bao lâu?' },
            { say: '男： 你 觉得 新 办公室 怎么样 ？/女： 很 大 ， 就 是 有点儿 冷 。', q: '女 的 觉得 新 办公室 怎么样 ？', o: ['有点儿 冷', '太 小', '不 干净'], vi: 'Bạn thấy văn phòng mới thế nào? Rất rộng, chỉ là hơi lạnh. Hỏi: Người nữ thấy văn phòng mới thế nào?' },
            { say: '女： 你 汉字 写 得 真 好 ， 学 了 多 长 时间 ？/男： 一 年 ， 我 每天 晚上 都 练习 。', q: '男 的 什么 时候 练习 写 字 ？', o: ['晚上', '早上', '中午'], vi: 'Chữ Hán bạn viết đẹp thật, học bao lâu rồi? Một năm, tối nào mình cũng luyện. Hỏi: Người nam luyện viết chữ khi nào?' },
            { say: '男： 咱们 坐 出租车 去 吧 。/女： 现在 路上 车 多 ， 走路 比 坐 车 快 。', q: '女 的 想 怎么 去 ？', o: ['走路', '坐 出租车', '坐 地铁'], vi: 'Mình đi taxi nhé. Giờ đường đông xe, đi bộ còn nhanh hơn. Hỏi: Người nữ muốn đi bằng gì?' },
            { say: '女： 你 看见 我 的 手机 了 吗 ？/男： 刚才 我 看见 它 在 洗手间 里 。', q: '手机 可能 在 哪儿 ？', o: ['洗手间', '办公室', '车 里'], vi: 'Bạn có thấy điện thoại của mình không? Vừa nãy mình thấy nó trong nhà vệ sinh. Hỏi: Điện thoại có thể ở đâu?' },
            { say: '男： 这 次 考试 你 考 得 怎么样 ？/女： 不太 好 ， 有 三 个 题 不 会 做 。', q: '女 的 是 什么 意思 ？', o: ['考 得 不 好', '没 去 考试', '题 都 会 做'], vi: 'Lần thi này bạn làm bài thế nào? Không tốt lắm, có ba câu không biết làm. Hỏi: Ý người nữ là gì?' },
            { say: '女： 房子 你 已经 找到 了 吗 ？/男： 找到 了 ， 下 个 月 就 能 住 进去 。', q: '男 的 什么 时候 住 进去 ？', o: ['下 个 月', '下周', '明年'], vi: 'Bạn tìm được nhà chưa? Tìm được rồi, tháng sau là vào ở được. Hỏi: Khi nào người nam vào ở?' }
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 25,
      parts: [
        {
          type: 'pool', kind: 'pic', guide: 'Đọc câu, chọn hình đúng. Mỗi hình dùng một lần', extra: '🎸',
          items: [
            { text: '他 渴 了 ， 正在 喝 水 。', a: '🚰', vi: 'Anh ấy khát, đang uống nước.' },
            { text: '树 上 有 两 只 小 鸟 在 唱歌 。', a: '🐦', vi: 'Trên cây có hai con chim nhỏ đang hót.' },
            { text: '今天 是 妈妈 的 生日 ， 我们 都 很 高兴 。', a: '🎂', vi: 'Hôm nay là sinh nhật mẹ, cả nhà đều vui.' },
            { text: '外边 下 雪 了 ， 出门 要 多 穿 点儿 。', a: '⛄', vi: 'Ngoài trời có tuyết, ra ngoài phải mặc thêm.' },
            { text: '他 坐 在 电脑 前边 写 东西 。', a: '💻', vi: 'Anh ấy ngồi trước máy tính viết gì đó.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần', extra: '离开',
          items: [
            { text: '这个 房间 很 ___ ， 听 不 到 外边 的 声音 。', a: '安静', vi: 'Căn phòng này rất yên tĩnh, không nghe thấy tiếng bên ngoài.' },
            { text: '他 ___ 不 太 会 说 中文 ， 但是 都 听 得 懂 。', a: '虽然', vi: 'Tuy anh ấy không giỏi nói tiếng Trung, nhưng nghe đều hiểu.' },
            { text: '我 家 ___ 地铁站 很 近 ， 走路 五 分钟 。', a: '离', vi: 'Nhà tôi rất gần ga tàu điện ngầm, đi bộ 5 phút.' },
            { text: '上课 的 时候 ， 有 问题 请 ___ 。', a: '举手', vi: 'Trong giờ học, có câu hỏi thì xin giơ tay.' },
            { text: '男： 今天 你 ___ 吧 ， 我 没 带 钱包 。/女： 好 ， 下 次 你 请 。', a: '请客', vi: 'Hôm nay bạn mời nhé, mình không mang ví. Được, lần sau bạn mời.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: '我 不 喜欢 吃 鱼 。',
          items: [
            { text: '你 的 眼睛 怎么 这么 红 ？', a: '昨天 夜里 没 睡 好 。', vi: 'Sao mắt bạn đỏ thế? Đêm qua ngủ không ngon.' },
            { text: '请问 ， 去 火车站 怎么 走 ？', a: '一直 往 前 走 ， 过 路口 就 到 。', vi: 'Xin hỏi đến ga tàu đi thế nào? Cứ đi thẳng, qua ngã tư là tới.' },
            { text: '我 可以 试 一下 这 件 衣服 吗 ？', a: '可以 ， 您 穿 多 大 的 ？', vi: 'Tôi thử bộ này được không? Được ạ, chị mặc cỡ nào ạ?' },
            { text: '小王 今天 怎么 没 来 上班 ？', a: '他 请假 了 ， 孩子 生病 了 。', vi: 'Sao hôm nay Tiểu Vương không đi làm? Anh ấy xin nghỉ, con bị ốm.' },
            { text: '你们 是 怎么 认识 的 ？', a: '我们 是 大学 同学 。', vi: 'Các bạn quen nhau thế nào? Bọn mình là bạn đại học.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: null, same: true,
          items: [
            { text: '这 是 我 自己 做 的 菜 ， 你 吃 一 口 。', a: '真 好吃 ， 比 饭店 的 还 好 ！', vi: 'Đây là món mình tự nấu, bạn ăn thử một miếng. Ngon thật, còn ngon hơn ngoài quán!' },
            { text: '电影 已经 开始 了 吗 ？', a: '还 没有 ， 还 有 十 分钟 。', vi: 'Phim bắt đầu chưa? Chưa, còn 10 phút nữa.' },
            { text: '你 为什么 要 学 中文 ？', a: '因为 我 想 去 中国 工作 。', vi: 'Vì sao bạn học tiếng Trung? Vì mình muốn sang Trung Quốc làm việc.' },
            { text: '这个 包 太 重 了 ， 我 拿 不 了 。', a: '给 我 吧 ， 我 帮 你 拿 。', vi: 'Túi này nặng quá, mình không xách nổi. Đưa đây, mình xách giúp.' },
            { text: '一路平安 ！', a: '谢谢 ， 到 了 我 给 你 打 电话 。', vi: 'Chúc bạn thượng lộ bình an! Cảm ơn, đến nơi mình gọi cho bạn.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn ngắn, trả lời câu hỏi có dấu ★',
          items: [
            { text: '我 刚 来 这个 地方 的 时候 ， 一 个 朋友 也 没有 。 现在 我 认识 了 很多 人 ， 周末 常常 和 他们 一起 打 篮球 。', q: '他 现在 ：', o: ['有 很多 朋友', '想 回国', '不 喜欢 运动'], vi: 'Lúc mới đến nơi này, tôi không có người bạn nào. Giờ tôi quen nhiều người, cuối tuần hay cùng họ chơi bóng rổ. Hỏi: Bây giờ anh ấy thế nào?' },
            { text: '这 家 商店 的 东西 不 贵 ， 服务 也 很 好 ， 但是 人 太 多 ， 常常 要 排队 半 个 小时 。', q: '这 家 商店 哪儿 不 好 ？', o: ['要 排队', '东西 很 贵', '服务 不 好'], vi: 'Đồ ở cửa hàng này không đắt, phục vụ cũng tốt, nhưng đông quá, thường phải xếp hàng nửa tiếng. Hỏi: Cửa hàng này có điểm gì chưa tốt?' },
            { text: '医生 说 ， 吃饭 不要 太 快 ， 也 不要 吃 太 饱 。 吃 完 以后 走 一 走 ， 对 身体 最 好 。', q: '吃 完 饭 应该 做 什么 ？', o: ['走 一 走', '马上 睡觉', '喝 很多 水'], vi: 'Bác sĩ nói ăn cơm đừng quá nhanh, cũng đừng quá no. Ăn xong đi lại một chút là tốt nhất cho sức khỏe. Hỏi: Ăn xong nên làm gì?' },
            { text: '同学 们 ， 明天 的 考试 从 九 点 开始 。 请 大家 八 点 半 到 教室 ， 别 忘 了 带 笔 和 学生卡 。', q: '学生 应该 几 点 到 教室 ？', o: ['八 点 半', '九 点', '九 点 半'], vi: 'Các em, kỳ thi ngày mai bắt đầu lúc 9 giờ. Mời các em 8 rưỡi có mặt ở lớp, đừng quên mang bút và thẻ học sinh. Hỏi: Học sinh nên đến lớp lúc mấy giờ?' },
            { text: '爷爷 今年 七十 岁 了 ， 但是 看 着 很 年轻 。 他 每天 早上 去 公园 运动 ， 晚上 十 点 以前 就 睡觉 。', q: '爷爷 ：', o: ['每天 运动', '睡 得 很 晚', '身体 不 好'], vi: 'Ông năm nay 70 tuổi nhưng trông rất trẻ. Sáng nào ông cũng ra công viên vận động, tối ngủ trước 10 giờ. Hỏi: Ông thế nào?' }
          ]
        }
      ]
    },
    {
      key: 'write', name: 'Viết', hanzi: '书写', minutes: 10,
      parts: [
        {
          type: 'pool', kind: 'char', guide: 'Chọn bộ phận còn thiếu của chữ. Mỗi bộ dùng một lần', extra: '口',
          items: [
            { glyph: '帮（□亡）', full: '帮忙', py: 'bāngmáng', a: '忄', vi: 'giúp đỡ: 忙 = 忄 + 亡' },
            { glyph: '（□寸）间', full: '时间', py: 'shíjiān', a: '日', vi: 'thời gian: 时 = 日 + 寸' },
            { glyph: '医（□完）', full: '医院', py: 'yīyuàn', a: '阝', vi: 'bệnh viện: 院 = 阝 + 完' },
            { glyph: '（□丁）开', full: '打开', py: 'dǎkāi', a: '扌', vi: 'mở ra: 打 = 扌 + 丁' },
            { glyph: '（□木）息', full: '休息', py: 'xiūxi', a: '亻', vi: 'nghỉ ngơi: 休 = 亻 + 木' }
          ]
        },
        {
          type: 'write', guide: 'Viết chữ Hán theo phiên âm vào chỗ trống',
          items: [
            { text: '我 喜欢 一边 走路 一边 ___ 音乐 。', py: 'tīng', a: '听', vi: 'Tôi thích vừa đi bộ vừa nghe nhạc.' },
            { text: '你 ___ ， 外边 下 雪 了 ！', py: 'kàn', a: '看', vi: 'Bạn nhìn kìa, bên ngoài có tuyết!' },
            { text: '时间 不 早 了 ， 我们 ___ 吧 。', py: 'zǒu', a: '走', vi: 'Không còn sớm nữa, mình đi thôi.' },
            { text: '他 下班 以后 就 回 ___ 了 。', py: 'jiā', a: '家', vi: 'Tan làm là anh ấy về nhà.' },
            { text: '妹妹 每天 都 很 ___ 起床 。', py: 'zǎo', a: '早', vi: 'Ngày nào em gái cũng dậy sớm.' }
          ]
        }
      ]
    }
  ]
}
