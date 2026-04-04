"use client";

import React, { useState, useEffect, useRef } from "react";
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

const COUNTRIES = [
  { code: "IN", flag: "🇮🇳", dial: "+91",  name: "India" },
  { code: "US", flag: "🇺🇸", dial: "+1",   name: "United States" },
  { code: "GB", flag: "🇬🇧", dial: "+44",  name: "United Kingdom" },
  { code: "AU", flag: "🇦🇺", dial: "+61",  name: "Australia" },
  { code: "CA", flag: "🇨🇦", dial: "+1",   name: "Canada" },
  { code: "AE", flag: "🇦🇪", dial: "+971", name: "UAE" },
  { code: "SG", flag: "🇸🇬", dial: "+65",  name: "Singapore" },
  { code: "DE", flag: "🇩🇪", dial: "+49",  name: "Germany" },
  { code: "FR", flag: "🇫🇷", dial: "+33",  name: "France" },
  { code: "JP", flag: "🇯🇵", dial: "+81",  name: "Japan" },
  { code: "CN", flag: "🇨🇳", dial: "+86",  name: "China" },
  { code: "BR", flag: "🇧🇷", dial: "+55",  name: "Brazil" },
  { code: "ZA", flag: "🇿🇦", dial: "+27",  name: "South Africa" },
  { code: "NG", flag: "🇳🇬", dial: "+234", name: "Nigeria" },
  { code: "PK", flag: "🇵🇰", dial: "+92",  name: "Pakistan" },
  { code: "BD", flag: "🇧🇩", dial: "+880", name: "Bangladesh" },
  { code: "NZ", flag: "🇳🇿", dial: "+64",  name: "New Zealand" },
  { code: "IT", flag: "🇮🇹", dial: "+39",  name: "Italy" },
  { code: "ES", flag: "🇪🇸", dial: "+34",  name: "Spain" },
  { code: "MX", flag: "🇲🇽", dial: "+52",  name: "Mexico" },
];
const PhoneInput: React.FC<{
  value: string;
  onChange: (val: string) => void;
  error?: string;
}> = ({ value, onChange, error }) => {
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [search, setSearch] = useState("");
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.dial.includes(search)
  );

  return (
    <div className="relative" ref={wrapperRef}>
      <div className={`flex items-center border-2 rounded-xl overflow-visible transition-all duration-200
        ${error
          ? "border-red-400 bg-red-50"
          : "border-gray-200 bg-gray-50 focus-within:border-green-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-100"
        }`}>
        <button
          type="button"
          onClick={() => setDropdownOpen((v) => !v)}
          className="flex items-center gap-1.5 px-3 py-3 border-r border-gray-200
                     shrink-0 cursor-pointer hover:bg-gray-100 rounded-l-xl transition-colors"
        >
          <span className="text-lg leading-none text-center text-black">{selectedCountry.flag}</span>
          <span className="text-[13px] text-gray-800 font-semibold">{selectedCountry.dial}</span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth={2.5}
            className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}>
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        <input
          type="tel"
          placeholder="Mobile Number"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
          className="flex-1 px-3 py-3 bg-transparent text-[14px] text-gray-800
                     placeholder-gray-400 outline-none"
        />
      </div>
      {error && (
        <p className="mt-1 text-[12px] text-red-500 flex items-center gap-1">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </p>
      )}
      {dropdownOpen && (
        <div className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-2xl
                        border border-gray-100 z-50 overflow-hidden">
          <div className="p-2 border-b border-gray-100">
            <input
              type="text"
              placeholder="Search country…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-3 py-2 bg-gray-100 rounded-lg text-[13px]
                         text-gray-800 outline-none placeholder-gray-400"
              autoFocus
            />
          </div>
          <ul className="max-h-52 overflow-y-auto">
            {filtered.length > 0 ? (
              filtered.map((country) => (
                <li key={country.code}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCountry(country);
                      setDropdownOpen(false);
                      setSearch("");
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left
                                hover:bg-green-50 transition-colors
                      ${selectedCountry.code === country.code
                        ? "bg-green-50"
                        : ""
                      }`}
                  >
                    <span className="text-base flex-shrink-0">{country.flag}</span>
                    {/* ✅ FIXED: country name now black + bold */}
                    <span className="flex-1 text-[13px] font-semibold text-gray-900 truncate">
                      {country.name}
                    </span>
                    <span className={`text-[12px] font-bold flex-shrink-0
                      ${selectedCountry.code === country.code
                        ? "text-green-600"
                        : "text-gray-500"
                      }`}>
                      {country.dial}
                    </span>
                    {selectedCountry.code === country.code && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2d8a4e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </button>
                </li>
              ))
            ) : (
              <li className="px-4 py-4 text-[13px] text-gray-400 text-center">No results found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
const Field: React.FC<{
  icon: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}> = ({ icon, error, children }) => (
  <div>
    <div className={`flex items-center gap-3 border-2 rounded-xl px-4 py-3 transition-all duration-200
      ${error
        ? "border-red-400 bg-red-50"
        : "border-gray-200 bg-gray-50 focus-within:border-green-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-green-100"
      }`}>
      <span className="flex-shrink-0 text-gray-400">{icon}</span>
      {children}
    </div>
    {error && (
      <p className="mt-1 text-[12px] text-red-500 flex items-center gap-1">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        {error}
      </p>
    )}
  </div>
);
export default function SignupPage() {
  const [showPassword,  setShowPassword]  = useState(false);
  const [showConfirm,   setShowConfirm]   = useState(false);
  const [agreed,        setAgreed]        = useState(false);
  const [loading,       setLoading]       = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleError,   setGoogleError]   = useState("");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs: Partial<typeof form> = {};
    if (!form.fullName.trim())    errs.fullName = "Full name is required";
    if (!form.email.trim())       errs.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.phone.trim())       errs.phone    = "Phone number is required";
    if (!form.password)           errs.password = "Password is required";
    else if (form.password.length < 8) errs.password = "Minimum 8 characters";
    if (form.password !== form.confirmPassword)
      errs.confirmPassword = "Passwords do not match";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    if (!agreed) return;
    setLoading(true);
       {/*Google auth api*/}
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
  };
  const handleGoogleSignup = async () => {
    setGoogleLoading(true);
    setGoogleError("");
    try {
      {/*Google auth*/}
      await new Promise((r) => setTimeout(r, 1500));
      console.log("Google signup success");
    } catch {
      setGoogleError("Google sign-up failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#dff0d8]">
      <Navbar backHref="/" backLabel="Back to Home" />
      <main className="flex flex-col items-center justify-center flex-1 px-4 pt-24 pb-10 gap-6">
        <div className="text-center">
          <h1 className="text-[30px] sm:text-[36px] font-extrabold text-[#1a2e1a] leading-tight">
            Welcome to<br />Smart Farming
          </h1>
          <p className="mt-2 text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
            Access your advisory, machinery,<br />labour and consultations in one place.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-sm bg-white rounded-3xl shadow-xl px-6 pt-7 pb-7 flex flex-col gap-4"
        >
          <h2 className="text-[18px] font-extrabold text-[#1a2e1a]">Create Account</h2>
          <Field
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            }
            error={errors.fullName}
          >
            <input
              name="fullName"
              type="text"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              autoComplete="name"
              className="flex-1 outline-none text-[14px] text-gray-800 placeholder-gray-400 bg-transparent"
            />
          </Field>
          <Field
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            }
            error={errors.email}
          >
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              className="flex-1 outline-none text-[14px] text-gray-800 placeholder-gray-400 bg-transparent"
            />
          </Field>
          <PhoneInput
            value={form.phone}
            onChange={(val) => {
              setForm((p) => ({ ...p, phone: val }));
              setErrors((p) => ({ ...p, phone: "" }));
            }}
            error={errors.phone}
          />
          <Field
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            }
            error={errors.password}
          >
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              className="flex-1 outline-none text-[14px] text-gray-800 placeholder-gray-400 bg-transparent"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
            >
              <EyeIcon open={showPassword} />
            </button>
          </Field>
          <Field
            icon={
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            }
            error={errors.confirmPassword}
          >
            <input
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              className="flex-1 outline-none text-[14px] text-gray-800 placeholder-gray-400 bg-transparent"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
            >
              <EyeIcon open={showConfirm} />
            </button>
          </Field>
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={() => setAgreed((v) => !v)}
              className="mt-0.5 w-4 h-4 rounded border-gray-300 accent-green-700 shrink-0"
            />
            <span className="text-[13px] text-gray-500 leading-snug">
              I agree to{" "}
              <Link href="/legal#terms" className="text-green-700 font-semibold hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/legal#privacy" className="text-green-700 font-semibold hover:underline">
                Privacy Policy
              </Link>
            </span>
          </label>
          <button
            type="submit"
            disabled={loading || !agreed}
            className="w-full py-3 rounded-xl bg-[#2d8a4e] hover:bg-[#1f6b3a] active:bg-[#1a5c33]
                       text-white text-[14px] font-bold shadow-md
                       hover:-translate-y-0.5 active:translate-y-0
                       transition-all duration-200
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0
                       flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"
                  style={{ animation: "spin 0.8s linear infinite" }}>
                  <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                </svg>
                Creating Account…
              </>
            ) : "Create Account"}
          </button>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-[12px] text-gray-400 font-medium">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={googleLoading || loading}
            className="w-full py-3 rounded-xl border-2 border-gray-200
                       text-[14px] font-bold text-gray-700
                       hover:border-blue-300 hover:bg-blue-50
                       active:bg-blue-100 transition-all duration-200
                       disabled:opacity-60 disabled:cursor-not-allowed
                       flex items-center justify-center gap-2"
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
                Sign up with Google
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
            Already have an account?{" "}
            <Link href="/authentication/login" className="text-green-700 font-bold hover:underline">
              Login →
            </Link>
          </p>
        </form>

        <p className="text-gray-400 text-xs text-center">One account. Multiple farming services.</p>
      </main>

      <style>{`@keyframes spin { from { transform:rotate(0deg) } to { transform:rotate(360deg) } }`}</style>
    </div>
  );
}