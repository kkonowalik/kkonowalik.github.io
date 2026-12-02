/* Renders the shared publication lists from publications.js into the page.
   You normally don't need to edit this file - edit publications.js instead.
   Each page contains empty lists like <ul data-pubs="articles"></ul>. */
(function () {

  var lang = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
  var PRE = '<a href="https://kkonowalik.github.io/preENM/" target="_blank">';
  var GH = '<a href="https://github.com/kkonowalik/preENM" target="_blank">GitHub</a>';
  var T = {
    en: { published: 'published in', 'not-yet': 'not published yet',
          'in-polish': '[in Polish with an English abstract]', researchgate: 'link to ResearchGate',
          preenm: 'the R code from this publication grew into the <b>preENM</b> package: ' + PRE + 'documentation</a> | ' + GH },
    pl: { published: 'opublikowane w', 'not-yet': 'jeszcze nieopublikowane',
          'in-polish': '[po polsku z angielskim abstraktem]', researchgate: 'link do ResearchGate',
          preenm: 'kod R z tej publikacji rozwinął się w pakiet <b>preENM</b>: ' + PRE + 'dokumentacja</a> | ' + GH },
    es: { published: 'publicado en', 'not-yet': 'aún no publicado',
          'in-polish': '[en polaco con resumen en inglés]', researchgate: 'enlace a ResearchGate',
          preenm: 'el código R de esta publicación se convirtió en el paquete <b>preENM</b>: ' + PRE + 'documentación</a> | ' + GH },
    zh: { published: '已发表于', 'not-yet': '尚未正式发表',
          'in-polish': '[波兰语，附英文摘要]', researchgate: 'ResearchGate 链接',
          preenm: '该论文中的 R 代码已发展为 <b>preENM</b> 软件包：' + PRE + '使用文档</a> | ' + GH }
  };
  var t = T[lang] || T.en;

  function badges(doi) {
    return '<div class="pub-metrics">' +
      '<div data-badge-type="1" class="altmetric-embed" data-badge-popover="left" data-doi="' + doi + '"></div>' +
      '<a href="https://plu.mx/plum/a/?doi=' + doi + '" class="plumx-plum-print-popup" data-badge="true" data-popup="left" target="_blank"></a>' +
      '<div class="scite-badge" data-doi="' + doi + '" data-layout="horizontal" data-show-zero="true" data-small="true" data-show-labels="true" data-tally-show="true"></div>' +
      '</div>';
  }

  // Short lists written directly in a page (e.g. on the project pages):
  // <ul data-badges><li data-doi="...">...</li></ul>  -> badges are added too
  var own = document.querySelectorAll('[data-badges] > li[data-doi]');
  for (var o = 0; o < own.length; o++) {
    own[o].insertAdjacentHTML('beforeend', badges(own[o].getAttribute('data-doi')));
  }

  if (typeof PUBLICATIONS === 'undefined') return;
  var lists = document.querySelectorAll('[data-pubs]');
  for (var i = 0; i < lists.length; i++) {
    var ul = lists[i], html = PUBLICATIONS[ul.getAttribute('data-pubs')];
    if (!html) continue;
    ul.innerHTML = html;

    var tr = ul.querySelectorAll('[data-i18n]');
    for (var j = 0; j < tr.length; j++) tr[j].innerHTML = t[tr[j].getAttribute('data-i18n')] || '';

    var st = ul.querySelectorAll('.pub-status');
    for (var k = 0; k < st.length; k++) {
      var s = st[k], kind = s.getAttribute('data-status');
      s.innerHTML = kind === 'published'
        ? '&rarr; ' + t.published + ' <big>' + s.innerHTML + '</big>'
        : '&rarr; <big>' + t['not-yet'] + '</big>';
    }

    var items = ul.querySelectorAll('li[data-doi]');
    for (var m = 0; m < items.length; m++) {
      items[m].insertAdjacentHTML('beforeend', badges(items[m].getAttribute('data-doi')));
    }
  }
})();
