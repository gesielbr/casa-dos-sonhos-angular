/* components/navbar/navbar.js — menu mobile (offcanvas). Fecha o menu ao clicar em um link. */
(() => {
  "use strict";
  const menu = document.getElementById("mobileMenu");
  if (!menu) return;
  const close = window.CasaDosSonhos && window.CasaDosSonhos.closeMobileMenu;

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => { if (close) close(); });
  });

  // Nas páginas de imóvel, os links #... apontam para a home: ../index.html#...
  // Exceção: o CTA "Começar uma conversa" / "Fale com um especialista" vai para #interesse da própria página do imóvel.
  if (document.body.dataset.page === "imovel") {
    menu.querySelectorAll('a[href^="#"]').forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href === "#" || href === "#conteudo") return;
      if (href === "#contato") { link.setAttribute("href", "#interesse"); return; }
      link.setAttribute("href", `../index.html${href}`);
    });
  }
})();
