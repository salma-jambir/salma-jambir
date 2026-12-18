"use strict";

const root = document.documentElement;
const button = document.getElementById("themeBtn");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  button.setAttribute("aria-pressed", String(theme === "dark"));
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) { /* storage may be blocked */ }
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(saved || (prefersDark ? "dark" : "light"));

button.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
});

document.getElementById("year").textContent = new Date().getFullYear();
