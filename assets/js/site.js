// Shared interactions: scroll reveal, chapter scroll-spy, icon size switch.

(function () {
  // ---- reveal on scroll ----
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealItems.forEach(function (el) { io.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-in'); });
  }

  // ---- scroll-spy for chapter nav (index page) ----
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[data-spy]'));
  if (navLinks.length && 'IntersectionObserver' in window) {
    var targets = navLinks
      .map(function (link) { return document.querySelector(link.getAttribute('data-spy')); })
      .filter(Boolean);

    var setActive = function (id) {
      navLinks.forEach(function (link) {
        link.classList.toggle('is-active', link.getAttribute('data-spy') === '#' + id);
      });
    };

    var spy = new IntersectionObserver(function (entries) {
      var visible = entries
        .filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      if (visible.length) setActive(visible[0].target.id);
    }, { rootMargin: '-15% 0px -55% 0px', threshold: [0.05, 0.25, 0.6] });

    targets.forEach(function (t) { spy.observe(t); });
  }

  // ---- icon size switch (icon system page) ----
  var seg = document.querySelector('[data-icon-sizes]');
  if (seg) {
    var grid = document.querySelector('[data-icon-grid]');
    seg.addEventListener('click', function (event) {
      var btn = event.target.closest('button');
      if (!btn) return;
      seg.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      if (grid) grid.style.setProperty('--icon-size', btn.getAttribute('data-size') + 'px');
    });
  }
})();

// ---- lightbox for dense diagrams ----
(function () {
  var zoomables = document.querySelectorAll('img[data-zoom]');
  if (!zoomables.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<button class="lb-close" type="button">关闭 / Esc</button><img alt="">';
  document.body.appendChild(box);

  var big = box.querySelector('img');
  var close = function () {
    box.classList.remove('open');
    document.body.classList.remove('locked');
    big.removeAttribute('src');
  };

  zoomables.forEach(function (img) {
    img.addEventListener('click', function () {
      big.src = img.getAttribute('data-zoom') || img.src;
      big.alt = img.alt || '';
      box.classList.add('open');
      document.body.classList.add('locked');
    });
  });

  box.addEventListener('click', function (event) {
    if (event.target === box || event.target.classList.contains('lb-close')) close();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && box.classList.contains('open')) close();
  });
})();
