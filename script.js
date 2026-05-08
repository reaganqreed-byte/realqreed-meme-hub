const memeGallery = document.getElementById("meme-gallery");
const memeForm = document.getElementById("meme-form");
const memeUrlInput = document.getElementById("meme-url");
const memeTitleInput = document.getElementById("meme-title");

const memes = [
  {
    title: "When the deadline is tomorrow",
    url: "https://i.imgur.com/q4Z8FRV.jpeg",
  },
  {
    title: "That feeling after fixing a bug",
    url: "https://i.imgur.com/1X4qZ8g.jpeg",
  },
  {
    title: "Monday mood",
    url: "https://i.imgur.com/E0Y6F1J.jpeg",
  },
];

function renderMemes() {
  memeGallery.innerHTML = "";
  memes.forEach((meme) => {
    const card = document.createElement("article");
    card.className = "meme-card";

    card.innerHTML = `
      <a class="meme-link" href="${meme.url}" target="_blank" rel="noopener noreferrer">
        <img src="${meme.url}" alt="${meme.title}" loading="lazy" />
      </a>
      <div class="meme-info">
        <h3 class="meme-title">${meme.title}</h3>
        <a class="meme-link" href="${meme.url}" target="_blank" rel="noopener noreferrer">Open image</a>
      </div>
    `;

    memeGallery.appendChild(card);
  });
}

memeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const url = memeUrlInput.value.trim();
  const title = memeTitleInput.value.trim();

  if (!url || !title) {
    return;
  }

  memes.unshift({ title, url });
  renderMemes();
  memeForm.reset();
  memeUrlInput.focus();
});

renderMemes();
