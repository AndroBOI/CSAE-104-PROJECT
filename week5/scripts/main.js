const list = document.querySelector("#list");
const search = document.querySelector("#search");
const empty = document.querySelector("#empty");
const statusEl = document.querySelector("#status");
const form = document.querySelector("#submit form");

let notices = [];
let nextId = 1;
let loaded = false;

const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const createNotice = (n) => {
  const article = document.createElement("article");
  article.className = `notice ${n.category}${n.featured ? " featured" : ""}`;

  const title = document.createElement("h3");
  title.textContent = n.title;

  const meta = document.createElement("p");
  meta.className = "meta";

  const time = document.createElement("time");
  time.dateTime = n.date;
  time.textContent = n.dateText;

  const tag = document.createElement("span");
  tag.className = `tag tag-${n.category}`;
  tag.textContent = n.label;

  meta.append(time, " · ", tag);

  const message = document.createElement("p");
  message.textContent = n.message;

  article.append(title, meta, message);
  return article;
};

function render(items) {
  list.innerHTML = "";
  items.forEach((n) => {
    list.appendChild(createNotice(n));
  });
  empty.classList.toggle("hidden", items.length > 0);
}

// Lab 5: the notices now arrive with fetch, as they will from a real server later.
async function loadNotices() {
  statusEl.textContent = "Loading notices...";
  try {
    const res = await fetch("notices.json");
    if (!res.ok) throw new Error(`Server answered ${res.status}`);
    notices = await res.json();
    nextId = Math.max(0, ...notices.map((n) => n.id)) + 1;
    loaded = true;
    statusEl.textContent = "";
    render(notices);
  } catch (err) {
    console.error(err);
    statusEl.textContent =
      "Sorry, the notices could not be loaded. Please try again.";
    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = "Try again";
    retry.addEventListener("click", loadNotices);
    statusEl.append(" ", retry);
  }
}

search.addEventListener("input", () => {
  if (!loaded) return;
  const text = search.value.toLowerCase();
  render(notices.filter((n) => n.title.toLowerCase().includes(text)));
});

// A new notice is added to the page only. It is gone after a refresh, because
// nothing saves it yet. Lab 6 fixes that with an API.
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const f = form.elements;
  const title = f.title.value.trim();
  const message = f.message.value.trim();
  if (title === "" || message === "") return;

  const category = f.category.value;
  const date = f.date.value || new Date().toLocaleDateString("en-CA");

  notices.unshift({
    id: nextId++,
    title,
    message,
    date,
    dateText: formatDate(date),
    category,
    label: category.charAt(0).toUpperCase() + category.slice(1),
  });

  form.reset();
  search.value = "";
  render(notices);
  list.firstElementChild.scrollIntoView({ behavior: "smooth", block: "center" });
});

loadNotices();
