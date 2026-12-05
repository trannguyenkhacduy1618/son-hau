/* ==========================================================
   Sơn Hậu · Sổ lưu niệm — lật trang
   Mỗi lá hai mặt; lật 3D từng lá.
   ========================================================== */
(function () {
  'use strict';

  var book = document.getElementById('book');
  if (!book) return;

  var leaves = Array.prototype.slice.call(book.querySelectorAll('.leaf'));
  var dotsBox = document.getElementById('soDots');
  var pageOut = document.getElementById('soPage');
  var btnPrev = document.getElementById('soPrev');
  var btnNext = document.getElementById('soNext');
  var hitPrev = document.getElementById('hitPrev');
  var hitNext = document.getElementById('hitNext');

  var TOTAL = leaves.length * 2;
  var MAX = leaves.length;
  var spread = 0;                     /* 0 = sổ đóng (bìa trước) */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var turning = null;

  /* sổ được nạp sẵn trong iframe ở trang chủ -> nhận lệnh từ trang cha */
  var isEmbed = /[?&]embed=1/.test(location.search);
  if (isEmbed) document.documentElement.classList.add('is-embed');

  /* ---------- tiện ích ---------- */
  function pad(n) { return n < 10 ? '0' + n : String(n); }

  /* Ở lượt k: trái = 2k, phải = 2k+1 (k = 0 là bìa, k = MAX là bìa sau). */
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

    leaves.forEach(function (leaf, idx) {
      var j = idx + 1;
      var flipped = j <= spread;
      leaf.classList.toggle('is-flipped', flipped);
      if (!leaf.classList.contains('is-turning')) leaf.style.zIndex = flipped ? 100 + j : 100 - j;
    });

    if (pageOut) pageOut.textContent = label(spread);
    if (btnPrev) btnPrev.disabled = spread === 0;
    if (btnNext) btnNext.disabled = spread >= MAX;

    dots.forEach(function (d, k) {
      var on = k === spread;
      d.classList.toggle('is-on', on);
      d.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  }

  /* ---------- nhảy tức thì (không quay lá nào) ---------- */
  function jump(k) {
    k = Math.max(0, Math.min(MAX, k));
    if (k === spread) return;
    /* nhảy tức thì thì không có cú lật nào để bám theo */
    book.classList.remove('is-hug-r', 'is-hug-l');
    leaves.forEach(function (l) { l.classList.add('no-anim'); });
    spread = k;
    paint();
    void book.offsetWidth;
    window.requestAnimationFrame(function () {
      leaves.forEach(function (l) { l.classList.remove('no-anim'); });
    });
  }

  /* ---------- lật một lá ---------- */
  function go(k) {
    k = Math.max(0, Math.min(MAX, k));
    if (k === spread) return;
    var from = spread;

    if (reduce) { spread = k; paint(); return; }

    /* nhảy xa (bấm chấm điều hướng): đổi ngay, không cho 5-6 lá cùng quay */
    if (Math.abs(k - from) > 1) {
      jump(k);
      return;
    }

    spread = k;

    /* Đang lật từ/đến hai đầu sổ: một nửa khung chưa có giấy. Quầng vàng và
       bóng phải bám nửa còn giấy, nếu không sẽ có một đường vàng lơ lửng
       chạy ngang khoảng trống (thấy rõ nhất lúc mở bìa). */
    book.classList.toggle('is-hug-r', from === 0 || k === 0);
    book.classList.toggle('is-hug-l', from >= MAX || k >= MAX);

    /* lá đang chuyển động: ưu tiên z-index cao nhất để nó đi qua cả hai chồng */
    var idx = k > from ? k - 1 : k;
    turning = leaves[idx] || null;
    var moving = turning;
    if (moving) moving.classList.add('is-turning');
    book.classList.add('is-turning');
    paint();
    window.setTimeout(function () {
      if (moving) moving.classList.remove('is-turning');
      book.classList.remove('is-turning');
      book.classList.remove('is-hug-r', 'is-hug-l');
      if (turning === moving) turning = null;
      paint();
    }, 740);
  }

  function next() { go(spread + 1); }
  function prev() { go(spread - 1); }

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

  /* vuốt ngang */
  var sx = 0, sy = 0, tracking = false;
  book.addEventListener('pointerdown', function (e) {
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

  /* ---------- khởi động ---------- */
  var hash = /^#p(\d+)$/.exec(location.hash || '');
  if (hash) spread = spreadForPage(parseInt(hash[1], 10));
  paint();

  /* ---------- sổ nằm trong iframe: nhận lệnh từ trang cha ---------- */
  if (isEmbed) {
    window.addEventListener('message', function (e) {
      var d = e.data;
      if (!d || typeof d !== 'object' || !d.so) return;
      if (d.so === 'open') {
        /* khung vừa hiện ra: chờ một nhịp cho nó vẽ xong rồi mới mở bìa */
        if (window.soBookShow) window.soBookShow();
        window.setTimeout(function () { if (spread === 0) next(); }, 60);
      } else if (d.so === 'reset') {
        /* cất sổ đi: đóng ảnh đang mở (nếu có) rồi về bìa trước cho lần sau */
        if (window.soPhoto && window.soPhoto.isOpen()) window.soPhoto.close();
        jump(0);
      } else if (d.so === 'key') {
        if (d.key === 'ArrowRight' || d.key === 'PageDown') next();
        else if (d.key === 'ArrowLeft' || d.key === 'PageUp') prev();
        else if (d.key === 'Home') go(0);
        else if (d.key === 'End') go(MAX);
      }
    });
    /* báo trang cha biết đã sẵn sàng */
    try { window.parent.postMessage({ so: 'ready' }, '*'); } catch (err) { /* bỏ qua */ }
    return;
  }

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
