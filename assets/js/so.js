/* ==========================================================
   Sơn Hậu · Sổ lưu niệm A5 — lật trang
   Trên máy tính: lật 3D từng lá (mỗi lá hai mặt).
   Trên điện thoại: các trang xếp dọc, điều hướng bằng cuộn.
   ========================================================== */
(function () {
  'use strict';

  var book = document.getElementById('book');
  if (!book) return;

  var leaves = Array.prototype.slice.call(book.querySelectorAll('.leaf'));
  var pages = Array.prototype.slice.call(book.querySelectorAll('.page'));
  var dotsBox = document.getElementById('soDots');
  var pageOut = document.getElementById('soPage');
  var btnPrev = document.getElementById('soPrev');
  var btnNext = document.getElementById('soNext');
  var hitPrev = document.getElementById('hitPrev');
  var hitNext = document.getElementById('hitNext');
  var printBtn = document.getElementById('soPrint');

  var TOTAL = leaves.length * 2;      /* 18 trang */
  var MAX = leaves.length;            /* 9 lá = 9 lần lật */
  var spread = 0;                     /* 0 = sổ đóng (bìa trước) */
  var mobileMQ = window.matchMedia('(max-width: 860px)');
  var isMobile = mobileMQ.matches;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var turning = null;

  /* ---------- tiện ích ---------- */
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  /* Trang đang nhìn thấy khi sổ mở ở spread k:
     trái = 2k, phải = 2k+1 (k = 0 là bìa, k = 9 là bìa sau). */
  function leftPage(k) { return k === 0 ? 1 : 2 * k; }
  function rightPage(k) { return k === 0 ? 0 : 2 * k + 1; }

  function label(k) {
    if (k === 0) return pad(1);
    if (k >= MAX) return pad(TOTAL);
    var r = rightPage(k);
    return r > TOTAL ? pad(leftPage(k)) : pad(leftPage(k)) + '–' + pad(r);
  }

  function spreadForPage(p) {
    if (p <= 1) return 0;
    if (p >= TOTAL) return MAX;
    return Math.floor(p / 2);
  }

  /* ---------- dựng chấm điều hướng ---------- */
  var dots = [];
  if (dotsBox) {
    for (var i = 0; i <= MAX; i++) {
      (function (k) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'so-dot';
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-label', 'Tới lượt ' + (k === 0 ? 'bìa trước' : (k === MAX ? 'bìa sau' : 'trang ' + pad(leftPage(k)) + '–' + pad(rightPage(k)))));
        b.addEventListener('click', function () { go(k); });
        dotsBox.appendChild(b);
        dots.push(b);
      })(i);
    }
  }

  /* ---------- vẽ trạng thái ---------- */
  function paint() {
    book.classList.toggle('is-closed', spread === 0);
    book.classList.toggle('is-end', spread >= MAX);

    if (!isMobile) {
      leaves.forEach(function (leaf, idx) {
        var j = idx + 1;
        var flipped = j <= spread;
        leaf.classList.toggle('is-flipped', flipped);
        if (!leaf.classList.contains('is-turning')) leaf.style.zIndex = flipped ? 100 + j : 100 - j;
      });
    }

    if (pageOut) pageOut.textContent = label(spread);

    if (btnPrev) btnPrev.disabled = spread === 0;
    if (btnNext) btnNext.disabled = spread >= MAX;

    dots.forEach(function (d, k) {
      var on = k === spread;
      d.classList.toggle('is-on', on);
      d.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  /* ---------- lật một lá ---------- */
  function go(k) {
    k = Math.max(0, Math.min(MAX, k));
    if (k === spread) return;
    var from = spread;
    spread = k;

    if (isMobile) {
      paint();
      scrollToPage(leftPage(spread));
      return;
    }

    /* lá đang chuyển động: ưu tiên z-index cao nhất để nó đi qua cả hai chồng */
    var idx = k > from ? k - 1 : k;          /* lá bị lật nằm ở vị trí này */
    if (reduce) {
      paint();
      return;
    }
    turning = leaves[idx] || null;
    var moving = turning;
    if (moving) moving.classList.add('is-turning');
    paint();
    window.setTimeout(function () {
      if (moving) moving.classList.remove('is-turning');
      if (turning === moving) turning = null;
      paint();
    }, 820);
  }

  function next() { go(spread + 1); }
  function prev() { go(spread - 1); }

  /* ---------- cuộn trên điện thoại ---------- */
  function scrollToPage(p) {
    var el = pages[p - 1];
    if (!el) return;
    var bar = document.querySelector('.so-bar');
    var off = (bar ? bar.getBoundingClientRect().height : 0) + 10;
    var y = el.getBoundingClientRect().top + window.pageYOffset - off;
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  }

  /* trang nào đang chiếm phần lớn màn hình (chỉ dùng khi xếp dọc) */
  function syncFromScroll() {
    if (!isMobile) return;
    var bar = document.querySelector('.so-bar');
    var off = (bar ? bar.getBoundingClientRect().height : 0) + 12;
    var best = 0, bestScore = -1;
    pages.forEach(function (el, i) {
      var r = el.getBoundingClientRect();
      var visible = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, off);
      if (visible > bestScore) { bestScore = visible; best = i; }
    });
    var p = best + 1;
    var k = spreadForPage(p);
    if (k !== spread) { spread = k; paint(); }
  }

  /* ---------- sự kiện ---------- */
  if (btnPrev) btnPrev.addEventListener('click', prev);
  if (btnNext) btnNext.addEventListener('click', next);
  if (hitPrev) hitPrev.addEventListener('click', prev);
  if (hitNext) hitNext.addEventListener('click', next);

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(MAX); }
  });

  /* vuốt ngang trên máy tính bảng / cảm ứng */
  var sx = 0, sy = 0, tracking = false;
  book.addEventListener('pointerdown', function (e) {
    if (isMobile) return;
    tracking = true; sx = e.clientX; sy = e.clientY;
  });
  book.addEventListener('pointerup', function (e) {
    if (!tracking) return;
    tracking = false;
    var dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) next(); else prev();
    }
  });

  /* bấm ra ngoài hai mép vùng bấm trên cùng của trang không bị hiểu là lật */
  window.addEventListener('scroll', function () {
    if (isMobile) syncFromScroll();
  }, { passive: true });

  window.addEventListener('resize', function () {
    var was = isMobile;
    isMobile = mobileMQ.matches;
    if (was !== isMobile) {
      leaves.forEach(function (l) { l.classList.remove('is-turning'); l.style.zIndex = ''; });
      turning = null;
      paint();
      if (isMobile) syncFromScroll();
    }
  });

  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  /* ---------- khởi động ---------- */
  var hash = /^#p(\d+)$/.exec(location.hash || '');
  if (hash) spread = spreadForPage(parseInt(hash[1], 10));
  paint();
  if (isMobile && spread > 0) window.setTimeout(function () { scrollToPage(leftPage(spread)); }, 60);

  /* ghi lại vị trí để chia sẻ / tải lại vẫn đúng trang */
  var lastHash = '';
  window.setInterval(function () {
    var h = '#p' + leftPage(spread);
    if (h !== lastHash) {
      lastHash = h;
      try { history.replaceState(null, '', h); } catch (err) { /* file:// */ }
    }
  }, 700);
})();
