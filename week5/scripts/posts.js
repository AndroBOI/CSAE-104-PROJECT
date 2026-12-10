const statusEl = document.querySelector("#status");
const postsEl = document.querySelector("#posts");
const emptyEl = document.querySelector("#empty");
const search = document.querySelector("#search");
let allPosts = [];

function render(posts) {
  postsEl.innerHTML = "";
  posts.slice(0, 10).forEach((p) => {
    const card = document.createElement("article");
    card.className = "notice general";
    card.innerHTML = `<h3>${p.title}</h3><p>${p.body}</p>`;
    postsEl.appendChild(card);
  });
  emptyEl.classList.toggle("hidden", posts.length > 0);
}

async function loadPosts() {
  statusEl.textContent = "Loading...";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!res.ok) throw new Error(`Server answered ${res.status}`);
    allPosts = await res.json();
    statusEl.textContent = "";
    render(allPosts);
  } catch (err) {
    console.error(err);
    statusEl.textContent = "Sorry, the posts could not be loaded. Please try again.";
  }
}

loadPosts();

search.addEventListener("input", () => {
  if (allPosts.length === 0) return;
  const text = search.value.toLowerCase();
  render(allPosts.filter((p) => p.title.toLowerCase().includes(text)));
});
