const user = JSON.parse(sessionStorage.getItem("user") || "null");

if (user) {
  location.href = "week5.html";
} else {
  setTimeout(() => {
    document.querySelector("#loading").hidden = true;
    document.querySelector("#choices").hidden = false;
  }, 2000);
}
