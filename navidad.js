/* Modo navideño de Importaciones Yesica.
   - Se activa solo entre DESDE y HASTA (no hay que acordarse de quitarlo).
   - Para apagarlo antes: ACTIVO = false.  Para ver la vista previa fuera de fechas: ?navidad=1
   - No toca el diseño de la web: solo agrega luces, nieve y un mensaje encima. */
(function () {
  const ACTIVO = true;
  const DESDE = "2026-12-01", HASTA = "2027-01-07";           // HASTA no incluido
  const TITULO_NAVIDAD = true;                                // cambia el título de la portada en temporada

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
  @media (max-width:640px){.xm-pill{margin:22px 0 0}.hero .trust{display:none}.xm-lights{height:24px}.xm-pill{font-size:12.5px;padding:8px 13px 8px 10px}}
  @media (prefers-reduced-motion:reduce){.xm-bulb{animation:none}}`;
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

  // Mensaje en la portada
  const eb = document.querySelector(".hero .eyebrow");
  if (eb) {
    const pill = document.createElement("div"); pill.className = "xm-pill fade-up in";
    pill.innerHTML = `<i>🎄</i><span><b>Felices fiestas</b> · Estrena carro esta Navidad</span>`;
    const tr = document.querySelector(".hero .trust");
    if (innerWidth <= 640 && tr) tr.parentNode.insertBefore(pill, tr);   // en teléfono va debajo de los botones
    else eb.parentNode.insertBefore(pill, eb);
  }
  if (TITULO_NAVIDAD) {
    const h = document.getElementById("heroTitle");
    if (h) h.innerHTML = "Tu regalo de Navidad, directo de <em>subasta.</em>";
  }
})();
