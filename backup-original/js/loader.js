/* js/loader.js — carrega os componentes (HTML + CSS + JS) nos placeholders [data-component].
   Como incluir um componente numa página:
     <div data-component="header"
          data-include="components/header/header.html"
          data-css="components/header/header.css"
          data-js="components/header/header.js"></div>
   O loader resolve a base (./ na raiz, ../ em /imoveis/) e:
   1) faz fetch do HTML, 2) reescreve ../../img/ para <base>img/ (o HTML do componente é escrito
      relativo ao arquivo do componente; ao ser injetado na página, o caminho tem que ser relativo à página),
   3) injeta o HTML, 4) carrega o CSS (sem duplicar), 5) carrega o JS do componente.
   Ordem: placeholders na ordem do DOM, um por vez, para o JS de cada componente rodar com o HTML já injetado.
   Sem SPA: NÃO há mais roteamento #imovel/... — imóveis são páginas reais em /imoveis/.
   Para rodar local, use um servidor (ex.: npx serve .) — fetch não funciona abrindo o arquivo com file://. */
(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function getBasePath() {
    return window.location.pathname.includes("/imoveis/") ? "../" : "./";
  }

  // --- Toast global (usado pelo compartilhar do imóvel) ---
  let toastTimer = null;
  function showToast(message) {
    const toastEl = document.getElementById("appToast");
    if (!toastEl) return;
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add("show");
    toastTimer = window.setTimeout(() => toastEl.classList.remove("show"), 3400);
  }
  window.CasaDosSonhos = window.CasaDosSonhos || {};
  window.CasaDosSonhos.showToast = showToast;
  window.CasaDosSonhos.reduceMotion = reduceMotion;

  // --- Menu mobile global (o botão fica no header, o menu é o componente navbar) ---
  function closeMobileMenu() {
    const menu = document.getElementById("mobileMenu");
    if (menu && window.bootstrap && window.bootstrap.Offcanvas) {
      const instance = window.bootstrap.Offcanvas.getInstance(menu);
      if (instance) instance.hide();
    }
  }
  window.CasaDosSonhos.closeMobileMenu = closeMobileMenu;

  function loadCSS(href) {
    return new Promise((resolve) => {
      if (document.querySelector(`link[href="${href}"]`)) return resolve();
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.onload = resolve;
      link.onerror = resolve;
      document.head.appendChild(link);
    });
  }

  function loadJS(src) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = resolve;
      document.body.appendChild(script);
    });
  }

  async function loadComponent(placeholder, base) {
    const include = placeholder.dataset.include;
    const css = placeholder.dataset.css;
    const js = placeholder.dataset.js;
    if (!include) return;
    try {
      const response = await fetch(base + include);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      let html = await response.text();
      // Reescreve caminhos de imagem do componente (relativos ao arquivo do componente)
      // para caminhos relativos à página que o carrega.
      html = html.split("../../img/").join(`${base}img/`);
      placeholder.innerHTML = html;
    } catch (error) {
      placeholder.innerHTML =
        `<p class="container py-4 text-muted-brand">Não foi possível carregar o componente <code>${placeholder.dataset.component || include}</code>. Rode com um servidor local (ex.: <code>npx serve .</code>) em vez de abrir o arquivo direto.</p>`;
      console.error("[loader] falha ao carregar", include, error);
      return;
    }
    if (css) await loadCSS(base + css);
    if (js) await loadJS(base + js);
  }

  async function init() {
    const base = getBasePath();
    const placeholders = Array.from(document.querySelectorAll("[data-component]"));
    for (const placeholder of placeholders) {
      await loadComponent(placeholder, base);
    }
    // Formulários que chegaram via componentes (Contato/Interesse) — init idempotente.
    if (window.CasaDosSonhos.initLeadForms) window.CasaDosSonhos.initLeadForms(document);
    document.dispatchEvent(new CustomEvent("components:loaded"));
  }

  // [data-preset]: botões "Quero comprar/vender/conhecer" pré-selecionam o <select> do formulário da página.
  // Antes o código procurava o form dentro de #view-home/#view-property (SPA); agora há 1 formulário por página.
  document.addEventListener("click", (event) => {
    const presetTrigger = event.target.closest("[data-preset]");
    if (!presetTrigger) return;
    const select = document.querySelector('select[name="interest"]');
    if (select && presetTrigger.dataset.preset) select.value = presetTrigger.dataset.preset;
  });

  // Pular para o conteúdo (link de acessibilidade do shell).
  document.addEventListener("click", (event) => {
    const anchor = event.target.closest('a[href="#conteudo"]');
    if (!anchor) return;
    event.preventDefault();
    const mainContent = document.getElementById("conteudo");
    if (mainContent) mainContent.focus({ preventScroll: true });
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
