/* components/selecionados/selecionados.js — animação de entrada dos cards (.reveal). */
(() => {
  "use strict";
  const reduceMotion = (window.CasaDosSonhos && window.CasaDosSonhos.reduceMotion) || window.matchMedia("(prefers-reduced-motion: reduce)");
  const revealItems = document.querySelectorAll("#selecionados .reveal, .property-grid .reveal");
  if (!revealItems.length) return;
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -38px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();
