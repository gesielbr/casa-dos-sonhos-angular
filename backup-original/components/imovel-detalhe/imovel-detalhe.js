/* components/imovel-detalhe/imovel-detalhe.js — galeria + compartilhar da página do imóvel.
   O conteúdo (título, preço, textos) já está no HTML da página (SEO); aqui só a galeria usa
   js/properties-data.js (photos[] do imóvel em <body data-property="...">). */
(() => {
  "use strict";
  const data = window.CasaDosSonhos || {};
  const properties = data.properties || {};
  const slug = document.body.dataset.property;
  const property = properties[slug];
  if (!property) return;

  const showToast = data.showToast || (() => {});
  const reduceMotion = data.reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Galeria */
  const galleryImage = document.getElementById("galleryImage");
  const galleryCounter = document.getElementById("galleryCounter");
  const galleryCaption = document.getElementById("galleryCaption");
  const thumbsDesktop = document.getElementById("galleryThumbsDesktop");
  const thumbsMobile = document.getElementById("galleryThumbsMobile");
  const galleryPrev = document.getElementById("galleryPrev");
  const galleryNext = document.getElementById("galleryNext");
  const galleryMain = document.getElementById("galleryMain");
  let galleryPhotos = property.photos || [];
  let galleryIndex = 0;
  let galleryRequest = 0;

  function renderGalleryThumbs() {
    if (!thumbsDesktop || !thumbsMobile) return;
    const markup = galleryPhotos.map((photo, index) => {
      const image = data.imgUrl(photo.image, 420, 315);
      return `<button type="button" class="gallery-thumb${index === galleryIndex ? " is-active" : ""}" data-gallery-index="${index}" aria-label="Ver foto ${index + 1}: ${photo.label}" aria-pressed="${index === galleryIndex}"><img src="${image}" alt="" width="420" height="315" loading="lazy"></button>`;
    }).join("");
    thumbsDesktop.innerHTML = markup;
    thumbsMobile.innerHTML = markup;
  }

  function updateGallerySelection() {
    document.querySelectorAll("[data-gallery-index]").forEach((thumb) => {
      const selected = Number(thumb.dataset.galleryIndex) === galleryIndex;
      thumb.classList.toggle("is-active", selected);
      thumb.setAttribute("aria-pressed", String(selected));
    });
  }

  function showGalleryPhoto(nextIndex) {
    if (!galleryPhotos.length || !galleryImage) return;
    galleryIndex = (nextIndex + galleryPhotos.length) % galleryPhotos.length;
    const photo = galleryPhotos[galleryIndex];
    const source = data.imgUrl(photo.image, 1600, 1000);
    const request = ++galleryRequest;
    if (galleryCounter) galleryCounter.textContent = `${String(galleryIndex + 1).padStart(2, "0")} / ${String(galleryPhotos.length).padStart(2, "0")}`;
    if (galleryCaption) galleryCaption.textContent = photo.label;
    galleryImage.classList.add("is-updating");
    updateGallerySelection();
    const preload = new window.Image();
    preload.onload = () => {
      if (request !== galleryRequest) return;
      galleryImage.src = source; galleryImage.alt = photo.alt; galleryImage.classList.remove("is-updating");
    };
    preload.onerror = () => {
      if (request !== galleryRequest) return;
      galleryImage.src = source; galleryImage.alt = photo.alt; galleryImage.classList.remove("is-updating");
    };
    preload.src = source;
  }

  [thumbsDesktop, thumbsMobile].forEach((container) => {
    container?.addEventListener("click", (event) => {
      const thumb = event.target.closest("[data-gallery-index]");
      if (thumb) showGalleryPhoto(Number(thumb.dataset.galleryIndex));
    });
  });
  galleryPrev?.addEventListener("click", () => showGalleryPhoto(galleryIndex - 1));
  galleryNext?.addEventListener("click", () => showGalleryPhoto(galleryIndex + 1));
  galleryMain?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); showGalleryPhoto(galleryIndex + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); showGalleryPhoto(galleryIndex - 1); }
  });

  renderGalleryThumbs();
  showGalleryPhoto(0);

  /* Compartilhar */
  const shareButton = document.getElementById("shareButton");
  const shareLabel = document.getElementById("shareLabel");
  async function shareProperty() {
    const url = window.location.href;
    const shareData = { title: document.title, text: `Conheça a ${property.name} na Casa dos Sonhos.`, url };
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share(shareData); return; } catch (error) { if (error && error.name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link do imóvel copiado.");
      if (shareLabel) {
        shareLabel.textContent = "Link copiado";
        window.setTimeout(() => { if (shareLabel) shareLabel.textContent = "Compartilhar"; }, 2200);
      }
    } catch (error) {
      const helper = document.createElement("textarea");
      helper.value = url; helper.setAttribute("readonly", ""); helper.style.position = "fixed"; helper.style.opacity = "0";
      document.body.appendChild(helper); helper.select();
      try { document.execCommand("copy"); showToast("Link do imóvel copiado."); }
      catch (fallbackError) { showToast("Copie o endereço da página para compartilhar."); }
      helper.remove();
    }
  }
  shareButton?.addEventListener("click", shareProperty);
})();
