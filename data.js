/* =====================================================================
   DỮ LIỆU CỬA HÀNG: chỉ cần sửa file này, toàn bộ trang tự cập nhật.
   Ảnh đặt trong thư mục img/, đặt tên theo mẫu:
     img/<ma>-<mau>-a.webp   ảnh chính
     img/<ma>-<mau>-b.webp   góc cao
     img/<ma>-<mau>-c.webp   cận cảnh
   ===================================================================== */
const SHOP = {
  name: 'Hiên',
  email: 'xinchao@example.com',
  phone: '0900 555 000',
  address: '12 Phố Mẫu, Phường Mẫu, Hà Nội',
  hours: 'Thứ Hai đến Thứ Bảy, 8:30 – 18:00'
};

/* id dùng trên đường dẫn: chữ thường không dấu */
const CATS = [
  { id: 'ban-an',  name: 'Bàn ăn',       ink: '#fff' },
  { id: 'tra',     name: 'Trà và cà phê', ink: '#1a1a1a' },
  { id: 'den',     name: 'Đèn',          ink: '#1a1a1a' },
  { id: 'bai-tri', name: 'Bài trí',      ink: '#fff' }
];

const COLORS = {
  lam:   ['Xanh lam', '#233f9b'],
  trang: ['Trắng sữa', '#eceae4'],
  ngoc:  ['Xanh ngọc', '#a3bfae'],
  than:  ['Đen than', '#2d2d2e'],
  nau:   ['Nâu đất', '#94664a'],
  nghe:  ['Vàng nghệ', '#c99a3f'],
  soi:   ['Gỗ sồi', '#c9a878'],
  occho: ['Gỗ óc chó', '#6d4a33'],
  dong:  ['Đồng thau', '#c9a154']
};

/* price: giá (đồng). sizes: không bắt buộc, [tên cỡ, giá]. hot: thứ tự ở "Sản phẩm nổi bật". */
const PRODUCTS = [
  { id: 'lo-bau', name: 'Lọ gốm dáng bầu', cat: 'bai-tri', price: 480000, hot: 1, colors: ['lam', 'trang', 'nau'],
    sizes: [['Cao 18 cm', 480000], ['Cao 26 cm', 720000]],
    desc: 'Thân tròn, miệng loe nhẹ, đủ nặng để cắm cành dài mà không đổ. Chân lọ để mộc, không phủ men.',
    spec: { 'Chất liệu': 'Gốm nung, men bóng', 'Đường kính miệng': '7 cm', 'Trọng lượng': '0,9 kg (cỡ 18 cm)' },
    care: 'Rửa tay bằng nước ấm. Lau khô chân lọ trước khi đặt lên mặt gỗ.' },
  { id: 'bat-com', name: 'Bộ ba bát cơm', cat: 'ban-an', price: 270000, hot: 2, colors: ['lam', 'ngoc', 'than'],
    desc: 'Ba chiếc bát xếp gọn vào nhau. Thành bát dày vừa phải, cầm không nóng tay khi đựng canh.',
    spec: { 'Chất liệu': 'Sứ, men bóng', 'Kích thước': 'Ø 12 × 6 cm', 'Dung tích': '300 ml mỗi bát', 'Số lượng': '3 bát' },
    care: 'Dùng được trong lò vi sóng và máy rửa bát.' },
  { id: 'den-giay', name: 'Đèn giấy tròn', cat: 'den', price: 890000, hot: 3, colors: ['soi', 'occho'],
    desc: 'Chụp giấy gân ngang cho ánh sáng đều và dịu, hợp với góc đọc sách hoặc đầu giường.',
    spec: { 'Chất liệu': 'Giấy, chân gỗ', 'Kích thước': 'Ø 28 × 36 cm', 'Bóng đèn': 'E27, tối đa 9 W LED', 'Dây điện': '1,8 m, có công tắc' },
    care: 'Phủi bụi bằng chổi lông mềm. Không lau chụp giấy bằng khăn ướt.' },
  { id: 'am-tra', name: 'Ấm trà 600 ml', cat: 'tra', price: 560000, hot: 4, colors: ['ngoc', 'trang', 'lam'],
    desc: 'Ấm thân dẹt giữ nhiệt tốt, vòi rót gọn, nắp có núm tròn dễ nhấc.',
    spec: { 'Chất liệu': 'Sứ, men bóng', 'Dung tích': '600 ml', 'Kích thước': '22 × 13 cm' },
    care: 'Tráng nước nóng trước khi pha. Rửa tay, không dùng cọ kim loại.' },
  { id: 'coc-quai', name: 'Cốc sứ có quai', cat: 'tra', price: 160000, hot: 5, colors: ['trang', 'than', 'lam'],
    desc: 'Cốc thành thẳng, quai đủ rộng cho ba ngón tay. Bản trắng sữa có đốm men tự nhiên.',
    spec: { 'Chất liệu': 'Sứ, men bóng', 'Dung tích': '320 ml', 'Kích thước': 'Ø 8,5 × 9 cm' },
    care: 'Dùng được trong lò vi sóng và máy rửa bát.' },
  { id: 'khay-go', name: 'Khay gỗ tròn', cat: 'ban-an', price: 390000, hot: 6, colors: ['soi', 'occho'],
    sizes: [['Ø 30 cm', 390000], ['Ø 38 cm', 520000]],
    desc: 'Tiện từ một tấm gỗ liền, vành cao giữ ấm chén không trượt ra ngoài.',
    spec: { 'Chất liệu': 'Gỗ tự nhiên, phủ dầu', 'Chiều cao vành': '3 cm' },
    care: 'Lau bằng khăn ẩm rồi để khô. Thoa lại dầu gỗ sau vài tháng sử dụng.' },
  { id: 'den-nam', name: 'Đèn bàn dáng nấm', cat: 'den', price: 1250000, hot: 7, colors: ['trang', 'nghe', 'lam'],
    desc: 'Chụp gốm hắt sáng xuống mặt bàn, không chói mắt khi ngồi gần.',
    spec: { 'Chất liệu': 'Gốm, men bóng', 'Kích thước': 'Ø 24 × 25 cm', 'Bóng đèn': 'E14, tối đa 5 W LED', 'Dây điện': '1,8 m, có công tắc' },
    care: 'Rút điện trước khi lau. Dùng khăn mềm, khô.' },
  { id: 'chan-nen', name: 'Đôi chân nến', cat: 'bai-tri', price: 420000, hot: 8, colors: ['dong', 'than'],
    desc: 'Một cao một thấp, đi thành đôi. Vừa nến trụ thon đường kính 2,2 cm.',
    spec: { 'Chất liệu': 'Đồng thau hoặc thép sơn', 'Chiều cao': '12 cm và 6 cm', 'Số lượng': '2 chân nến, chưa gồm nến' },
    care: 'Đồng sẽ sẫm màu dần. Đánh bóng bằng khăn mềm nếu muốn sáng lại.' },
  { id: 'dia-nong', name: 'Bộ bốn đĩa nông', cat: 'ban-an', price: 520000, colors: ['lam', 'trang'],
    desc: 'Đĩa nông lòng rộng cho món khô, món xào. Xếp chồng gọn trong tủ bếp nhỏ.',
    spec: { 'Chất liệu': 'Sứ, men bóng', 'Kích thước': 'Ø 24 × 2,5 cm', 'Số lượng': '4 đĩa' },
    care: 'Dùng được trong lò vi sóng và máy rửa bát.' },
  { id: 'chen-tra', name: 'Đôi chén trà', cat: 'tra', price: 180000, colors: ['lam', 'ngoc', 'nghe'],
    desc: 'Chén nhỏ không quai, miệng mỏng, vừa một tay ôm.',
    spec: { 'Chất liệu': 'Sứ, men bóng', 'Dung tích': '120 ml mỗi chén', 'Số lượng': '2 chén' },
    care: 'Rửa tay để giữ độ bóng của men.' },
  { id: 'den-tru', name: 'Đèn trụ gân giấy', cat: 'den', price: 760000, colors: ['occho', 'soi'],
    desc: 'Thân trụ gấp gân dọc, đế và nắp gỗ. Đặt vừa kệ sách hoặc bàn cạnh sofa.',
    spec: { 'Chất liệu': 'Giấy, gỗ', 'Kích thước': 'Ø 16 × 34 cm', 'Bóng đèn': 'E27, tối đa 7 W LED', 'Dây điện': '1,8 m, có công tắc' },
    care: 'Phủi bụi bằng chổi lông mềm. Tránh nơi ẩm.' },
  { id: 'lo-co-cao', name: 'Lọ cổ cao', cat: 'bai-tri', price: 350000, colors: ['trang', 'nghe', 'ngoc'],
    desc: 'Cổ hẹp chỉ cần một cành là đủ. Đứng riêng cũng đẹp như một món bài trí.',
    spec: { 'Chất liệu': 'Gốm, men bóng', 'Kích thước': 'Ø 13 × 25 cm', 'Đường kính miệng': '3 cm' },
    care: 'Dùng cọ dài để rửa bên trong cổ lọ.' }
];

/* Danh sách tỉnh, thành phố trong form đặt hàng. */
const CITIES = ['Hà Nội', 'TP. Hồ Chí Minh', 'Đà Nẵng', 'Hải Phòng', 'Huế', 'Cần Thơ', 'An Giang', 'Bắc Ninh', 'Cà Mau', 'Cao Bằng', 'Đắk Lắk', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Tĩnh', 'Hưng Yên', 'Khánh Hòa', 'Lai Châu', 'Lạng Sơn', 'Lào Cai', 'Lâm Đồng', 'Nghệ An', 'Ninh Bình', 'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sơn La', 'Tây Ninh', 'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long'];
/* Thời gian giao dự kiến, khớp với chính sách vận chuyển bên dưới. */
const ETA = city => city === 'Hà Nội' ? '1 đến 2 ngày' : '3 đến 5 ngày làm việc';

/* Nội dung mẫu: cần được rà soát theo quy định hiện hành trước khi bán hàng. */
const POLICIES = {
  privacy: ['Chính sách bảo mật', 'Chúng tôi chỉ thu thập thông tin cần để giao hàng và hỗ trợ bạn.', [
    ['Thông tin được thu thập', 'Họ tên, số điện thoại, địa chỉ nhận hàng và email (nếu có) khi bạn đặt hàng hoặc gửi tin nhắn cho cửa hàng.'],
    ['Mục đích sử dụng', 'Xác nhận đơn, giao hàng, xử lý đổi trả và trả lời câu hỏi. Chúng tôi chỉ gửi tin khuyến mãi khi bạn đồng ý nhận.'],
    ['Chia sẻ với bên khác', 'Đơn vị vận chuyển nhận tên, số điện thoại và địa chỉ để giao hàng. Chúng tôi không bán thông tin của bạn.'],
    ['Thời gian lưu trữ', 'Thông tin đơn hàng được lưu trong thời gian cần cho kế toán và bảo hành, sau đó được xoá.'],
    ['Quyền của bạn', 'Bạn có thể yêu cầu xem, sửa hoặc xoá thông tin của mình bất cứ lúc nào qua email hoặc số điện thoại của cửa hàng.']]],
  terms: ['Điều khoản sử dụng', 'Khi đặt hàng tại đây, bạn đồng ý với các điều khoản dưới đây.', [
    ['Thông tin sản phẩm', 'Màu men và vân gỗ có thể khác nhẹ so với ảnh do đặc điểm vật liệu và màn hình hiển thị.'],
    ['Giá bán', 'Giá niêm yết bằng đồng Việt Nam. Phí giao hàng được báo riêng trước khi bạn xác nhận đơn.'],
    ['Xác nhận đơn hàng', 'Đơn hàng có hiệu lực khi cửa hàng xác nhận qua điện thoại, tin nhắn hoặc email.'],
    ['Quyền sở hữu nội dung', 'Hình ảnh và bài viết trên trang thuộc về cửa hàng. Vui lòng liên hệ trước khi sử dụng lại.']]],
  returns: ['Chính sách đổi trả', 'Bạn có 7 ngày kể từ khi nhận hàng để yêu cầu đổi hoặc trả.', [
    ['Điều kiện', 'Sản phẩm chưa qua sử dụng, còn đủ bao bì. Hàng vỡ do vận chuyển được đổi mới miễn phí, kể cả khi đã mở hộp.'],
    ['Cách gửi yêu cầu', 'Nhắn cho cửa hàng mã đơn và ảnh sản phẩm. Với hàng vỡ, hãy chụp cả hộp và lớp chống sốc.'],
    ['Chi phí', 'Cửa hàng chịu phí khi lỗi do sản phẩm hoặc vận chuyển. Bạn chịu phí gửi lại khi đổi ý.'],
    ['Hoàn tiền', 'Tiền được hoàn trong 3 đến 5 ngày làm việc kể từ khi cửa hàng nhận lại hàng.']]],
  shipping: ['Chính sách vận chuyển', 'Giao hàng toàn quốc, đóng gói chống vỡ cho mọi đơn.', [
    ['Thời gian giao', 'Nội thành Hà Nội 1 đến 2 ngày. Tỉnh thành khác 3 đến 5 ngày làm việc.'],
    ['Phí giao hàng', 'Tính theo khối lượng và khoảng cách, được báo trước khi bạn xác nhận đơn.'],
    ['Đóng gói', 'Đồ gốm sứ được bọc từng món và đặt trong hộp hai lớp.'],
    ['Kiểm tra khi nhận', 'Bạn được mở hộp kiểm tra trước khi thanh toán. Nếu có món bị vỡ, hãy từ chối nhận và báo ngay cho cửa hàng.']]]
};
