import { useState, useEffect } from 'react';
import RecipeCard from './assets/components/RecipeCard';
import Searchbar from './assets/components/Searchbar';

import './App.css';


const apiurl = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [query, setQuery] = useState("");

  const [recipes, setRecipes] = useState([]);

  // Function to fetch recipes from API
  const searchRecipes = async () => {
    setIsLoading(true);
    const url = apiurl + query;
    const res = await fetch(url);
    const data = await res.json();
    setRecipes(data.meals || []); // handles null results safely
    setIsLoading(false);
  };

  useEffect(() => {
    searchRecipes();
  }, []);
  const handlesubmit= event=>{
    event.preventDefault();
    searchRecipes()
  }

  return (
    <div className="container">
      <h2>Our Recipe App</h2>
      <Searchbar handlesubmit={handlesubmit} onChange={event=> setQuery(event.target.value)}
        isLoading={isLoading} value={query}/>

      <div className="recipes">
        {recipes.length > 0
          ? recipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))
          : "No Recipes Found!"}
      </div>
    </div>
  );
}

export default App;
