// ========== LOADING SCREEN ==========
window.addEventListener("load", () => {
  setTimeout(() => {
    document.querySelector(".loader").classList.add("hidden");
    document.body.style.overflow = "auto";
  }, 2200);
});

document.body.style.overflow = "hidden";

// ========== CUSTOM CURSOR ==========
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

if (cursorDot && cursorRing) {
  let mouseX = 0,
    mouseY = 0;
  let ringX = 0,
    ringY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX - 4 + "px";
    cursorDot.style.top = mouseY - 4 + "px";
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX - 17.5 + "px";
    cursorRing.style.top = ringY - 17.5 + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = document.querySelectorAll(
    "a, button, .service-card, .ac-card, .why-card, .project-card, input, textarea",
  );

  hoverTargets.forEach((el) => {
    el.addEventListener("mouseenter", () => cursorRing.classList.add("hover"));
    el.addEventListener("mouseleave", () =>
      cursorRing.classList.remove("hover"),
    );
  });
}

// ========== SNOW PARTICLES ==========
function createSnow() {
  const container = document.querySelector(".snow-container");
  if (!container) return;

  const snowSymbols = ["❄", "❅", "❆", "•", "·"];

  for (let i = 0; i < 40; i++) {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.textContent =
      snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = Math.random() * 12 + 6 + "px";
    flake.style.animationDuration = Math.random() * 15 + 10 + "s";
    flake.style.animationDelay = Math.random() * 15 + "s";
    flake.style.opacity = Math.random() * 0.4 + 0.1;
    container.appendChild(flake);
  }
}
createSnow();

// ========== HERO PARTICLES ==========
function createHeroParticles() {
  const container = document.querySelector(".hero-particles");
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.width = Math.random() * 4 + 2 + "px";
    particle.style.height = particle.style.width;
    particle.style.animationDuration = Math.random() * 8 + 5 + "s";
    particle.style.animationDelay = Math.random() * 5 + "s";
    container.appendChild(particle);
  }
}
createHeroParticles();

// ========== NAVBAR ==========
const navbar = document.querySelector(".navbar");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const navLinksAll = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    navLinks.classList.toggle("open");
  });
}

navLinksAll.forEach((link) => {
  link.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

// ========== ACTIVE NAV ==========
const sections = document.querySelectorAll("section[id]");

function setActiveNav() {
  const scrollY = window.scrollY + 200;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    const link = document.querySelector(`.nav-links a[href="#${id}"]`);

    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    }
  });
}

window.addEventListener("scroll", setActiveNav);

// ========== THEME TOGGLE + LOGO ==========
const themeToggle = document.querySelector(".theme-toggle");
const logo = document.getElementById("logo");

// تحميل الوضع المحفوظ
window.addEventListener("load", () => {
  const savedMode = localStorage.getItem("theme");

  if (savedMode === "light") {
    document.body.classList.add("light-mode");
    if (logo) logo.src = "../assets/img/Logo-B.png";
  } else {
    if (logo) logo.src = "../assets/img/Logo-W.png";
  }
});

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    const icon = themeToggle.querySelector("span");
    icon.textContent = isLight ? "🌙" : "☀️";

    // تغيير اللوجو
    if (logo) {
      logo.src = isLight
        ? "../assets/img/Logo-B.png"
        : "../assets/img/Logo-W.png";
    }

    // حفظ الحالة
    localStorage.setItem("theme", isLight ? "light" : "dark");
  });
}

// ========== SCROLL REVEAL ==========
function revealOnScroll() {
  const reveals = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right",
  );

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      const delay = el.dataset.delay || 0;

      setTimeout(() => {
        el.classList.add("active");
      }, delay);
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", () => {
  setTimeout(revealOnScroll, 2300);
});

// ========== COUNTER ==========
function animateCounters() {
  const counters = document.querySelectorAll(".counter");

  counters.forEach((counter) => {
    if (counter.dataset.animated) return;

    const windowHeight = window.innerHeight;
    const elementTop = counter.getBoundingClientRect().top;

    if (elementTop < windowHeight - 50) {
      counter.dataset.animated = true;

      const target = parseInt(counter.dataset.target);
      const suffix = counter.dataset.suffix || "";
      const prefix = counter.dataset.prefix || "";

      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const update = () => {
        current += increment;

        if (current < target) {
          counter.textContent = prefix + Math.floor(current) + suffix;
          requestAnimationFrame(update);
        } else {
          counter.textContent = prefix + target + suffix;
        }
      };

      update();
    }
  });
}

window.addEventListener("scroll", animateCounters);

// ========== BACK TO TOP ==========
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ========== CONTACT FORM ==========
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector(".form-submit");
    const originalText = btn.innerHTML;

    btn.innerHTML = "✅ تم الإرسال بنجاح!";
    btn.style.background = "linear-gradient(135deg, #22c55e, #16a34a)";

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = "";
      contactForm.reset();
    }, 3000);
  });
}

// ========== SERVICE TABS ==========
const serviceTabs = document.querySelectorAll(".service-tab");
const serviceCards = document.querySelectorAll(".service-card");

serviceTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    serviceTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const category = tab.dataset.category;

    serviceCards.forEach((card) => {
      if (category === "all" || card.dataset.category === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});

// ========== TILT EFFECT ==========
if (window.innerWidth > 768) {
  const tiltCards = document.querySelectorAll(
    ".service-card, .why-card, .ac-card",
  );

  tiltCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// ========== HERO PARALLAX ==========
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero-content");

  if (hero) {
    const scrolled = window.scrollY;

    hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    hero.style.opacity = 1 - scrolled / 700;
  }
});
