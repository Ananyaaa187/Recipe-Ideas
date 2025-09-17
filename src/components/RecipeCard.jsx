import React from "react";

export default function RecipeCard({ recipe, onClick }) {
  return (
    <article className="card" onClick={onClick}>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <div className="card-body">
        <h3>{recipe.strMeal}</h3>
        <p>{recipe.strCategory} • {recipe.strArea}</p>
      </div>
    </article>
  );
}
