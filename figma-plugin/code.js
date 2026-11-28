/* ============================================================================
   Sơn Hậu — Bộ màn hình  ·  Figma plugin
   Đẩy 26 ảnh màn hình (đã xuất 1:1 từ website) vào page "sản phẩm cuối",
   đặt tên layer đầy đủ, ghi chú dưới từng ảnh, chia 5 nhóm theo nguyên tắc.
   Chạy: Plugins → Development → Import plugin from manifest… → chọn manifest.json
   ========================================================================== */

const BASE = 'https://trannguyenkhacduy1618.github.io/son-hau/figma/';

/* --- 26 màn hình, đúng thứ tự đọc ---------------------------------------- */
const SCREENS = [
  { n: '01', name: 'Poster mở đầu',          file: '01-poster-cover.png',   w: 1440, h: 945  },
  { n: '02', name: 'Mở đầu — giới thiệu',    file: '02-mo-dau.png',         w: 1440, h: 1174 },
  { n: '03', name: 'Vở diễn',                file: '03-vo-dien.png',        w: 1440, h: 1560 },
  { n: '04', name: 'Nghệ thuật',             file: '04-nghe-thuat.png',     w: 1440, h: 1180 },
  { n: '05', name: 'Bốn chương',             file: '05-bon-chuong.png',     w: 1440, h: 1507 },
  { n: '06', name: 'Nhân vật',               file: '06-nhan-vat.png',       w: 1440, h: 1655 },
  { n: '07', name: 'Hành trình',             file: '07-hanh-trinh.png',     w: 1440, h: 1700 },
  { n: '08', name: 'Ảnh diễn',               file: '08-anh-dien.png',       w: 1440, h: 758  },
  { n: '09', name: 'Poster & báo chí',       file: '09-poster-bao-chi.png', w: 1440, h: 762  },
  { n: '10', name: 'CTA — mua vé',           file: '10-cta-mua-ve.png',     w: 1440, h: 565  },
  { n: '11', name: 'Visual novel — promo',   file: '11-vn-promo.png',       w: 1440, h: 687  },
  { n: '12', name: 'Footer',                 file: '12-footer.png',         w: 1440, h: 622  },

  { n: '13', name: 'Đặt vé — hero',          file: '13-dat-ve-hero.png',    w: 1440, h: 548  },
  { n: '14', name: 'Đặt vé — sơ đồ ghế',     file: '14-dat-ve-so-do-ghe.png', w: 1440, h: 1010 },
  { n: '15', name: 'Đặt vé — lịch diễn',     file: '15-dat-ve-lich-dien.png', w: 1440, h: 537 },
  { n: '16', name: 'Đặt vé — biểu mẫu',      file: '16-dat-ve-form.png',    w: 1440, h: 1021 },

  { n: '17', name: 'Visual novel — màn đầu', file: '17-vn-man-hinh-dau.png', w: 1440, h: 900 },
  { n: '18', name: 'Visual novel — chọn chương', file: '18-vn-chon-chuong.png', w: 1440, h: 900 },
  { n: '19', name: 'Visual novel — chơi',    file: '19-vn-choi.png',        w: 1440, h: 900  },
  { n: '20', name: 'Visual novel — kết thúc', file: '20-vn-ket-thuc.png',   w: 1440, h: 900  },

  { n: '21', name: 'Bảng logo',              file: '21-bang-logo.png',      w: 1240, h: 920  },

  { n: '22', name: 'Điện thoại — trang chủ', file: '22-mobile-trang-chu.png', w: 390, h: 844 },
  { n: '23', name: 'Điện thoại — mở đầu',    file: '23-mobile-mo-dau.png',  w: 390, h: 844  },
  { n: '24', name: 'Điện thoại — đặt vé',    file: '24-mobile-dat-ve.png',  w: 390, h: 844  },
  { n: '25', name: 'Điện thoại — VN chơi',   file: '25-mobile-vn-choi.png', w: 390, h: 844  },
  { n: '26', name: 'Điện thoại — VN kết thúc', file: '26-mobile-vn-ket-thuc.png', w: 390, h: 844 }
];

/* --- 5 nhóm, số cột mỗi nhóm -------------------------------------------- */
const SECTIONS = [
  { title: 'Trang chủ',  note: '12 màn hình · desktop 1440 px', cols: 3, from: 0,  to: 12 },
  { title: 'Đặt vé',     note: '4 màn hình · desktop 1440 px',  cols: 2, from: 12, to: 16 },
  { title: 'Bảng logo',  note: '1 màn hình · 1240 × 920 px',    cols: 1, from: 16, to: 17 },
  { title: 'Visual novel', note: '4 màn hình · desktop 1440 px', cols: 2, from: 17, to: 21 },
  { title: 'Điện thoại', note: '5 màn hình · 390 × 844 px',      cols: 5, from: 21, to: 26 }
];

/* --- hình học bảng ------------------------------------------------------- */
const CONTENT_W = 4960;
const GAP_X     = 120;
const CAPTION_H = 62;   // chỗ cho dòng ghi chú dưới ảnh
const GAP_Y     = 150;  // khoảng cách giữa hai hàng
const HEADER_H  = 190;  // tiêu đề nhóm
const SECTION_GAP = 130;
const PAD       = 80;

const C = {
  bg:     { r: 0.031, g: 0.067, b: 0.647 }, // #0818A5
  gold:   { r: 0.898, g: 0.580, b: 0.137 }, // #E59423
  cream:  { r: 0.965, g: 0.937, b: 0.890 },
  mute:   { r: 0.616, g: 0.639, b: 0.741 }
};
const solid = (c, o) => [{ type: 'SOLID', color: c, opacity: o === undefined ? 1 : o }];

/* ======================================================================== */
(async () => {
  try {
    await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });
    await figma.loadFontAsync({ family: 'Inter', style: 'Medium' });
    await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });

    /* --- tìm hoặc tạo page "sản phẩm cuối" ------------------------------ */
    let page = figma.root.children.find(p =>
      p.name.toLowerCase().includes('sản phẩm cuối') ||
      p.name.toLowerCase().includes('san pham cuoi'));
    if (!page) {
      page = figma.createPage();
      page.name = 'sản phẩm cuối';
    }
    figma.currentPage = page;

    /* --- nếu page đã có nội dung thì xếp xuống dưới --------------------- */
    let top = 0;
    if (page.children.length > 0) {
      let maxY = 0;
      for (const ch of page.children) maxY = Math.max(maxY, ch.y + ch.height);
      top = maxY + 400;
    }

    /* --- tải ảnh -------------------------------------------------------- */
    figma.notify('Đang tải 26 màn hình…', { timeout: 4000 });
    const images = {};
    for (let i = 0; i < SCREENS.length; i++) {
      const s = SCREENS[i];
      const res = await fetch(BASE + s.file);
      if (!res.ok) throw new Error('Không tải được ' + s.file + ' (HTTP ' + res.status + ')');
      const buf = await res.arrayBuffer();
      images[s.n] = figma.createImage(new Uint8Array(buf));
      figma.notify(`Đang tải ${i + 1}/${SCREENS.length}`, { timeout: 900 });
    }

    /* --- dựng bảng ------------------------------------------------------ */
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
      t.x = x;
      t.y = y;
      parent.appendChild(t);
      return t;
    };

    /* --- khối tiêu đề đầu bảng ------------------------------------------ */
    let cursorY = PAD;
    addText(board, 'SƠN HẬU', PAD, cursorY, { size: 132, weight: 'Bold', letterSpacing: 6 });
    cursorY += 168;
    addText(board, 'Bộ màn hình sản phẩm cuối · tuồng cổ Việt Nam', PAD, cursorY,
      { size: 40, weight: 'Medium', color: C.gold });
    cursorY += 66;
    addText(board, '26 màn hình · 5 nhóm · desktop 1440 px & điện thoại 390 px', PAD, cursorY,
      { size: 26, color: C.mute });
    cursorY += 92;

    /* --- hàm chia cột: tối ưu điểm cắt liên tiếp, cân chiều cao --------- */
    const columnize = (items, cols) => {
      const n = items.length;
      const k = Math.min(cols, n);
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

    /* --- từng nhóm ------------------------------------------------------ */
    for (const sec of SECTIONS) {
      const items = SCREENS.slice(sec.from, sec.to)
        .map(s => ({ s, w: s.w, h: s.h }));

      addText(board, sec.title.toUpperCase(), PAD, cursorY,
        { size: 54, weight: 'Bold', color: C.gold, letterSpacing: 2 });
      addText(board, sec.note, PAD + 4, cursorY + 66,
        { size: 24, color: C.mute });
      cursorY += HEADER_H;

      const cols = columnize(items, sec.cols);
      const colW = cols.map(c => Math.max(...c.map(it => it.w)));
      const totalW = colW.reduce((a, b) => a + b, 0) + GAP_X * (cols.length - 1);
      let x = Math.max(PAD, Math.round((CONTENT_W - totalW) / 2));

      for (let ci = 0; ci < cols.length; ci++) {
        let y = cursorY;
        for (const it of cols[ci]) {
          const s = it.s;

          const frame = figma.createFrame();
          frame.name = `${s.n} · ${s.name}`;
          frame.fills = [{ type: 'IMAGE', imageHash: images[s.n].hash, scaleMode: 'FILL' }];
          frame.clipsContent = true;
          board.appendChild(frame);
          frame.resize(s.w, s.h);
          frame.x = x;
          frame.y = y;

          const cap = figma.createText();
          cap.fontName = { family: 'Inter', style: 'Medium' };
          cap.characters = `${s.n} — ${s.name}`;
          cap.fontSize = 26;
          cap.fills = solid(C.cream, 0.92);
          cap.textAutoResize = 'WIDTH_AND_HEIGHT';
          cap.x = x;
          cap.y = y + s.h + 22;
          board.appendChild(cap);

          y += s.h + CAPTION_H + GAP_Y;
        }
        x += colW[ci] + GAP_X;
      }

      cursorY += Math.max(...cols.map(c =>
        c.reduce((a, it) => a + it.h + CAPTION_H + GAP_Y, 0))) + SECTION_GAP;
    }

    board.resize(CONTENT_W, cursorY + PAD);
    figma.viewport.scrollAndZoomIntoView([board]);
    figma.notify(`Xong · 26 màn hình đã vào page “${page.name}”`, { timeout: 6000 });
    setTimeout(() => figma.closePlugin(), 1800);
  } catch (err) {
    figma.notify('Lỗi: ' + err.message, { error: true, timeout: 12000 });
    figma.closePlugin('Lỗi: ' + err.message);
  }
})();
