/* ============================================================================
   Sơn Hậu — Bộ báo cáo đầy đủ (v2)  ·  Figma plugin
   46 ảnh 1440 × 900 (gồm 14 khung sổ lưu niệm, 2 bảng phông chữ, 2 bảng tông màu)
   + 8 thẻ bài PNG để riêng  →  page "sản phẩm cuối".
   Chạy: Plugins → Development → Import plugin from manifest… → manifest.json
   ========================================================================== */

const BASE = 'https://trannguyenkhacduy1618.github.io/son-hau/figma/v2/';
const CARD_BASE = 'https://trannguyenkhacduy1618.github.io/son-hau/figma/the-bai/';

const W0 = 1440, H0 = 900;

/* --- 46 ảnh, tất cả 1440 × 900 ------------------------------------------ */
const SCREENS = [
  { n: '01', name: 'Trang chủ — poster mở đầu',        file: '01-trang-chu-poster.png' },
  { n: '02', name: 'Trang chủ — mở đầu',               file: '02-trang-chu-mo-dau.png' },
  { n: '03', name: 'Trang chủ — vở diễn',              file: '03-trang-chu-vo-dien.png' },
  { n: '04', name: 'Trang chủ — nghệ thuật',           file: '04-trang-chu-nghe-thuat.png' },
  { n: '05', name: 'Trang chủ — bốn chương',           file: '05-trang-chu-bon-chuong.png' },
  { n: '06', name: 'Trang chủ — nhân vật',             file: '06-trang-chu-nhan-vat.png' },
  { n: '07', name: 'Trang chủ — hành trình quảng bá',  file: '07-trang-chu-hanh-trinh.png' },
  { n: '08', name: 'Trang chủ — ảnh diễn',             file: '08-trang-chu-anh-dien.png' },
  { n: '09', name: 'Trang chủ — poster & báo chí',     file: '09-trang-chu-poster.png' },
  { n: '10', name: 'Trang chủ — khối mua vé',          file: '10-trang-chu-mua-ve.png' },
  { n: '11', name: 'Trang chủ — khối visual novel',    file: '11-trang-chu-visual-novel.png' },
  { n: '12', name: 'Trang chủ — khối sổ lưu niệm',     file: '12-trang-chu-so-luu-niem.png' },
  { n: '13', name: 'Trang chủ — chân trang',           file: '13-trang-chu-chan-trang.png' },

  { n: '14', name: 'Đặt vé — mở đầu',                  file: '14-dat-ve-mo-dau.png' },
  { n: '15', name: 'Đặt vé — sơ đồ chọn ghế',          file: '15-dat-ve-so-do-ghe.png' },
  { n: '16', name: 'Đặt vé — lịch diễn',               file: '16-dat-ve-lich-dien.png' },
  { n: '17', name: 'Đặt vé — biểu mẫu',                file: '17-dat-ve-bieu-mau.png' },

  { n: '18', name: 'Visual novel — màn hình đầu',      file: '18-vn-man-hinh-dau.png' },
  { n: '19', name: 'Visual novel — chọn chương',       file: '19-vn-chon-chuong.png' },
  { n: '20', name: 'Visual novel — màn chơi',          file: '20-vn-man-choi.png' },
  { n: '21', name: 'Visual novel — kết thúc',          file: '21-vn-ket-thuc.png' },

  { n: '22', name: 'Sổ lưu niệm — mở từ trang chủ',    file: '22-so-mo-tu-trang-chu.png' },
  { n: '23', name: 'Sổ lưu niệm — bìa đóng',           file: '23-so-bia-dong.png' },
  { n: '24', name: 'Sổ lưu niệm — trang 02–03',        file: '24-so-trang-02-03.png' },
  { n: '25', name: 'Sổ lưu niệm — trang 04–05',        file: '25-so-trang-04-05.png' },
  { n: '26', name: 'Sổ lưu niệm — trang 06–07',        file: '26-so-trang-06-07.png' },
  { n: '27', name: 'Sổ lưu niệm — trang 08–09',        file: '27-so-trang-08-09.png' },
  { n: '28', name: 'Sổ lưu niệm — trang 10–11',        file: '28-so-trang-10-11.png' },
  { n: '29', name: 'Sổ lưu niệm — trang 12–13',        file: '29-so-trang-12-13.png' },
  { n: '30', name: 'Sổ lưu niệm — trang 14–15',        file: '30-so-trang-14-15.png' },
  { n: '31', name: 'Sổ lưu niệm — trang 16–17',        file: '31-so-trang-16-17.png' },
  { n: '32', name: 'Sổ lưu niệm — trang 18–19',        file: '32-so-trang-18-19.png' },
  { n: '33', name: 'Sổ lưu niệm — trang 20–21',        file: '33-so-trang-20-21.png' },
  { n: '34', name: 'Sổ lưu niệm — trang 22–23',        file: '34-so-trang-22-23.png' },
  { n: '35', name: 'Sổ lưu niệm — bìa sau',            file: '35-so-bia-sau.png' },

  { n: '36', name: 'Bảng trình bày logo',              file: '36-bang-logo.png' },

  { n: '37', name: 'Điện thoại — trang chủ',           file: '37-dt-trang-chu.png' },
  { n: '38', name: 'Điện thoại — mở đầu',              file: '38-dt-mo-dau.png' },
  { n: '39', name: 'Điện thoại — đặt vé',              file: '39-dt-dat-ve.png' },
  { n: '40', name: 'Điện thoại — VN màn chơi',         file: '40-dt-vn-choi.png' },
  { n: '41', name: 'Điện thoại — VN kết thúc',         file: '41-dt-vn-ket-thuc.png' },
  { n: '42', name: 'Điện thoại — khối sổ lưu niệm',    file: '42-dt-so-luu-niem.png' },

  { n: '43', name: 'Bảng phông chữ — bộ hiển thị',     file: '43-bang-phong-chu-1.png' },
  { n: '44', name: 'Bảng phông chữ — bộ nội dung',     file: '44-bang-phong-chu-2.png' },
  { n: '45', name: 'Bảng tông màu — bảng màu gốc',     file: '45-bang-tong-mau-1.png' },
  { n: '46', name: 'Bảng tông màu — nền & chuyển sắc', file: '46-bang-tong-mau-2.png' }
];

const SECTIONS = [
  { title: 'Trang chủ',    note: '13 màn hình · 1440 × 900', cols: 3, from: 0,  to: 13 },
  { title: 'Đặt vé',       note: '4 màn hình · 1440 × 900',  cols: 2, from: 13, to: 17 },
  { title: 'Visual novel', note: '4 màn hình · 1440 × 900',  cols: 2, from: 17, to: 21 },
  { title: 'Sổ lưu niệm',  note: '14 khung · bìa, 11 mặt sách và bìa sau · 1440 × 900', cols: 3, from: 21, to: 35 },
  { title: 'Bảng logo',    note: '1 màn hình · 1440 × 900',  cols: 1, from: 35, to: 36 },
  { title: 'Điện thoại',   note: '6 màn hình · đặt trong khung 1440 × 900', cols: 3, from: 36, to: 42 },
  { title: 'Phông chữ',    note: '2 bảng · 4 họ chữ, 5 độ đậm, thang cỡ chữ', cols: 2, from: 42, to: 44 },
  { title: 'Tông màu',     note: '2 bảng · 33 mã màu và 4 lớp nền', cols: 2, from: 44, to: 46 }
];

/* --- 8 thẻ bài ----------------------------------------------------------- */
const CARD_ROWS = [
  { title: 'Thẻ chương — 4 lá', note: '1216 × 1880 px · PNG tách lẻ', items: [
    { n: 'C1',  name: 'Chương I — Yến tiệc',       file: '01-chuong-1-yen-tiec.png',     w: 1216, h: 1880 },
    { n: 'C2',  name: 'Chương II — Mưu cứu giá',   file: '02-chuong-2-muu-cuu-gia.png',  w: 1216, h: 1880 },
    { n: 'C3',  name: 'Chương III — Ngọn đuốc',    file: '03-chuong-3-ngon-duoc.png',    w: 1216, h: 1880 },
    { n: 'C4',  name: 'Chương IV — Thành San Hậu', file: '04-chuong-4-thanh-san-hau.png', w: 1216, h: 1880 }
  ]},
  { title: 'Thẻ nhân vật — 4 lá', note: '414 × 586 px · PNG tách lẻ', items: [
    { n: 'NV1', name: 'Đổng Kim Lân',   file: '05-dong-kim-lan.png',   w: 414, h: 586 },
    { n: 'NV2', name: 'Tạ Ôn Đình',     file: '06-ta-on-dinh.png',     w: 414, h: 586 },
    { n: 'NV3', name: 'Khương Linh Tá', file: '07-khuong-linh-ta.png', w: 414, h: 586 },
    { n: 'NV4', name: 'Tạ Thiên Lăng',  file: '08-ta-thien-lang.png',  w: 414, h: 586 }
  ]}
];
const CARD_H = 1000;

/* --- bảng màu để tạo Figma color styles --------------------------------- */
const PALETTE = [
  ['Xanh hoàng gia/blue-900', 0x06, 0x0F, 0x52], ['Xanh hoàng gia/blue-800', 0x0A, 0x18, 0x70],
  ['Xanh hoàng gia/blue-700', 0x0E, 0x1E, 0x96], ['Xanh hoàng gia/blue-600', 0x16, 0x30, 0xC4],
  ['Xanh hoàng gia/blue-500', 0x2B, 0x49, 0xE0], ['Xanh hoàng gia/blue-400', 0x5B, 0x74, 0xEE],
  ['Xanh hoàng gia/blue-300', 0x8B, 0x9D, 0xF5], ['Xanh hoàng gia/blue-200', 0xBC, 0xC7, 0xFA],
  ['Xanh hoàng gia/blue-100', 0xDE, 0xE4, 0xFD], ['Xanh hoàng gia/blue-50',  0xEF, 0xF2, 0xFF],
  ['Xanh hoàng gia/mã gốc',   0x08, 0x18, 0x98],
  ['Đỏ son/red-900', 0x3E, 0x08, 0x05], ['Đỏ son/red-700', 0x6E, 0x12, 0x0C],
  ['Đỏ son/mã gốc',  0xB8, 0x24, 0x1A], ['Đỏ son/red-500', 0xD6, 0x3A, 0x2C],
  ['Đỏ son/red-300', 0xEE, 0x8A, 0x7F], ['Đỏ son/red-200', 0xF6, 0xBD, 0xB6],
  ['Đỏ son/red-50',  0xFD, 0xED, 0xEB],
  ['Vàng kim/gold-900', 0x4A, 0x2E, 0x0A], ['Vàng kim/gold-700', 0x8A, 0x5A, 0x16],
  ['Vàng kim/mã gốc',   0xD8, 0x98, 0x38], ['Vàng kim/gold-500', 0xE8, 0xAE, 0x4E],
  ['Vàng kim/poster',   0xF7, 0xD1, 0x67], ['Vàng kim/gold-300', 0xF3, 0xCE, 0x8C],
  ['Vàng kim/gold-200', 0xF8, 0xE2, 0xB8], ['Vàng kim/gold-50',  0xFD, 0xF4, 0xE4],
  ['Trung tính/black', 0x08, 0x08, 0x0E], ['Trung tính/ink', 0x14, 0x18, 0x26],
  ['Trung tính/muted', 0x9D, 0xA8, 0xCC], ['Trung tính/paper', 0xFB, 0xF3, 0xE4],
  ['Trung tính/cream', 0xFF, 0xF7, 0xE9], ['Trung tính/on-silk', 0xF6, 0xEC, 0xD9],
  /* viền mảnh trên nền giấy: vàng gốc ở 28% — phần tử thứ 5 là độ đục */
  ['Trung tính/line', 0xD8, 0x98, 0x38, 0.28]
];

/* --- hình học bảng ------------------------------------------------------- */
const CONTENT_W = 4960;
const GAP_X = 140;
const CAPTION_H = 62;
const GAP_Y = 120;
const HEADER_H = 190;
const SECTION_GAP = 130;
const PAD = 80;

const C = {
  bg:    { r: 0.024, g: 0.059, b: 0.322 },   // #060F52
  gold:  { r: 0.910, g: 0.682, b: 0.306 },   // #E8AE4E
  cream: { r: 0.965, g: 0.937, b: 0.890 },
  mute:  { r: 0.616, g: 0.639, b: 0.741 }
};
const solid = (c, o) => [{ type: 'SOLID', color: c, opacity: o === undefined ? 1 : o }];
const rgb = ([n, r, g, b]) => ({ name: n, color: { r: r / 255, g: g / 255, b: b / 255 } });

/* ======================================================================== */
(async () => {
  try {
    await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });
    await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
    await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });

    let page = figma.root.children.find(p =>
      p.name.toLowerCase().includes('sản phẩm cuối') ||
      p.name.toLowerCase().includes('san pham cuoi'));
    if (!page) {
      page = figma.createPage();
      page.name = 'sản phẩm cuối';
    }
    figma.currentPage = page;

    /* --- màu: tạo paint style để dùng lại (bỏ qua nếu Figma chặn) --------- */
    let styleCount = 0;
    try {
      for (const p of PALETTE) {
        const { name, color } = rgb(p);
        if (figma.getLocalPaintStyles().some(s => s.name === name)) continue;
        const st = figma.createPaintStyle();
        st.name = name;
        st.paints = [p.length > 4
          ? { type: 'SOLID', color, opacity: p[4] }
          : { type: 'SOLID', color }];
        styleCount++;
      }
    } catch (e) { /* bản Figma cũ không cho tạo style — không sao */ }

    let top = 0;
    /* Chạy lại thì THAY bảng cũ cùng tên, không đẻ thêm bảng trùng.
       Bảng của bản cũ ("Bộ màn hình sản phẩm cuối") khác tên nên vẫn được giữ. */
    const BOARD_NAME = 'SƠN HẬU · Bộ báo cáo đầy đủ v2';
    let reuseY = null;
    const prev = page.children.find(c => c.name === BOARD_NAME);
    if (prev) { reuseY = prev.y; prev.remove(); }
    if (reuseY === null && page.children.length > 0) {
      let maxY = 0;
      for (const ch of page.children) maxY = Math.max(maxY, ch.y + ch.height);
      top = maxY + 400;
    }

    const img = {};
    const total = SCREENS.length + CARD_ROWS.reduce((a, r) => a + r.items.length, 0);
    let done = 0;
    figma.notify('Đang tải ' + total + ' ảnh…', { timeout: 4000 });

    for (const s of SCREENS) {
      const res = await fetch(BASE + s.file);
      if (!res.ok) throw new Error('Không tải được ' + s.file + ' (HTTP ' + res.status + ')');
      img[s.file] = figma.createImage(new Uint8Array(await res.arrayBuffer()));
      figma.notify('Đang tải ' + (++done) + '/' + total, { timeout: 900 });
    }
    for (const row of CARD_ROWS) {
      for (const c of row.items) {
        const res = await fetch(CARD_BASE + c.file);
        if (!res.ok) throw new Error('Không tải được ' + c.file + ' (HTTP ' + res.status + ')');
        img[c.file] = figma.createImage(new Uint8Array(await res.arrayBuffer()));
        figma.notify('Đang tải ' + (++done) + '/' + total, { timeout: 900 });
      }
    }

    const board = figma.createFrame();
    board.name = BOARD_NAME;
    board.fills = solid(C.bg);
    board.clipsContent = false;
    page.appendChild(board);
    board.x = 0;
    board.y = reuseY !== null ? reuseY : top;

    const addText = (parent, str, x, y, opts) => {
      const t = figma.createText();
      t.fontName = { family: 'Inter', style: opts.weight || 'Regular' };
      t.characters = str;
      t.fontSize = opts.size;
      t.fills = solid(opts.color || C.cream, opts.opacity);
      if (opts.letterSpacing) t.letterSpacing = { value: opts.letterSpacing, unit: 'PIXELS' };
      t.textAutoResize = 'WIDTH_AND_HEIGHT';
      parent.appendChild(t);
      t.x = x; t.y = y;
      return t;
    };

    /* --- khối bìa -------------------------------------------------------- */
    let cursorY = PAD;
    addText(board, 'SƠN HẬU', PAD, cursorY, { size: 132, weight: 'Bold', letterSpacing: 6 });
    cursorY += 168;
    addText(board, 'Bộ báo cáo sản phẩm cuối · tuồng cổ Việt Nam', PAD, cursorY,
      { size: 40, weight: 'Medium', color: C.gold });
    cursorY += 66;
    addText(board, '46 ảnh 1440 × 900 · gồm 14 khung sổ lưu niệm, 2 bảng phông chữ, 2 bảng tông màu · 8 thẻ bài PNG để riêng',
      PAD, cursorY, { size: 26, color: C.mute });
    cursorY += 60;
    addText(board, 'Trang chủ  ·  Đặt vé  ·  Visual novel  ·  Sổ lưu niệm  ·  Bảng logo  ·  Điện thoại  ·  Phông chữ  ·  Tông màu',
      PAD, cursorY, { size: 22, color: C.mute, opacity: 0.8 });
    cursorY += 96;

    /* --- chia cột: tối ưu điểm cắt, cân chiều cao ------------------------ */
    const columnize = (items, cols) => {
      const n = items.length, k = Math.min(cols, n);
      if (k <= 1) return [items];
      const h = items.map(it => it.h + CAPTION_H + GAP_Y);
      const pre = [0];
      for (let i = 0; i < n; i++) pre.push(pre[i] + h[i]);
      const sum = (a, b) => pre[b] - pre[a];
      const memo = new Map();
      const best = (start, left) => {
        if (left === 1) return { cost: sum(start, n), cuts: [] };
        const key = start + ':' + left;
        if (memo.has(key)) return memo.get(key);
        let res = null;
        for (let end = start + 1; end <= n - left + 1; end++) {
          const rest = best(end, left - 1);
          const cost = Math.max(sum(start, end), rest.cost);
          if (!res || cost < res.cost) res = { cost, cuts: [end, ...rest.cuts] };
        }
        memo.set(key, res);
        return res;
      };
      const r = best(0, k);
      const cuts = [0, ...r.cuts, n];
      const out = [];
      for (let i = 0; i < cuts.length - 1; i++) out.push(items.slice(cuts[i], cuts[i + 1]));
      return out;
    };

    const addShot = (x, y, w, h, name, caption, file) => {
      const frame = figma.createFrame();
      frame.name = name;
      frame.fills = [{ type: 'IMAGE', imageHash: img[file].hash, scaleMode: 'FILL' }];
      frame.clipsContent = true;
      board.appendChild(frame);
      frame.resize(w, h);
      frame.x = x; frame.y = y;

      const cap = figma.createText();
      cap.fontName = { family: 'Inter', style: 'Medium' };
      cap.characters = caption;
      cap.fontSize = 26;
      cap.fills = solid(C.cream, 0.92);
      cap.textAutoResize = 'WIDTH_AND_HEIGHT';
      board.appendChild(cap);
      cap.x = x; cap.y = y + h + 22;
    };

    /* --- 46 ảnh ---------------------------------------------------------- */
    for (const sec of SECTIONS) {
      const items = SCREENS.slice(sec.from, sec.to).map(s => ({ s, w: W0, h: H0 }));

      addText(board, sec.title.toUpperCase(), PAD, cursorY,
        { size: 54, weight: 'Bold', color: C.gold, letterSpacing: 2 });
      addText(board, sec.note, PAD + 4, cursorY + 66, { size: 24, color: C.mute });
      cursorY += HEADER_H;

      const cols = columnize(items, sec.cols);
      const colW = cols.map(c => Math.max(...c.map(it => it.w)));
      const totalW = colW.reduce((a, b) => a + b, 0) + GAP_X * (cols.length - 1);
      let x = Math.max(PAD, Math.round((CONTENT_W - totalW) / 2));

      for (let ci = 0; ci < cols.length; ci++) {
        let y = cursorY;
        for (const it of cols[ci]) {
          addShot(x, y, it.w, it.h, `${it.s.n} · ${it.s.name}`,
                  `${it.s.n} — ${it.s.name}`, it.s.file);
          y += it.h + CAPTION_H + GAP_Y;
        }
        x += colW[ci] + GAP_X;
      }
      cursorY += Math.max(...cols.map(c =>
        c.reduce((a, it) => a + it.h + CAPTION_H + GAP_Y, 0))) + SECTION_GAP;
    }

    /* --- 8 thẻ bài ------------------------------------------------------- */
    cursorY += 60;
    addText(board, 'THẺ BÀI', PAD, cursorY,
      { size: 54, weight: 'Bold', color: C.gold, letterSpacing: 2 });
    addText(board, '8 lá PNG để riêng · không ghép vào ảnh báo cáo', PAD + 4, cursorY + 66,
      { size: 24, color: C.mute });
    cursorY += HEADER_H + 30;

    for (const row of CARD_ROWS) {
      const dims = row.items.map(c => ({ c, w: Math.round(c.w * CARD_H / c.h), h: CARD_H }));
      const totalW = dims.reduce((a, d) => a + d.w, 0) + GAP_X * (dims.length - 1);
      let x = Math.max(PAD, Math.round((CONTENT_W - totalW) / 2));

      addText(board, row.title, x, cursorY, { size: 30, weight: 'Medium', color: C.mute });
      addText(board, row.note, x + 360, cursorY + 6, { size: 22, color: C.mute, opacity: 0.75 });
      cursorY += 70;

      for (const d of dims) {
        addShot(x, cursorY, d.w, d.h, `${d.c.n} · ${d.c.name}`,
                `${d.c.n} — ${d.c.name}`, d.c.file);
        x += d.w + GAP_X;
      }
      cursorY += CARD_H + CAPTION_H + 110;
    }

    board.resize(CONTENT_W, cursorY + PAD);
    figma.viewport.scrollAndZoomIntoView([board]);
    figma.notify(
      `Xong · 46 ảnh + 8 thẻ bài` + (styleCount ? ` · ${styleCount} color style` : '') +
      ` → page “${page.name}”`, { timeout: 6000 });
    setTimeout(() => figma.closePlugin(), 1800);
  } catch (err) {
    figma.notify('Lỗi: ' + err.message, { error: true, timeout: 12000 });
    figma.closePlugin('Lỗi: ' + err.message);
  }
})();
