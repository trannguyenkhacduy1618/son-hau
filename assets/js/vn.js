/* ==========================================================
   Sơn Hậu · 2D visual novel — 4 chapters · 7 endings
   Khung sự kiện đối chiếu:
   [1] vi.wikipedia.org/wiki/San_Hậu
   [2] Vietnam News, "Tuồng, the noble art of Việt Nam", 18/01/2026
   Lời thoại là chuyển ngữ kịch tính hoá, KHÔNG phải nguyên văn kịch bản.
   Thứ tự nhân vật trái -> phải theo tài nguyên hình ảnh người dùng cung cấp.

   Quy ước hướng nhân vật (yêu cầu thiết kế):
   - phe chính (Đổng Kim Lân, Khương Linh Tá) luôn đứng bên TRÁI, quay mặt sang PHẢI
   - phe phản (Tạ Ôn Đình, Tạ Thiên Lăng) luôn đứng bên PHẢI, quay mặt sang TRÁI
   -> hai nhân vật đối đầu tự động quay mặt vào nhau; cùng phe thì cùng một kiểu.
   ========================================================== */
(function () {
  'use strict';

  var $ = function (s) { return document.querySelector(s); };

  var IMG = 'assets/img/vn/';

  var CHARS = {
    1: { name: 'ĐỔNG KIM LÂN', img: 'char-1-dong-kim-lan.png', face: 'face-1-1.png',
         role: 'Tướng trung thần · Ảnh thứ 1 (trái nhất)',
         desc: 'Cùng Nguyệt Hạo, thái giám Tử Trình và Khương Linh Tá lập mưu cứu Phàn thứ hậu cùng hoàng tử sơ sinh khỏi ngục tối; đưa hai mẹ con về thành San Hậu, rồi đánh bại Tạ Thiên Lăng. [1][2]' },
    2: { name: 'TẠ ÔN ĐÌNH', img: 'char-2-ta-on-dinh.png', face: 'face-2-1.png',
         role: 'Em trai thái sư · Ảnh thứ 2',
         desc: 'Theo lệnh Tạ Thiên Lăng, chém đầu lão quan Triệu Khắc Thường ngay giữa yến tiệc. Cuối vở bị hồn Khương Linh Tá hiện về chém chết. [1]' },
    3: { name: 'KHƯƠNG LINH TÁ', img: 'char-3-khuong-linh-ta.png', face: 'face-3-1.png',
         role: 'Tướng trung thần, bạn của Lân · Ảnh thứ 3',
         desc: 'Ở lại cản quân truy đuổi để Đổng Kim Lân đưa thứ phi và hoàng tử trốn thoát; bị chém đứt đầu, rồi hiện về thành ngọn đuốc đưa đường. [1][2]' },
    4: { name: 'TẠ THIÊN LĂNG', img: 'char-4-ta-thien-lang.png', face: 'face-4-1.png',
         role: 'Thái sư nước Tề · Ảnh thứ 4 (phải nhất)',
         desc: 'Cùng anh em mưu chiếm ngôi, tống giam Phàn thứ hậu đang có mang, mở yến tiệc thử lòng bá quan; sau thất bại bị đuổi về quê. [1]' }
  };

  /* phe của từng nhân vật — quyết định vị trí và hướng quay mặt */
  var SIDE = { 1: 'ally', 3: 'ally', 2: 'enemy', 4: 'enemy' };

  var CHAPTERS = [
    { n:1, label:'CHƯƠNG I', title:'YẾN TIỆC', theme:'court', start:'c1a' },
    { n:2, label:'CHƯƠNG II', title:'MƯU CỨU GIÁ', theme:'prison', start:'c2a' },
    { n:3, label:'CHƯƠNG III', title:'NGỌN ĐUỐC', theme:'mountain', start:'c3a' },
    { n:4, label:'CHƯƠNG IV', title:'THÀNH SAN HẬU', theme:'fortress', start:'c4a' }
  ];

  /* ---------------- bảy kết thúc ---------------- */
  var ENDINGS = {
    E1: { ch:4, kind:'canon', chapterLabel:'Chương IV',
      title:'NGỌN ĐUỐC SAN HẬU',
      hint:'Đi đúng cả năm chốt, và tha mạng kẻ đã bức tử mẹ mình.',
      lead:'Kim Lân thắng — và thắng theo cách khó nhất: tha cho người đã giết bạn mình.',
      body:'<p>Đổng Kim Lân đưa hoàng tử sơ sinh về tới thành San Hậu, dựng lại lực lượng và đánh bại cánh thái sư. Tạ Ôn Đình bị hồn Khương Linh Tá hiện về chém chết. Tạ Thiên Lăng bị đuổi về quê, sống nốt phần đời còn lại ở đó.</p>' +
           '<p>Bạn đã đi đúng cả năm chốt, và không chốt nào là anh hùng: nhẫn nhịn ở yến tiệc, bỏ Linh Tá lại ở đèo, tin vào một ánh sáng không rõ mặt, cầu cứu một người đang tu trong chùa, rồi tha mạng kẻ đã bức tử mẹ mình.</p>' +
           '<p>Đó là lý do mặt nạ Đổng Kim Lân đỏ — không phải vì ông không sợ, mà vì ông không đổi ý.</p>',
      note:'[1] Kim Lân củng cố lực lượng, chiến thắng, Thiên Lăng bị đuổi về quê. [2] Mặt đỏ trong tuồng báo hiệu anh hùng.' },

    E2: { ch:4, kind:'bad', chapterLabel:'Chương IV',
      title:'MỘT CHIẾC NGAI, HAI NGƯỜI NGỒI',
      hint:'Nhận lời chia đôi thiên hạ của Thiên Lăng.',
      lead:'Bạn nhận lời. Không ai chết thêm. Và cũng không ai thắng.',
      body:'<p>Thiên Lăng giữ nửa nước phía bắc, Kim Lân giữ nửa phía nam, hoàng tử lớn lên trong một triều đình có hai người nói tiếng nói cuối cùng.</p>' +
           '<p>Mười năm sau, sử không còn ghi ai là thái sư, chỉ ghi hai cái tên nằm cạnh nhau trên cùng một tờ chiếu. Con của Kim Lân gọi Thiên Lăng là “bác”. Con của Thiên Lăng học đao với Kim Lân.</p>' +
           '<p>Một đêm, Thiên Lăng hỏi: “Ngươi có hối hận không?” Kim Lân nhìn ngọn đuốc trong sân và không trả lời — vì câu trả lời thật là có, và ông không muốn nói ra trước mặt người đã giết Khương Linh Tá.</p>',
      note:'Nhánh giả định do game tạo ra. [1] không ghi việc chia đôi thiên hạ; tư liệu chỉ nói Thiên Lăng bị đuổi về quê.' },

    E3: { ch:4, kind:'bad', chapterLabel:'Chương IV',
      title:'LƯỠI DAO KHÔNG CÓ CHỖ ĐỨNG',
      hint:'Chém Tạ Thiên Lăng ngay tại cổng thành.',
      lead:'Đúng người, đúng tội — và sai thời điểm.',
      body:'<p>Không còn ai để đuổi về quê, cũng không còn ai để làm gương. Triều đình im lặng theo một kiểu khác: im lặng của những người đang đếm xem mình có thể bị chém tiếp theo hay không.</p>' +
           '<p>Ba tháng sau, một tướng dưới quyền Kim Lân hỏi: “Nếu ngài chém được thái sư, thì ai chém được ngài?”</p>' +
           '<p>Kim Lân vẫn giữ được ngai cho hoàng tử. Nhưng từ đêm ấy, ông ngủ với đao trong tầm tay — giống hệt cách Thiên Lăng từng ngủ.</p>',
      note:'[1] Thiên Lăng bị đuổi về quê, không bị giết. Việc chém tại cổng thành là nhánh giả định của game.' },

    E4: { ch:4, kind:'bad', chapterLabel:'Chương IV',
      title:'CÁI GIÁ CỦA MỘT CÁNH CỔNG',
      hint:'Đánh úp cửa thành thay vì nhờ Nguyệt Hạo đổi con tin.',
      lead:'Cửa thành mở. Mẹ bạn thì không.',
      body:'<p>Quân Kim Lân tràn được vào trong trước khi Thiên Lăng kịp ra lệnh. Thành San Hậu về tay hoàng tử. Trên mặt thành, người ta gỡ xuống một cái xác — và không ai dám nói đó là ai.</p>' +
           '<p>Thiên Lăng bị bắt trong đêm, vẫn còn cười: “Ta mất một cái thành. Ngươi mất một người mẹ. Ai lỗ hơn?”</p>' +
           '<p>Kim Lân thắng trận này bằng đúng cách Thiên Lăng thắng mọi trận: nhanh, gọn, không kịp hỏi ai.</p>',
      note:'[1] Nguyệt Hạo là người giúp đổi con tin lấy mẹ Kim Lân. Bỏ qua bước đó là nhánh giả định của game.' },

    E5: { ch:3, kind:'bad', chapterLabel:'Chương III',
      title:'RỪNG KHÔNG CÓ LỐI RA',
      hint:'Từ chối đi theo ánh sáng giữa rừng.',
      lead:'Bạn không tin ánh sáng. Rừng tin bạn ở lại.',
      body:'<p>Kim Lân đi về hướng ngược lại, men theo tiếng suối. Đến sáng thì quân Thiên Lăng đã chặn hết các lối mòn. Hoàng tử khóc, và không còn ngón tay nào để dỗ.</p>' +
           '<p>Ba ngày sau, một người đi rừng kể lại: có một người lính ôm đứa trẻ ngồi dưới gốc thông, miệng vẫn gọi tên một người bạn đã chết.</p>' +
           '<p>Ánh sáng ấy không phải ma. Nó chỉ là người bạn duy nhất còn nhớ đường — và bạn đã từ chối người đó.</p>',
      note:'[1][2] Trong tích tuồng, Kim Lân đi theo ánh sáng của Linh Tá và về được thành. Từ chối ánh sáng là nhánh giả định của game.' },

    E6: { ch:2, kind:'bad', chapterLabel:'Chương II',
      title:'HAI NGƯỜI Ở LẠI ĐÈO',
      hint:'Không để Linh Tá ở lại chắn đèo.',
      lead:'Bạn không bỏ Linh Tá lại. Cả hai cùng ở lại — và không ai đi tiếp.',
      body:'<p>Hai người đứng chắn đèo, đánh từ chiều tới khuya. Thứ phi và hoàng tử đã đi được một đoạn, rồi dừng lại vì không có ai dẫn đường.</p>' +
           '<p>Sáng hôm sau, quân Thiên Lăng tìm thấy hai cái xác cạnh nhau, và một cái nôi trống cách đó nửa dặm.</p>' +
           '<p>Tình nghĩa là thứ đẹp nhất trên đèo ấy. Nó cũng là thứ duy nhất không cứu được đứa trẻ.</p>',
      note:'[1] Linh Tá chủ động ở lại để Kim Lân đi tiếp. Cả hai cùng ở lại là nhánh giả định của game.' },

    E7: { ch:1, kind:'bad', chapterLabel:'Chương I',
      title:'MÁU GIỮA YẾN TIỆC',
      hint:'Rút đao báo thù ngay giữa điện tiệc.',
      lead:'Thanh đao chưa kịp hạ thì đã có mười thanh khác chĩa vào lưng.',
      body:'<p>Đổng Kim Lân chết tại yến tiệc, cùng đêm với lão quan Triệu Khắc Thường. Không ai kịp mở cửa ngục. Phàn thứ hậu chết trong ngục, hoàng tử chưa kịp chào đời.</p>' +
           '<p>Tạ Thiên Lăng lên ngôi mà không cần đánh một trận nào. Hắn cho dựng một tấm bia nhỏ ở góc sân: “Kẻ dám rút đao”. Không ghi tên.</p>' +
           '<p>Ngọn đuốc ở thành San Hậu sau này không bao giờ được thắp.</p>',
      note:'[1] Tư liệu không ghi phản ứng của Kim Lân tại yến tiệc. Việc rút đao là nhánh giả định của game.' }
  };
  var ENDING_ORDER = ['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7'];
  var TOTAL_ENDINGS = ENDING_ORDER.length;

  /* ---------------- kịch bản ---------------- */
  var S = {
    /* ================= CHƯƠNG I · YẾN TIỆC ================= */
    c1a: { ch:1, act:'CHƯƠNG I · YẾN TIỆC', scene:'NƯỚC TỀ · TRIỀU ĐÌNH', cast:[], who:0,
      text:'Nước Tề. Vua đã già yếu, sắp qua đời. Trong triều, thái sư Tạ Thiên Lăng cùng anh em rỉ tai nhau mưu chiếm ngôi. Phàn thứ hậu đang mang thai bị tống vào ngục tối.',
      fact:'[1] Vua Tề già yếu; Tạ Thiên Lăng cùng anh em âm mưu chiếm ngôi, tống giam Phàn thứ hậu đang có mang.', next:'c1b' },

    c1b: { ch:1, act:'CHƯƠNG I · YẾN TIỆC', scene:'YẾN TIỆC', cast:[4], who:4, red:true,
      text:'Ta mở tiệc, mời bá quan văn võ. Ai khép nép thì cứ ngồi yên. Ai mở miệng… đã có Ôn Đình đợi sẵn.',
      fact:'[1] Tạ Thiên Lăng mở yến tiệc, mời bá quan văn võ đến dự.', next:'c1c' },

    c1c: { ch:1, act:'CHƯƠNG I · YẾN TIỆC', scene:'YẾN TIỆC', cast:[1,4], who:0, confront:true,
      text:'Đổng Kim Lân ngồi cuối hàng võ tướng. Ai cũng khép nép trước thái sư — chỉ có lão quan Triệu Khắc Thường đứng dậy chất vấn giữa điện tiệc.',
      fact:'[1] Chỉ có lão quan Triệu Khắc Thường đứng ra chất vấn Thiên Lăng.', next:'c1d' },

    c1d: { ch:1, act:'CHƯƠNG I · YẾN TIỆC', scene:'YẾN TIỆC', cast:[1,2,4], who:2, red:true, confront:true, face:'face-2-3.png',
      text:'Anh bảo, ta làm. Lưỡi dao này không cần lý do, chỉ cần một chỗ đứng giữa sàn tiệc.',
      fact:'[1] Thiên Lăng sai em là Tạ Ôn Đình chém đầu Khắc Thường ngay giữa tiệc.', next:'c1e' },

    c1e: { ch:1, act:'CHƯƠNG I · YẾN TIỆC', scene:'YẾN TIỆC', cast:[1,4], who:0, red:true, confront:true,
      text:'Chiếc đầu rơi ngay giữa yến tiệc. Từ đó, không ai trong điện còn dám ngẩng lên. Kim Lân vẫn ngồi im, tay nắm chuôi đao dưới vạt áo.',
      fact:'Lời kể ở đoạn này là hư cấu hoá; sự kiện bị chém đầu được ghi nhận tại [1].', next:'c1f' },

    c1f: { ch:1, act:'CHƯƠNG I · YẾN TIỆC', scene:'YẾN TIỆC', cast:[1,4], who:0, confront:true,
      text:'Máu chưa khô trên sàn. Một mình Kim Lân có thể rút đao — và chết ngay tại chỗ. Bạn chọn cách nào?',
      fact:'[1] Tư liệu chỉ ghi việc Khắc Thường bị chém; phản ứng của Kim Lân tại yến tiệc không được ghi lại, nên đây là phần game tự thêm.',
      choices:[
        { label:'Nuốt giận, cúi đầu, hẹn đêm mở ngục', hint:'Giữ mạng để cứu giá', branch:'Nhẫn · đêm mở ngục', to:'c1g' },
        { label:'Rút đao báo thù ngay giữa điện', hint:'Danh dự trước, tính mạng sau', branch:'Kết thúc · Máu giữa yến tiệc', to:'x7' }
      ] },

    c1g: { ch:1, act:'CHƯƠNG I · YẾN TIỆC', scene:'SAU YẾN TIỆC', cast:[1], who:0,
      text:'Kim Lân cúi đầu xuống thấp hơn mức cần thiết. Đêm ấy, ông tìm tới Nguyệt Hạo — chị ba của anh em họ Tạ, cũng là một thứ hậu của vua Tề — và thái giám Tử Trình.',
      fact:'[1] Nguyệt Hạo cùng Tử Trình, Đổng Kim Lân, Khương Linh Tá lập mưu cứu thứ hậu và hoàng tử mới sinh.', next:'c2a' },

    /* ================= CHƯƠNG II · MƯU CỨU GIÁ ================= */
    c2a: { ch:2, act:'CHƯƠNG II · MƯU CỨU GIÁ', scene:'ĐÊM · CỬA NGỤC', cast:[1,3], who:0,
      text:'Đau đớn vì các em phản bội, bà Nguyệt Hạo đứng về phía thứ hậu. Bốn người — bà, Tử Trình, Kim Lân, Linh Tá — chia nhau mở cửa ngục trong một đêm mưa.',
      fact:'[1] Nguyệt Hạo (Nam Bộ gọi là Tạ Nguyệt Kiểu) cùng Tử Trình, Đổng Kim Lân, Khương Linh Tá lập mưu cứu thứ hậu và hoàng tử mới sinh.', next:'c2b' },

    c2b: { ch:2, act:'CHƯƠNG II · MƯU CỨU GIÁ', scene:'GÓC NHÌN · ĐỔNG KIM LÂN', cast:[1,3], who:1, face:'face-1-3.png',
      text:'Thứ phi và hoàng tử còn trong ngục. Ta không cần thêm binh mã — chỉ cần một đêm đủ tối để đưa hai mẹ con qua đèo.',
      fact:'[2] Đổng Kim Lân giúp hoàng tử sơ sinh vượt đèo ban đêm trong lúc quân phản loạn vây quanh.', next:'c2c' },

    c2c: { ch:2, act:'CHƯƠNG II · MƯU CỨU GIÁ', scene:'CỬA NGỤC · ĐƯỜNG TRỐN', cast:[1,3], who:0,
      text:'Mưu cứu thành công. Hai mẹ con ra khỏi ngục tối — rồi chuyện bại lộ. Quân của Thiên Lăng ập theo sau.',
      fact:'[1] Chuyện bại lộ, Tạ Thiên Lăng cho quân đuổi theo.', next:'c2d' },

    c2d: { ch:2, act:'CHƯƠNG II · MƯU CỨU GIÁ', scene:'ĐƯỜNG TRỐN', cast:[1,3], who:1, confront:true, face:'face-1-2.png',
      text:'Linh Tá, lên đường với ta! Còn một đèo nữa là tới ranh giới San Hậu.',
      fact:'Lời thoại là hư cấu; sự kiện hai tướng cùng cứu giá có tại [1][2].', next:'c2e' },

    c2e: { ch:2, act:'CHƯƠNG II · MƯU CỨU GIÁ', scene:'ĐƯỜNG TRỐN', cast:[1,3], who:3, confront:true,
      text:'Anh đi. Tôi ở lại. Đèo này hẹp, chỉ cần một người đứng chắn là anh em mình đủ xa.',
      fact:'[1] Khương Linh Tá ở lại cản đường để Đổng Kim Lân đưa thứ phi và hoàng tử mới sinh chạy trốn.', next:'c2f' },

    c2f: { ch:2, act:'CHƯƠNG II · MƯU CỨU GIÁ', scene:'CHÂN ĐÈO', cast:[1,3], who:0, confront:true,
      text:'Đèo hẹp, quân đuổi sát sau lưng. Linh Tá đã rút đao đứng chắn ngang đường. Bạn chọn cách nào?',
      fact:'[1] Khương Linh Tá ở lại cản đường để Đổng Kim Lân đưa thứ phi và hoàng tử mới sinh chạy trốn.',
      choices:[
        { label:'Để Linh Tá ở lại chắn đèo, ta đưa hoàng tử đi', hint:'Khớp với tích tuồng', branch:'Đèo · một người ở lại', to:'c2g' },
        { label:'Kéo Linh Tá đi cùng, không bỏ ai lại', hint:'Tình nghĩa trước, cơ mưu sau', branch:'Kết thúc · Hai người ở lại đèo', to:'x6' }
      ] },

    c2g: { ch:2, act:'CHƯƠNG II · MƯU CỨU GIÁ', scene:'RANH GIỚI SAN HẬU', cast:[1,3], who:0,
      text:'Kim Lân không quay đầu lại. Sau lưng, tiếng đao chạm nhau vang lên một lần, rồi thôi.',
      fact:'[1] Linh Tá ở lại cản quân; Kim Lân đưa thứ phi và hoàng tử đi tiếp.', next:'c3a' },

    /* ================= CHƯƠNG III · NGỌN ĐUỐC ================= */
    c3a: { ch:3, act:'CHƯƠNG III · NGỌN ĐUỐC', scene:'ĐẦU ĐÈO', cast:[3], who:0, red:true,
      text:'Linh Tá chống không nổi quân Thiên Lăng và bị chém đứt đầu. Vietnam News kể lại một cảnh ám ảnh: ông với lấy chiếc đầu, đặt lại lên vai rồi tiếp tục hát.',
      fact:'[1] Linh Tá bị chém đứt đầu · [2] phân đoạn ôm đầu đặt lại lên cổ và tiếp tục hát.', next:'c3b' },

    c3b: { ch:3, act:'CHƯƠNG III · NGỌN ĐUỐC', scene:'ĐẦU ĐÈO', cast:[3], who:0,
      text:'Một mình giữa đèo, ông vẫn hát. Tiếng hát ấy về sau thành một trong những cảnh được nhắc nhiều nhất của vở.',
      fact:'[2] Cảnh Linh Tá ôm đầu hát tiếp là chi tiết được Vietnam News ghi lại.', next:'c3c' },

    c3c: { ch:3, act:'CHƯƠNG III · NGỌN ĐUỐC', scene:'ĐÈO ĐÊM', cast:[1], who:0,
      text:'Trong đêm, Đổng Kim Lân cắt ngón tay cho hoàng tử sơ sinh bú — cử chỉ được coi là bằng chứng cao nhất của lòng trung thần.',
      fact:'[2] "Đổng Kim Lân had to cut his finger for the baby to suck, an act deemed the highest proof of a general\'s loyalty to his king."', next:'c3d' },

    c3d: { ch:3, act:'CHƯƠNG III · NGỌN ĐUỐC', scene:'RỪNG SÂU', cast:[1], who:0,
      text:'Rồi Kim Lân lạc trong rừng. Đường về thành San Hậu mịt mù, phía sau vẫn còn tiếng quân đuổi.',
      fact:'[1][2] Trong tích tuồng, Linh Tá hiện về thành ánh sáng / ngọn đuốc đưa đường.', next:'c3e' },

    c3e: { ch:3, act:'CHƯƠNG III · NGỌN ĐUỐC', scene:'RỪNG SÂU', cast:[1], who:0,
      text:'Giữa rừng tối, một ánh sáng hiện lên trước mặt — cao hơn đầu người, không có gió mà vẫn cháy. Bạn chọn cách nào?',
      fact:'[1][2] Trong tích tuồng, Linh Tá hiện về thành ánh sáng / ngọn đuốc đưa đường.',
      choices:[
        { label:'Đi theo ngọn đuốc ấy', hint:'Khớp với tích tuồng', branch:'Rừng · theo ánh sáng', to:'c3f' },
        { label:'Không tin ánh sáng, tự tìm đường', hint:'Đa nghi — rừng sẽ giữ ngươi lại', branch:'Kết thúc · Rừng không có lối ra', to:'x5' }
      ] },

    c3f: { ch:3, act:'CHƯƠNG III · NGỌN ĐUỐC', scene:'ÁNH ĐUỐC', cast:[1,3], who:0,
      text:'Linh Tá hiện lên thành ngọn đuốc, đưa đường cho Kim Lân dẫn thứ phi và hoàng tử về được đến thành San Hậu.',
      fact:'[1] Linh Tá hiện lên thành ngọn đuốc đưa đường · [2] ánh sáng dẫn Lân xuyên đêm về thành Sơn Hậu.', next:'c4a' },

    /* ================= CHƯƠNG IV · THÀNH SAN HẬU ================= */
    c4a: { ch:4, act:'CHƯƠNG IV · THÀNH SAN HẬU', scene:'THÀNH SAN HẬU', cast:[1], who:0,
      text:'Về đến thành San Hậu, Đổng Kim Lân củng cố lực lượng và tiếp tục chiến đấu chống Tạ Thiên Lăng.',
      fact:'[1] Đổng Kim Lân củng cố lực lượng và tiếp tục chiến đấu chống Tạ Thiên Lăng.', next:'c4b' },

    c4b: { ch:4, act:'CHƯƠNG IV · THÀNH SAN HẬU', scene:'TRONG THÀNH', cast:[1,4], who:4, red:true, confront:true, face:'face-4-2.png',
      text:'Mẹ ngươi ở trong tay ta. Phá thành đi, rồi sẽ biết tiếng trống nhà ai vang trước.',
      fact:'[1] Cánh thái sư cố thủ trong thành, Tạ Thiên Lăng bắt mẹ của Đổng Kim Lân làm con tin.', next:'c4c' },

    c4c: { ch:4, act:'CHƯƠNG IV · THÀNH SAN HẬU', scene:'TRƯỚC CỔNG THÀNH', cast:[1], who:1, face:'face-1-2.png',
      text:'Một bà mẹ trong thành, một đứa trẻ sau lưng ta. Ta đã hứa đưa hoàng tử về đây — và ta không định dừng lại.',
      fact:'Lời thoại là hư cấu; tình thế con tin theo [1].', next:'c4d' },

    c4d: { ch:4, act:'CHƯƠNG IV · THÀNH SAN HẬU', scene:'TRƯỚC CỔNG THÀNH', cast:[1,4], who:0, confront:true,
      text:'Cửa thành đóng kín. Mẹ Kim Lân bị treo trên mặt thành. Bạn chọn cách nào?',
      fact:'[1] Người giúp giải quyết tình thế này là Nguyệt Hạo, lúc ấy đang tu trong chùa.',
      choices:[
        { label:'Nhờ Nguyệt Hạo, người đang tu trong chùa', hint:'Khớp với tích tuồng', branch:'Thành · đổi con tin', to:'c4e' },
        { label:'Mở cửa thành đánh úp ngay', hint:'Nhanh — nhưng không còn con tin để đổi', branch:'Kết thúc · Cái giá của một cánh cổng', to:'x4' }
      ] },

    c4e: { ch:4, act:'CHƯƠNG IV · THÀNH SAN HẬU', scene:'CỔNG THÀNH', theme:'battle', cast:[1], who:0,
      text:'Nhờ sự giúp đỡ của Nguyệt Hạo — lúc này đang tu trong chùa — quân của Đổng Kim Lân đã đưa bà đổi lấy mẹ Kim Lân.',
      fact:'[1] Nhờ Nguyệt Hạo, quân của Đổng Kim Lân đưa bà đổi lấy mẹ Kim Lân.', next:'c4f' },

    c4f: { ch:4, act:'CHƯƠNG IV · THÀNH SAN HẬU', scene:'NGÀY THẮNG TRẬN', cast:[1,3], who:0,
      text:'Cuối cùng, quân Kim Lân chiến thắng. Cánh thái sư cố thủ trong thành đã không giữ được cửa.',
      fact:'[1] Cuối cùng, quân Kim Lân chiến thắng.', next:'c4g' },

    c4g: { ch:4, act:'CHƯƠNG IV · THÀNH SAN HẬU', scene:'SAU TRẬN', cast:[2,3,4], who:0, red:true,
      text:'Tạ Ôn Đình, em trai Tạ Thiên Lăng, bị hồn Khương Linh Tá hiện về chém chết. Tạ Thiên Lăng bị giải tới trước mặt Kim Lân, tay trói, áo rách.',
      fact:'[1] Tạ Ôn Đình bị hồn Khương Linh Tá chém chết; Thiên Lăng bị đuổi về quê.', next:'c4h' },

    c4h: { ch:4, act:'CHƯƠNG IV · THÀNH SAN HẬU', scene:'NGAI VÀNG', theme:'throne', cast:[1,4], who:0, confront:true,
      text:'“Ngươi giữ hoàng tử, ta giữ nửa nước. Chia đôi, cả hai cùng sống.” Thiên Lăng nói, giọng vẫn đều như đang mời rượu. Bạn chọn cách nào?',
      fact:'[1] Thiên Lăng bị đuổi về quê. Việc xử tội thế nào sau đó là quyết định của người kể chuyện, không có trong tư liệu.',
      choices:[
        { label:'Đuổi về quê, đúng như tư liệu ghi', hint:'Khớp với tích tuồng', branch:'Kết thúc · Ngọn đuốc San Hậu', to:'x1' },
        { label:'Chém ngay tại cổng thành', hint:'Trừ hậu hoạ — nhưng máu lại đổ', branch:'Kết thúc · Lưỡi dao không có chỗ đứng', to:'x3' },
        { label:'Nhận lời chia đôi thiên hạ', hint:'Thiên Lăng đề nghị — và bạn đồng ý', branch:'Kết thúc · Một chiếc ngai, hai người ngồi', to:'x2' }
      ] },

    /* ================= ĐIỂM KẾT THÚC ================= */
    x1: { ch:4, ending:'E1', act:'KẾT THÚC · NGỌN ĐUỐC SAN HẬU', scene:'THÀNH SAN HẬU' },
    x2: { ch:4, ending:'E2', act:'KẾT THÚC · MỘT CHIẾC NGAI, HAI NGƯỜI NGỒI', scene:'TRIỀU ĐÌNH CHIA ĐÔI' },
    x3: { ch:4, ending:'E3', act:'KẾT THÚC · LƯỠI DAO KHÔNG CÓ CHỖ ĐỨNG', scene:'CỔNG THÀNH' },
    x4: { ch:4, ending:'E4', act:'KẾT THÚC · CÁI GIÁ CỦA MỘT CÁNH CỔNG', scene:'MẶT THÀNH' },
    x5: { ch:3, ending:'E5', act:'KẾT THÚC · RỪNG KHÔNG CÓ LỐI RA', scene:'RỪNG SÂU' },
    x6: { ch:2, ending:'E6', act:'KẾT THÚC · HAI NGƯỜI Ở LẠI ĐÈO', scene:'CHÂN ĐÈO' },
    x7: { ch:1, ending:'E7', act:'KẾT THÚC · MÁU GIỮA YẾN TIỆC', scene:'YẾN TIỆC' }
  };

  var TOTAL_CHOICES = Object.keys(S).reduce(function (n, k) {
    return n + (S[k].choices ? S[k].choices.length : 0);
  }, 0);

  /* ---------------- storage ---------------- */
  var STORE = 'sonhau-visual-novel-v3';
  var PICKS_KEY = 'sonhau-vn-picks-v1';
  var FOUND_KEY = 'sonhau-vn-endings-v1';

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var v = JSON.parse(raw);
      return (v && typeof v === 'object') ? v : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* file:// may block */ }
  }

  var picks = readJSON(PICKS_KEY, {});
  var found = readJSON(FOUND_KEY, []);
  if (!Array.isArray(found)) found = [];

  var state = { chapter:1, node:'c1a', past:[], history:[], steps:0 };
  var typing = false, typeTimer = null, auto = false, autoTimer = null;
  var current = null, fullText = '', shown = 0, lastAct = '', currentEnding = null;

  var el = {
    title:$('#titleScreen'), chapters:$('#chapterScreen'), game:$('#gameScreen'),
    chapterGrid:$('#chapterGrid'), stage:$('#stage'),
    chapter:$('#chapterLabel'), scene:$('#sceneTitle'), cast:$('#cast'), portrait:$('#portrait'),
    dialogue:$('#dialogue'), name:$('#nameplate'), text:$('#dialogueText'),
    fact:$('#dialogueFact'), hint:$('#continueHint'), choices:$('#choices'),
    progress:$('#progressLabel'), modal:$('#modal'), modalTitle:$('#modalTitle'),
    modalBody:$('#modalBody'), btnAuto:$('#btnAuto'), counter:$('#choiceCounter'),
    ending:$('#endingScreen'), endingKicker:$('#endingKicker'), endingTitle:$('#endingTitle'),
    endingLead:$('#endingLead'), endingBody:$('#endingBody'), endingNote:$('#endingNote'),
    endingStats:$('#endingStats'), chapterNote:$('#chapterNote')
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* file:// may block */ }
  }
  function hasSave() {
    try { return !!localStorage.getItem(STORE); } catch (e) { return false; }
  }
  function clearSave() {
    try { localStorage.removeItem(STORE); } catch (e) { /* ignore */ }
  }

  /* ---------------- cast layout ---------------- */
  function positions(n) {
    if (n === 1) return [50];
    if (n === 2) return [31, 69];
    if (n === 3) return [20, 50, 80];
    return [14, 38, 62, 86];
  }

  /* phe chính xếp trước (bên trái), phe phản xếp sau (bên phải) */
  function orderCast(ids) {
    return ids.map(function (id, i) { return { id: id, i: i }; })
      .sort(function (a, b) {
        var sa = SIDE[a.id] === 'ally' ? 0 : 1;
        var sb = SIDE[b.id] === 'ally' ? 0 : 1;
        return sa - sb || a.i - b.i;
      })
      .map(function (o) { return o.id; });
  }

  /* Hướng mặt theo VỊ TRÍ, không theo phe:
     nửa trái sân khấu quay sang phải, nửa phải quay sang trái
     -> hai nhân vật đang nói chuyện luôn quay mặt vào nhau và đối xứng qua trục giữa.
     Nhân vật đứng giữa (bộ ba) quay về phía người đang nói. */
  function facingFor(i, total, ids, who) {
    var mid = (total - 1) / 2;
    if (i < mid) return 'is-facing-right';
    if (i > mid) return 'is-facing-left';
    /* đứng giữa: nhìn về phía người đối thoại */
    var speaker = ids.indexOf(who);
    if (speaker === -1) speaker = 0;
    return speaker <= i ? 'is-facing-right' : 'is-facing-left';
  }

  function renderCast(node) {
    var ids = orderCast(node.cast || []);
    var pos = positions(ids.length);
    el.cast.innerHTML = '';
    el.cast.className = 'vn-cast' +
      (ids.length >= 4 ? ' is-quad' : ids.length === 3 ? ' is-trio' : '');
    ids.forEach(function (id, i) {
      var c = CHARS[id];
      if (!c) return;
      var im = document.createElement('img');
      im.className = 'vn-sprite ' + facingFor(i, ids.length, ids, node.who);
      im.src = IMG + c.img;
      im.alt = '';
      im.style.left = pos[i] + '%';
      im.style.zIndex = String(10 - Math.abs(i - (ids.length - 1) / 2) * 2);
      if (node.who === id) im.classList.add('is-speaking');
      else if (node.who === 0) im.classList.add('is-narrated');
      el.cast.appendChild(im);
    });
    if (node.confront && ids.length === 2) {
      var clash = document.createElement('span');
      clash.className = 'vn-clash is-on';
      el.cast.appendChild(clash);
    }
  }

  function renderPortrait(node) {
    if (!node.who) {
      el.portrait.innerHTML = '<span>山<br>後</span>';
      return;
    }
    var c = CHARS[node.who];
    /* ảnh gốc có mũ cao, nên dùng bản đã cắt vuông quanh mặt để khung tròn chỉ chứa mặt */
    var file = (node.face || c.face).replace('.png', '-sq.png');
    var img = document.createElement('img');
    img.src = IMG + 'portrait/' + file;
    img.alt = '';
    el.portrait.innerHTML = '';
    el.portrait.appendChild(img);
  }

  /* ---------------- choices ---------------- */
  function updateCounter() {
    var n = Object.keys(picks).length;
    if (el.counter) {
      el.counter.innerHTML = 'Lựa chọn <b>' + n + '</b>/' + TOTAL_CHOICES;
      el.counter.classList.toggle('is-hot', n > 0);
      el.counter.setAttribute('title', 'Xem lại ' + n + ' nhánh đã đi');
    }
  }

  function recordPick(nodeId, i, ch) {
    var key = nodeId + ':' + i;
    if (picks[key]) picks[key].n = (picks[key].n || 1) + 1;
    else picks[key] = { node: nodeId, i: i, label: ch.label, branch: ch.branch || '', n: 1 };
    writeJSON(PICKS_KEY, picks);
    updateCounter();
  }

  function renderChoices(node) {
    el.choices.innerHTML = '';
    var has = !!node.choices;
    el.choices.hidden = !has;
    var overlay = el.choices.parentNode;
    if (overlay) overlay.classList.toggle('has-choices', has);
    if (!has) { el.hint.style.display = ''; return; }
    el.hint.style.display = 'none';
    node.choices.forEach(function (ch, i) {
      var prev = picks[state.node + ':' + i];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'vn-choice' + (prev ? ' is-picked' : '');
      var html = '<span class="vn-choice-num">' + (prev ? '✓' : (i + 1)) + '</span><span>' + ch.label;
      if (ch.hint) html += '<span class="vn-choice-hint">' + ch.hint + '</span>';
      if (prev) {
        html += '<span class="vn-choice-picked"><b>Đã chọn lần trước</b>' +
          '<span class="vn-choice-picked-arrow">→</span>' +
          '<span>nhánh: ' + esc(prev.branch || 'không rõ') + '</span></span>';
      }
      html += '</span>';
      b.innerHTML = html;
      b.addEventListener('click', function () { choose(i); });
      el.choices.appendChild(b);
    });
  }

  /* ---------------- typewriter ---------------- */
  function typeStart(txt) {
    clearInterval(typeTimer);
    fullText = txt;
    shown = 0;
    typing = true;
    el.text.textContent = '';
    el.hint.style.opacity = '0';
    var chars = Array.from(txt);
    typeTimer = setInterval(function () {
      shown += 2;
      el.text.textContent = chars.slice(0, shown).join('');
      if (shown >= chars.length) typeEnd();
    }, 22);
  }
  function typeEnd() {
    clearInterval(typeTimer);
    typing = false;
    el.text.textContent = fullText;
    el.hint.style.opacity = '';
    if (auto && current && !current.choices && el.ending.hidden) {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(function () { advance(true); }, 1500);
    }
  }
  function typeComplete() { if (typing) typeEnd(); }

  function setTheme(theme) {
    el.stage.className = 'vn-stage theme-' + (theme || 'court');
  }

  function chapterOf(n) { return CHAPTERS[n - 1] || CHAPTERS[0]; }

  /* ---------------- navigation ---------------- */
  function goto(id, push) {
    var node = S[id];
    if (!node) return;
    if (node.ending) {
      state.chapter = node.ch;
      setTheme(node.theme || chapterOf(node.ch).theme);
      el.chapter.textContent = node.act || '';
      el.scene.textContent = node.scene || '';
      showEnding(node.ending);
      return;
    }
    if (push && state.node && state.node !== id) state.past.push(state.node);
    state.node = id;
    state.chapter = node.ch;
    state.steps++;
    current = node;
    clearTimeout(autoTimer);
    setTheme(node.theme || chapterOf(node.ch).theme);

    var act = node.act || '';
    if (act !== lastAct) {
      lastAct = act;
      el.chapter.classList.remove('is-in');
      void el.chapter.offsetWidth;
      el.chapter.classList.add('is-in');
    }
    el.chapter.textContent = act;
    el.scene.textContent = node.scene || '';
    el.name.textContent = node.who ? CHARS[node.who].name : 'DẪN CHUYỆN';
    el.dialogue.classList.toggle('is-red', !!node.red);
    el.fact.hidden = !node.fact;
    el.fact.textContent = node.fact ? ('SỬ LIỆU · ' + node.fact) : '';
    el.progress.textContent = act + ' · LƯỢT ' + state.steps;
    renderCast(node);
    renderPortrait(node);
    renderChoices(node);
    var txt = typeof node.text === 'function' ? node.text(state) : node.text;
    typeStart(txt);
    state.history.push({ name: el.name.textContent, text: txt });
    if (state.history.length > 80) state.history.shift();
    save();
  }

  function advance(force) {
    if (!el.ending.hidden) return;
    if (typing) { typeComplete(); return; }
    if (!current) return;
    if (current.choices && !force) return;
    if (current.next) goto(current.next, true);
  }

  function choose(i) {
    if (!el.ending.hidden) return;
    if (!current || !current.choices) return;
    if (typing) { typeComplete(); return; }
    var ch = current.choices[i];
    if (!ch) return;
    recordPick(state.node, i, ch);
    if (ch.action === 'home') { location.href = 'index.html'; return; }
    if (ch.action === 'ticket') { location.href = 'mua-ve.html'; return; }
    if (ch.to) goto(ch.to, true);
  }

  function back() {
    if (!el.ending.hidden) return;
    if (!state.past.length) return;
    var id = state.past.pop();
    clearTimeout(autoTimer);
    goto(id, false);
  }

  /* ---------------- ending screen ---------------- */
  function showEnding(id) {
    var e = ENDINGS[id];
    if (!e) return;
    if (found.indexOf(id) < 0) {
      found.push(id);
      writeJSON(FOUND_KEY, found);
    }
    var idx = ENDING_ORDER.indexOf(id) + 1;
    currentEnding = id;
    el.ending.classList.toggle('is-bad', e.kind !== 'canon');
    el.endingKicker.textContent = 'KẾT THÚC SỐ ' + idx + ' · ' +
      (e.kind === 'canon' ? 'BÁM THEO TƯ LIỆU' : 'NHÁNH GIẢ ĐỊNH CỦA GAME');
    el.endingTitle.textContent = e.title;
    el.endingLead.textContent = e.lead;
    el.endingBody.innerHTML = e.body;
    el.endingNote.textContent = e.note;
    el.endingStats.innerHTML =
      '<span>MỞ ĐƯỢC ' + found.length + ' / ' + TOTAL_ENDINGS + ' KẾT THÚC</span>' +
      '<span>ĐÃ ĐI ' + Object.keys(picks).length + ' / ' + TOTAL_CHOICES + ' NHÁNH</span>' +
      '<span>' + e.chapterLabel.toUpperCase() + '</span>';
    el.ending.hidden = false;
    el.ending.scrollTop = 0;
    var card = el.ending.querySelector('.vn-ending-card');
    if (card) card.scrollTop = 0;
    clearSave();
    updateCounter();
    refreshChapters();
    $('#endingRetry').focus();
  }

  function hideEnding() {
    el.ending.hidden = true;
    el.ending.classList.remove('is-bad');
  }

  /* ---------------- chapter unlocking ----------------
     Lần chơi đầu chỉ mở Chương I. Ngay khi người chơi chạm được một kết thúc
     bất kỳ (ghi vào FOUND_KEY), Chương II–IV mới mở khoá. Trạng thái đọc lại
     từ localStorage nên mở lại trang vẫn còn mở. */
  function isUnlocked() {
    return found.length > 0;
  }

  function refreshChapters() {
    if (!el.chapterGrid) return;
    var open = isUnlocked();
    var lockedCount = 0;
    Array.prototype.forEach.call(el.chapterGrid.querySelectorAll('[data-chapter]'), function (b) {
      var n = parseInt(b.getAttribute('data-chapter'), 10);
      var locked = n > 1 && !open;
      if (locked) lockedCount++;
      b.classList.toggle('is-locked', locked);
      b.setAttribute('aria-disabled', locked ? 'true' : 'false');
      if (locked) b.setAttribute('tabindex', '-1');
      else b.removeAttribute('tabindex');
      var badge = b.querySelector('.vn-ch-lock');
      if (badge) badge.hidden = !locked;
      /* tiến độ: số kết thúc đã chạm trong chương này */
      var foundEl = b.querySelector('.vn-ch-found');
      if (foundEl) {
        var hit = found.filter(function (id) { return ENDINGS[id] && ENDINGS[id].ch === n; }).length;
        var totalCh = ENDING_ORDER.filter(function (id) { return ENDINGS[id].ch === n; }).length;
        foundEl.hidden = locked || hit === 0;
        foundEl.textContent = '✓ ' + hit + '/' + totalCh + ' kết thúc';
        foundEl.classList.toggle('is-full', hit === totalCh && totalCh > 0);
      }
      if (locked) b.setAttribute('title', 'Mở một kết thúc bất kỳ để mở khoá chương này');
      else b.removeAttribute('title');
    });
    if (el.chapterNote) {
      el.chapterNote.classList.toggle('is-unlocked', open);
      el.chapterNote.innerHTML = open
        ? '<b>Đã mở khoá toàn bộ 4 chương.</b> Bạn đã chạm ' + found.length + ' / ' + TOTAL_ENDINGS +
          ' kết thúc, nên có thể nhảy vào bất kỳ chương nào để thử nhánh khác. ' +
          'Mỗi chương vẫn giữ nguyên các lựa chọn đã đánh dấu.'
        : 'Còn <b>' + lockedCount + ' chương đang khoá</b>. Hãy đi hết Chương I và chạm một kết thúc — ' +
          'kết thúc nào cũng được — để mở Chương II, III, IV.';
    }
    var playAll = $('#btnPlayAll');
    if (playAll) {
      playAll.classList.toggle('is-locked', !open);
      playAll.setAttribute('aria-disabled', open ? 'false' : 'true');
      playAll.title = open ? '' : 'Mở một kết thúc bất kỳ để mở khoá chế độ chơi liền mạch';
    }
  }

  /* ---------------- screens ---------------- */
  function showTitle() {
    el.title.hidden = false; el.chapters.hidden = true; el.game.hidden = true;
    hideEnding();
    $('#btnContinue').hidden = !hasSave();
  }
  function showHub() {
    el.title.hidden = true; el.chapters.hidden = false; el.game.hidden = true;
    hideEnding();
    refreshChapters();
  }
  function showGame() {
    el.title.hidden = true; el.chapters.hidden = true; el.game.hidden = false;
    hideEnding();
  }

  function startChapter(n) {
    var ch = chapterOf(n);
    if (!ch) return;
    if (n > 1 && !isUnlocked() && !el.chapters.hidden) {
      refreshChapters();
      if (el.chapterNote) {
        el.chapterNote.classList.add('is-shake');
        setTimeout(function () { el.chapterNote.classList.remove('is-shake'); }, 700);
      }
      return;
    }
    state.chapter = n;
    state.node = ch.start;
    state.past = [];
    state.steps = 0;
    showGame();
    goto(ch.start, false);
  }
  function startNew() {
    clearSave();
    state = { chapter:1, node:'c1a', past:[], history:[], steps:0 };
    startChapter(1);
  }
  function continueGame() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE) || 'null');
      if (!s || !S[s.node] || S[s.node].ending) { startNew(); return; }
      state = s;
      state.past = state.past || [];
      state.history = state.history || [];
      state.chapter = state.chapter || (S[state.node] ? S[state.node].ch : 1);
    } catch (e) { startNew(); return; }
    showGame();
    goto(state.node, false);
  }

  /* ---------------- modals ---------------- */
  function openModal(kind) {
    var title = '', body = '';

    if (kind === 'roster') {
      title = 'BỐN NHÂN VẬT · GHÉP ẢNH TRÁI → PHẢI';
      body = '<div class="vn-char-grid">';
      [1, 2, 3, 4].forEach(function (id) {
        var c = CHARS[id];
        body += '<article class="vn-char-card"><img src="' + IMG + c.img + '" alt="">' +
          '<div><h3>' + c.name + '</h3><em>' + c.role + '</em><p>' + c.desc + '</p></div></article>';
      });
      body += '</div><p class="vn-note">Thứ tự ghép theo đúng tài nguyên hình ảnh bạn cung cấp, từ trái sang phải: ' +
        '<strong>Đổng Kim Lân · Tạ Ôn Đình · Khương Linh Tá · Tạ Thiên Lăng</strong>. ' +
        'Trên sân khấu, phe chính (Lân, Linh Tá) luôn đứng bên trái và quay mặt sang phải; ' +
        'phe phản (Ôn Đình, Thiên Lăng) luôn đứng bên phải và quay mặt sang trái — nên hai người đối đầu tự động quay mặt vào nhau. ' +
        'Vai trò và số phận từng người đối chiếu từ [1] Wikipedia tiếng Việt · San Hậu và [2] Vietnam News (18/01/2026). ' +
        'Theo [2], mặt nạ đỏ trong tuồng thường báo hiệu anh hùng — khớp với ảnh 1 và ảnh 3.</p>';

    } else if (kind === 'sources') {
      title = 'TƯ LIỆU &amp; NGUỒN THAM KHẢO';
      body = '<p>Khung sự kiện trong game được đối chiếu từ hai nguồn:</p><ul>' +
        '<li><strong>[1]</strong> <a href="https://vi.wikipedia.org/wiki/San_H%E1%BA%ADu" target="_blank" rel="noopener noreferrer">Wikipedia tiếng Việt · San Hậu</a> — nội dung, cấu trúc 3 hồi, nhân vật, tác giả và niên đại.</li>' +
        '<li><strong>[2]</strong> <a href="https://ovietnam.vietnamnews.vn/tuong-the-noble-art-of-viet-nam-post395712.html" target="_blank" rel="noopener noreferrer">Vietnam News · Tuồng, the noble art of Việt Nam (18/01/2026)</a> — ngón tay của Kim Lân, cảnh Linh Tá ôm đầu tiếp tục hát, ánh sáng dẫn đường, quy ước mặt đỏ.</li>' +
        '<li>Danh mục đầy đủ trên trang giới thiệu: <a href="index.html#nguon-tham-khao">Tư liệu tham khảo [1]–[5]</a>.</li></ul>' +
        '<p><strong>Phông sân khấu</strong> — ảnh gốc tải từ Wikimedia Commons, đã cắt và chỉnh màu cho hợp không khí vở diễn; bản chỉnh lại được phát hành theo đúng giấy phép của ảnh gốc:</p><ul>' +
        '<li>Sảnh điện — <a href="https://commons.wikimedia.org/wiki/File:DGJ_1196_-_Throne_Room_(3445011603).jpg" target="_blank" rel="noopener noreferrer">DGJ 1196 – Throne Room</a>, Dennis G. Jarvis, CC BY-SA 2.0.</li>' +
        '<li>Điện Thái Hòa — <a href="https://commons.wikimedia.org/wiki/File:Palace_of_Supreme_Harmony_(Dien_Thai_Hoa),_Nguyen_Dynasty_Forbidden_City,_Hue_(15436857392).jpg" target="_blank" rel="noopener noreferrer">Palace of Supreme Harmony</a>, Gary Todd, CC0.</li>' +
        '<li>Cổng đá — <a href="https://commons.wikimedia.org/wiki/File:Hue_Vietnam_Citadel-of-Hu%E1%BA%BF-05.jpg" target="_blank" rel="noopener noreferrer">Hue Vietnam Citadel-of-Huế-05</a>, CEphoto – Uwe Aranas, CC BY-SA 3.0.</li>' +
        '<li>Đèo — <a href="https://commons.wikimedia.org/wiki/File:Hai_Van_Pass_in_dense_fog,_Vietnam.jpg" target="_blank" rel="noopener noreferrer">Hai Van Pass in dense fog</a>, Vyacheslav Argenberg, CC BY 4.0.</li>' +
        '<li>Cổng Bắc thành nhà Hồ — <a href="https://commons.wikimedia.org/wiki/File:C%E1%BB%95ng_B%E1%BA%AFc_th%C3%A0nh_nh%C3%A0_H%E1%BB%93_.jpg" target="_blank" rel="noopener noreferrer">Cổng Bắc thành nhà Hồ</a>, Gieng Cung, CC BY-SA 4.0.</li>' +
        '<li>Ngọ Môn — <a href="https://commons.wikimedia.org/wiki/File:Ng%E1%BB%8D_M%C3%B4n_Hu%E1%BA%BF_-_NKS.jpg" target="_blank" rel="noopener noreferrer">Ngọ Môn Huế – NKS</a>, NKSTTSSHNVN, CC BY-SA 4.0.</li></ul>' +
        '<p class="vn-note"><strong>Phân biệt ba lớp nội dung:</strong> (a) sự kiện có chú thích [1]/[2]; ' +
        '(b) lời thoại và cảm xúc nhân vật là <strong>chuyển ngữ kịch tính hoá do game viết lại</strong>, không phải nguyên văn kịch bản tuồng; ' +
        '(c) bảy kết thúc: chỉ <strong>kết thúc 1</strong> bám theo tư liệu, sáu kết thúc còn lại là nhánh giả định do game tạo ra và đều được ghi rõ. ' +
        'Tích tuồng hoàn toàn là tác phẩm tưởng tượng; niên đại và tác giả vẫn còn ý kiến khác nhau. ' +
        'Hình ảnh nhân vật, hộp thoại và nút chọn do người thiết kế cung cấp. ' +
        'Đây là <strong>minh hoạ giao diện</strong>, không phải suất diễn, vé hay ấn phẩm chính thức.</p>';

    } else if (kind === 'endings') {
      title = 'BẢNG KẾT THÚC';
      body = '<div class="vn-meter"><i style="width:' +
        Math.round(found.length / TOTAL_ENDINGS * 100) + '%"></i></div>' +
        '<p>Đã mở <strong>' + found.length + '</strong> / ' + TOTAL_ENDINGS + ' kết thúc. ' +
        'Kết thúc <strong>1</strong> bám theo tư liệu; sáu kết thúc còn lại là nhánh giả định, mỗi nhánh ứng với một lựa chọn sai.</p>' +
        '<ul class="vn-ending-list">';
      ENDING_ORDER.forEach(function (id, i) {
        var e = ENDINGS[id];
        var got = found.indexOf(id) >= 0;
        body += '<li class="vn-ending-item ' + (got ? 'is-found' : 'is-locked') + '">' +
          '<span class="vn-ending-idx">' + (got ? (i + 1) : '?') + '</span><div>' +
          '<h4>' + (got ? esc(e.title) : 'CHƯA MỞ') + '</h4>' +
          '<p>' + (got ? esc(e.lead) : esc(e.hint)) + '</p>' +
          '<em>' + (got
            ? (e.kind === 'canon' ? 'BÁM TƯ LIỆU' : 'NHÁNH GIẢ ĐỊNH') + ' · mở ở ' + e.chapterLabel
            : 'Gợi ý: ' + e.chapterLabel) + '</em>' +
          '</div></li>';
      });
      body += '</ul><p class="vn-note">Bấm vào một phương án đã đi sẽ thấy nhãn vàng ghi rõ nhánh nó dẫn tới. ' +
        'Chọn phương án khác ở cùng chốt để mở kết thúc khác.</p>';

    } else if (kind === 'picks') {
      var keys = Object.keys(picks);
      title = 'NHỮNG NHÁNH BẠN ĐÃ ĐI';
      body = '<div class="vn-meter"><i style="width:' +
        Math.round(keys.length / TOTAL_CHOICES * 100) + '%"></i></div>' +
        '<p>Đã chọn <strong>' + keys.length + '</strong> / ' + TOTAL_CHOICES + ' phương án. ' +
        'Mỗi lần chơi lại, phương án đã chọn được đánh dấu vàng kèm tên nhánh nó dẫn tới — chọn phương án khác để rẽ sang kết thúc khác.</p>';
      if (!keys.length) {
        body += '<ul class="vn-branch-list"><li class="is-empty">' +
          '<span class="vn-branch-idx">0</span><span>Chưa chọn phương án nào. Bắt đầu chơi để hệ thống ghi lại từng nhánh.</span>' +
          '</li></ul>';
      } else {
        body += '<ul class="vn-branch-list">';
        keys.forEach(function (k, idx) {
          var p = picks[k];
          body += '<li><span class="vn-branch-idx">' + (idx + 1) + '</span><span>' +
            '<b>' + esc(p.label) + '</b>' +
            '<span>→ nhánh: ' + esc(p.branch || '—') + ' · đã chọn ' + (p.n || 1) + ' lần</span>' +
            '</span></li>';
        });
        body += '</ul>';
      }

    } else {
      title = 'LỊCH SỬ LỜI THOẠI';
      var list = state.history.slice(-30);
      if (!list.length) body = '<p>Chưa có lời thoại nào.</p>';
      else {
        body = '<ul class="vn-history-list">';
        list.forEach(function (h) {
          body += '<li><b>' + h.name + '</b>' + esc(h.text) + '</li>';
        });
        body += '</ul>';
      }
    }

    el.modalTitle.innerHTML = title;
    el.modalBody.innerHTML = body;
    el.modal.hidden = false;
    $('#modalClose').focus();
  }
  function closeModal() { el.modal.hidden = true; }

  /* ---------------- events ---------------- */
  $('#btnStart').addEventListener('click', showHub);
  $('#btnContinue').addEventListener('click', continueGame);
  if (hasSave()) $('#btnContinue').hidden = false;

  Array.prototype.forEach.call(el.chapterGrid.querySelectorAll('[data-chapter]'), function (b) {
    b.addEventListener('click', function () { startChapter(parseInt(b.getAttribute('data-chapter'), 10)); });
  });
  $('#btnPlayAll').addEventListener('click', function () {
    if (!isUnlocked()) { refreshChapters(); return; }
    startChapter(1);
  });
  $('#btnChapterBack').addEventListener('click', showTitle);
  $('#btnHub').addEventListener('click', showHub);

  document.querySelectorAll('[data-open]').forEach(function (b) {
    b.addEventListener('click', function () { openModal(b.getAttribute('data-open')); });
  });
  $('#modalClose').addEventListener('click', closeModal);
  el.modal.addEventListener('click', function (e) { if (e.target === el.modal) closeModal(); });

  $('#endingRetry').addEventListener('click', function () {
    var ch = (currentEnding && ENDINGS[currentEnding]) ? ENDINGS[currentEnding].ch : 1;
    startChapter(ch);
  });
  $('#endingOthers').addEventListener('click', function () { openModal('endings'); });
  $('#endingHub').addEventListener('click', showHub);

  el.dialogue.addEventListener('click', function () { advance(false); });
  el.dialogue.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); advance(false); }
  });
  $('#btnBack').addEventListener('click', back);
  $('#btnSkip').addEventListener('click', function () { if (typing) typeComplete(); else advance(false); });
  $('#btnRestart').addEventListener('click', function () { startChapter(state.chapter || 1); });
  el.btnAuto.addEventListener('click', function () {
    auto = !auto;
    el.btnAuto.classList.toggle('is-on', auto);
    el.btnAuto.textContent = auto ? 'Đang tự động' : 'Tự động';
    if (auto && !typing) advance(true);
  });

  document.addEventListener('keydown', function (e) {
    if (!el.modal.hidden) {
      if (e.key === 'Escape') closeModal();
      return;
    }
    /* màn chọn chương: 1–4 chọn nhanh, Esc về màn hình đầu */
    if (!el.chapters.hidden) {
      if (e.key === 'Escape') { showTitle(); return; }
      if (e.key >= '1' && e.key <= '4') {
        var n = parseInt(e.key, 10);
        if (n === 1 || isUnlocked()) startChapter(n);
        else if (el.chapterNote) {
          el.chapterNote.classList.remove('is-shake');
          void el.chapterNote.offsetWidth;
          el.chapterNote.classList.add('is-shake');
        }
        return;
      }
      return;
    }
    if (el.game.hidden) return;
    if (!el.ending.hidden) {
      if (e.key === 'Escape') showHub();
      return;
    }
    if (e.key === 'Escape') { showHub(); return; }
    if (e.key >= '1' && e.key <= '4' && current && current.choices) {
      choose(parseInt(e.key, 10) - 1);
      return;
    }
    if ((e.key === ' ' || e.key === 'Enter') && (e.target === document.body || e.target === el.game)) {
      e.preventDefault();
      advance(false);
    }
    if (e.key === 'h' || e.key === 'H') openModal('history');
    if (e.key === 'a' || e.key === 'A') el.btnAuto.click();
  });

  /* deep-link: visual-novel.html#chuong-2 starts that chapter */
  (function initFromHash() {
    var m = /^#chuong-([1-4])$/.exec(location.hash || '');
    updateCounter();
    if (m) { startChapter(parseInt(m[1], 10)); return; }
    if (location.hash === '#hub') showHub();
  })();

  /* expose a tiny hook for automated interaction checks */
  window.__vn = {
    go: function (id) { showGame(); goto(id, false); },
    startChapter: startChapter,
    showHub: showHub,
    state: function () { return state; },
    node: function () { return state.node; },
    chapter: function () { return state.chapter; },
    choices: function () { return current && current.choices ? current.choices.length : 0; },
    choose: choose,
    advance: advance,
    complete: typeComplete,
    theme: function () { return el.stage.className; },
    scene: function () {
      var bg = document.querySelector('.vn-scene-bg');
      return bg ? getComputedStyle(bg).backgroundImage : '';
    },
    facing: function () {
      return [].map.call(document.querySelectorAll('.vn-sprite'), function (s) { return s.className; });
    },
    clash: function () { return !!document.querySelector('.vn-clash'); },
    picks: function () { return picks; },
    found: function () { return found.slice(); },
    counter: function () { return el.counter ? el.counter.textContent : ''; },
    endingVisible: function () { return !el.ending.hidden; },
    endingId: function () { return el.endingTitle.textContent; },
    openModal: openModal,
    totalChoices: TOTAL_CHOICES,
    totalEndings: TOTAL_ENDINGS
  };
})();
