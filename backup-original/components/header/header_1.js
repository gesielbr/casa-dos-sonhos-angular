/* components/header/header.js — cabeçalho fixo: fica sólido ao rolar; nas páginas de imóvel, sempre sólido (não há hero). */
(() => {
  "use strict";
  const header = document.getElementById("siteHeader");
  if (!header) return;
  const isPropertyPage = document.body.dataset.page === "imovel";

  function syncHeader() {
    const isSolid = isPropertyPage || window.scrollY > 30;
    header.classList.toggle("is-solid", isSolid);
  }
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  // Nas páginas de imóvel, os links #... do header apontam para a home: ../index.html#...
  // Exceção: o CTA "Fale com um especialista" (#contato) vai para #interesse, o formulário da própria página do imóvel.
  if (isPropertyPage) {
    header.querySelectorAll('a[href^="#"]').forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href === "#" || href === "#conteudo") return;
      if (href === "#contato") { link.setAttribute("href", "#interesse"); return; }
      link.setAttribute("href", `../index.html${href}`);
    });
  }
})();
