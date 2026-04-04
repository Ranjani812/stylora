"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";

export default function OtpRequestPage() {
  const router = useRouter();
  const [mobile,  setMobile]  = useState("");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState("");

  const isValid = /^[6-9]\d{9}$/.test(mobile.trim());

  const handleGetOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    setError("");
    setLoading(true);

      {/*Redirected Api*/}
    await new Promise((r) => setTimeout(r, 1400));

    setLoading(false);
    router.push(`/authentication/otp/verify?mobile=${encodeURIComponent(mobile.trim())}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#dff0d8]">
      <Navbar backHref="/authentication/login" backLabel="Back to Login" />

      <main className="flex flex-col items-center justify-center flex-1 px-4 py-10 gap-6">
        <div className="w-16 h-16 rounded-2xl bg-[#2d8a4e] flex items-center justify-center shadow-lg">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
            <line x1="12" y1="18" x2="12.01" y2="18"/>
          </svg>
        </div>
        <div className="text-center">
          <h1 className="text-[28px] sm:text-[34px] font-extrabold text-[#1a2e1a] leading-tight">
            Enter Your Mobile
          </h1>
          <p className="mt-2 text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            We'll send a 6-digit OTP to verify your identity and log you in securely.
          </p>
        </div>
        <form
          onSubmit={handleGetOtp}
          className="w-full max-w-sm bg-white rounded-3xl shadow-xl px-6 pt-8 pb-7 flex flex-col gap-5"
        >
          <div>
            <label className="text-[12px] font-bold text-[#1a2e1a] uppercase tracking-wider mb-1.5 block">
              Mobile Number
            </label>
            <div className={`flex items-center gap-3 border-2 rounded-xl px-4 py-3 transition-all duration-200
              ${error ? "border-red-400 bg-red-50" : "border-gray-200 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100"}`}>
              <div className="flex items-center gap-1.5 flex-shrink-0 border-r border-gray-200 pr-3">
                <span className="text-lg text-black">🇮🇳</span>
                <span className="text-[13px] font-bold text-gray-600">+91</span>
              </div>
              <input
                type="tel"
                maxLength={10}
                placeholder="98765 43210"
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value.replace(/\D/g, ""));
                  setError("");
                }}
                className="flex-1 outline-none text-[15px] text-gray-700 placeholder-gray-300 bg-transparent font-medium tracking-widest"
              />
              {isValid && (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2d8a4e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              )}
            </div>
            {error && (
              <p className="mt-1.5 text-[12px] text-red-500 flex items-center gap-1">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                {error}
              </p>
            )}
          </div>
          <div className="flex items-start gap-2.5 px-3 py-3 bg-green-50 rounded-xl border border-green-100">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#2d8a4e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p className="text-[12px] text-green-800 leading-relaxed">
              OTP will be sent via SMS to your registered mobile number. Standard charges may apply.
            </p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#2d8a4e] hover:bg-[#1f6b3a] active:bg-[#1a5c33]
                       text-white text-[15px] font-bold shadow-md
                       hover:-translate-y-0.5 active:translate-y-0
                       transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed
                       flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"
                  style={{ animation: "spin 0.8s linear infinite" }}>
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
                Sending OTP…
              </>
            ) : (
              <>
                Get OTP
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </>
            )}
          </button>
          <p className="text-center text-[13px] text-gray-400">
            Remember your password?{" "}
            <Link href="/authentication/login" className="text-green-700 font-bold hover:underline">
              Login here →
            </Link>
          </p>
        </form>

        <p className="text-gray-400 text-xs text-center">OTP is valid for 10 minutes.</p>
      </main>

      <style>{`@keyframes spin { from { transform:rotate(0deg) } to { transform:rotate(360deg) } }`}</style>
    </div>
  );
}