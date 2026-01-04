import React from "react";

export default function TrackCard({ track, onPlay }) {
  return (
    <div
      className="
        border border-zinc-800 bg-zinc-900 p-4 rounded-xl
        shadow transition-all duration-300
        hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02]
        animate-fade-in
      "
    >
      <h3 className="font-semibold text-white truncate">
        {track.title}
      </h3>
      <p className="text-sm text-zinc-400 truncate">
        {track.artist}
      </p>

      <button
        onClick={onPlay}
        className="
          mt-4 bg-green-500 text-black px-4 py-2 rounded-lg
          font-medium transition
          hover:bg-green-400 active:scale-95
        "
      >
        ▶ Play
      </button>
    </div>
  );
}
