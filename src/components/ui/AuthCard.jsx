import React from "react";
import { SmokeyBackground } from "./SmokeyBackground";
import LoginFormUI from "./LoginFormUI";

export default function AuthCard({ onLogin }) {
  return (
    <main className="relative min-h-screen 
      flex items-center justify-center 
      overflow-hidden">

      <SmokeyBackground />

      <div className="relative z-10">
        <LoginFormUI onLogin={onLogin} />
      </div>
    </main>
  );
}
