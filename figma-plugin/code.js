/* ============================================================================
   Sơn Hậu — Bộ màn hình  ·  Figma plugin
   Đẩy 26 ảnh báo cáo (tất cả đúng 1440 × 900) + 8 thẻ bài PNG để riêng
   vào page "sản phẩm cuối". Mỗi màn là một frame có tên đầy đủ + ghi chú.
   Chạy: Plugins → Development → Import plugin from manifest… → manifest.json
   ========================================================================== */

const BASE = 'https://trannguyenkhacduy1618.github.io/son-hau/figma/1440/';
const CARD_BASE = 'https://trannguyenkhacduy1618.github.io/son-hau/figma/the-bai/';

/* --- 26 ảnh báo cáo, tất cả 1440 × 900 ---------------------------------- */
const W0 = 1440, H0 = 900;
const SCREENS = [
  { n: '01', name: 'Trang chủ — poster mở đầu',         file: '01-poster-mo-dau.png' },
  { n: '02', name: 'Trang chủ — mở đầu',                file: '02-mo-dau.png' },
  { n: '03', name: 'Trang chủ — vở diễn',               file: '03-vo-dien.png' },
  { n: '04', name: 'Trang chủ — nghệ thuật',            file: '04-nghe-thuat.png' },
  { n: '05', name: 'Trang chủ — bốn chương',            file: '05-bon-chuong.png' },
  { n: '06', name: 'Trang chủ — nhân vật',              file: '06-nhan-vat.png' },
  { n: '07', name: 'Trang chủ — hành trình quảng bá',   file: '07-hanh-trinh.png' },
  { n: '08', name: 'Trang chủ — ảnh diễn',              file: '08-anh-dien.png' },
  { n: '09', name: 'Trang chủ — poster & báo chí',      file: '09-poster-bao-chi.png' },
  { n: '10', name: 'Trang chủ — khối đăng ký mua vé',   file: '10-cta-mua-ve.png' },
  { n: '11', name: 'Trang chủ — khối dẫn visual novel', file: '11-vn-promo.png' },
  { n: '12', name: 'Trang chủ — chân trang',            file: '12-footer.png' },

  { n: '13', name: 'Đặt vé — mở đầu',                   file: '13-dat-ve-hero.png' },
  { n: '14', name: 'Đặt vé — sơ đồ chọn ghế',           file: '14-dat-ve-so-do-ghe.png' },
  { n: '15', name: 'Đặt vé — lịch diễn',                file: '15-dat-ve-lich-dien.png' },
  { n: '16', name: 'Đặt vé — biểu mẫu',                 file: '16-dat-ve-form.png' },

  { n: '17', name: 'Visual novel — màn hình đầu',       file: '17-vn-man-hinh-dau.png' },
  { n: '18', name: 'Visual novel — chọn chương',        file: '18-vn-chon-chuong.png' },
  { n: '19', name: 'Visual novel — màn chơi',           file: '19-vn-choi.png' },
  { n: '20', name: 'Visual novel — kết thúc',           file: '20-vn-ket-thuc.png' },

  { n: '21', name: 'Bảng trình bày logo',               file: '21-bang-logo.png' },

  { n: '22', name: 'Điện thoại — trang chủ',            file: '22-mobile-trang-chu.png' },
  { n: '23', name: 'Điện thoại — mở đầu',               file: '23-mobile-mo-dau.png' },
  { n: '24', name: 'Điện thoại — đặt vé',               file: '24-mobile-dat-ve.png' },
  { n: '25', name: 'Điện thoại — VN màn chơi',          file: '25-mobile-vn-choi.png' },
  { n: '26', name: 'Điện thoại — VN kết thúc',          file: '26-mobile-vn-ket-thuc.png' }
];

const SECTIONS = [
  { title: 'Trang chủ',    note: '12 màn hình · 1440 × 900', cols: 3, from: 0,  to: 12 },
  { title: 'Đặt vé',       note: '4 màn hình · 1440 × 900',  cols: 2, from: 12, to: 16 },
  { title: 'Visual novel', note: '4 màn hình · 1440 × 900',  cols: 2, from: 16, to: 20 },
  { title: 'Bảng logo',    note: '1 màn hình · 1440 × 900',  cols: 1, from: 20, to: 21 },
  { title: 'Điện thoại',   note: '5 màn hình · đặt trong khung 1440 × 900', cols: 3, from: 21, to: 26 }
];

/* --- 8 thẻ bài, để riêng ở khối cuối ------------------------------------ */
const CARD_ROWS = [
  { title: 'Thẻ chương — 4 lá', note: '1216 × 1880 px · PNG tách lẻ', items: [
    { n: 'C1',  name: 'Chương I — Yến tiệc',       file: '01-chuong-1-yen-tiec.png',     w: 1216, h: 1880 },
    { n: 'C2',  name: 'Chương II — Mưu cứu giá',   file: '02-chuong-2-muu-cuu-gia.png',  w: 1216, h: 1880 },
    { n: 'C3',  name: 'Chương III — Ngọn đuốc',    file: '03-chuong-3-ngon-duoc.png',    w: 1216, h: 1880 },
    { n: 'C4',  name: 'Chương IV — Thánh Sơn Hậu', file: '04-chuong-4-thanh-san-hau.png', w: 1216, h: 1880 }
  ]},
  { title: 'Thẻ nhân vật — 4 lá', note: '414 × 586 px · PNG tách lẻ', items: [
    { n: 'NV1', name: 'Đổng Kim Lân',   file: '05-dong-kim-lan.png',   w: 414, h: 586 },
    { n: 'NV2', name: 'Tạ Ôn Đình',     file: '06-ta-on-dinh.png',     w: 414, h: 586 },
    { n: 'NV3', name: 'Khương Linh Tá', file: '07-khuong-linh-ta.png', w: 414, h: 586 },
    { n: 'NV4', name: 'Tạ Thiên Lăng',  file: '08-ta-thien-lang.png',  w: 414, h: 586 }
  ]}
];
const CARD_H = 1000;   // chiều cao hiển thị chung cho thẻ bài

/* --- hình học bảng ------------------------------------------------------- */
const CONTENT_W = 4960;
const GAP_X = 140;
const CAPTION_H = 62;
const GAP_Y = 120;
const HEADER_H = 190;
const SECTION_GAP = 130;
const PAD = 80;

const C = {
  bg:    { r: 0.024, g: 0.059, b: 0.322 }, // #060F52
  gold:  { r: 0.898, g: 0.580, b: 0.137 },
  cream: { r: 0.965, g: 0.937, b: 0.890 },
  mute:  { r: 0.616, g: 0.639, b: 0.741 }
};
const solid = (c, o) => [{ type: 'SOLID', color: c, opacity: o === undefined ? 1 : o }];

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

    let top = 0;
    if (page.children.length > 0) {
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
      figma.notify('Đang tải ' + (++done) + '/' + total, { timeout: 800 });
    }
    for (const row of CARD_ROWS) {
      for (const c of row.items) {
        const res = await fetch(CARD_BASE + c.file);
        if (!res.ok) throw new Error('Không tải được ' + c.file + ' (HTTP ' + res.status + ')');
        img[c.file] = figma.createImage(new Uint8Array(await res.arrayBuffer()));
        figma.notify('Đang tải ' + (++done) + '/' + total, { timeout: 800 });
      }
    }

    const board = figma.createFrame();
    board.name = 'SƠN HẬU · Bộ màn hình sản phẩm cuối';
    board.fills = solid(C.bg);
    board.clipsContent = false;
    page.appendChild(board);
    board.x = 0;
    board.y = top;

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

    /* khối bìa */
    let cursorY = PAD;
    addText(board, 'SƠN HẬU', PAD, cursorY, { size: 132, weight: 'Bold', letterSpacing: 6 });
    cursorY += 168;
    addText(board, 'Bộ màn hình sản phẩm cuối · tuồng cổ Việt Nam', PAD, cursorY,
      { size: 40, weight: 'Medium', color: C.gold });
    cursorY += 66;
    addText(board, '26 ảnh báo cáo · tất cả 1440 × 900 · 8 thẻ bài PNG để riêng', PAD, cursorY,
      { size: 26, color: C.mute });
    cursorY += 92;

    /* chia cột: tối ưu điểm cắt liên tiếp, cân chiều cao */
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

    /* 26 ảnh báo cáo */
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

    /* khối 8 thẻ bài — để riêng */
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
    figma.notify(`Xong · 26 ảnh 1440×900 + 8 thẻ bài → page “${page.name}”`, { timeout: 6000 });
    setTimeout(() => figma.closePlugin(), 1800);
  } catch (err) {
    figma.notify('Lỗi: ' + err.message, { error: true, timeout: 12000 });
    figma.closePlugin('Lỗi: ' + err.message);
  }
})();
