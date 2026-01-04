import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function LyricsPanel({ track, onClose, isPlaying }) {
  const scrollRef = useRef(null);

  // 🔥 AUTO SCROLL EFFECT
  useEffect(() => {
    if (!isPlaying) return;

    const container = scrollRef.current;
    if (!container) return;

    const scrollSpeed = 0.3; // 👈 slow & smooth
    let animationId;

    const autoScroll = () => {
      container.scrollTop += scrollSpeed;

      if (
        container.scrollTop + container.clientHeight <
        container.scrollHeight
      ) {
        animationId = requestAnimationFrame(autoScroll);
      }
    };

    animationId = requestAnimationFrame(autoScroll);

    return () => cancelAnimationFrame(animationId);
  }, [isPlaying]);

  if (!track?.lyrics) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-[380px] bg-black border-l border-zinc-800 z-50">
      
      {/* HEADER */}
      <div className="flex items-center justify-between p-4 border-b border-zinc-800">
        <div>
          <h2 className="font-semibold">{track.title}</h2>
          <p className="text-sm text-zinc-400">{track.artist}</p>
        </div>

        <button onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      {/* LYRICS */}
      <div
        ref={scrollRef}
        className="p-6 text-zinc-300 text-sm leading-relaxed overflow-y-auto h-[calc(100%-64px)] whitespace-pre-line"
      >
        {track.lyrics}
      </div>
    </div>
  );
}
