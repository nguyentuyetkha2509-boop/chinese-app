// De thi thu HSK3 so 1. Quy uoc soan de nam o dau src/data/exams.js.
// Hai doan dai, moi doan hai cau hoi
const NOODLE = {
  text: '这 家 面馆 已经 开 了 三十 年 ， 店 很 小 ， 只有 六 张 桌子 。 去年 报纸 介绍 了 它 以后 ， 来 的 人 越来越 多 ， 门口 每天 都 要 排队 。 有 人 建议 老板 换 一 个 大 一点儿 的 地方 ， 他 笑 着 说 ： “ 店 大 了 ， 我 就 没有 时间 把 每 一 碗 面 都 做 好 了 。 ”',
  vi: 'Quán mì này mở đã 30 năm, quán rất nhỏ, chỉ có sáu cái bàn. Năm ngoái sau khi báo giới thiệu, khách đến ngày càng đông, ngày nào trước cửa cũng phải xếp hàng. Có người khuyên ông chủ chuyển sang chỗ rộng hơn, ông cười nói: "Quán to ra thì tôi không có thời gian nấu ngon từng bát mì nữa."'
}
const WINTER = {
  text: '我 是 从 南方 来 北京 上 大学 的 。 刚 到 的 时候 ， 我 特别 不 习惯 这里 的 冬天 ， 又 干 又 冷 ， 常常 感冒 ， 还 想过 回家 。 后来 有 一 次 ， 同学 带 我 去 湖边 玩儿 雪 ， 我 才 发现 冬天 也 能 玩儿 得 这么 开心 。 现在 每 到 秋天 ， 我 就 开始 等 着 下 雪 了 。',
  vi: 'Tôi từ miền Nam lên Bắc Kinh học đại học. Lúc mới đến tôi rất không quen mùa đông ở đây, vừa khô vừa lạnh, hay bị cảm, thậm chí từng nghĩ đến chuyện về nhà. Sau có lần bạn học đưa tôi ra bờ hồ chơi tuyết, tôi mới nhận ra mùa đông cũng chơi vui đến thế. Giờ cứ đến mùa thu là tôi bắt đầu mong tuyết rơi.'
}

export const HSK3_A = {
  key: 'hsk3-1', hsk: 3, title: 'Đề số 1', pinyin: false,
  sections: [
    {
      key: 'listen', name: 'Nghe', hanzi: '听力', minutes: 23,
      parts: [
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: '🎻',
          items: [
            { say: '男： 你 的 行李 真 多 ， 我 帮 你 拿 一 个 吧 。/女： 太 感谢 了 ， 这个 包 最 重 。', a: '🧳', vi: 'Hành lý của bạn nhiều quá, để mình xách giúp một cái. Cảm ơn nhiều, túi này nặng nhất.' },
            { say: '女： 今天 的 作业 你 写 完 了 吗 ？/男： 正在 写 呢 ， 还 有 两 个 问题 。', a: '📝', vi: 'Bài tập hôm nay con viết xong chưa? Đang viết ạ, còn hai câu nữa.' },
            { say: '男： 医生 ， 我 感冒 三 天 了 ， 头 很 疼 。/女： 来 ， 你 坐下 ， 我 检查 检查 。', a: '🤒', vi: 'Bác sĩ ơi, tôi cảm ba ngày rồi, đầu rất đau. Nào, anh ngồi xuống, tôi kiểm tra.' },
            { say: '女： 这 张 照片 是 在 哪儿 照 的 ？/男： 在 海边 ， 你 看 ， 那 天 的 海 多 蓝 啊 。', a: '🏖️', vi: 'Tấm ảnh này chụp ở đâu? Ở bờ biển, bạn xem, hôm đó biển xanh biết mấy.' },
            { say: '男： 你 看 ， 月亮 出来 了 。/女： 真 漂亮 啊 ， 又 大 又 亮 。', a: '🌕', vi: 'Nhìn kìa, trăng lên rồi. Đẹp thật, vừa to vừa sáng.' }
          ]
        },
        {
          type: 'pool', kind: 'pic', guide: 'Nghe hội thoại, chọn hình đúng. Mỗi hình dùng một lần', extra: null, same: true,
          items: [
            { say: '女： 这个 菜 是 用 什么 做 的 ？/男： 用 鱼 做 的 ， 你 也 吃 一点儿 。', a: '🐟', vi: 'Món này làm bằng gì? Làm bằng cá, bạn cũng ăn một chút đi.' },
            { say: '男： 我 的 手表 呢 ？ 你 看见 没有 ？/女： 不 就 在 你 的 手 上 吗 ？', a: '⌚', vi: 'Đồng hồ của anh đâu rồi? Em thấy không? Chẳng phải ở trên tay anh sao?' },
            { say: '女： 他们 两 个 人 要 结婚 了 ！/男： 真 的 吗 ？ 太 好 了 ， 祝 他们 幸福 。', a: '💒', vi: 'Hai người họ sắp cưới rồi! Thật à? Tuyệt quá, chúc họ hạnh phúc.' },
            { say: '男： 这 座 楼 真 高 ， 你 住 在 哪 一 层 ？/女： 我 住 十 层 ， 从 上边 能 看见 大海 。', a: '🏢', vi: 'Tòa nhà cao thế, bạn ở tầng nào? Mình ở tầng 10, từ trên nhìn thấy biển.' },
            { say: '女： 你 在 看 什么 新闻 ？/男： 报纸 上 说 ， 下 个 月 有 新 的 地铁 线 。', a: '📰', vi: 'Anh đang xem tin gì thế? Báo nói tháng sau có tuyến tàu điện ngầm mới.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe hội thoại và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '男： 会议 几 点 开始 ？/女： 本来 是 两 点 ， 现在 改 到 三 点 了 。', q: '会议 几 点 开始 ？', o: ['三 点', '两 点', '四 点'], vi: 'Mấy giờ họp? Vốn là 2 giờ, giờ đổi sang 3 giờ rồi. Hỏi: Mấy giờ họp?' },
            { say: '女： 这 件 衬衫 便宜 一点儿 可以 吗 ？/男： 可以 ， 原来 一百 块 ， 现在 八十 。', q: '这 件 衬衫 现在 多少 钱 ？', o: ['八十 块', '一百 块', '二十 块'], vi: 'Áo sơ mi này rẻ chút được không? Được, vốn 100 tệ, giờ 80. Hỏi: Áo giờ bao nhiêu tiền?' },
            { say: '男： 你 怎么 换 工作 了 ？/女： 以前 的 公司 离 家 太 远 ， 每天 路上 要 两 个 小时 。', q: '女 的 为什么 换 工作 ？', o: ['公司 太 远', '工资 太 低', '工作 太 累'], vi: 'Sao bạn đổi việc? Công ty cũ xa nhà quá, mỗi ngày đi đường mất 2 tiếng. Hỏi: Vì sao người nữ đổi việc?' },
            { say: '女： 你 的 汉语 说 得 真 流利 ， 学 了 几 年 ？/男： 三 年 ， 我 每天 都 听 中文 广播 。', q: '男 的 每天 做 什么 ？', o: ['听 中文 广播', '看 中国 电影', '写 汉字'], vi: 'Tiếng Hán bạn nói lưu loát thật, học mấy năm rồi? 3 năm, ngày nào mình cũng nghe đài tiếng Trung. Hỏi: Ngày nào người nam cũng làm gì?' },
            { say: '男： 请问 ， 这儿 旁边 有 银行 吗 ？/女： 有 ， 往 前 走 ， 过 了 马路 就 能 看见 。', q: '男 的 在 找 什么 ？', o: ['银行', '马路', '超市'], vi: 'Xin hỏi gần đây có ngân hàng không? Có, đi thẳng, qua đường là thấy. Hỏi: Người nam đang tìm gì?' },
            { say: '女： 爸 ， 我 的 护照 找 不 到 了 ！/男： 别 急 ， 刚才 你 不 是 放 在 包 里 了 吗 ？', q: '女 的 在 找 什么 ？', o: ['护照', '包', '机票'], vi: 'Bố ơi, con không thấy hộ chiếu đâu! Đừng cuống, vừa nãy con chẳng để trong túi rồi sao? Hỏi: Người nữ tìm gì?' },
            { say: '男： 明天 我们 去 爬山 吧 ？/女： 天气 预报 说 明天 有 大 雨 ， 还是 下 周 再 去 吧 。', q: '女 的 是 什么 意思 ？', o: ['下 周 再 去', '明天 就 去', '不 喜欢 爬山'], vi: 'Mai mình đi leo núi nhé? Dự báo nói mai mưa to, hay tuần sau hãy đi. Hỏi: Ý người nữ là gì?' },
            { say: '女： 这 套 房子 你 满意 吗 ？/男： 房子 不错 ， 就是 洗手间 小 了 一点儿 。', q: '男 的 觉得 洗手间 怎么样 ？', o: ['有点儿 小', '很 干净', '太 大 了'], vi: 'Căn nhà này anh có hài lòng không? Nhà được, chỉ là nhà vệ sinh hơi nhỏ. Hỏi: Người nam thấy nhà vệ sinh thế nào?' },
            { say: '男： 你 看 起来 很 累 ， 昨天 没 睡 好 吗 ？/女： 是 啊 ， 楼上 的 孩子 哭 了 一 个 晚上 。', q: '女 的 为什么 没 睡 好 ？', o: ['楼上 的 孩子 哭', '工作 太 忙', '身体 不 舒服'], vi: 'Trông bạn mệt quá, hôm qua ngủ không ngon à? Ừ, con nhà tầng trên khóc cả đêm. Hỏi: Vì sao người nữ ngủ không ngon?' },
            { say: '女： 经理 ， 这 是 您 要 的 报纸 。/男： 谢谢 ， 放 在 桌子 上 吧 ， 我 一会儿 看 。', q: '他们 可能 是 什么 关系 ？', o: ['同事', '同学', '医生 和 病人'], vi: 'Thưa giám đốc, đây là tờ báo anh cần. Cảm ơn, để trên bàn đi, lát tôi xem. Hỏi: Họ có thể có quan hệ gì?' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Nghe đoạn ngắn và câu hỏi, chọn đáp án đúng',
          items: [
            { say: '我 从小 就 喜欢 音乐 ， 五 岁 开始 学 唱歌 ， 大家 都 以为 我 会 成为 歌手 。 不过 上 完 大学 以后 ， 我 发现 自己 更 愿意 跟 孩子 们 在 一起 ， 就 去 一 所 小学 当 了 音乐 老师 。', q: '她 现在 做 什么 工作 ？', o: ['老师', '歌手', '演员'], vi: 'Từ nhỏ tôi đã thích âm nhạc, 5 tuổi bắt đầu học hát, ai cũng tưởng tôi sẽ thành ca sĩ. Nhưng học xong đại học, tôi nhận ra mình thích ở cùng bọn trẻ hơn, nên đến một trường tiểu học làm giáo viên âm nhạc. Hỏi: Bây giờ cô ấy làm nghề gì?' },
            { say: '各位 顾客 ， 现在 是 晚上 九 点 ， 离 我们 商店 关 门 还 有 半 个 小时 。 需要 付 钱 的 顾客 请 到 一 层 。 从 下 个 星期 开始 ， 商店 周末 会 晚 一 个 小时 关 门 。', q: '商店 今天 几 点 关 门 ？', o: ['九 点 半', '九 点', '十 点 半'], vi: 'Kính thưa quý khách, bây giờ là 9 giờ tối, còn nửa tiếng nữa cửa hàng đóng cửa. Quý khách cần trả tiền xin đến tầng 1. Từ tuần sau, cuối tuần cửa hàng sẽ đóng cửa muộn hơn một tiếng. Hỏi: Hôm nay mấy giờ đóng cửa?' },
            { say: '以前 我 上班 总是 坐 出租车 ， 不但 花钱 多 ， 而且 经常 迟到 。 后来 同事 建议 我 骑 自行车 。 刚 开始 我 觉得 很 累 ， 习惯 以后 ， 发现 比 坐 车 还 快 ， 身体 也 比 以前 好 多 了 。', q: '他 觉得 骑 自行车 怎么样 ？', o: ['又 快 又 健康', '一直 很 累', '有点儿 危险'], vi: 'Trước tôi đi làm toàn đi taxi, vừa tốn tiền vừa hay bị muộn. Sau đồng nghiệp khuyên tôi đi xe đạp. Lúc đầu thấy mệt, quen rồi mới thấy còn nhanh hơn đi ô tô, người cũng khỏe hơn nhiều. Hỏi: Anh ấy thấy đi xe đạp thế nào?' },
            { say: '我 奶奶 八十 岁 了 。 以前 她 总是 说 手机 太 复杂 ， 学 不 会 。 去年 我 出国 留学 ， 她 为了 能 看到 我 ， 每天 都 请 邻居 教 她 。 现在 她 不但 会 打 电话 ， 还 会 给 我 发 照片 。', q: '奶奶 为什么 学 用 手机 ？', o: ['想 看到 他', '想 学 照相', '邻居 让 她 学'], vi: 'Bà tôi 80 tuổi. Trước bà cứ bảo điện thoại phức tạp quá, học không nổi. Năm ngoái tôi đi du học, để nhìn thấy tôi, ngày nào bà cũng nhờ hàng xóm dạy. Giờ bà không chỉ biết gọi mà còn biết gửi ảnh cho tôi. Hỏi: Vì sao bà học dùng điện thoại?' },
            { say: '王 先生 正在 找 房子 。 他 看 了 三 套 ： 第一 套 离 公司 近 ， 可是 房租 太 贵 ； 第二 套 便宜 ， 但是 旁边 很 吵 。 最后 他 决定 租 第三 套 ， 虽然 远 一点儿 ， 但是 环境 很 安静 。', q: '王 先生 为什么 选 第三 套 房子 ？', o: ['环境 安静', '离 公司 近', '房租 最 低'], vi: 'Anh Vương đang tìm nhà. Anh xem ba căn: căn một gần công ty nhưng tiền thuê đắt; căn hai rẻ nhưng xung quanh ồn. Cuối cùng anh quyết định thuê căn ba, tuy hơi xa nhưng môi trường yên tĩnh. Hỏi: Vì sao anh chọn căn thứ ba?' },
            { say: '弟弟 参加 了 学校 的 跑步 比赛 。 他 本来 跑 在 最 前面 ， 可是 看见 一 个 同学 受伤 了 ， 就 停 下来 帮助 他 。 虽然 最后 弟弟 没有 得 第一 ， 但是 爸爸 说 ， 他 才 是 真正 的 第一 。', q: '弟弟 为什么 没 得 第一 ？', o: ['他 去 帮助 同学', '他 自己 受伤 了', '他 跑 得 不 快'], vi: 'Em trai tham gia thi chạy ở trường. Vốn em chạy dẫn đầu, nhưng thấy một bạn bị thương nên dừng lại giúp. Tuy cuối cùng không được hạng nhất, nhưng bố nói em mới thật sự là hạng nhất. Hỏi: Vì sao em không được hạng nhất?' },
            { say: '很多 人 睡觉 以前 喜欢 看 手机 ， 其实 这样 很 影响 睡觉 。 医生 建议 ， 睡觉 前 一 个 小时 最好 关上 手机 ， 看看 书 或者 听听 音乐 。 我 试 了 一 个 星期 ， 果然 睡 得 好 多 了 。', q: '医生 建议 睡觉 以前 ：', o: ['别 看 手机', '多 做 运动', '喝 一 杯 牛奶'], vi: 'Nhiều người thích xem điện thoại trước khi ngủ, thật ra rất ảnh hưởng giấc ngủ. Bác sĩ khuyên trước khi ngủ một tiếng nên tắt điện thoại, đọc sách hoặc nghe nhạc. Tôi thử một tuần, quả nhiên ngủ ngon hơn nhiều. Hỏi: Bác sĩ khuyên gì trước khi ngủ?' },
            { say: '上 个 周末 我 带 女儿 去 动物园 。 她 本来 想 看 猴子 ， 可是 一 看见 大 熊猫 就 不 愿意 走 了 ， 看 了 一 个 多 小时 。 回家 的 路上 她 告诉 我 ， 长大 以后 要 当 照顾 动物 的 医生 。', q: '女儿 长大 以后 想 做 什么 ？', o: ['动物 医生', '画家', '司机'], vi: 'Cuối tuần trước tôi đưa con gái đi sở thú. Con vốn muốn xem khỉ, nhưng vừa thấy gấu trúc là không chịu đi, xem hơn một tiếng. Trên đường về con bảo lớn lên muốn làm bác sĩ chăm sóc động vật. Hỏi: Lớn lên con gái muốn làm gì?' },
            { say: '今天 小李 来 晚 了 ， 经理 有点儿 不 高兴 。 小李 说 ， 他 早上 六 点 就 起床 了 ， 可是 在 地铁 上 看 书 看 得 太 认真 ， 坐 过 了 三 站 ， 又 坐 了 回来 。', q: '小李 为什么 来 晚 了 ？', o: ['地铁 坐 过 站 了', '早上 起 晚 了', '地铁 出 了 问题'], vi: 'Hôm nay Tiểu Lý đến muộn, giám đốc hơi không vui. Tiểu Lý nói 6 giờ sáng đã dậy, nhưng trên tàu điện đọc sách chăm chú quá, đi lố ba ga, lại phải ngồi ngược về. Hỏi: Vì sao Tiểu Lý đến muộn?' },
            { say: '在 中国 ， 朋友 来 家里 做客 ， 主人 一般 会 先 请 客人 喝 茶 。 倒 茶 的 时候 不要 倒 得 太 满 ， 因为 茶 很 热 ， 太 满 了 客人 不 好 拿 。 这 也 是 关心 客人 的 一 种 表现 。', q: '倒 茶 为什么 不 能 太 满 ？', o: ['客人 不 好 拿', '茶 会 变 凉', '主人 不 愿意'], vi: 'Ở Trung Quốc, bạn đến chơi nhà, chủ thường mời khách uống trà trước. Khi rót trà không nên rót quá đầy, vì trà nóng, đầy quá khách khó cầm. Đó cũng là cách thể hiện sự quan tâm đến khách. Hỏi: Vì sao không rót trà quá đầy?' }
          ]
        }
      ]
    },
    {
      key: 'read', name: 'Đọc', hanzi: '阅读', minutes: 30,
      parts: [
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: '我 每天 晚上 都 去 跑步 。',
          items: [
            { text: '你 知道 这个 字 怎么 读 吗 ？', a: '不 知道 ， 你 查 查 词典 吧 。', vi: 'Bạn biết chữ này đọc thế nào không? Không biết, bạn tra từ điển đi.' },
            { text: '飞机 几 点 起飞 ？', a: '晚 了 一 个 小时 ， 改 到 四 点 了 。', vi: 'Máy bay mấy giờ cất cánh? Muộn một tiếng, đổi sang 4 giờ rồi.' },
            { text: '你 能 帮 我 搬 这个 沙发 吗 ？', a: '可以 ， 你 想 放 在 哪儿 ？', vi: 'Bạn giúp mình khiêng cái sofa này được không? Được, bạn muốn đặt ở đâu?' },
            { text: '你 跟 新 同事 的 关系 怎么样 ？', a: '很 好 ， 他们 都 很 热情 。', vi: 'Quan hệ của bạn với đồng nghiệp mới thế nào? Rất tốt, họ đều nhiệt tình.' },
            { text: '你 的 生日 快 到 了 ， 想 要 什么 礼物 ？', a: '你 送 什么 我 都 喜欢 。', vi: 'Sắp đến sinh nhật bạn rồi, muốn quà gì? Bạn tặng gì mình cũng thích.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn câu hợp với câu đã cho. Mỗi câu dùng một lần', extra: null, same: true,
          items: [
            { text: '你 为什么 不 喝 可乐 ？', a: '医生 让 我 少 喝 甜 的 。', vi: 'Sao bạn không uống coca? Bác sĩ bảo mình uống ít đồ ngọt.' },
            { text: '这个 周末 的 音乐会 你 去 吗 ？', a: '去 ， 我 已经 买 好 票 了 。', vi: 'Buổi hòa nhạc cuối tuần này bạn đi không? Đi, mình mua vé rồi.' },
            { text: '空调 是 不 是 坏 了 ？', a: '没 坏 ， 是 你 忘 了 开 。', vi: 'Điều hòa hỏng rồi à? Không hỏng, là bạn quên bật.' },
            { text: '孩子 感冒 了 ， 怎么办 ？', a: '别 急 ， 先 带 他 去 医院 。', vi: 'Con bị cảm rồi, làm sao đây? Đừng cuống, đưa con đến bệnh viện trước.' },
            { text: '你 对 这个 城市 的 印象 怎么样 ？', a: '又 干净 又 漂亮 ， 人 也 很 友好 。', vi: 'Ấn tượng của bạn về thành phố này thế nào? Vừa sạch vừa đẹp, người cũng thân thiện.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần', extra: '声音',
          items: [
            { text: '如果 你 有 ___ ， 可以 问 老师 。', a: '问题', vi: 'Nếu có câu hỏi, bạn có thể hỏi thầy cô.' },
            { text: '他 从小 就 想 ___ 一 位 作家 。', a: '成为', vi: 'Từ nhỏ anh ấy đã muốn trở thành nhà văn.' },
            { text: '出门 以前 ， 别 忘 了 ___ 灯 。', a: '关', vi: 'Trước khi ra ngoài đừng quên tắt đèn.' },
            { text: '这 条 街 上 有 很多 ___ 的 饭馆 。', a: '有名', vi: 'Trên con phố này có nhiều quán ăn nổi tiếng.' },
            { text: '我 ___ 了 半 个 小时 ， 他 还 没 来 。', a: '等', vi: 'Tôi đợi nửa tiếng rồi mà anh ấy vẫn chưa đến.' }
          ]
        },
        {
          type: 'pool', kind: 'text', guide: 'Chọn từ điền vào hội thoại. Mỗi từ dùng một lần', extra: '安全', same: true,
          items: [
            { text: '女： 你 ___ 打算 去 哪儿 ？/男： 我 打算 去 南方 旅行 。', a: '假期', vi: 'Kỳ nghỉ bạn định đi đâu? Mình định đi du lịch miền Nam.' },
            { text: '男： 这 次 考试 难 吗 ？/女： 不 难 ， 我 ___ 都 会 做 。', a: '差不多', vi: 'Kỳ thi này khó không? Không khó, mình gần như làm được hết.' },
            { text: '女： 我们 点 这么 多 菜 ， 吃 得 ___ 吗 ？/男： 没关系 ， 可以 带 回家 。', a: '完', vi: 'Mình gọi nhiều món thế, ăn hết được không? Không sao, có thể mang về.' },
            { text: '男： 你 怎么 突然 ___ 了 ？/女： 看 了 一 个 电影 ， 太 感动 了 。', a: '哭', vi: 'Sao tự nhiên bạn khóc? Mình xem một bộ phim, cảm động quá.' },
            { text: '女： 你 的 自行车 呢 ？/男： 我 弟弟 ___ 走 了 。', a: '骑', vi: 'Xe đạp của bạn đâu? Em trai mình đạp đi rồi.' }
          ]
        },
        {
          type: 'choice', kind: 'text', guide: 'Đọc đoạn văn, trả lời câu hỏi có dấu ★',
          items: [
            { text: '公司 旁边 那 家 饭馆 虽然 不 大 ， 但是 菜 做 得 很 有 特色 ， 价格 也 不 高 。 很多 同事 中午 都 去 那儿 吃 ， 所以 最好 提前 打 电话 留 座位 ， 如果 不 打 ， 可能 得|děi 等 半 个 小时 。', q: '去 那 家 饭馆 最好 ：', o: ['提前 打 电话', '晚上 再 去', '自己 带 菜'], vi: 'Quán ăn cạnh công ty tuy không lớn nhưng món có nét riêng, giá cũng không cao. Buổi trưa nhiều đồng nghiệp đến ăn, nên tốt nhất gọi điện giữ chỗ trước, nếu không gọi có thể phải đợi nửa tiếng. Hỏi: Đến quán đó tốt nhất nên làm gì?' },
            { text: '很多 人 认为 学 外语 一定 要 去 国外 。 其实 ， 环境 只是 一方面 ， 更 重要 的 是 自己 的 态度 。 如果 每天 都 能 坚持 听 、 说 、 读 、 写 ， 在 自己 的 国家 也 一样 能 学 好 。', q: '这 段 话 主要 想 告诉 我们 ：', o: ['坚持 最 重要', '应该 去 留学', '环境 没有 影响'], vi: 'Nhiều người cho rằng học ngoại ngữ phải ra nước ngoài. Thật ra môi trường chỉ là một mặt, quan trọng hơn là thái độ của mình. Nếu ngày nào cũng kiên trì nghe, nói, đọc, viết thì ở nước mình cũng học giỏi được. Hỏi: Đoạn này chủ yếu muốn nói gì?' },
            { text: '李 经理 ， 对不起 ， 明天 上午 的 会议 我 可能 参加 不 了 了 。 有 一 位 客人 从 外地 来 ， 只有 上午 有 时间 看 房子 。 会议 需要 的 文件 ， 我 已经 发 到 您 的 邮箱 里 了 。', q: '他 明天 上午 要 做 什么 ？', o: ['带 客人 看 房子', '去 外地', '准备 文件'], vi: 'Giám đốc Lý, xin lỗi, cuộc họp sáng mai có lẽ tôi không dự được. Có một khách từ tỉnh khác đến, chỉ buổi sáng mới có thời gian xem nhà. Tài liệu cho cuộc họp tôi đã gửi vào hộp thư của anh. Hỏi: Sáng mai anh ấy phải làm gì?' },
            { text: '春天 到 了 ， 公园 里 的 花 都 开 了 。 周末 来 照相 的 人 特别 多 ， 有的 人 为了 拍 一 张 好看 的 照片 ， 还 走 到 草地 上 去 。 为了 保护 花 和 草 ， 公园 决定 从 今天 开始 ， 每天 只 让 五千 人 进 公园 。', q: '公园 为什么 这样 做 ？', o: ['为了 保护 花草', '为了 多 卖 票', '因为 天气 不 好'], vi: 'Xuân đến, hoa trong công viên nở hết. Cuối tuần rất đông người đến chụp ảnh, có người vì muốn chụp ảnh đẹp mà còn đi cả lên thảm cỏ. Để bảo vệ hoa cỏ, công viên quyết định từ hôm nay mỗi ngày chỉ cho 5000 người vào. Hỏi: Vì sao công viên làm vậy?' },
            { text: '小王 以前 总是 生病 ， 医生 说 不用 吃 药 ， 但 要 改变 生活 习惯 。 从 那 以后 ， 他 每天 早睡早起 ， 坚持 跑步 。 半 年 过去 了 ， 他 不但 身体 好 了 ， 而且 工作 的 时候 也 更 有 精神 。', q: '医生 让 小王 ：', o: ['改变 习惯', '多 吃 药', '换 工作'], vi: 'Trước đây Tiểu Vương hay ốm, bác sĩ nói không cần uống thuốc nhưng phải thay đổi thói quen sống. Từ đó anh ngủ sớm dậy sớm, kiên trì chạy bộ. Nửa năm trôi qua, anh không chỉ khỏe lên mà làm việc cũng có tinh thần hơn. Hỏi: Bác sĩ bảo Tiểu Vương làm gì?' },
            { text: '爷爷 年纪 大 了 ， 常常 忘 了 手机 放 在 哪儿 。 我 想 了 一 个 办法 ： 在 门口 放 一 张 小 桌子 ， 他 一 进 门 就 把 手机 和 钱包 放 在 上面 。 用 了 这个 办法 以后 ， 他 再 也 没 找过 手机 。', q: '那个 办法 怎么样 ？', o: ['很 有 效果', '太 麻烦 了', '爷爷 不 愿意 用'], vi: 'Ông lớn tuổi rồi, hay quên để điện thoại ở đâu. Tôi nghĩ ra một cách: đặt một cái bàn nhỏ ở cửa, ông vừa vào nhà là để điện thoại và ví lên đó. Từ khi dùng cách này, ông không phải đi tìm điện thoại nữa. Hỏi: Cách đó thế nào?' },
            { ...NOODLE, q: '关于 老板 ， 可以 知道 什么 ？', o: ['只 想 把 面 做 好', '打算 开 大 店', '以前 是 演员'], vi: `${NOODLE.vi} Hỏi: Có thể biết gì về ông chủ?` },
            { ...NOODLE, q: '报纸 介绍 这 家 店 以后 ：', o: ['客人 变 多 了', '面 变 贵 了', '老 客人 不 来 了'], vi: `${NOODLE.vi} Hỏi: Sau khi báo giới thiệu quán này thì sao?` },
            { ...WINTER, q: '他 刚 到 北京 的 时候 ：', o: ['不 习惯 天气', '没有 朋友', '非常 喜欢 冬天'], vi: `${WINTER.vi} Hỏi: Lúc mới đến Bắc Kinh anh ấy thế nào?` },
            { ...WINTER, q: '是 什么 让 他 改变 了 看法 ？', o: ['跟 同学 去 玩儿 雪', '回 了 一 次 家', '买 了 新 衣服'], vi: `${WINTER.vi} Hỏi: Điều gì khiến anh ấy thay đổi cách nhìn?` }
          ]
        }
      ]
    },
    {
      key: 'write', name: 'Viết', hanzi: '书写', minutes: 20,
      parts: [
        {
          type: 'write', guide: 'Viết chữ Hán theo phiên âm vào chỗ trống',
          items: [
            { text: '我 想 ___ 你 商量 一 件 事 。', py: 'gēn', a: '跟', vi: 'Tôi muốn bàn với bạn một việc.' },
            { text: '他 是 一 个 很 ___ 真 的 学生 。', py: 'rèn', a: '认', vi: 'Cậu ấy là một học sinh rất chăm chỉ (认真).' },
            { text: '请 把 这个 句子 再 ___ 一 遍 。', py: 'dú', a: '读', vi: 'Hãy đọc lại câu này một lần nữa.' },
            { text: '我 ___ 得 这个 办法 不错 。', py: 'jué', a: '觉', vi: 'Tôi thấy cách này không tệ (觉得).' },
            { text: '下 课 以后 我们 一起 去 ___ 球 。', py: 'dǎ', a: '打', vi: 'Tan học bọn mình cùng đi chơi bóng.' }
          ]
        },
        {
          type: 'sentence', guide: 'Nhìn hình, dùng từ cho sẵn để viết một câu',
          items: [
            { pic: '📸', word: '照片', a: ['这 张 照片 真 漂亮 。', '我 很 喜欢 这 张 照片 。'], vi: 'Tấm ảnh này đẹp thật. / Tôi rất thích tấm ảnh này.' },
            { pic: '🎁', word: '礼物', a: ['朋友 送给 我 一 件 生日 礼物 。', '这 是 我 给 妈妈 买 的 礼物 。'], vi: 'Bạn tặng tôi một món quà sinh nhật. / Đây là quà tôi mua cho mẹ.' },
            { pic: '🚪', word: '关', a: ['请 把 门 关上 。', '出去 的 时候 别 忘 了 关 门 。'], vi: 'Xin hãy đóng cửa lại. / Lúc ra ngoài đừng quên đóng cửa.' },
            { pic: '🍜', word: '好吃', a: ['爸爸 做 的 面条儿 很 好吃 。', '这 家 饭馆 的 面条儿 又 便宜 又 好吃 。'], vi: 'Mì bố nấu rất ngon. / Mì ở quán này vừa rẻ vừa ngon.' },
            { pic: '🏃', word: '跑步', a: ['他 每天 早上 都 去 跑步 。', '跑步 对 身体 很 好 。'], vi: 'Sáng nào anh ấy cũng đi chạy bộ. / Chạy bộ rất tốt cho sức khỏe.' }
          ]
        }
      ]
    }
  ]
}
