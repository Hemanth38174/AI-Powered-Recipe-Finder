import React, { useState, useEffect } from "react";
import "./App.css"; // Make sure to style modal and background

const API_KEY = "d08e3c3c5436473b8f31fc13dac2bb45"; // Replace with your Spoonacular API key

function App() {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchRecipes = async () => {
    if (!ingredients.trim()) return;
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/findByIngredients?ingredients=${ingredients}&number=20&apiKey=${API_KEY}`
      );
      const data = await response.json();
      setRecipes(data);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecipeDetails = async (id) => {
    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
      );
      const data = await response.json();
      setSelectedRecipe(data);
    } catch (error) {
      console.error("Error fetching recipe details:", error);
    }
  };

  return (
    <div
      className="app"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
        backgroundSize: "cover",
        minHeight: "100vh",
        padding: "20px",
        color: "white",
      }}
    >
      <h1>🍽️ Recipe Finder</h1>

      {/* Search Section */}
      <div className="search-container">
        <input
          type="text"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder="Enter ingredients (comma separated)"
        />
        <button onClick={fetchRecipes}>🔍 Search Recipes</button>
      </div>

      {/* Loading */}
      {loading && <p className="loading">🔄 Loading delicious recipes...</p>}

      {/* Recipes List */}
      <div className="recipes-grid">
        {recipes.length > 0 ? (
          recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="recipe-card"
              onClick={() => fetchRecipeDetails(recipe.id)}
            >
              <img src={recipe.image} alt={recipe.title} />
              <h3>{recipe.title}</h3>
            </div>
          ))
        ) : (
          !loading && (
            ingredients.trim() ? 
              <p>No recipes found. Try different ingredients.</p> : 
              <p>Enter some ingredients to find delicious recipes!</p>
          )
        )}
      </div>

      {/* Recipe Modal */}
      {selectedRecipe && (
        <div className="modal">
          <div className="modal-content">
            <button className="close-btn" onClick={() => setSelectedRecipe(null)}>
              ❌
            </button>
            <h2>{selectedRecipe.title}</h2>
            <img src={selectedRecipe.image} alt={selectedRecipe.title} />
            <p><strong>Ready in:</strong> {selectedRecipe.readyInMinutes} minutes</p>
            <p><strong>Servings:</strong> {selectedRecipe.servings}</p>

            <h3>Ingredients:</h3>
            <ul>
              {selectedRecipe.extendedIngredients?.map((ing, i) => (
                <li key={i}>{ing.original}</li>
              ))}
            </ul>

            <h3>Instructions:</h3>
            {selectedRecipe.instructions ? (
              <div
                dangerouslySetInnerHTML={{
                  __html: selectedRecipe.instructions,
                }}
              />
            ) : (
              <p>No instructions available.</p>
            )}

            {selectedRecipe.sourceUrl && (
              <p>
                <a
                  href={selectedRecipe.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "yellow" }}
                >
                  View Original Recipe
                </a>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
