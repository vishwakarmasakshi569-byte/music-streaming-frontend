import { Play } from "lucide-react";
import { useLiked } from "../context/LikedContext";
import { useAudio } from "../context/AudioContext";

export default function Liked() {
  const { likedSongs } = useLiked();
  const { playTrack } = useAudio();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">❤️ Liked Songs</h1>
      <p className="text-zinc-400 mb-8">
        Songs you’ve added to your favorites
      </p>

      {/* 🟡 Empty State */}
      {likedSongs.length === 0 && (
        <div className="mt-20 text-center text-zinc-400">
          <p className="text-lg mb-2">No liked songs yet</p>
          <p className="text-sm">
            Tap the ❤️ icon on songs to add them here
          </p>
        </div>
      )}

      {/* 🟢 Liked Songs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {likedSongs.map((song) => (
          <div
            key={song.id}
            className="group bg-zinc-900 rounded-xl p-4 hover:bg-zinc-800 transition cursor-pointer relative"
            onClick={() => playTrack(song, likedSongs)}
          >
            {/* ▶ Play on hover */}
            <button
              className="absolute top-3 right-3 bg-green-500 text-black p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <Play size={16} />
            </button>

            <div className="mb-4 h-32 bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-500 text-sm">
              Album Art
            </div>

            <p className="font-semibold truncate">{song.title}</p>
            <p className="text-sm text-zinc-400 truncate">
              {song.artist}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
