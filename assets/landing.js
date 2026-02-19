(function () {
  const forms = document.querySelectorAll("[data-lead-form]");
  const ctas = document.querySelectorAll(".cta");

  if (ctas.length > 0) {
    ctas.forEach((cta) => {
      cta.addEventListener("click", function () {
        const event = new CustomEvent("landing:cta_click", {
          detail: { href: cta.getAttribute("href") || "" },
        });
        window.dispatchEvent(event);
      });
    });
  }

  forms.forEach((form) => {
    const message = form.querySelector(".form-message");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!(message instanceof HTMLElement)) return;

      const nameInput = form.querySelector('input[name="name"]');
      const emailInput = form.querySelector('input[name="email"]');

      const nameValue =
        nameInput instanceof HTMLInputElement ? nameInput.value.trim() : "";
      const emailValue =
        emailInput instanceof HTMLInputElement ? emailInput.value.trim() : "";

      if (!nameValue || !emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        message.textContent = "Please enter a valid name and email.";
        message.classList.add("error");
        message.classList.remove("success");
        return;
      }

      message.textContent = "Thanks. Your founding trial application was received.";
      message.classList.add("success");
      message.classList.remove("error");
      form.reset();

      const submitEvent = new CustomEvent("landing:lead_submit", {
        detail: { name: nameValue, email: emailValue },
      });
      window.dispatchEvent(submitEvent);
    });
  });
})();
