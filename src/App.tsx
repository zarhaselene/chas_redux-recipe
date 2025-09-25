import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useSearchRecipesQuery } from "./features/recipes/recipesApi";
import {
  addFavorite,
  removeFavorite,
  clearFavorites,
} from "./features/favorites/favoritesSlice";
import type { RootState, AppDispatch } from "./app/store";
import type { Recipe } from "./types/recipe";
import "./App.css";

function App() {
  const [query, setQuery] = useState("pasta");

  const { data, isError, error, isFetching } = useSearchRecipesQuery({
    q: query,
  });

  const favorites = useSelector((state: RootState) => state.favorites.items);
  const dispatch = useDispatch<AppDispatch>();

  const isFavorite = (recipeId: number) => {
    return favorites.some((fav) => fav.id === recipeId);
  };

  const handleToggleFavorite = (recipe: Recipe) => {
    if (isFavorite(recipe.id)) {
      dispatch(removeFavorite(recipe.id));
    } else {
      dispatch(addFavorite({ id: recipe.id, title: recipe.name }));
    }
  };

  const handleRemoveFavorite = (favoriteId: number) => {
    dispatch(removeFavorite(favoriteId));
  };

  const handleClearFavorites = () => {
    dispatch(clearFavorites());
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>Recipe Search App</h1>

      {/* Search Section */}
      <div style={{ marginBottom: "30px" }}>
        <h2>Search Recipes</h2>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for recipes..."
          style={{
            padding: "10px",
            fontSize: "16px",
            width: "300px",
            marginRight: "10px",
          }}
        />

        {/* Loading/Error states */}
        {isFetching && <p>Loading recipes...</p>}
        {isError && (
          <p style={{ color: "red" }}>
            Error loading recipes:{" "}
            {error && "status" in error ? error.status : "Unknown error"}
          </p>
        )}
      </div>

      {/* Recipe Results */}
      <div style={{ marginBottom: "40px" }}>
        <h2>Recipe Results</h2>
        {data?.recipes && data.recipes.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gridTemplateRows: "repeat(2, 1fr)",
              gap: "20px",
            }}
          >
            {data.recipes.slice(0, 16).map((recipe) => (
              <div
                key={recipe.id}
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "15px",
                  backgroundColor: "#f9f9f9",
                }}
              >
                <h3>{recipe.name}</h3>
                <p>
                  <strong>Cuisine:</strong> {recipe.cuisine}
                </p>
                <p>
                  <strong>Difficulty:</strong> {recipe.difficulty}
                </p>
                <p>
                  <strong>Meal Type:</strong> {recipe.mealType.join(", ")}
                </p>
                <button
                  onClick={() => handleToggleFavorite(recipe)}
                  style={{
                    padding: "8px 16px",
                    backgroundColor: isFavorite(recipe.id)
                      ? "#ff4444"
                      : "#4CAF50",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  {isFavorite(recipe.id)
                    ? "Remove from Favorites"
                    : "Add to Favorites"}
                </button>
              </div>
            ))}
          </div>
        ) : (
          !isFetching && <p>No recipes found.</p>
        )}
      </div>

      {/* Favorites Section */}
      <div>
        <h2>Favorites ({favorites.length})</h2>
        {favorites.length > 0 ? (
          <div>
            <button
              onClick={handleClearFavorites}
              style={{
                padding: "10px 20px",
                backgroundColor: "#ff4444",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                marginBottom: "20px",
              }}
            >
              Clear All Favorites
            </button>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                gap: "15px",
              }}
            >
              {favorites.map((favorite) => (
                <div
                  key={favorite.id}
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    padding: "10px",
                    backgroundColor: "#fff3cd",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>{favorite.title}</span>
                  <button
                    onClick={() => handleRemoveFavorite(favorite.id)}
                    style={{
                      padding: "5px 10px",
                      backgroundColor: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p>No favorites yet. Add some recipes to your favorites!</p>
        )}
      </div>
    </div>
  );
}

export default App;
