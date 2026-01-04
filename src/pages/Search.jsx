import { Search, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { useAudio } from "../context/AudioContext";
import { useLiked } from "../context/LikedContext";

export default function SearchPage() {
  const { playTrack } = useAudio();
  const { toggleLike, isLiked } = useLiked();

  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 iTunes API call
  useEffect(() => {
    if (!query) {
      setSongs([]);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);

      fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(
          query
        )}&media=music&limit=12`
      )
        .then((res) => res.json())
        .then((data) => {
          const mapped = data.results.map((track) => ({
            id: track.trackId,
            title: track.trackName,
            artist: track.artistName,
            image: track.artworkUrl100,
            audioUrl: track.previewUrl, // 🎧 REAL AUDIO
          }));
          setSongs(mapped);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }, 500); // debounce

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Search</h1>

      {/* 🔍 Search Input */}
      <div className="relative mb-8">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
          size={18}
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Hindi songs or artists..."
          className="w-full bg-zinc-900 pl-10 pr-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {loading && <p className="text-zinc-400">Searching songs...</p>}

      {!loading && songs.length === 0 && query && (
        <p className="text-zinc-400">No results found.</p>
      )}

      {/* 🎵 Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {songs.map((song) => (
          <div
            key={song.id}
            className="relative flex items-center gap-4 p-4 rounded-lg hover:bg-zinc-800 cursor-pointer"
            onClick={() => playTrack(song, songs)}
          >
            <img
              src={song.image}
              alt={song.title}
              className="w-14 h-14 rounded"
            />

            <div className="flex-1">
              <p className="font-medium">{song.title}</p>
              <p className="text-sm text-zinc-400">{song.artist}</p>
            </div>

            {/* ❤️ Like */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleLike(song);
              }}
            >
              <Heart
                size={20}
                className={
                  isLiked(song.id)
                    ? "fill-green-500 text-green-500"
                    : "text-zinc-400 hover:text-white"
                }
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
