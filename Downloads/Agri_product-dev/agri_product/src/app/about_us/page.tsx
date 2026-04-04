"use client";

import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* ── HERO ── */}
      <section className="relative min-h-[480px] flex items-end pb-16 pt-[140px] overflow-hidden bg-[#1a4d2e]">
        <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-[#2d8a4e]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-40 rounded-full bg-[#52b788]/10 blur-2xl pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#52b788] animate-pulse" />
            <span className="text-white/80 text-sm font-medium tracking-wide">About Us</span>
          </div>

          {/* TODO: Update headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
            Rooted in Agriculture,<br />
            <span className="text-[#52b788]">Built for the Future</span>
          </h1>

          {/* TODO: Update subtext */}
          <p className="text-white/70 text-base sm:text-lg max-w-2xl leading-relaxed">
            Our story is just beginning. Stay tuned.
          </p>
        </div>

        <svg
          className="absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          fill="white"
        >
          <path d="M0,60 C360,0 1080,0 1440,60 L1440,60 L0,60 Z" />
        </svg>
      </section>

      {/*
       * ─────────────────────────────────────────────────────────────
       *  CONTENT PLACEHOLDER — fill in when ready
       *
       *  Suggested sections to add here:
       *    1. <MissionSection />       — Mission & vision statement
       *    2. <OurStorySection />      — Founding story / timeline
       *    3. <ValuesSection />        — Core values cards
       *    4. <StatsSection />         — Key numbers / milestones
       *    5. <TeamSection />          — Founders & team members
       * ─────────────────────────────────────────────────────────────
       */}
      <section className="max-w-3xl mx-auto px-6 py-28 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#f4fbf6] border border-[#c3e6cb] flex items-center justify-center mx-auto mb-6">
          <svg
            width="30"
            height="30"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2d8a4e"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a2e1a] mb-4">
          We're Just Getting Started
        </h2>
        <p className="text-gray-500 text-[15px] leading-relaxed max-w-xl mx-auto mb-8">
          Our story, mission, team, and values are being crafted with care.
          Check back soon — great things are coming.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 bg-[#2d8a4e] text-white font-bold rounded-xl
                       hover:bg-[#1f6b3a] transition-colors text-[14px]"
          >
            Back to Home
          </Link>
          <Link
            href="/blog"
            className="px-6 py-3 border-2 border-[#2d8a4e] text-[#2d8a4e] font-bold rounded-xl
                       hover:bg-[#f4fbf6] transition-colors text-[14px]"
          >
            Read Our Blog
          </Link>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#1a4d2e] py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to Grow with Us?
          </h2>
          <p className="text-white/70 text-[15px] mb-8 max-w-xl mx-auto">
            Join farmers and agri professionals already using Agri Product to make smarter decisions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/authentication/register"
              className="px-8 py-3.5 bg-[#2d8a4e] text-white font-bold rounded-xl
                         hover:bg-[#40916c] transition-colors text-[15px]"
            >
              Get Started Free
            </Link>
            <Link
              href="/blog"
              className="px-8 py-3.5 bg-white/10 text-white font-bold rounded-xl
                         hover:bg-white/20 transition-colors text-[15px] border border-white/20"
            >
              Read Our Blog
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}