"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

const EyeIcon = ({ open }: { open: boolean }) =>
  open ? (
    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

export default function LoginPage() {
  const [showPassword,   setShowPassword]   = useState(false);
  const [rememberMe,     setRememberMe]     = useState(false);
  const [loading,        setLoading]        = useState(false);
  const [googleLoading,  setGoogleLoading]  = useState(false);
  const [googleError,    setGoogleError]    = useState("");
  const [form, setForm] = useState({ emailOrMobile: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
  };

 
  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setGoogleError("");
    try { 
      {/* real redirect*/} 
      
      await new Promise((r) => setTimeout(r, 1500));
      {/* real redirect*/} 
      console.log("Google login success");

    } catch {
      setGoogleError("Google sign-in failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#dff0d8]">
      <Navbar backHref="/landing" backLabel="Back to Home" />

      <main className="flex flex-col items-center justify-center flex-1 px-4 pt-24 pb-10 gap-6">
        <div className="text-center">
          <h1 className="text-[32px] sm:text-[38px] font-extrabold text-[#1a2e1a] leading-tight">
            Welcome Back to<br />Smart Farming
          </h1>
          <p className="mt-2 text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            Access your advisory, machinery,<br />labour and consultations in one place.
          </p>
        </div>
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-white rounded-3xl shadow-xl px-6 pt-8 pb-7 flex flex-col gap-4"
        >
          <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100 transition-all">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            <input
              name="emailOrMobile"
              type="text"
              placeholder="Email / Mobile"
              value={form.emailOrMobile}
              onChange={handleChange}
              autoComplete="username"
              className="flex-1 outline-none text-[14px] text-gray-700 placeholder-gray-400 bg-transparent"
            />
          </div>
          <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100 transition-all">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
              className="flex-1 outline-none text-[14px] text-gray-700 placeholder-gray-400 bg-transparent"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <EyeIcon open={showPassword} />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe((v) => !v)}
                className="w-4 h-4 rounded border-gray-300 accent-green-700"
              />
              <span className="text-[13px] text-gray-500">Remember me</span>
            </label>
            <Link
              href="/authentication/otp"
              className="text-[13px] text-green-700 font-semibold hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#2d8a4e] hover:bg-[#1f6b3a] active:bg-[#1a5c33]
                       text-white text-[14px] font-bold shadow-md
                       hover:-translate-y-0.5 active:translate-y-0
                       transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed
                       flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"
                  style={{ animation: "spin 0.8s linear infinite" }}>
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                Logging in…
              </>
            ) : "Login"}
          </button>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-[12px] text-gray-400 font-medium">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <Link
            href="/authentication/otp"
            className="w-full py-3 rounded-xl border-2 border-gray-200
                       text-[14px] font-bold text-gray-700
                       hover:border-green-400 hover:bg-green-50 hover:text-green-800
                       active:bg-green-100 transition-all duration-200
                       flex items-center justify-center gap-2"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="11" width="14" height="10" rx="2"/>
              <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
            </svg>
            Login with OTP
          </Link>
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={googleLoading || loading}
            className="w-full py-3 rounded-xl border-2 border-gray-200
                       text-[14px] font-bold text-gray-700
                       hover:border-blue-300 hover:bg-blue-50
                       active:bg-blue-100 transition-all duration-200
                       flex items-center justify-center gap-2
                       disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {googleLoading ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4285F4" strokeWidth="2.5" strokeLinecap="round"
                  style={{ animation: "spin 0.8s linear infinite" }}>
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                <span className="text-blue-600">Connecting to Google…</span>
              </>
            ) : (
              <>
                <GoogleIcon />
                Sign in with Google
              </>
            )}
          </button>
          {googleError && (
            <p className="text-[12px] text-red-500 text-center flex items-center justify-center gap-1 -mt-1">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {googleError}
            </p>
          )}
          <p className="text-center text-[13px] text-gray-400 pt-1">
            Don&apos;t have an account?{" "}
            <Link href="/authentication/register" className="text-green-700 font-bold hover:underline">
              Sign up →
            </Link>
          </p>
        </form>

        <p className="text-gray-400 text-xs text-center">One account. Multiple farming services.</p>
      </main>

      <style>{`@keyframes spin { from { transform:rotate(0deg) } to { transform:rotate(360deg) } }`}</style>
    </div>
  );
}