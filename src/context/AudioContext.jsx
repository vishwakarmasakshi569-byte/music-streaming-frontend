import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect,
} from "react";

const AudioContext = createContext(null);

export const AudioProvider = ({ children }) => {
  const audioRef = useRef(new Audio());

  const [playlist, setPlaylist] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // 🔥 NEW states (timeline ke liye)
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const playTrack = async (track, list = null) => {
    try {
      if (list) {
        const index = list.findIndex(
          (t) => t.audioUrl === track.audioUrl
        );
        if (index !== -1) {
          setPlaylist(list);
          setCurrentIndex(index);
        }
      }

      // 🔥 IMPORTANT for iTunes preview
      if (audioRef.current.src !== track.audioUrl) {
        audioRef.current.src = track.audioUrl;
        audioRef.current.load();
      }

      await audioRef.current.play();
      setCurrentTrack(track);
      setIsPlaying(true);
    } catch (err) {
      console.warn("Audio play failed:", err);
    }
  };

  const pauseTrack = () => {
    audioRef.current.pause();
    setIsPlaying(false);
  };

  const nextTrack = () => {
    if (currentIndex < playlist.length - 1) {
      playTrack(playlist[currentIndex + 1], playlist);
      setCurrentIndex((i) => i + 1);
    }
  };

  const prevTrack = () => {
    if (currentIndex > 0) {
      playTrack(playlist[currentIndex - 1], playlist);
      setCurrentIndex((i) => i - 1);
    }
  };

  const seek = (time) => {
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  // 🔥 EVENTS — yehi missing tha
  useEffect(() => {
    const audio = audioRef.current;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const setMeta = () => {
      if (!isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    const canPlay = () => {
      if (!isNaN(audio.duration)) {
        setDuration(audio.duration);
      }
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setMeta);
    audio.addEventListener("canplay", canPlay);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setMeta);
      audio.removeEventListener("canplay", canPlay);
    };
  }, []);

  return (
    <AudioContext.Provider
      value={{
        playTrack,
        pauseTrack,
        nextTrack,
        prevTrack,
        seek,            // 🔥 expose seek
        isPlaying,
        currentTrack,
        currentTime,     // 🔥 expose timeline
        duration, 
        audioRef,       // 🔥 expose duration
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => useContext(AudioContext);
