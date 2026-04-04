"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface NavbarProps {
  backHref?: string;
  backLabel?: string;
}

const Navbar: React.FC<NavbarProps> = ({
  backHref = "@/landing/page.tsx",
  backLabel = "Back to Home",
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300
        ${scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3"
          : "bg-white shadow-sm py-4"
        }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
        >
          <div
            className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center
                       shadow-sm group-hover:shadow-md group-hover:bg-green-700
                       transition-all duration-200 group-hover:scale-105"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-5H7l5-7v5h4l-5 7z"
                fill="white"
              />
              <path
                d="M17 8.5C15.5 5.5 12 4 9 5.5c2 0 4 1.5 4.5 3.5C14 11 13 13 11 14c3 0 6-2 6-5.5z"
                fill="white"
              />
            </svg>
          </div>

          <span
            className="text-[#1a2e1a] font-extrabold tracking-widest text-sm uppercase
                       group-hover:text-green-700 transition-colors duration-200"
          >
            Agri{" "}
            <span className="text-green-600 group-hover:text-green-800 transition-colors duration-200">
              Product
            </span>
          </span>
        </Link>
        <Link
          href={backHref}
          className="flex items-center gap-2 text-sm font-bold text-gray-700
                     px-4 py-2 rounded-lg border border-transparent
                     hover:text-green-700 hover:bg-green-50 hover:border-green-200
                     active:bg-green-100 transition-all duration-200 group/back"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-200 group-hover/back:-translate-x-1"
          >
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          <span className="hidden sm:inline">{backLabel}</span>
          <span className="sm:hidden">Home</span>
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;