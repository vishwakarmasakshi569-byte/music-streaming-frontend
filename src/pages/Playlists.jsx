import { Plus, X } from "lucide-react";
import { useState } from "react";

export default function Playlists() {
  const [playlists, setPlaylists] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");

  const createPlaylist = () => {
    if (!name.trim()) return;

    setPlaylists([
      ...playlists,
      {
        id: Date.now(),
        name,
        tracks: [],
      },
    ]);

    setName("");
    setShowModal(false);
  };

  return (
    <div className="p-6 max-w-5xl relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">🎵 Playlists</h1>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-green-500 text-black px-4 py-2 rounded-lg font-medium hover:bg-green-400 transition"
        >
          <Plus size={18} />
          Create Playlist
        </button>
      </div>

      {/* Content */}
      {playlists.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 text-center">
          <p className="text-xl font-semibold mb-2">
            No playlists yet
          </p>
          <p className="text-zinc-400 mb-6">
            Create your first playlist to start adding songs
          </p>

          <button
            onClick={() => setShowModal(true)}
            className="bg-green-500 text-black px-6 py-2 rounded-lg font-medium hover:bg-green-400 transition"
          >
            Create Playlist
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 hover:bg-zinc-800 transition cursor-pointer"
            >
              <div className="h-32 bg-zinc-800 rounded mb-3" />
              <h3 className="font-semibold">{playlist.name}</h3>
              <p className="text-sm text-zinc-400">
                {playlist.tracks.length} songs
              </p>
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 w-96">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">
                Create Playlist
              </h2>
              <X
                className="cursor-pointer text-zinc-400 hover:text-white"
                onClick={() => setShowModal(false)}
              />
            </div>

            <input
              type="text"
              placeholder="Playlist name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 rounded bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-green-500"
            />

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded text-zinc-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={createPlaylist}
                className="bg-green-500 text-black px-4 py-2 rounded font-medium hover:bg-green-400"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
