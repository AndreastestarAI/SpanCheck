/* © 2026 PLANERY (planeryapp.com) — Proprietary software & data. All rights reserved. */
/* PLANERY TEMPLATE: app.js (Komplett med URL-synk, placeholders & dev-lås) */
const DEV_PIN = "1234"; // Ändra till "" när appen är klar

const translations = {
  en: {
    eyebrow: "A tool by PLANERY",
    title: "App Title",
    desc: "Short, clear description of what this tool does.",
    placeholder: "Tool interface goes here.",
    backTools: "← Back to tools",
    lockTitle: "Under construction",
    lockDesc: "Enter 4-digit code to preview this tool.",
    unlockBtn: "Unlock",
    wrongPin: "Wrong code"
  },
  sv: {
    eyebrow: "Ett verktyg från PLANERY",
    title: "Apptitel",
    desc: "Kort och tydlig beskrivning av vad verktyget gör.",
    placeholder: "Verktygets gränssnitt placeras här.",
    backTools: "← Tillbaka till verktyg",
    lockTitle: "Under uppbyggnad",
    lockDesc: "Ange fyrsiffrig kod för att förhandsvisa verktyget.",
    unlockBtn: "Lås upp",
    wrongPin: "Fel kod"
  }
};

const params = new URLSearchParams(window.location.search);
let currentLang = localStorage.getItem("planery_lang") || params.get("lang") || "en";
let currentTheme = localStorage.getItem("planery_theme") || params.get("theme") || "light";

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) toggleBtn.textContent = theme === "light" ? "☀️" : "🌙";
  localStorage.setItem("planery_theme", theme);
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang]?.[key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (translations[lang]?.[key]) el.placeholder = translations[lang][key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  localStorage.setItem("planery_lang", lang);
}

function initDevLock() {
  if (!DEV_PIN) return;
  const badge = document.getElementById("dev-badge");
  const lock = document.getElementById("dev-lock");
  const input = document.getElementById("pin-input");
  const btn = document.getElementById("pin-btn");
  const err = document.getElementById("pin-error");
  if (badge) badge.hidden = false;
  if (sessionStorage.getItem("planery_unlocked") === DEV_PIN) return;
  if (lock) lock.hidden = false;
  const checkPin = () => {
    if (input.value === DEV_PIN) {
      sessionStorage.setItem("planery_unlocked", DEV_PIN);
      lock.hidden = true;
    } else {
      err.hidden = false;
      input.value = "";
    }
  };
  btn?.addEventListener("click", checkPin);
  input?.addEventListener("keyup", (e) => {
    if (e.key === "Enter" || input.value.length === 4) checkPin();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.onclick = () => {
      currentTheme = currentTheme === "light" ? "dark" : "light";
      applyTheme(currentTheme);
    };
  }
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.onclick = () => applyLang(btn.dataset.lang);
  });

  applyLang(currentLang);
  initDevLock();
});
