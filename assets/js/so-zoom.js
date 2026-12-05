/* ==========================================================
   Sơn Hậu · bấm bìa sổ -> phóng to thành quyển sổ thật
   Trang chủ: dựng lớp phủ chứa bản sao cuốn sách rồi cho nó
   lớn dần tới đúng cỡ quyển sổ, sau đó mới chuyển trang.
   Trang sổ: hiện ra như vừa được phóng to lên.
   ========================================================== */
(function () {
  'use strict';

  var KEY = 'so-zoom';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- trang chủ ---------------- */
  var link = document.querySelector('.so-book-link');

  if (link) {
    link.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (reduce) return;                       /* để trình duyệt điều hướng như thường */

      var book = link.querySelector('.so-book');
      if (!book) return;

      e.preventDefault();

      var r = book.getBoundingClientRect();
      var vw = window.innerWidth, vh = window.innerHeight;

      /* đích: đúng cỡ quyển sổ sẽ mở ra ở trang sau */
      var targetH = Math.min(vh * 0.78, 720);
      var targetW = targetH * 0.7053;
      var scale = targetW / r.width;
      var dx = vw / 2 - (r.left + r.width / 2);
      var dy = vh / 2 - (r.top + r.height / 2);

      var veil = document.createElement('div');
      veil.className = 'so-zoom';

      var clone = book.cloneNode(true);
      clone.style.left = r.left + 'px';
      clone.style.top = r.top + 'px';
      clone.style.width = r.width + 'px';
      clone.style.height = r.height + 'px';
      clone.style.transform =
        'perspective(1500px) rotateY(-15deg) rotateX(4deg) rotateZ(-.6deg) translate(0,0) scale(1)';

      veil.appendChild(clone);
      document.body.appendChild(veil);
      document.body.classList.add('is-so-zooming');

      /* hai nhịp để trình duyệt kịp vẽ vị trí xuất phát */
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          veil.classList.add('is-on');
          clone.style.transform =
            'perspective(1500px) rotateY(0deg) rotateX(0deg) rotateZ(0deg) ' +
            'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')';
        });
      });

      try { sessionStorage.setItem(KEY, '1'); } catch (err) { /* chế độ riêng tư */ }

      window.setTimeout(function () {
        location.href = link.href;
      }, 760);
    });
  }

  /* ---------------- trang sổ ---------------- */
  var bookEl = document.getElementById('book');
  if (!bookEl) return;

  var fromZoom = false;
  try {
    fromZoom = sessionStorage.getItem(KEY) === '1';
    sessionStorage.removeItem(KEY);
  } catch (err) { /* bỏ qua */ }

  if (!fromZoom || reduce) return;

  bookEl.style.transform = 'translateX(var(--shift,0)) scale(1.05)';
  bookEl.style.opacity = '0';
  document.documentElement.classList.add('is-so-arriving');

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      bookEl.style.transition = 'transform .64s cubic-bezier(.2,.7,.2,1), opacity .5s ease-out';
      bookEl.style.transform = 'translateX(var(--shift,0)) scale(1)';
      bookEl.style.opacity = '1';

      window.setTimeout(function () {
        bookEl.style.transition = '';
        bookEl.style.transform = '';
        bookEl.style.opacity = '';
        document.documentElement.classList.remove('is-so-arriving');
        /* vừa phóng lên xong thì mở luôn bìa, như lật tờ giấy đầu tiên */
        var next = document.getElementById('soNext');
        var counter = document.getElementById('soPage');
        if (next && counter && counter.textContent.trim() === '01') next.click();
      }, 720);
    });
  });
})();
