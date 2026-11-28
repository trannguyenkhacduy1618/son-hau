/* SƠN HẬU — interactions (no dependencies, no network calls) */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- header / scroll ---------- */
  var header = $('#siteHeader');
  var toTop = $('#toTop');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle('is-scrolled', y > 24);
    toTop.classList.toggle('is-visible', y > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- mobile menu ---------- */
  var menuBtn = $('#menuToggle');
  var nav = $('#mainNav');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  }
  menuBtn.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
  });

  /* ---------- reveal on scroll ---------- */
  var revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- active nav link ---------- */
  var navLinks = $$('.nav-link');
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* ---------- animated counters ---------- */
  var counters = $$('[data-count]');
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var dur = 1100, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCounter(entry.target); counterObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }

  /* ---------- act tabs ---------- */
  var tabs = $$('.act-tab');
  var panels = $$('.act-panel');
  function activateTab(index, focus) {
    tabs.forEach(function (tab, i) {
      var active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[i].hidden = !active;
      panels[i].classList.toggle('is-active', active);
    });
    if (focus) tabs[index].focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { activateTab(i); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); activateTab(next, true); }
    });
  });
  activateTab(0);

  /* ---------- character modal ---------- */
  /* Nội dung nhân vật đối chiếu từ:
     [1] vi.wikipedia.org/wiki/San_Hậu   [2] Vietnam News, 18/01/2026 */
  var characters = [
    {
      role: 'TƯỚNG · VAI CHÍNH', name: 'Đổng Kim Lân',
      text: 'Theo Wikipedia tiếng Việt, Đổng Kim Lân cùng Nguyệt Hạo, thái giám Tử Trình và Khương Linh Tá lập mưu cứu Phàn thứ hậu cùng hoàng tử mới sinh thoát khỏi ngục tối. Khi chuyện bại lộ và Linh Tá ở lại cản quân, Kim Lân đưa hai mẹ con chạy trốn, lạc trong rừng rồi được ngọn đuốc của bạn dẫn về thành San Hậu. Ông củng cố lực lượng, tiếp tục chiến đấu; khi Tạ Thiên Lăng bắt mẹ ông làm con tin, Nguyệt Hạo đã giúp quân Kim Lân đưa bà đổi lấy mẹ ông. Cuối cùng quân Kim Lân chiến thắng, hoàng tử lên ngôi. Vietnam News (2026) ghi nhận đây là vai diễn kinh điển mà diễn viên Vũ Mạnh Linh đã đoạt huy chương vàng tại Liên hoan Tuồng và Âm nhạc truyền thống quốc gia.',
      source: 'Nguồn: [1] Wikipedia tiếng Việt · San Hậu · [2] Vietnam News, 18/01/2026',
      vars: { base: '#f3ddb6', accent: '#c2241c', ring: '#d9ac60', line: '#2a0f0b' }
    },
    {
      role: 'TƯỚNG · TỬ TRẬN', name: 'Khương Linh Tá',
      text: 'Khi cuộc cứu giá bại lộ, Khương Linh Tá ở lại cản quân của Tạ Thiên Lăng để Đổng Kim Lân đưa thứ phi và hoàng tử thoát đi; chống không nổi, ông bị chém đứt đầu. Wikipedia tiếng Việt chép hồn ông hiện lên thành ngọn đuốc đưa đường cho Kim Lân trong rừng, và cuối cùng hiện về chém Tạ Ôn Đình. Vietnam News (2026) còn nhắc một đoạn trích nổi tiếng: Tá nhặt chiếc đầu đã rơi, đặt lại lên vai rồi tiếp tục hát — một ví dụ của lối diễn ước lệ, nơi cái chết không khép lại vai diễn.',
      source: 'Nguồn: [1] Wikipedia tiếng Việt · San Hậu · [2] Vietnam News, 18/01/2026',
      vars: { base: '#e2c69c', accent: '#3d2620', ring: '#b98b45', line: '#160b09' }
    },
    {
      role: 'THÁI SƯ · PHẢN DIỆN', name: 'Tạ Thiên Lăng',
      text: 'Nhân lúc vua Tề già yếu sắp qua đời, thái sư Tạ Thiên Lăng cùng anh em âm mưu chiếm ngôi, tống giam Phàn thứ hậu đang có mang. Ông mở yến tiệc mời bá quan văn võ; khi lão quan Triệu Khắc Thường đứng ra chất vấn, em ông là Tạ Ôn Đình chém đầu Khắc Thường ngay giữa tiệc. Sau đó Thiên Lăng cho quân đuổi bắt những người cứu giá và bắt mẹ của Đổng Kim Lân làm con tin. Cuối cùng quân Kim Lân chiến thắng, Thiên Lăng bị đuổi về quê.',
      source: 'Nguồn: [1] Wikipedia tiếng Việt · San Hậu',
      vars: { base: '#f8f1e2', accent: '#7d858a', ring: '#c9c1b0', line: '#211a17' }
    },
    {
      role: 'THỨ HẬU · CHỊ BA HỌ TẠ', name: 'Nguyệt Hạo',
      text: 'Nguyệt Hạo là chị ba của các anh em họ Tạ, vốn cũng là một thứ hậu của vua Tề. Đau đớn vì các em phản bội, bà cùng thái giám Tử Trình, Đổng Kim Lân và Khương Linh Tá lập mưu cứu Phàn thứ hậu và hoàng tử mới sinh. Về sau bà tu trong chùa và giúp quân của Kim Lân đưa bà đổi lấy mẹ Kim Lân, đang bị Tạ Thiên Lăng giữ làm con tin. Wikipedia tiếng Việt ghi trong hát bội phía Nam, nhân vật này được gọi là Tạ Nguyệt Kiểu.',
      source: 'Nguồn: [1] Wikipedia tiếng Việt · San Hậu (mục Nội dung và Biến thể)',
      vars: { base: '#f7e4bb', accent: '#b9822d', ring: '#e7c884', line: '#3a2410' }
    }
  ];

  var modal = $('#charModal');
  var modalPanel = $('.modal-panel', modal);
  var lastFocused = null;

  function applyMaskVars(el, v) {
    el.style.setProperty('--m-base', v.base);
    el.style.setProperty('--m-accent', v.accent);
    el.style.setProperty('--m-ring', v.ring);
    el.style.setProperty('--m-line', v.line);
  }

  function openModal(index, trigger) {
    var c = characters[index];
    if (!c) return;
    lastFocused = trigger || document.activeElement;
    applyMaskVars(modalPanel, c.vars);
    $('#modalRole').textContent = c.role;
    $('#modalName').textContent = c.name;
    $('#modalText').textContent = c.text;
    $('#modalSource').textContent = c.source || 'Nguồn: [1] Wikipedia tiếng Việt · San Hậu';
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    $('.modal-close', modal).focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused) lastFocused.focus();
  }

  $$('.char-card').forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(parseInt(card.getAttribute('data-char'), 10), card);
    });
  });
  $$('[data-close]', modal).forEach(function (el) { el.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!modal.hidden) closeModal();
      else if (nav.classList.contains('is-open')) setMenu(false);
    }
    if (e.key === 'Tab' && !modal.hidden) {
      var focusables = $$('button, a[href], input, select, [tabindex]:not([tabindex="-1"])', modal);
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Registration form removed: section 06 now links to mua-ve.html#chon-cho.
     Ticket form validation lives in assets/js/ticket.js. */

  /* ---------- subtle hero parallax (legacy hero only) ---------- */
  var art = $('#heroArt');
  var layer = art ? $('.art-parallax', art) : null;
  if (art && layer && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    var raf = null;
    art.addEventListener('mousemove', function (e) {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        var r = art.getBoundingClientRect();
        var dx = (e.clientX - r.left) / r.width - 0.5;
        var dy = (e.clientY - r.top) / r.height - 0.5;
        layer.style.transform = 'translate(' + (dx * 16).toFixed(1) + 'px,' + (dy * 12).toFixed(1) + 'px)';
        raf = null;
      });
    });
    art.addEventListener('mouseleave', function () { layer.style.transform = ''; });
  }
})();
