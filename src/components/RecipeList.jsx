import React, { useEffect, useState } from 'react';
import RecipeCard from './RecipeCard';

export default function RecipeList({ query, mode, onSelect }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setRecipes([]);
      return;
    }

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        let url = '';
        if (mode === 'dish') {
          url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
        } else if (mode === 'ingredient') {
          url = `https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`;
        }

        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setRecipes(data.meals || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [query, mode]);

  if (!query) return <div className="notice">Type something to search.</div>;
  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (recipes.length === 0)
    return (
      <div className="notice">
        No recipes found with that ingredient. Try another ingredient or click
        Surprise Me! 🎲
      </div>
    );

  return (
    <div className="grid">
      {recipes.map((r) => (
        <RecipeCard key={r.idMeal} recipe={r} onClick={() => onSelect(r)} />
      ))}
    </div>
  );
}
