const cards = [
  {
    id: 1,
    image: "/smartfarming/liveweather.jpg",
    imageAlt: "Storm clouds over green farm field",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25" />
        <line x1="8" y1="19" x2="8" y2="21" />
        <line x1="8" y1="13" x2="8" y2="15" />
        <line x1="16" y1="19" x2="16" y2="21" />
        <line x1="16" y1="13" x2="16" y2="15" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="12" y1="15" x2="12" y2="17" />
      </svg>
    ),
    title: "Weather Monitoring",
    description: "Get hyperlocal weather forecasts and rainfall predictions to plan your farming activities.",
  },
  {
    id: 2,
    image: "/smartfarming/marketprice.png",
    imageAlt: "Busy market stall with vegetables and price boards",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    title: "Live Market Prices",
    description: "Track real-time crop prices across mandis. Make informed decisions on when to sell.",
  },
  {
    id: 3,
    image: "/smartfarming/Damwaterlevel.png",
    imageAlt: "Dam water reservoir with surrounding landscape",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M2 12h4M18 12h4M12 2v4M12 18v4" />
        <path d="M7 7l2 2M15 15l2 2M7 17l2-2M15 9l2-2" />
      </svg>
    ),
    title: "Dam Water Levels",
    description: "Monitor water availability in nearby dams. Plan irrigation schedules based on resources.",
  },
];

const bottomBadges = [
  {
    id: 1,
    label: "Always Updated",
    sub: "Refreshes every 15 min",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: 2,
    label: "Location-Based",
    sub: "For your farm area",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    id: 3,
    label: "Smart Insights",
    sub: "AI recommendations",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
  },
];

export default function SmartFarmingDecisions() {
  return (
    <section className="w-full bg-[#f4fbf6] py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

  
        <div className="flex flex-col items-center text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full
                          bg-[#dcfce7] border border-[#86efac] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#16a34a] animate-pulse flex-shrink-0" />
            <span className="text-[11px] sm:text-[13px] font-semibold text-[#15803d] tracking-wide">
              Real-Time Intelligence
            </span>
          </div>
          <h2 className="text-[26px] sm:text-[36px] lg:text-[42px] font-extrabold
                         text-[#1a2e44] tracking-tight mb-3 leading-tight px-2">
            Smart Farming Decisions
          </h2>
          <p className="text-[13.5px] sm:text-[16px] text-gray-500 max-w-xl leading-relaxed px-2">
            Access live updates and critical data to make informed decisions for your farm
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-5 sm:mb-8">
          {cards.map((card) => (
            <div
              key={card.id}
              className="relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl
                         transition-all duration-300 hover:-translate-y-1 group
                         min-h-[240px] sm:min-h-[290px] lg:min-h-[320px] flex flex-col justify-end"
            >
              <div className="absolute inset-0">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="w-full h-full object-cover object-center grayscale
                             transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
              </div>
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4
                              flex items-start justify-between z-10">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white shadow-md
                                flex items-center justify-center flex-shrink-0">
                  {card.icon}
                </div>
                <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white shadow-sm">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#16a34a] animate-pulse flex-shrink-0" />
                  <span className="text-[11px] sm:text-[12px] font-semibold text-[#16a34a]">
                    Live
                  </span>
                </div>
              </div>
              <div className="relative z-10 px-4 sm:px-5 pb-4 sm:pb-5 pt-14 flex flex-col gap-1.5 sm:gap-2">
                <h3 className="text-[16px] sm:text-[19px] lg:text-[20px] font-bold text-white leading-snug">
                  {card.title}
                </h3>
                <p className="text-[12px] sm:text-[13.5px] text-white/85 leading-relaxed">
                  {card.description}
                </p>
                <div className="flex items-center gap-1.5 mt-1.5 sm:mt-2 pt-2 sm:pt-3 border-t border-white/20">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round" className="opacity-70 flex-shrink-0">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                  <span className="text-[11px] sm:text-[12px] text-white/70 font-medium">
                    Real-time monitoring
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-[#e8f5ee] rounded-2xl px-4 sm:px-6 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-center
                          divide-y sm:divide-y-0 sm:divide-x divide-[#b8dfc9]">
            {bottomBadges.map((badge) => (
              <div
                key={badge.id}
                className="flex items-center gap-3 w-full sm:w-auto
                           py-3 sm:py-0 sm:px-8 lg:px-10
                           first:pt-0 last:pb-0 sm:first:pt-0 sm:last:pb-0"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#16a34a]
                                flex items-center justify-center flex-shrink-0 shadow-sm">
                  {badge.icon}
                </div>
                <div className="flex flex-col">
                  <span className="text-[13.5px] sm:text-[14px] font-bold text-[#1a2e44] leading-snug">
                    {badge.label}
                  </span>
                  <span className="text-[11.5px] sm:text-[12.5px] text-[#5a7a69]">
                    {badge.sub}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}