const form = document.querySelector("#login");
const message = document.querySelector("#message");

if (new URLSearchParams(location.search).get("registered")) {
  message.className = "ok";
  message.textContent = "Account created. Please log in.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = form.elements.email.value.trim().toLowerCase();
  const password = form.elements.password.value;

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find((u) => u.email === email);

  if (!user || password.length < 8) {
    message.className = "error";
    message.textContent = "The email or password is not right.";
    return;
  }

  sessionStorage.setItem("user", JSON.stringify(user));
  location.href = "week4.html";
});
