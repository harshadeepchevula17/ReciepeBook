import React from "react";

function RecipeCard({ recipe }) {
  const { strMeal, strCategory, strMealThumb, strSource } = recipe;

  return (
    <div className="card">
      <img src={strMealThumb} alt={strMeal} className="card-image" />

      <div className="card-body">
        <h3 className="meal-title">{strMeal}</h3>

        {/* View Recipe button below the title */}
        {strSource && (
          <a
            href={strSource}
            target="_blank"
            rel="noopener noreferrer"
            className="view-btn"
          >
            View Recipe
          </a>
        )}

        {/* Category below the button */}
        <span className="category">{strCategory}</span>
      </div>
    </div>
  );
}

export default RecipeCard;
