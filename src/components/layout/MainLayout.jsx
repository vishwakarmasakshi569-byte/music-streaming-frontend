import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import MiniPlayer from "../ui/MiniPlayer";

export default function MainLayout({ children }) {
  const location = useLocation();

  // 🔴 Yahan batao kis page pe mini player nahi chahiye
  const hideMiniPlayerRoutes = ["/login", "/signup"];

  const hideMiniPlayer = hideMiniPlayerRoutes.includes(location.pathname);

  return (
    <div className="flex h-screen bg-black text-white">
      
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* RIGHT CONTENT */}
      <div className="flex-1 overflow-y-auto pb-28 p-8">
        {children}
      </div>

      {/* 🔹 MINI PLAYER (conditional) */}
      {!hideMiniPlayer && <MiniPlayer />}

    </div>
  );
}
