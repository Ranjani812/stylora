"use client";

import { useState } from "react";
import Link from "next/link";

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Platform: [
    { label: "About Us",    href: "/about"    },
    { label: "Blog",     href: "/blog"     },
    { label: "Feedback", href: "#feedback" },
    { label: "FAQs",     href: "#faqs"     },
  ],
  Users: [
    { label: "Farmers",          href: "/register/farmer"          },
    { label: "Consultants",      href: "/register/consultant"      },
    { label: "Machinery Owners", href: "/register/machinery-owner" },
    { label: "Labor Groups",     href: "/register/labour-head"     },
  ],
  Legal: [
    { label: "Privacy Policy",   href: "/legal#privacy"   },
    { label: "Terms of Service", href: "/legal#terms"     },
    { label: "Security",         href: "/legal#security"  },
    { label: "Disclaimer",       href: "/legal#disclaimer"},
  ],
};

const socialLinks = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 16.11 0c-2.5 0-4.52 2.02-4.52 4.52 0 .35.04.7.11 1.03C7.69 5.37 4.07 3.58 1.64.9a4.52 4.52 0 0 0-.61 2.27c0 1.57.8 2.95 2.01 3.76a4.49 4.49 0 0 1-2.05-.57v.06c0 2.19 1.56 4.02 3.63 4.43a4.55 4.55 0 0 1-2.04.08 4.52 4.52 0 0 0 4.22 3.14A9.07 9.07 0 0 1 0 19.54 12.8 12.8 0 0 0 6.92 21.5c8.3 0 12.84-6.88 12.84-12.84 0-.2 0-.39-.01-.58A9.17 9.17 0 0 0 22 5.92a9 9 0 0 1-2.6.71z"/>
      </svg>
    ),
  },
];

type Status = "idle" | "loading" | "success" | "error";

export default function Footer() {
  const [email,  setEmail]  = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");

  const isValidEmail = (val: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const handleSubscribe = async () => {
    if (!email.trim()) {
      setErrMsg("Please enter your email address.");
      setStatus("error");
      return;
    }
    if (!isValidEmail(email)) {
      setErrMsg("Please enter a valid email address.");
      setStatus("error");
      return;
    }
    setStatus("loading");
    setErrMsg("");
    try {
     {/*Api for news*/}
      await new Promise((r) => setTimeout(r, 1200));
      setStatus("success");
      setEmail("");
    } catch {
      setErrMsg("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubscribe();
  };

  return (
    <footer>
      <div className="bg-[#c8f0dc] px-5 sm:px-8 lg:px-12 pt-14 pb-12">
        <div className="max-w-[1160px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10
                          pb-8 border-b border-[#a8d9be]">
            <div>
              <p className="text-[20px] font-extrabold text-[#1a2e44] tracking-tight uppercase">
                Agri <span className="text-[#2d8a4e]">Product</span>
              </p>
              <p className="text-[13px] text-[#3d6b55] mt-1 max-w-xs leading-relaxed">
                Connecting farmers with the resources they need to grow smarter.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full bg-[#a8d9be] text-[#1a4d2e]
                             flex items-center justify-center
                             hover:bg-[#1a4d2e] hover:text-white
                             active:scale-95 transition-all duration-150"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.6fr] gap-8 lg:gap-10">
            {Object.entries(footerLinks).map(([heading, links]) => (
              <div key={heading}>
                <p className="text-[14px] font-bold text-[#1a2e44] mb-4 tracking-tight uppercase">
                  {heading}
                </p>
                <ul className="flex flex-col gap-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[13.5px] text-[#3d6b55] font-medium
                                   hover:text-[#1a4d2e] hover:pl-1
                                   transition-all duration-150 inline-block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="sm:col-span-2 lg:col-span-1">
              <p className="text-[14px] font-bold text-[#1a2e44] mb-2 tracking-tight uppercase">
                Newsletter
              </p>
              <p className="text-[13px] text-[#3d6b55] leading-relaxed font-medium mb-4">
                Get the latest agriculture updates and crop advisories delivered to your inbox.
              </p>
              <div className={`flex rounded-xl overflow-hidden border-2 bg-[#f0faf5]
                               w-full max-w-[360px] transition-all duration-200
                               ${status === "error"   ? "border-red-400"   :
                                 status === "success" ? "border-green-400" :
                                 "border-[#a0d9b8]"}`}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Your Email"
                  disabled={status === "loading" || status === "success"}
                  className="flex-1 min-w-0 bg-transparent px-4 py-3.5 text-[13.5px]
                             text-[#1a2e44] placeholder-gray-400 outline-none
                             disabled:opacity-60"
                />
                <button
                  onClick={handleSubscribe}
                  disabled={status === "loading" || status === "success"}
                  className={`flex items-center gap-1.5 px-4 py-3.5 text-[12.5px] font-bold
                              text-white whitespace-nowrap flex-shrink-0
                              transition-all duration-200 disabled:cursor-not-allowed
                              ${status === "success" ? "bg-[#16a34a]" : "bg-[#1f6b45] hover:bg-[#1a5c3a]"}`}
                >
                  {status === "loading" && (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"
                      style={{ animation: "spin 0.8s linear infinite" }}>
                      <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                    </svg>
                  )}
                  {status === "success" && (
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  )}
                  {status === "loading"  ? "Sending…"   :
                   status === "success"  ? "Subscribed!" :
                   "Subscribe"}
                </button>
              </div>
              {status === "error" && (
                <p className="mt-2 text-[12px] text-red-500 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {errMsg}
                </p>
              )}
              {status === "success" && (
                <p className="mt-2 text-[12px] text-green-600 flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  You&apos;re subscribed! Thanks for joining.
                </p>
              )}
              <div className="mt-5 flex flex-col gap-2">
                <a href="tel:+12255550118"
                  className="flex items-center gap-2 text-[13px] text-[#3d6b55] font-medium hover:text-[#1a4d2e] transition-colors">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>
                  </svg>
                  (225) 555-0118
                </a>
                <a href="mailto:help@agriproduct.com"
                  className="flex items-center gap-2 text-[13px] text-[#3d6b55] font-medium hover:text-[#1a4d2e] transition-colors">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  help@agriproduct.com
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
      <div className="bg-[#1f6b45] px-5 sm:px-8 lg:px-12 py-5">
        <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center
                        justify-between gap-3">

          <p className="text-[12.5px] text-white/60 text-center sm:text-left order-2 sm:order-1">
            © {new Date().getFullYear()} Agri Product. All rights reserved.
          </p>

          <div className="flex items-center gap-3 flex-wrap justify-center order-1 sm:order-2">
            <Link href="/legal#privacy"
              className="text-[12.5px] text-white/60 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/30">•</span>
            <Link href="/legal#terms"
              className="text-[12.5px] text-white/60 hover:text-white transition-colors">
              Terms of Service
            </Link>
            <span className="text-white/30">•</span>
            <Link href="/legal#security"
              className="text-[12.5px] text-white/60 hover:text-white transition-colors">
              Security
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </footer>
  );
}