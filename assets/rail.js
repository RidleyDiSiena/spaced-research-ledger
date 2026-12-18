/* SRL console rail and theme switch. Reads window.SRL_MENU (assets/menu.js,
   written by build_site.py) and paints the left rail on every page; hrefs in
   the menu are relative to the site root, resolved from this script's own
   URL so one file serves every depth. Two themes, remembered per browser. */
(function () {
  var root = document.documentElement;
  var me = document.currentScript && document.currentScript.src;
  var base = me ? me.replace(/assets\/[^\/]*$/, '') : '';
  function norm(u) { return u.split('#')[0].replace(/index\.html$/, ''); }
  var here = norm(location.href);
  var nav = document.getElementById('rail');
  if (nav && window.SRL_MENU) {
    var out = '<div class="cap"></div>';
    window.SRL_MENU.forEach(function (it) {
      if (it.lbl) { out += '<div class="lbl">' + it.lbl + '</div>'; return; }
      var href = it.ext ? it.h : base + it.h;
      var on = !it.ext && norm(href) === here;
      if (it.sub) {
        var open = on || (norm(href).length > base.length && here.indexOf(norm(href)) === 0), subs = '';
        it.sub.forEach(function (s) {
          var son = norm(base + s.h) === here;
          if (son) open = true;
          subs += '<a href="' + base + s.h + '"' + (son ? ' class="on" aria-current="page"' : '') + '>' + s.n + '</a>';
        });
        out += '<div class="grp' + (open ? ' open' : '') + '"><a class="g' + (on ? ' on' : '') + '" href="' + href + '">' + it.n + '</a><div class="sub">' + subs + '</div></div>';
      } else {
        out += '<a' + (it.ext ? ' class="ext" rel="noopener"' : on ? ' class="on" aria-current="page"' : '') + ' href="' + href + '">' + it.n + '</a>';
      }
    });
    nav.innerHTML = out + '<div class="foot"></div>';
  }
  var sw = document.getElementById('theme');
  function paint() {
    var t = root.getAttribute('data-theme');
    if (sw) sw.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === t ? 'true' : 'false'); });
  }
  if (sw) {
    sw.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-t]'); if (!b) return;
      root.setAttribute('data-theme', b.dataset.t);
      try { localStorage.setItem('srl-theme', b.dataset.t); } catch (e) {}
      paint();
    });
  }
  paint();
})();
