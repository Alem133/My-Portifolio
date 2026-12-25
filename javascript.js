/* =========================================================
   PORTFOLIO — JAVASCRIPT
   =========================================================
   HOW TO CUSTOMIZE (beginner-friendly):
   1. Edit the PERSONAL_CONFIG object below.
   2. Save this file.
   3. Refresh the page — everything updates automatically.
   ========================================================= */

/* ---------- 1. YOUR PERSONAL CONFIGURATION ---------- */
const PERSONAL_CONFIG = {
  // Personal info
  name: "Alem Siyom",
  title: "Frontend Developer",
  secondaryProfession: "UI/UX Enthusiast",
  intro: "I build beautiful, responsive, and interactive digital experiences.",
  about: "I am a passionate developer who enjoys transforming creative ideas into modern digital experiences.",
  location: "Ethiopia",
  email: "alex@example.com",
  phone: "+251 900 000 000",
  motto: "Turning ideas into beautiful digital experiences.",
  resume: "#",

  // Brand colors — change these to instantly re-theme the site
  colors: {
    primary: "#6366F1",
    secondary: "#8B5CF6",
    accent: "#F5C451",
    bgDark: "#0B1020",
    textDark: "#F8FAFC"
  },

  // Social media links
  social: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    telegram: "https://t.me/",
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/"
  },

  // Footer
  footerText: "Designed and developed with passion by Alem Siyom.",

  // Animation preferences
  animations: {
    nightSky: true,
    shootingStars: true,
    particles: true,
    cursorGlow: true,
    typing: true,
    scrollReveal: true
  },

  // Typing animation words
  typingWords: ["Frontend Developer", "UI/UX Enthusiast", "Problem Solver"]
};

/* ---------- 2. HELPER: REDUCED MOTION CHECK ---------- */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- 3. APPLY CONFIG TO THE PAGE ---------- */
function applyConfig() {
  // Text content by data-config attribute
  const textMap = {
    name: PERSONAL_CONFIG.name,
    title: PERSONAL_CONFIG.title,
    intro: PERSONAL_CONFIG.intro,
    about: PERSONAL_CONFIG.about,
    location: PERSONAL_CONFIG.location,
    email: PERSONAL_CONFIG.email,
    phone: PERSONAL_CONFIG.phone,
    motto: PERSONAL_CONFIG.motto,
    resume: PERSONAL_CONFIG.resume,
    footerText: PERSONAL_CONFIG.footerText
  };

  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (key in textMap) {
      if (el.tagName === "A") {
        el.setAttribute("href", textMap[key]);
      } else {
        el.textContent = textMap[key];
      }
    }
  });

  // Update mailto / tel links
  document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
    a.href = "mailto:" + PERSONAL_CONFIG.email;
  });
  document.querySelectorAll('a[href^="tel:"]').forEach((a) => {
    a.href = "tel:" + PERSONAL_CONFIG.phone.replace(/\s+/g, "");
  });

  // Social links
  document.querySelectorAll("[data-social]").forEach((a) => {
    const key = a.getAttribute("data-social");
    if (PERSONAL_CONFIG.social[key]) {
      a.href = PERSONAL_CONFIG.social[key];
    }
  });

  // Brand colors → CSS variables
  document.documentElement.style.setProperty("--primary", PERSONAL_CONFIG.colors.primary);
  document.documentElement.style.setProperty("--secondary", PERSONAL_CONFIG.colors.secondary);
  document.documentElement.style.setProperty("--accent", PERSONAL_CONFIG.colors.accent);
  document.documentElement.style.setProperty("--bg-dark", PERSONAL_CONFIG.colors.bgDark);
  document.documentElement.style.setProperty("--text-dark", PERSONAL_CONFIG.colors.textDark);

  // Document title
  document.title = `${PERSONAL_CONFIG.name} — ${PERSONAL_CONFIG.title}`;

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------- 4. THEME TOGGLE ---------- */
function initTheme() {
  const html = document.documentElement;
  const toggle = document.getElementById("themeToggle");

  // Load saved theme or default to dark
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light" || saved === "dark") {
    html.setAttribute("data-theme", saved);
  }

  toggle.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

/* ---------- 5. NAVIGATION ---------- */
function initNav() {
  const nav = document.getElementById("nav");
  const hamburger = document.getElementById("hamburger");
  const links = document.getElementById("navLinks");
  const navLinkEls = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  // Scrolled state
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 20);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  hamburger.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Close menu on link click
  navLinkEls.forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // Close menu on outside click
  document.addEventListener("click", (e) => {
    if (
      links.classList.contains("open") &&
      !links.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      links.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });

  // Active link highlight on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinkEls.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ---------- 6. TYPING ANIMATION ---------- */
function initTyping() {
  if (!PERSONAL_CONFIG.animations.typing || prefersReducedMotion) {
    const el = document.getElementById("typedText");
    if (el) el.textContent = PERSONAL_CONFIG.typingWords[0] || "";
    return;
  }

  const el = document.getElementById("typedText");
  const words = PERSONAL_CONFIG.typingWords;
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const TYPE_SPEED = 90;
  const DELETE_SPEED = 45;
  const HOLD_TIME = 1600;

  function tick() {
    const currentWord = words[wordIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = currentWord.slice(0, charIndex);

      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(tick, HOLD_TIME);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      charIndex--;
      el.textContent = currentWord.slice(0, charIndex);

      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }

  tick();
}

/* ---------- 7. SCROLL REVEAL ---------- */
function initReveal() {
  if (!PERSONAL_CONFIG.animations.scrollReveal || prefersReducedMotion) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ---------- 8. SKILL BARS ---------- */
function initSkillBars() {
  const bars = document.querySelectorAll(".skill-fill");
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const level = el.getAttribute("data-level") || 0;
          // Slight delay for nice stagger
          requestAnimationFrame(() => {
            el.style.width = level + "%";
          });
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.4 }
  );

  bars.forEach((b) => observer.observe(b));
}

/* ---------- 9. NIGHT SKY ---------- */
function initNightSky() {
  if (!PERSONAL_CONFIG.animations.nightSky) return;

  const layers = [
    { el: document.getElementById("starsLayer1"), count: 70, size: [1, 2],   drift: [60, 90], twinkle: [2.5, 4.5] },
    { el: document.getElementById("starsLayer2"), count: 55, size: [2, 3],   drift: [45, 70], twinkle: [2, 3.5]   },
    { el: document.getElementById("starsLayer3"), count: 35, size: [3, 4.5], drift: [35, 55], twinkle: [1.8, 2.8] }
  ];

  layers.forEach(({ el, count, size, drift, twinkle }) => {
    if (!el) return;
    for (let i = 0; i < count; i++) {
      const star = document.createElement("span");
      star.className = "star" + (Math.random() > 0.7 ? " blue" : "");

      const s = size[0] + Math.random() * (size[1] - size[0]);
      star.style.width = s + "px";
      star.style.height = s + "px";
      star.style.left = Math.random() * 100 + "%";
      star.style.top = Math.random() * 100 + "%";

      // Randomize animations
      const twinkleDur = twinkle[0] + Math.random() * (twinkle[1] - twinkle[0]);
      const driftDur = drift[0] + Math.random() * (drift[1] - drift[0]);

      star.style.animationDelay = `${Math.random() * 5}s, ${Math.random() * 5}s`;
      star.style.animationDuration = `${twinkleDur}s, ${driftDur}s`;

      el.appendChild(star);
    }
  });
}

/* ---------- 10. SHOOTING STARS ---------- */
function initShootingStars() {
  if (!PERSONAL_CONFIG.animations.shootingStars || prefersReducedMotion) return;

  const container = document.getElementById("shootingStars");
  if (!container) return;

  function spawn() {
    const star = document.createElement("div");
    star.className = "shooting-star";

    // Start near top-right-ish
    star.style.top = Math.random() * 40 + 5 + "%";
    star.style.left = 50 + Math.random() * 45 + "%";
    star.style.animationDuration = 1.2 + Math.random() * 0.9 + "s";

    container.appendChild(star);

    // Clean up
    setTimeout(() => star.remove(), 2600);
  }

  // Occasional shooting star
  const scheduleNext = () => {
    const delay = 3500 + Math.random() * 4000;
    setTimeout(() => {
      spawn();
      // Sometimes spawn 2 in quick succession
      if (Math.random() > 0.7) setTimeout(spawn, 400);
      scheduleNext();
    }, delay);
  };

  setTimeout(scheduleNext, 2000);
}

/* ---------- 11. FLOATING PARTICLES ---------- */
function initParticles() {
  if (!PERSONAL_CONFIG.animations.particles || prefersReducedMotion) return;

  const container = document.getElementById("particles");
  if (!container) return;

  const COUNT = 18;
  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.bottom = "-10px";
    p.style.animationDuration = 15 + Math.random() * 15 + "s";
    p.style.animationDelay = Math.random() * 15 + "s";
    p.style.opacity = 0.3 + Math.random() * 0.5;
    container.appendChild(p);
  }
}

/* ---------- 12. CURSOR GLOW ---------- */
function initCursorGlow() {
  if (!PERSONAL_CONFIG.animations.cursorGlow || prefersReducedMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const glow = document.getElementById("cursorGlow");
  if (!glow) return;

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;

  document.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function animate() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    glow.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animate);
  }
  animate();
}

/* ---------- 13. BACK TO TOP ---------- */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

/* ---------- 14. CONTACT FORM ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fields = {
    name: { el: form.name, min: 2, label: "Name" },
    email: { el: form.email, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, label: "Email" },
    subject: { el: form.subject, min: 2, label: "Subject" },
    message: { el: form.message, min: 10, label: "Message" }
  };

  function setError(name, msg) {
    const field = fields[name].el;
    const errorEl = form.querySelector(`[data-error-for="${name}"]`);
    if (msg) {
      field.classList.add("invalid");
      if (errorEl) errorEl.textContent = msg;
    } else {
      field.classList.remove("invalid");
      if (errorEl) errorEl.textContent = "";
    }
  }

  function validateField(name) {
    const f = fields[name];
    const val = f.el.value.trim();

    if (!val) {
      setError(name, `${f.label} is required.`);
      return false;
    }
    if (f.min && val.length < f.min) {
      setError(name, `${f.label} must be at least ${f.min} characters.`);
      return false;
    }
    if (f.pattern && !f.pattern.test(val)) {
      setError(name, "Please enter a valid email address.");
      return false;
    }
    setError(name, "");
    return true;
  }

  // Real-time validation on blur
  Object.keys(fields).forEach((name) => {
    fields[name].el.addEventListener("blur", () => validateField(name));
    fields[name].el.addEventListener("input", () => {
      if (fields[name].el.classList.contains("invalid")) validateField(name);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;
    Object.keys(fields).forEach((name) => {
      if (!validateField(name)) valid = false;
    });

    if (!valid) return;

    // No backend — use mailto fallback
    const subject = encodeURIComponent(form.subject.value.trim());
    const body = encodeURIComponent(
      `Hi ${PERSONAL_CONFIG.name},\n\n${form.message.value.trim()}\n\n— ${form.name.value.trim()}\n${form.email.value.trim()}`
    );

    window.location.href = `mailto:${PERSONAL_CONFIG.email}?subject=${subject}&body=${body}`;

    // Provide feedback
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = "<span>Opening your email app…</span>";
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalHTML;
      submitBtn.disabled = false;
      form.reset();
    }, 2500);
  });
}

/* ---------- 15. SMOOTH SCROLL (for older browsers) ---------- */
function initSmoothScroll() {
  if (prefersReducedMotion) return;

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href === "#" || href.length < 2) return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const navHeight = document.getElementById("nav").offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;

      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

/* ---------- 16. INITIALIZE EVERYTHING ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initTheme();
  initNav();
  initTyping();
  initReveal();
  initSkillBars();
  initNightSky();
  initShootingStars();
  initParticles();
  initCursorGlow();
  initBackToTop();
  initContactForm();
  initSmoothScroll();
});