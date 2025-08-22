const API_BASE = "https://www.themealdb.com/api/json/v1/1";

const els = {
  form: document.getElementById("search-form"),
  input: document.getElementById("search-input"),
  results: document.getElementById("results"),
  empty: document.getElementById("empty-state"),
  loading: document.getElementById("loading"),
  random: document.getElementById("random-btn"),
  favoritesBtn: document.getElementById("favorites-btn"),
  chips: document.getElementById("quick-tags"),
  modal: document.getElementById("recipe-modal"),
  modalTitle: document.getElementById("modal-title"),
  modalBody: document.getElementById("modal-body"),
  modalClose: document.getElementById("modal-close"),
  favToggle: document.getElementById("fav-toggle"),
  openSource: document.getElementById("open-source"),
};

let currentMeals = [];
let showingFavorites = false;
let selectedMeal = null;

// ---- Utilities ----
function setLoading(show){
  els.loading.classList.toggle("hidden", !show);
}
function setEmpty(show){
  els.empty.classList.toggle("hidden", !show);
}
function getFavorites(){
  try{ return JSON.parse(localStorage.getItem("favorites")||"[]"); }catch{ return [] }
}
function isFav(id){
  return getFavorites().includes(id);
}
function toggleFav(id){
  const favs = new Set(getFavorites());
  if(favs.has(id)) favs.delete(id);
  else favs.add(id);
  localStorage.setItem("favorites", JSON.stringify([...favs]));
}

// Build ingredients list from TheMealDB fields
function extractIngredients(meal){
  const list = [];
  for(let i=1;i<=20;i++){
    const ing = meal[`strIngredient${i}`]?.trim();
    const meas = meal[`strMeasure${i}`]?.trim();
    if(ing){ list.push(`${ing}${meas ? ` — ${meas}`: ""}`); }
  }
  return list;
}

function mealCard(meal){
  const { idMeal, strMeal, strCategory, strArea, strMealThumb } = meal;
  const fav = isFav(idMeal);
  return `
    <article class="card" data-id="${idMeal}">
      <img src="${strMealThumb}" alt="${strMeal}" loading="lazy">
      <div class="content">
        <h3 title="${strMeal}">${strMeal}</h3>
        <div class="badges">
          ${strCategory?`<span class="badge">${strCategory}</span>`:""}
          ${strArea?`<span class="badge">${strArea}</span>`:""}
        </div>
      </div>
      <div class="actions">
        <button class="icon-btn view-btn">View</button>
        <button class="icon-btn ${fav?"danger":""} fav-btn" title="${fav?"Remove from":"Add to"} favorites">★</button>
      </div>
    </article>
  `;
}

function renderMeals(meals){
  currentMeals = meals || [];
  if(!currentMeals.length){
    els.results.innerHTML = "";
    setEmpty(true);
    return;
  }
  setEmpty(false);
  els.results.innerHTML = currentMeals.map(mealCard).join("");
}

// ---- API calls ----
async function searchByName(q){
  setLoading(true);
  try{
    const res = await fetch(`${API_BASE}/search.php?s=${encodeURIComponent(q)}`);
    const data = await res.json();
    return data.meals || [];
  }catch(e){
    console.error(e);
    return [];
  }finally{
    setLoading(false);
  }
}

async function getRandom(){
  setLoading(true);
  try{
    const res = await fetch(`${API_BASE}/random.php`);
    const data = await res.json();
    return data.meals || [];
  }catch(e){
    console.error(e);
    return [];
  }finally{
    setLoading(false);
  }
}

async function lookupById(id){
  try{
    const res = await fetch(`${API_BASE}/lookup.php?i=${id}`);
    const data = await res.json();
    return data.meals?.[0] || null;
  }catch(e){
    console.error(e);
    return null;
  }
}

// ---- Modal ----
function openModal(meal){
  selectedMeal = meal;
  els.modalTitle.textContent = meal.strMeal;
  const ingredients = extractIngredients(meal);
  const yt = meal.strYoutube ? `<p><a href="${meal.strYoutube}" target="_blank" rel="noreferrer">Watch on YouTube</a></p>`:"";
  const src = meal.strSource ? meal.strSource : "#";
  els.openSource.href = src;

  els.favToggle.textContent = isFav(meal.idMeal) ? "★ Remove from Favorites" : "★ Add to Favorites";

  els.modalBody.innerHTML = `
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="width:100%;border-radius:.8rem;max-height:320px;object-fit:cover"/>
    <div>
      <p class="muted">${meal.strCategory?meal.strCategory:""}${meal.strArea?` • ${meal.strArea}`:""}</p>
      <h3>Ingredients</h3>
      <ul>${ingredients.map(i=>`<li>${i}</li>`).join("")}</ul>
      <h3>Instructions</h3>
      <p class="instructions" style="white-space:pre-wrap;line-height:1.6">${meal.strInstructions}</p>
      ${yt}
    </div>
  `;
  els.modal.showModal();
}

function closeModal(){
  els.modal.close();
  selectedMeal = null;
}

// ---- Event handlers ----
els.form.addEventListener("submit", async (e)=>{
  e.preventDefault();
  showingFavorites = false;
  const q = els.input.value.trim();
  if(!q){ renderMeals([]); setEmpty(true); return; }
  const meals = await searchByName(q);
  renderMeals(meals);
});

els.random.addEventListener("click", async ()=>{
  showingFavorites = false;
  const meals = await getRandom();
  renderMeals(meals);
});

els.chips.addEventListener("click", async (e)=>{
  const btn = e.target.closest(".chip");
  if(!btn) return;
  els.input.value = btn.dataset.q;
  const meals = await searchByName(btn.dataset.q);
  renderMeals(meals);
});

els.results.addEventListener("click", async (e)=>{
  const card = e.target.closest(".card");
  if(!card) return;
  const id = card.dataset.id;

  if(e.target.closest(".view-btn")){
    const full = await lookupById(id);
    if(full) openModal(full);
    return;
  }
  if(e.target.closest(".fav-btn")){
    toggleFav(id);
    // re-render to update icon state
    renderMeals(currentMeals);
    return;
  }
});

els.modalClose.addEventListener("click", closeModal);

els.favToggle.addEventListener("click", ()=>{
  if(!selectedMeal) return;
  toggleFav(selectedMeal.idMeal);
  els.favToggle.textContent = isFav(selectedMeal.idMeal) ? "★ Remove from Favorites" : "★ Add to Favorites";
});

els.favoritesBtn.addEventListener("click", async ()=>{
  const favIds = getFavorites();
  showingFavorites = true;
  if(!favIds.length){
    renderMeals([]);
    setEmpty(true);
    els.empty.textContent = "No favorites yet. Add some recipes with the ★ button.";
    return;
  }
  // Fetch all favorites (sequential to keep it simple; could be Promise.all)
  setLoading(true);
  const meals = [];
  for(const id of favIds){
    const m = await lookupById(id);
    if(m) meals.push(m);
  }
  setLoading(false);
  renderMeals(meals);
  els.empty.textContent = "No favorites yet. Add some recipes with the ★ button.";
});

// Initial UI
setEmpty(true);
