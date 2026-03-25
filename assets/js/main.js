const forms = document.querySelectorAll("[data-lead-form]");

forms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const requiredFields = form.querySelectorAll("[required]");
    const errorNode = form.querySelector("[data-form-error]");
    const successNode = form.querySelector("[data-form-success]");
    let firstMissing = null;

    requiredFields.forEach((field) => {
      if (!field.value.trim() && !firstMissing) {
        firstMissing = field;
      }
    });

    if (firstMissing) {
      if (errorNode) {
        errorNode.textContent = "Please complete all required fields.";
      }
      if (successNode) {
        successNode.textContent = "";
      }
      firstMissing.focus();
      return;
    }

    if (errorNode) {
      errorNode.textContent = "";
    }

    if (successNode) {
      successNode.textContent =
        "Thanks! Our team will contact you shortly to continue your quote.";
    }

    // Lightweight conversion event for analytics integration.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "lead_form_submit",
      formName: form.getAttribute("data-form-name") || "unknown_form",
    });

    form.reset();
  });
});
