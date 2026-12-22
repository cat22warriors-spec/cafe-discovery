const cafes = [
  {
    id: 1,
    name: "Little Morning",
    area: "東京",
    district: "代官山",
    mood: "落ち着いた",
    badge: "モーニング",
    image: "assets/cafe-1.svg",
    description: "朝の光が差し込む、木の温もりを感じる小さな一軒。",
    address: "東京都渋谷区猿楽町",
    hours: "8:00–18:00",
    price: "¥¥",
  },
  {
    id: 2,
    name: "glow coffee",
    area: "東京",
    district: "清澄白河",
    mood: "スタイリッシュ",
    badge: "スペシャルティ",
    image: "assets/cafe-2.svg",
    description: "白壁とコンクリートの静かな空間で味わう自家焙煎コーヒー。",
    address: "東京都江東区白河",
    hours: "10:00–20:00",
    price: "¥¥",
  },
  {
    id: 3,
    name: "Maison Élan",
    area: "神奈川",
    district: "鎌倉",
    mood: "レトロ",
    badge: "スイーツ",
    image: "assets/cafe-3.svg",
    description: "古民家を改装した、鎌倉らしいゆったりした時間を愉しむ店。",
    address: "神奈川県鎌倉市小町",
    hours: "9:30–17:30",
    price: "¥¥",
  },
  {
    id: 4,
    name: "NOON",
    area: "東京",
    district: "蔵前",
    mood: "デザイン",
    badge: "ブランチ",
    image: "assets/cafe-4.svg",
    description: "季節の食材を活かしたランチと、アートのような空間。",
    address: "東京都台東区蔵前",
    hours: "11:00–19:00",
    price: "¥¥¥",
  },
  {
    id: 5,
    name: "Sea Terrace",
    area: "神奈川",
    district: "葉山",
    mood: "海の近く",
    badge: "テラス",
    image: "assets/cafe-5.svg",
    description: "潮風と緑を感じるテラス席で、ゆっくりとした休日を。",
    address: "神奈川県三浦郡葉山町",
    hours: "9:00–18:00",
    price: "¥¥",
  },
  {
    id: 6,
    name: "Hana & Brew",
    area: "東京",
    district: "代々木上原",
    mood: "落ち着いた",
    badge: "作業もOK",
    image: "assets/cafe-6.svg",
    description: "花と緑に囲まれた、静かな読書や作業にちょうどいい場所。",
    address: "東京都渋谷区上原",
    hours: "8:30–21:00",
    price: "¥¥",
  },
];

const state = { area: "すべて", mood: "すべて", query: "", favoritesOnly: false, sort: "おすすめ順" };
const grid = document.getElementById("cafeGrid");
const emptyState = document.getElementById("emptyState");
const filterMenu = document.getElementById("filterMenu");
const favoriteCount = document.getElementById("favoriteCount");
const favorites = new Set(JSON.parse(localStorage.getItem("cafe-favorites") || "[]"));

function cardTemplate(cafe) {
  const isFavorite = favorites.has(cafe.id);
  return `
    <article class="cafe-card" data-id="${cafe.id}" tabindex="0" aria-label="${cafe.name}の詳細を見る">
      <div class="card-image">
        <img src="${cafe.image}" alt="${cafe.name}" loading="lazy" />
        <span class="card-badge">${cafe.badge}</span>
        <button class="favorite-button ${isFavorite ? "active" : ""}" type="button" aria-label="${cafe.name}をお気に入り" data-favorite="${cafe.id}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78a5.5 5.5 0 0 0 1.06-8.84Z"/></svg>
        </button>
      </div>
      <div class="card-info">
        <div class="card-meta"><span>${cafe.area}</span><span class="dot"></span><span>${cafe.district}</span></div>
        <h3>${cafe.name}</h3>
        <p class="card-description">${cafe.description}</p>
      </div>
    </article>`;
}

function render() {
  let results = cafes.filter(cafe => {
    const matchesArea = state.area === "すべて" || cafe.area === state.area;
    const matchesMood = state.mood === "すべて" || cafe.mood === state.mood;
    const haystack = `${cafe.name} ${cafe.area} ${cafe.district} ${cafe.mood} ${cafe.description}`;
    const matchesQuery = haystack.toLowerCase().includes(state.query.toLowerCase());
    const matchesFavorites = !state.favoritesOnly || favorites.has(cafe.id);
    return matchesArea && matchesMood && matchesQuery && matchesFavorites;
  });
  if (state.sort === "名前順") results = [...results].sort((a, b) => a.name.localeCompare(b.name, "ja"));
  grid.innerHTML = results.map(cardTemplate).join("");
  emptyState.hidden = results.length !== 0;
  favoriteCount.textContent = favorites.size;
  document.getElementById("favoriteNav").classList.toggle("has-favorites", favorites.size > 0);
}

function openMenu(type, button) {
  const options = type === "area"
    ? ["すべて", "東京", "神奈川"]
    : ["すべて", "落ち着いた", "スタイリッシュ", "レトロ", "デザイン", "海の近く"];
  filterMenu.innerHTML = options.map(option => `<button class="menu-option" type="button" role="menuitem" data-option="${option}" data-type="${type}">${option}</button>`).join("");
  const rect = button.getBoundingClientRect();
  const filtersRect = document.querySelector(".filters").getBoundingClientRect();
  filterMenu.style.left = `${rect.left - filtersRect.left}px`;
  filterMenu.classList.toggle("open");
}

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => openMenu(button.dataset.filter, button));
});

filterMenu.addEventListener("click", event => {
  const option = event.target.closest("[data-option]");
  if (!option) return;
  if (option.dataset.type === "area") {
    state.area = option.dataset.option;
    document.getElementById("areaLabel").textContent = state.area === "すべて" ? "エリアを選択" : state.area;
  } else {
    state.mood = option.dataset.option;
    document.getElementById("moodLabel").textContent = state.mood === "すべて" ? "雰囲気を選択" : state.mood;
  }
  filterMenu.classList.remove("open");
  render();
});

document.getElementById("chipRow").addEventListener("click", event => {
  const chip = event.target.closest("[data-area]");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(item => item.classList.remove("active"));
  chip.classList.add("active");
  state.area = chip.dataset.area;
  document.getElementById("areaLabel").textContent = state.area === "すべて" ? "エリアを選択" : state.area;
  render();
});

document.getElementById("searchButton").addEventListener("click", () => {
  state.query = document.getElementById("searchInput").value.trim();
  render();
  document.getElementById("collections").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("searchInput").addEventListener("keydown", event => {
  if (event.key === "Enter") document.getElementById("searchButton").click();
});

document.getElementById("sortButton").addEventListener("click", event => {
  state.sort = state.sort === "おすすめ順" ? "名前順" : "おすすめ順";
  document.getElementById("sortLabel").textContent = state.sort;
  render();
});

document.getElementById("favoriteNav").addEventListener("click", () => {
  state.favoritesOnly = !state.favoritesOnly;
  document.getElementById("favoriteNav").setAttribute("aria-pressed", String(state.favoritesOnly));
  render();
  document.getElementById("collections").scrollIntoView({ behavior: "smooth" });
});

grid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    event.stopPropagation();
    const id = Number(favoriteButton.dataset.favorite);
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    localStorage.setItem("cafe-favorites", JSON.stringify([...favorites]));
    render();
    return;
  }
  const card = event.target.closest(".cafe-card");
  if (card) openDetail(Number(card.dataset.id));
});
grid.addEventListener("keydown", event => {
  const card = event.target.closest(".cafe-card");
  if (card && (event.key === "Enter" || event.key === " ")) openDetail(Number(card.dataset.id));
});

const dialog = document.getElementById("detailDialog");
function openDetail(id) {
  const cafe = cafes.find(item => item.id === id);
  document.getElementById("dialogContent").innerHTML = `
    <img class="dialog-image" src="${cafe.image}" alt="${cafe.name}" />
    <div class="dialog-body">
      <p class="eyebrow">${cafe.area} · ${cafe.district}</p>
      <h2>${cafe.name}</h2>
      <p>${cafe.description}</p>
      <div class="dialog-facts">
        <div class="dialog-fact"><span>住所</span><strong>${cafe.address}</strong></div>
        <div class="dialog-fact"><span>営業時間</span><strong>${cafe.hours}</strong></div>
        <div class="dialog-fact"><span>価格帯</span><strong>${cafe.price}</strong></div>
      </div>
    </div>`;
  dialog.showModal();
}
document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener("click", event => {
  if (!event.target.closest(".filter-row")) filterMenu.classList.remove("open");
});

render();
