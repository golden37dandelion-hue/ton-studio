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

// ===== Модальное окно «Обсудить проект» =====
(function () {
  const modal = document.getElementById("project-modal");
  if (!modal) return;

  const formWrap = document.getElementById("modal-form-wrap");
  const successBlock = document.getElementById("modal-success");
  const modalForm = document.getElementById("modal-form");
  const modalStatus = document.getElementById("modal-status");

  // Ищем все кнопки, которые должны открывать окно.
  // Мы используем атрибут data-open-modal, чтобы не зависеть от классов.
  const openButtons = document.querySelectorAll("[data-open-modal]");

  function openModal() {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    // Сброс состояния формы через небольшую задержку (после анимации)
    setTimeout(() => {
      if (formWrap) formWrap.hidden = false;
      if (successBlock) successBlock.hidden = true;
      if (modalStatus) {
        modalStatus.textContent = "";
        modalStatus.className = "form-status";
      }
      if (modalForm) modalForm.reset();
    }, 350);
  }

  // Открытие по кнопкам
  openButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // Не перехватываем клики по кнопкам внутри самого модального окна
      if (btn.closest(".modal")) return;
      e.preventDefault();
      openModal();
    });
  });

  // Закрытие по крестику, фону и кнопке «Закрыть»
  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });

  // Отправка формы
  if (modalForm) {
    modalForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = document.getElementById("modal-name");
      const contact = document.getElementById("modal-contact");
      const task = document.getElementById("modal-task");
      let valid = true;

      [name, contact, task].forEach((f) => f.classList.remove("invalid"));

      if (!name.value.trim()) {
        name.classList.add("invalid");
        valid = false;
      }
      if (!contact.value.trim()) {
        contact.classList.add("invalid");
        valid = false;
      }
      if (!task.value.trim() || task.value.trim().length < 5) {
        task.classList.add("invalid");
        valid = false;
      }

      if (!valid) {
        modalStatus.textContent = "Проверьте выделенные поля.";
        modalStatus.className = "form-status error";
        return;
      }

      modalStatus.textContent = "Отправляем...";
      modalStatus.className = "form-status";

      try {
        const res = await fetch(modalForm.action, {
          method: "POST",
          body: new FormData(modalForm),
          headers: { Accept: "application/json" },
        });

        if (res.ok) {
          // Показываем сообщение об успехе вместо формы
          formWrap.hidden = true;
          successBlock.hidden = false;
        } else {
          modalStatus.textContent = "Что-то пошло не так. Попробуйте позже.";
          modalStatus.className = "form-status error";
        }
      } catch {
        modalStatus.textContent = "Ошибка сети. Проверьте интернет.";
        modalStatus.className = "form-status error";
      }
    });
  }
})();

// ===== Бургер-меню =====
(function () {
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobile-menu");
  if (!burger || !mobileMenu) return;

  // Теперь мы ищем и ссылки, и кнопку "Обсудить проект" внутри меню
  const mobileElements = mobileMenu.querySelectorAll("a, button");

  function closeMenu() {
    mobileMenu.classList.remove("open");
    burger.classList.remove("active");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-open");
  }

  burger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("open");
    if (isOpen) {
      closeMenu();
    } else {
      mobileMenu.classList.add("open");
      burger.classList.add("active");
      burger.setAttribute("aria-expanded", "true");
      document.body.classList.add("modal-open");
    }
  });

  // Закрытие при клике по ссылке или кнопке внутри меню
  mobileElements.forEach((el) => {
    el.addEventListener("click", () => {
      closeMenu();
    });
  });

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
      closeMenu();
    }
  });
})();
