import React from "react";
import { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <input
      type="text"
      placeholder="Search songs or podcasts..."
      value={query}
      onChange={handleChange}
      className="w-full p-3 border rounded-md outline-none focus:ring-2 focus:ring-indigo-500"
    />
  );
}
