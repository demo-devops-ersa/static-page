document.addEventListener("DOMContentLoaded", () => {
  const env = Object.assign(
    {
      SITE_NAME: "NovaCloud",
      SITE_TAGLINE: "Next-Gen Cloud & DevOps Platform",
      APP_ENV: "local",
      CONTACT_EMAIL: "hello@novacloud.io",
      LOCATION: "Jakarta & Remote Worldwide",
      CONFIG_SOURCE: "default"
    },
    window.__ENV__ || {}
  );

  if (env.SITE_NAME) {
    document.title = `${env.SITE_NAME} | Modern Cloud & DevOps Engineering`;
    document.querySelectorAll('[data-env="siteName"]').forEach((el) => {
      if (env.SITE_NAME === "NovaCloud") {
        el.innerHTML = 'Nova<span class="accent">Cloud</span>';
      } else {
        el.textContent = env.SITE_NAME;
      }
    });
    document.querySelectorAll('[data-env="siteNameText"]').forEach((el) => {
      el.textContent = env.SITE_NAME;
    });
  }

  if (env.SITE_TAGLINE) {
    document.querySelectorAll('[data-env="siteTagline"]').forEach((el) => {
      el.textContent = env.SITE_TAGLINE;
    });
  }

  if (env.CONTACT_EMAIL) {
    document.querySelectorAll('[data-env="contactEmail"]').forEach((el) => {
      el.textContent = env.CONTACT_EMAIL;
      el.setAttribute("href", `mailto:${env.CONTACT_EMAIL}`);
    });
  }

  if (env.LOCATION) {
    document.querySelectorAll('[data-env="location"]').forEach((el) => {
      el.textContent = env.LOCATION;
    });
  }

  const envBadge = document.getElementById("env-badge");
  if (envBadge) {
    envBadge.textContent = `• ${env.APP_ENV} (${env.CONFIG_SOURCE})`;
  }

  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Navbar scroll state & active section highlight
  const updateOnScroll = () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 24);
    }

    const scrollPos = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((item) => {
          item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
        });
      }
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  // Interactive About tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");

      tabButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      tabPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `tab-${target}`);
      });
    });
  });

  // Scroll reveal animation
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  function isValidEmail(email) {
    if (!email || /\s/.test(email)) return false;
    const atIndex = email.indexOf("@");
    if (atIndex <= 0 || atIndex !== email.lastIndexOf("@")) return false;
    const domain = email.slice(atIndex + 1);
    const parts = domain.split(".");
    return parts.length >= 2 && parts.every((part) => part.length > 0);
  }

  // Contact form validation & submission feedback
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      const nameError = document.getElementById("name-error");
      const emailError = document.getElementById("email-error");
      const messageError = document.getElementById("message-error");

      let valid = true;
      formStatus.textContent = "";
      formStatus.className = "form-status";

      if (!nameInput.value.trim()) {
        nameError.textContent = "Please enter your name.";
        valid = false;
      } else {
        nameError.textContent = "";
      }

      if (!isValidEmail(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
      } else {
        emailError.textContent = "";
      }

      if (messageInput.value.trim().length < 10) {
        messageError.textContent = "Please provide at least 10 characters.";
        valid = false;
      } else {
        messageError.textContent = "";
      }

      if (!valid) {
        formStatus.textContent = "Please fix the highlighted fields above.";
        formStatus.classList.add("error");
        return;
      }

      formStatus.textContent = `Thanks, ${nameInput.value.trim()}! Your message has been received.`;
      formStatus.classList.add("success");
      contactForm.reset();
    });
  }
});
