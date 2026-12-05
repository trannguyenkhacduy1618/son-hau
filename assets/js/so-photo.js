/* ==========================================================
   Sơn Hậu · sổ lưu niệm — bấm vào ảnh: tấm ảnh bóc khỏi trang,
   lớn dần ra trước mặt người xem, nền tối lại; bấm lần nữa thì
   thu về đúng chỗ cũ.
   ========================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = null;
  var lastFocus = null;

  var SEL = '.ph img, .bleed img, .chapter-open__card, .char img';

  function fit(nw, nh) {
    var maxW = window.innerWidth * 0.84;
    var maxH = window.innerHeight * 0.74;
    var s = Math.min(maxW / nw, maxH / nh);
    return { w: Math.round(nw * s), h: Math.round(nh * s) };
  }

  /* chép nguyên phần chú thích của ảnh (có tên ảnh in đậm) sang lớp phủ */
  function caption(img) {
    var fig = img.closest('figure');
    var cap = fig && fig.querySelector('figcaption');
    if (!cap && img.closest('.bleed')) {
      cap = img.closest('.bleed').parentNode.querySelector('.bleed__cap');
    }
    if (cap) return cap.innerHTML;
    return img.alt || '';
  }

  function open(img) {
    if (current) return;

    var r = img.getBoundingClientRect();
    var veil = document.createElement('div');
    veil.className = 'so-photo';
    veil.__rect = { left: r.left, top: r.top, width: r.width, height: r.height };

    var big = document.createElement('img');
    big.className = 'so-photo__img';
    big.decoding = 'async';
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || '';
    big.style.left = r.left + 'px';
    big.style.top = r.top + 'px';
    big.style.width = r.width + 'px';
    big.style.height = r.height + 'px';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'so-photo__x';
    btn.setAttribute('aria-label', 'Đóng ảnh');
    btn.innerHTML = '&times;';

    var cap = document.createElement('div');
    cap.className = 'so-photo__cap';
    cap.innerHTML = caption(img);

    veil.appendChild(big);
    veil.appendChild(btn);
    veil.appendChild(cap);
    document.body.appendChild(veil);
    document.body.classList.add('is-photo-open');

    lastFocus = document.activeElement;
    current = veil;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        veil.classList.add('is-on');
        var nw = big.naturalWidth || r.width;
        var nh = big.naturalHeight || r.height;
        var f = fit(nw, nh);
        big.style.left = Math.round((window.innerWidth - f.w) / 2) + 'px';
        big.style.top = Math.round((window.innerHeight - f.h) / 2 - window.innerHeight * 0.015) + 'px';
        big.style.width = f.w + 'px';
        big.style.height = f.h + 'px';
      });
    });

    btn.focus();
  }

  function close() {
    if (!current) return;
    var veil = current;
    current = null;

    var big = veil.querySelector('.so-photo__img');
    var r = veil.__rect;

    veil.classList.remove('is-on');
    if (big && r) {
      big.style.left = r.left + 'px';
      big.style.top = r.top + 'px';
      big.style.width = r.width + 'px';
      big.style.height = r.height + 'px';
    }

    window.setTimeout(function () {
      if (veil.parentNode) veil.parentNode.removeChild(veil);
      if (!document.querySelector('.so-photo')) document.body.classList.remove('is-photo-open');
    }, reduce ? 0 : 460);

    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var x = e.target.closest('.so-photo__x');
    if (x) { close(); return; }
    if (current && e.target.classList.contains('so-photo')) { close(); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (!current) return;
    if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); close(); }
  });

  /* cho các script khác (khép sổ, khung ở trang chủ) hỏi/đóng tấm ảnh đang mở */
  window.soPhoto = {
    isOpen: function () { return !!current; },
    close: function () { close(); }
  };

  /* mở ảnh: bấm chuột hoặc Enter khi đang chọn */
  function bind(img) {
    if (img.dataset.zoomBound) return;
    img.dataset.zoomBound = '1';
    img.setAttribute('role', 'button');
    img.setAttribute('tabindex', '0');
    if (!img.getAttribute('aria-label')) img.setAttribute('aria-label', 'Xem ảnh lớn: ' + (img.alt || ''));

    img.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      open(img);
    });
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(img); }
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll(SEL), bind);
  if ('MutationObserver' in window) {
    new MutationObserver(function () {
      Array.prototype.forEach.call(document.querySelectorAll(SEL), bind);
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
