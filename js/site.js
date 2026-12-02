/* Small shared helpers for all pages: cookie / third-party content notice. */
(function () {
  var KEY = 'kk-cookie-notice-ok';
  try { if (localStorage.getItem(KEY)) return; } catch (e) { /* private mode: just show it */ }

  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var T = {
    en: ['This website does not use its own cookies, but embedded content (Altmetric, PlumX and scite badges, iNaturalist, the map and the visitor counters) comes from external services, which may store cookies and collect anonymous visit statistics.', 'OK, got it'],
    pl: ['Ta strona nie używa własnych plików cookie, ale osadzone treści (wskaźniki Altmetric, PlumX i scite, iNaturalist, mapa oraz liczniki odwiedzin) pochodzą z zewnętrznych serwisów, które mogą zapisywać pliki cookie i zbierać anonimowe statystyki odwiedzin.', 'OK, rozumiem'],
    es: ['Este sitio web no utiliza cookies propias, pero el contenido integrado (indicadores de Altmetric, PlumX y scite, iNaturalist, el mapa y los contadores de visitas) procede de servicios externos que pueden guardar cookies y recopilar estadísticas anónimas de visitas.', 'Entendido'],
    zh: ['本网站本身不使用 Cookie，但嵌入的内容（Altmetric、PlumX 和 scite 指标、iNaturalist、地图以及访客统计）来自外部服务，这些服务可能会存储 Cookie 并收集匿名访问统计数据。', '知道了']
  };
  var t = T[lang] || T.en;

  function show() {
    var bar = document.createElement('div');
    bar.className = 'cookie-notice';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Cookies');
    bar.innerHTML = '<span>' + t[0] + '</span> <button type="button" class="btn btn-sm btn-light">' + t[1] + '</button>';
    bar.querySelector('button').addEventListener('click', function () {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      bar.parentNode.removeChild(bar);
    });
    document.body.appendChild(bar);
  }
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
