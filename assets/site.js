/* Daily Prompt — Shared Bilingual i18n, Interactive Switchers & Mobile Nav */
(function () {
  const STORAGE_KEY = "dp_lang";

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("lang");
    if (fromQuery === "ko" || fromQuery === "en") return fromQuery;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ko" || saved === "en") return saved;
    } catch (_) {}

    const navLang = (navigator.language || "ko").toLowerCase();
    return navLang.startsWith("ko") ? "ko" : "en";
  }

  function applyLanguage(lang) {
    const dict = window.DP_TRANSLATIONS && window.DP_TRANSLATIONS[lang];
    document.documentElement.lang = lang;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (!dict) return;

    if (dict._title) {
      document.title = dict._title;
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict._description) {
      metaDesc.setAttribute("content", dict._description);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });
  }

  function initSwitchers() {
    document.querySelectorAll("[data-switcher]").forEach((group) => {
      const buttons = group.querySelectorAll("[data-switch-target]");
      const panels = group.querySelectorAll("[data-switch-panel]");

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-switch-target");
          buttons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", String(active));
          });
          panels.forEach((p) => {
            p.hidden = p.getAttribute("data-switch-panel") !== target;
          });
        });
      });
    });
  }

  function initMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const menu = document.querySelector("[data-nav-menu]");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });

    applyLanguage(resolveInitialLang());
    initSwitchers();
    initMobileNav();
  });
})();
