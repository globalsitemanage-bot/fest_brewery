const yearNode = document.getElementById("current-year");
const form = document.getElementById("wholesale-form");
const feedback = document.getElementById("form-feedback");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (!prefersReducedMotion.matches) {
  const revealSelectors = [
    ".section-heading",
    ".about-card",
    ".history-copy",
    ".timeline-card",
    ".beer-card",
    ".photo-card",
    ".wholesale-copy",
    ".wholesale-form",
    ".contact-card",
    ".site-footer"
  ];

  const revealItems = document.querySelectorAll(revealSelectors.join(", "));

  revealItems.forEach((item, index) => {
    item.classList.add("reveal");
    item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 0.08}s`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  revealItems.forEach((item) => observer.observe(item));
}

if (form && feedback) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
      feedback.textContent = "Будь ласка, заповніть усі обов'язкові поля форми.";
      feedback.className = "form-feedback is-error";
      return;
    }

    const formData = new FormData(form);
    const company = formData.get("company");
    const name = formData.get("name");
    const phone = formData.get("phone");
    const email = formData.get("email");
    const beer = formData.get("beer");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Оптовий запит Fest: ${company}`);
    const body = encodeURIComponent(
      [
        `Компанія / заклад: ${company}`,
        `Контактна особа: ${name}`,
        `Телефон: ${phone}`,
        `E-mail: ${email}`,
        `Сорт пива: ${beer}`,
        "",
        "Деталі запиту:",
        message
      ].join("\n")
    );

    feedback.textContent = "Поштовий клієнт відкривається. Якщо цього не сталося, напишіть нам на hello@festbeer.ua.";
    feedback.className = "form-feedback is-success";

    window.location.href = `mailto:hello@festbeer.ua?subject=${subject}&body=${body}`;
  });
}
