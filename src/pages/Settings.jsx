import { useAuth } from "../context/AuthContext";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">⚙️ Settings</h1>

      {/* Profile Section */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
        <h2 className="text-xl font-semibold mb-2">Profile</h2>
        <p className="text-zinc-400">
          Logged in as:
          <span className="text-white ml-2">
            {user?.email || "Unknown"}
          </span>
        </p>
      </div>

      {/* Preferences */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
        <h2 className="text-xl font-semibold mb-2">Preferences</h2>

        <div className="flex items-center justify-between mt-4">
          <span className="text-zinc-300">Dark Mode</span>
          <span className="text-sm text-zinc-500">(default)</span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-zinc-300">Audio Quality</span>
          <span className="text-sm text-zinc-500">High</span>
        </div>
      </div>

      {/* App Info */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 mb-6">
        <h2 className="text-xl font-semibold mb-2">About</h2>
        <p className="text-zinc-400 text-sm">
          EchoPlay Music Streaming App  
          <br />
          Version 1.0.0
        </p>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="bg-red-500/10 text-red-400 px-6 py-2 rounded-lg hover:bg-red-500/20 transition"
      >
        Logout
      </button>
    </div>
  );
}
