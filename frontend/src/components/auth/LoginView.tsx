"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, AlertCircle } from "lucide-react";

interface LoginViewProps {
  onBackToDashboard?: () => void;
  onLoginSuccess?: (role: "admin" | "tenant") => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onBackToDashboard, onLoginSuccess }) => {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedUser = username.trim().toLowerCase();

    if (!trimmedUser) {
      setError("Silakan masukkan username ('admin' atau 'tenant')");
      return;
    }

    if (trimmedUser !== "admin" && trimmedUser !== "tenant") {
      setError("Username tidak dikenali. Masukkan 'admin' atau 'tenant'.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess(trimmedUser as "admin" | "tenant");
      } else if (onBackToDashboard) {
        onBackToDashboard();
      } else {
        router.push("/");
      }
    }, 450);
  };

  return (
    <div className="fixed inset-0 h-screen max-h-screen w-screen max-w-full overflow-hidden bg-[#090d16] text-white flex flex-col lg:flex-row select-none">
      {/* Optional Back Link (only shown if onBackToDashboard provided) */}
      {onBackToDashboard && (
        <button
          type="button"
          onClick={onBackToDashboard}
          className="absolute top-6 left-6 z-20 inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>
      )}

      {/* LEFT SIDE: SIGN IN FORM */}
      <div className="w-full lg:w-[54%] h-full flex flex-col items-center justify-center px-6 sm:px-12 relative z-10">
        <div className="w-full max-w-[360px] flex flex-col items-center">
          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-8 text-center">
            SIGN IN
          </h1>

          {/* Error Message */}
          {error && (
            <div className="w-full mb-4 flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-950/40 px-3.5 py-2.5 text-xs text-rose-300 animate-in fade-in">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="w-full flex flex-col items-center space-y-4">
            {/* Username Input (Solid White Capsule) */}
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Username"
              disabled={isLoading}
              className="w-full rounded-full bg-white px-6 py-3.5 text-zinc-900 placeholder:text-zinc-400 font-sans text-sm sm:text-base outline-none shadow-md transition-all focus:ring-2 focus:ring-zinc-400 disabled:opacity-75"
            />

            {/* Password Input with Show/Hide Eye Button */}
            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                disabled={isLoading}
                className="w-full rounded-full bg-white pl-6 pr-12 py-3.5 text-zinc-900 placeholder:text-zinc-400 font-sans text-sm sm:text-base outline-none shadow-md transition-all focus:ring-2 focus:ring-zinc-400 disabled:opacity-75"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-4.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-800 transition-colors p-1 cursor-pointer flex items-center justify-center"
                title={showPassword ? "Hide password" : "Show password"}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
              </button>
            </div>

            {/* Forgot Password Link */}
            <div className="w-full flex justify-end px-3 -mt-1">
              <button
                type="button"
                onClick={() =>
                  alert("Password reset instructions have been sent to your administrator.")
                }
                className="text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            {/* Sign In Button (Premium High-Contrast Capsule) */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-white hover:bg-zinc-100 text-zinc-950 font-bold py-3.5 px-6 text-sm sm:text-base shadow-[0_0_20px_rgba(255,255,255,0.18)] hover:shadow-[0_0_28px_rgba(255,255,255,0.3)] transition-all cursor-pointer disabled:opacity-75 active:scale-[0.99] tracking-wider uppercase flex items-center justify-center gap-2 mt-2"
            >
              {isLoading ? (
                <>
                  <span className="h-4 w-4 rounded-full border-2 border-zinc-900/30 border-t-zinc-900 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT SIDE: CURVED WELCOME HERO PANEL (Exact geometry & typography matching reference) */}
      <div className="relative flex-1 hidden lg:flex flex-col items-center justify-center px-12 xl:px-16 2xl:px-20 h-full bg-[#0e1320] border-l border-zinc-700/60 rounded-tl-[90px] xl:rounded-tl-[130px] rounded-bl-[90px] xl:rounded-bl-[130px] overflow-hidden">
        <div className="max-w-md w-full">
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight text-white mb-6">
            WELCOME BACK !
          </h2>

          <p className="text-base sm:text-lg xl:text-xl text-zinc-200 font-normal leading-relaxed">
            Monitor. Analyze. Defend. Log in to access your workspace.
          </p>
        </div>
      </div>
    </div>
  );
};
