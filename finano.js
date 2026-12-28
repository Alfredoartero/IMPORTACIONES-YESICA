/* Modo fin de año de Importaciones Yesica (cuenta regresiva + fuegos artificiales).
   - Se activa solo entre DESDE y HASTA y reemplaza al modo navideño (navidad.js) en esos días.
   - A la medianoche del 31 (hora de El Salvador) cambia solo a "Feliz 2027".
   - Para apagarlo antes: ACTIVO = false (vuelve lo navideño si sigue en fecha).
   - Vista previa: ?finano=1   ·   ver cómo queda después de medianoche: ?finano=2
   - No toca el diseño de la web: solo agrega cosas encima. */
(function () {
  const ACTIVO = true;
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
  .hero .eyebrow{color:#fff}.hero .eyebrow::before{background:#fff}
  .fa-reloj{display:flex;gap:12px;margin:-6px 0 26px}
  .fa-reloj div{display:flex;flex-direction:column;align-items:center;gap:7px}
  .fa-reloj b{min-width:76px;padding:13px 0;border-radius:16px;background:rgba(20,22,29,.86);border:1px solid rgba(245,199,107,.4);text-align:center;font-family:var(--display);font-size:34px;font-weight:600;line-height:1;color:#fff;font-variant-numeric:tabular-nums}
  .fa-reloj div:last-child b{background:var(--brand);border-color:var(--brand-light)}
  .fa-reloj span{font-size:12px;font-weight:500;color:#b9bfca}
  .fa-tag{position:absolute;top:16px;right:16px;z-index:3;padding:7px 13px;border-radius:999px;background:#f5c76b;color:#2b1d02;font-size:12px;font-weight:700}
  .fa-num{display:none;position:absolute;left:0;right:0;z-index:1;text-align:center;pointer-events:none;font-family:var(--display);font-weight:700;line-height:1;letter-spacing:-.05em;color:#fff;text-shadow:0 0 34px rgba(219,39,119,.85),0 6px 22px rgba(0,0,0,.45)}
  .fa-car{display:none;width:100%;align-items:center;gap:13px;margin-top:14px;padding:9px;border-radius:18px;background:rgba(20,22,29,.92);border:1px solid rgba(255,255,255,.16);color:#fff;font:inherit;text-align:left;cursor:pointer}
  .fa-car img{width:88px;height:62px;flex:none;border-radius:11px;object-fit:cover;background:var(--panel-2)}
  .fa-car span{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
  .fa-car small{font-size:11.5px;font-weight:600;color:#fff;opacity:.85}
  .fa-car b{font-family:var(--display);font-size:14px;font-weight:600;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .fa-car em{font-style:normal;font-weight:800;font-size:15px;color:var(--brand-light)}
  .fa-car i{width:36px;height:36px;flex:none;margin-right:4px;border-radius:50%;background:#fff;color:#0f1115;display:grid;place-items:center}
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
    .hero .hero-content{padding-bottom:84px}
    .hero .actions{flex-wrap:nowrap;gap:10px}.hero .actions .btn{flex:1 1 0;min-width:0;padding-left:6px;padding-right:6px;font-size:clamp(12.5px,3.7vw,14.5px);white-space:nowrap}
    .fa-num{display:block}.fa-car{display:flex}
    .fa-reloj{gap:8px;margin:0 0 18px}.fa-reloj div{flex:1;gap:5px}
    .fa-reloj b{min-width:0;width:100%;padding:10px 0;font-size:24px;border-radius:13px}
    .hero .trust{display:none}
    .fa-banner a{width:100%;text-align:center}
    .fa-note{max-width:150px;font-size:11.5px}
  }
  @media (max-width:640px) and (max-height:765px){.hero p.sub{display:none}.hero h1{font-size:2.2rem;margin-bottom:20px}}
  @media (max-width:640px) and (max-height:610px){.fa-car i{visibility:hidden}}
  @media (min-width:641px) and (max-height:760px){.fa-reloj b{font-size:27px;padding:10px 0;min-width:66px}.fa-reloj{margin-bottom:18px}.hero .eyebrow{margin-bottom:18px}.hero .trust{display:none}}`;
  document.head.appendChild(st);

  // WhatsApp: el mismo número que la web le asignó a este visitante
  const MSG = () => ya2027() ? "Hola, vi los precios de Año Nuevo en la web y quiero negociar el precio de un carro." : "Hola, vi los precios de fin de año en la web y quiero negociar el precio de un carro.";
  function wa(a) {
    const pon = () => { let n = "50360196897"; try { n = localStorage.getItem("iy_wa_v1") || n; } catch (e) {} a.href = "https://wa.me/" + n + "?text=" + encodeURIComponent(MSG()); };
    a.target = "_blank"; a.rel = "noopener"; pon(); a.addEventListener("pointerdown", pon); a.addEventListener("focus", pon);
  }

  const hero = D(".hero"), titulo = document.getElementById("heroTitle"), eb = D(".hero .eyebrow"), sub = D(".hero p.sub");
  let reloj = null, tag = null, num = null;
  if (hero && titulo && eb) {
    reloj = document.createElement("div"); reloj.className = "fa-reloj fade-up"; reloj.setAttribute("role", "timer"); reloj.setAttribute("aria-label", "Cuenta regresiva para el 2027"); reloj.setAttribute("aria-live", "off");
    reloj.innerHTML = ["días", "horas", "minutos", "segundos"].map(t => `<div><b>00</b><span>${t}</span></div>`).join("");
    eb.after(reloj);
    const b2 = D(".hero .actions .btn-ghost"); if (b2) { b2.textContent = "Negociar mi precio"; wa(b2); }
    const card = D(".sc-card .sc-media"); if (card) { tag = document.createElement("span"); tag.className = "fa-tag"; card.appendChild(tag); }
    // Solo teléfono: 2027 grande arriba y el carro que va saliendo en la portada, con su precio
    num = document.createElement("div"); num.className = "fa-num"; num.setAttribute("aria-hidden", "true"); num.textContent = "2027";
    const nom = document.getElementById("scName"), pre = document.getElementById("scPrice"), abre = document.getElementById("scOpen"), acc = D(".hero .actions");
    if (nom && pre && abre && acc) {
      const car = document.createElement("button"); car.type = "button"; car.className = "fa-car fade-up"; car.hidden = true;
      car.innerHTML = '<img alt=""><span><small>Destacado</small><b></b><em></em></span><i><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></i>';
      car.style.display = "none"; acc.after(car); car.addEventListener("click", () => abre.click());
      new MutationObserver(() => {
        const f = D("#heroSlides img.on"), src = f && f.style.display !== "none" && (f.currentSrc || f.src); if (!nom.textContent) return;
        D("b", car).textContent = nom.textContent; D("em", car).textContent = pre.textContent; if (src) D("img", car).src = src;
        if (car.hidden) { car.hidden = false; car.style.display = ""; dispatchEvent(new Event("fa-medir")); }
      }).observe(nom, { childList: true, characterData: true, subtree: true });
    }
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
      eb.textContent = nuevo ? (num && num.dataset.si ? "Feliz año nuevo" : "Feliz 2027") : (num && num.dataset.si ? "Ya casi empieza" : "Faltan para el 2027"); reloj.style.display = nuevo ? "none" : "";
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
    if (num) cv.after(num); // el número va delante de los fuegos, para que no lo tapen
    const g = cv.getContext("2d"); let W = 0, H = 0, P = [], visto = true, raf = 0, ult = 0;
    const COL = ["#f5c76b", "#f472b6", "#fff1cf", "#db2777"];
    const lugar = (p, i) => { // zonas libres: lejos del menú y del texto
      const cel = W <= 640, z = cel ? [[.24, .19], [.74, .17], [.5, .25], [.86, .29]][i] : [[.56, .24], [.88, .2], [.74, .26], [.66, .36]][i];
      p.x = (z[0] + (Math.random() - .5) * .08) * W; p.y = (z[1] + (Math.random() - .5) * .05) * H;
      p.r = (cel ? W * .17 : Math.min(W, 1500) * .075) * (.75 + Math.random() * .5); p.c = COL[(i + (p.v = (p.v || 0) + 1)) % 4];
    };
    const mide = () => { const w = hero.clientWidth, h = hero.clientHeight; if (w === W && Math.abs(h - H) < 120) return; W = w; H = h; cv.width = W; cv.height = H; P = [0, 1, 2, 3].map(i => { const p = { f: i * .25, n: -1 }; lugar(p, i); return p; }); acomoda(); if (quieto.matches) fijo(); };
    // Acomoda el 2027 en el hueco entre el menú y el reloj; si no cabe (teléfonos bajitos), no sale
    let K = [], tope = 0;
    const acomoda = () => {
      if (!num) return;
      const menu = 76; let y = 0; for (let e = eb; e && e !== hero; e = e.offsetParent) y += e.offsetTop; tope = y;
      const hueco = y - menu, t = Math.min(W * .33, 150, hueco - 22), si = W <= 640 && t >= 84;
      num.style.display = si ? "" : "none"; num.style.fontSize = t + "px"; num.style.top = (menu + (hueco - t) / 2 - 4) + "px";
      const antes = num.dataset.si || ""; num.dataset.si = si ? "1" : ""; if (antes !== num.dataset.si) textos(estado);
      const C = ["#db2777", "#f472b6", "#fff", "#fbcfe8"];
      const cel = W <= 640; if (!cel) tope = H * .44; // en compu cae solo del lado derecho, lejos del texto
      K = Array.from({ length: cel ? 24 : 32 }, (_, i) => ({ x: cel ? Math.random() : .43 + Math.random() * .57, f: i / 24, v: .8 + Math.random() * .5, a: 4 + Math.random() * 3.5, l: 7 + Math.random() * 5, g: Math.random() * 6.3, c: C[i % 4] }));
    };
    // Confeti suave: cae despacio y se desvanece antes de llegar al reloj
    function confeti(t) {
      for (const k of K) {
        const p = (t / 17000 * k.v + k.f) % 1, y = 60 + p * Math.max(60, tope - 66), a = Math.min(1, p * 8, (1 - p) * 5) * .85;
        g.save(); g.globalAlpha = a; g.fillStyle = k.c; g.translate(k.x * W + Math.sin(p * 9 + k.g) * 12, y); g.rotate(k.g + p * 5); g.scale(1, .45 + .55 * Math.abs(Math.cos(p * 14 + k.g))); g.fillRect(-k.a / 2, -k.l / 2, k.a, k.l); g.restore();
      }
    }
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
    const fijo = () => { g.clearRect(0, 0, W, H); P.forEach((p, i) => estalla(p, [.42, .5, .36, .46][i])); confeti(4000); };
    function paso(t) {
      raf = requestAnimationFrame(paso); if (t - ult < 32) return; ult = t;
      g.clearRect(0, 0, W, H);
      P.forEach((p, i) => { const v = t / 4800 + p.f, n = Math.floor(v); if (n !== p.n) { p.n = n; lugar(p, i); } estalla(p, v - n); });
      confeti(t);
    }
    const corre = () => { cancelAnimationFrame(raf); raf = 0; if (quieto.matches) { fijo(); return; } if (visto && !document.hidden) raf = requestAnimationFrame(paso); };
    mide(); addEventListener("resize", mide); addEventListener("fa-medir", acomoda); addEventListener("load", acomoda); if (document.fonts) document.fonts.ready.then(acomoda);
    new IntersectionObserver(e => { visto = e[0].isIntersecting; corre(); }).observe(hero);
    document.addEventListener("visibilitychange", corre); quieto.addEventListener && quieto.addEventListener("change", corre); corre();
  }
})();
