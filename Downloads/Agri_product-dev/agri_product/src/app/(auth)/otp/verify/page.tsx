"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export default function OtpVerifyPage() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const mobile       = searchParams.get("mobile") || "";

  const [otp,      setOtp]      = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");
  const [success,  setSuccess]  = useState(false);
  const [timer,    setTimer]    = useState(RESEND_SECONDS);
  const [resending, setResending] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => {
    if (timer <= 0) return;
    const id = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timer]);

  useEffect(() => { inputRefs.current[0]?.focus(); }, []);

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    setError("");
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    const newOtp = [...otp];
    pasted.split("").forEach((d, i) => { newOtp[i] = d; });
    setOtp(newOtp);
    inputRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < OTP_LENGTH) {
      setError("Please enter the complete 6-digit OTP.");
      return;
    }
    setLoading(true);
    setError("");
           {/* Verify Redirected Api*/}
    await new Promise((r) => setTimeout(r, 1500));

    if (code === "000000") {
      setError("Invalid OTP. Please check and try again.");
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
      {/*Redirected Api*/}
    setTimeout(() => router.push("/"), 1200);
  };

  const handleResend = async () => {
    setResending(true);
    setOtp(Array(OTP_LENGTH).fill(""));
    setError("");
    inputRefs.current[0]?.focus();

  {/*Api*/}
    await new Promise((r) => setTimeout(r, 1000));

    setResending(false);
    setTimer(RESEND_SECONDS);
  };

  const maskedMobile = mobile
    ? `+91 ${mobile.slice(0, 2)}XXXXX${mobile.slice(-3)}`
    : "+91 XXXXXXXXXX";

  return (
    <div className="min-h-screen flex flex-col bg-[#dff0d8]">
      <Navbar backHref="/authentication/otp" backLabel="Change Number" />

      <main className="flex flex-col items-center justify-center flex-1 px-4 py-10 gap-6">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-300
          ${success ? "bg-[#16a34a] scale-110" : "bg-[#2d8a4e]"}`}>
          {success ? (
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          ) : (
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          )}
        </div>
        <div className="text-center">
          <h1 className="text-[28px] sm:text-[34px] font-extrabold text-[#1a2e1a] leading-tight">
            {success ? "Verified!" : "Enter OTP"}
          </h1>
          <p className="mt-2 text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            {success
              ? "Login successful. Redirecting you now…"
              : <>We sent a 6-digit code to <span className="font-bold text-[#1a2e1a]">{maskedMobile}</span></>
            }
          </p>
        </div>
        {!success && (
          <form
            onSubmit={handleVerify}
            className="w-full max-w-sm bg-white rounded-3xl shadow-xl px-6 pt-8 pb-7 flex flex-col gap-5"
          >
            <div>
              <label className="text-[12px] font-bold text-[#1a2e1a] uppercase tracking-wider mb-3 block text-center">
                6-Digit OTP
              </label>
              <div className="flex items-center justify-between gap-2" onPaste={handlePaste}>
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => { inputRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                    className={`w-11 h-12 sm:w-12 sm:h-13 text-center text-[20px] font-extrabold rounded-xl border-2
                                outline-none transition-all duration-200
                                ${error
                                  ? "border-red-400 bg-red-50 text-red-600"
                                  : digit
                                    ? "border-green-500 bg-green-50 text-[#1a4d2e]"
                                    : "border-gray-200 text-gray-700 focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                }`}
                  />
                ))}
              </div>
              {error && (
                <p className="mt-2 text-[12px] text-red-500 flex items-center justify-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {error}
                </p>
              )}
            </div>
            <div className="flex items-center justify-center gap-1.5 text-[13px]">
              <span className="text-gray-400">Didn't receive it?</span>
              {timer > 0 ? (
                <span className="text-gray-400">
                  Resend in <span className="font-bold text-[#1a4d2e]">{timer}s</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={resending}
                  className="text-green-700 font-bold hover:underline disabled:opacity-50"
                >
                  {resending ? "Sending…" : "Resend OTP"}
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={loading || otp.join("").length < OTP_LENGTH}
              className="w-full py-3.5 rounded-xl bg-[#2d8a4e] hover:bg-[#1f6b3a] active:bg-[#1a5c33]
                         text-white text-[15px] font-bold shadow-md
                         hover:-translate-y-0.5 active:translate-y-0
                         transition-all duration-200
                         disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0
                         flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"
                    style={{ animation: "spin 0.8s linear infinite" }}>
                    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                  </svg>
                  Verifying…
                </>
              ) : (
                <>
                  Login
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </>
              )}
            </button>
            <p className="text-center text-[13px] text-gray-400">
              Wrong number?{" "}
              <Link href="/authentication/otp" className="text-green-700 font-bold hover:underline">
                Change it →
              </Link>
            </p>
          </form>
        )}
        {success && (
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-xl px-6 py-8 text-center">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <p className="text-[15px] font-bold text-[#1a2e1a]">You're logged in!</p>
            <p className="text-[13px] text-gray-400 mt-1">Redirecting to your dashboard…</p>
          </div>
        )}

        <p className="text-gray-400 text-xs text-center">OTP is valid for 10 minutes.</p>
      </main>

      <style>{`@keyframes spin { from { transform:rotate(0deg) } to { transform:rotate(360deg) } }`}</style>
    </div>
  );
}