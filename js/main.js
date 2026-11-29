// ===== Шапка: изменение при скролле =====
const header = document.querySelector(".site-header");
if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  });
}

// ===== Плавное появление блоков при скролле =====
const revealEls = document.querySelectorAll(".reveal");
if (revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealEls.forEach((el) => observer.observe(el));
}

// ===== Валидация и отправка формы (Formspree) =====
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    let valid = true;

    [name, email, message].forEach((f) => f.classList.remove("invalid"));

    if (!name.value.trim()) {
      name.classList.add("invalid");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.classList.add("invalid");
      valid = false;
    }
    if (!message.value.trim() || message.value.trim().length < 10) {
      message.classList.add("invalid");
      valid = false;
    }

    if (!valid) {
      status.textContent = "Проверьте выделенные поля.";
      status.className = "form-status error";
      return;
    }

    status.textContent = "Отправляем...";
    status.className = "form-status";

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        status.textContent = "Спасибо! Мы свяжемся с вами в течение дня.";
        status.className = "form-status success";
        form.reset();
      } else {
        status.textContent = "Что-то пошло не так. Попробуйте позже.";
        status.className = "form-status error";
      }
    } catch {
      status.textContent = "Ошибка сети. Проверьте интернет.";
      status.className = "form-status error";
    }
  });
}
