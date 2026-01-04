import { createContext, useContext, useState } from "react";

const LikedContext = createContext();

export const LikedProvider = ({ children }) => {
  const [likedSongs, setLikedSongs] = useState([]);

  const toggleLike = (song) => {
    setLikedSongs((prev) => {
      const exists = prev.find((s) => s.id === song.id);
      if (exists) {
        return prev.filter((s) => s.id !== song.id);
      }
      return [...prev, song];
    });
  };

  const isLiked = (id) => likedSongs.some((s) => s.id === id);

  return (
    <LikedContext.Provider value={{ likedSongs, toggleLike, isLiked }}>
      {children}
    </LikedContext.Provider>
  );
};

export const useLiked = () => useContext(LikedContext);
