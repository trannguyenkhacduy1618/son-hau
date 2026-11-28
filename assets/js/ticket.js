/* Ticket page + interactive seat map — demo only, no network calls */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header + back to top ---------- */
  var header = $('#siteHeader');
  var toTop = $('#toTop');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-visible', y > 600);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- mobile menu ---------- */
  var menuBtn = $('#menuToggle');
  var nav = $('#mainNav');
  if (menuBtn && nav) {
    function setMenu(open) {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    }
    menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ---------- seat map ---------- */
  var form = $('#ticketForm');
  var map = $('#seatMap');
  if (!form || !map) return;

  var ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  var COLS = 14;
  var MAX_SEATS = 6;
  var ZONES = {
    vang: { label: 'Vàng', price: 350000, cls: 'z-vang' },
    bac:  { label: 'Bạc',  price: 250000, cls: 'z-bac'  },
    dong: { label: 'Đồng', price: 150000, cls: 'z-dong' }
  };
  var OCCUPIED = {
    A05: 1, A06: 1, A09: 1, A14: 1,
    B01: 1, B02: 1, B08: 1, B12: 1,
    C04: 1, C07: 1, C08: 1,
    D03: 1, D04: 1, D11: 1,
    E05: 1, E10: 1, E13: 1,
    F02: 1, F06: 1, F13: 1, F14: 1,
    G06: 1, G07: 1, G12: 1,
    H01: 1, H09: 1, H10: 1
  };

  var seatData = {};
  var selected = [];
  var fmt = function (n) { return n.toLocaleString('vi-VN') + ' ₫'; };
  var pad = function (n) { return n < 10 ? '0' + n : String(n); };
  var seatId = function (r, c) { return ROWS[r] + pad(c); };
  var zoneForRow = function (r) { return r < 3 ? 'vang' : (r < 6 ? 'bac' : 'dong'); };

  var chips = $('#seatChips');
  var empty = $('#seatEmpty');
  var status = $('#seatStatus');
  var breakdown = $('#seatBreakdown');
  var info = $('#seatInfo');
  var clearBtn = $('#clearSeats');
  var mapTotal = $('#mapTotal');
  var seatCountBadge = $('#seatCountBadge');
  var formSeatBox = $('#formSeatBox');
  var formSeatCount = $('#formSeatCount');
  var formSeatList = $('#formSeatList');
  var seatsInput = $('#t-seats');
  var totalInput = $('#t-total');
  var qtyInput = $('#t-qty');
  var ticketTotal = $('#ticketTotal');
  var msg = $('#ticketMsg');
  var submitBtn = form.querySelector('button[type="submit"]');

  function describeSeat(s, state) {
    var z = ZONES[s.zone];
    var text = s.occupied ? 'đã giữ, không thể chọn' : (state === 'selected' ? 'đang chọn' : 'còn trống');
    return 'Ghế ' + s.id + ', hàng ' + s.row + ', số ' + pad(s.number) + ', khu ' + z.label + ', ' + fmt(s.price) + ', ' + text;
  }

  function buildMap() {
    var frag = document.createDocumentFragment();
    ROWS.forEach(function (rowLabel, r) {
      var row = document.createElement('div');
      row.className = 'seat-row';
      row.setAttribute('role', 'row');
      row.setAttribute('aria-rowindex', String(r + 1));
      row.setAttribute('aria-label', 'Hàng ' + rowLabel);

      var left = document.createElement('span');
      left.className = 'row-label';
      left.setAttribute('role', 'rowheader');
      left.textContent = rowLabel;
      row.appendChild(left);

      for (var c = 1; c <= COLS; c++) {
        if (c === 5 || c === 11) {
          var aisle = document.createElement('span');
          aisle.className = 'seat-aisle';
          aisle.setAttribute('aria-hidden', 'true');
          row.appendChild(aisle);
        }

        var id = seatId(r, c);
        var zone = zoneForRow(r);
        var occupied = !!OCCUPIED[id];
        var s = {
          id: id, row: rowLabel, rowIndex: r, number: c,
          zone: zone, price: ZONES[zone].price, occupied: occupied
        };
        seatData[id] = s;

        var cell = document.createElement('div');
        cell.className = 'seat-cell';
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-colindex', String(c));

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'seat ' + ZONES[zone].cls + (occupied ? ' is-occupied' : '');
        btn.setAttribute('data-seat', id);
        btn.setAttribute('data-row', String(r));
        btn.setAttribute('data-col', String(c));
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', describeSeat(s));
        btn.textContent = pad(c);
        if (occupied) btn.disabled = true;

        cell.appendChild(btn);
        row.appendChild(cell);
      }

      var right = document.createElement('span');
      right.className = 'row-label';
      right.setAttribute('role', 'rowheader');
      right.textContent = rowLabel;
      row.appendChild(right);

      frag.appendChild(row);
    });
    map.appendChild(frag);
  }

  function findSeatButton(id) {
    return map.querySelector('.seat[data-seat="' + id + '"]');
  }

  function setSeatVisual(id, isSelected) {
    var btn = findSeatButton(id);
    if (!btn || !seatData[id]) return;
    btn.classList.toggle('is-selected', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
    btn.setAttribute('aria-label', describeSeat(seatData[id], isSelected ? 'selected' : ''));
  }

  function currentTotal() {
    return selected.reduce(function (sum, id) { return sum + (seatData[id] ? seatData[id].price : 0); }, 0);
  }

  function drawChips() {
    chips.textContent = '';
    selected.forEach(function (id) {
      var s = seatData[id];
      if (!s) return;
      var chip = document.createElement('span');
      chip.className = 'seat-chip ' + ZONES[s.zone].cls;

      var label = document.createElement('span');
      label.textContent = id + ' · ' + fmt(s.price);
      chip.appendChild(label);

      var remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'chip-remove';
      remove.setAttribute('data-remove', id);
      remove.setAttribute('aria-label', 'Bỏ ghế ' + id);
      remove.textContent = '×';
      chip.appendChild(remove);

      chips.appendChild(chip);
    });
    empty.hidden = selected.length > 0;
    clearBtn.disabled = selected.length === 0;
  }

  function drawBreakdown() {
    var counts = { vang: 0, bac: 0, dong: 0 };
    selected.forEach(function (id) {
      if (seatData[id]) counts[seatData[id].zone] += 1;
    });
    var parts = [];
    Object.keys(ZONES).forEach(function (key) {
      if (counts[key]) parts.push(ZONES[key].label + ' × ' + counts[key]);
    });
    breakdown.textContent = parts.length ? parts.join(' · ') : 'Chưa có ghế nào.';
  }

  function sync() {
    var total = currentTotal();
    var ids = selected.join(', ');
    var detail = selected.map(function (id) {
      var s = seatData[id];
      return id + ' (' + ZONES[s.zone].label + ' · ' + fmt(s.price) + ')';
    }).join(' · ');

    mapTotal.textContent = fmt(total);
    ticketTotal.textContent = fmt(total);
    seatCountBadge.textContent = selected.length + '/' + MAX_SEATS;
    seatsInput.value = ids;
    totalInput.value = String(total);
    qtyInput.value = String(selected.length);
    formSeatCount.textContent = selected.length + ' / ' + MAX_SEATS + ' ghế';
    formSeatList.textContent = selected.length ? detail : 'Hãy chọn ít nhất một ghế trên sơ đồ trước khi xác nhận.';
    formSeatBox.classList.remove('needs-seat');
    status.classList.remove('is-warning');
    status.textContent = selected.length
      ? 'Đã chọn ' + selected.length + ' ghế: ' + ids + '. Tạm tính ' + fmt(total) + '.'
      : 'Chưa chọn ghế nào.';
    if (msg) { msg.textContent = ''; msg.classList.remove('is-error'); }
    if (submitBtn) submitBtn.textContent = 'Xác nhận giữ chỗ →';
    drawChips();
    drawBreakdown();
  }

  function toggleSeat(id) {
    var s = seatData[id];
    if (!s || s.occupied) return;
    var idx = selected.indexOf(id);
    if (idx >= 0) {
      selected.splice(idx, 1);
      setSeatVisual(id, false);
    } else {
      if (selected.length >= MAX_SEATS) {
        status.classList.add('is-warning');
        status.textContent = 'Chỉ có thể thử tối đa ' + MAX_SEATS + ' ghế mỗi lần. Bỏ bớt một ghế trước khi chọn tiếp.';
        return;
      }
      selected.push(id);
      setSeatVisual(id, true);
    }
    sync();
  }

  function removeSeat(id) {
    var idx = selected.indexOf(id);
    if (idx < 0) return;
    selected.splice(idx, 1);
    setSeatVisual(id, false);
    sync();
  }

  function closestEl(target, selector) {
    while (target && target !== document) {
      if (target.matches && target.matches(selector)) return target;
      target = target.parentNode;
    }
    return null;
  }

  function showSeatInfo(id) {
    var s = seatData[id];
    if (!s) return;
    var btn = findSeatButton(id);
    var stateText = s.occupied
      ? 'Đã giữ · không thể chọn'
      : (btn && btn.classList.contains('is-selected') ? 'Đang chọn' : 'Còn trống');
    info.textContent = 'Ghế ' + s.id + ' · Hàng ' + s.row + ' · Khu ' + ZONES[s.zone].label +
      ' · ' + fmt(s.price) + ' · ' + stateText;
  }

  function resetInfo() {
    info.textContent = 'Thông tin ghế sẽ hiện ở đây khi bạn rê chuột hoặc focus bằng bàn phím.';
  }

  function nextSeat(r, c, dr, dc) {
    r += dr; c += dc;
    while (r >= 0 && r < ROWS.length && c >= 1 && c <= COLS) {
      var btn = findSeatButton(seatId(r, c));
      if (btn && !btn.disabled) return btn;
      r += dr; c += dc;
    }
    return null;
  }

  function scanRow(r, start, step) {
    for (var c = start; c >= 1 && c <= COLS; c += step) {
      var btn = findSeatButton(seatId(r, c));
      if (btn && !btn.disabled) return btn;
    }
    return null;
  }

  buildMap();

  map.addEventListener('click', function (e) {
    var btn = closestEl(e.target, '.seat');
    if (btn && map.contains(btn)) toggleSeat(btn.getAttribute('data-seat'));
  });

  chips.addEventListener('click', function (e) {
    var btn = closestEl(e.target, '.chip-remove');
    if (btn && chips.contains(btn)) removeSeat(btn.getAttribute('data-remove'));
  });

  clearBtn.addEventListener('click', function () {
    selected.slice().forEach(function (id) { setSeatVisual(id, false); });
    selected.length = 0;
    sync();
  });

  map.addEventListener('mouseover', function (e) {
    var btn = closestEl(e.target, '.seat');
    if (btn) showSeatInfo(btn.getAttribute('data-seat'));
  });
  map.addEventListener('focusin', function (e) {
    var btn = closestEl(e.target, '.seat');
    if (btn) showSeatInfo(btn.getAttribute('data-seat'));
  });
  map.addEventListener('mouseleave', resetInfo);
  map.addEventListener('focusout', function (e) {
    if (!map.contains(e.relatedTarget)) resetInfo();
  });

  map.addEventListener('keydown', function (e) {
    var btn = closestEl(e.target, '.seat');
    if (!btn) return;
    var r = parseInt(btn.getAttribute('data-row'), 10);
    var c = parseInt(btn.getAttribute('data-col'), 10);
    var target = null;

    if (e.key === 'ArrowRight') target = nextSeat(r, c, 0, 1);
    else if (e.key === 'ArrowLeft') target = nextSeat(r, c, 0, -1);
    else if (e.key === 'ArrowDown') target = nextSeat(r, c, 1, 0);
    else if (e.key === 'ArrowUp') target = nextSeat(r, c, -1, 0);
    else if (e.key === 'Home') target = scanRow(r, 1, 1);
    else if (e.key === 'End') target = scanRow(r, COLS, -1);
    else return;

    e.preventDefault();
    if (target) target.focus();
  });

  /* ---------- validation + demo confirmation ---------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#t-name'), phone = $('#t-phone'), email = $('#t-email');
    var bad = [];
    [name, phone, email].forEach(function (f) { f.classList.remove('invalid'); });

    if (!selected.length) {
      formSeatBox.classList.add('needs-seat');
      msg.textContent = 'Vui lòng chọn ít nhất một ghế trên sơ đồ chỗ ngồi.';
      msg.classList.add('is-error');
      var seatSection = $('#chon-cho');
      if (seatSection) seatSection.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      return;
    }

    if (!name.value.trim()) bad.push(name);
    if (!/^0\d{8,10}$/.test(phone.value.replace(/[\s.\-]/g, ''))) bad.push(phone);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) bad.push(email);

    if (bad.length) {
      bad.forEach(function (f) { f.classList.add('invalid'); });
      msg.textContent = 'Vui lòng kiểm tra lại họ tên, số điện thoại và email.';
      msg.classList.add('is-error');
      bad[0].focus();
      return;
    }

    msg.classList.remove('is-error');
    msg.textContent = 'Cảm ơn ' + name.value.trim() + '! Giao diện minh hoạ ghi nhận ' + selected.length +
      ' ghế (' + selected.join(', ') + ') · tạm tính ' + fmt(currentTotal()) +
      '. Đây không phải vé thật, không có suất diễn nào được xác nhận và không phát sinh thanh toán.';
    if (submitBtn) submitBtn.textContent = 'Đã ghi nhận (minh hoạ) ✓';
  });

  $$('input, textarea', form).forEach(function (input) {
    input.addEventListener('input', function () {
      input.classList.remove('invalid');
      if (msg) { msg.textContent = ''; msg.classList.remove('is-error'); }
      if (submitBtn) submitBtn.textContent = 'Xác nhận giữ chỗ →';
    });
  });

  sync();
  resetInfo();
})();
