/* Modo navideño de Importaciones Yesica.
   - Se activa solo entre DESDE y HASTA (no hay que acordarse de quitarlo).
   - Para apagarlo antes: ACTIVO = false.  Para ver la vista previa fuera de fechas: ?navidad=1
   - No toca el diseño de la web: solo agrega luces, nieve, moño, avisos de descuento y saludos encima.
   - Para quitar solo los avisos de descuento: DESCUENTOS = false. */
(function () {
  if (window.IY_FIN_ANO) return;                             // en fin de año manda finano.js
  const ACTIVO = false;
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
  .xm-b{position:absolute;width:20px;height:22px}
  .xm-b svg{position:absolute;left:0;top:0}
  .xm-glow{position:absolute;left:-1px;top:-2px;width:22px;height:22px;border-radius:50%;will-change:opacity;animation:xmTw 2.4s ease-in-out infinite}
  .xm-lamp{position:absolute;inset:0;will-change:opacity;animation:xmTw2 2.4s ease-in-out infinite}
  @keyframes xmTw2{0%,100%{opacity:1}50%{opacity:.45}}
  @keyframes xmTw{0%,100%{opacity:1}50%{opacity:.35}}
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
  /* listón de regalo en la esquina del carro destacado */
  .xm-corner{position:absolute;top:0;right:0;width:190px;height:190px;overflow:hidden;z-index:4;pointer-events:none}
  .xm-band{position:absolute;left:-12px;top:36px;width:270px;height:30px;transform:rotate(45deg);transform-origin:50% 50%;
    background:linear-gradient(180deg,#fff3cf 0%,#f7d27a 22%,#e7b14a 50%,#c98f2a 78%,#f1c867 100%);
    box-shadow:0 6px 14px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.6)}
  .xm-band::before,.xm-band::after{content:"";position:absolute;left:0;right:0;height:0;border-top:1px dashed rgba(110,72,10,.45)}
  .xm-band::before{top:4px}.xm-band::after{bottom:4px}
  .xm-bow{position:absolute;right:20px;top:2px;width:104px;filter:drop-shadow(0 8px 12px rgba(0,0,0,.55));transform-origin:50% 40%;animation:xmBow 5s ease-in-out infinite}
  @keyframes xmBow{0%,100%{transform:rotate(0)}50%{transform:rotate(-3deg) scale(1.02)}}
  .chip-a{top:-62px!important;right:-26px!important}
  .sc-label .xm-neg{display:inline-flex;align-items:center;gap:5px;margin-left:10px;padding:3px 9px;border-radius:999px;background:linear-gradient(90deg,#f7d27a,#fde8b0);color:#3b2a06;font-size:10px;font-weight:800;letter-spacing:.06em;vertical-align:1px}
  /* aviso de descuentos en el inventario */
  .xm-banner{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin:0 0 22px;padding:16px 18px;border-radius:18px;position:relative;overflow:hidden;z-index:0;isolation:isolate;contain:paint;clip-path:inset(0 round 18px);
    background:linear-gradient(100deg,rgba(219,39,119,.22),rgba(245,199,107,.14) 70%,rgba(219,39,119,.12));border:1px solid rgba(245,199,107,.38)}
  .xm-banner .xm-ic{font-size:30px;line-height:1}
  .xm-banner div{flex:1;min-width:200px}
  .xm-banner b{display:block;color:#fff;font-size:17px;font-weight:600}
  .xm-banner span{color:#f3d9a8;font-size:14px}
  .xm-banner a{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:999px;background:#22c55e;color:#fff;font-weight:600;font-size:14px;text-decoration:none;white-space:nowrap}
  .xm-banner.off::after{animation:none;opacity:0}
  .controls.sticky{z-index:30}
  .xm-banner::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.12) 45%,transparent 60%);transform:translateX(-100%);animation:xmShine 4.5s ease-in-out infinite}
  @keyframes xmShine{60%,100%{transform:translateX(100%)}}
  /* aviso en la ficha del carro */
  .info-foot #modalNote{display:none!important}
  .xm-note{display:block!important;max-width:170px;text-align:right;font-size:12.5px;line-height:1.35;color:#f3d9a8;font-weight:500}
  .xm-note b{color:#fde8b0;font-weight:700}
  @media (max-width:640px){.xm-note{max-width:150px;font-size:11.5px}}
  /* pie de página */
  .xm-foot{text-align:center;padding:0 0 34px;margin-bottom:34px;border-bottom:1px solid rgba(245,199,107,.18);font-size:15px!important;color:#f3d9a8;font-size:14px;letter-spacing:.02em}
  .xm-foot b{color:#fff;font-weight:600}
  @media (max-width:640px){.xm-corner{width:150px;height:150px}.xm-band{left:-20px;top:26px;width:220px;height:24px}.xm-bow{width:82px;right:14px;top:0}.xm-banner a{width:100%;justify-content:center}.xm-pill{margin:22px 0 0}.hero .trust{display:none}.xm-lights{height:24px}.xm-pill{font-size:12.5px;padding:8px 13px 8px 10px}}
  @media (prefers-reduced-motion:reduce){.xm-glow,.xm-lamp,#heroTitle::before,#heroTitle::after,.xm-banner::after{animation:none}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  // Luces colgando arriba (rosa de la marca, dorado y blanco cálido)
  const lights = document.createElement("div"); lights.className = "xm-lights"; lights.setAttribute("aria-hidden", "true");
  function drawLights() {
    // cable en SVG (estático) y cada foco como su propia capa: el parpadeo es solo opacidad,
    // que el celular anima sin redibujar, así no se traba al hacer scroll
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
      bulbs += `<span class="xm-b" style="left:${(x - 10).toFixed(1)}px;top:${y.toFixed(1)}px"><svg viewBox="0 0 20 22" width="20" height="22">
        <rect x="8.2" y="0" width="3.6" height="3.6" rx=".8" fill="#2b2f3a"/></svg>
        <i class="xm-glow" style="background:radial-gradient(circle,${c}66 0,${c}00 70%);animation-delay:-${d}s"></i>
        <i class="xm-lamp" style="animation-delay:-${d}s"><svg viewBox="0 0 20 22" width="20" height="22"><ellipse cx="10" cy="8.8" rx="3.4" ry="4.8" fill="${c}"/>
        <ellipse cx="9" cy="7.3" rx="1" ry="1.5" fill="#fff" opacity=".7"/></svg></i></span>`;
    }
    lights.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0"><path d="${path}" fill="none" stroke="#3a3f4b" stroke-width="1.6"/></svg>${bulbs}`;
  }

  let lw = innerWidth; drawLights(); addEventListener("resize", () => { if (innerWidth !== lw) { lw = innerWidth; drawLights(); } });
  document.body.appendChild(lights);

  // Nieve suave: dos capas de mosaico que se mueven solo con transform (la mueve la tarjeta gráfica,
  // no se redibuja nada al hacer scroll) para que el celular no se trabe
  if (!quieto) {
    function tile(size, n, rmin, rmax, amin, amax) {
      const c = document.createElement("canvas"); c.width = c.height = size; const x = c.getContext("2d");
      for (let i = 0; i < n; i++) {
        const px = Math.random() * size, py = Math.random() * size, r = rmin + Math.random() * (rmax - rmin), a = amin + Math.random() * (amax - amin);
        const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.6, `rgba(255,255,255,${a * .8})`); g.addColorStop(1, "rgba(255,255,255,0)");
        x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill();
      }
      return c.toDataURL("image/png");
    }
    const capas = [[240, 14, 1, 2.4, .35, .7, 24], [320, 11, 2, 3.8, .5, .9, 16], [420, 7, 2.6, 4.6, .55, .95, 11]];   // tamaño, copos, radio, opacidad, segundos por vuelta
    capas.forEach(([sz, n, r1, r2, a1, a2, seg], k) => {
      const d = document.createElement("div"); d.className = "xm-snow"; d.setAttribute("aria-hidden", "true");
      d.style.cssText = `position:fixed;left:0;right:0;top:-${sz}px;height:calc(100vh + ${sz * 2}px);z-index:2;pointer-events:none;` +
        `background:url(${tile(sz, n, r1, r2, a1, a2)}) repeat;background-size:${sz}px ${sz}px;will-change:transform;` +
        `animation:xmFall${k} ${seg}s linear infinite;`;
      document.body.appendChild(d);
      st.textContent += `@keyframes xmFall${k}{from{transform:translate3d(0,0,0)}to{transform:translate3d(${k === 1 ? -sz : k === 2 ? sz : 0}px,${sz}px,0)}}`;
    });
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

  // Listón de regalo en la esquina del carro destacado de la portada
  const scm = document.querySelector(".sc-card .sc-media");
  if (scm) {
    scm.insertAdjacentHTML("beforeend", `<div class="xm-corner" aria-hidden="true"><div class="xm-band"></div>
      <svg class="xm-bow" viewBox="0 0 120 104">
        <defs>
          <linearGradient id="xmA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c4"/><stop offset=".35" stop-color="#f5c76b"/><stop offset=".75" stop-color="#d39a32"/><stop offset="1" stop-color="#a8741c"/></linearGradient>
          <linearGradient id="xmB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7d27a"/><stop offset="1" stop-color="#b47d22"/></linearGradient>
          <radialGradient id="xmK" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".6" stop-color="#e2a940"/><stop offset="1" stop-color="#a8741c"/></radialGradient>
        </defs>
        <!-- puntas con corte en V -->
        <path d="M54 52 L36 98 L45 93 L50 102 L62 56Z" fill="url(#xmB)"/>
        <path d="M66 52 L86 96 L76 92 L72 101 L58 56Z" fill="#c48a2a"/>
        <path d="M55 55 L41 92" stroke="#fff3cf" stroke-width="1.2" opacity=".45"/>
        <!-- lazo izquierdo -->
        <path d="M58 44 C44 22 18 8 8 20 C-1 32 10 50 30 52 C42 53 52 50 58 46Z" fill="url(#xmA)"/>
        <path d="M56 45 C44 30 26 20 18 26 C12 31 16 42 30 46 C40 48 50 47 56 45Z" fill="#9c6a16" opacity=".55"/>
        <path d="M14 22 C22 14 36 18 46 28" stroke="#fff6d8" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".75"/>
        <!-- lazo derecho -->
        <path d="M62 44 C76 22 102 8 112 20 C121 32 110 50 90 52 C78 53 68 50 62 46Z" fill="url(#xmA)"/>
        <path d="M64 45 C76 30 94 20 102 26 C108 31 104 42 90 46 C80 48 70 47 64 45Z" fill="#9c6a16" opacity=".55"/>
        <path d="M106 22 C98 14 86 16 76 26" stroke="#fff6d8" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/>
        <!-- nudo -->
        <rect x="49" y="34" width="22" height="22" rx="8" fill="url(#xmK)"/>
        <path d="M52 38 C56 35 64 35 68 38" stroke="#fff6d8" stroke-width="1.6" fill="none" opacity=".8" stroke-linecap="round"/>
        <path d="M51 51 C56 54 64 54 69 51" stroke="#8a5a10" stroke-width="1.4" fill="none" opacity=".6"/>
      </svg></div>`);
    const lab = document.querySelector(".sc-card .sc-label");
    if (lab && DESCUENTOS) lab.insertAdjacentHTML("beforeend", `<span class="xm-neg">🎁 PRECIO NEGOCIABLE</span>`);
  }

  // Aviso de descuentos arriba de las tarjetas del inventario
  const rl = document.querySelector(".result-line");
  if (rl && DESCUENTOS) {
    const bn = document.createElement("div"); bn.className = "xm-banner";
    bn.innerHTML = `<span class="xm-ic">🎁</span><div><b>Descuentos de Navidad</b><span>Todos los precios son negociables. Escríbenos y negociamos tu descuento navideño.</span></div><a>Negociar por WhatsApp</a>`;
    waLink(bn.querySelector("a"));
    rl.parentNode.insertBefore(bn, rl);
    // el brillo solo corre cuando el aviso está a la vista y lejos de la barra fija
    new IntersectionObserver(e => bn.classList.toggle("off", !e[0].isIntersecting), { rootMargin: "-200px 0px 0px 0px" }).observe(bn);
  }

  // Aviso en la ficha de cada carro
  const note = document.getElementById("modalNote");
  if (note && DESCUENTOS) note.insertAdjacentHTML("afterend", `<div class="xm-note">🎁 <b>Precio negociable.</b> Pide tu descuento de Navidad.</div>`);

  // Pie de página
  const ft = document.querySelector("footer");
  if (ft) ft.insertAdjacentHTML("afterbegin", `<div class="container xm-foot">🎄 <b>Importaciones Yesica</b> les desea felices fiestas y un próspero 2027 ✨</div>`);

  if (TITULO_NAVIDAD) {
    const h = document.getElementById("heroTitle");
    if (h) h.innerHTML = "Tu regalo de Navidad, directo de <em>subasta.</em>";
  }
})();
