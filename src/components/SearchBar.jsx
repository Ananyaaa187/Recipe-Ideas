import React, { useState } from "react";

export default function SearchBar({ onSearch, mode }) {
  const [value, setValue] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder={
          mode === "dish"
            ? "Search recipes by name (e.g. chicken, pasta)..."
            : "Enter an ingredient (e.g. egg, beef, rice)..."
        }
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}
