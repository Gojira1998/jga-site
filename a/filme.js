/* filme: a rolagem anda pelo video inteiro; o texto troca em cada quadro-chave */
(function () {
  const sec = document.querySelector(".filme"); if (!sec) return;
  const v = sec.querySelector(".filme-v"), fts = [...sec.querySelectorAll(".ft")], n = sec.querySelector(".fp-n"), barra = sec.querySelector(".fp-barra i");
  const N = fts.length, mob = matchMedia("(max-width: 900px)").matches;
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  v.src = mob ? "a/cine/filme/filme-mob.mp4" : "a/cine/filme/filme-web.mp4";
  let at = 0;
  function cena(i) {
    if (i === at) return; at = i;
    fts.forEach((f, k) => { f.classList.toggle("on", k === i); f.setAttribute("aria-hidden", k === i ? "false" : "true"); });
    n.textContent = String(i + 1).padStart(2, "0");
  }
  fts.forEach((f, k) => k && f.setAttribute("aria-hidden", "true"));
  if (reduz || !window.gsap || !window.ScrollTrigger) { v.loop = true; v.play().catch(() => {}); return; }
  const o = { t: 0 };
  const monta = () => {
    const D = v.duration || 30;
    gsap.to(o, {
      t: D - .04, ease: "none",
      scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: .5 },
      onUpdate: () => {
        if (Math.abs(v.currentTime - o.t) > .015) v.currentTime = o.t;
        const p = o.t / D; barra.style.transform = `scaleX(${p})`;
        cena(Math.min(N - 1, Math.round(p * (N - 1))));
      }
    });
  };
  v.readyState >= 1 ? monta() : v.addEventListener("loadedmetadata", monta, { once: true });
})();
