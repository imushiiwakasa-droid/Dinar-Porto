/* Dinar Iwang Sugiro — script.js
   Vanilla JS. Dipakai di index.html (navigasi) dan cv.html (tombol cetak). */
(function () {
  'use strict';

  /* ---------- Halaman utama: navigasi ---------- */
  var header = document.getElementById('site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  if (header && toggle && nav) {
    var setMenu = function (open) {
      nav.classList.toggle('is-open', open);
      header.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    };

    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setMenu(false); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) { setMenu(false); }
    });

    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* Tandai menu sesuai bagian yang sedang dilihat */
    var links = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) { return; }
          links.forEach(function (a) { a.removeAttribute('aria-current'); });
          var active = map[entry.target.id];
          if (active) { active.setAttribute('aria-current', 'true'); }
        });
      }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

      Object.keys(map).forEach(function (id) {
        var section = document.getElementById(id);
        if (section) { observer.observe(section); }
      });
    }
  }

  /* ---------- Halaman CV: cetak / simpan PDF ---------- */
  var printButtons = document.querySelectorAll('[data-print]');
  var downloadButtons = document.querySelectorAll('[data-download]');

  if (printButtons.length || downloadButtons.length) {
    var originalTitle = document.title;
    var fileTitle = 'CV Dinar Iwang Sugiro';

    /* Judul dokumen menjadi nama file default saat "Simpan sebagai PDF" */
    window.addEventListener('beforeprint', function () { document.title = fileTitle; });
    window.addEventListener('afterprint', function () { document.title = originalTitle; });

    var doPrint = function () {
      if (typeof window.print === 'function') { window.print(); }
    };

    Array.prototype.forEach.call(printButtons, function (b) { b.addEventListener('click', doPrint); });
    Array.prototype.forEach.call(downloadButtons, function (b) { b.addEventListener('click', doPrint); });

    /* cv.html?unduh=1 (tombol "Download CV" di portofolio) langsung membuka dialog cetak */
    if (/[?&]unduh=1(&|$)/.test(window.location.search)) {
      var openDialog = function () { window.setTimeout(doPrint, 400); };
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(openDialog);
      } else {
        window.addEventListener('load', openDialog);
      }
    }
  }
})();
