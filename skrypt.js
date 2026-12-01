(function () {
  // menu mobilne
  var b = document.querySelector('.burger'), m = document.getElementById('menu');
  if (b && m) b.addEventListener('click', function () {
    var o = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!o)); m.classList.toggle('otwarte', !o);
    document.body.style.overflow = o ? '' : 'hidden';
  });

  // komunikat cookies
  var ck = document.getElementById('cookies-ok');
  if (ck) ck.addEventListener('click', function () {
    try { localStorage.setItem('ck', '1'); } catch (e) {}
    document.getElementById('cookies').hidden = true;
  });

  // okno projektu (opis, dane, rysunek)
  var okno = document.getElementById('okno');
  if (okno) {
    var tr = okno.querySelector('.okno-tresc'), hdr = okno.querySelector('.okno-h');
    var otworz = function (id, zHistorii) {
      var art = document.getElementById(id); if (!art) return;
      var p = art.querySelector('.pr-pelny'); if (!p) return;
      tr.innerHTML = p.innerHTML;
      tr.classList.toggle('bez-rys', !p.querySelector('.pp-obr'));
      var r = art.querySelector('.w-rok');
      hdr.textContent = document.querySelector('.baner h1').textContent + (r && r.textContent ? ', ' + r.textContent : '');
      if (!okno.open) okno.showModal();
      okno.scrollTop = 0;
      if (!zHistorii) history.replaceState(null, '', '#' + id);
    };
    var zamknij = function () { if (okno.open) okno.close(); };
    okno.addEventListener('close', function () { history.replaceState(null, '', location.pathname + location.search); });
    okno.querySelector('.okno-x').addEventListener('click', zamknij);
    okno.addEventListener('click', function (e) { if (e.target === okno) zamknij(); });
    document.querySelectorAll('[data-dialog]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var el = document.getElementById(a.dataset.id);
        if (el && el.querySelector('.pr-pelny')) { e.preventDefault(); otworz(a.dataset.id); }
      });
    });
    if (location.hash.length > 1) otworz(decodeURIComponent(location.hash.slice(1)), true);

    // powiększenie rysunku w pełnej rozdzielczości
    var lupa = document.getElementById('lupa'), li = lupa.querySelector('img'), lp = lupa.querySelector('.lupa-p');
    tr.addEventListener('click', function (e) {
      var f = e.target.closest('.pp-obr'); if (!f) return;
      li.src = f.dataset.pelny; li.width = f.dataset.w; li.height = f.dataset.h;
      li.alt = (f.querySelector('img') || {}).alt || '';
      lupa.hidden = false;
      requestAnimationFrame(function () { lp.scrollLeft = (lp.scrollWidth - lp.clientWidth) / 2; lp.scrollTop = (lp.scrollHeight - lp.clientHeight) / 2; });
    });
    var zamknijLupe = function () { lupa.hidden = true; li.removeAttribute('src'); };
    lupa.querySelector('.lupa-x').addEventListener('click', zamknijLupe);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lupa.hidden) { e.preventDefault(); zamknijLupe(); } }, true);
    // przeciąganie myszą
    var d = null;
    lp.addEventListener('mousedown', function (e) { d = { x: e.clientX, y: e.clientY, l: lp.scrollLeft, t: lp.scrollTop }; lp.style.cursor = 'grabbing'; e.preventDefault(); });
    window.addEventListener('mousemove', function (e) { if (!d) return; lp.scrollLeft = d.l - (e.clientX - d.x); lp.scrollTop = d.t - (e.clientY - d.y); });
    window.addEventListener('mouseup', function () { d = null; lp.style.cursor = ''; });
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

  // mapa po kliknięciu
  var mb = document.querySelector('[data-mapa]');
  if (mb) mb.addEventListener('click', function () {
    var box = document.getElementById('mapa');
    box.innerHTML = '<iframe title="Mapa: ul. Radomska 51, 26-900 Kozienice" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=ul.+Radomska+51,+26-900+Kozienice&output=embed"></iframe>';
    box.classList.add('wl');
  });

  // formularz: na wersji roboczej nie wysyła
  var fm = document.getElementById('formularz');
  if (fm) fm.addEventListener('submit', function (e) {
    e.preventDefault();
    var info = fm.querySelector('.form-info');
    if (!fm.checkValidity()) { info.textContent = 'Uzupełnij imię, e-mail, wiadomość i zaznacz zgodę.'; info.hidden = false; return; }
    info.textContent = 'To wersja robocza strony: formularz zacznie wysyłać wiadomości na kontakt@ecarchitekt.pl po uruchomieniu strony pod adresem ecarchitekt.pl.';
    info.hidden = false;
  });
})();
