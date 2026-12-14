const base = document.body.dataset.base || "";
const user = JSON.parse(sessionStorage.getItem("user") || "null");

if (!user) {
  location.href = base + "splash.html";
} else if (user.guest) {
  // A guest sees Log in / Register instead of a greeting and Log out.
  const bar = document.querySelector("#welcome").parentElement;
  bar.innerHTML = `<a href="${base}login.html">Log in</a> | <a href="${base}register.html">Register</a>`;
} else {
  document.querySelector("#welcome").textContent = `Hello, ${user.name}`;
  document.querySelector("#logout").addEventListener("click", () => {
    sessionStorage.removeItem("user");
    location.href = base + "splash.html";
  });
}
