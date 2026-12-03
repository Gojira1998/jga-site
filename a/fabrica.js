/* fabrica: tudo e funcao do progresso p (0 a 1) da secao presa; rolar pra tras volta o estado */
(function () {
  const sec = document.querySelector(".fab"); if (!sec) return;
  const $ = (s, r = sec) => r.querySelector(s), $$ = (s, r = sec) => [...r.querySelectorAll(s)];
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = x => 1 - Math.pow(1 - x, 3);

  /* ---------- pinos do mapa ---------- */
  const mobF = matchMedia("(max-width: 900px)").matches;
  const NICHOS = [["Clínica", "clinica"], ["Academia", "academia"], ["Pet shop", "pet"], ["Salão", "salao"], ["Imobiliária", "imobiliaria"], ["Loja", "loja"], ["Restaurante", "restaurante"], ["Segurança do trabalho", "seguranca"]];
  const PINOS = NICHOS.map(([n, s], i) => mobF ? { x: i % 2 ? 73 : 27, y: 35 + Math.floor(i / 2) * 21.5, n, s } : { x: 13 + (i % 4) * 24.6, y: i < 4 ? 47 : 95, n, s });
  const caixa = $(".pinos");
  PINOS.forEach((o, i) => {
    const d = document.createElement("div"); d.className = "pino"; d.style.left = o.x + "%"; d.style.top = o.y + "%";
    d.innerHTML = `<div class="card"><div class="cb">${o.n}</div><div class="cv"><video muted loop playsinline preload="none" poster="a/p/site-${o.s}-640.jpg" data-src="a/p/site-${o.s}-384.mp4"></video></div><span class="ok">Página pronta</span></div><span class="pt"></span>`;
    caixa.appendChild(d);
  });
  const vmapa = $$(".pino video");
  new IntersectionObserver(es => es.forEach(e => vmapa.forEach((v, i) => { if (e.isIntersecting && !reduz) { if (!v.getAttribute("src")) { v.src = v.dataset.src; v.addEventListener("loadedmetadata", () => v.currentTime = (i * 1.3) % 8, { once: true }); } v.play().catch(() => {}); } else v.pause(); })), { rootMargin: "100px 0px" }).observe($(".fc-2"));
  const pinos = $$(".pino");
  const ruas = $$(".mapa-ruas path");
  ruas.forEach(r => { const L = r.getTotalLength ? r.getTotalLength() : 1200; r.style.strokeDasharray = L; r.style.strokeDashoffset = L; r._L = L; });

  /* ---------- elementos ---------- */
  const tits = $$(".fab-t"), urlT = $(".url-t"), URL = urlT.textContent;
  const fc1 = $(".fc-1"), fc2 = $(".fc-2"), fc3 = $(".fc-3"), risco = $(".risco");
  const pm = $$(".pg-monta>*");
  const gv = $(".g-v"), mVel = $(".m-vel"), mAbre = $(".m-abre"), mSec = $(".m-sec"), pts = $$(".pontos i"), secs = $$(".secs i"), spark = $(".spark path");
  const mpN = $(".mp-n");
  const dig = $(".ped-dig"), PED = ["Cria uma página de vendas pra minha clínica em Sete Lagoas, com botão pro WhatsApp.", "Cria um site pra minha academia, com aula grátis marcada pelo WhatsApp.", "Cria uma página pro meu pet shop, com banho e tosa agendado pelo WhatsApp.", "Cria uma página pra imobiliária, com visita marcada pelo WhatsApp."][Math.floor(Math.random() * 4)];
  const ger = $(".ped-ger"), pv = $$(".pv-c>*"), pvOk = $(".pv-ok");

  let tituloAt = -1;
  function titulo(i) { if (i === tituloAt) return; tituloAt = i; tits.forEach((t, k) => { t.classList.toggle("on", k === i); t.setAttribute("aria-hidden", k === i ? "false" : "true"); }); }

  const est = { beam: 0, fan: 0 };
  function render(p) {
    /* cena 1: luz + pagina montando + contadores */
    urlT.textContent = URL.slice(0, Math.round(URL.length * seg(p, 0, .07)));
    est.beam = ease(seg(p, .0, .09)); est.fan = ease(seg(p, .08, .24));
    pm.forEach((e, i) => { const a = ease(seg(p, .12 + i * .04, .17 + i * .04)); e.style.opacity = a; e.style.transform = `translateY(${(1 - a) * 16}px)`; e.style.filter = `blur(${(1 - a) * 8}px)`; });
    const c = ease(seg(p, .06, .3));
    mVel.textContent = Math.round(98 * c); gv.style.strokeDashoffset = 113.1 * (1 - .98 * c);
    mAbre.textContent = (1.1 * c).toFixed(1).replace(".", ",") + " s";
    pts.forEach((e, i) => e.classList.toggle("on", i < Math.round(10 * c)));
    const ns = Math.round(6 * ease(seg(p, .1, .3))); mSec.textContent = ns + "/6"; secs.forEach((e, i) => e.classList.toggle("on", i < ns));
    spark.style.strokeDashoffset = 400 * (1 - ease(seg(p, .14, .34)));

    /* troca 1 > 2 e 2 > 3 com o risco laranja */
    const r1 = seg(p, .33, .41), r2 = seg(p, .67, .75);
    const rr = r1 > 0 && r1 < 1 ? r1 : (r2 > 0 && r2 < 1 ? r2 : -1);
    risco.style.opacity = rr < 0 ? 0 : Math.sin(rr * Math.PI);
    risco.style.left = rr < 0 ? "-60%" : (-60 + rr * 180) + "%";
    fc1.style.opacity = 1 - seg(p, .36, .39);
    fc2.style.opacity = seg(p, .36, .39) * (1 - seg(p, .70, .73));
    fc3.style.opacity = seg(p, .70, .73);

    /* cena 2: ruas desenham, pinos caem, paginas nascem */
    const rd = ease(seg(p, .38, .5));
    ruas.forEach((r, i) => r.style.strokeDashoffset = r._L * (1 - clamp(rd * 1.4 - i * .05)));
    let prontas = 0;
    pinos.forEach((d, i) => {
      const a = seg(p, .43 + i * .028, .46 + i * .028), b = seg(p, .445 + i * .028, .485 + i * .028);
      const pt = d.querySelector(".pt"), cd = d.querySelector(".card");
      pt.style.opacity = a; pt.style.transform = `rotate(-45deg) translate(${(1 - ease(a)) * -14}px,${(1 - ease(a)) * 14}px)`;
      cd.style.opacity = ease(b); cd.style.transform = `scale(${b < 1 ? .55 + .45 * ease(b) + Math.sin(b * Math.PI) * .06 : 1})`;
      if (b >= 1) prontas++;
    });
    mpN.textContent = prontas;

    /* cena 3: pedido digitando, gerar, pagina se monta */
    const t = seg(p, .74, .86);
    dig.textContent = PED.slice(0, Math.round(PED.length * t));
    const gerando = p > .87 && p < .955;
    ger.classList.toggle("gerando", gerando);
    ger.textContent = p >= .955 ? "Pronto" : gerando ? "Gerando…" : "Gerar";
    ger.style.transform = p > .865 && p < .875 ? "scale(.94)" : "";
    pv.forEach((e, i) => { const a = ease(seg(p, .88 + i * .014, .9 + i * .014)); e.style.transform = `scaleX(${a})`; e.style.opacity = a; });
    pvOk.style.opacity = seg(p, .95, .97);

    titulo(p < .37 ? 0 : p < .71 ? 1 : 2);
  }

  /* ---------- canvas: feixe, prisma de vidro e leque de luz ---------- */
  const cv = $(".fab-cv"), ctx = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1, vivo = false, t0 = performance.now();
  const po = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), v: .00025 + Math.random() * .0006, r: .5 + Math.random() * 1.4 }));
  function tam() { dpr = Math.min(2, devicePixelRatio || 1); const b = cv.getBoundingClientRect(); W = Math.max(1, b.width * dpr); H = Math.max(1, b.height * dpr); cv.width = W; cv.height = H; }
  const ESPEC = ["255,59,48", "255,122,26", "229,120,27", "255,170,60", "255,214,90", "110,210,120", "70,160,255", "140,100,255"];
  function quadro(now) {
    const t = (now - t0) / 1000, mob = W / dpr < 700;
    ctx.clearRect(0, 0, W, H);
    const cx = W * (mob ? .5 : .7), s = Math.min(W, H) * (mob ? .4 : .48), cy = H * (mob ? .64 : .47);
    const ap = { x: cx, y: cy - s * .55 }, bl = { x: cx - s * .52, y: cy + s * .35 }, br = { x: cx + s * .52, y: cy + s * .35 };
    const hit = { x: cx - s * .08, y: cy - s * .2 }, sai = { x: cx + s * .02, y: cy + s * .35 };
    // fundo: brilho quente atras do prisma
    let g = ctx.createRadialGradient(cx, cy, 0, cx, cy, s * 2.4);
    g.addColorStop(0, `rgba(229,120,27,${.10 + .12 * est.fan})`); g.addColorStop(1, "rgba(229,120,27,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    // feixe branco descendo do alto ate o prisma
    if (est.beam > 0) {
      const x0 = mob ? W * 1.02 : hit.x - s * .12, y0 = mob ? hit.y - s * .9 : 0;
      const xb = x0 + (hit.x - x0) * est.beam, y1 = y0 + (hit.y - y0) * est.beam;
      [[26 * dpr, .05], [9 * dpr, .16], [2.2 * dpr, .95]].forEach(([lw, a]) => {
        ctx.strokeStyle = `rgba(255,248,235,${a * (.9 + .1 * Math.sin(t * 3))})`; ctx.lineWidth = lw; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xb, y1); ctx.stroke();
      });
      if (est.beam >= 1) { g = ctx.createRadialGradient(hit.x, hit.y, 0, hit.x, hit.y, s * .35); g.addColorStop(0, "rgba(255,240,220,.9)"); g.addColorStop(.25, "rgba(255,170,80,.35)"); g.addColorStop(1, "rgba(255,120,30,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(hit.x, hit.y, s * .35, 0, 7); ctx.fill(); }
    }
    // leque de luz saindo por baixo, mais laranja no meio
    if (est.fan > 0) {
      ctx.filter = `blur(${5 * dpr}px)`;
      const ab = est.fan * .78, L = (H - sai.y) + s * .2;
      ESPEC.forEach((c, i) => {
        const k = (i / (ESPEC.length - 1)) - .5, a0 = Math.PI / 2 + k * ab * 2 - ab / ESPEC.length, a1 = a0 + ab * 2 / ESPEC.length + .01;
        const meio = 1 - Math.abs(k) * 1.1, al = (.2 + .3 * meio) * (.85 + .15 * Math.sin(t * 1.7 + i)) * est.fan;
        g = ctx.createLinearGradient(sai.x, sai.y, sai.x, sai.y + L); g.addColorStop(0, `rgba(${c},${al * 1.6})`); g.addColorStop(.5, `rgba(${c},${al})`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sai.x, sai.y);
        ctx.lineTo(sai.x + Math.cos(a0) * L / Math.sin(Math.max(.2, a0)), sai.y + L); ctx.lineTo(sai.x + Math.cos(a1) * L / Math.sin(Math.max(.2, a1)), sai.y + L); ctx.closePath(); ctx.fill();
      });
      ctx.filter = "none";
      // nucleo
      g = ctx.createLinearGradient(sai.x, sai.y, sai.x, H); g.addColorStop(0, `rgba(255,220,170,${.7 * est.fan})`); g.addColorStop(1, "rgba(229,120,27,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 2 * dpr; ctx.beginPath(); ctx.moveTo(sai.x, sai.y); ctx.lineTo(sai.x, H); ctx.stroke();
      // poca de luz no chao
      g = ctx.createRadialGradient(sai.x, H, 0, sai.x, H, s * 1.6); g.addColorStop(0, `rgba(229,120,27,${.35 * est.fan})`); g.addColorStop(1, "rgba(229,120,27,0)"); ctx.fillStyle = g; ctx.fillRect(0, H - s * 1.6, W, s * 1.6);
    }
    // poeira no ar, acende perto da luz
    po.forEach(q => {
      q.y -= q.v; if (q.y < 0) { q.y = 1; q.x = Math.random(); }
      const x = q.x * W, y = q.y * H, dx = Math.abs(x - cx) / (s * 1.4), luz = clamp(1 - dx) * (est.fan * .8 + est.beam * .2);
      if (luz <= .02) return;
      ctx.fillStyle = `rgba(255,220,180,${.55 * luz})`; ctx.beginPath(); ctx.arc(x, y, q.r * dpr, 0, 7); ctx.fill();
    });
    ctx.globalCompositeOperation = "source-over";
    // prisma de vidro
    if (est.beam > .2) {
      const a = clamp((est.beam - .2) / .5);
      ctx.save(); ctx.globalAlpha = a;
      ctx.beginPath(); ctx.moveTo(ap.x, ap.y); ctx.lineTo(br.x, br.y); ctx.lineTo(bl.x, bl.y); ctx.closePath();
      g = ctx.createLinearGradient(bl.x, ap.y, br.x, br.y); g.addColorStop(0, "rgba(255,255,255,.16)"); g.addColorStop(.5, "rgba(255,255,255,.04)"); g.addColorStop(1, "rgba(255,200,150,.12)");
      ctx.fillStyle = g; ctx.fill();
      ctx.globalCompositeOperation = "lighter"; let gh = ctx.createRadialGradient(cx, cy, s * .1, cx, cy, s * .9); gh.addColorStop(0, `rgba(255,170,90,${.18 * est.fan})`); gh.addColorStop(1, "rgba(255,140,40,0)"); ctx.fillStyle = gh; ctx.fill(); ctx.globalCompositeOperation = "source-over";
      ctx.shadowColor = "rgba(255,190,120,.8)"; ctx.shadowBlur = 18 * dpr;
      ctx.strokeStyle = "rgba(255,245,230,.75)"; ctx.lineWidth = 1.4 * dpr; ctx.stroke(); ctx.shadowBlur = 0;
      // face interna (3D) e reflexo
      ctx.beginPath(); ctx.moveTo(ap.x, ap.y); ctx.lineTo(cx + s * .06, cy + s * .35); ctx.strokeStyle = "rgba(255,255,255,.22)"; ctx.lineWidth = 1 * dpr; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ap.x - s * .05, ap.y + s * .12); ctx.lineTo(bl.x + s * .12, bl.y - s * .06); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 2 * dpr; ctx.stroke();
      // luz caminhando dentro do vidro
      if (est.fan > 0) { ctx.globalCompositeOperation = "lighter"; ctx.strokeStyle = `rgba(255,200,140,${.6 * est.fan})`; ctx.lineWidth = 3 * dpr; ctx.beginPath(); ctx.moveTo(hit.x, hit.y); ctx.lineTo(sai.x, sai.y); ctx.stroke(); }
      ctx.restore();
    }
    if (vivo) requestAnimationFrame(quadro);
  }
  tam(); addEventListener("resize", () => { tam(); if (!vivo) quadro(performance.now()); });
  new IntersectionObserver(es => es.forEach(e => { const v = e.isIntersecting && !reduz; if (v && !vivo) { vivo = true; requestAnimationFrame(quadro); } else if (!v) vivo = false; })).observe(sec);

  if (reduz || !window.gsap || !window.ScrollTrigger) { render(1); est.beam = 1; est.fan = 1; quadro(performance.now()); return; }
  const o = { p: 0 };
  gsap.to(o, { p: 1, ease: "none", onUpdate: () => render(o.p), scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: .6 } });
  render(0);
})();
