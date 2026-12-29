const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-navigation");

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  navigation?.classList.toggle("is-open", !expanded);
});

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  if (formFeedback) {
    formFeedback.textContent = "Demostración completada: el mensaje no se ha enviado porque este sitio no tiene un servicio de recepción configurado.";
  }
});

const subjectField = document.querySelector("#subject");
const requestedSubject = new URLSearchParams(window.location.search).get("asunto");
if (subjectField && requestedSubject) subjectField.value = requestedSubject;
