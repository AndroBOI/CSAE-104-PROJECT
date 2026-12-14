import { notices } from "./notices.js";

const list = document.querySelector("#list");
const search = document.querySelector("#search");
const empty = document.querySelector("#empty");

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

render(notices);

search.addEventListener("input", () => {
  const text = search.value.toLowerCase();
  const matches = notices.filter((n) => n.title.toLowerCase().includes(text));
  render(matches);
});

// A new notice is added to the page only. It is gone after a refresh, because
// nothing saves it yet.
const form = document.querySelector("#submit form");
let nextId = Math.max(0, ...notices.map((n) => n.id)) + 1;

const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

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
  list.firstElementChild.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
});
