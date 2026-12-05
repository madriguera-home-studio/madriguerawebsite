// Seguimiento propio de Madriguera (026_tracking_y_paso1.sql en el portal).
// Cada navegador tiene un id anonimo (mhs_vid). Cuando la persona deja sus datos en el formulario,
// ese id se liga a su contacto y en el portal se ve todo lo que hizo antes.
// No guarda nada personal por si solo: solo que pagina se vio y cuando.
(function () {
  var URL = 'https://ymwbrcaplcsvcqmmqzqq.supabase.co';
  var KEY = 'sb_publishable_DiMV6uByUyxXGjvJsy24gg_IzyeIhpZ';

  function nuevoId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }

  function visitante() {
    try {
      var v = localStorage.getItem('mhs_vid');
      if (!v) { v = nuevoId(); localStorage.setItem('mhs_vid', v); }
      return v;
    } catch (e) { return null; }
  }

  function evento(tipo, pagina, detalle) {
    var v = visitante();
    if (!v) return;
    try {
      fetch(URL + '/rest/v1/rpc/registrar_evento', {
        method: 'POST', keepalive: true,
        headers: { 'Content-Type': 'application/json', 'apikey': KEY, 'Authorization': 'Bearer ' + KEY },
        body: JSON.stringify({ p_visitante: v, p_tipo: tipo, p_pagina: pagina, p_detalle: detalle || {} })
      }).catch(function () {});
    } catch (e) {}
  }

  window.mhsVisitante = visitante;
  window.mhsEvento = evento;

  // Visita automatica (el contrato registra la suya aparte, con su link)
  var pagina = (document.body && document.body.getAttribute('data-pagina')) ||
    location.pathname.replace(/^\/+|\.html$/g, '') || 'inicio';
  if (pagina === 'contrato') return;
  var q = new URLSearchParams(location.search), d = {};
  if (q.get('utm_source')) d.utm_source = q.get('utm_source').slice(0, 60);
  if (q.get('utm_medium')) d.utm_medium = q.get('utm_medium').slice(0, 60);
  evento('visita', pagina, d);
})();
