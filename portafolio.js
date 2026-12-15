/* Portafolio Oscar Fernando Timaran Muñoz — borrador
   Dibuja en SVG la lámina de portada y la silueta de Pasto. */
const NS = "http://www.w3.org/2000/svg";
const el = (tag, attrs = {}, parent) => {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (parent) parent.appendChild(n);
  return n;
};

/* ---------- Lámina de portada: longitud de cada trazo de cota ---------- */
document.querySelectorAll(".lamina .trazo").forEach(p =>
  p.style.setProperty("--len", Math.ceil(p.getTotalLength())));

/* ---------- Lancetas de la galería ---------- */
const lancetas = [...document.querySelectorAll(".lanceta")];
const obras = lancetas.map(btn => ({
  titulo: btn.dataset.titulo || "",
  vistas: btn.dataset.vistas.split("|"),
}));
lancetas.forEach((btn, i) => {
  const { titulo, vistas } = obras[i];
  const fotos = vistas.length > 1 ? `, ${vistas.length} fotos` : "";
  btn.setAttribute("aria-label", (titulo ? `Ver ${titulo}` : `Ver obra ${i + 1}`) + ", hecho a mano" + fotos);
  const placa = titulo
    ? `<span class="placa-mini con-texto" aria-hidden="true">${titulo}</span>`
    : `<span class="placa-mini" aria-hidden="true"><i></i><i></i></span>`;
  // Sello con el número de fotos, solo si la obra tiene varias
  const sello = vistas.length > 1
    ? `<span class="n-vistas" aria-hidden="true"><svg viewBox="0 0 16 16"><rect x="4.5" y="1.5" width="10" height="10"/><path d="M1.5 4.5v10h10"/></svg>${vistas.length}</span>`
    : "";
  btn.innerHTML = `
    <div class="vidrio" style="background-image:url(${vistas[0]});background-position:${btn.dataset.pos || "50% 50%"}"></div>
    <svg class="moldura" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path class="ext" d="M0,100 V34 C0,16 22,5 50,0 C78,5 100,16 100,34 V100"/>
      <path class="int" d="M3.5,100 V34.6 C3.5,18.5 24,8.4 50,4 C76,8.4 96.5,18.5 96.5,34.6 V100"/>
    </svg>
    <svg class="enjuta izq" viewBox="0 0 100 100" aria-hidden="true"><use href="#trebol"/></svg>
    <svg class="enjuta der" viewBox="0 0 100 100" aria-hidden="true"><use href="#trebol"/></svg>
    <span class="sello-mano" aria-hidden="true">Hecho a mano</span>
    ${sello}${placa}`;
});

/* ---------- Silueta de Pasto: volcán Galeras y sus templos ---------- */
(() => {
  const svg = document.getElementById("agujas");
  const H = 300;
  const ciudad = [], luces = [];
  // Piezas básicas
  const caja = (x, y, w, h) => `M${x},${y}h${w}v${h}h${-w}Z`;
  const hastial = (x, y, w, h) => `M${x},${y}L${x + w / 2},${y - h}L${x + w},${y}Z`;
  const cupula = (cx, y, r) => `M${cx - r},${y}A${r},${r} 0 0 1 ${cx + r},${y}Z`;
  const cruz = (cx, y) => caja(cx - 1.5, y - 16, 3, 16) + caja(cx - 6, y - 12, 12, 3);
  const arco = (cx, yb, yt, m = 5) => `M${cx - m},${yb}V${yt}Q${cx},${yt - m * 2.4} ${cx + m},${yt}V${yb}Z`;
  const ojo = (cx, cy, r) => `M${cx - r},${cy}a${r},${r} 0 1 0 ${2 * r},0a${r},${r} 0 1 0 ${-2 * r},0Z`;
  const pon = (...ds) => ciudad.push(...ds);
  const luz = (...ds) => luces.push(...ds);

  // Montañas: el Galeras con su cráter, y las lomas que cierran el valle
  [
    "M0,300V206C110,186 230,192 330,226L380,300Z",
    "M170,300C380,228 560,112 646,70L668,78 686,70 702,76 726,68C826,112 1010,222 1260,300Z",
    "M1120,300C1250,214 1420,172 1600,188V300Z",
  ].forEach(d => el("path", { d, class: "monte" }, svg));

  // Casas de teja entre templo y templo
  let rnd = 11;
  const r = () => ((rnd = (rnd * 9301 + 49297) % 233280) / 233280);
  const casas = (x0, x1) => {
    for (let x = x0; x < x1;) {
      const w = Math.min(34 + r() * 40, x1 - x), y = 244 + r() * 16;
      pon(caja(x, y, w, H - y));
      if (r() > 0.4) pon(hastial(x - 2, y, w + 4, 9 + r() * 6));
      if (r() > 0.55) luz(caja(x + w / 2 - 3, y + 14, 6, 8));
      x += w;
    }
  };
  pon(caja(0, 284, 1600, 16));

  // San Juan Bautista: torre colonial con cúpula junto a la nave
  pon(caja(150, 215, 110, 85), hastial(146, 215, 118, 26), caja(118, 150, 40, 150),
      caja(122, 128, 32, 22), cupula(138, 128, 16), caja(135, 104, 6, 9), cruz(138, 104));
  luz(arco(138, 148, 136, 4), ojo(205, 236, 5));

  // Santiago: dos torres con cupulines
  pon(caja(385, 190, 90, 110), hastial(385, 190, 90, 24),
      caja(366, 140, 32, 160), caja(462, 140, 32, 160),
      caja(370, 118, 24, 22), caja(466, 118, 24, 22),
      cupula(382, 118, 12), cupula(478, 118, 12), cruz(382, 106), cruz(478, 106));
  luz(arco(382, 136, 124, 3.5), arco(478, 136, 124, 3.5), arco(430, 260, 222, 9));

  // Cristo Rey: fachada gótica de aguja central y dos torres con pináculos
  pon(caja(630, 170, 120, 130), hastial(652, 170, 76, 58), caja(613, 120, 36, 180), caja(731, 120, 36, 180),
      hastial(677, 112, 26, 78), hastial(616, 120, 30, 46), hastial(734, 120, 30, 46),
      hastial(611, 120, 8, 20), hastial(643, 120, 8, 20), hastial(729, 120, 8, 20), hastial(761, 120, 8, 20),
      cruz(690, 34));
  luz(ojo(690, 150, 9), arco(631, 176, 156, 4), arco(749, 176, 156, 4), arco(690, 262, 214, 10));

  // San Felipe Neri: torre de campanario con reloj, cúpula y linterna
  pon(caja(860, 210, 140, 90), hastial(860, 210, 140, 22), caja(868, 198, 124, 12),
      caja(904, 150, 52, 60), caja(898, 144, 64, 7), caja(911, 112, 38, 32), caja(906, 107, 48, 6),
      cupula(930, 107, 19), caja(926, 76, 8, 13), cupula(930, 76, 5), cruz(930, 71),
      caja(866, 180, 16, 18), cupula(874, 180, 9), caja(978, 180, 16, 18), cupula(986, 180, 9));
  luz(arco(930, 140, 124, 5), ojo(930, 172, 5), arco(930, 270, 236, 8));

  // San Sebastián, "La Panadería": torre neogótica de aguja y nave larga
  pon(caja(1196, 216, 150, 84), hastial(1196, 216, 150, 14), caja(1160, 165, 44, 135),
      caja(1166, 130, 32, 35), hastial(1167, 130, 30, 84), hastial(1159, 165, 8, 20), hastial(1197, 165, 8, 20),
      cruz(1182, 46));
  luz(ojo(1182, 190, 7), arco(1182, 156, 140, 4));
  [1222, 1252, 1282, 1312].forEach(x => luz(arco(x, 246, 232, 4)));

  // Capilla de cúpula hacia el oriente
  pon(caja(1440, 222, 54, 78), cupula(1467, 222, 22), caja(1464, 192, 6, 8), cruz(1467, 192));
  luz(arco(1467, 262, 240, 6));

  casas(0, 118); casas(260, 366); casas(494, 613); casas(767, 860); casas(1000, 1160);
  casas(1346, 1440); casas(1494, 1600);

  ciudad.forEach(d => el("path", { d }, svg));
  luces.forEach(d => el("path", { d, class: "ventana" }, svg));
})();

/* ---------- Visor: caja-marco caoba ---------- */
(() => {
  const visor = document.getElementById("visor");
  const img = document.getElementById("visor-img");
  const tiraVistas = document.getElementById("visor-vistas");
  const placa = document.getElementById("visor-placa");
  const contador = document.getElementById("visor-contador");
  const btnPrev = visor.querySelector(".prev");
  const btnNext = visor.querySelector(".next");
  let actual = 0, vista = 0;
  const verVista = (v) => {
    const { titulo, vistas } = obras[actual];
    vista = v;
    img.src = vistas[v];
    img.alt = `${titulo || "Obra"} — foto ${v + 1} de ${vistas.length}`;
    tiraVistas.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-pressed", k === v));
    contador.textContent = vistas.length > 1 ? `${v + 1} / ${vistas.length}` : "";
    // Las flechas dicen si llevan a otra foto de la misma obra o a otra obra
    btnPrev.setAttribute("aria-label", v > 0 ? "Foto anterior" : "Obra anterior");
    btnNext.setAttribute("aria-label", v < vistas.length - 1 ? "Foto siguiente" : "Obra siguiente");
  };
  // Avanza foto a foto; al terminar las fotos de una obra pasa a la siguiente
  const paso = dir => {
    const n = obras[actual].vistas.length;
    if (vista + dir >= 0 && vista + dir < n) return verVista(vista + dir);
    mostrar(actual + dir, dir < 0 ? "ultima" : 0);
  };
  const mostrar = (i, desde = 0) => {
    actual = (i + obras.length) % obras.length;
    const { titulo, vistas } = obras[actual];
    // Placa: nombre real si existe; si no, marcador grabado
    placa.classList.toggle("con-texto", !!titulo);
    placa.innerHTML = titulo
      ? `<strong>${titulo}</strong><span>Oscar Fernando Timaran Muñoz</span>`
      : "<span></span><span></span><span></span>";
    // Miniaturas solo cuando la obra tiene más de una vista
    tiraVistas.innerHTML = vistas.length > 1
      ? vistas.map((src, k) => `<button type="button" aria-label="Vista ${k + 1}" style="background-image:url(${src})"></button>`).join("")
      : "";
    tiraVistas.querySelectorAll("button").forEach((b, k) => b.addEventListener("click", () => verVista(k)));
    vistas.slice(1).forEach(src => { new Image().src = src; }); // precarga el resto de fotos
    verVista(desde === "ultima" ? vistas.length - 1 : desde);
  };
  lancetas.forEach((b, i) => b.addEventListener("click", () => { mostrar(i); visor.showModal(); }));
  visor.querySelector(".cerrar").addEventListener("click", () => visor.close());
  btnPrev.addEventListener("click", () => paso(-1));
  btnNext.addEventListener("click", () => paso(1));
  visor.addEventListener("click", e => { if (e.target === visor) visor.close(); });
  visor.addEventListener("close", () => lancetas[actual].focus());
  document.addEventListener("keydown", e => {
    if (!visor.open) return;
    if (e.key === "ArrowRight") paso(1);
    if (e.key === "ArrowLeft") paso(-1);
  });
  // Deslizar con el dedo sobre la foto (celular)
  let x0 = null;
  img.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  img.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) paso(dx < 0 ? 1 : -1);
  });
})();

/* ---------- Modo claro / oscuro ---------- */
(() => {
  const btn = document.getElementById("tema");
  const raiz = document.documentElement;
  const pintar = () => {
    const claro = raiz.dataset.tema === "claro";
    btn.setAttribute("aria-pressed", claro);
    btn.setAttribute("aria-label", claro ? "Cambiar a modo oscuro" : "Cambiar a modo claro");
  };
  btn.addEventListener("click", () => {
    if (raiz.dataset.tema === "claro") delete raiz.dataset.tema; else raiz.dataset.tema = "claro";
    try { localStorage.setItem("tema", raiz.dataset.tema || "oscuro"); } catch (e) {}
    pintar();
  });
  pintar();
})();
