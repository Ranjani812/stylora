"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const stats = [
  { value: "0+", label: "Farmers Served"    },
  { value: "0+", label: "Expert Consultants" },
  { value: "0%", label: "Satisfaction Rate"  },
  { value: "0",  label: "Districts Covered"  },
];
const rotatingWords = ["Smarter", "Faster", "Better", "Stronger"];

export default function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % rotatingWords.length);
        setVisible(true);
      }, 300);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-white">
      <div
        className="absolute inset-0 bg-[url('/herosection/farm.png')] bg-cover bg-center bg-no-repeat"
        aria-hidden="true"
      >
      </div>
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#dcfce7]/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] rounded-full bg-[#bbf7d0]/30 blur-3xl pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-[180px] pb-16 sm:pt-[180px] sm:pb-20 min-h-screen flex flex-col justify-center">
        <div className="max-w-[680px]">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#dcfce7] border border-[#86efac] mb-6 sm:mb-8">
            <span className="w-2 h-2 rounded-full bg-[#16a34a] animate-pulse" />
            <span className="text-[13px] font-semibold text-[#15803d] tracking-wide">
              India&apos;s Emerging Farm Services Platform
            </span>
          </div>
          <h1 className="text-[42px] sm:text-[56px] lg:text-[68px] font-extrabold text-[#1a2e44] leading-[1.08] -tracking-[1.5px] mb-4 sm:mb-6">
            Farm{" "}
            <span
              className="text-[#2d8a4e] inline-block transition-all duration-300"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(-10px)",
              }}
            >
              {rotatingWords[wordIndex]}
            </span>
            <br className="hidden sm:block" />
            <span className="text-[#1a2e44]"> Starts Here</span>
          </h1>
          <p className="text-[16px] sm:text-[18px] lg:text-[19px] text-[#4a6b5c] leading-[1.7] mb-8 sm:mb-10 font-medium max-w-[500px]">
            Expert advisory, on-demand labour, and machinery — all in one platform tailored to your land and season.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 sm:mb-16">
            <Link
              href="/consult"
              className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl
                         bg-gradient-to-r from-[#44834e] to-[#6abf69] text-white
                         text-[15px] sm:text-[16px] font-bold shadow-lg
                         hover:brightness-110 hover:shadow-xl hover:-translate-y-0.5
                         transition-all duration-200 active:translate-y-0"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 3.31 1.61 6.24 4.16 8.16L3 22l4.83-1.21c1.28.39 2.65.6 4.07.6 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
              </svg>
              Consult an Expert
            </Link>

            <Link
              href="/advisory"
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-2xl
                         bg-white text-[#2d5a41] border-2 border-[#b5d9c4]
                         text-[15px] sm:text-[16px] font-bold
                         hover:bg-[#e8f5e9] hover:border-[#6abf69] hover:-translate-y-0.5
                         transition-all duration-200 active:translate-y-0 shadow-sm hover:shadow-md"
            >
              View Crop Advisory
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-5 max-w-[520px]">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col gap-0.5">
                <span className="text-[26px] sm:text-[28px] font-extrabold text-[#1a4d2e] leading-none">
                  {stat.value}
                </span>
                <span className="text-[12px] sm:text-[13px] text-[#5a7a69] font-medium leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-[0] pointer-events-none">
        <svg
          viewBox="0 0 1440 60"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[40px] sm:h-[60px]"
        >
          <path d="M0,40 C360,0 1080,60 1440,20 L1440,60 L0,60 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}