/* JGA: trava zoom e copia do site (10/12/2026). Contato (WhatsApp, telefone, e-mail) e campos de texto continuam copiaveis. */
(function () {
  var LIVRE = 'a[href*="wa.me"],a[href^="tel:"],a[href^="mailto:"],input,textarea,[contenteditable],.copiavel';
  var css = document.createElement('style');
  css.textContent =
    'html{touch-action:pan-x pan-y;-webkit-text-size-adjust:100%;text-size-adjust:100%}' +
    'body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'img,video,svg,canvas{-webkit-user-drag:none;user-drag:none}' +
    LIVRE + '{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}';
  (document.head || document.documentElement).appendChild(css);
  function livre(el) { return el && el.closest && el.closest(LIVRE); }
  var no = function (e) { e.preventDefault(); };
  /* iPhone ignora user-scalable=no: bloqueia o gesto de pinça */
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (t) { document.addEventListener(t, no, { passive: false }); });
  document.addEventListener('touchmove', function (e) { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
  var ultimo = 0;
  document.addEventListener('touchend', function (e) { var a = Date.now(); if (a - ultimo < 300 && !livre(e.target)) e.preventDefault(); ultimo = a; }, { passive: false });
  /* computador: Ctrl + roda e Ctrl + / - / 0 */
  document.addEventListener('wheel', function (e) { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if ((e.ctrlKey || e.metaKey) && (k === '+' || k === '-' || k === '=' || k === '0')) e.preventDefault();
    if ((e.ctrlKey || e.metaKey) && (k === 'c' || k === 'C' || k === 'x' || k === 'X' || k === 'a' || k === 'A' || k === 's' || k === 'S' || k === 'u' || k === 'U') && !livre(document.activeElement) && !livre(e.target)) e.preventDefault();
  });
  /* copia, clique direito e arrastar imagem */
  ['copy', 'cut'].forEach(function (t) {
    document.addEventListener(t, function (e) {
      var s = window.getSelection && window.getSelection();
      var n = s && s.anchorNode; n = n && (n.nodeType === 1 ? n : n.parentElement);
      if (!livre(n) && !livre(e.target)) e.preventDefault();
    });
  });
  document.addEventListener('contextmenu', function (e) { if (!livre(e.target)) e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { var t = e.target; if (t && /^(IMG|VIDEO|SVG|CANVAS)$/i.test(t.tagName)) e.preventDefault(); });
})();
