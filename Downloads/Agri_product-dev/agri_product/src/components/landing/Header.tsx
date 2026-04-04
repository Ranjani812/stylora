"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home",     href: "/"         },
  { label: "Blog",     href: "/blog"     },
  { label: "About Us", href: "/about_us" },
];

const socialLinks = [
  {
    label: "Instagram", href: "#",
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: "YouTube", href: "#",
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
      </svg>
    ),
  },
  {
    label: "Facebook", href: "#",
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    label: "Twitter", href: "#",
    icon: (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 16.11 0c-2.5 0-4.52 2.02-4.52 4.52 0 .35.04.7.11 1.03C7.69 5.37 4.07 3.58 1.64.9a4.52 4.52 0 0 0-.61 2.27c0 1.57.8 2.95 2.01 3.76a4.49 4.49 0 0 1-2.05-.57v.06c0 2.19 1.56 4.02 3.63 4.43a4.55 4.55 0 0 1-2.04.08 4.52 4.52 0 0 0 4.22 3.14A9.07 9.07 0 0 1 0 19.54 12.8 12.8 0 0 0 6.92 21.5c8.3 0 12.84-6.88 12.84-12.84 0-.2 0-.39-.01-.58A9.17 9.17 0 0 0 22 5.92a9 9 0 0 1-2.6.71z"/>
      </svg>
    ),
  },
];

const languages = [
  { code: "en", label: "English",   native: "English"  },
  { code: "hi", label: "Hindi",     native: "हिन्दी"    },
  { code: "ta", label: "Tamil",     native: "தமிழ்"     },
  { code: "te", label: "Telugu",    native: "తెలుగు"    },
  { code: "kn", label: "Kannada",   native: "ಕನ್ನಡ"     },
  { code: "ml", label: "Malayalam", native: "മലയാളം"   },
  { code: "mr", label: "Marathi",   native: "मराठी"    },
  { code: "gu", label: "Gujarati",  native: "ગુજરાતી"  },
  { code: "pa", label: "Punjabi",   native: "ਪੰਜਾਬੀ"   },
  { code: "bn", label: "Bengali",   native: "বাংলা"     },
];

function LanguageSwitcher({ mobile = false }: { mobile?: boolean }) {
  const [open,       setOpen]       = useState(false);
  const [activeLang, setActiveLang] = useState(languages[0]);
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.getElementById("google-translate-script")) return;
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: languages.map(l => l.code).join(","),
          autoDisplay: false,
          layout: (window as any).google.translate.TranslateElement.InlineLayout.NONE,
        },
        "google_translate_element"
      );
    };
    const script = document.createElement("script");
    script.id  = "google-translate-script";
    script.src = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.head.appendChild(script);
  }, []);

  const handleSelect = (lang: typeof languages[0]) => {
    setActiveLang(lang);
    setOpen(false);
    const selectEl = document.querySelector<HTMLSelectElement>(".goog-te-combo");
    if (selectEl) {
      selectEl.value = lang.code;
      selectEl.dispatchEvent(new Event("change"));
    }
  };

  if (mobile) {
    return (
      <div className="px-4 pt-1 pb-2">
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 px-1">
          Language
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-[13px] font-medium
                          transition-all duration-150 text-left
                ${activeLang.code === lang.code
                  ? "bg-[#e8f5e9] text-[#1a4d2e] font-bold border border-[#b5d9c4]"
                  : "bg-gray-50 text-gray-700 hover:bg-[#f0faf4] hover:text-[#1a4d2e]"
                }`}
            >
              <span className="text-[11px] font-bold text-[#2d8a4e] flex-shrink-0 w-6">
                {lang.code.toUpperCase()}
              </span>
              <span className="truncate">{lang.native}</span>
              {activeLang.code === lang.code && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2d8a4e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ml-auto flex-shrink-0">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropRef}>
      <button
        onClick={() => setOpen(v => !v)}
        className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[13px] font-semibold
                    border transition-all duration-200
                    ${open
                      ? "bg-[#e8f5e9] border-[#b5d9c4] text-[#1a4d2e]"
                      : "border-transparent text-[#374151] hover:bg-[#f0faf4] hover:text-[#1a4d2e] hover:border-[#d1e7d8]"
                    }`}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
        <span className="hidden xl:inline">{activeLang.native}</span>
        <span className="xl:hidden">{activeLang.code.toUpperCase()}</span>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-44 bg-white rounded-xl shadow-2xl
                        border border-gray-100 z-50 overflow-hidden py-1">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang)}
              className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-left
                          transition-colors duration-150
                ${activeLang.code === lang.code
                  ? "bg-[#e8f5e9] text-[#1a4d2e]"
                  : "text-gray-700 hover:bg-[#f0faf4] hover:text-[#1a4d2e]"
                }`}
            >
              <span className="text-[10.5px] font-bold text-[#2d8a4e] w-5 flex-shrink-0">
                {lang.code.toUpperCase()}
              </span>
              <span className="text-[13px] font-medium flex-1 truncate">{lang.native}</span>
              {activeLang.code === lang.code && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2d8a4e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const pathname  = usePathname();
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [scrolled,    setScrolled]    = useState(false);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchInputRef.current?.focus(), 50);
    else setSearchQuery("");
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSearchOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log("Search:", searchQuery);
      setSearchOpen(false);
    }
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <>
      <div id="google_translate_element" className="hidden" />

      <style>{`
        @keyframes slideDown {
          from { transform: translateY(-110%); opacity: 0; }
          to   { transform: translateY(0);     opacity: 1; }
        }
        .header-slide { animation: slideDown 0.55s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .goog-te-banner-frame, .skiptranslate { display: none !important; }
        body { top: 0 !important; }
      `}</style>

      <header className="header-slide fixed top-0 left-0 right-0 z-50">
        <div className="bg-[#2d6a4f] text-white">
          <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-10
                          h-10 flex items-center justify-between gap-2">
            <div className="hidden sm:flex items-center gap-4 text-[12px] flex-shrink-0">
              <a href="tel:+12255550118"
                className="flex items-center gap-1.5 hover:text-green-200 transition-colors duration-150">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
                </svg>
                (225) 555-0118
              </a>
              <a href="mailto:help@agriproduct.com"
                className="hidden md:flex items-center gap-1.5 hover:text-green-200 transition-colors duration-150">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                help@agriproduct.com
              </a>
            </div>

            <p className="flex-1 text-center font-medium tracking-wide truncate text-[10.5px] sm:text-[12.5px]">
              <span className="hidden sm:inline">Follow Us and get the latest updates on farming advice</span>
              <span className="sm:hidden">Latest farming updates — follow us!</span>
            </p>

            <div className="flex items-center gap-0.5 flex-shrink-0">
              <span className="hidden xl:inline text-[11px] text-white/60 mr-1">Follow Us :</span>
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full
                             hover:bg-white/20 active:bg-white/30 transition-colors duration-150">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className={`bg-white transition-all duration-300 ${
          scrolled ? "shadow-md" : "shadow-sm border-b border-gray-100"
        }`}>
          <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-10
                          h-16 flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden
                              border border-[#c8e6c9] bg-[#f0faf4] flex-shrink-0
                              group-hover:ring-2 group-hover:ring-[#2d8a4e]/30 transition-all duration-200">
                <img
                  src="/logo.png" alt="Agri Product"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    img.style.display = "none";
                    const p = img.parentElement;
                    if (p) p.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#dcfce7">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2d8a4e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 2a10 10 0 0 1 10 10c0 4-2.5 7.5-6 9.5"/>
                        <path d="M12 2C7 2 3 6.5 3 12c0 3.5 1.8 6.6 4.5 8.5"/>
                        <circle cx="12" cy="12" r="2" fill="#2d8a4e"/>
                      </svg></div>`;
                  }}
                />
              </div>
              <span className="text-[14px] sm:text-[17px] font-extrabold text-[#1a4d2e]
                               tracking-tight leading-none uppercase
                               group-hover:text-[#2d8a4e] transition-colors duration-200">
                Agri <span className="text-[#2d8a4e]">Product</span>
              </span>
            </Link>
            <nav className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative px-3 xl:px-4 py-2 text-[14px] xl:text-[15px] font-medium
                                rounded-md transition-all duration-200 group
                      ${active
                        ? "text-[#2d8a4e] font-bold bg-[#d4edda] active:bg-[#c3e6cb]"
                        : "text-[#374151] hover:text-[#1a4d2e] hover:bg-[#e8f5e9] active:bg-[#d4edda] active:text-[#1a4d2e]"
                      }`}
                  >
                    {link.label}
                    <span className={`absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-[#2d8a4e]
                                      transition-all duration-200 origin-left
                                      ${active
                                        ? "scale-x-100 opacity-100"
                                        : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-60"
                                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
            <div className="hidden lg:flex items-center gap-1.5">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="w-9 h-9 flex items-center justify-center rounded-lg
                           text-[#374151] hover:bg-[#e8f5e9] hover:text-[#1a4d2e]
                           active:bg-[#d4edda] transition-all duration-200"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </button>
              <Link
                href="/authentication/login"
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg
                           text-[14px] font-semibold text-[#1a4d2e]
                           border border-transparent
                           hover:border-[#b5d9c4] hover:bg-[#e8f5e9]
                           active:bg-[#d4edda] active:border-[#86efac]
                           transition-all duration-200"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                Login
              </Link>
              <Link
                href="/authentication/register"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg
                           text-[14px] font-bold text-white bg-[#2d8a4e] shadow-sm
                           hover:bg-[#1f6b3a] hover:shadow-md hover:-translate-y-0.5
                           active:translate-y-0 active:shadow-none active:bg-[#1a5c33]
                           transition-all duration-200"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <line x1="19" y1="8" x2="19" y2="14"/>
                  <line x1="22" y1="11" x2="16" y2="11"/>
                </svg>
                Register
              </Link>
              <div className="border-l border-gray-200 pl-1.5 ml-0.5">
                <LanguageSwitcher />
              </div>
            </div>
            <div className="flex items-center gap-1 lg:hidden">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="w-9 h-9 flex items-center justify-center rounded-lg
                           text-[#374151] hover:bg-[#e8f5e9] hover:text-[#1a4d2e]
                           active:bg-[#d4edda] transition-all duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </button>
              <button
                onClick={() => setMenuOpen(p => !p)}
                aria-label="Toggle menu"
                className="flex flex-col justify-center items-center w-9 h-9 rounded-lg
                           hover:bg-[#e8f5e9] active:bg-[#d4edda]
                           transition-colors duration-200 gap-[5px] flex-shrink-0"
              >
                <span className={`block h-[2px] w-[20px] bg-[#1a4d2e] rounded-full transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                <span className={`block h-[2px] w-[20px] bg-[#1a4d2e] rounded-full transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
                <span className={`block h-[2px] w-[20px] bg-[#1a4d2e] rounded-full transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
              </button>
            </div>

          </div>
        </div>
      </header>
      <div className={`fixed inset-0 z-[60] flex flex-col items-center transition-all duration-300 ${
        searchOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
        <div className={`relative z-10 w-full max-w-2xl mx-4 mt-[120px] transition-all duration-300 ${
          searchOpen ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
        }`}>
          <form onSubmit={handleSearchSubmit}>
            <div className="flex items-center bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
              <div className="pl-5 flex-shrink-0 text-gray-400">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crops, services, advisories…"
                className="flex-1 px-4 py-4 text-[16px] text-[#1a2e44] placeholder-gray-400 outline-none bg-transparent"
              />
              {searchQuery && (
                <button type="button" onClick={() => setSearchQuery("")}
                  className="px-3 text-gray-400 hover:text-gray-600 transition-colors">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              )}
              <button type="submit"
                className="flex-shrink-0 m-1.5 px-5 py-2.5 bg-[#2d8a4e] hover:bg-[#1f6b3a]
                           active:bg-[#1a5c33] text-white text-[14px] font-bold rounded-xl transition-colors duration-150">
                Search
              </button>
            </div>
            <div className="flex items-center justify-between mt-3 px-1">
              <p className="text-[12px] text-white/70">
                Try: <span className="text-white font-medium">"wheat prices"</span>,{" "}
                <span className="text-white font-medium">"tractor rental"</span>,{" "}
                <span className="text-white font-medium">"irrigation"</span>
              </p>
              <p className="text-[12px] text-white/60">
                Press <kbd className="px-1.5 py-0.5 rounded bg-white/20 text-white text-[11px] font-mono">Esc</kbd> to close
              </p>
            </div>
          </form>
        </div>
      </div>
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
        menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />

        <div className={`absolute top-0 right-0 h-full w-[80vw] max-w-[310px] bg-white shadow-2xl
                        flex flex-col transition-transform duration-300 ease-out ${
                          menuOpen ? "translate-x-0" : "translate-x-full"
                        }`}>
          <div className="flex items-center justify-between px-5 py-4 bg-[#2d6a4f] flex-shrink-0">
            <span className="text-[15px] font-extrabold text-white uppercase tracking-tight">Agri Product</span>
            <button onClick={() => setMenuOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/20 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <nav className="flex flex-col px-3 py-3 gap-0.5">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-4 py-3 text-[15px] font-medium
                                rounded-xl transition-all duration-150
                      ${active
                        ? "text-[#2d8a4e] bg-[#d4edda] font-bold border-l-[3px] border-[#2d8a4e] pl-3 active:bg-[#c3e6cb]"
                        : "text-[#374151] hover:text-[#1a4d2e] hover:bg-[#e8f5e9] active:bg-[#d4edda] active:text-[#1a4d2e]"
                      }`}
                  >
                    {active && <span className="w-1.5 h-1.5 rounded-full bg-[#2d8a4e] flex-shrink-0" />}
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mx-3 h-px bg-gray-100" />
            <LanguageSwitcher mobile />
            <div className="mx-3 h-px bg-gray-100" />
          </div>
          <div className="px-4 pb-8 pt-3 border-t border-gray-100 flex flex-col gap-2.5 flex-shrink-0">
            <Link
              href="/authentication/login"
              onClick={() => setMenuOpen(false)}
              className="w-full py-3 text-center text-[14px] font-bold text-[#1a4d2e] rounded-xl
                         border-2 border-[#2d8a4e] hover:bg-[#e8f5e9] active:bg-[#d4edda]
                         transition-all duration-200"
            >
              Login
            </Link>
            <Link
              href="/authentication/register"
              onClick={() => setMenuOpen(false)}
              className="w-full py-3 text-center text-[14px] font-bold text-white rounded-xl
                         bg-gradient-to-r from-[#2d6a4f] to-[#44834e] shadow-md
                         hover:brightness-110 active:brightness-90 transition-all duration-200"
            >
              Register
            </Link>
            <div className="flex items-center justify-center gap-2.5 pt-1">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-8 h-8 flex items-center justify-center rounded-full
                             bg-[#f0faf4] text-[#2d6a4f] hover:bg-[#2d6a4f] hover:text-white
                             active:scale-95 transition-all duration-150">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}