/* v6: efeitos da pagina de venda de referencia aplicados na JGA (valores do venda.js original) */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = v => Math.round(v).toLocaleString("pt-BR");
  const WA = "https://wa.me/5531998234864?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20JGA%20e%20quero%20uma%20proposta.";
  document.documentElement.classList.add("js6");

  /* ---------- brasas: faiscas que sobem atras da oferta e do fechamento ---------- */
  $$(".brasas").forEach(b => {
    if (calmo) return;
    const n = innerWidth < 900 ? 14 : 26;
    for (let i = 0; i < n; i++) {
      const e = document.createElement("i");
      e.style.cssText = `--x:${Math.random() * 100}%;--s:${3 + Math.random() * 5}px;--t:${5 + Math.random() * 4}s;--d:${-Math.random() * 9}s;--dx:${Math.round(Math.random() * 140 - 70)}px`;
      b.appendChild(e);
    }
  });

  /* ---------- barra esperta: aparece depois do topo e some quando outro botao esta na tela ---------- */
  const barra = $("#barra");
  if (barra && "IntersectionObserver" in window) {
    let passou = false; const vistos = new Set();
    const pinta = () => barra.classList.toggle("on", passou && vistos.size === 0);
    new IntersectionObserver(([e]) => { passou = !e.isIntersecting && e.boundingClientRect.top < 0; pinta(); }).observe($(".abre"));
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target)); pinta(); });
    $$("[data-cta]").forEach(el => io.observe(el));
  }

  /* ---------- chat "Tem duvida?": respostas na hora, tiradas das perguntas frequentes ---------- */
  const R = [
    [/pre[cç]o|cust|valor|quanto|caro|barat|investiment/i, "Cada proposta é montada sob medida, por isso não tem pacote com preço fixo. Você conta o que precisa e recebe escopo, prazo e investimento por escrito, antes de pagar qualquer coisa."],
    [/prazo|demora|tempo|quando|dias|semana/i, "Uma peça pontual sai em poucos dias. Um site institucional simples fica pronto em 1 a 2 semanas. Atendimento com IA e automações variam com o tamanho, e o prazo exato vem na proposta."],
    [/pag|parcel|pix|cart[aã]o|metade|50/i, "Em projeto pontual é 50% no início e 50% na entrega, quando você aprovar. Serviços que rodam todo mês, como atendimento com IA e conteúdo, são mensais. Tudo por escrito."],
    [/dono|dom[ií]nio|nome|propriet|acesso/i, "Você é o dono. Site, domínio e hospedagem ficam no seu nome, e você recebe o acesso completo."],
    [/whats|ia|rob[oô]|atendiment|responde/i, "O atendimento com IA responde seus clientes no WhatsApp a qualquer hora: tira dúvida, passa preço, marca horário e te avisa quando precisa de você. Ele aprende com as respostas da sua empresa."],
    [/v[ií]deo|reel|post|instagram|conte[uú]do|estilo/i, "A JGA faz vídeos, reels e posts no estilo da sua marca. Na página tem 51 estilos de animação e 32 de ilustração pra você escolher. Você aprova tudo antes de ir pro ar."],
    [/site|p[aá]gina|landing|loja/i, "Fazemos site institucional, página de venda e catálogo, com botão de WhatsApp em todas as páginas. Se você já tem site, a gente ajusta o que existe ou troca só o que não funciona."],
    [/cidade|atende|longe|sete lagoas|onde|brasil|fora/i, "A JGA fica em Sete Lagoas (MG) e atende empresas de todo o Brasil, com a conversa toda pelo WhatsApp."],
    [/tecnolog|dif[ií]cil|entender|aprender|mexer/i, "Não precisa entender de tecnologia. Você explica o que precisa e recebe pronto pra usar. Se quiser aprender a mexer depois, tem mentoria."],
    [/nicho|ramo|segmento|minha empresa|serve pra/i, "Funciona pra qualquer empresa que atende cliente: clínica, academia, pet shop, salão, imobiliária, loja, restaurante, oficina, escola. Role a página e veja cada serviço rodando num nicho diferente."],
  ];
  const ola = "Oi! Ficou alguma dúvida sobre os serviços da JGA? Pode perguntar aqui.";
  const sug = ["Quanto custa?", "Quanto tempo demora?", "Como funciona o pagamento?", "Serve pro meu ramo?"];
  const bt = document.createElement("button");
  bt.type = "button"; bt.className = "cs-bt"; bt.setAttribute("aria-label", "Tirar uma dúvida");
  bt.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span>Tem dúvida?</span>';
  const pn = document.createElement("div");
  pn.className = "cs-pn"; pn.setAttribute("role", "dialog"); pn.setAttribute("aria-label", "Dúvidas sobre a JGA");
  pn.innerHTML = `<div class="cs-topo"><div><b>Dúvidas sobre a JGA</b><small>Respostas automáticas, na hora</small></div><button type="button" class="cs-x" aria-label="Fechar">×</button></div>
<div class="cs-msgs" aria-live="polite"></div><div class="cs-sug"></div>
<form class="cs-form"><label for="cs-txt" style="position:absolute;left:-9999px">Sua dúvida</label><input id="cs-txt" maxlength="300" autocomplete="off" placeholder="Escreva sua dúvida"><button type="submit">Enviar</button></form>
<p class="cs-pe">Prefere falar com gente? <a href="${WA}" target="_blank" rel="noopener">Chamar no WhatsApp</a></p>`;
  document.body.append(bt, pn);
  const caixa = $(".cs-msgs", pn), campo = $("input", pn), sugs = $(".cs-sug", pn);
  const balao = (de, t) => { const d = document.createElement("div"); d.className = "cs-m " + de; d.textContent = t; caixa.appendChild(d); caixa.scrollTop = caixa.scrollHeight; return d; };
  const responder = t => {
    balao("pessoa", t); sugs.innerHTML = "";
    const dig = document.createElement("div"); dig.className = "cs-dig"; dig.textContent = "Escrevendo…"; caixa.appendChild(dig); caixa.scrollTop = caixa.scrollHeight;
    setTimeout(() => {
      dig.remove();
      const r = R.find(([re]) => re.test(t));
      balao("nos", r ? r[1] : "Essa é melhor responder com calma. Chama no WhatsApp que a gente te responde por lá.");
      const d = balao("nos", ""); d.append("Quer a proposta? "); const a = document.createElement("a"); a.href = WA; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Pedir no WhatsApp"; d.appendChild(a);
    }, 700 + Math.random() * 500);
  };
  let aberto = false;
  bt.addEventListener("click", () => {
    pn.classList.add("aberto"); bt.style.display = "none";
    if (!aberto) { aberto = true; balao("nos", ola); sug.forEach(s => { const b = document.createElement("button"); b.type = "button"; b.textContent = s; b.onclick = () => responder(s); sugs.appendChild(b); }); }
    setTimeout(() => campo.focus(), 50);
  });
  $(".cs-x", pn).addEventListener("click", () => { pn.classList.remove("aberto"); bt.style.display = ""; });
  $("form", pn).addEventListener("submit", e => { e.preventDefault(); const t = campo.value.trim(); if (!t) return; campo.value = ""; responder(t); });
  addEventListener("keydown", e => { if (e.key === "Escape" && pn.classList.contains("aberto")) $(".cs-x", pn).click(); });

  /* ---------- movimento ---------- */
  const G = window.gsap, ST = window.ScrollTrigger;
  if (!G || !ST || calmo) {
    $$("[data-virada]").forEach(v => v.classList.add("ligado"));
    $$("[data-aprovar]").forEach(a => a.classList.add("feito"));
    $$("[data-fone]").forEach(f => f.classList.add("curtido"));
    $$("[data-conta6]").forEach(el => el.textContent = fmt(+el.dataset.conta6));
    return;
  }
  G.registerPlugin(ST);
  const em = (el, extra = {}) => ({ trigger: el, start: "top 86%", once: true, ...extra });

  /* titulos das secoes novas */
  $$(".v6-cab > *").forEach(el => G.from(el, { y: 24, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: em(el) }));

  /* o que aparece em lote */
  const soltos = $$("[data-revelar]");
  G.set(soltos, { y: 36, opacity: 0 });
  ST.batch(soltos, { start: "top 90%", once: true, onEnter: els => G.to(els, { y: 0, opacity: 1, stagger: .08, duration: .8, ease: "power3.out", overwrite: true }) });
  $$(".inclui li, .faq details").forEach(el => G.from(el, { y: 10, opacity: 0, duration: .6, ease: "power2.out", scrollTrigger: em(el, { start: "top 94%" }) }));

  /* contadores */
  $$("[data-conta6]").forEach(el => { const o = { v: 0 }; el.textContent = "0"; G.to(o, { v: +el.dataset.conta6, duration: 1.6, ease: "power2.out", onUpdate: () => el.textContent = fmt(o.v), scrollTrigger: em(el, { start: "top 92%" }) }); });

  /* antes e depois: cartoes sobem, chave liga, notificacoes chegam */
  const vir = $(".vir");
  if (vir) {
    const [antes, depois] = $$(".vir-card", vir), chave = $("[data-virada]", vir);
    G.from(antes, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: em(antes, { start: "top 88%" }) });
    G.from($$(".chip", antes), { y: 10, opacity: 0, stagger: .18, duration: .6, ease: "power3.out", scrollTrigger: em(antes, { start: "top 60%" }) });
    G.fromTo($(".vir-fotos", antes), { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger: { trigger: antes, start: "top bottom", end: "bottom top", scrub: true } });
    G.from(chave, { opacity: 0, duration: .7, ease: "power2.out", scrollTrigger: em(chave, { start: "top 80%", onEnter: () => setTimeout(() => chave.classList.add("ligado"), 450) }) });
    G.from(depois, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: em(depois, { start: "top 88%" }) });
    G.from($$(".nt", depois), { y: -14, opacity: 0, stagger: .3, duration: .7, ease: "power3.out", scrollTrigger: em(depois, { start: "top 55%" }) });
    G.fromTo($(".vir-fotos", depois), { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger: { trigger: depois, start: "top bottom", end: "bottom top", scrub: true } });
  }

  /* simulacao: conversa, site em camadas e post, um depois do outro */
  const sim = $("[data-sim]");
  if (sim) {
    const janela = $(".sim-janela", sim), arte = $("[data-arte]", sim), fone = $("[data-fone]", sim);
    const passos = $$("[data-passo]", sim), barras = $$(".sj-agenda i u", sim), notas = $$(".sj-agenda em[data-n]", sim);
    const aprovar = $("[data-aprovar]", sim), camadas = arte ? $$(".camada", arte) : [], final = arte ? $(".arte-final", arte) : null;
    const curt = fone ? $(".ig-curt b", fone) : null, coments = fone ? $$("[data-coment]", fone) : [], dm = fone ? $(".sf-dm", fone) : null;
    G.set(passos, { opacity: 0, y: 14 }); G.set(barras, { width: 0 }); notas.forEach(n => n.textContent = "0");
    if (arte) { G.set(arte, { rotationX: 56, rotationZ: -34, scale: .86 }); G.set(camadas, { opacity: 0, z: 140 }); G.set(final, { opacity: 0 }); }
    G.set(coments, { opacity: 0, y: 10 }); if (dm) G.set(dm, { opacity: 0, y: -30 }); if (curt) curt.textContent = "0";

    const chat = G.timeline({ paused: true, defaults: { ease: "power3.out", duration: .45 } });
    passos.forEach((p, i) => {
      chat.to(p, { opacity: 1, y: 0 }, i ? "+=.45" : 0);
      if (p.classList.contains("sj-agenda")) {
        chat.to(barras, { width: (k, el) => el.parentElement.style.getPropertyValue("--calor") || "50%", duration: 1, stagger: .12, ease: "power2.out" }, "<.1");
        notas.forEach((n, k) => { const o = { v: 0 }; chat.to(o, { v: +n.dataset.n || 0, duration: 1, ease: "power2.out", onUpdate: () => n.textContent = fmt(o.v) + "%" }, `<${k ? .12 : 0}`); });
      }
    });
    if (aprovar) chat.add(() => aprovar.classList.add("feito"), "+=.7");

    const montar = G.timeline({ paused: true });
    if (arte) montar.to(camadas, { opacity: 1, z: i => i * 34, stagger: .28, duration: .55, ease: "power3.out" })
      .to(arte, { rotationX: 0, rotationZ: 0, scale: 1, duration: 1, ease: "power3.inOut" }, "+=.35")
      .to(camadas, { z: 0, duration: 1, ease: "power3.inOut" }, "<")
      .to(final, { opacity: 1, duration: .5 }, "-=.35");

    const post = G.timeline({ paused: true });
    if (fone) {
      post.add(() => fone.classList.add("curtido"));
      if (curt) { const o = { v: 0 }; post.to(o, { v: +curt.dataset.n || 1284, duration: 2.2, ease: "power2.out", onUpdate: () => curt.textContent = fmt(o.v) }, 0); }
      post.to(coments, { opacity: 1, y: 0, stagger: .4, duration: .4, ease: "power2.out" }, .3);
      if (dm) post.to(dm, { opacity: 1, y: 0, duration: .6, ease: "power3.out" }, "-=.2");
    }
    const etapas = [[janela, chat], [arte, montar], [fone, post]].filter(([el]) => el && el.offsetParent !== null);
    const vistos = new Set(), feitos = new Set();
    const tentar = () => etapas.forEach(([, tl], i) => { if (tl.isActive() || tl.progress() > 0) return; if (vistos.has(i) && (i === 0 || feitos.has(i - 1))) tl.play(); });
    etapas.forEach(([el, tl], i) => {
      tl.eventCallback("onComplete", () => { feitos.add(i); tentar(); });
      ST.create({ trigger: el, start: "top 78%", once: true, onEnter: () => { vistos.add(i); tentar(); } });
      if (el !== arte) G.from(el, { y: 50, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: em(el, { start: "top 92%" }) });
    });
  }

  /* oferta sobe; garantia vem atras */
  const of = $(".oferta");
  if (of) { G.from(of, { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: em(of, { start: "top 92%" }) }); G.from(".garantia", { y: 40, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: em(".garantia", { start: "top 94%" }) }); }

  /* fechamento: "8h da manha" sai do escuro pro laranja com halo */
  const fg = $(".fim-grande");
  if (fg) {
    G.fromTo(fg, { opacity: .12, y: 40, filter: "brightness(.25) drop-shadow(0 10px 40px rgba(229,120,27,0))" }, { opacity: 1, y: 0, filter: "brightness(1) drop-shadow(0 10px 40px rgba(229,120,27,.55))", duration: 1.6, ease: "power2.out", scrollTrigger: em(fg, { start: "top 86%" }) });
    G.from(".fim-pre", { y: 20, opacity: 0, duration: .8, ease: "power3.out", scrollTrigger: em(fg, { start: "top 92%" }) });
    G.from([".fim h2", ".fim .lead", ".fim .acoes"], { y: 24, opacity: 0, duration: .9, stagger: .12, ease: "power3.out", delay: .5, scrollTrigger: em(fg, { start: "top 86%" }) });
  }

  /* versao B: a simulacao abre como um cartao */
  G.fromTo("[data-sim]", { clipPath: "inset(9% 7% 0% 7% round 48px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: "[data-sim]", start: "top bottom", end: "top top", scrub: .5 } });
  /* versao B: "pra quem e" e "pra quem nao e" chegam pelos lados */
  G.fromTo(".lista.sim", { xPercent: -12, rotation: -3, opacity: 0 }, { xPercent: 0, rotation: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".quem", start: "top 95%", end: "top 55%", scrub: .4 } });
  G.fromTo(".lista.nao", { xPercent: 12, rotation: 3, opacity: 0 }, { xPercent: 0, rotation: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: ".quem", start: "top 95%", end: "top 55%", scrub: .4 } });
  /* versao B: foto do autor com parallax */
  G.fromTo(".foto img", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".autor", start: "top bottom", end: "bottom top", scrub: true } });
  /* versao B: "8h da manha" aperta enquanto chega */
  if (fg) G.fromTo(fg, { letterSpacing: ".04em", scale: .9 }, { letterSpacing: "-.055em", scale: 1, ease: "none", scrollTrigger: { trigger: fg, start: "top bottom", end: "top 40%", scrub: .5 } });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ST.refresh());
})();
