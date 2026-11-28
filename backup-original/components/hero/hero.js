/* components/hero/hero.js — slider do hero (nomes/locais + troca de foto + swipe). */
(() => {
  "use strict";
  const data = window.CasaDosSonhos || {};
  const properties = data.properties || {};
  const heroSlides = data.heroSlides || [];
  if (!heroSlides.length) return;

  const heroImages = Array.from(document.querySelectorAll(".hero-img"));
  if (!heroImages.length) return;
  const heroCurrent = document.getElementById("heroCurrent");
  const heroProgress = heroCurrent ? heroCurrent.closest(".hero-progress") : null;
  const heroName = document.getElementById("heroName");
  const heroPlace = document.getElementById("heroPlace");
  const heroPrev = document.getElementById("heroPrev");
  const heroNext = document.getElementById("heroNext");
  let heroIndex = 0;

  function showHeroSlide(nextIndex) {
    heroIndex = (nextIndex + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[heroIndex];
    const property = properties[slide.id];
    if (!property) return;
    heroImages.forEach((image, index) => image.classList.toggle("is-active", index === heroIndex));
    if (heroCurrent) heroCurrent.textContent = String(heroIndex + 1).padStart(2, "0");
    if (heroName) heroName.textContent = property.name;
    if (heroPlace) heroPlace.textContent = property.shortLocation;
    if (heroProgress) heroProgress.setAttribute("aria-label", `Imóvel ${heroIndex + 1} de ${heroSlides.length}: ${property.name}, ${property.shortLocation}`);
  }

  showHeroSlide(0);
  heroPrev?.addEventListener("click", () => showHeroSlide(heroIndex - 1));
  heroNext?.addEventListener("click", () => showHeroSlide(heroIndex + 1));

  const hero = document.querySelector(".hero");
  let touchStartX = null;
  hero?.addEventListener("touchstart", (event) => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
  hero?.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 55) showHeroSlide(heroIndex + (distance < 0 ? 1 : -1));
    touchStartX = null;
  }, { passive: true });
})();
