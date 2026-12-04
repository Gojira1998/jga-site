/* v5: mural de janelas vivas, palco de servicos e capas. Videos em a/p/ */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mob = matchMedia("(max-width: 900px)").matches;
  const temG = !!window.gsap && !!window.ScrollTrigger && !reduz;
  const P = "a/p/";

  /* ---------- toca so o que esta na tela ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && !reduz) { if (!v.getAttribute("src") && v.dataset.src) v.src = v.dataset.src; v.play().catch(() => {}); }
    else v.pause();
  }), { rootMargin: "200px 0px" });
  const viva = (v, k) => { v.addEventListener("loadedmetadata", () => { if (k) v.currentTime = (k * 1.7) % (v.duration || 8); }, { once: true }); io.observe(v); };

  /* ---------- mural ---------- */
  let k = 0;
  $$(".jan").forEach(j => {
    const n = j.dataset.v, vis = j.offsetParent !== null;
    const img = new Image(); img.src = P + n + "-360.jpg"; img.alt = ""; img.decoding = "async"; j.prepend(img);
    if (!vis || (mob && k >= 6)) { k++; return; }
    const v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.dataset.src = P + n + "-360.mp4"; v.poster = img.src;
    j.prepend(v); img.remove(); viva(v, k++);
  });
  const zv = $(".zoom video");
  if (zv && !mob) { zv.dataset.src = P + (mob ? zv.dataset.m : zv.dataset.d) + ".mp4"; zv.poster = P + (mob ? zv.dataset.m : zv.dataset.d.replace("-1280", "-1280")) + ".jpg"; viva(zv, 0); }

  /* ---------- palco de servicos ---------- */
  const V = [
    { v: "site-brasa", dom: "brasaeprato.com.br", tag: "Site", cor: "#FF6A1A" },
    { v: "c-clinica", dom: "clinicalumi.com.br", tag: "Site", cor: "#2E6E8E" },
    { v: "c-pet", dom: "WhatsApp · Pet Nuvem", tag: "Atendimento com IA", cor: "#1E88E5" },
    { v: "c-zapbrasa", dom: "WhatsApp · Brasa & Prato", tag: "Atendimento com IA", cor: "#E8A020" },
    { v: "c-academia", dom: "Reels · Forja Academia", tag: "Vídeo", cor: "#9CC42A" },
    { v: "c-salao", dom: "salaoambar.com.br", tag: "Site e agenda", cor: "#B76E79" },
    { v: "c-loja", dom: "painel · Ateliê Terracota", tag: "Automação", cor: "#C2552B" },
    { v: "c-seguranca", dom: "painel · Norma SST", tag: "Automação", cor: "#F08A00" },
  ];
  if (mob) {
    $$(".p-item").forEach(it => {
      const a = +it.dataset.a, cel = document.createElement("div"); cel.className = "p-cel";
      const v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
      v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      const bt = $$(".p-chips button", it);
      const poe = i => { const b = P + V[i].v + "-540"; v.poster = b + ".jpg"; v.dataset.src = b + ".mp4"; cel.style.setProperty("--cor", V[i].cor);
        bt.forEach(x => x.classList.toggle("on", +x.dataset.i === i)); if (v.getAttribute("src")) { v.src = v.dataset.src; if (!reduz) v.play().catch(() => {}); } };
      poe(a); cel.appendChild(v); it.prepend(cel); io.observe(v);
      bt.forEach(x => x.addEventListener("click", () => poe(+x.dataset.i)));
    });
  }
  const caixa = mob ? null : $(".p-videos"), fita = $(".p-fita"), dom = $(".p-dom"), tag = $(".p-tag"), brilho = $(".p-brilho");
  const vids = mob ? [] : V.map((o, i) => {
    const v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    const base = mob ? o.v + "-540" : (o.d || o.v) + "-1280";
    v.dataset.src = P + base + ".mp4"; v.poster = P + base + ".jpg"; caixa.appendChild(v);
    if (!mob) { const im = new Image(); im.src = P + (o.d || o.v) + "-640.jpg"; im.alt = ""; fita.appendChild(im); }
    return v;
  });
  const fotos = $$("img", fita), itens = $$(".p-item");
  let at = -1, escolha = {};
  function ativar(i, lam) {
    if (i === at) return; const ant = at; at = i; const o = V[i];
    vids.forEach((v, k) => { if (k === i) { v.classList.add("on"); if (!v.getAttribute("src")) v.src = v.dataset.src; v.currentTime = 0; if (!reduz) v.play().catch(() => {}); } else { v.classList.remove("on"); v.pause(); } });
    dom.textContent = o.dom; tag.textContent = o.tag; brilho.style.setProperty("--cor", o.cor);
    fotos.forEach((f, k) => f.classList.toggle("on", k <= i));
    $$(".p-chips button").forEach(b => b.classList.toggle("on", +b.dataset.i === i));
    if (lam !== false && ant >= 0 && temG) gsap.fromTo(".p-lamina", { xPercent: -160, opacity: 1 }, { xPercent: 360, duration: .6, ease: "power2.inOut", onComplete: () => gsap.set(".p-lamina", { opacity: 0 }) });
  }
  if (!mob) $$(".p-chips button").forEach(b => b.addEventListener("click", () => { const it = b.closest(".p-item"); escolha[itens.indexOf(it)] = +b.dataset.i; ativar(+b.dataset.i); }));
  let itemAt = -1;
  function medir() {
    const linha = innerHeight * (mob ? .72 : .5);
    let melhor = 0, dist = 1e9;
    itens.forEach((it, k) => { const r = it.getBoundingClientRect(), c = r.top + r.height / 2, d = Math.abs(c - linha); if (d < dist) { dist = d; melhor = k; } });
    if (melhor !== itemAt) { itens.forEach((it, k) => it.classList.toggle("on", k === melhor)); if (itemAt !== -1) delete escolha[itemAt]; itemAt = melhor; }
    const it = itens[melhor], r = it.getBoundingClientRect(), base = +it.dataset.a;
    const i = melhor in escolha ? escolha[melhor] : base + (r.top + r.height * .55 < linha ? 1 : 0);
    ativar(i);
    if (!mob) { const lr = $(".pal-lista").getBoundingClientRect(); const pr = Math.min(1, Math.max(0, (linha - lr.top) / lr.height)); $(".agulha").style.left = (pr * 100) + "%"; }
  }
  const sec = $(".pal");
  if (!mob) new IntersectionObserver(([e]) => { if (!e.isIntersecting) vids.forEach(v => v.pause()); else if (at >= 0 && !reduz) vids[at].play().catch(() => {}); }).observe(sec);
  let pend = false; if (!mob) addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; medir(); }); } }, { passive: true });
  if (!mob) ativar(0, false), medir();

  /* ---------- capas ---------- */
  const CAP1 = ["site-clinica", "site-academia", "site-pet", "site-salao", "site-imobiliaria", "site-loja", "site-restaurante", "site-seguranca"];
  const CAP2 = ["zap-clinica", "auto-loja", "zap-pet", "auto-seguranca", "zap-restaurante", "auto-clinica", "zap-imobiliaria", "auto-imobiliaria"];
  const enche = (fila, l) => { [...l, ...l].forEach(n => { const im = new Image(); im.src = P + n + "-640.jpg"; im.alt = ""; im.loading = "lazy"; fila.appendChild(im); }); };
  enche($(".capas .ida"), CAP1); enche($(".capas .volta"), CAP2);

  if (!temG) return;
  gsap.registerPlugin(ScrollTrigger);

  /* entrada do topo */
  gsap.from(".abre-txt > *", { y: 22, opacity: 0, duration: .9, stagger: .09, ease: "power3.out", delay: .05 });
  gsap.from(".jan", { y: 140, opacity: 0, scale: .9, duration: 1.2, ease: "power3.out", stagger: { each: .04, from: "center" }, delay: .2 });

  /* rolagem do topo: endireita, colunas em sentidos opostos, janela vira tela cheia */
  const t = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".abre", start: "top top", end: "bottom bottom", scrub: .6 } });
  t.fromTo(".mural", { rotationX: mob ? 14 : 24, rotationZ: mob ? 0 : -7, scale: mob ? 1.15 : 1.28, yPercent: 6 }, { rotationX: 0, rotationZ: 0, scale: 1, yPercent: 0, duration: .6 }, 0);
  t.fromTo(".mural .col:nth-child(odd)", { yPercent: -10 }, { yPercent: 9, duration: 1 }, 0);
  t.fromTo(".mural .col:nth-child(even)", { yPercent: 9 }, { yPercent: -10, duration: 1 }, 0);
  t.to(".abre-txt", { opacity: 0, y: -40, filter: "blur(12px)", duration: .28 }, .2);
  t.to(".abre-veu", { opacity: 0, duration: .28 }, .2);
  t.to(".abre .rolar", { opacity: 0, duration: .1 }, .05);
  if (!mob) {
    t.set(".zoom", { opacity: 1 }, .62);
    t.call(() => { if (zv && zv.readyState) { zv.currentTime = 0; zv.play().catch(() => {}); } }, null, .62);
    t.fromTo(".zoom", { clipPath: "inset(36% 40% 36% 40% round 14px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: .38, ease: "power2.inOut" }, .62);
    t.to(".mural", { scale: 1.45, opacity: .2, filter: "blur(6px)", duration: .38 }, .62);
  } else t.to(".mural", { opacity: .35, filter: "blur(4px)", duration: .35 }, .65);

  /* palco inclina com a rolagem */
  if (!mob) gsap.fromTo(".p-tela", { rotationX: 7 }, { rotationX: -4, ease: "none", scrollTrigger: { trigger: ".pal-grade", start: "top bottom", end: "bottom top", scrub: true } });
  gsap.from(".pal-cab > *", { y: 24, opacity: 0, duration: .9, stagger: .1, ease: "power3.out", scrollTrigger: { trigger: ".pal-cab", start: "top 86%" } });

  /* capas em sentidos opostos */
  gsap.fromTo(".capas .ida", { xPercent: 0 }, { xPercent: -30, ease: "none", scrollTrigger: { trigger: ".capas", start: "top bottom", end: "bottom top", scrub: .5 } });
  gsap.fromTo(".capas .volta", { xPercent: -30 }, { xPercent: 0, ease: "none", scrollTrigger: { trigger: ".capas", start: "top bottom", end: "bottom top", scrub: .5 } });

  /* fotos dos trabalhos aproximam com a rolagem (profundidade) */
  $$(".site .shot img, .canal .thumbs img").forEach(im => gsap.fromTo(im, { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: im, start: "top bottom", end: "bottom top", scrub: true } }));
})();
