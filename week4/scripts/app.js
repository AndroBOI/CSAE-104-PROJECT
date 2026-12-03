const root = document.documentElement;
const screens = document.querySelectorAll(".screen");
const toggle = document.querySelector("#themeToggle");
const splash = document.querySelector("#splash");
const mainSite = document.querySelector("#mainSite");
const regForm = document.querySelector("#regForm");
const logForm = document.querySelector("#logForm");
const welcomeText = document.querySelector("#welcomeText");
const redirectText = document.querySelector("#redirectText");
const authNavLink = document.querySelector("#authNavLink");
const authUser = document.querySelector("#authUser");

const SPLASH_TIME = 1500;

const base = document.body.dataset.base || "";
const HOME = base + "week4.html";
const SIGNIN = (base ? "" : "pages/") + "signin.html?screen=login";

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem("users")) ?? [];
  } catch {
    return [];
  }
};

const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("currentUser"));
  } catch {
    return null;
  }
};

const show = (id) => {
  screens.forEach((s) => {
    s.classList.toggle("hidden", s.id !== id);
  });
};

const renderAuthNav = () => {
  if (!authNavLink) return;
  const user = getCurrentUser();
  if (user) {
    if (authUser) authUser.textContent = "Hi, " + user.name;
    authNavLink.textContent = "Log out";
    authNavLink.href = "#";
    authNavLink.dataset.action = "logout";
  } else {
    if (authUser) authUser.textContent = "Guest";
    authNavLink.textContent = "Sign In";
    authNavLink.href = SIGNIN;
    delete authNavLink.dataset.action;
  }
};

const startRedirect = (message, url) => {
  if (!document.querySelector("#redirect")) {
    window.location.href = url;
    return;
  }
  redirectText.textContent = message;
  show("redirect");
  setTimeout(() => {
    window.location.href = url;
  }, 1500);
};

renderAuthNav();

if (mainSite) {
  const reveal = () => {
    splash?.classList.add("hidden");
    mainSite.classList.remove("hidden");
  };

  const navType = performance.getEntriesByType("navigation")[0]?.type;
  const isFirstLoad = !sessionStorage.getItem("siteEntered");
  const isRefresh = navType === "reload";

  if (!splash || (!isFirstLoad && !isRefresh)) {
    reveal();
    sessionStorage.setItem("siteEntered", "1");
  } else {
    setTimeout(() => {
      reveal();
      sessionStorage.setItem("siteEntered", "1");
    }, SPLASH_TIME);
  }
} else if (document.querySelector("#login")) {
  const user = getCurrentUser();
  if (user) {
    welcomeText.textContent = "Welcome, " + user.name + "!";
    show("welcome");
  } else {
    const params = new URLSearchParams(window.location.search);
    show(params.get("screen") === "login" ? "login" : "register");
  }
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("a, button");
  if (!el) return;
  const id = el.id;
  const action = el.dataset.action;

  if (id === "toLogin") {
    e.preventDefault();
    show("login");
  } else if (id === "toRegister") {
    e.preventDefault();
    show("register");
  } else if (id === "logout" || action === "logout") {
    e.preventDefault();
    localStorage.removeItem("currentUser");
    renderAuthNav();
    if (document.querySelector("#login")) show("login");
  } else if (action === "guest") {
    e.preventDefault();
    localStorage.removeItem("currentUser");
    startRedirect("Continuing as guest...", HOME);
  }
});

if (regForm) {
  const regMsg = document.querySelector("#regMsg");

  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    regMsg.textContent = "";
    const f = regForm.elements;
    try {
      if (!f.name.value.trim()) throw new Error("Name is required");
      if (f.password.value.length < 8)
        throw new Error("Password too short (min 8 chars)");
      if (f.password.value !== f.confirm.value)
        throw new Error("Passwords do not match");

      const email = f.email.value.trim().toLowerCase();
      if (!email) throw new Error("Email is required");
      if (getUsers().some((u) => u.email === email))
        throw new Error("Email already used");

      const users = [
        ...getUsers(),
        {
          name: f.name.value.trim(),
          email,
          password: f.password.value,
        },
      ];
      localStorage.setItem("users", JSON.stringify(users));
      regForm.reset();
      show("login");
      const logMsg = document.querySelector("#logMsg");
      logMsg.textContent = "Account created! Please log in.";
      logMsg.classList.add("success");
    } catch (error) {
      regMsg.textContent = error.message;
    }
  });
}

if (logForm) {
  const logMsg = document.querySelector("#logMsg");

  logForm.addEventListener("submit", (e) => {
    e.preventDefault();
    logMsg.textContent = "";
    logMsg.classList.remove("success");
    const f = logForm.elements;
    const mail = f.email.value.trim().toLowerCase();
    const user = getUsers().find((u) => u.email === mail);
    if (user?.password === f.password.value) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      logForm.reset();
      startRedirect("Welcome back, " + user.name + "! Redirecting...", HOME);
    } else {
      logMsg.textContent = "Wrong email or password";
    }
  });
}

if (toggle) {
  const setTheme = (name) => {
    const dark = name === "dark";
    root.dataset.theme = name;
    toggle.textContent = dark ? "Light" : "Dark";
    localStorage.setItem("theme", name);
  };

  const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
  const saved = localStorage.getItem("theme");
  setTheme(saved ?? (systemDark ? "dark" : "light"));

  toggle.addEventListener("click", () => {
    const dark = root.dataset.theme === "dark";
    setTheme(dark ? "light" : "dark");
  });
}
