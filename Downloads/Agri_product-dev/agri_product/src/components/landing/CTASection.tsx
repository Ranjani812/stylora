export default function CTASection() {
  return (
    <section className="w-full bg-[#1a4d2e] px-6 py-14 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#2a6e3f] opacity-30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#2a6e3f] opacity-20 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          <div
            className="flex flex-col gap-5 pr-0 md:pr-12 pb-10 md:pb-0
                        border-b md:border-b-0 md:border-r border-white/20"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              Start Managing Your <br className="hidden sm:block" />
              Farm Smarter Today
            </h2>
            <p className="text-[16px] text-white/80 leading-relaxed max-w-sm">
              Access real-time weather, market prices, expert advisory, and on-demand services.
            </p>
            <div className="mt-2">
              <a
                href="/register/farmer"
                className="inline-block px-8 py-4 rounded-xl text-[15px] font-bold
                           bg-[#3a8a4a] text-white border-2 border-[#4fa860]
                           hover:bg-[#2f7340] transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Create Farmer Account
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-9 pl-0 md:pl-12 pt-10 md:pt-0">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              Become a Service Partner
            </h2>
            <p className="text-[16px] text-white/80 leading-relaxed max-w-sm">
              Offer consultancy, list machinery, or register your labour team.
            </p>
            <div className="mt-2">
              <a
                href="/register/provider"
                className="inline-block px-8 py-4 rounded-xl text-[15px] font-bold
                           bg-transparent text-white border-2 border-white/60
                           hover:bg-white hover:text-[#1a4d2e] transition-all duration-200
                           shadow-md hover:shadow-lg"
              >
                Join as Service Provider
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}