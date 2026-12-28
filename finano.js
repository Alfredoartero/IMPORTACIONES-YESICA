/* Modo fin de año de Importaciones Yesica (cuenta regresiva + fuegos artificiales).
   - Se activa solo entre DESDE y HASTA y reemplaza al modo navideño (navidad.js) en esos días.
   - A la medianoche del 31 (hora de El Salvador) cambia solo a "Feliz 2027".
   - Para apagarlo antes: ACTIVO = false (vuelve lo navideño si sigue en fecha).
   - Vista previa: ?finano=1   ·   ver cómo queda después de medianoche: ?finano=2
   - No toca el diseño de la web: solo agrega cosas encima. */
(function () {
  const ACTIVO = false;
  const DESDE = Date.parse("2026-12-28T00:00:00-06:00"), HASTA = Date.parse("2027-01-07T00:00:00-06:00"); // HASTA no incluido
  const MEDIANOCHE = Date.parse("2027-01-01T00:00:00-06:00");
  const q = new URLSearchParams(location.search), ver = q.get("finano");
  const ahora = Date.now();
  if (ver === "0" || q.get("navidad") === "1") return;
  if (ver !== "1" && ver !== "2" && (!ACTIVO || ahora < DESDE || ahora >= HASTA)) return;
  window.IY_FIN_ANO = true; // navidad.js lo revisa y no se enciende
  const quieto = matchMedia("(prefers-reduced-motion: reduce)");
  const ya2027 = () => ver === "2" || Date.now() >= MEDIANOCHE;
  const D = (s, r) => (r || document).querySelector(s);

  const st = document.createElement("style");
  st.textContent = `
  .fa-cielo{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}
  .hero .eyebrow{color:#f5c76b}.hero .eyebrow::before{background:#f5c76b}
  .fa-reloj{display:flex;gap:12px;margin:-6px 0 26px}
  .fa-reloj div{display:flex;flex-direction:column;align-items:center;gap:7px}
  .fa-reloj b{min-width:76px;padding:13px 0;border-radius:16px;background:rgba(20,22,29,.86);border:1px solid rgba(245,199,107,.4);text-align:center;font-family:var(--display);font-size:34px;font-weight:600;line-height:1;color:#fff;font-variant-numeric:tabular-nums}
  .fa-reloj div:last-child b{background:var(--brand);border-color:var(--brand-light)}
  .fa-reloj span{font-size:12px;font-weight:500;color:#b9bfca}
  .fa-tag{position:absolute;top:16px;right:16px;z-index:3;padding:7px 13px;border-radius:999px;background:#f5c76b;color:#2b1d02;font-size:12px;font-weight:700}
  .chip-a{top:-62px!important;right:-26px!important}
  .fa-banner{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:0 0 22px;padding:16px 18px;border-radius:18px;background:linear-gradient(100deg,rgba(219,39,119,.22),rgba(245,199,107,.14) 70%,rgba(219,39,119,.12));border:1px solid rgba(245,199,107,.38)}
  .fa-banner div{flex:1;min-width:200px}
  .fa-banner b{display:block;color:#fff;font-size:17px;font-weight:600}
  .fa-banner span{color:#f3d9a8;font-size:14px}
  .fa-banner a{padding:11px 18px;border-radius:999px;background:#22c55e;color:#fff;font-weight:600;font-size:14px;text-decoration:none;white-space:nowrap}
  .controls.sticky{z-index:30}
  .info-foot #modalNote{display:none!important}
  .fa-note{max-width:170px;text-align:right;font-size:12.5px;line-height:1.35;color:#f3d9a8;font-weight:500}
  .fa-note b{color:#fde8b0;font-weight:700}
  .fa-foot{text-align:center;padding:0 0 34px;margin-bottom:34px;border-bottom:1px solid rgba(245,199,107,.18);font-size:15px;color:#f3d9a8}
  .fa-foot b{color:#fff;font-weight:600}
  @media (max-width:640px){
    .hero .eyebrow{margin-bottom:16px}
    .fa-reloj{gap:8px;margin:0 0 18px}.fa-reloj div{flex:1;gap:5px}
    .fa-reloj b{min-width:0;width:100%;padding:10px 0;font-size:24px;border-radius:13px}
    .hero .trust{display:none}
    .fa-banner a{width:100%;text-align:center}
    .fa-note{max-width:150px;font-size:11.5px}
  }
  @media (max-width:640px) and (max-height:720px){.hero p.sub{display:none}.hero h1{font-size:2.2rem;margin-bottom:20px}.fa-cielo{opacity:.55}}
  @media (min-width:641px) and (max-height:760px){.fa-reloj b{font-size:27px;padding:10px 0;min-width:66px}.fa-reloj{margin-bottom:18px}.hero .eyebrow{margin-bottom:18px}.hero .trust{display:none}}`;
  document.head.appendChild(st);

  // WhatsApp: el mismo número que la web le asignó a este visitante
  const MSG = () => ya2027() ? "Hola, vi los precios de Año Nuevo en la web y quiero negociar el precio de un carro." : "Hola, vi los precios de fin de año en la web y quiero negociar el precio de un carro.";
  function wa(a) {
    const pon = () => { let n = "50360196897"; try { n = localStorage.getItem("iy_wa_v1") || n; } catch (e) {} a.href = "https://wa.me/" + n + "?text=" + encodeURIComponent(MSG()); };
    a.target = "_blank"; a.rel = "noopener"; pon(); a.addEventListener("pointerdown", pon); a.addEventListener("focus", pon);
  }

  const hero = D(".hero"), titulo = document.getElementById("heroTitle"), eb = D(".hero .eyebrow"), sub = D(".hero p.sub");
  let reloj = null, tag = null;
  if (hero && titulo && eb) {
    reloj = document.createElement("div"); reloj.className = "fa-reloj fade-up"; reloj.setAttribute("role", "timer"); reloj.setAttribute("aria-label", "Cuenta regresiva para el 2027"); reloj.setAttribute("aria-live", "off");
    reloj.innerHTML = ["días", "horas", "minutos", "segundos"].map(t => `<div><b>00</b><span>${t}</span></div>`).join("");
    eb.after(reloj);
    const b2 = D(".hero .actions .btn-ghost"); if (b2) { b2.textContent = "Negociar mi precio"; wa(b2); }
    const card = D(".sc-card .sc-media"); if (card) { tag = document.createElement("span"); tag.className = "fa-tag"; card.appendChild(tag); }
  }
  // Inventario, ficha y pie de página
  const rl = D(".result-line"); let bn = null;
  if (rl) { bn = document.createElement("div"); bn.className = "fa-banner"; bn.innerHTML = "<div><b></b><span></span></div><a>Negociar por WhatsApp</a>"; wa(D("a", bn)); rl.before(bn); }
  const note = document.getElementById("modalNote"); let nt = null;
  if (note) { nt = document.createElement("div"); nt.className = "fa-note"; note.after(nt); }
  const ft = D("footer"); let pie = null;
  if (ft) { pie = document.createElement("div"); pie.className = "container fa-foot"; ft.prepend(pie); }

  function textos(nuevo) {
    const p = nuevo ? "Año Nuevo" : "fin de año";
    if (reloj) {
      eb.textContent = nuevo ? "Feliz 2027" : "Faltan para el 2027"; reloj.style.display = nuevo ? "none" : "";
      titulo.innerHTML = nuevo ? "Arranca el 2027 <em>estrenando carro.</em>" : "Empieza el 2027 <em>estrenando carro.</em>";
      if (sub) sub.textContent = nuevo ? "Escoge el tuyo y negocia tu precio de Año Nuevo por WhatsApp." : "Elige el tuyo antes de que termine el año y negocia tu precio por WhatsApp.";
    }
    if (tag) tag.textContent = "Precio de " + p;
    if (bn) { D("b", bn).textContent = "Precios de " + p; D("span", bn).textContent = "Todos los precios son negociables. Escríbenos y buscamos tu descuento."; }
    if (nt) nt.innerHTML = `<b>Precio negociable.</b> Pide tu descuento de ${p}.`;
    if (pie) pie.innerHTML = nuevo ? "<b>Importaciones Yesica</b> les desea un feliz y próspero 2027" : "<b>Importaciones Yesica</b> les agradece este 2026 y les desea un próspero 2027";
  }
  let estado = ya2027(); textos(estado);
  if (!estado) {
    const c = reloj ? [...reloj.querySelectorAll("b")] : [], dos = v => String(Math.floor(v)).padStart(2, "0");
    const tic = () => {
      if (ya2027()) { clearInterval(iv); estado = true; textos(true); return; }
      const r = (MEDIANOCHE - Date.now()) / 1000;
      [r / 86400, r / 3600 % 24, r / 60 % 60, r % 60].forEach((v, i) => { const t = dos(v); if (c[i] && c[i].textContent !== t) c[i].textContent = t; });
    };
    const iv = setInterval(tic, 1000); tic();
  }

  /* Fuegos artificiales: un solo lienzo dentro de la portada. A 30 cuadros por segundo y a resolución normal;
     se detienen cuando la portada no se ve o la pestaña está en segundo plano, para no trabar el celular. */
  if (hero && D(".hero-content")) {
    const cv = document.createElement("canvas"); cv.className = "fa-cielo"; cv.setAttribute("aria-hidden", "true");
    hero.insertBefore(cv, D(".hero-content"));
    const g = cv.getContext("2d"); let W = 0, H = 0, P = [], visto = true, raf = 0, ult = 0;
    const COL = ["#f5c76b", "#f472b6", "#fff1cf", "#db2777"];
    const lugar = (p, i) => { // zonas libres: lejos del menú y del texto
      const cel = W <= 640, z = cel ? [[.24, .19], [.74, .17], [.5, .25], [.86, .29]][i] : [[.56, .24], [.88, .2], [.74, .26], [.66, .36]][i];
      p.x = (z[0] + (Math.random() - .5) * .08) * W; p.y = (z[1] + (Math.random() - .5) * .05) * H;
      p.r = (cel ? W * .17 : Math.min(W, 1500) * .075) * (.75 + Math.random() * .5); p.c = COL[(i + (p.v = (p.v || 0) + 1)) % 4];
    };
    const mide = () => { const w = hero.clientWidth, h = hero.clientHeight; if (w === W && Math.abs(h - H) < 120) return; W = w; H = h; cv.width = W; cv.height = H; P = [0, 1, 2, 3].map(i => { const p = { f: i * .25, n: -1 }; lugar(p, i); return p; }); if (quieto.matches) fijo(); };
    function estalla(p, k) {
      const abre = 1 - Math.pow(1 - Math.min(1, k * 1.7), 3), a = k < .45 ? 1 : Math.max(0, 1 - (k - .45) / .5); if (a <= 0) return;
      g.strokeStyle = g.fillStyle = p.c; g.lineWidth = 1.5;
      for (let an = 0; an < 3; an++) {
        const n = 24 - an * 6, R = p.r * (1 - an * .3) * abre, cae = k * k * 34;
        g.globalAlpha = a * .5; g.beginPath();
        for (let i = 0; i < n; i++) { const t = i / n * 6.283 + an * .12, c = Math.cos(t), s = Math.sin(t); g.moveTo(p.x + c * R * .7, p.y + s * R * .7 + cae * .5); g.lineTo(p.x + c * R, p.y + s * R + cae); }
        g.stroke(); g.globalAlpha = a; g.beginPath();
        for (let i = 0; i < n; i++) { const t = i / n * 6.283 + an * .12, x = p.x + Math.cos(t) * R, y = p.y + Math.sin(t) * R + cae; g.moveTo(x + 2, y); g.arc(x, y, 2, 0, 6.283); }
        g.fill();
      }
      g.globalAlpha = 1;
    }
    const fijo = () => { g.clearRect(0, 0, W, H); P.forEach((p, i) => estalla(p, [.42, .5, .36, .46][i])); };
    function paso(t) {
      raf = requestAnimationFrame(paso); if (t - ult < 32) return; ult = t;
      g.clearRect(0, 0, W, H);
      P.forEach((p, i) => { const v = t / 4800 + p.f, n = Math.floor(v); if (n !== p.n) { p.n = n; lugar(p, i); } estalla(p, v - n); });
    }
    const corre = () => { cancelAnimationFrame(raf); raf = 0; if (quieto.matches) { fijo(); return; } if (visto && !document.hidden) raf = requestAnimationFrame(paso); };
    mide(); addEventListener("resize", mide);
    new IntersectionObserver(e => { visto = e[0].isIntersecting; corre(); }).observe(hero);
    document.addEventListener("visibilitychange", corre); quieto.addEventListener && quieto.addEventListener("change", corre); corre();
  }
})();
