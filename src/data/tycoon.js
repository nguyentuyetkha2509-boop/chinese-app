// Noi dung tro "Trum nha dat Thuong Hai": khach, mau cau yeu cau, mau cau tin nha, cong trinh.
// Moi cau la [chu Han, pinyin, nghia, bac tu?, bac den?]; bac 1-4 ung voi HSK2-HSK5.
// So trong cau do src/lib/tycoon.js dua vao dang { h, p, v } nen mau cau khong phai tu tinh pinyin.
// kind: rent (thue nha), used (mua nha cu), new (mua nha moi), shop (thue mat bang).

export const TIER_LABELS = ['', 'HSK2', 'HSK3', 'HSK4', 'HSK5']

// unit: don gia tham khao (van te / m2), chi de gia trong tro khong vo ly voi nguoi trong nghe
export const DISTRICTS = [
  { key: 'pudong', name: ['浦东', 'Pǔdōng', 'Phố Đông'], unit: 8, river: true },
  { key: 'xuhui', name: ['徐汇', 'Xúhuì', 'Từ Hối'], unit: 10.5, river: true },
  { key: 'jingan', name: ['静安', "Jìng'ān", 'Tĩnh An'], unit: 11 },
  { key: 'huangpu', name: ['黄浦', 'Huángpǔ', 'Hoàng Phố'], unit: 12, river: true },
  { key: 'hongkou', name: ['虹口', 'Hóngkǒu', 'Hồng Khẩu'], unit: 8.5, river: true },
  { key: 'yangpu', name: ['杨浦', 'Yángpǔ', 'Dương Phố'], unit: 8, river: true },
  { key: 'changning', name: ['长宁', 'Chángníng', 'Trường Ninh'], unit: 9 },
  { key: 'minhang', name: ['闵行', 'Mǐnháng', 'Mẫn Hàng'], unit: 6 }
]
const nameOf = (key) => DISTRICTS.find((d) => d.key === key).name

export const KINDS = {
  rent: { tag: ['出租', 'chūzū', 'cho thuê'], tier: 1, want: ['我想租房子。', 'Wǒ xiǎng zū fángzi.', 'Tôi muốn thuê nhà.'] },
  used: { tag: ['二手房', 'èrshǒufáng', 'nhà đã qua sử dụng'], tier: 2, want: ['我想买一套二手房。', 'Wǒ xiǎng mǎi yí tào èrshǒufáng.', 'Tôi muốn mua một căn nhà cũ (thứ cấp).'] },
  new: { tag: ['新房', 'xīnfáng', 'nhà mới'], tier: 3, want: ['我想买一套新房。', 'Wǒ xiǎng mǎi yí tào xīnfáng.', 'Tôi muốn mua một căn nhà mới (sơ cấp).'] },
  shop: { tag: ['商铺', 'shāngpù', 'mặt bằng kinh doanh'], tier: 3, want: ['我想租一间商铺。', 'Wǒ xiǎng zū yì jiān shāngpù.', 'Tôi muốn thuê một mặt bằng kinh doanh.'] }
}

const HOME = ['rent', 'used', 'new']
const BUY = ['used', 'new']
const ALL = ['rent', 'used', 'new', 'shop']

// Dac diem co/khong: khai bao gon vi chung mot khuon
const yesNo = (label, kinds, tier, yes, no, ask, free) => ({ label, kinds, tier, ask, free, values: [true, false], say: (h, key) => (h[key] ? yes : no) })
// ...va dac diem co vai gia tri dat ten
const oneOf = (label, kinds, tier, phrases, ask, free) => ({ label, kinds, tier, ask, free, values: Object.keys(phrases), say: (h, key) => phrases[h[key]] })

// say: cac cach viet trong tin nha. ask: khach hoi lai. free: khach noi "sao cung duoc" de gai bay nguoi doc luot.
export const ATTRS = {
  district: {
    label: 'Khu vực', kinds: ALL, tier: 1,
    say: (h) => { const d = nameOf(h.district); return [[`${d[0]}区`, `${d[1]} Qū`, `quận ${d[2]}`]] },
    ask: ['房子在哪个区？', 'Fángzi zài nǎge qū?', 'Nhà ở quận nào?'],
    free: ['哪个区都可以。', 'Nǎge qū dōu kěyǐ.', 'Quận nào cũng được.']
  },
  rooms: {
    label: 'Số phòng', kinds: HOME, tier: 1,
    say: (h, _, N) => { const r = N.room(h.rooms); return [[r.h, r.p, r.v]] },
    ask: ['有几个房间？', 'Yǒu jǐ ge fángjiān?', 'Có mấy phòng?']
  },
  price: {
    label: 'Giá', kinds: ALL, tier: 1,
    say: (h, _, N) => {
      const m = N.price(h)
      return h.kind === 'rent' || h.kind === 'shop'
        ? [[`每月${m.h}元`, `měi yuè ${m.p} yuán`, `mỗi tháng ${m.v} tệ`], [`月租${m.h}元`, `yuèzū ${m.p} yuán`, `tiền thuê tháng ${m.v} tệ`, 2]]
        : [[`总价${m.h}`, `zǒngjià ${m.p}`, `tổng giá ${m.v}`]]
    },
    ask: ['价格是多少？', 'Jiàgé shì duōshao?', 'Giá bao nhiêu?']
  },
  size: {
    label: 'Diện tích', kinds: ALL, tier: 2,
    say: (h, _, N) => { const n = N.num(h.size); return [[`面积${n.h}平米`, `miànjī ${n.p} píngmǐ`, `diện tích ${n.v} m²`], [`${n.h}平米`, `${n.p} píngmǐ`, `${n.v} m²`]] },
    ask: ['面积有多大？', 'Miànjī yǒu duō dà?', 'Diện tích bao nhiêu?'],
    free: ['面积大小都没关系。', 'Miànjī dàxiǎo dōu méi guānxi.', 'Rộng hẹp thế nào cũng được.']
  },
  floor: {
    label: 'Tầng', kinds: HOME, tier: 1,
    say: (h, _, N) => {
      const n = N.num(h.floor)
      const all = N.num(h.total)
      return [[`在${n.h}楼`, `zài ${n.p} lóu`, `ở tầng ${n.v}`], [`第${n.h}层，共${all.h}层`, `dì ${n.p} céng, gòng ${all.p} céng`, `tầng ${n.v}, tòa nhà ${all.v} tầng`, 3]]
    },
    ask: ['房子在几楼？', 'Fángzi zài jǐ lóu?', 'Nhà ở tầng mấy?'],
    free: ['几楼都可以。', 'Jǐ lóu dōu kěyǐ.', 'Tầng mấy cũng được.']
  },
  lift: yesNo('Thang máy', HOME, 1,
    [['有电梯', 'yǒu diàntī', 'có thang máy']],
    [['没有电梯', 'méiyǒu diàntī', 'không có thang máy']],
    ['有没有电梯？', 'Yǒu méiyǒu diàntī?', 'Có thang máy không?'],
    ['有没有电梯都没关系。', 'Yǒu méiyǒu diàntī dōu méi guānxi.', 'Có thang máy hay không đều được.']),
  facing: oneOf('Hướng', HOME, 1, {
    south: [['朝南', 'cháo nán', 'hướng Nam'], ['房间朝南', 'fángjiān cháo nán', 'phòng hướng Nam', 1, 2]],
    north: [['朝北', 'cháo běi', 'hướng Bắc'], ['房间朝北', 'fángjiān cháo běi', 'phòng hướng Bắc', 1, 2]],
    east: [['朝东', 'cháo dōng', 'hướng Đông'], ['房间朝东', 'fángjiān cháo dōng', 'phòng hướng Đông', 1, 2]],
    west: [['朝西', 'cháo xī', 'hướng Tây'], ['房间朝西', 'fángjiān cháo xī', 'phòng hướng Tây', 1, 2]],
    both: [['南北通透', 'nánběi tōngtòu', 'thông thoáng hai mặt Nam - Bắc', 3]]
  }, ['房子朝哪边？', 'Fángzi cháo nǎ biān?', 'Nhà hướng nào?'], ['朝哪边都可以。', 'Cháo nǎ biān dōu kěyǐ.', 'Hướng nào cũng được.']),
  metro: {
    label: 'Tàu điện ngầm', kinds: ALL, tier: 1,
    say: (h, _, N) => {
      const n = N.num(h.metro)
      const m = N.num(h.metro * 80)
      return [[`走路${n.h}分钟到地铁站`, `zǒulù ${n.p} fēnzhōng dào dìtiězhàn`, `đi bộ ${n.v} phút đến ga tàu điện ngầm`], [`离地铁站${m.h}米`, `lí dìtiězhàn ${m.p} mǐ`, `cách ga tàu điện ngầm ${m.v} m`]]
    },
    ask: ['离地铁站远吗？', 'Lí dìtiězhàn yuǎn ma?', 'Có xa ga tàu điện ngầm không?'],
    free: ['离地铁站远一点也没关系。', 'Lí dìtiězhàn yuǎn yìdiǎn yě méi guānxi.', 'Xa ga tàu điện ngầm một chút cũng không sao.']
  },
  pet: yesNo('Thú cưng', ['rent'], 1,
    [['可以养猫养狗', 'kěyǐ yǎng māo yǎng gǒu', 'được nuôi chó mèo'], ['可以养宠物', 'kěyǐ yǎng chǒngwù', 'được nuôi thú cưng', 2]],
    [['不能养猫养狗', 'bù néng yǎng māo yǎng gǒu', 'không được nuôi chó mèo'], ['不可以养宠物', 'bù kěyǐ yǎng chǒngwù', 'không được nuôi thú cưng', 2]],
    ['我可以养一只猫吗？', 'Wǒ kěyǐ yǎng yì zhī māo ma?', 'Tôi nuôi một con mèo được không?']),
  market: yesNo('Siêu thị', HOME, 1,
    [['楼下有超市', 'lóuxià yǒu chāoshì', 'dưới nhà có siêu thị']],
    [['附近没有超市', 'fùjìn méiyǒu chāoshì', 'gần đây không có siêu thị']],
    ['附近有超市吗？', 'Fùjìn yǒu chāoshì ma?', 'Gần đây có siêu thị không?'],
    ['附近有没有超市都可以。', 'Fùjìn yǒu méiyǒu chāoshì dōu kěyǐ.', 'Gần đó có siêu thị hay không đều được.']),
  air: yesNo('Điều hòa', ['rent'], 1,
    [['有空调', 'yǒu kōngtiáo', 'có điều hòa']],
    [['没有空调', 'méiyǒu kōngtiáo', 'không có điều hòa']],
    ['房间里有空调吗？', 'Fángjiān lǐ yǒu kōngtiáo ma?', 'Trong phòng có điều hòa không?'],
    ['有没有空调都可以。', 'Yǒu méiyǒu kōngtiáo dōu kěyǐ.', 'Có điều hòa hay không đều được.']),
  washer: yesNo('Máy giặt', ['rent'], 1,
    [['有洗衣机', 'yǒu xǐyījī', 'có máy giặt']],
    [['没有洗衣机', 'méiyǒu xǐyījī', 'không có máy giặt']],
    ['有洗衣机吗？', 'Yǒu xǐyījī ma?', 'Có máy giặt không?'],
    ['有没有洗衣机都可以。', 'Yǒu méiyǒu xǐyījī dōu kěyǐ.', 'Có máy giặt hay không đều được.']),
  furn: yesNo('Đồ đạc', ['rent'], 2,
    [['有家具', 'yǒu jiājù', 'có sẵn đồ đạc'], ['家具齐全', 'jiājù qíquán', 'đầy đủ nội thất', 3]],
    [['没有家具', 'méiyǒu jiājù', 'không có đồ đạc']],
    ['房子里有家具吗？', 'Fángzi lǐ yǒu jiājù ma?', 'Trong nhà có đồ đạc không?'],
    ['有没有家具都没关系。', 'Yǒu méiyǒu jiājù dōu méi guānxi.', 'Có đồ đạc hay không đều được.']),
  balcony: yesNo('Ban công', HOME, 2,
    [['有阳台', 'yǒu yángtái', 'có ban công'], ['带一个大阳台', 'dài yí ge dà yángtái', 'kèm một ban công lớn']],
    [['没有阳台', 'méiyǒu yángtái', 'không có ban công']],
    ['有阳台吗？', 'Yǒu yángtái ma?', 'Có ban công không?'],
    ['有没有阳台都可以。', 'Yǒu méiyǒu yángtái dōu kěyǐ.', 'Có ban công hay không đều được.']),
  parking: yesNo('Chỗ đậu xe', ALL, 2,
    [['有停车位', 'yǒu tíngchēwèi', 'có chỗ đậu xe']],
    [['没有停车位', 'méiyǒu tíngchēwèi', 'không có chỗ đậu xe']],
    ['停车方便吗？', 'Tíngchē fāngbiàn ma?', 'Đậu xe có tiện không?'],
    ['有没有停车位都没关系。', 'Yǒu méiyǒu tíngchēwèi dōu méi guānxi.', 'Có chỗ đậu xe hay không đều được.']),
  school: yesNo('Trường học', HOME, 2,
    [['旁边就有小学', 'pángbiān jiù yǒu xiǎoxué', 'ngay bên cạnh có trường tiểu học']],
    [['附近没有学校', 'fùjìn méiyǒu xuéxiào', 'gần đây không có trường học']],
    ['附近有小学吗？', 'Fùjìn yǒu xiǎoxué ma?', 'Gần đây có trường tiểu học không?'],
    ['附近有没有学校都可以。', 'Fùjìn yǒu méiyǒu xuéxiào dōu kěyǐ.', 'Gần đó có trường học hay không đều được.']),
  quiet: yesNo('Yên tĩnh', HOME, 2,
    [['小区很安静', 'xiǎoqū hěn ānjìng', 'khu nhà rất yên tĩnh']],
    [['旁边是大马路，有点儿吵', 'pángbiān shì dà mǎlù, yǒudiǎnr chǎo', 'bên cạnh là đường lớn, hơi ồn']],
    ['住在那里吵不吵？', 'Zhù zài nàlǐ chǎo bu chǎo?', 'Ở đó có ồn không?']),
  view: oneOf('Tầm nhìn', HOME, 3, {
    river: [['能看到黄浦江', 'néng kàndào Huángpǔ Jiāng', 'nhìn thấy sông Hoàng Phố'], ['一线江景', 'yíxiàn jiāngjǐng', 'view sông trực diện', 4]],
    park: [['窗外是公园', 'chuāng wài shì gōngyuán', 'ngoài cửa sổ là công viên']],
    none: [['窗外是别的楼', 'chuāng wài shì bié de lóu', 'ngoài cửa sổ là tòa nhà khác']]
  }, ['从窗户能看到什么？', 'Cóng chuānghu néng kàndào shénme?', 'Từ cửa sổ nhìn thấy gì?']),
  movein: oneOf('Ngày vào ở', ['rent'], 3, {
    now: [['随时可以入住', 'suíshí kěyǐ rùzhù', 'vào ở lúc nào cũng được'], ['今天就能搬进去', 'jīntiān jiù néng bān jìnqù', 'dọn vào ngay hôm nay được']],
    later: [['下个月才能入住', 'xià ge yuè cái néng rùzhù', 'tháng sau mới vào ở được']]
  }, ['什么时候可以入住？', 'Shénme shíhou kěyǐ rùzhù?', 'Khi nào vào ở được?']),
  deposit: oneOf('Cọc và kỳ trả', ['rent'], 3, {
    one: [['押一付一', 'yā yī fù yī', 'cọc 1 tháng, trả từng tháng']],
    three: [['押一付三', 'yā yī fù sān', 'cọc 1 tháng, trả 3 tháng một lần']],
    two: [['押二付三', "yā èr fù sān", 'cọc 2 tháng, trả 3 tháng một lần']]
  }, ['押金和房租怎么付？', 'Yājīn hé fángzū zěnme fù?', 'Tiền cọc và tiền thuê trả thế nào?'], ['怎么付房租都行。', 'Zěnme fù fángzū dōu xíng.', 'Trả tiền thuê kiểu nào cũng được.']),
  lease: oneOf('Thời hạn thuê', ['rent'], 3, {
    short: [['可以短租', 'kěyǐ duǎnzū', 'cho thuê ngắn hạn']],
    year: [['一年起租', 'yì nián qǐ zū', 'thuê tối thiểu 1 năm']]
  }, ['最短要租多久？', 'Zuì duǎn yào zū duō jiǔ?', 'Phải thuê tối thiểu bao lâu?']),
  share: oneOf('Hình thức thuê', ['rent'], 3, {
    whole: [['整租', 'zhěngzū', 'thuê nguyên căn']],
    share: [['合租', 'hézū', 'ở ghép với người khác']]
  }, ['是整租还是合租？', 'Shì zhěngzū háishi hézū?', 'Thuê nguyên căn hay ở ghép?']),
  decor: oneOf('Hoàn thiện', BUY, 3, {
    fine: [['精装修', 'jīngzhuāngxiū', 'hoàn thiện cao cấp']],
    simple: [['简单装修', 'jiǎndān zhuāngxiū', 'hoàn thiện cơ bản']],
    bare: [['毛坯房', 'máopīfáng', 'nhà thô']]
  }, ['装修怎么样？', 'Zhuāngxiū zěnmeyàng?', 'Nhà hoàn thiện thế nào?'], ['装修好不好都没关系。', 'Zhuāngxiū hǎo bu hǎo dōu méi guānxi.', 'Hoàn thiện đẹp hay không đều được.']),
  ready: oneOf('Bàn giao', ['new'], 3, {
    now: [['现房，马上能交房', 'xiànfáng, mǎshàng néng jiāofáng', 'nhà có sẵn, bàn giao ngay']],
    later: [['期房，后年交房', 'qīfáng, hòunián jiāofáng', 'nhà hình thành trong tương lai, năm sau nữa bàn giao']]
  }, ['什么时候交房？', 'Shénme shíhou jiāofáng?', 'Khi nào bàn giao nhà?']),
  food: yesNo('Ngành ăn uống', ['shop'], 3,
    [['可以做餐饮', 'kěyǐ zuò cānyǐn', 'được kinh doanh ăn uống']],
    [['不可以做餐饮', 'bù kěyǐ zuò cānyǐn', 'không được kinh doanh ăn uống']],
    ['可以开饭馆吗？', 'Kěyǐ kāi fànguǎn ma?', 'Mở quán ăn được không?']),
  street: yesNo('Mặt tiền', ['shop'], 3,
    [['临街，门口人很多', 'línjiē, ménkǒu rén hěn duō', 'mặt phố, trước cửa đông người'], ['临街商铺', 'línjiē shāngpù', 'mặt bằng mặt phố']],
    [['不临街，在大楼里面', 'bù línjiē, zài dàlóu lǐmiàn', 'không ở mặt phố, nằm trong tòa nhà']],
    ['商铺临街吗？', 'Shāngpù línjiē ma?', 'Mặt bằng có ở mặt phố không?']),
  fee: yesNo('Phí sang nhượng', ['shop'], 3,
    [['有转让费', 'yǒu zhuǎnràngfèi', 'có phí sang nhượng']],
    [['没有转让费', 'méiyǒu zhuǎnràngfèi', 'không có phí sang nhượng']],
    ['要付转让费吗？', 'Yào fù zhuǎnràngfèi ma?', 'Có phải trả phí sang nhượng không?']),
  gas: yesNo('Ga đốt', ['shop'], 3,
    [['已通燃气', 'yǐ tōng ránqì', 'đã có đường ga']],
    [['没通燃气', 'méi tōng ránqì', 'chưa có đường ga']],
    ['有燃气吗？', 'Yǒu ránqì ma?', 'Có ga đốt không?']),
  quota: yesNo('Suất học', ['used'], 4,
    [['学位没有被占用', 'xuéwèi méiyǒu bèi zhànyòng', 'suất học theo nhà còn trống']],
    [['学位已经被占用', 'xuéwèi yǐjīng bèi zhànyòng', 'suất học theo nhà đã bị dùng']],
    ['学位还在吗？', 'Xuéwèi hái zài ma?', 'Suất học theo nhà còn không?']),
  tax: oneOf('Thuế', ['used'], 4, {
    five: [['满五唯一', 'mǎn wǔ wéiyī', 'sổ đủ 5 năm và là nhà duy nhất của chủ']],
    two: [['满两年，不是唯一住房', 'mǎn liǎng nián, bú shì wéiyī zhùfáng', 'sổ đủ 2 năm (chưa đủ 5), không phải nhà duy nhất của chủ']],
    under: [['未满两年', 'wèi mǎn liǎng nián', 'sổ chưa đủ 2 năm']]
  }, ['房产证满几年了？', 'Fángchǎnzhèng mǎn jǐ nián le?', 'Sổ nhà được mấy năm rồi?']),
  mortgage: oneOf('Thế chấp', ['used'], 4, {
    clear: [['没有抵押，产权清晰', 'méiyǒu dǐyā, chǎnquán qīngxī', 'không thế chấp, quyền sở hữu rõ ràng']],
    debt: [['目前还有抵押', 'mùqián hái yǒu dǐyā', 'hiện vẫn đang thế chấp']]
  }, ['房子有抵押吗？', 'Fángzi yǒu dǐyā ma?', 'Nhà có đang thế chấp không?']),
  tenant: oneOf('Khách thuê sẵn', ['used'], 4, {
    yes: [['带租约出售', 'dài zūyuē chūshòu', 'bán kèm hợp đồng thuê (đang có khách thuê)']],
    no: [['目前空置', 'mùqián kōngzhì', 'hiện đang để trống']]
  }, ['现在有人住吗？', 'Xiànzài yǒu rén zhù ma?', 'Hiện có người ở không?']),
  service: {
    label: 'Phí quản lý', kinds: BUY, tier: 4,
    say: (h, _, N) => { const n = N.num(h.service); return [[`物业费每月每平米${n.h}元`, `wùyèfèi měi yuè měi píngmǐ ${n.p} yuán`, `phí quản lý ${n.v} tệ/m² mỗi tháng`]] },
    ask: ['物业费贵吗？', 'Wùyèfèi guì ma?', 'Phí quản lý có đắt không?'],
    free: ['物业费多少都行。', 'Wùyèfèi duōshao dōu xíng.', 'Phí quản lý bao nhiêu cũng được.']
  },
  ratio: {
    label: 'Tỷ lệ diện tích sử dụng', kinds: ['new'], tier: 4,
    say: (h, _, N) => { const n = N.num(h.ratio); return [[`得房率${n.h}%`, `défánglǜ bǎi fēn zhī ${n.p}`, `tỷ lệ diện tích sử dụng riêng ${n.v}%`]] },
    ask: ['得房率高不高？', 'Défánglǜ gāo bu gāo?', 'Tỷ lệ diện tích sử dụng riêng có cao không?']
  }
}

// Yeu cau cua khach. test tra ve true (dat), false (khong dat) hoac null (con cai duoc): bo sinh de
// KHONG dung nha nao ra null, de nguoi choi khong bao gio thua oan vi cau chu mo ho.
// pick lay tham so tu can nha dung; tra ve null la can do khong hop cau nay.
const flag = (attr, tier, phrases, want = true, kinds = null) => ({ attr, tier, kinds, test: (h) => h[attr] === want, say: () => phrases })
const among = (attr, tier, phrases, ok, bad, extra = {}) => ({ attr, tier, test: (h) => (ok.includes(h[attr]) ? true : bad.includes(h[attr]) ? false : null), say: () => phrases, ...extra })
const upTo = (value, max) => (value <= max ? true : value >= max * 1.04 ? false : null)

export const REQUESTS = [
  { attr: 'district', tier: 1, kinds: HOME, pick: (h) => h.district, test: (h, d) => h.district === d, say: (d) => {
    const n = nameOf(d)
    return [
      [`我在${n[0]}上班，想住在${n[0]}区。`, `Wǒ zài ${n[1]} shàngbān, xiǎng zhù zài ${n[1]} Qū.`, `Tôi làm ở ${n[2]}, muốn ở quận ${n[2]}.`],
      [`我只要${n[0]}区的。`, `Wǒ zhǐ yào ${n[1]} Qū de.`, `Tôi chỉ lấy ở quận ${n[2]}.`]
    ]
  } },
  { attr: 'district', tier: 3, kinds: ['shop'], pick: (h) => h.district, test: (h, d) => h.district === d, say: (d) => {
    const n = nameOf(d)
    return [[`我的客人都在${n[0]}，店要开在${n[0]}区。`, `Wǒ de kèrén dōu zài ${n[1]}, diàn yào kāi zài ${n[1]} Qū.`, `Khách của tôi đều ở ${n[2]}, tiệm phải mở ở quận ${n[2]}.`]]
  } },
  { attr: 'district', tier: 2, pick: (h, r) => r.pick(DISTRICTS.filter((d) => d.key !== h.district)).key, test: (h, d) => h.district !== d, say: (d) => {
    const n = nameOf(d)
    return [[`${n[0]}区我不考虑。`, `${n[1]} Qū wǒ bù kǎolǜ.`, `Quận ${n[2]} thì tôi không xét.`, 3], [`我不想去${n[0]}区。`, `Wǒ bù xiǎng qù ${n[1]} Qū.`, `Tôi không muốn đến quận ${n[2]}.`]]
  } },
  { attr: 'rooms', tier: 1, pick: (h) => h.rooms, test: (h, n) => h.rooms === n, say: (n, N) => {
    const r = N.room(n)
    const c = N.count(n)
    return [[`我要${c.h}个房间。`, `Wǒ yào ${c.p} ge fángjiān.`, `Tôi cần ${c.v} phòng ngủ.`, 1, 2], [`我想找${r.h}的。`, `Wǒ xiǎng zhǎo ${r.p} de.`, `Tôi muốn tìm căn ${r.v}.`]]
  } },
  { attr: 'rooms', tier: 2, pick: (h, r) => (h.rooms > 1 ? r.int(2, h.rooms) : null), test: (h, n) => h.rooms >= n, say: (n, N) => {
    const c = N.count(n)
    return [[`至少要${c.h}个房间。`, `Zhìshǎo yào ${c.p} ge fángjiān.`, `Cần ít nhất ${c.v} phòng ngủ.`]]
  } },
  { attr: 'rooms', tier: 2, test: (h) => h.rooms >= 3, say: () => [['我们夫妻有两个孩子，孩子要一人一个房间。', 'Wǒmen fūqī yǒu liǎng ge háizi, háizi yào yì rén yí ge fángjiān.', 'Vợ chồng tôi có hai con, mỗi bé cần một phòng riêng (vậy là cần ít nhất 3 phòng ngủ).']] },
  { attr: 'price', tier: 1, kinds: ['rent', 'shop'], pick: (h, r) => r.roundUp(h.price), test: (h, m) => upTo(h.price, m), say: (m, N) => {
    const n = N.talk(m)
    return [
      [`每个月不要超过${n.h}块。`, `Měi ge yuè búyào chāoguò ${n.p} kuài.`, `Mỗi tháng đừng quá ${n.v} tệ.`],
      [`我一个月最多付${n.h}块。`, `Wǒ yí ge yuè zuì duō fù ${n.p} kuài.`, `Một tháng tôi trả nhiều nhất ${n.v} tệ.`],
      [`房租预算在${n.h}块以内。`, `Fángzū yùsuàn zài ${n.p} kuài yǐnèi.`, `Ngân sách tiền thuê trong khoảng ${n.v} tệ trở xuống.`, 4]
    ]
  } },
  { attr: 'price', tier: 1, kinds: BUY, pick: (h, r) => r.roundUp(h.price), test: (h, m) => upTo(h.price, m), say: (m, N) => {
    const n = N.wan(m, true)
    return [
      [`总价不要超过${n.h}。`, `Zǒngjià búyào chāoguò ${n.p}.`, `Tổng giá đừng quá ${n.v}.`],
      [`我最多能花${n.h}。`, `Wǒ zuì duō néng huā ${n.p}.`, `Tôi chi được nhiều nhất ${n.v}.`],
      [`我的预算在${n.h}以内。`, `Wǒ de yùsuàn zài ${n.p} yǐnèi.`, `Ngân sách của tôi từ ${n.v} trở xuống.`, 4]
    ]
  } },
  { attr: 'price', tier: 4, kinds: BUY, pick: (h, r) => r.roundUp(h.price * 0.3), test: (h, m) => upTo(h.price * 0.3, m), why: (h, m, N) => `Trả trước 30% của ${N.wan(h.price).v} là ${N.wan(Math.round(h.price * 0.3)).v}.`, say: (m, N) => {
    const n = N.wan(m)
    return [[`首付按三成算，我最多拿得出${n.h}。`, `Shǒufù àn sān chéng suàn, wǒ zuì duō ná de chū ${n.p}.`, `Tính trả trước 30%, tôi lo được nhiều nhất ${n.v}.`]]
  } },
  { attr: 'price', tier: 4, kinds: BUY, needs: ['size'], pick: (h) => Math.ceil(h.price / h.size), test: (h, m) => upTo(h.price / h.size, m), why: (h, m, N) => `${N.wan(h.price).h} ÷ ${h.size}㎡ ≈ ${(h.price / h.size).toFixed(1).replace('.', ',')}万/㎡.`, say: (m, N) => {
    const n = N.wan(m)
    return [[`单价不要超过每平米${n.h}。`, `Dānjià búyào chāoguò měi píngmǐ ${n.p}.`, `Đơn giá đừng quá ${n.v} mỗi m².`]]
  } },
  { attr: 'size', tier: 2, pick: (h) => Math.floor((h.size - 1) / 10) * 10, test: (h, m) => (h.size > m ? true : h.size < m * 0.95 ? false : null), say: (m, N) => {
    const n = N.talk(m)
    return [[`面积要${n.h}平米以上。`, `Miànjī yào ${n.p} píngmǐ yǐshàng.`, `Diện tích phải từ ${n.v} m² trở lên.`], [`我要大一点的，至少${n.h}平米。`, `Wǒ yào dà yìdiǎn de, zhìshǎo ${n.p} píngmǐ.`, `Tôi cần rộng một chút, ít nhất ${n.v} m².`]]
  } },
  { attr: 'size', tier: 3, pick: (h) => (h.size < 120 ? Math.ceil((h.size + 1) / 10) * 10 : null), test: (h, m) => upTo(h.size, m), say: (m, N) => {
    const n = N.talk(m)
    return [[`不用太大，${n.h}平米以内就行。`, `Búyòng tài dà, ${n.p} píngmǐ yǐnèi jiù xíng.`, `Không cần rộng quá, trong ${n.v} m² là được.`]]
  } },
  { attr: 'floor', tier: 1, pick: (h, r) => { const list = [5, 8, 10, 15, 20].filter((n) => n < h.floor); return list.length ? r.pick(list) : null }, test: (h, n) => (h.floor === n ? null : h.floor > n), say: (n, N) => {
    const f = N.talk(n)
    return [[`我想住${f.h}楼以上。`, `Wǒ xiǎng zhù ${f.p} lóu yǐshàng.`, `Tôi muốn ở từ tầng ${f.v} trở lên.`], [`我喜欢住得高，要${f.h}楼以上。`, `Wǒ xǐhuan zhù de gāo, yào ${f.p} lóu yǐshàng.`, `Tôi thích ở cao, cần từ tầng ${f.v} trở lên.`]]
  } },
  { attr: 'floor', tier: 1, pick: (h, r) => { const list = [5, 6, 8, 10].filter((n) => n > h.floor); return list.length ? r.pick(list) : null }, test: (h, n) => (h.floor === n ? null : h.floor < n), say: (n, N) => {
    const f = N.talk(n)
    return [[`我怕高，要${f.h}楼以下。`, `Wǒ pà gāo, yào ${f.p} lóu yǐxià.`, `Tôi sợ độ cao, cần dưới tầng ${f.v}.`], [`不要太高，${f.h}楼以下就好。`, `Búyào tài gāo, ${f.p} lóu yǐxià jiù hǎo.`, `Đừng cao quá, dưới tầng ${f.v} là được.`]]
  } },
  { attr: 'floor', tier: 1, test: (h) => h.floor > 1, say: () => [['我不要一楼。', 'Wǒ búyào yī lóu.', 'Tôi không lấy tầng 1.'], ['不要一楼，蚊子太多了。', 'Búyào yī lóu, wénzi tài duō le.', 'Đừng tầng 1, nhiều muỗi lắm.', 2]] },
  flag('lift', 1, [['要有电梯。', 'Yào yǒu diàntī.', 'Phải có thang máy.'], ['我不喜欢走楼梯，要有电梯。', 'Wǒ bù xǐhuan zǒu lóutī, yào yǒu diàntī.', 'Tôi không thích đi thang bộ, phải có thang máy.']]),
  { attr: 'lift', tier: 2, needs: ['floor'], test: (h) => (h.lift ? true : h.floor >= 3 ? false : null), say: () => [['我奶奶的腿不好，不能爬楼梯。', 'Wǒ nǎinai de tuǐ bù hǎo, bù néng pá lóutī.', 'Bà tôi chân yếu, không leo cầu thang được (cần thang máy).']] },
  among('facing', 1, [['我要朝南的房子。', 'Wǒ yào cháo nán de fángzi.', 'Tôi cần nhà hướng Nam.'], ['我喜欢太阳，要朝南的。', 'Wǒ xǐhuan tàiyáng, yào cháo nán de.', 'Tôi thích nắng, cần hướng Nam.']], ['south', 'both'], ['north', 'east', 'west']),
  among('facing', 1, [['不要朝北的，冬天太冷了。', 'Búyào cháo běi de, dōngtiān tài lěng le.', 'Đừng hướng Bắc, mùa đông lạnh lắm.']], ['south', 'east', 'west'], ['north']),
  among('facing', 3, [['我想每天在窗边看日出。', 'Wǒ xiǎng měi tiān zài chuāng biān kàn rìchū.', 'Tôi muốn mỗi ngày ngắm mặt trời mọc bên cửa sổ (hướng Đông).']], ['east'], ['north', 'west']),
  among('facing', 3, [['下班回家，我想在窗边看日落。', 'Xiàbān huí jiā, wǒ xiǎng zài chuāng biān kàn rìluò.', 'Tan làm về, tôi muốn ngắm mặt trời lặn bên cửa sổ (hướng Tây).']], ['west'], ['north', 'east']),
  among('facing', 4, [['夏天最怕西晒，朝西的不要。', 'Xiàtiān zuì pà xīshài, cháo xī de búyào.', 'Mùa hè sợ nhất nắng chiều hắt vào, hướng Tây thì không lấy.']], ['south', 'both', 'north', 'east'], ['west']),
  { attr: 'metro', tier: 1, kinds: HOME, test: (h) => (h.metro <= 8 ? true : h.metro >= 20 ? false : null), say: () => [['我每天坐地铁上班，地铁站要近。', 'Wǒ měi tiān zuò dìtiě shàngbān, dìtiězhàn yào jìn.', 'Ngày nào tôi cũng đi tàu điện ngầm đi làm, ga phải gần.'], ['我没有车，要离地铁站近一点。', 'Wǒ méiyǒu chē, yào lí dìtiězhàn jìn yìdiǎn.', 'Tôi không có xe, cần gần ga tàu điện ngầm một chút.']] },
  { attr: 'metro', tier: 3, kinds: ['shop'], test: (h) => (h.metro <= 8 ? true : h.metro >= 20 ? false : null), say: () => [['客人都坐地铁来，要离地铁站近一点。', 'Kèrén dōu zuò dìtiě lái, yào lí dìtiězhàn jìn yìdiǎn.', 'Khách đều đi tàu điện ngầm tới, cần gần ga một chút.']] },
  { attr: 'metro', tier: 2, pick: (h, r) => { const list = [5, 10, 15].filter((n) => n > h.metro); return list.length ? r.pick(list) : null }, test: (h, n) => (h.metro < n ? true : h.metro > n * 1.4 ? false : null), say: (n, N) => {
    const m = N.talk(n)
    return [[`走路到地铁站不要超过${m.h}分钟。`, `Zǒulù dào dìtiězhàn búyào chāoguò ${m.p} fēnzhōng.`, `Đi bộ ra ga tàu điện ngầm đừng quá ${m.v} phút.`]]
  } },
  flag('pet', 1, [['我有一只小狗。', 'Wǒ yǒu yì zhī xiǎo gǒu.', 'Tôi có một chú chó nhỏ (cần nhà cho nuôi).'], ['我的两只猫也要一起住。', 'Wǒ de liǎng zhī māo yě yào yìqǐ zhù.', 'Hai con mèo của tôi cũng ở cùng.']]),
  flag('market', 1, [['我每天都要买菜，楼下要有超市。', 'Wǒ měi tiān dōu yào mǎi cài, lóuxià yào yǒu chāoshì.', 'Ngày nào tôi cũng đi chợ, dưới nhà phải có siêu thị.'], ['我想下楼就能买东西。', 'Wǒ xiǎng xià lóu jiù néng mǎi dōngxi.', 'Tôi muốn xuống lầu là mua được đồ.']]),
  flag('air', 1, [['夏天太热了，要有空调。', 'Xiàtiān tài rè le, yào yǒu kōngtiáo.', 'Mùa hè nóng quá, phải có điều hòa.'], ['我很怕热，没有空调不行。', 'Wǒ hěn pà rè, méiyǒu kōngtiáo bùxíng.', 'Tôi rất sợ nóng, không có điều hòa là không được.']]),
  flag('washer', 1, [['我不想用手洗衣服。', 'Wǒ bù xiǎng yòng shǒu xǐ yīfu.', 'Tôi không muốn giặt đồ bằng tay (cần máy giặt).'], ['要有洗衣机。', 'Yào yǒu xǐyījī.', 'Phải có máy giặt.']]),
  flag('furn', 2, [['我什么家具都没有，也不想买。', 'Wǒ shénme jiājù dōu méiyǒu, yě bù xiǎng mǎi.', 'Tôi chẳng có đồ đạc gì, cũng không muốn mua (cần có sẵn).'], ['房子里要有家具。', 'Fángzi lǐ yào yǒu jiājù.', 'Trong nhà phải có đồ đạc.']]),
  flag('furn', 3, [['我要搬自己的家具来，房子要空的。', 'Wǒ yào bān zìjǐ de jiājù lái, fángzi yào kōng de.', 'Tôi sẽ chuyển đồ đạc của mình tới, nhà phải trống.']], false),
  flag('balcony', 2, [['我喜欢种花，要有阳台。', 'Wǒ xǐhuan zhòng huā, yào yǒu yángtái.', 'Tôi thích trồng hoa, phải có ban công.'], ['周末我想在自己的阳台上喝茶。', 'Zhōumò wǒ xiǎng zài zìjǐ de yángtái shang hē chá.', 'Cuối tuần tôi muốn uống trà ở ban công nhà mình.']]),
  flag('parking', 2, [['我每天开车上班，要有地方停车。', 'Wǒ měi tiān kāichē shàngbān, yào yǒu dìfang tíngchē.', 'Ngày nào tôi cũng lái xe đi làm, phải có chỗ đậu xe.']], true, HOME),
  flag('parking', 3, [['客人会开车来，停车要方便。', 'Kèrén huì kāichē lái, tíngchē yào fāngbiàn.', 'Khách sẽ lái xe tới, đậu xe phải tiện (cần có chỗ đậu).']], true, ['shop']),
  flag('school', 2, [['我女儿明年上小学，学校要近。', "Wǒ nǚ'ér míngnián shàng xiǎoxué, xuéxiào yào jìn.", 'Con gái tôi sang năm vào tiểu học, trường phải gần.'], ['我想让儿子走路去上学。', 'Wǒ xiǎng ràng érzi zǒulù qù shàngxué.', 'Tôi muốn con trai đi bộ đến trường.']]),
  flag('quiet', 2, [['我怕吵，要安静的地方。', 'Wǒ pà chǎo, yào ānjìng de dìfang.', 'Tôi sợ ồn, cần chỗ yên tĩnh.'], ['我睡觉很轻，一点儿声音都不行。', 'Wǒ shuìjiào hěn qīng, yìdiǎnr shēngyīn dōu bùxíng.', 'Tôi ngủ rất tỉnh, một chút tiếng động cũng không được.', 3]]),
  among('view', 3, [['我想天天看黄浦江。', 'Wǒ xiǎng tiāntiān kàn Huángpǔ Jiāng.', 'Tôi muốn ngày nào cũng ngắm sông Hoàng Phố.'], ['晚上要能看到江上的船。', 'Wǎnshang yào néng kàndào jiāng shang de chuán.', 'Buổi tối phải nhìn thấy thuyền trên sông.']], ['river'], ['park', 'none']),
  among('view', 3, [['我想打开窗户就看到很多树。', 'Wǒ xiǎng dǎkāi chuānghu jiù kàndào hěn duō shù.', 'Tôi muốn mở cửa sổ là thấy thật nhiều cây.']], ['park'], ['none']),
  among('movein', 3, [['我这个周末就要搬家。', 'Wǒ zhège zhōumò jiù yào bānjiā.', 'Cuối tuần này tôi phải chuyển nhà rồi.'], ['我现在住酒店，想马上搬进去。', 'Wǒ xiànzài zhù jiǔdiàn, xiǎng mǎshàng bān jìnqù.', 'Tôi đang ở khách sạn, muốn dọn vào ngay.']], ['now'], ['later']),
  among('deposit', 3, [['我想一个月付一次房租。', 'Wǒ xiǎng yí ge yuè fù yí cì fángzū.', 'Tôi muốn mỗi tháng trả tiền thuê một lần.'], ['我刚工作，一次付三个月太多了。', 'Wǒ gāng gōngzuò, yí cì fù sān ge yuè tài duō le.', 'Tôi mới đi làm, trả một lần ba tháng nhiều quá.']], ['one'], ['three', 'two']),
  among('deposit', 3, [['押金最多付一个月的。', 'Yājīn zuì duō fù yí ge yuè de.', 'Tiền cọc tôi trả nhiều nhất một tháng.']], ['one', 'three'], ['two']),
  among('lease', 3, [['我只在上海住三个月。', 'Wǒ zhǐ zài Shànghǎi zhù sān ge yuè.', 'Tôi chỉ ở Thượng Hải ba tháng.'], ['公司让我来上海工作半年。', 'Gōngsī ràng wǒ lái Shànghǎi gōngzuò bàn nián.', 'Công ty cử tôi đến Thượng Hải làm nửa năm.']], ['short'], ['year']),
  among('share', 3, [['我不想跟别人一起住。', 'Wǒ bù xiǎng gēn biérén yìqǐ zhù.', 'Tôi không muốn ở chung với người khác.']], ['whole'], ['share']),
  among('decor', 3, [['我不想装修，要拎包入住。', 'Wǒ bù xiǎng zhuāngxiū, yào līnbāo rùzhù.', 'Tôi không muốn sửa sang, cần xách vali vào ở ngay.']], ['fine'], ['bare']),
  among('decor', 3, [['我想自己设计，要没装修过的。', 'Wǒ xiǎng zìjǐ shèjì, yào méi zhuāngxiū guo de.', 'Tôi muốn tự thiết kế, cần nhà chưa hoàn thiện.'], ['我只要毛坯房，自己慢慢装。', 'Wǒ zhǐ yào máopīfáng, zìjǐ mànmàn zhuāng.', 'Tôi chỉ lấy nhà thô, tự hoàn thiện dần.', 4]], ['bare'], ['fine', 'simple']),
  among('ready', 3, [['我今年就要住进去，不想等。', 'Wǒ jīnnián jiù yào zhù jìnqù, bù xiǎng děng.', 'Năm nay tôi phải vào ở rồi, không muốn đợi.'], ['期房我不放心，只买现房。', 'Qīfáng wǒ bú fàngxīn, zhǐ mǎi xiànfáng.', 'Nhà chưa xây xong tôi không yên tâm, chỉ mua nhà có sẵn.']], ['now'], ['later']),
  flag('food', 3, [['我要开一家火锅店。', 'Wǒ yào kāi yì jiā huǒguōdiàn.', 'Tôi sẽ mở một quán lẩu (phải được làm ăn uống).'], ['我想开面馆。', 'Wǒ xiǎng kāi miànguǎn.', 'Tôi muốn mở quán mì.']]),
  flag('street', 3, [['路过的人要能看见我的店，一定要临街。', 'Lùguò de rén yào néng kànjiàn wǒ de diàn, yídìng yào línjiē.', 'Người đi ngang phải nhìn thấy tiệm của tôi, nhất định phải ở mặt phố.'], ['我的店门要对着马路。', 'Wǒ de diànmén yào duìzhe mǎlù.', 'Cửa tiệm của tôi phải quay ra đường.']]),
  flag('fee', 3, [['我不想付转让费。', 'Wǒ bù xiǎng fù zhuǎnràngfèi.', 'Tôi không muốn trả phí sang nhượng.']], false),
  flag('gas', 3, [['厨房要用火，必须通燃气。', 'Chúfáng yào yòng huǒ, bìxū tōng ránqì.', 'Bếp phải dùng lửa, bắt buộc có đường ga.']]),
  flag('quota', 4, [['孩子明年上学，学位不能被占用。', 'Háizi míngnián shàngxué, xuéwèi bù néng bèi zhànyòng.', 'Con tôi sang năm đi học, suất học theo nhà phải còn trống.']]),
  among('tax', 4, [['我只看满五唯一的，能省个人所得税。', 'Wǒ zhǐ kàn mǎn wǔ wéiyī de, néng shěng gèrén suǒdéshuì.', 'Tôi chỉ xem nhà “đủ 5 năm và duy nhất”, để khỏi thuế thu nhập cá nhân.']], ['five'], ['two', 'under']),
  among('tax', 4, [['我不想交增值税，要满两年的。', 'Wǒ bù xiǎng jiāo zēngzhíshuì, yào mǎn liǎng nián de.', 'Tôi không muốn đóng thuế giá trị gia tăng, cần nhà sổ đủ 2 năm.']], ['five', 'two'], ['under']),
  among('mortgage', 4, [['有抵押的房子我不考虑。', 'Yǒu dǐyā de fángzi wǒ bù kǎolǜ.', 'Nhà đang thế chấp tôi không xét.'], ['产权一定要清楚，不能有抵押。', 'Chǎnquán yídìng yào qīngchu, bù néng yǒu dǐyā.', 'Quyền sở hữu phải rõ ràng, không được đang thế chấp.']], ['clear'], ['debt']),
  among('tenant', 4, [['我买来投资，要已经有租客的。', 'Wǒ mǎi lái tóuzī, yào yǐjīng yǒu zūkè de.', 'Tôi mua để đầu tư, cần nhà đã có khách thuê.']], ['yes'], ['no']),
  among('tenant', 4, [['我买来自己住，里面不能有租客。', 'Wǒ mǎi lái zìjǐ zhù, lǐmiàn bù néng yǒu zūkè.', 'Tôi mua để tự ở, bên trong không được có khách thuê.']], ['no'], ['yes']),
  { attr: 'service', tier: 4, pick: (h, r) => h.service + r.int(0, 1), test: (h, n) => h.service <= n, say: (n, N) => {
    const f = N.num(n)
    return [[`物业费每平米不要超过${f.h}元。`, `Wùyèfèi měi píngmǐ búyào chāoguò ${f.p} yuán.`, `Phí quản lý mỗi m² đừng quá ${f.v} tệ.`]]
  } },
  { attr: 'ratio', tier: 4, pick: (h) => (h.ratio > 80 ? 80 : 75), test: (h, n) => (h.ratio === n ? null : h.ratio > n), say: (n, N) => {
    const f = N.num(n)
    return [[`公摊不能太大，得房率要${f.h}%以上。`, `Gōngtān bù néng tài dà, défánglǜ yào bǎi fēn zhī ${f.p} yǐshàng.`, `Diện tích chung đừng lớn quá, tỷ lệ diện tích sử dụng riêng phải trên ${f.v}%.`]]
  } }
]

export const HELLOS = [
  ['你好！', 'Nǐ hǎo!', 'Xin chào!'],
  ['您好，请帮帮我。', 'Nín hǎo, qǐng bāngbang wǒ.', 'Xin chào, giúp tôi với.'],
  ['老板，在吗？', 'Lǎobǎn, zài ma?', 'Ông chủ có đó không?']
]
export const HAPPY = [
  ['太好了，就是它！', 'Tài hǎo le, jiù shì tā!', 'Tuyệt quá, chính là nó!'],
  ['这套我很喜欢！', 'Zhè tào wǒ hěn xǐhuan!', 'Căn này tôi rất thích!'],
  ['你真懂我！', 'Nǐ zhēn dǒng wǒ!', 'Bạn hiểu ý tôi thật!'],
  ['非常满意，谢谢你！', 'Fēicháng mǎnyì, xièxie nǐ!', 'Rất hài lòng, cảm ơn bạn!']
]
export const UNHAPPY = [
  ['嗯……这套不太合适。', 'Ńg... zhè tào bú tài héshì.', 'Ừm... căn này không hợp lắm.'],
  ['不是这样的房子。', 'Bú shì zhèyàng de fángzi.', 'Không phải kiểu nhà này.']
]

export const CLIENTS = [
  ['🐱', '猫小姐', 'Māo xiǎojiě', 'Cô Mèo'], ['🐶', '狗先生', 'Gǒu xiānsheng', 'Anh Chó'], ['🐰', '兔小姐', 'Tù xiǎojiě', 'Cô Thỏ'],
  ['🐻', '熊大叔', 'Xióng dàshū', 'Chú Gấu'], ['🦊', '狐狸小姐', 'Húli xiǎojiě', 'Cô Cáo'], ['🐯', '老虎先生', 'Lǎohǔ xiānsheng', 'Anh Hổ'],
  ['🐮', '牛阿姨', 'Niú āyí', 'Cô Bò'], ['🐷', '猪大哥', 'Zhū dàgē', 'Anh Heo'], ['🐵', '猴子先生', 'Hóuzi xiānsheng', 'Anh Khỉ'],
  ['🐸', '青蛙先生', 'Qīngwā xiānsheng', 'Anh Ếch'], ['🐨', '考拉小姐', 'Kǎolā xiǎojiě', 'Cô Koala'], ['🦁', '狮子先生', 'Shīzi xiānsheng', 'Anh Sư Tử'],
  ['🐧', '企鹅先生', "Qǐ'é xiānsheng", 'Anh Chim Cánh Cụt'], ['🐭', '老鼠小弟', 'Lǎoshǔ xiǎodì', 'Em Chuột']
].map(([emoji, ...name]) => ({ emoji, name }))

// Khach quy: gap bat ngo, nhan hoa hong gap boi va vao so suu tam
export const SPECIALS = [
  { key: 'dragon', emoji: '🐲', name: ['龙老板', 'Lóng lǎobǎn', 'Ông chủ Rồng'], times: 3, line: ['钱不是问题！', 'Qián bú shì wèntí!', 'Tiền không thành vấn đề!'] },
  { key: 'unicorn', emoji: '🦄', name: ['独角兽女士', 'Dújiǎoshòu nǚshì', 'Quý bà Kỳ Lân'], times: 3, line: ['我刚卖了我的公司。', 'Wǒ gāng mài le wǒ de gōngsī.', 'Tôi vừa bán công ty của mình.'] },
  { key: 'whale', emoji: '🐳', name: ['鲸鱼总裁', 'Jīngyú zǒngcái', 'Chủ tịch Cá Voi'], times: 3, line: ['我游了很远才到上海。', 'Wǒ yóu le hěn yuǎn cái dào Shànghǎi.', 'Tôi bơi xa lắm mới tới Thượng Hải.'] },
  { key: 'peacock', emoji: '🦚', name: ['孔雀明星', 'Kǒngquè míngxīng', 'Ngôi sao Công'], times: 2, line: ['请不要告诉别人我来了。', 'Qǐng búyào gàosu biérén wǒ lái le.', 'Xin đừng nói với ai là tôi tới nhé.'] },
  { key: 'owl', emoji: '🦉', name: ['猫头鹰教授', 'Māotóuyīng jiàoshòu', 'Giáo sư Cú Mèo'], times: 2, line: ['我晚上工作，白天睡觉。', 'Wǒ wǎnshang gōngzuò, báitiān shuìjiào.', 'Tôi làm việc ban đêm, ban ngày ngủ.'] },
  { key: 'turtle', emoji: '🐢', name: ['乌龟爷爷', 'Wūguī yéye', 'Ông Rùa'], times: 2, line: ['我今年两百岁了。', 'Wǒ jīnnián liǎngbǎi suì le.', 'Năm nay ông hai trăm tuổi rồi.'] },
  { key: 'flamingo', emoji: '🦩', name: ['火烈鸟设计师', 'Huǒlièniǎo shèjìshī', 'Nhà thiết kế Hồng Hạc'], times: 2, line: ['我什么都喜欢粉色的。', 'Wǒ shénme dōu xǐhuan fěnsè de.', 'Cái gì tôi cũng thích màu hồng.'] },
  { key: 'octopus', emoji: '🐙', name: ['章鱼大厨', 'Zhāngyú dàchú', 'Đầu bếp Bạch Tuộc'], times: 2, line: ['我有八只手，做饭很快。', 'Wǒ yǒu bā zhī shǒu, zuò fàn hěn kuài.', 'Tôi có tám tay, nấu ăn nhanh lắm.'] }
]

// Buoc hai dang tinh huong nghe: dap an dau tien la dung, why giai thich hai cau kia
export const TALKS = [
  { tier: 1, q: ['我现在可以去看房子吗？', 'Wǒ xiànzài kěyǐ qù kàn fángzi ma?', 'Bây giờ tôi đi xem nhà được không?'], a: [['可以，我和你一起去。', 'Kěyǐ, wǒ hé nǐ yìqǐ qù.', 'Được, tôi đi cùng bạn.'], ['我昨天看了电影。', 'Wǒ zuótiān kàn le diànyǐng.', 'Hôm qua tôi xem phim.'], ['房子很忙。', 'Fángzi hěn máng.', 'Căn nhà rất bận.']], why: '看房子 là đi xem nhà, khách đang hỏi “được không”.' },
  { tier: 1, q: ['我找不到你的店，你在哪儿？', 'Wǒ zhǎo bu dào nǐ de diàn, nǐ zài nǎr?', 'Tôi không tìm thấy tiệm của bạn, bạn ở đâu?'], a: [['在地铁站旁边，我出来等你。', 'Zài dìtiězhàn pángbiān, wǒ chūlái děng nǐ.', 'Cạnh ga tàu điện ngầm, tôi ra đợi bạn.'], ['我是上海人。', 'Wǒ shì Shànghǎi rén.', 'Tôi là người Thượng Hải.'], ['我三点去吃饭。', 'Wǒ sān diǎn qù chī fàn.', 'Ba giờ tôi đi ăn.']], why: '在哪儿 hỏi địa điểm nên phải trả lời một nơi chốn.' },
  { tier: 1, q: ['我的朋友也想找房子。', 'Wǒ de péngyou yě xiǎng zhǎo fángzi.', 'Bạn tôi cũng muốn tìm nhà.'], a: [['太好了，请他给我打电话。', 'Tài hǎo le, qǐng tā gěi wǒ dǎ diànhuà.', 'Tốt quá, nhờ bạn ấy gọi cho tôi.'], ['我没有朋友。', 'Wǒ méiyǒu péngyou.', 'Tôi không có bạn.'], ['他的房子很漂亮。', 'Tā de fángzi hěn piàoliang.', 'Nhà của anh ấy rất đẹp.']], why: '也想 là “cũng muốn”. Khách giới thiệu khách là món quà quý nhất của nghề.' },
  { tier: 2, kinds: ['rent'], q: ['水费和电费谁付？', 'Shuǐfèi hé diànfèi shéi fù?', 'Tiền nước, tiền điện ai trả?'], a: [['您自己付，每个月按用多少算。', 'Nín zìjǐ fù, měi ge yuè àn yòng duōshao suàn.', 'Bạn tự trả, mỗi tháng tính theo mức dùng.'], ['水很好喝。', 'Shuǐ hěn hǎohē.', 'Nước rất ngon.'], ['电影票要八十块。', 'Diànyǐngpiào yào bāshí kuài.', 'Vé xem phim 80 tệ.']], why: '水费, 电费 là tiền nước và tiền điện. 谁付 hỏi ai trả.' },
  { tier: 2, q: ['我对这个小区不太了解，晚上安全吗？', 'Wǒ duì zhège xiǎoqū bú tài liǎojiě, wǎnshang ānquán ma?', 'Tôi không rõ khu này lắm, ban đêm có an toàn không?'], a: [['很安全，门口二十四小时有保安。', 'Hěn ānquán, ménkǒu èrshísì xiǎoshí yǒu bǎo\'ān.', 'Rất an toàn, cổng có bảo vệ 24 giờ.'], ['晚上我一般九点睡觉。', 'Wǎnshang wǒ yìbān jiǔ diǎn shuìjiào.', 'Buổi tối tôi thường ngủ lúc 9 giờ.'], ['小区里有很多花。', 'Xiǎoqū lǐ yǒu hěn duō huā.', 'Trong khu có nhiều hoa.']], why: '安全 là an toàn, câu trả lời phải nói đúng chuyện an ninh.' },
  { tier: 2, q: ['我想回家跟妻子商量一下。', 'Wǒ xiǎng huí jiā gēn qīzi shāngliang yíxià.', 'Tôi muốn về bàn với vợ một chút.'], a: [['好的，有问题随时给我打电话。', 'Hǎo de, yǒu wèntí suíshí gěi wǒ dǎ diànhuà.', 'Vâng, có gì cứ gọi tôi bất cứ lúc nào.'], ['不用商量，现在就给钱吧。', 'Búyòng shāngliang, xiànzài jiù gěi qián ba.', 'Khỏi bàn, đưa tiền luôn đi.'], ['您的妻子做什么工作？', 'Nín de qīzi zuò shénme gōngzuò?', 'Vợ anh làm nghề gì?']], why: '商量 là bàn bạc. Tôn trọng khách và giữ liên lạc là cách tốt nhất.' },
  { tier: 3, kinds: ['rent'], q: ['合同到期以后，押金会退给我吗？', 'Hétong dàoqī yǐhòu, yājīn huì tuì gěi wǒ ma?', 'Hết hạn hợp đồng, tiền cọc có trả lại tôi không?'], a: [['房子没有损坏，押金就全部退还。', 'Fángzi méiyǒu sǔnhuài, yājīn jiù quánbù tuìhuán.', 'Nhà không hư hại thì hoàn lại toàn bộ tiền cọc.'], ['押金就是中介费，不退。', 'Yājīn jiù shì zhōngjièfèi, bú tuì.', 'Tiền cọc chính là phí môi giới, không trả.'], ['合同一共有五页。', 'Hétong yígòng yǒu wǔ yè.', 'Hợp đồng có tất cả 5 trang.']], why: '押金 là tiền cọc bảo đảm, khác 中介费 (phí môi giới).' },
  { tier: 3, kinds: ['rent'], q: ['空调坏了，应该找谁修？', 'Kōngtiáo huài le, yīnggāi zhǎo shéi xiū?', 'Điều hòa hỏng thì tìm ai sửa?'], a: [['正常使用坏的，由房东负责维修。', 'Zhèngcháng shǐyòng huài de, yóu fángdōng fùzé wéixiū.', 'Hỏng do dùng bình thường thì chủ nhà chịu trách nhiệm sửa.'], ['坏了就不要用，开窗户吧。', 'Huài le jiù búyào yòng, kāi chuānghu ba.', 'Hỏng thì đừng dùng, mở cửa sổ đi.'], ['空调是白色的。', 'Kōngtiáo shì báisè de.', 'Điều hòa màu trắng.']], why: '由…负责 là “do… chịu trách nhiệm”.' },
  { tier: 3, kinds: ['used', 'new'], q: ['我想贷款买房，要准备什么？', 'Wǒ xiǎng dàikuǎn mǎi fáng, yào zhǔnbèi shénme?', 'Tôi muốn vay mua nhà, cần chuẩn bị gì?'], a: [['身份证、收入证明和银行流水。', 'Shēnfènzhèng, shōurù zhèngmíng hé yínháng liúshuǐ.', 'Căn cước, giấy xác nhận thu nhập và sao kê ngân hàng.'], ['准备一张床和两把椅子。', 'Zhǔnbèi yì zhāng chuáng hé liǎng bǎ yǐzi.', 'Chuẩn bị một cái giường và hai cái ghế.'], ['银行五点关门。', 'Yínháng wǔ diǎn guānmén.', 'Ngân hàng 5 giờ đóng cửa.']], why: '贷款 là vay, ngân hàng cần giấy tờ chứng minh thu nhập.' },
  { tier: 3, q: ['看房要收费吗？', 'Kàn fáng yào shōufèi ma?', 'Xem nhà có mất phí không?'], a: [['看房免费，成交以后才收中介费。', 'Kàn fáng miǎnfèi, chéngjiāo yǐhòu cái shōu zhōngjièfèi.', 'Xem nhà miễn phí, chốt xong mới thu phí môi giới.'], ['房子有三个窗户。', 'Fángzi yǒu sān ge chuānghu.', 'Nhà có ba cửa sổ.'], ['成交以后就免费看。', 'Chéngjiāo yǐhòu jiù miǎnfèi kàn.', 'Chốt xong thì được xem miễn phí.']], why: '成交 là chốt giao dịch. 才 nhấn mạnh “đến lúc đó mới”.' },
  { tier: 4, kinds: ['used'], q: ['我付了定金，又不想买了，怎么办？', 'Wǒ fù le dìngjīn, yòu bù xiǎng mǎi le, zěnme bàn?', 'Tôi đã trả tiền đặt cọc mà lại không muốn mua nữa thì sao?'], a: [['买家违约的话，定金一般不能退。', 'Mǎijiā wéiyuē dehuà, dìngjīn yìbān bù néng tuì.', 'Nếu người mua vi phạm thì tiền đặt cọc thường không được trả lại.'], ['没关系，卖家会双倍还给您。', 'Méi guānxi, màijiā huì shuāngbèi huán gěi nín.', 'Không sao, người bán sẽ trả bạn gấp đôi.'], ['定金随时都可以退。', 'Dìngjīn suíshí dōu kěyǐ tuì.', 'Tiền đặt cọc trả lại lúc nào cũng được.']], why: 'Luật Trung Quốc: người mua bỏ thì mất 定金, người bán bỏ mới phải trả gấp đôi.' },
  { tier: 4, kinds: ['used'], q: ['什么时候房子才算是我的？', 'Shénme shíhou fángzi cái suàn shì wǒ de?', 'Khi nào nhà mới tính là của tôi?'], a: [['办完过户，产权登记到您名下以后。', 'Bàn wán guòhù, chǎnquán dēngjì dào nín míngxià yǐhòu.', 'Sau khi sang tên xong, quyền sở hữu đăng ký dưới tên bạn.'], ['看完房以后就是您的。', 'Kàn wán fáng yǐhòu jiù shì nín de.', 'Xem nhà xong là của bạn.'], ['付了中介费以后就是您的。', 'Fù le zhōngjièfèi yǐhòu jiù shì nín de.', 'Trả phí môi giới xong là của bạn.']], why: '过户 là sang tên. Quyền sở hữu có hiệu lực khi đăng ký, không phải khi trả phí.' },
  { tier: 4, kinds: ['new'], q: ['开发商的五证齐全吗？', 'Kāifāshāng de wǔ zhèng qíquán ma?', 'Chủ đầu tư có đủ “năm loại giấy phép” không?'], a: [['齐全，预售许可证也在这里，您可以看。', 'Qíquán, yùshòu xǔkězhèng yě zài zhèlǐ, nín kěyǐ kàn.', 'Đủ, giấy phép mở bán cũng ở đây, bạn xem được.'], ['先付全款，证件以后再说。', 'Xiān fù quánkuǎn, zhèngjiàn yǐhòu zài shuō.', 'Trả hết tiền trước đi, giấy tờ tính sau.'], ['我有身份证和驾照。', 'Wǒ yǒu shēnfènzhèng hé jiàzhào.', 'Tôi có căn cước và bằng lái.']], why: '五证 là bộ giấy phép của chủ đầu tư, khách cần xem trước khi trả tiền.' },
  { tier: 4, kinds: ['shop'], q: ['合同里有免租期吗？我要装修。', 'Hétong lǐ yǒu miǎnzūqī ma? Wǒ yào zhuāngxiū.', 'Hợp đồng có thời gian miễn tiền thuê không? Tôi phải sửa sang.'], a: [['有，前两个月装修期不收租金。', 'Yǒu, qián liǎng ge yuè zhuāngxiūqī bù shōu zūjīn.', 'Có, hai tháng đầu sửa sang không thu tiền thuê.'], ['没有电梯，请走楼梯。', 'Méiyǒu diàntī, qǐng zǒu lóutī.', 'Không có thang máy, mời đi thang bộ.'], ['租金每年都会涨。', 'Zūjīn měi nián dōu huì zhǎng.', 'Tiền thuê năm nào cũng tăng.']], why: '免租期 là thời gian miễn tiền thuê, thường dành cho lúc sửa sang.' }
]

export const WEEKDAYS = [['周一', 'zhōuyī', 'thứ Hai'], ['周三', 'zhōusān', 'thứ Tư'], ['周五', 'zhōuwǔ', 'thứ Sáu'], ['周六', 'zhōuliù', 'thứ Bảy'], ['周日', 'zhōurì', 'Chủ nhật']]
export const DAYPARTS = [['上午', 'shàngwǔ', 'sáng', [9, 10, 11]], ['下午', 'xiàwǔ', 'chiều', [2, 3, 4, 5]]]

// Mac ca va hen gio: lib dien so vao. price co san chu "元" hoac "万".
export const BARGAIN = {
  owner: {
    floor: (m) => [`最低${m.h}，不能再便宜了。`, `Zuì dī ${m.p}, bù néng zài piányi le.`, `Thấp nhất ${m.v}, không bớt được nữa.`],
    less: (m) => [`最多便宜${m.h}。`, `Zuì duō piányi ${m.p}.`, `Bớt nhiều nhất ${m.v}.`],
    off: (d) => [`最多打${d.h}折。`, `Zuì duō dǎ ${d.p} zhé.`, `Giảm nhiều nhất còn ${d.v}% giá.`]
  },
  ask: [
    (m) => [`能便宜一点吗？${m.h}行不行？`, `Néng piányi yìdiǎn ma? ${m.p} xíng bu xíng?`, `Bớt chút được không? ${m.v} được không?`],
    (m) => [`有点儿贵，${m.h}可以吗？`, `Yǒudiǎnr guì, ${m.p} kěyǐ ma?`, `Hơi đắt, ${m.v} được không?`]
  ],
  landlord: ['房东', 'Fángdōng', 'Chủ nhà'],
  developer: ['开发商', 'Kāifāshāng', 'Chủ đầu tư'],
  right: (m, who) => [`${who[0]}最低要${m.h}，您看可以吗？`, `${who[1]} zuì dī yào ${m.p}, nín kàn kěyǐ ma?`, `${who[2]} lấy thấp nhất ${m.v}, bạn thấy được không?`],
  low: (m) => [`没问题，${m.h}就卖给您。`, `Méi wèntí, ${m.p} jiù mài gěi nín.`, `Không vấn đề, ${m.v} là bán cho bạn.`],
  lowRent: (m) => [`没问题，${m.h}就租给您。`, `Méi wèntí, ${m.p} jiù zū gěi nín.`, `Không vấn đề, ${m.v} là cho bạn thuê.`],
  high: (m) => [`对不起，现在要${m.h}了。`, `Duìbuqǐ, xiànzài yào ${m.p} le.`, `Xin lỗi, bây giờ là ${m.v} rồi.`]
}
export const VISIT = {
  ask: (d, p, t) => [`${d[0]}${p[0]}${t.h}点能看房吗？`, `${d[1][0].toUpperCase()}${d[1].slice(1)} ${p[1]} ${t.p} diǎn néng kàn fáng ma?`, `${t.v} giờ ${p[2]} ${d[2]} xem nhà được không?`],
  reply: (d, p, t) => [`行，${d[0]}${p[0]}${t.h}点，我在楼下等您。`, `Xíng, ${d[1]} ${p[1]} ${t.p} diǎn, wǒ zài lóuxià děng nín.`, `Được, ${t.v} giờ ${p[2]} ${d[2]}, tôi đợi bạn dưới nhà.`]
}

// Cong trinh. bonus: phan tram hoa hong them moi cap. costs theo van te tro choi.
export const BUILDINGS = [
  { key: 'office', name: ['中介公司', 'zhōngjiè gōngsī', 'Công ty môi giới'], start: 1, costs: [25, 90, 280], effect: (lv) => `Đón khách nói tiếng Trung khó hơn, hoa hồng cao hơn (${TIER_LABELS[lv]})` },
  { key: 'shop', name: ['便利店', 'biànlìdiàn', 'Cửa hàng tiện lợi'], bonus: 5, costs: [5, 18, 55] },
  { key: 'home', name: ['居民小区', 'jūmín xiǎoqū', 'Khu dân cư'], bonus: 8, costs: [12, 40, 110] },
  { key: 'park', name: ['公园', 'gōngyuán', 'Công viên'], costs: [18, 60, 160], effect: (lv) => `Chọn sai vẫn giữ lại ${lv * 25}% chuỗi thắng` },
  { key: 'school', name: ['小学', 'xiǎoxué', 'Trường tiểu học'], bonus: 8, costs: [28, 90, 260] },
  { key: 'metro', name: ['地铁站', 'dìtiězhàn', 'Ga tàu điện ngầm'], bonus: 10, costs: [45, 140, 400] },
  { key: 'hotel', name: ['酒店', 'jiǔdiàn', 'Khách sạn'], costs: [70, 210, 600], effect: () => 'Khách quý ghé thường xuyên hơn' },
  { key: 'mall', name: ['购物中心', 'gòuwù zhōngxīn', 'Trung tâm mua sắm'], bonus: 12, costs: [100, 320, 850] },
  { key: 'bund', name: ['外滩老楼', 'Wàitān lǎo lóu', 'Dãy nhà cổ Bến Thượng Hải'], bonus: 15, costs: [160, 480, 1200] },
  { key: 'tv', name: ['东方明珠', 'Dōngfāng Míngzhū', 'Tháp Minh Châu Phương Đông'], bonus: 18, costs: [280, 800, 2000] },
  { key: 'tower', name: ['上海中心大厦', 'Shànghǎi Zhōngxīn Dàshà', 'Tháp Thượng Hải'], bonus: 25, costs: [450, 1300, 3200] }
]

// Chuc danh theo tong hoa hong da kiem
export const RANKS = [
  [0, '实习生', 'Thực tập sinh'],
  [20, '经纪人', 'Môi giới'],
  [100, '金牌经纪人', 'Môi giới vàng'],
  [400, '店长', 'Trưởng chi nhánh'],
  [1200, '区域经理', 'Giám đốc khu vực'],
  [3500, '总经理', 'Tổng giám đốc'],
  [9000, '房产大亨', 'Trùm nhà đất']
]
