/* ==========================================================
   Sơn Hậu · bấm bìa sổ -> quyển sổ thật hiện ra trước mặt
   Trang chủ giữ sẵn cuốn sổ trong một khung nạp trước (#soFrame):
   bấm bìa là khung hiện ra ngay, không có nhịp chờ tải. Bản sao
   bìa chỉ lo phần "lớn lên" cho tới lúc khung đã sẵn sàng.
   Khung chưa tải xong thì vẫn điều hướng sang trang sổ như cũ.
   Trang sổ (đứng riêng hoặc trong khung) lo phần mở bìa và khép sổ.
   ========================================================== */
(function () {
  'use strict';

  var KEY = 'so-zoom';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isEmbed = /[?&]embed=1/.test(location.search);
  var frame = document.getElementById('soFrame');
  var scrim = document.getElementById('soScrim');

  /* ================= TRANG CHỦ: khung nạp sẵn ================= */
  if (frame) {
    var link = document.querySelector('.so-book-link');
    var ready = false;        /* khung đã tải xong nội dung */
    var isOpen = false;       /* khung đang hiện */
    var warmed = false;       /* đã hâm nóng (vẽ sẵn) khung chưa */

    /* nạp ngay sau khi trang chủ dựng xong, lúc rảnh tay: đủ sớm để khung sẵn sàng
       trước lúc người xem cuộn tới khu sổ, mà không tranh chỗ với ảnh đầu trang */
    function startLoad() {
      var src = frame.getAttribute('data-src');
      if (src && !frame.getAttribute('src')) frame.setAttribute('src', src);
    }
    function scheduleLoad() {
      if ('requestIdleCallback' in window) window.requestIdleCallback(startLoad, { timeout: 800 });
      else window.setTimeout(startLoad, 400);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleLoad);
    else scheduleLoad();

    function post(msg) {
      try { frame.contentWindow.postMessage(msg, '*'); } catch (err) { /* bỏ qua */ }
    }

    /* trang chủ tối + mờ đi, cuốn sổ nổi lên trên */
    function scrimOn() { if (scrim) scrim.classList.add('is-on'); }
    function scrimOff() { if (scrim) scrim.classList.remove('is-on'); }

    frame.addEventListener('load', function () {
      if (!frame.getAttribute('src')) return;     /* about:blank lúc đầu */
      ready = true;
      warmUp();
    });

    /* Trình duyệt không vẽ nội dung của khung khi nó trong suốt, nên lần đầu mở
       ra phải vẽ 24 trang một lượt -> khựng ~0,5 s. Cho khung hiện ở 1% đúng
       một nhịp lúc máy rảnh để vẽ sẵn; 1% trên nền navy thì mắt không thấy. */
    function warmUp() {
      if (warmed || !ready || isOpen) return;
      warmed = true;
      frame.classList.add('is-warm');
      window.setTimeout(function () { frame.classList.remove('is-warm'); }, 480);
    }

    /* hiện khung. instant = cắt thẳng, vì bản sao bìa đang đứng đúng chỗ */
    function reveal(instant) {
      if (isOpen) return;
      isOpen = true;

      scrimOn();

      if (instant) {
        frame.classList.add('is-instant');
        frame.classList.add('is-on');
        void frame.offsetWidth;
        frame.classList.remove('is-instant');
      } else {
        frame.classList.add('is-on');
      }

      frame.removeAttribute('aria-hidden');
      document.body.classList.add('so-open');
      try { history.pushState({ so: 1 }, '', location.href); } catch (err) { /* bỏ qua */ }

      /* để khung kịp vẽ khung hình đầu rồi mới mở bìa; đưa phím vào trong sổ */
      window.setTimeout(function () {
        try { frame.contentWindow.focus(); } catch (err) { /* bỏ qua */ }
        post({ so: 'open' });
      }, instant ? 90 : 150);
    }

    function hide(fromPop, byPointer) {
      if (!isOpen) return;
      isOpen = false;
      frame.classList.remove('is-on');
      frame.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('so-open');
      scrimOff();
      post({ so: 'reset' });                        /* sổ về bìa trước cho lần sau */

      if (link) {
        /* bấm chuột thì đừng để lại viền focus quanh bìa; đi bằng phím thì trả focus về bìa */
        if (byPointer) {
          try { document.activeElement.blur(); } catch (err) { /* bỏ qua */ }
        } else {
          try { link.focus({ preventScroll: true }); } catch (err) { link.focus(); }
        }
      }
      if (!fromPop) {
        try {
          if (history.state && history.state.so) history.back();
        } catch (err) { /* bỏ qua */ }
      }
    }

    window.addEventListener('popstate', function () { hide(true); });

    /* trình duyệt dựng lại trang từ bộ nhớ: dọn mọi thứ còn sót */
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      isOpen = false;
      frame.classList.remove('is-on');
      frame.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('so-open');
      document.body.classList.remove('is-so-zooming');
      scrimOff();
      var veil = document.querySelector('.so-zoom');
      if (veil && veil.parentNode) veil.parentNode.removeChild(veil);
      post({ so: 'reset' });
    });

    window.addEventListener('message', function (e) {
      if (e.source !== frame.contentWindow) return;
      var d = e.data || {};
      if (d.so === 'ready') {
        ready = true;
        warmUp();
      } else if (d.so === 'closing') {
        /* KHÔNG tắt nền ở đây: sổ đang mờ dần, nếu nền sáng lên cùng lúc thì
           trang chủ hiện xuyên qua sổ thành hai lớp chồng nhau. Để sổ tan hẳn
           vào nền tối trước, rồi hide() mới nhấc nền tối lên. */
      } else if (d.so === 'close') {
        hide(false, d.pointer === true);
      }
    });

    /* phím khi con trỏ đang ở trang chủ (khung chưa được bấm vào) */
    document.addEventListener('keydown', function (e) {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        /* để sổ tự quyết: ảnh đang mở thì đóng ảnh, không thì khép sổ */
        e.preventDefault();
        post({ so: 'esc' });
        return;
      }
      if (/^(ArrowLeft|ArrowRight|PageUp|PageDown|Home|End)$/.test(e.key)) {
        e.preventDefault();
        post({ so: 'key', key: e.key });
      }
    });

    /* ---------------- bấm bìa ---------------- */
    if (link) {
      link.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

        if (!ready) {
          /* khung chưa kịp nạp: điều hướng như thường, trang sổ tự mở bìa */
          try { sessionStorage.setItem(KEY, '1'); } catch (err) { /* bỏ qua */ }
          return;
        }

        e.preventDefault();

        if (reduce) { reveal(false); return; }

        var book = link.querySelector('.so-book');
        var t = targetSize();

        /* màn hình hẹp: quyển sổ trong khung còn nhỏ hơn bìa ở đây, thu nhỏ trông kỳ
           -> chỉ cho khung hiện ra, không dựng bản sao */
        if (!book || t.w < book.getBoundingClientRect().width) { reveal(false); return; }

        zoomTo(link, t);
      });
    }

    /* cỡ cuốn sổ trong khung: đúng --ph của .book bên trong */
    function targetSize() {
      var vw = window.innerWidth, vh = window.innerHeight;
      var h = Math.min(vh * 0.78, 720, (vw - 48) / 1.4106);
      return { h: h, w: h * 0.7053 };
    }

    /* bản sao bìa lớn dần tới đúng cỡ cuốn sổ trong khung */
    function zoomTo(link, t) {
      var book = link.querySelector('.so-book');
      if (!book) { reveal(false); return; }

      var r = book.getBoundingClientRect();
      var vw = window.innerWidth, vh = window.innerHeight;

      var scale = t.w / r.width;
      var dx = vw / 2 - (r.left + r.width / 2);
      var dy = vh / 2 - (r.top + r.height / 2);

      var veil = document.createElement('div');
      veil.className = 'so-zoom';
      var clone = book.cloneNode(true);
      clone.removeAttribute('id');
      clone.style.left = r.left + 'px';
      clone.style.top = r.top + 'px';
      clone.style.width = r.width + 'px';
      clone.style.height = r.height + 'px';
      clone.style.transform =
        'perspective(1500px) rotateY(-15deg) rotateX(4deg) rotateZ(-.6deg) translate(0,0) scale(1)';
      veil.appendChild(clone);
      document.body.appendChild(veil);
      document.body.classList.add('is-so-zooming');
      scrimOn();                        /* trang chủ mờ đi trong lúc bìa lớn lên */

      /* hai nhịp để trình duyệt kịp vẽ vị trí xuất phát */
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          veil.classList.add('is-on');
          clone.style.transform =
            'perspective(1500px) rotateY(0deg) rotateX(0deg) rotateZ(0deg) ' +
            'translate(' + dx + 'px,' + dy + 'px) scale(' + scale + ')';
        });
      });

      window.setTimeout(function () {
        reveal(true);                    /* khung hiện ra đúng chỗ bản sao vừa tới */
        /* chờ khung vẽ xong hai khung hình rồi mới bỏ lớp phủ -> không chớp */
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            document.body.classList.remove('is-so-zooming');
            if (veil.parentNode) veil.parentNode.removeChild(veil);
          });
        });
      }, 540);
    }

    return;
  }

  /* ================= TRANG SỔ ================= */
  var bookEl = document.getElementById('book');
  if (!bookEl) return;

  var fromZoom = false;
  try {
    fromZoom = sessionStorage.getItem(KEY) === '1';
    sessionStorage.removeItem(KEY);
  } catch (err) { /* bỏ qua */ }

  /* trang đã được gắn .is-so-arriving từ <head> (trước khi vẽ khung đầu),
     nên không có nhịp trắng; CSS lo phần hiện ra, ở đây chỉ dọn lớp + mở bìa */
  if (!isEmbed && document.documentElement.classList.contains('is-so-arriving')) {
    window.setTimeout(function () {
      document.documentElement.classList.remove('is-so-arriving');
      if (!fromZoom || reduce) return;
      var next = document.getElementById('soNext');
      var counter = document.getElementById('soPage');
      if (next && counter && counter.textContent.trim() === '01') next.click();
    }, reduce ? 0 : 120);
  }

  /* ---------------- khép sổ: lớn ra trước mặt rồi về trang chủ ---------------- */
  var busy = false;
  var restoreTimer = 0;
  var closePointer = false;          /* khép sổ bằng chuột hay bằng phím */

  function restore() {
    var veil = document.querySelector('.so-zoom');
    if (veil && veil.parentNode) veil.parentNode.removeChild(veil);
    document.body.classList.remove('is-so-closing');
    bookEl.style.transform = '';
    bookEl.style.transformOrigin = '';
    bookEl.style.transition = '';
    bookEl.style.opacity = '';
    busy = false;
    closePointer = false;
  }

  /* trang chủ gọi khi mở sổ lại quá nhanh: trả sổ về trạng thái bình thường ngay */
  window.soBookShow = function () {
    window.clearTimeout(restoreTimer);
    restore();
  };

  function leave() {
    if (isEmbed) {
      /* nhờ trang chủ cất khung đi; sổ đã nằm dưới lớp nền tối nên không thấy gì */
      try {
        window.parent.postMessage({ so: 'close', pointer: closePointer }, '*');
      } catch (err) { /* bỏ qua */ }
      restoreTimer = window.setTimeout(restore, 240);
    } else {
      location.href = 'index.html';
    }
  }

  /* báo trang chủ bắt đầu trả lại trang: nền sáng dần đúng lúc sổ bắt đầu mờ đi */
  function tellClosing() {
    if (!isEmbed) return;
    try { window.parent.postMessage({ so: 'closing' }, '*'); } catch (err) { /* bỏ qua */ }
  }

  function closeBook() {
    if (busy) return;
    busy = true;

    /* ảnh đang mở: đóng ảnh trước, không khép sổ theo */
    if (window.soPhoto && window.soPhoto.isOpen()) {
      window.soPhoto.close();
      busy = false;
      return;
    }

    if (reduce) { tellClosing(); leave(); return; }

    /* trong khung thì không dựng nền riêng: nền mờ của trang chủ vẫn ở phía sau,
       sổ chỉ lớn ra rồi mờ đi, để lộ lại trang chủ */
    var veil = null;
    if (!isEmbed) {
      veil = document.createElement('div');
      veil.className = 'so-zoom';
      document.body.appendChild(veil);
    }
    document.body.classList.add('is-so-closing');
    tellClosing();

    var vw = window.innerWidth, vh = window.innerHeight;
    var r = bookEl.getBoundingClientRect();
    var scale = Math.min(vw / r.width, vh / r.height) * 1.12;

    /* lớn ra từ trang đang nhìn, không phải từ giữa quyển sổ */
    var ox = bookEl.classList.contains('is-end') ? '75%'
           : bookEl.classList.contains('is-closed') ? '25%' : '50%';

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (veil) veil.classList.add('is-on');
        bookEl.style.transformOrigin = ox + ' 50%';
        /* tan vào nền tối: giữ gần như đặc suốt nửa đầu rồi mờ nhanh ở cuối,
           để lúc sổ còn nửa trong suốt thì nền phía sau vẫn đang tối */
        bookEl.style.transition = 'transform .46s cubic-bezier(.3,.72,.2,1), opacity .26s ease-in .20s';
        bookEl.style.transform = 'translateX(var(--shift,0)) scale(' + scale + ')';
        bookEl.style.opacity = '0';
      });
    });

    window.setTimeout(leave, 470);
  }

  var seal = document.getElementById('soClose');
  var backBtn = document.getElementById('soBack');
  if (seal) seal.addEventListener('click', function () { closePointer = true; closeBook(); });
  if (backBtn) backBtn.addEventListener('click', function () { closePointer = true; closeBook(); });

  /* trong khung: "← SƠN HẬU" là khép sổ, không phải mở trang chủ trong khung */
  var backLink = document.querySelector('.so-back');
  if (isEmbed && backLink) {
    backLink.addEventListener('click', function (e) {
      e.preventDefault();
      closePointer = true;
      closeBook();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    /* ảnh đang mở/đang thu về: so-photo.js đã lo, đừng khép sổ theo */
    if (document.querySelector('.so-photo')) return;
    closeBook();
  });

  /* bấm ra ngoài cuốn sổ là khép sổ, quay về trang chủ */
  if (isEmbed) {
    var downX = -1, downY = -1;
    document.addEventListener('pointerdown', function (e) {
      downX = e.clientX;
      downY = e.clientY;
    }, true);

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('.book, .so-bar, .so-nav, .so-photo')) return;
      /* kéo chuột để bôi chữ / vuốt trang không phải là "bấm ra ngoài":
         chỉ tính khi con trỏ gần như đứng yên */
      if (downX >= 0 && Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 8) return;
      closePointer = true;
      closeBook();
    });
  }

  /* trang chủ nhờ xử lý Esc (khi con trỏ còn ở ngoài khung) */
  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.so === 'esc') closeBook();
  });
})();
