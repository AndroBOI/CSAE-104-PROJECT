// Dark mode for every page. Load this in the <head> so the right theme is set before the page paints.
const root = document.documentElement;

function readSaved() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function setTheme(name) {
  root.dataset.theme = name;
  try {
    localStorage.setItem("theme", name);
  } catch {}
  const toggle = document.querySelector("#themeToggle");
  if (toggle) {
    const dark = name === "dark";
    toggle.textContent = dark ? "Light" : "Dark";
    toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
}

// Use the saved choice, or the computer's setting the first time.
const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = readSaved() ?? (systemDark ? "dark" : "light");

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.createElement("button");
  toggle.id = "themeToggle";
  toggle.type = "button";
  toggle.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  const bar = document.querySelector(".top-bar");
  if (bar) {
    // Put it in the top bar, next to Log out (or Log in / Register).
    let right = bar.querySelectorAll("p")[1];
    if (!right) {
      right = document.createElement("p");
      bar.append(right);
    }
    right.append(" ", toggle);
  } else {
    // Splash, login and register have no top bar: float it in the corner.
    toggle.className = "theme-fixed";
    document.body.append(toggle);
  }
  setTheme(root.dataset.theme);
});
