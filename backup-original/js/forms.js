/* js/forms.js — comportamento compartilhado dos formulários de lead (Contato + Interesse).
   Antes duplicado dentro de js/script.js. Agora: contato.js e interesse.js chamam initLeadForms(). */
(() => {
  "use strict";

  function showFormSuccess(form) {
    const success = document.createElement("div");
    success.className = "lead-success";
    success.setAttribute("role", "status");
    success.setAttribute("aria-live", "polite");
    success.innerHTML = `
      <span class="success-icon" aria-hidden="true">✓</span>
      <p class="eyebrow">Mensagem recebida</p>
      <h3>Obrigado pela confiança.</h3>
      <p class="success-copy">Esta é uma demonstração local. Nenhum dado foi enviado ou armazenado.</p>
      <button class="success-reset" type="button">Enviar outra mensagem</button>`;

    const propertyField = form.querySelector('input[name="property"]');
    if (propertyField && propertyField.value) {
      const copy = success.querySelector(".success-copy");
      copy.textContent = `Esta é uma demonstração local sobre ${propertyField.value}. Nenhum dado foi enviado ou armazenado.`;
    }

    form.hidden = true;
    form.insertAdjacentElement("afterend", success);

    const successHeading = success.querySelector("h3");
    if (successHeading) {
      successHeading.setAttribute("tabindex", "-1");
      successHeading.focus({ preventScroll: true });
    }

    const resetButton = success.querySelector(".success-reset");
    resetButton.addEventListener("click", () => {
      success.remove();
      form.hidden = false;
      form.reset();
      form.classList.remove("was-validated");
      const firstField = form.querySelector('input:not([type="hidden"]), select');
      if (firstField) firstField.focus();
    });
  }

  // Idempotente: pode ser chamado por contato.js, interesse.js e pelo loader sem duplicar listeners.
  function initLeadForms(scope) {
    const root = scope || document;
    root.querySelectorAll(".lead-form").forEach((form) => {
      if (form.dataset.leadInit === "1") return;
      form.dataset.leadInit = "1";
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!form.checkValidity()) {
          form.classList.add("was-validated");
          const firstInvalid = form.querySelector(":invalid");
          if (firstInvalid) firstInvalid.focus();
          return;
        }
        showFormSuccess(form);
      });
    });
  }

  window.CasaDosSonhos = window.CasaDosSonhos || {};
  window.CasaDosSonhos.initLeadForms = initLeadForms;
  window.CasaDosSonhos.showFormSuccess = showFormSuccess;
})();
