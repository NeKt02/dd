document.addEventListener("DOMContentLoaded", () => {
  const cards_container = document.querySelector(".cards-container");

  function stripHtml(html) {
    return (html || "").replace(/<[^>]*>/g, "");
  }

  function clamp(text, max = 350) {
    const t = (text || "").trim();
    return t.length > max ? t.slice(0, max).trim() + "..." : t;
  }

  async function translateEnToUk(text) {
    const safe = encodeURIComponent(text);
    const url = `https://api.mymemory.translated.net/get?q=${safe}&langpair=en|uk`;
    const res = await fetch(url);
    const data = await res.json();
    return data.responseData.translatedText;
  }

  async function LoadCards() {
    const url =
      "https://api.spoonacular.com/recipes/random?apiKey=b587715be60e4e58a50b637037458d1e&number=2";

    const res = await fetch(url);
    const data = await res.json();
    const recipes = data.recipes;

    const cleanSummaries = recipes.map(r => clamp(stripHtml(r.summary), 300));

    const titlesUk = await Promise.all(recipes.map(r => translateEnToUk(r.title)));
    const summariesUk = await Promise.all(cleanSummaries.map(s => translateEnToUk(s)));

    cards_container.innerHTML = recipes
      .map((recipe, i) => `
        <div class="card">
          <img src="${recipe.image}" alt="${recipe.title}">
          <h2>${titlesUk[i]}</h2>
          <p>${summariesUk[i]}</p>
        </div>
      `)
      .join("");
  }

  LoadCards();
});