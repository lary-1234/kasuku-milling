// Kasuku Milling – menyu ya simu na fomu ya oda / mobile menu and order form
(function () {
  var WHATSAPP = '255749671639';
  var EN = (document.documentElement.lang || '').indexOf('en') === 0;

  // Menyu ya simu (☰) / mobile menu
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? toggle.dataset.close : toggle.dataset.open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('menu-open')) {
        header.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', toggle.dataset.open);
        toggle.focus();
      }
    });
  }


  // Michoro ya mwendo / animations: reveal on scroll + count-up
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('[data-reveal]');
  function countUp(el) {
    var end = parseInt(el.getAttribute('data-count'), 10), t0 = null, dur = 1400;
    if (reduce || !end) { el.textContent = end; return; }
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(end * e);
      if (k < 1) requestAnimationFrame(step);
    }
    el.textContent = '0';
    requestAnimationFrame(step);
  }
  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.classList.add('in');
        el.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // Mwaka / year
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Fomu ya oda → WhatsApp / order form → WhatsApp
  var L = EN ? {
    err: 'Please fill in your name, phone number, location and number of bags.',
    hi: 'Hello Kasuku Milling, I would like to order:', product: 'Product', qty: 'Number of bags',
    name: 'Name', shop: 'Shop', phone: 'Phone', place: 'Location', note: 'Details'
  } : {
    err: 'Tafadhali jaza jina, namba ya simu, mahali na idadi ya mifuko.',
    hi: 'Habari Kasuku Milling, ningependa kuagiza:', product: 'Bidhaa', qty: 'Idadi ya mifuko',
    name: 'Jina', shop: 'Duka', phone: 'Simu', place: 'Mahali', note: 'Maelezo'
  };
  var form = document.getElementById('order-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (id) { return (document.getElementById(id).value || '').trim(); };
      var err = document.getElementById('form-error');
      if (!v('jina') || !v('simu') || !v('mahali') || !v('idadi')) { err.textContent = L.err; return; }
      err.textContent = '';
      var lines = [
        L.hi,
        '• ' + L.product + ': ' + v('bidhaa'),
        '• ' + L.qty + ': ' + v('idadi'),
        '• ' + L.name + ': ' + v('jina'),
        v('duka') ? '• ' + L.shop + ': ' + v('duka') : '',
        '• ' + L.phone + ': ' + v('simu'),
        '• ' + L.place + ': ' + v('mahali'),
        v('ujumbe') ? '• ' + L.note + ': ' + v('ujumbe') : ''
      ].filter(Boolean);
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  }
})();
