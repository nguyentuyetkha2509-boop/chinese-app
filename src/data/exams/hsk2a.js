// De thi thu HSK2 so 1. Quy uoc soan de nam o dau src/data/exams.js.
export const HSK2_A = {
  key: 'hsk2-1', hsk: 2, title: 'Đề số 1', pinyin: true,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 17,
      parts: [
        {
          type: 'choice', kind: 'pic', guide: 'Nghe một câu, chọn hình đúng',
          items: [
            { say: '外边 下 雪 了 ， 真 漂亮 ！', o: ['❄️', '🌧️', '☀️'], vi: 'Bên ngoài tuyết rơi rồi, đẹp thật!' },
            { say: '我 每天 早上 都 在 公园 里 跑 半 个 小时 。', o: ['🏃', '🏊', '🚴'], vi: 'Sáng nào tôi cũng chạy nửa tiếng trong công viên.' },
            { say: '弟弟 有 一 只 小 狗 。', o: ['🐶', '🐱', '🐦'], vi: 'Em trai có một chú chó con.' },
            { say: '爸爸 正在 开车 ， 不 能 看 手机 。', o: ['🚗', '📱', '📺'], vi: 'Bố đang lái xe, không được xem điện thoại.' },
            { say: '这 是 送给 妈妈 的 ， 她 最 喜欢 花 了 。', o: ['💐', '🎂', '📗'], vi: 'Cái này tặng mẹ, mẹ thích hoa nhất.' }
          ]
        },
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: '🎸',
          items: [
            { say: '男： 你 怎么 了 ？/女： 我 头 疼 ， 想 去 医院 看 一 看 。', a: '🤕', vi: 'Bạn sao vậy? Mình đau đầu, muốn đi bệnh viện khám.' },
            { say: '女： 你 周末 做 什么 ？/男： 我 和 朋友 去 打 篮球 。', a: '🏀', vi: 'Cuối tuần bạn làm gì? Mình đi chơi bóng rổ với bạn.' },
            { say: '男： 你 要 喝 点儿 什么 ？/女： 给 我 一 杯 茶 吧 。', a: '🍵', vi: 'Bạn uống gì? Cho mình một cốc trà.' },
            { say: '女： 早饭 你 吃 了 什么 ？/男： 我 吃 了 两 个 鸡蛋 。', a: '🥚', vi: 'Bữa sáng bạn ăn gì? Mình ăn hai quả trứng.' },
            { say: '男： 这里 可以 照相 吗 ？/女： 可以 ， 我 来 给 你 照相 。', a: '📷', vi: 'Ở đây chụp ảnh được không? Được, để mình chụp cho bạn.' }
          ]
        },
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: null, same: true,
          items: [
            { say: '女： 你 看见 我 的 眼睛 了 吗 ？ 红 不 红 ？/男： 有点儿 红 ， 休息 一会儿 吧 。', a: '👁️', vi: 'Bạn thấy mắt mình không? Có đỏ không? Hơi đỏ, nghỉ một chút đi.' },
            { say: '男： 现在 几 点 了 ？/女： 你 看 ， 已经 十 点 了 。', a: '🕙', vi: 'Mấy giờ rồi? Bạn xem, đã 10 giờ rồi.' },
            { say: '女： 我们 坐 几 路 公共汽车 ？/男： 坐 五 路 ， 车 来 了 。', a: '🚌', vi: 'Mình đi xe buýt tuyến số mấy? Tuyến 5, xe đến rồi.' },
            { say: '男： 孩子 们 在 做 什么 ？/女： 他们 在 画 画儿 。', a: '🎨', vi: 'Bọn trẻ đang làm gì? Chúng đang vẽ tranh.' },
            { say: '女： 你 会 不 会 唱 中文 歌 ？/男： 会 ， 我 唱 得 还 不错 。', a: '🎤', vi: 'Bạn biết hát bài tiếng Trung không? Biết, mình hát cũng khá.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '男： 电影 是 七 点 的 ， 我们 六 点 半 见 吧 。/女： 好 ， 在 电影院 门口 见 。', q: '他们 几 点 见面 ？', o: ['六 点 半', '七 点', '七 点 半'], vi: 'Phim 7 giờ chiếu, mình gặp nhau 6 rưỡi nhé. Được, gặp ở cửa rạp. Hỏi: Họ gặp nhau lúc mấy giờ?' },
            { say: '女： 你 觉得 这 件 衣服 怎么样 ？/男： 颜色 不错 ， 但是 太 贵 了 。', q: '男 的 觉得 这 件 衣服 怎么样 ？', o: ['太 贵', '太 小', '颜色 不 好'], vi: 'Bạn thấy bộ đồ này thế nào? Màu đẹp, nhưng đắt quá. Hỏi: Người nam thấy bộ đồ thế nào?' },
            { say: '男： 你 为什么 没 来 上课 ？/女： 我 生病 了 ， 在 家 休息 了 两 天 。', q: '女 的 为什么 没 去 上课 ？', o: ['生病 了', '起 晚 了', '去 旅行 了'], vi: 'Sao bạn không đi học? Mình bị ốm, nghỉ ở nhà hai ngày. Hỏi: Vì sao người nữ không đi học?' },
            { say: '女： 从 这儿 到 火车站 远 吗 ？/男： 不 远 ， 走路 十 分钟 就 到 了 。', q: '到 火车站 要 走 多 长 时间 ？', o: ['十 分钟', '二十 分钟', '一 个 小时'], vi: 'Từ đây đến ga tàu xa không? Không xa, đi bộ 10 phút là tới. Hỏi: Đi bộ đến ga mất bao lâu?' },
            { say: '男： 你 妹妹 也 是 大学生 吗 ？/女： 不 是 ， 她 去年 就 工作 了 。', q: '妹妹 现在 做 什么 ？', o: ['工作', '上 大学', '找 工作'], vi: 'Em gái bạn cũng là sinh viên à? Không, năm ngoái em đã đi làm rồi. Hỏi: Bây giờ em gái làm gì?' },
            { say: '女： 你好 ， 我 要 一 碗 牛肉 面 。/男： 对不起 ， 牛肉 面 没有 了 ， 鸡蛋 面 可以 吗 ？', q: '他们 可能 在 哪儿 ？', o: ['饭店', '医院', '机场'], vi: 'Xin chào, cho tôi một bát mì bò. Xin lỗi, hết mì bò rồi, mì trứng được không ạ? Hỏi: Họ có thể đang ở đâu?' },
            { say: '男： 今天 比 昨天 冷 ， 你 多 穿 点儿 。/女： 好 的 ， 妈妈 也 这么 说 。', q: '男 的 让 女 的 做 什么 ？', o: ['多 穿 衣服', '早 点儿 睡', '多 喝 水'], vi: 'Hôm nay lạnh hơn hôm qua, bạn mặc thêm vào. Ừ, mẹ mình cũng nói vậy. Hỏi: Người nam bảo người nữ làm gì?' },
            { say: '女： 你 每天 怎么 上班 ？/男： 以前 坐 地铁 ， 现在 骑 自行车 。', q: '男 的 现在 怎么 上班 ？', o: ['骑 自行车', '坐 地铁', '开车'], vi: 'Mỗi ngày bạn đi làm bằng gì? Trước đi tàu điện ngầm, giờ đi xe đạp. Hỏi: Bây giờ người nam đi làm bằng gì?' },
            { say: '男： 桌子 上 的 菜 是 你 做 的 吗 ？/女： 不 是 ， 是 我 姐姐 做 的 。', q: '菜 是 谁 做 的 ？', o: ['女 的 的 姐姐', '女 的', '男 的'], vi: 'Món trên bàn là bạn làm à? Không, chị mình làm. Hỏi: Ai làm món đó?' },
            { say: '女： 你 准备 去 哪儿 旅行 ？/男： 我 去过 北京 了 ， 这 次 想 去 上海 。', q: '男 的 这 次 想 去 哪儿 ？', o: ['上海', '北京', '国外'], vi: 'Bạn định đi du lịch ở đâu? Mình đi Bắc Kinh rồi, lần này muốn đi Thượng Hải. Hỏi: Lần này người nam muốn đi đâu?' }
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 25,
      parts: [
        {
          type: 'pool', kind: 'pic', guide: 'Đọc câu, chọn hình đúng. Mỗi hình dùng một lần', extra: '🎁',
          items: [
            { text: '他 正在 洗 衣服 呢 。', a: '🧺', vi: 'Anh ấy đang giặt quần áo.' },
            { text: '小 猫 在 椅子 下边 睡觉 。', a: '🐱', vi: 'Con mèo nhỏ ngủ dưới ghế.' },
            { text: '太阳 出来 了 ， 今天 是 晴天 。', a: '🌞', vi: 'Mặt trời lên rồi, hôm nay trời nắng.' },
            { text: '姐姐 喜欢 一边 走路 一边 听 音乐 。', a: '🎧', vi: 'Chị thích vừa đi bộ vừa nghe nhạc.' },
            { text: '我 的 自行车 坏 了 。', a: '🚲', vi: 'Xe đạp của tôi hỏng rồi.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần', extra: '已经',
          items: [
            { text: '这个 菜 很 ___ ， 我 还 想 再 吃 一点儿 。', a: '好吃', vi: 'Món này rất ngon, tôi còn muốn ăn thêm một chút.' },
            { text: '因为 下雨 ， ___ 我们 没 去 公园 。', a: '所以', vi: 'Vì trời mưa nên chúng tôi không đi công viên.' },
            { text: '你 走 得 太 快 了 ， 请 ___ 点儿 。', a: '慢', vi: 'Bạn đi nhanh quá, chậm lại chút đi.' },
            { text: '我 ___ 你 的 中文 会 越来越 好 。', a: '相信', vi: 'Tôi tin tiếng Trung của bạn sẽ ngày càng tốt.' },
            { text: '女： 你 去过 中国 吗 ？/男： 去过 两 ___ 。', a: '次', vi: 'Bạn từng đến Trung Quốc chưa? Đến hai lần rồi.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: '他 比 我 高 一点儿 。',
          items: [
            { text: '你 怎么 不 吃 了 ？', a: '我 已经 吃 饱 了 。', vi: 'Sao bạn không ăn nữa? Mình no rồi.' },
            { text: '生日 快乐 ！', a: '谢谢 你 的 礼物 ！', vi: 'Chúc mừng sinh nhật! Cảm ơn món quà của bạn!' },
            { text: '喂 ， 请问 李 老师 在 吗 ？', a: '他 不 在 ， 你 一会儿 再 打 吧 。', vi: 'Alô, thầy Lý có ở đó không ạ? Thầy không có đây, lát nữa bạn gọi lại nhé.' },
            { text: '这 件 衣服 有 别的 颜色 吗 ？', a: '有 ， 还有 白色 和 黑色 的 。', vi: 'Áo này có màu khác không? Có, còn màu trắng và màu đen.' },
            { text: '房间 里 太 热 了 。', a: '我们 去 外边 坐 一会儿 吧 。', vi: 'Trong phòng nóng quá. Mình ra ngoài ngồi một lát đi.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: null, same: true,
          items: [
            { text: '你 觉得 这个 电影 怎么样 ？', a: '很 有意思 ， 我 想 再 看 一 次 。', vi: 'Bạn thấy phim này thế nào? Rất hay, mình muốn xem lại lần nữa.' },
            { text: '你 住 几 楼 ？', a: '三 楼 ， 走 上去 很 快 。', vi: 'Bạn ở tầng mấy? Tầng 3, đi bộ lên rất nhanh.' },
            { text: '明天 有 考试 ， 你 准备 好 了 吗 ？', a: '还 没有 ， 今天 晚上 要 复习 。', vi: 'Mai có bài thi, bạn chuẩn bị xong chưa? Chưa, tối nay phải ôn tập.' },
            { text: '我 可以 用 你 的 电脑 吗 ？', a: '没 问题 ， 你 用 吧 。', vi: 'Mình dùng máy tính của bạn được không? Không vấn đề gì, bạn dùng đi.' },
            { text: '外边 是 不 是 要 下雨 了 ？', a: '是 啊 ， 你 别 出去 了 。', vi: 'Bên ngoài sắp mưa phải không? Ừ, bạn đừng ra ngoài nữa.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn ngắn, trả lời câu hỏi có dấu ★',
          items: [
            { text: '我 家 离 公司 很 近 ， 走路 只要 十五 分钟 ， 所以 我 每天 都 走路 上班 ， 对 身体 也 好 。', q: '他 为什么 走路 上班 ？', o: ['家 离 公司 近', '没有 钱 坐 车', '不 会 开车'], vi: 'Nhà tôi rất gần công ty, đi bộ chỉ 15 phút, nên ngày nào tôi cũng đi bộ đi làm, cũng tốt cho sức khỏe. Hỏi: Vì sao anh ấy đi bộ đi làm?' },
            { text: '我 的 新 房子 比 以前 的 大 ， 有 三 个 房间 ， 还 能 看见 公园 。 但是 离 地铁站 有点儿 远 。', q: '新 房子 哪儿 不 好 ？', o: ['离 地铁站 远', '房间 太 小', '看 不 见 公园'], vi: 'Nhà mới của tôi lớn hơn nhà trước, có 3 phòng, còn nhìn thấy công viên. Nhưng hơi xa ga tàu điện ngầm. Hỏi: Nhà mới có điểm gì chưa tốt?' },
            { text: '小明 ， 我 去 超市 买 菜 了 。 饭 在 桌子 上 ， 你 先 吃 ， 不用 等 我 。 妈妈', q: '妈妈 让 小明 做 什么 ？', o: ['先 吃饭', '去 买 菜', '在 家 等 她'], vi: 'Tiểu Minh, mẹ đi siêu thị mua đồ ăn. Cơm ở trên bàn, con ăn trước đi, không cần đợi mẹ. Hỏi: Mẹ bảo Tiểu Minh làm gì?' },
            { text: '很多 人 喜欢 夏天 ， 因为 可以 去 海边 玩儿 。 我 最 喜欢 秋天 ， 不 冷 也 不 热 ， 出去 玩儿 最 舒服 。', q: '“ 我 ” 为什么 喜欢 秋天 ？', o: ['天气 舒服', '可以 去 海边', '可以 休息'], vi: 'Nhiều người thích mùa hè vì được đi biển chơi. Tôi thích nhất mùa thu, không lạnh không nóng, đi chơi dễ chịu nhất. Hỏi: Vì sao "tôi" thích mùa thu?' },
            { text: '王 老师 教 我们 汉语 。 她 说话 很 慢 ， 也 很 清楚 ， 我们 有 不 懂 的 地方 ， 她 就 再 说 一 次 。', q: '王 老师 怎么样 ？', o: ['说话 清楚', '说话 很 快', '不 爱 说话'], vi: 'Cô Vương dạy chúng tôi tiếng Hán. Cô nói chậm và rõ, chỗ nào không hiểu thì cô nói lại. Hỏi: Cô Vương thế nào?' }
          ]
        }
      ]
    },
    {
      key: 'write', name: 'Viết', hanzi: '书写', minutes: 10,
      parts: [
        {
          type: 'pool', kind: 'char', guide: 'Chọn bộ phận còn thiếu của chữ. Mỗi bộ dùng một lần', extra: '木',
          items: [
            { glyph: '（□青）问', full: '请问', py: 'qǐngwèn', a: '讠', vi: 'xin hỏi: 请 = 讠 + 青' },
            { glyph: '（□也）们', full: '她们', py: 'tāmen', a: '女', vi: 'họ (nữ): 她 = 女 + 也' },
            { glyph: '（□包）步', full: '跑步', py: 'pǎobù', a: '足', vi: 'chạy bộ: 跑 = 足 + 包' },
            { glyph: '（□先）手', full: '洗手', py: 'xǐshǒu', a: '氵', vi: 'rửa tay: 洗 = 氵 + 先' },
            { glyph: '（□反）店', full: '饭店', py: 'fàndiàn', a: '饣', vi: 'nhà hàng: 饭 = 饣 + 反' }
          ]
        },
        {
          type: 'choice', kind: 'char', guide: 'Tìm chữ đúng với phiên âm',
          items: [
            { text: '我 ___ 你 都 喜欢 中文 。', py: 'hé', o: ['和', '河', '喝', '合', '禾', '何'], vi: 'Tôi và bạn đều thích tiếng Trung.' },
            { text: '请 ___ ， 喝 杯 茶 吧 。', py: 'zuò', o: ['坐', '做', '座', '作', '左', '昨'], vi: 'Mời ngồi, uống cốc trà nhé.' },
            { text: '他 ___ 了 一 本 书 。', py: 'mǎi', o: ['买', '卖', '头', '实', '读', '妈'], vi: 'Anh ấy đã mua một quyển sách.' },
            { text: '你 ___ 天 有 时间 吗 ？', py: 'míng', o: ['明', '朋', '名', '晴', '时', '阴'], vi: 'Ngày mai bạn có thời gian không?' },
            { text: '我 ___ 在 学校 旁边 。', py: 'zhù', o: ['住', '往', '主', '注', '助', '佳'], vi: 'Tôi sống ở cạnh trường.' }
          ]
        }
      ]
    }
  ]
}
