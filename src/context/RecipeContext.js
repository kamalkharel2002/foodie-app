import React, { createContext, useContext, useState } from 'react';
import { sampleRecipes } from '../data/sampleRecipes';

const RecipeContext = createContext();

export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState(sampleRecipes);
  const [favorites, setFavorites] = useState([]);

  const addRecipe = (recipe) => {
    const newRecipe = {
      ...recipe,
      id: Date.now().toString(),
      rating: 0,
      isUserRecipe: true,
      author: 'You',
      image:
        recipe.image ||
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    };
    setRecipes((prev) => [newRecipe, ...prev]);
  };

  const deleteRecipe = (id) => {
    setRecipes((prev) => prev.filter((r) => r.id !== id));
    setFavorites((prev) => prev.filter((fid) => fid !== id));
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  const isFavorite = (id) => favorites.includes(id);

  const favoriteRecipes = recipes.filter((r) => favorites.includes(r.id));
  const userRecipes = recipes.filter((r) => r.isUserRecipe);

  return (
    <RecipeContext.Provider
      value={{
        recipes,
        favorites,
        favoriteRecipes,
        userRecipes,
        addRecipe,
        deleteRecipe,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export const useRecipes = () => useContext(RecipeContext);