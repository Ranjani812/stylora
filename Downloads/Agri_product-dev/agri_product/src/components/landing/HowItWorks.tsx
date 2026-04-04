import { ReactNode } from "react";

interface Step {
  id: number;
  icon: ReactNode;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    id: 1,
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <line x1="9" y1="12" x2="15" y2="12" />
        <line x1="9" y1="16" x2="13" y2="16" />
        <line x1="9" y1="8" x2="15" y2="8" />
      </svg>
    ),
    title: "Register & Add Farm Details",
    description: "Create account and input your farm data.",
  },
  {
    id: 2,
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: "Choose Service",
    description:
      "Select from Video Consultation, Skilled Labour Hiring, or Farm Machinery Rental",
  },
  {
    id: 3,
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <circle cx="8" cy="15" r="1" fill="#16a34a" />
        <circle cx="12" cy="15" r="1" fill="#16a34a" />
        <circle cx="16" cy="15" r="1" fill="#16a34a" />
      </svg>
    ),
    title: "Select Time Slot",
    description: "Pick your preferred booking schedule.",
  },
  {
    id: 4,
    icon: (
      <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
    title: "Service Delivered",
    description: "Receive the selected service at your farm",
  },
];

export default function HowItWorks() {
  return (
    <section className="w-full py-16 px-6 bg-[#f5f5f0]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-[#1a2e44] tracking-widest uppercase mb-4">
            How It Works
          </h2>
          <p className="text-[16px] text-gray-500 max-w-2xl mx-auto">
            Simple steps to access expert advisory, skilled labour, and farm machinery services.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white rounded-2xl px-6 pt-8 pb-8 flex flex-col items-center text-center
                         shadow-sm border border-gray-100
                         transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="w-20 h-20 rounded-2xl bg-[#dcfce7] flex items-center justify-center mb-6 flex-shrink-0">
                {step.icon}
              </div>
              <h3 className="text-[17px] font-bold text-[#1a2e44] leading-snug mb-3">
                {step.title}
              </h3>
              <p className="text-[14px] text-gray-500 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}