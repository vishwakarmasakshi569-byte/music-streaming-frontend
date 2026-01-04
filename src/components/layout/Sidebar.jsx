import {
  Home,
  Search,
  Heart,
  ListMusic,
  Settings,
  LogOut,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../../supabaseClient";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className="w-64 bg-gradient-to-b from-black to-zinc-900 border-r border-zinc-800 flex flex-col p-6">

      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">🎧 ECHOPLAY</h1>
        <p className="text-sm text-zinc-400">Feel the Sound</p>
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-2">
        <SidebarItem
          icon={<Home size={18} />}
          label="Home"
          active={isActive("/dashboard")}
          onClick={() => navigate("/dashboard")}
        />

        <SidebarItem
          icon={<Search size={18} />}
          label="Search"
          active={isActive("/search")}
          onClick={() => navigate("/search")}
        />

        <SidebarItem
          icon={<Heart size={18} />}
          label="Liked"
          active={isActive("/liked")}
          onClick={() => navigate("/liked")}
        />

        <SidebarItem
          icon={<ListMusic size={18} />}
          label="Playlists"
          active={isActive("/playlists")}
          onClick={() => navigate("/playlists")}
        />
      </nav>

      {/* Bottom */}
      <div className="space-y-2">
        <SidebarItem
          icon={<Settings size={18} />}
          label="Settings"
          active={isActive("/settings")}
          onClick={() => navigate("/settings")}
        />

        <SidebarItem
          icon={<LogOut size={18} />}
          label="Logout"
          danger
          onClick={handleLogout}
        />

      </div>
    </div>
  );
}

function SidebarItem({ icon, label, active, danger, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition
        ${active
          ? "bg-green-500/20 text-green-400"
          : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
        }
        ${danger ? "text-red-400 hover:bg-red-500/10" : ""}
      `}
    >
      {icon}
      <span>{label}</span>
    </div>
  );
}
