/* Pantalla de carga con el logo de Mueblería Álamos.
   Se inserta sola; dura mínimo ~2,2 s para que el logo se alcance a ver y máximo 5 s. */
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MIN = reduce ? 600 : 2200, MAX = 5000, t0 = Date.now();
  var css = "" +
    "#alCarga{position:fixed;inset:0;z-index:9999;background:#0B1530;display:grid;place-items:center;transition:clip-path .9s cubic-bezier(.77,0,.18,1),visibility 0s .9s;clip-path:inset(0 0 0 0)}" +
    "#alCarga.fin{clip-path:inset(0 0 100% 0);visibility:hidden}" +
    "#alCarga .w{display:flex;flex-direction:column;align-items:center;gap:22px}" +
    "#alCarga .l{position:relative;width:min(240px,58vw);aspect-ratio:613/429}" +
    "#alCarga .l img{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:contain}" +
    "#alCarga .arb{clip-path:inset(100% 0 0 0);animation:alCrece 1.2s cubic-bezier(.2,.7,.2,1) .15s forwards}" +
    "#alCarga .txt{opacity:0;transform:translateY(8px);animation:alSube .7s ease-out 1s forwards}" +
    "#alCarga .bar{width:min(240px,58vw);height:1px;background:rgba(255,255,255,.14);overflow:hidden}" +
    "#alCarga .bar i{display:block;height:100%;width:100%;background:#C9A24B;transform:scaleX(0);transform-origin:left;animation:alBar 2s cubic-bezier(.4,0,.2,1) .2s forwards}" +
    "@keyframes alCrece{to{clip-path:inset(0 0 0 0)}}" +
    "@keyframes alSube{to{opacity:1;transform:none}}" +
    "@keyframes alBar{to{transform:scaleX(1)}}" +
    "@media (prefers-reduced-motion:reduce){#alCarga .arb,#alCarga .txt{animation:none;clip-path:none;opacity:1;transform:none}#alCarga .bar i{animation:none;transform:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  function montar() {
    if (document.getElementById("alCarga")) return;
    var d = document.createElement("div"); d.id = "alCarga"; d.setAttribute("role", "status"); d.setAttribute("aria-label", "Cargando Mueblería Álamos");
    /* el árbol crece de abajo hacia arriba; luego aparece el nombre */
    d.innerHTML = '<div class="w"><div class="l">' +
      '<img class="arb" src="assets/icono-alamos-claro.png" alt="" style="left:46.49%;width:53.51%">' +
      '<img class="txt" src="assets/logo-alamos-claro.png" alt="">' +
      '</div><div class="bar"><i></i></div></div>';
    document.body.insertBefore(d, document.body.firstChild);
    document.documentElement.style.overflow = "hidden";
  }
  function cerrar() {
    var d = document.getElementById("alCarga"); if (!d || d.classList.contains("fin")) return;
    d.classList.add("fin"); document.documentElement.style.overflow = ""; document.documentElement.classList.remove("al-cargando");
    setTimeout(function () { d.remove(); }, 1000);
  }
  if (document.body) montar(); else { var mo = new MutationObserver(function () { if (document.body) { mo.disconnect(); montar(); } }); mo.observe(document.documentElement, { childList: true }); }
  function listo() { setTimeout(cerrar, Math.max(0, MIN - (Date.now() - t0))); }
  if (document.readyState === "complete") listo(); else window.addEventListener("load", listo);
  setTimeout(cerrar, MAX);
})();
