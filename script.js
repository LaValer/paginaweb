const $ = s => document.querySelector(s);
// Crea un elemento con propiedades y lo agrega al padre
const crear = (tag, padre, props = {}) => {
  const e = Object.assign(document.createElement(tag), props);
  padre.append(e);
  return e;
};

/* ===== CONTADOR EXTERNO (opcional) =====
   Pega la URL de tu Firebase Realtime Database terminada en /visitas.json
   Ej: "https://TU-PROYECTO-default-rtdb.firebaseio.com/visitas.json"
   Vacío = solo se cuenta en el dispositivo que abre la página. */
const URL_CONTADOR = "";

let memoria = 0;
const leer = () => { try { return Number(localStorage.getItem("visitas")) || memoria; } catch { return memoria; } };
function sumarVisita() {
  memoria = leer() + 1;
  try { localStorage.setItem("visitas", memoria); } catch {}
  if (URL_CONTADOR) fetch(URL_CONTADOR, { method: "POST", body: JSON.stringify({ fecha: new Date().toISOString() }) }).catch(() => {});
}
async function verContador() {
  const c = abrir("Contador secreto");
  crear("p", c, { textContent: `Entradas en este dispositivo: ${leer()}` });
  if (!URL_CONTADOR) return;
  const p = crear("p", c, { textContent: "Consultando total en línea…" });
  try {
    const r = await fetch(URL_CONTADOR);
    if (!r.ok) throw 0;
    p.textContent = `Entradas en línea: ${Object.keys(await r.json() || {}).length}`;
  } catch { p.textContent = "No se pudo consultar. Revisa la URL y las reglas de Firebase."; }
}

/* ===== VENTANA ===== */
const modal = $("#modal");
function limpiar() {
  modal.classList.remove("mes", "carta-fondo");
  $("#cuerpo").replaceChildren();
}
function abrir(titulo) {
  limpiar();
  $("#titulo").textContent = titulo;
  if (!modal.open) modal.showModal();
  return $("#cuerpo");
}
$(".cerrar").onclick = () => modal.close();
modal.addEventListener("close", () => { if (!modal.open) limpiar(); });

/* ===== MES: fotos + una descripción ===== */
function abrirMes(mes) {
  const c = abrir("");
  modal.classList.add("mes");
  crear("header", c, { textContent: mes.nombre });
  const hoja = crear("div", c, { className: "hoja" });
  // Primero: fotos
  const fotos = mes.fotos || [];
  if (fotos.length) {
    const galeria = crear("div", hoja, { className: "galeria" });
    fotos.forEach((foto, i) => crear("img", galeria, {
      src: "img/" + foto,
      alt: `${mes.nombre} · foto ${i + 1}`,
      loading: i > 1 ? "lazy" : "eager"
    }));
  }
  // Al final: el texto
  crear("p", hoja, { className: "relato", textContent: mes.historia || "Todavía no hay recuerdos en este mes." });
  modal.scrollTop = 0;
}

/* ===== CARRUSEL 3D ===== */
const giro = $("#giro"), escena = $("#escena");
const pieza = (clase, transform = "", tag = "div") => {
  const e = crear(tag, giro, { className: clase });
  e.style.transform = transform;
  return e;
};
// Anillo de caras planas (techo, faldón y borde de la base)
function anillo(clase, caras, radio, y, alto, colores, inclinar = "") {
  const luces = ["#ff4d6d", "#ffd166", "#7CFF6B", "#6ecbff", "#ffffff", "#ff9f1c"];
  const apo = radio * Math.cos(Math.PI / caras), ancho = 2 * radio * Math.sin(Math.PI / caras) + 1;
  for (let k = 0; k < caras; k++) {
    const e = pieza(clase, `rotateY(${k * 360 / caras}deg) translateZ(${apo}px) ${inclinar}`);
    Object.assign(e.style, { width: ancho + "px", height: alto + "px", left: -ancho / 2 + "px", top: y + "px" });
    e.style.setProperty("--c", colores[k % colores.length]);
    e.style.setProperty("--bulb", luces[k % luces.length]);
    e.style.setProperty("--d", ((k % 7) * 0.17).toFixed(2) + "s");
  }
}
pieza("disco");
anillo("borde", 32, 220, 125, 24, ["#b98a5a", "#a3744a"]);
anillo("borde", 32, 232, 149, 18, ["#8f6b4e", "#7a5a41"]);
const apo = 230 * Math.cos(Math.PI / 16), lado = Math.hypot(apo, 110);
anillo("techo", 16, 230, -125 - lado, lado, ["#b5533c", "#c98a3c", "#9c4432", "#d9a05a"], `rotateX(${Math.atan(apo / 110)}rad)`);
anillo("faldon", 32, 232, -127, 26, ["#b5533c", "#c98a3c"]);
anillo("banderin", 32, 232, -101, 24, ["#7f9a71", "#c98b96", "#4f8a8b", "#d9b382"]);
pieza("tapa");
const poste = pieza("poste");
const esfera = pieza("esfera", "", "button");
esfera.setAttribute("aria-label", "Esfera dorada");
let toques = 0, espera;
esfera.onclick = () => {
  clearTimeout(espera);
  espera = setTimeout(() => toques = 0, 1500);
  if (++toques === 3) { toques = 0; verContador(); }
};

const COLORES = ["#c9644a", "#d69645", "#8faa80", "#d59aa5", "#9d8ab8", "#5f9a9b", "#e2be8e"];
const caballoSVG = c => `<svg viewBox="0 0 120 110" width="92" height="84" stroke="#3a2a20" stroke-width="1.6" stroke-linejoin="round">
<path d="M28 48C6 40 2 66 8 92C14 78 14 66 30 64Z" fill="#6b4a33"/>
<path d="M40 66L30 84L36 100L43 99L39 85L52 74M76 68L92 74L90 92L97 92L101 70L86 56" fill="${c}"/>
<path d="M26 56C27 40 46 42 62 46C70 42 70 18 86 12L88 2L94 11C104 15 108 28 116 38C115 48 106 47 98 38C92 42 94 58 86 68C74 80 60 70 46 74C32 78 25 68 26 56Z" fill="${c}"/>
<path d="M44 72L46 88L38 104L46 105L55 89L55 73M74 70L82 82L72 94L78 99L92 84L86 64" fill="${c}"/>
<path d="M88 10C70 10 74 28 62 46C74 46 74 36 82 34C78 26 84 18 92 16Z" fill="#e9d0a0"/>
<path d="M44 45Q58 52 70 46L68 64Q56 72 45 64Z" fill="#7f9a71" stroke="#e9d0a0" stroke-width="3"/>
<path d="M33 56a6 6 0 1 1 6 6a3.5 3.5 0 1 1 0-6" fill="none" stroke="#f3e2c0"/>
<ellipse cx="45" cy="48" rx="16" ry="4" fill="#fff4" stroke="none"/>
<circle cx="98" cy="24" r="2.6" fill="#2b1b12"/></svg>`;

let arrastre = null, movido = 0, angulo = 0, antes = 0, encima = false;
const caballos = MESES.slice(0, CANTIDAD_CABALLOS).map((mes, k, lista) => {
  const b = pieza("caballo", "", "button");
  b.innerHTML = `${caballoSVG(COLORES[k % COLORES.length])}<b></b>`;
  b.querySelector("b").textContent = mes.nombre;
  b.onclick = () => { if (movido < 8) abrirMes(mes); };
  b.onmouseenter = () => encima = true;
  b.onmouseleave = () => encima = false;
  return { b, base: k * 360 / lista.length, svg: b.querySelector("svg") };
});

function animar(t) {
  if (!modal.open) {
    if (arrastre === null && !encima) angulo += Math.min(t - antes, 50) * .007;
    giro.style.transform = `rotateY(${angulo}deg)`;
    caballos.forEach(({ b, base, svg }) => {
      b.style.transform = `rotateY(${base}deg) translateZ(185px) rotateY(${-base - angulo}deg)`;
      // los de atrás miran al otro lado, como en un carrusel real
      svg.style.scale = Math.cos((base + angulo) * Math.PI / 180) >= 0 ? "1 1" : "-1 1";
    });
    poste.style.transform = esfera.style.transform = `rotateY(${-angulo}deg)`;
  }
  antes = t;
  requestAnimationFrame(animar);
}
requestAnimationFrame(animar);

escena.onpointerdown = e => { arrastre = e.clientX; movido = 0; };
addEventListener("pointermove", e => {
  if (arrastre === null) return;
  const d = e.clientX - arrastre;
  angulo += d * .35; movido += Math.abs(d); arrastre = e.clientX;
});
addEventListener("pointerup", () => arrastre = null);
addEventListener("pointercancel", () => arrastre = null);
const ajustar = () => escena.style.setProperty("--s", Math.min(2.15, innerWidth / 430, Math.max(.85, (innerHeight - 70) / 560)));
addEventListener("resize", ajustar); ajustar();

/* ===== BOTONES INFERIORES ===== */
const nav = $("#base");
const rama = `<path d="M0-10V-58M0 10V58M-10 0H-58M10 0H58M-8-8L-42-42M8 8L42 42M-8 8L-42 42M8-8L42-42" fill="none" stroke="COLOR" stroke-width="4" stroke-linecap="round"/>`;
const chispas = c => `<circle cx="0" cy="-62" r="3" fill="${c}"/><circle cx="0" cy="62" r="3" fill="${c}"/><circle cx="-62" cy="0" r="3" fill="${c}"/><circle cx="62" cy="0" r="3" fill="${c}"/><circle cx="-46" cy="-46" r="3" fill="${c}"/><circle cx="46" cy="46" r="3" fill="${c}"/><circle cx="-46" cy="46" r="3" fill="${c}"/><circle cx="46" cy="-46" r="3" fill="${c}"/>`;
const fuego = (x, y, c, clase = "") => `<g transform="translate(${x},${y})"><g class="fuego ${clase}">${rama.replace("COLOR", c)}${chispas(c)}</g></g>`;
const FESTEJOS = {
  "Feliz Navidad": `<svg viewBox="0 0 220 260" role="img" aria-label="Árbol de Navidad">
    <ellipse cx="110" cy="240" rx="72" ry="10" fill="#00000055"/>
    <rect x="97" y="200" width="26" height="38" rx="4" fill="#7a5233"/>
    <polygon points="110,128 205,208 15,208" fill="#2a5e41" stroke="#1c4029" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="110,74 186,158 34,158" fill="#2f6b4a" stroke="#1c4029" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="110,26 162,108 58,108" fill="#2a5e41" stroke="#1c4029" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="110,2 118,17 134,20 122,31 125,47 110,39 95,47 98,31 86,20 102,17" fill="#f5c95a" stroke="#d4a53f" stroke-width="2" stroke-linejoin="round"/>
    <circle class="luz" cx="90" cy="92" r="5" fill="#e0795d"/><circle class="luz d2" cx="130" cy="88" r="5" fill="#8fd0e8"/><circle class="luz d3" cx="110" cy="128" r="5" fill="#f2a1b4"/><circle class="luz d4" cx="72" cy="140" r="5" fill="#f5c95a"/><circle class="luz" cx="150" cy="142" r="5" fill="#e0795d"/><circle class="luz d2" cx="58" cy="186" r="5" fill="#8fd0e8"/><circle class="luz d3" cx="110" cy="176" r="5" fill="#f5c95a"/><circle class="luz d4" cx="162" cy="188" r="5" fill="#f2a1b4"/><circle class="luz" cx="96" cy="196" r="5" fill="#e0795d"/><circle class="luz d2" cx="132" cy="198" r="5" fill="#8fd0e8"/>
  </svg>`,
  "Feliz Año Nuevo": `<svg viewBox="0 0 300 240" role="img" aria-label="Fuegos artificiales">
    <circle cx="30" cy="26" r="1.6" fill="#f2e6d6" opacity=".6"/><circle cx="128" cy="18" r="1.4" fill="#f2e6d6" opacity=".5"/><circle cx="272" cy="150" r="1.6" fill="#f2e6d6" opacity=".6"/><circle cx="22" cy="170" r="1.4" fill="#f2e6d6" opacity=".5"/><circle cx="160" cy="70" r="1.4" fill="#f2e6d6" opacity=".5"/><circle cx="250" cy="28" r="1.6" fill="#f2e6d6" opacity=".6"/>
    ${fuego(78, 82, "#f5c95a")}${fuego(212, 86, "#e0795d", "f2")}${fuego(146, 176, "#8fd0e8", "f3")}
  </svg>`,
  "Feliz Cumpleaños": `<svg viewBox="0 0 260 220" role="img" aria-label="Pastel de cumpleaños">
    <ellipse cx="130" cy="201" rx="102" ry="11" fill="#3a2d26"/>
    <rect x="112" y="196" width="36" height="10" rx="3" fill="#6b594c"/>
    <rect x="42" y="146" width="176" height="54" rx="8" fill="#f2d9b8"/>
    <rect x="42" y="146" width="176" height="20" rx="8" fill="#e88a9a"/>
    <circle cx="56" cy="166" r="8" fill="#e88a9a"/><circle cx="78" cy="170" r="8" fill="#e88a9a"/><circle cx="100" cy="166" r="8" fill="#e88a9a"/><circle cx="122" cy="170" r="8" fill="#e88a9a"/><circle cx="144" cy="166" r="8" fill="#e88a9a"/><circle cx="166" cy="170" r="8" fill="#e88a9a"/><circle cx="188" cy="166" r="8" fill="#e88a9a"/><circle cx="204" cy="170" r="8" fill="#e88a9a"/>
    <circle cx="70" cy="184" r="3" fill="#f5c95a"/><circle cx="110" cy="188" r="3" fill="#8fd0e8"/><circle cx="150" cy="184" r="3" fill="#f2a1b4"/><circle cx="190" cy="188" r="3" fill="#f5c95a"/>
    <rect x="76" y="96" width="108" height="54" rx="8" fill="#f7e7cd"/>
    <rect x="76" y="96" width="108" height="18" rx="8" fill="#f2a1b4"/>
    <circle cx="88" cy="114" r="7" fill="#f2a1b4"/><circle cx="106" cy="118" r="7" fill="#f2a1b4"/><circle cx="124" cy="114" r="7" fill="#f2a1b4"/><circle cx="142" cy="118" r="7" fill="#f2a1b4"/><circle cx="160" cy="114" r="7" fill="#f2a1b4"/><circle cx="174" cy="118" r="7" fill="#f2a1b4"/>
    <rect x="100" y="50" width="10" height="48" rx="3" fill="#e0795d"/><rect x="125" y="50" width="10" height="48" rx="3" fill="#8fd0e8"/><rect x="150" y="50" width="10" height="48" rx="3" fill="#f5c95a"/>
    <ellipse class="llama" cx="105" cy="42" rx="5" ry="10" fill="#f5c95a"/><ellipse class="llama l2" cx="130" cy="42" rx="5" ry="10" fill="#f5c95a"/><ellipse class="llama l3" cx="155" cy="42" rx="5" ry="10" fill="#f5c95a"/>
    <circle cx="105" cy="44" r="2.5" fill="#fff3b0"/><circle cx="130" cy="44" r="2.5" fill="#fff3b0"/><circle cx="155" cy="44" r="2.5" fill="#fff3b0"/>
  </svg>`
};
// Recorrido en orden: cada sección se abre después de leer la anterior
let avance = 0;
const pasos = Object.entries(SECCIONES).map(([nombre, texto], n) => crear("button", nav, {
  className: "boton", textContent: `${n + 1}. ${nombre}`, disabled: n > 0,
  onclick: () => {
    const cuerpo = abrir(nombre);
    const esCarta = nombre === "Una carta para ti";
    if (esCarta) modal.classList.add("carta-fondo");
    if (FESTEJOS[nombre]) crear("div", cuerpo, { className: "festejo", innerHTML: FESTEJOS[nombre] });
    crear("div", cuerpo, { className: "carta", textContent: texto });
    if (esCarta) crear("img", cuerpo, { className: "carta-final", src: "img/carta.jpg", alt: "Carta" });
    avance = Math.max(avance, n + 1);
    if (pasos[avance]) pasos[avance].disabled = false;
  }
}));
crear("button", nav, { className: "boton", textContent: "Bibliografía de músicas", onclick: () => {
  const ol = crear("ol", abrir("Bibliografía de músicas"));
  MUSICAS.forEach(m => {
    const li = crear("li", ol, { textContent: `${m.titulo}, de ${m.autor} ` });
    if (m.enlace) crear("a", li, { href: m.enlace, target: "_blank", rel: "noopener", textContent: "Escuchar" });
  });
}});

/* ===== AVISO Y FECHA LÍMITE ===== */
function vencida() {
  if (new Date() <= FECHA_LIMITE) return false;
  document.body.innerHTML = '<h1>Esta página ya no está disponible</h1><p>Estuvo habilitada hasta el 21 de diciembre de 2026.</p>';
  return true;
}
if (!vencida()) $("#ok").onclick = () => {
  if (vencida()) return;
  sumarVisita();
  $("#aviso").remove();
  $("#app").inert = false;
};
