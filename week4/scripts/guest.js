
document.querySelector("#back").addEventListener("click", () => {
  if (!sessionStorage.getItem("user")) {
    sessionStorage.setItem("user", JSON.stringify({ name: "Guest", guest: true }));
  }
});
