/* components/footer/footer.js — rodapé: reescreve os links #... para ../index.html#... nas páginas de imóvel. */
(() => {
  "use strict";
  if (document.body.dataset.page !== "imovel") return;
  document.querySelectorAll(".site-footer a[href^='#']").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href === "#" || href === "#conteudo") return;
    // "Voltar ao topo" fica na própria página do imóvel (vai para o <main>).
    if (link.classList.contains("footer-top")) { link.setAttribute("href", "#conteudo"); return; }
    // "Contato" no rodapé vai para o formulário de visita da própria página do imóvel.
    if (href === "#contato") { link.setAttribute("href", "#interesse"); return; }
    link.setAttribute("href", `../index.html${href}`);
  });
})();
