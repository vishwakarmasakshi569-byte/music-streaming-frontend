import React from "react";
import { useEffect, useState } from "react";
import SearchBar from "../components/ui/SearchBar";

export default function PodcastList() {
  const [podcasts, setPodcasts] = useState([]);
  const [search, setSearch] = useState("");

  // Fetch all podcasts (default)
  const fetchAllPodcasts = async () => {
    const res = await fetch("http://localhost:5000/podcasts");
    const data = await res.json();
    setPodcasts(data);
  };

  // Fetch search results
  const fetchSearchResults = async () => {
    const res = await fetch(
      `http://localhost:5000/search?q=${search}`
    );
    const data = await res.json();
    setPodcasts(data);
  };

  // Debounced search
  useEffect(() => {
    if (!search) {
      fetchAllPodcasts();
      return;
    }

    const timer = setTimeout(() => {
      fetchSearchResults();
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Initial load
  useEffect(() => {
    fetchAllPodcasts();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Podcasts</h1>

      {/* Search Input */}
      <SearchBar onSearch={setSearch} />

      {/* Podcast List */}
      <div className="mt-6 space-y-6">
        {podcasts.map((podcast) => (
          <div
            key={podcast.id}
            className="border p-4 rounded shadow-sm"
          >
            <img
              src={podcast.cover_image}
              alt={podcast.title}
              width="150"
            />
            <h3 className="text-lg font-semibold mt-2">
              {podcast.title}
            </h3>
            <p className="text-gray-600">
              {podcast.description}
            </p>

            <a
              href={`/podcasts/${podcast.id}`}
              className="text-indigo-600 mt-2 inline-block"
            >
              Open
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
