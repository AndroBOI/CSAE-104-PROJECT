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
