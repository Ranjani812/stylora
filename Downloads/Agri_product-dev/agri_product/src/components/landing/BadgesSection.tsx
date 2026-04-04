import { ReactNode } from "react";

interface Badge {
  id: number;
  label: string;
  icon: ReactNode;
}

const badges: Badge[] = [
  {
    id: 1,
    label: "Verified Experts",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    id: 2,
    label: "Skilled Labour Teams",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        <path d="M21 21v-2a4 4 0 0 0-3-3.85" />
      </svg>
    ),
  },
  {
    id: 3,
    label: "Inspected Machinery",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    id: 4,
    label: "Secure Payments",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
];

export default function BadgesSection() {
  return (
    <section className="w-full bg-[#e8f8ee] py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className="flex flex-col items-center text-center gap-4 group"
            >
              <div
                className="w-16 h-16 rounded-full bg-white shadow-sm
                            flex items-center justify-center flex-shrink-0
                            transition-transform duration-300 group-hover:scale-110
                            group-hover:shadow-md"
              >
                {badge.icon}
              </div>
              <span className="text-[15px] font-semibold text-[#1a2e44]">{badge.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}