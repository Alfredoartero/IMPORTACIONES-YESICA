/* Modo navideño de Importaciones Yesica.
   - Se activa solo entre DESDE y HASTA (no hay que acordarse de quitarlo).
   - Para apagarlo antes: ACTIVO = false.  Para ver la vista previa fuera de fechas: ?navidad=1
   - No toca el diseño de la web: solo agrega luces, nieve, moño, avisos de descuento y saludos encima.
   - Para quitar solo los avisos de descuento: DESCUENTOS = false. */
(function () {
  const ACTIVO = true;
  const DESDE = "2026-12-01", HASTA = "2027-01-07";           // HASTA no incluido
  const TITULO_NAVIDAD = true;                                // cambia el título de la portada en temporada
  const DESCUENTOS = true;                                    // muestra los avisos de descuentos de Navidad
  const WA_DESCUENTO = "Hola, vi los descuentos de Navidad en la web y quiero negociar el precio de un carro.";

  const q = new URLSearchParams(location.search).get("navidad");
  const hoy = new Date().toISOString().slice(0, 10);
  const enFecha = hoy >= DESDE && hoy < HASTA;
  if (q !== "1" && (!ACTIVO || !enFecha || q === "0")) return;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const css = `
  .xm-lights{position:fixed;left:0;right:0;top:0;height:30px;z-index:60;pointer-events:none}
  .xm-lights svg{width:100%;height:100%;display:block;overflow:visible}
  .xm-bulb{animation:xmTw 2.4s ease-in-out infinite}
  @keyframes xmTw{0%,100%{opacity:1}50%{opacity:.35}}
  .xm-snow{position:fixed;inset:0;z-index:2;pointer-events:none}
  .xm-pill{display:flex;width:fit-content;align-items:center;gap:10px;margin-bottom:18px;padding:9px 16px 9px 12px;border-radius:999px;
    background:linear-gradient(90deg,rgba(219,39,119,.22),rgba(245,199,107,.16));border:1px solid rgba(245,199,107,.45);
    color:#fde8b0;font-weight:600;font-size:14px;letter-spacing:.02em;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
  .xm-pill i{font-style:normal;font-size:17px;line-height:1}
  .xm-pill b{color:#fff;font-weight:600}
  .hero .display em{background:linear-gradient(90deg,#db2777,#f472b6 55%,#f5c76b);-webkit-background-clip:text;background-clip:text;color:transparent}
  .xm-gold{color:#f5c76b}
  a.xm-pill{text-decoration:none;cursor:pointer;transition:transform .25s,box-shadow .25s}
  a.xm-pill:hover{transform:translateY(-2px);box-shadow:0 10px 30px -10px rgba(245,199,107,.55)}
  .xm-pill .xm-go{margin-left:4px;color:#f5c76b;font-weight:700}
  /* barra de avance rayada tipo bastón de dulce */
  .road{background:repeating-linear-gradient(-45deg,#db2777 0 9px,#fff4f8 9px 15px)!important;height:3px!important}
  /* destellos dorados junto al título */
  #heroTitle{position:relative}
  #heroTitle::before,#heroTitle::after{content:"✦";position:absolute;color:#f5c76b;pointer-events:none;animation:xmSp 2.8s ease-in-out infinite;text-shadow:0 0 18px rgba(245,199,107,.8)}
  #heroTitle::before{font-size:.32em;top:-.15em;right:-.35em}
  #heroTitle::after{font-size:.22em;bottom:.55em;left:-.55em;animation-delay:-1.4s}
  @keyframes xmSp{0%,100%{opacity:.25;transform:scale(.7) rotate(0)}50%{opacity:1;transform:scale(1.1) rotate(20deg)}}
  /* moño de regalo en el carro destacado */
  .sc-card{position:relative}
  .xm-bow{position:absolute;left:50%;margin-left:-39px;top:-6px;width:78px;z-index:6;pointer-events:none;filter:drop-shadow(0 6px 14px rgba(0,0,0,.5))}
  .xm-tag{position:absolute;right:16px;top:16px;z-index:5;padding:6px 11px;border-radius:999px;background:linear-gradient(90deg,#f5c76b,#fde8b0);color:#3b2a06;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;box-shadow:0 6px 16px -6px rgba(0,0,0,.6)}
  /* aviso de descuentos en el inventario */
  .xm-banner{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:0 0 22px;padding:16px 18px;border-radius:18px;position:relative;overflow:hidden;
    background:linear-gradient(100deg,rgba(219,39,119,.22),rgba(245,199,107,.14) 70%,rgba(219,39,119,.12));border:1px solid rgba(245,199,107,.38)}
  .xm-banner .xm-ic{font-size:30px;line-height:1}
  .xm-banner div{flex:1;min-width:200px}
  .xm-banner b{display:block;color:#fff;font-size:17px;font-weight:600}
  .xm-banner span{color:#f3d9a8;font-size:14px}
  .xm-banner a{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:999px;background:#22c55e;color:#fff;font-weight:600;font-size:14px;text-decoration:none;white-space:nowrap}
  .xm-banner::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.12) 45%,transparent 60%);transform:translateX(-100%);animation:xmShine 4.5s ease-in-out infinite}
  @keyframes xmShine{60%,100%{transform:translateX(100%)}}
  /* aviso en la ficha del carro */
  .xm-note{display:flex;align-items:center;gap:8px;margin:0 0 12px;padding:9px 12px;border-radius:12px;background:rgba(245,199,107,.1);border:1px solid rgba(245,199,107,.32);color:#fde8b0;font-size:13.5px;font-weight:500}
  /* pie de página */
  .xm-foot{text-align:center;padding:0 0 34px;margin-bottom:34px;border-bottom:1px solid rgba(245,199,107,.18);font-size:15px!important;color:#f3d9a8;font-size:14px;letter-spacing:.02em}
  .xm-foot b{color:#fff;font-weight:600}
  @media (max-width:640px){.xm-bow{width:60px;margin-left:-30px;top:-5px}.xm-banner a{width:100%;justify-content:center}.xm-pill{margin:22px 0 0}.hero .trust{display:none}.xm-lights{height:24px}.xm-pill{font-size:12.5px;padding:8px 13px 8px 10px}}
  @media (prefers-reduced-motion:reduce){.xm-bulb,#heroTitle::before,#heroTitle::after,.xm-banner::after{animation:none}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  // Luces colgando arriba (rosa de la marca, dorado y blanco cálido)
  const lights = document.createElement("div"); lights.className = "xm-lights"; lights.setAttribute("aria-hidden", "true");
  function drawLights() {
    const W = innerWidth, n = Math.max(10, Math.round(W / 46)), H = W < 640 ? 24 : 30, sag = W < 640 ? 5 : 7;
    const cols = ["#f472b6", "#f5c76b", "#fff4dc", "#db2777", "#f5c76b", "#fff4dc"];
    let path = "", bulbs = "";
    const seg = W / (n - 1), drop = 1;
    for (let i = 0; i < n - 1; i++) {
      const x0 = i * seg, x1 = (i + 1) * seg;
      path += (i ? "" : `M${x0},${drop}`) + ` Q${(x0 + x1) / 2},${drop + sag} ${x1},${drop}`;
    }
    for (let i = 0; i < n - 1; i++) {
      const x = (i + 0.5) * seg, y = drop + sag / 2, c = cols[i % cols.length], d = ((i * 37) % 24) / 10;
      bulbs += `<g class="xm-bulb" style="animation-delay:-${d}s"><rect x="${x - 1.8}" y="${y}" width="3.6" height="3.6" rx=".8" fill="#2b2f3a"/>
        <circle cx="${x}" cy="${y + 9}" r="9" fill="${c}" opacity=".25"/><ellipse cx="${x}" cy="${y + 9}" rx="3.4" ry="4.8" fill="${c}"/>
        <ellipse cx="${x - 1}" cy="${y + 7.5}" rx="1" ry="1.5" fill="#fff" opacity=".7"/></g>`;
    }
    lights.innerHTML = `<svg viewBox="0 0 ${W} ${H}"><path d="${path}" fill="none" stroke="#3a3f4b" stroke-width="1.6"/>${bulbs}</svg>`;
  }
  drawLights(); addEventListener("resize", drawLights);
  document.body.appendChild(lights);

  // Nieve suave
  if (!quieto) {
    const cv = document.createElement("canvas"); cv.className = "xm-snow"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    const ctx = cv.getContext("2d"); let W, H, flakes = [];
    function size() { const r = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
      const n = Math.round(Math.min(90, W / 14)); flakes = Array.from({ length: n }, () => mk(true)); }
    function mk(any) { return { x: Math.random() * W, y: any ? Math.random() * H : -8, r: .8 + Math.random() * 2.2, s: .25 + Math.random() * .7, w: Math.random() * 6.28, o: .25 + Math.random() * .55 }; }
    size(); addEventListener("resize", size);
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += f.s; f.w += .012; f.x += Math.sin(f.w) * .35;
        if (f.y > H + 8) Object.assign(f, mk(false));
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fillStyle = `rgba(255,255,255,${f.o})`; ctx.fill();
      }
      requestAnimationFrame(tick);
    })();
  }

  // WhatsApp: el mismo número que la web le asignó a este visitante
  function waHref(msg) {
    let n = "50360196897"; try { n = localStorage.getItem("iy_wa_v1") || n; } catch (e) {}
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(msg);
  }
  function waLink(a) { a.target = "_blank"; a.rel = "noopener"; a.href = waHref(WA_DESCUENTO);
    a.addEventListener("pointerdown", () => a.href = waHref(WA_DESCUENTO)); }

  // Mensaje en la portada
  const eb = document.querySelector(".hero .eyebrow");
  if (eb) {
    const pill = document.createElement(DESCUENTOS ? "a" : "div"); pill.className = "xm-pill fade-up in";
    pill.innerHTML = DESCUENTOS
      ? `<i>🎁</i><span><b>Descuentos de Navidad</b> · Negocia tu precio por WhatsApp</span><span class="xm-go">→</span>`
      : `<i>🎄</i><span><b>Felices fiestas</b> · Estrena carro esta Navidad</span>`;
    if (DESCUENTOS) waLink(pill);
    const tr = document.querySelector(".hero .trust");
    if (innerWidth <= 640 && tr) tr.parentNode.insertBefore(pill, tr);   // en teléfono va debajo de los botones
    else eb.parentNode.insertBefore(pill, eb);
  }

  // Moño de regalo y etiqueta en el carro destacado de la portada
  const sc = document.querySelector(".sc-card");
  if (sc) {
    sc.insertAdjacentHTML("beforeend", `<svg class="xm-bow" viewBox="0 0 100 80" aria-hidden="true">
      <defs><linearGradient id="xmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde8b0"/><stop offset=".5" stop-color="#f5c76b"/><stop offset="1" stop-color="#c8962e"/></linearGradient></defs>
      <path d="M50 38 C30 8 4 10 8 30 C11 44 34 44 50 38Z" fill="url(#xmg)"/><path d="M50 38 C70 8 96 10 92 30 C89 44 66 44 50 38Z" fill="url(#xmg)"/>
      <path d="M46 40 L30 76 L40 72 L44 80 L50 44Z" fill="#e0ad4a"/><path d="M54 40 L70 76 L60 72 L56 80 L50 44Z" fill="#d49d38"/>
      <path d="M22 26 C30 22 40 28 46 36" stroke="#b8862a" stroke-width="2" fill="none" opacity=".6"/><path d="M78 26 C70 22 60 28 54 36" stroke="#b8862a" stroke-width="2" fill="none" opacity=".6"/>
      <ellipse cx="50" cy="39" rx="9" ry="8" fill="#e8b850"/><ellipse cx="47" cy="36" rx="3" ry="2" fill="#fff" opacity=".55"/></svg>`);
    if (DESCUENTOS) { const media = sc.querySelector(".sc-media"); if (media) media.insertAdjacentHTML("beforeend", `<span class="xm-tag">🎁 Precio negociable</span>`); }
  }

  // Aviso de descuentos arriba de las tarjetas del inventario
  const rl = document.querySelector(".result-line");
  if (rl && DESCUENTOS) {
    const bn = document.createElement("div"); bn.className = "xm-banner";
    bn.innerHTML = `<span class="xm-ic">🎁</span><div><b>Descuentos de Navidad</b><span>Todos los precios son negociables. Escríbenos y negociamos tu descuento navideño.</span></div><a>Negociar por WhatsApp</a>`;
    waLink(bn.querySelector("a"));
    rl.parentNode.insertBefore(bn, rl);
  }

  // Aviso en la ficha de cada carro
  const note = document.getElementById("modalNote");
  if (note && DESCUENTOS) note.parentElement.insertAdjacentHTML("afterend", `<div class="xm-note">🎁 Precio negociable: escríbenos y pide tu descuento de Navidad.</div>`);

  // Pie de página
  const ft = document.querySelector("footer");
  if (ft) ft.insertAdjacentHTML("afterbegin", `<div class="container xm-foot">🎄 <b>Importaciones Yesica</b> les desea felices fiestas y un próspero 2027 ✨</div>`);

  if (TITULO_NAVIDAD) {
    const h = document.getElementById("heroTitle");
    if (h) h.innerHTML = "Tu regalo de Navidad, directo de <em>subasta.</em>";
  }
})();
