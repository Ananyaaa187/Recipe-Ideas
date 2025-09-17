import React from "react";

export default function RecipeModal({ recipe, onClose }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close" onClick={onClose}>×</button>
        <h2>{recipe.strMeal}</h2>
        <img src={recipe.strMealThumb} alt={recipe.strMeal} />

        <p><strong>Category:</strong> {recipe.strCategory}</p>
        <p><strong>Area:</strong> {recipe.strArea}</p>

        <h3>Ingredients</h3>
        <ul>
          {Array.from({ length: 20 }, (_, i) => i + 1)
            .map((n) => {
              const ing = recipe[`strIngredient${n}`];
              const measure = recipe[`strMeasure${n}`];
              if (ing && ing.trim()) {
                return <li key={n}>{ing} - {measure}</li>;
              }
              return null;
            })}
        </ul>

        <h3>Instructions</h3>
        <p>{recipe.strInstructions}</p>

        {recipe.strYoutube && (
          <p>
            ▶️ <a href={recipe.strYoutube} target="_blank" rel="noreferrer">Watch on YouTube</a>
          </p>
        )}
      </div>
    </div>
  );
}
