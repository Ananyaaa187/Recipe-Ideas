import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";
import RecipeModal from "./components/RecipeModal";

export default function App() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("dish"); // "dish" or "ingredient"
  const [selected, setSelected] = useState(null);
  const [randomRecipe, setRandomRecipe] = useState(null);

  const handleRandom = async () => {
    try {
      const res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
      const data = await res.json();
      if (data.meals && data.meals.length > 0) {
        setRandomRecipe(data.meals[0]);
      }
    } catch (err) {
      console.error("Failed to fetch random recipe", err);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🍴 Recipe Finder</h1>
        <p>Find meals by dish name or by ingredient</p>

        {/* Mode toggle */}
        <div className="modes">
          <button
            className={mode === "dish" ? "active" : ""}
            onClick={() => setMode("dish")}
          >
            Search by Dish
          </button>
          <button
            className={mode === "ingredient" ? "active" : ""}
            onClick={() => setMode("ingredient")}
          >
            Search by Ingredient
          </button>
          <button onClick={handleRandom}>🎲 Surprise Me!</button>
        </div>
      </header>

      <SearchBar onSearch={setQuery} mode={mode} />

      {/* Show results */}
      <RecipeList query={query} mode={mode} onSelect={setSelected} />

      {/* Show random recipe modal */}
      {randomRecipe && (
        <RecipeModal recipe={randomRecipe} onClose={() => setRandomRecipe(null)} />
      )}

      {/* Show selected recipe modal */}
      {selected && <RecipeModal recipe={selected} onClose={() => setSelected(null)} />}

      <footer className="footer">
        <small>Built with ❤️ using TheMealDB</small>
      </footer>
    </div>
  );
}
