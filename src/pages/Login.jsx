import LoginForm from "../components/ui/login-form";

const EMOJIS = ["🎵", "🎶", "🎧",];

export default function Login() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-400 via-purple-500 to-indigo-600">

      {/* 🎵 Emoji Background */}
      <div className="absolute inset-0 pointer-events-none select-none opacity-0.04">
        <div className="grid grid-cols-8 gap-8 p-10 text-2xl">
          {Array.from({ length: 120 }).map((_, i) => (
            <span key={i}>
              {EMOJIS[i % EMOJIS.length]}
            </span>
          ))}
        </div>
      </div>

      {/* Login Card */}
      <div className="relative z-10">
        <LoginForm />
      </div>
    </div>
  );
}
