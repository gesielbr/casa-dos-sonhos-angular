/* components/footer/footer.js — rodapé: reescreve os links #... para ../index.html#... nas páginas de imóvel. */
(() => {
  "use strict";
  if (document.body.dataset.page !== "imovel") return;
  document.querySelectorAll(".site-footer a[href^='#']").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href === "#" || href === "#conteudo") return;
    link.setAttribute("href", `../index.html${href}`);
  });
})();
