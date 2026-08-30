document.addEventListener("DOMContentLoaded", () => {

  /* =========================
     CURRENT YEAR
  ========================== */

  const year = document.getElementById("currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  /* =========================
     THEME
  ========================== */

  const themeToggle =
    document.getElementById("themeToggle");

  const savedTheme =
    localStorage.getItem("portfolio-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  function updateThemeIcon() {

    if (!themeToggle) return;

    const icon =
      themeToggle.querySelector("i");

    if (!icon) return;

    if (
      document.body.classList.contains("light-mode")
    ) {

      icon.className = "bi bi-sun";

    } else {

      icon.className = "bi bi-moon-stars";

    }
  }

  updateThemeIcon();


  if (themeToggle) {

    themeToggle.addEventListener("click", () => {

      document.body.classList.toggle("light-mode");

      const lightMode =
        document.body.classList.contains("light-mode");

      localStorage.setItem(
        "portfolio-theme",
        lightMode ? "light" : "dark"
      );

      updateThemeIcon();

    });

  }


  /* =========================
     SMOOTH SCROLL
  ========================== */

  document
    .querySelectorAll('a[href^="#"]')
    .forEach(link => {

      link.addEventListener("click", event => {

        const targetId =
          link.getAttribute("href");

        if (
          !targetId ||
          targetId === "#"
        ) {
          return;
        }

        const target =
          document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      });

    });


  /* =========================
     MOBILE NAVBAR
  ========================== */

  const nav =
    document.getElementById("nav");

  document
    .querySelectorAll(".navbar .nav-link")
    .forEach(link => {

      link.addEventListener("click", () => {

        if (
          nav &&
          nav.classList.contains("show")
        ) {

          const collapse =
            bootstrap.Collapse.getInstance(nav);

          if (collapse) {
            collapse.hide();
          }

        }

      });

    });


  /* =========================
     ACTIVE NAV
  ========================== */

  const sections =
    document.querySelectorAll(
      "header[id], section[id]"
    );

  const navLinks =
    document.querySelectorAll(
      ".navbar .nav-link"
    );

  function updateActiveNav() {

    let current = "";

    sections.forEach(section => {

      const top =
        section.offsetTop - 150;

      const bottom =
        top + section.offsetHeight;

      if (
        window.scrollY >= top &&
        window.scrollY < bottom
      ) {

        current =
          section.getAttribute("id");

      }

    });

    navLinks.forEach(link => {

      link.classList.remove("active");

      if (
        link.getAttribute("href") ===
        `#${current}`
      ) {

        link.classList.add("active");

      }

    });

  }

  window.addEventListener(
    "scroll",
    updateActiveNav
  );

  updateActiveNav();

});


/* =========================
   CONTACT FORM
========================= */

function handleSubmit(event) {

  event.preventDefault();

  const message =
    document.getElementById("formMsg");

  if (!message) return;

  message.textContent =
    "Thanks for reaching out! This demo form is currently frontend-only.";

  message.className =
    "small text-success";

  event.target.reset();

}