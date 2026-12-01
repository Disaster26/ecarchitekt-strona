(function () {
  // menu na telefonie
  var b = document.querySelector('.burger'), m = document.getElementById('menu');
  if (b) b.addEventListener('click', function () {
    var o = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!o)); m.classList.toggle('otwarte', !o);
    document.body.style.overflow = o ? '' : 'hidden';
  });
  var s = document.querySelector('.pod-strz');
  if (s) s.addEventListener('click', function () {
    var li = s.closest('.ma-pod'), o = li.classList.toggle('otw');
    s.setAttribute('aria-expanded', String(o));
  });

  // okno projektu
  var lb = document.getElementById('lb');
  if (lb) {
    var tr = lb.querySelector('.lb-tresc');
    var otworz = function (id, zHist) {
      var t = document.getElementById('t-' + id); if (!t) return;
      tr.innerHTML = ''; tr.appendChild(t.content.cloneNode(true));
      lb.hidden = false; lb.scrollTop = 0; document.body.style.overflow = 'hidden';
      if (!zHist) history.replaceState(null, '', '#' + id);
      lb.querySelector('.lb-x').focus({ preventScroll: true });
    };
    var zamknij = function () {
      lb.hidden = true; document.body.style.overflow = '';
      history.replaceState(null, '', location.pathname + location.search);
    };
    document.querySelectorAll('[data-lb]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); otworz(a.dataset.lb); });
    });
    lb.querySelector('.lb-x').addEventListener('click', zamknij);
    if (location.hash.length > 1) otworz(decodeURIComponent(location.hash.slice(1)), true);

    // powiększenie rysunku w pełnej rozdzielczości
    var lupa = document.getElementById('lupa'), li = lupa.querySelector('img'), lp = lupa.querySelector('.lupa-p');
    tr.addEventListener('click', function (e) {
      var f = e.target.closest('.lb-obr'); if (!f) return;
      li.src = f.dataset.pelny; li.width = f.dataset.w; li.height = f.dataset.h; li.alt = (f.querySelector('img') || {}).alt || '';
      lupa.hidden = false;
      requestAnimationFrame(function () { lp.scrollLeft = (lp.scrollWidth - lp.clientWidth) / 2; lp.scrollTop = (lp.scrollHeight - lp.clientHeight) / 2; });
    });
    var zl = function () { lupa.hidden = true; li.removeAttribute('src'); };
    lupa.querySelector('.lupa-x').addEventListener('click', zl);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!lupa.hidden) zl(); else if (!lb.hidden) zamknij();
    });
    var d = null;
    lp.addEventListener('mousedown', function (e) { d = { x: e.clientX, y: e.clientY, l: lp.scrollLeft, t: lp.scrollTop }; e.preventDefault(); });
    window.addEventListener('mousemove', function (e) { if (d) { lp.scrollLeft = d.l - (e.clientX - d.x); lp.scrollTop = d.t - (e.clientY - d.y); } });
    window.addEventListener('mouseup', function () { d = null; });
  }

  // filmy YouTube po kliknięciu
  document.querySelectorAll('.film-f').forEach(function (bt) {
    bt.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + bt.dataset.yt + '?autoplay=1&rel=0';
      f.title = bt.getAttribute('aria-label').replace('Odtwórz film: ', '');
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture'; f.allowFullscreen = true;
      bt.replaceWith(f);
    });
  });
})();
