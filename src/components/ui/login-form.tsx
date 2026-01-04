import { useState } from "react";
import { supabase } from "../../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    // ✅ LOGIN SUCCESS → DASHBOARD
    navigate("/dashboard");
  };

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + "/dashboard",
      },
    });
  };

  return (
    <form
      onSubmit={handleLogin}
      className="w-full max-w-md bg-white rounded-2xl p-8 shadow-2xl space-y-5"
    >
      <div>
        <h2 className="text-2xl font-bold">Welcome Back</h2>
        <p className="text-gray-500">Sign in to continue</p>
      </div>

      {error && (
        <p className="text-red-500 text-sm bg-red-50 p-2 rounded">
          {error}
        </p>
      )}

      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
      />

      <p className="text-sm text-right text-purple-600 cursor-pointer">
        Forgot password?
      </p>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>

      <div className="text-center text-gray-400">OR</div>

      <button
        type="button"
        onClick={handleGoogleLogin}
        className="w-full border py-3 rounded-lg font-medium hover:bg-gray-50 transition"
      >
        Sign in with Google
      </button>

      <p className="text-sm text-center">
        Don’t have an account?{" "}
        <span
          onClick={() => navigate("/signup")}
          className="text-purple-600 cursor-pointer font-medium"
        >
          Sign Up
        </span>
      </p>
    </form>
  );
}
