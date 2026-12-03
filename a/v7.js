/* v7: parede de videos verticais presa na rolagem. render(p), p de 0 a 1. */
(() => {
const sec = document.querySelector("[data-p7]"); if (!sec) return;
const parede = sec.querySelector(".p7-parede"), mundo = sec.querySelector(".p7-mundo");
const intro = sec.querySelector(".p7-intro"), cab = sec.querySelector(".p7-cab"), veu = sec.querySelector(".p7-veu");
const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fx = (p, a, b) => cl((p - a) / (b - a));
const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const oo = x => 1 - Math.pow(1 - x, 3);
const mix = (a, b, k) => a + (b - a) * k;

const V = "a/img/v7/";
const FONTES = ["reel-01-risograph", "reel-02-colagem", "reel-03-lowpoly", "reel-04-tipografia", "reel-05-checagem", "reel-06-camadas",
  "destaque-checagem-farmacia", "destaque-dashboard-terminal", "destaque-pixel-art", "destaque-tipografia-cinetica", "destaque-ugc-cru",
  "auto-loja-540", "auto-seguranca-540", "reel-academia-540", "reel-salao-540", "site-clinica-540", "site-imobiliaria-540", "zap-pet-540", "zap-restaurante-540"];
/* cartoes que se levantam: [coluna, linha] a partir do centro, estilo, video cheio */
const DE_PE_D = [[0, 0, "Risograph", "reel-01-risograph"], [-3, 0, "Colagem", "reel-02-colagem"], [3, 0, "Low-poly", "reel-03-lowpoly"],
  [-2, -2, "Tipografia", "reel-04-tipografia"], [2, -2, "Checagem", "reel-05-checagem"], [-1, 2, "Camadas", "reel-06-camadas"]];
const DE_PE_M = [[0, 0, "Risograph", "reel-01-risograph"], [-1, -2, "Colagem", "reel-02-colagem"], [1, -2, "Low-poly", "reel-03-lowpoly"],
  [-1, 2, "Tipografia", "reel-04-tipografia"], [1, 2, "Checagem", "reel-05-checagem"]];
let DE_PE = DE_PE_D;

let M, C, L, TW, G, tiles = [], cols = [], S0, ox, oy, centro;
function monta() {
  M = innerWidth < 700; DE_PE = M ? DE_PE_M : DE_PE_D;
  C = M ? 9 : 13; L = M ? 7 : 7;
  TW = M ? 92 : Math.round(Math.min(160, innerWidth / 9.5)); G = M ? 9 : 14;
  const TH = TW * 16 / 9;
  parede.style.setProperty("--w", TW + "px"); parede.style.setProperty("--g", G + "px");
  parede.innerHTML = ""; tiles = []; cols = [];
  const cc = (C - 1) / 2, lc = (L - 1) / 2;
  /* ordem das fontes: as 19 ficam nos 19 quadros mais perto do centro (com video), o resto repete como foto */
  const pos = []; for (let c = 0; c < C; c++) for (let l = 0; l < L; l++) pos.push([c - cc, l - lc]);
  pos.sort((a, b) => Math.hypot(a[0], a[1] * 1.3) - Math.hypot(b[0], b[1] * 1.3));
  const mapa = new Map(); let k = 0;
  DE_PE.forEach(d => mapa.set(d[0] + "," + d[1], { nome: d[3], estilo: d[2] }));
  const livres = FONTES.filter(f => !DE_PE.some(d => d[3] === f));
  pos.forEach(([dc, dl]) => {
    const ch = dc + "," + dl; if (mapa.has(ch)) return;
    mapa.set(ch, { nome: livres[k % livres.length], video: k < livres.length }); k++;
  });
  for (let c = 0; c < C; c++) {
    const col = document.createElement("div"); col.className = "p7-col"; parede.appendChild(col); cols.push(col);
    for (let l = 0; l < L; l++) {
      const dc = c - cc, dl = l - lc, info = mapa.get(dc + "," + dl), t = document.createElement("div");
      t.className = "p7-t";
      const pe = DE_PE.find(d => d[0] === dc && d[1] === dl);
      const eCentro = dc === 0 && dl === 0;
      if (pe || info.video) {
        const v = document.createElement("video");
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none"; v.setAttribute("muted", "");
        v.poster = V + info.nome + ".jpg"; v.src = eCentro ? "a/v/" + info.nome + ".mp4" : V + info.nome + ".mp4";
        t.appendChild(v);
      } else {
        const im = document.createElement("img"); im.src = V + info.nome + ".jpg"; im.alt = ""; im.loading = "lazy"; im.decoding = "async"; t.appendChild(im);
      }
      if (pe) {
        t.classList.add("de-pe"); t.dataset.v = pe[3]; t.setAttribute("role", "button"); t.tabIndex = 0; t.setAttribute("aria-label", "Assistir vídeo no estilo " + pe[2]);
        t.insertAdjacentHTML("afterbegin", '<span class="sombra"></span>');
        t.insertAdjacentHTML("beforeend", `<span class="rotulo">${pe[2]}</span><span class="tocar"></span>`);
      }
      if (eCentro) { t.insertAdjacentHTML("beforeend", '<span class="p7-moldura"></span>'); centro = t; }
      col.appendChild(t);
      tiles.push({ el: t, dc, dl, d: Math.hypot(dc, dl * 1.3), pe: !!pe, centro: eCentro });
    }
  }
  /* origem = centro do quadro do meio */
  ox = cc * (TW + G) + TW / 2; oy = lc * (TH + G) + TH / 2;
  parede.style.left = -ox + "px"; parede.style.top = -oy + "px"; parede.style.transformOrigin = `${ox}px ${oy}px`;
  S0 = (innerHeight * (M ? .56 : .7)) / TH;
}

let ultimo = -1;
function render(p) {
  if (Math.abs(p - ultimo) < 1e-4) return; ultimo = p;
  const z = io(fx(p, .1, .42));                 /* camera se afasta */
  const tl = io(fx(p, .38, .64));               /* parede deita */
  const s = mix(S0, 1, z) * mix(1, M ? 1.25 : 1.12, tl);
  const rx = mix(0, 54, tl), rz = mix(0, -16, tl);
  parede.style.transform = `rotateX(${rx}deg) rotateZ(${rz}deg) scale(${s})`;
  mundo.style.transform = `translateY(${mix(M ? -innerHeight * .07 : 0, 0, z) + innerHeight * (M ? .14 : .25) * tl}px)`;
  /* colunas andam em sentidos opostos */
  const dr = mix(0, M ? 90 : 150, fx(p, .3, 1));
  cols.forEach((c, i) => c.style.transform = `translateY(${(i % 2 ? 1 : -1) * dr * (i === (C - 1) / 2 ? 0 : 1)}px)`);
  tiles.forEach(t => {
    if (!t.centro) {
      const a = .08 + t.d * .028, k = oo(fx(p, a, a + .1));
      t.el.style.opacity = k;
      if (!t.pe) { t.el.style.transform = `scale(${mix(.82, 1, k)})`; }
    }
    if (t.pe) {
      const u = oo(fx(p, .56 + t.d * .012, .74 + t.d * .012));
      t.el.style.transform = `translateZ(${mix(0, 18, u)}px) rotateX(${mix(0, -54, u)}deg) scale(${mix(t.centro ? 1 : .82, 1.08, Math.max(u, t.centro ? 1 : oo(fx(p, .08 + t.d * .028, .18 + t.d * .028))))})`;
      t.el.querySelector(".sombra").style.opacity = u * .9;
      t.el.querySelector(".rotulo").style.opacity = fx(p, .68, .76);
      t.el.querySelector(".tocar").style.opacity = fx(p, .7, .78);
    }
  });
  centro.querySelector(".p7-moldura").style.opacity = 1 - fx(p, .14, .3);
  intro.style.opacity = 1 - fx(p, .06, .16); intro.style.transform = `translateY(${-30 * fx(p, .06, .16)}px)`;
  const h = oo(fx(p, .58, .72)); cab.style.opacity = h; cab.style.transform = `translateY(${mix(30, 0, h)}px)`;
  veu.style.opacity = fx(p, .5, .7);
}

/* videos tocam so com a secao perto da tela */
let vids = [];
function liga(sim) { vids.forEach(v => { if (sim) { if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); } else v.pause(); }); }
new IntersectionObserver(es => es.forEach(e => liga(e.isIntersecting && !reduz)), { rootMargin: "200px 0px" }).observe(sec);

/* clique nos cartoes de pe abre o player da pagina */
sec.addEventListener("click", e => {
  const t = e.target.closest(".de-pe"); if (!t) return;
  const player = document.getElementById("player"), pv = document.getElementById("pv"); if (!player || !pv) return;
  pv.src = "a/v/" + t.dataset.v + ".mp4"; player.classList.add("on"); pv.play().catch(() => {}); document.getElementById("fechar")?.focus();
});
sec.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.closest(".de-pe")) { e.preventDefault(); e.target.click(); } });

function inicia() {
  monta(); vids = [...parede.querySelectorAll("video")];
  if (reduz || !window.gsap || !window.ScrollTrigger) { ultimo = -1; render(1); return; }
  gsap.registerPlugin(ScrollTrigger);
  render(0);
  const o = { p: 0 };
  gsap.to(o, { p: 1, ease: "none", onUpdate: () => render(o.p),
    scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + innerHeight * (M ? 3.2 : 4), pin: true, scrub: .7, anticipatePin: 1, refreshPriority: 5, invalidateOnRefresh: true } });
  let lw = innerWidth;
  addEventListener("resize", () => { if (Math.abs(innerWidth - lw) < 60) return; lw = innerWidth; monta(); vids = [...parede.querySelectorAll("video")]; ultimo = -1; render(o.p); ScrollTrigger.refresh(); });
  ScrollTrigger.refresh();
}
inicia();
})();
