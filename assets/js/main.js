/* Small, dependency-free behaviours: mobile menu, light/dark theme,
   publication search and filters, and "copy citation" buttons.
   The pages remain readable and navigable without this file. */
(function () {
  'use strict';

  /* ----- Mobile menu ----- */
  var navToggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) {
        var firstLink = nav.querySelector('a');
        if (firstLink) { firstLink.focus(); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
        navToggle.focus();
      }
    });
  }

  /* ----- Light / dark theme ----- */
  var themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var root = document.documentElement;
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* private mode: ignore */ }
    });
  }

  /* ----- Publications: search and filters ----- */
  var pubRoot = document.querySelector('[data-pubs]');
  if (pubRoot) {
    var search = document.getElementById('pub-search');
    var leadOnly = document.getElementById('pub-lead');
    var typeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-pub-type]'));
    var items = Array.prototype.slice.call(pubRoot.querySelectorAll('.pub'));
    var groups = Array.prototype.slice.call(pubRoot.querySelectorAll('.pub-group'));
    var sections = Array.prototype.slice.call(pubRoot.querySelectorAll('.pub-section'));
    var count = document.getElementById('pub-count');
    var empty = document.getElementById('pub-empty');
    var type = 'all';

    var norm = function (s) {
      return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    };
    items.forEach(function (li) { li._text = norm(li.textContent); });

    var apply = function () {
      var q = norm(search ? search.value : '').trim().split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (li) {
        var ok = (type === 'all' || li.getAttribute('data-type') === type) &&
                 (!leadOnly || !leadOnly.checked || li.getAttribute('data-lead') === 'true') &&
                 q.every(function (w) { return li._text.indexOf(w) !== -1; });
        li.hidden = !ok;
        if (ok) { shown += 1; }
      });
      groups.forEach(function (g) {
        var n = g.querySelectorAll('.pub:not([hidden])').length;
        g.hidden = !n;
        // keep the "3 articles" note beside each year in step with the filter
        var note = g.querySelector('.pub-year small');
        if (note) {
          if (!note._unit) { note._unit = note.textContent.replace(/^\s*\d+\s*/, '').replace(/s$/, ''); }
          note.textContent = n + ' ' + note._unit + (n === 1 ? '' : 's');
        }
      });
      sections.forEach(function (s) { s.hidden = !s.querySelector('.pub:not([hidden])'); });
      if (count) { count.textContent = shown + (shown === 1 ? ' publication' : ' publications'); }
      if (empty) { empty.hidden = shown !== 0; }
    };

    if (search) { search.addEventListener('input', apply); }
    if (leadOnly) { leadOnly.addEventListener('change', apply); }
    typeButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        type = b.getAttribute('data-pub-type');
        typeButtons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        apply();
      });
    });
    apply();
  }

  /* ----- Print button (CV page). Shown only where printing is available. ----- */
  var printButtons = Array.prototype.slice.call(document.querySelectorAll('[data-print]'));
  var canPrint = typeof window.print === 'function' && !document.documentElement.hasAttribute('data-preview');
  printButtons.forEach(function (b) {
    if (!canPrint) { return; }
    b.hidden = false;
    b.addEventListener('click', function () { window.print(); });
  });

  /* ----- Viewer for the lab life photos and the research figures -----
     Without this script each link simply opens the picture itself. */
  var shots = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox]'));
  if (shots.length && typeof window.HTMLDialogElement === 'function') {
    var viewer = null;
    var viewerImg, viewerCaption, viewerCount;
    var current = 0;
    var showShot = function (i) {
      current = (i + shots.length) % shots.length;
      var link = shots[current];
      var thumb = link.querySelector('img');
      viewerImg.src = link.getAttribute('href');
      viewerImg.alt = thumb ? thumb.alt : '';
      viewerCaption.textContent = link.getAttribute('data-caption') || '';
      viewerCount.textContent = (current + 1) + ' / ' + shots.length;
    };
    var buildViewer = function () {
      var icon = function (name) { return '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>'; };
      viewer = document.createElement('dialog');
      viewer.className = 'lightbox';
      viewer.setAttribute('aria-label', 'Image viewer');
      viewer.innerHTML =
        '<figure><img alt=""><figcaption aria-live="polite" aria-atomic="true"><span class="lightbox-caption"></span><span class="lightbox-count"></span></figcaption></figure>' +
        '<button type="button" class="lightbox-prev" aria-label="Previous image">' + icon('i-arrow') + '</button>' +
        '<button type="button" class="lightbox-next" aria-label="Next image">' + icon('i-arrow') + '</button>' +
        '<button type="button" class="lightbox-close" aria-label="Close image viewer">' + icon('i-close') + '</button>';
      document.body.appendChild(viewer);
      viewerImg = viewer.querySelector('img');
      viewerCaption = viewer.querySelector('.lightbox-caption');
      viewerCount = viewer.querySelector('.lightbox-count');
      viewer.querySelector('.lightbox-prev').addEventListener('click', function () { showShot(current - 1); });
      viewer.querySelector('.lightbox-next').addEventListener('click', function () { showShot(current + 1); });
      viewer.querySelector('.lightbox-close').addEventListener('click', function () { viewer.close(); });
      viewer.addEventListener('click', function (e) { if (e.target === viewer) { viewer.close(); } });
      viewer.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { showShot(current - 1); }
        if (e.key === 'ArrowRight') { showShot(current + 1); }
      });
      viewer.addEventListener('close', function () { if (shots[current]) { shots[current].focus(); } });
    };
    shots.forEach(function (link, i) {
      link.addEventListener('click', function (e) {
        if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) { return; }
        e.preventDefault();
        if (!viewer) { buildViewer(); }
        showShot(i);
        viewer.showModal();
      });
    });
  }

  /* ----- Copy citation ----- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-copy]') : null;
    if (!btn) { return; }
    var text = btn.getAttribute('data-copy');
    var label = btn.querySelector('.copy-label');
    var done = function (msg) {
      // Tell screen readers too: the button's accessible name stays "Copy citation of ...".
      var status = document.getElementById('copy-status');
      if (!status) {
        status = document.createElement('span');
        status.id = 'copy-status';
        status.className = 'visually-hidden';
        status.setAttribute('role', 'status');
        document.body.appendChild(status);
      }
      status.textContent = msg === 'Copied' ? 'Citation copied' : msg;
      if (!label) { return; }
      var old = label.textContent;
      label.textContent = msg;
      setTimeout(function () { label.textContent = old; status.textContent = ''; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done('Copied'); }, function () { done('Copy failed'); });
    } else {
      done('Copy failed');
    }
  });

  /* ----- Visit count for the map in the footer -----
     count.js (only loaded when "goatcounter" is set in _config.yml) records the page itself.
     This adds one "visit" event, which GoatCounter counts once per visitor within eight hours. */
  function countVisit() {
    window.goatcounter.count({ path: 'visit', title: 'Visit', event: true });
  }
  if (window.goatcounter && window.goatcounter.count) {
    if (document.visibilityState === 'visible') {
      countVisit();
    } else {
      document.addEventListener('visibilitychange', function seen() {
        if (document.visibilityState !== 'visible') { return; }
        document.removeEventListener('visibilitychange', seen);
        countVisit();
      });
    }
  }
})();
