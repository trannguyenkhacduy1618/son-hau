/* SƠN HẬU — chuyển động lớp "cuộn lụa": hé mở ảnh, trôi nhẹ, parallax.
   Không phụ thuộc thư viện, tự tắt khi người dùng giảm chuyển động. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var anims = Array.prototype.slice.call(document.querySelectorAll('[data-anim]'));
  var paras = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));

  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });
    anims.forEach(function (el) { io.observe(el); });
  } else {
    anims.forEach(function (el) { el.classList.add('is-in'); });
  }

  if (!reduce && paras.length) {
    var ticking = false;
    function frame() {
      var vh = window.innerHeight;
      paras.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.1;
        var mid = r.top + r.height / 2 - vh / 2;
        el.style.transform = 'translate3d(0,' + (-mid * speed).toFixed(1) + 'px,0)';
      });
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { window.requestAnimationFrame(frame); ticking = true; }
    }, { passive: true });
    window.addEventListener('resize', frame);
    frame();
  }
})();
