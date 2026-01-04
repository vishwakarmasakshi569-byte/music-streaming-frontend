import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  X,
  FileText,
} from "lucide-react";
import { useAudio } from "../../context/AudioContext";
import { useEffect, useState } from "react";
import LyricsPanel from "./LyricsPanel";

export default function MiniPlayer() {
  const {
    currentTrack,
    isPlaying,
    pauseTrack,
    playTrack,
    nextTrack,
    prevTrack,
    currentTime,
    duration,
    seek,
    audioRef,
  } = useAudio();

  const [volume, setVolume] = useState(1);
  const [hidden, setHidden] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);

  useEffect(() => {
    if (audioRef?.current) {
      audioRef.current.volume = volume;
    }
  }, [volume, audioRef]);

  // Reset when new song starts
  useEffect(() => {
    if (currentTrack) {
      setHidden(false);
      setShowLyrics(false);
    }
  }, [currentTrack]);

  if (!currentTrack || hidden) return null;

  const formatTime = (time = 0) => {
    if (isNaN(time) || time <= 0) return "0:00";
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const handleClose = () => {
    pauseTrack();
    seek(0);
    setHidden(true);
    setShowLyrics(false);
  };

  return (
    <>
      {/* 🎧 MINI PLAYER */}
      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-r from-zinc-900 via-black to-zinc-900 border-t border-zinc-800 px-6 flex items-center gap-6 z-50">

        {/* ❌ CLOSE */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-3 text-zinc-400 hover:text-white"
        >
          <X size={18} />
        </button>

        {/* 🎵 LEFT */}
        <div className="w-1/3 flex items-center gap-4">
          <img
            src={currentTrack.image}
            alt={currentTrack.title}
            className="w-14 h-14 rounded-lg object-cover"
          />
          <div className="min-w-0">
            <p className="font-semibold text-white truncate">
              {currentTrack.title}
            </p>
            <p className="text-sm text-zinc-400 truncate">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        {/* ▶ CENTER */}
        <div className="flex flex-col items-center gap-2 w-1/3">
          <div className="flex items-center gap-6">
            <button onClick={prevTrack}>
              <SkipBack size={22} />
            </button>

            <button
              onClick={() =>
                isPlaying ? pauseTrack() : playTrack(currentTrack)
              }
              className="bg-green-500 text-black rounded-full p-3"
            >
              {isPlaying ? <Pause size={22} /> : <Play size={22} />}
            </button>

            <button onClick={nextTrack}>
              <SkipForward size={22} />
            </button>
          </div>

          <div className="flex items-center gap-2 w-full text-xs text-zinc-400">
            <span className="w-10 text-right">
              {formatTime(currentTime)}
            </span>

            <input
              type="range"
              min={0}
              max={duration || 0}
              value={currentTime}
              onChange={(e) => seek(Number(e.target.value))}
              className="w-full accent-green-500"
            />

            <span className="w-10">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* 🔊 RIGHT */}
        <div className="w-1/3 flex justify-end items-center gap-3">

          {/* 📄 LYRICS BUTTON */}
          {currentTrack?.lyrics && (
            <button
              onClick={() => setShowLyrics(true)}
              className="text-zinc-400 hover:text-white"
            >
              <FileText size={18} />
            </button>
          )}

          <Volume2 size={18} />
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24 accent-green-500"
          />
        </div>
      </div>

      {/* 🎶 LYRICS PANEL */}
      {showLyrics && (
        <LyricsPanel
          track={currentTrack}
          isPlaying={isPlaying}
          onClose={() => setShowLyrics(false)}
        />
      )}
    </>
  );
}
