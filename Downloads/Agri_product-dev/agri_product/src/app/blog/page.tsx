"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

interface Article {
  source:      { id: string | null; name: string };
  author:      string | null;
  title:       string;
  description: string | null;
  url:         string;
  urlToImage:  string | null;
  publishedAt: string;
  content:     string | null;
}

const categories = [
  { id: "all",      label: "All News",     query: "India farming OR agriculture OR farmer",              icon: "🌾" },
  { id: "agritech", label: "Agri-Tech",    query: "agricultural technology India farm drone precision",  icon: "🤖" },
  { id: "weather",  label: "Weather",      query: "India monsoon rainfall crop weather forecast",        icon: "🌦️" },
  { id: "market",   label: "Market",       query: "India mandi crop price market agriculture commodity", icon: "📈" },
  { id: "govt",     label: "Govt Schemes", query: "India government farmer scheme subsidy kisan",        icon: "🏛️" },
  { id: "organic",  label: "Organic",      query: "India organic farming natural agriculture",           icon: "🌿" },
];

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 60)  return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24)  return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

function readTime(text: string | null) {
  if (!text) return "2 min read";
  return `${Math.max(1, Math.ceil(text.split(" ").length / 200))} min read`;
}

const fallbackImages: Record<string, string> = {
  all:      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80",
  agritech: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
  weather:  "https://images.unsplash.com/photo-1504386106331-3e4e71712b38?w=800&q=80",
  market:   "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80",
  govt:     "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=800&q=80",
  organic:  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
};

function SkeletonCard({ featured = false }: { featured?: boolean }) {
  return (
    <div className={`bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse
                     ${featured ? "sm:col-span-2 sm:flex" : ""}`}>
      <div className={`bg-gray-200 flex-shrink-0
                       ${featured ? "sm:w-[52%] h-52 sm:h-auto" : "h-44"}`} />
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="h-3 bg-gray-200 rounded w-1/4" />
        <div className="h-5 bg-gray-200 rounded w-full" />
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-full" />
        <div className="h-3 bg-gray-200 rounded w-2/3" />
        <div className="flex gap-2 mt-auto pt-2">
          <div className="h-3 bg-gray-200 rounded w-16" />
          <div className="h-3 bg-gray-200 rounded w-16" />
        </div>
      </div>
    </div>
  );
}

function ArticleCard({ article, featured = false, categoryId }: {
  article: Article; featured?: boolean; categoryId: string;
}) {
  const [imgErr, setImgErr] = useState(false);
  const src = (!article.urlToImage || imgErr)
    ? (fallbackImages[categoryId] ?? fallbackImages.all)
    : article.urlToImage;

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group bg-white rounded-2xl overflow-hidden shadow-sm
                  hover:shadow-xl border border-gray-100 hover:border-green-200
                  transition-all duration-300 hover:-translate-y-1 flex flex-col
                  ${featured ? "sm:col-span-2 sm:flex-row" : ""}`}
    >
      <div className={`overflow-hidden bg-gray-100 flex-shrink-0
                       ${featured ? "sm:w-[52%] h-52 sm:h-auto" : "h-44 sm:h-48"}`}>
        <img
          src={src}
          alt={article.title}
          onError={() => setImgErr(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-col gap-2.5 flex-1 min-w-0
                       ${featured ? "p-6 sm:p-7" : "p-4 sm:p-5"}`}>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[10px] sm:text-[11px] font-bold text-[#2d8a4e] uppercase
                           tracking-wider bg-[#dcfce7] px-2.5 py-0.5 rounded-full flex-shrink-0">
            {article.source.name}
          </span>
          <span className="text-[11px] text-gray-400">{timeAgo(article.publishedAt)}</span>
        </div>
        <h3 className={`font-bold text-[#1a2e44] leading-snug
                        group-hover:text-[#2d8a4e] transition-colors duration-200
                        line-clamp-3
                        ${featured ? "text-[17px] sm:text-[21px]" : "text-[14px] sm:text-[16px]"}`}>
          {article.title}
        </h3>
        {article.description && (
          <p className={`text-gray-500 leading-relaxed line-clamp-2
                         ${featured ? "text-[13.5px] sm:text-[15px]" : "text-[12.5px] sm:text-[13px]"}`}>
            {article.description}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-2.5 border-t border-gray-100">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="w-5 h-5 rounded-full bg-[#e8f5e9] flex items-center justify-center flex-shrink-0">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#2d8a4e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <span className="text-[11px] sm:text-[12px] text-gray-500 truncate">
              {article.author?.split(",")[0] ?? "Staff Reporter"}
            </span>
          </div>
          <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-gray-400 flex-shrink-0">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {readTime(article.description)}
          </div>
        </div>

        <span className="inline-flex items-center gap-1 text-[11px] sm:text-[12px]
                         font-bold text-[#2d8a4e] group-hover:gap-2 transition-all duration-200">
          Read full article
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </span>
      </div>
    </a>
  );
}

/* ══════════════════════════════════════════════
   BLOG PAGE
══════════════════════════════════════════════ */
export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [articles,       setArticles]       = useState<Article[]>([]);
  const [loading,        setLoading]        = useState(true);
  const [error,          setError]          = useState("");
  const [page,           setPage]           = useState(1);
  const [totalResults,   setTotalResults]   = useState(0);
  const [searchQuery,    setSearchQuery]    = useState("");
  const [debouncedQ,     setDebouncedQ]     = useState("");
  const PAGE_SIZE = 9;

  /* Debounce search */
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQ(searchQuery), 500);
    return () => clearTimeout(t);
  }, [searchQuery]);

  /* Reset page on category / search change */
  useEffect(() => { setPage(1); }, [activeCategory, debouncedQ]);

  /* ─────────────────────────────────────────────────────────────
     FETCH NEWS
     Uses GNews API (free — 100 req/day, no CORS issues).
     Add NEXT_PUBLIC_GNEWS_API_KEY to .env.local to activate.
     Without key → shows polished demo articles.

     Alternative: swap for NewsAPI block (see comments below).
  ───────────────────────────────────────────────────────────── */
  const fetchNews = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const cat    = categories.find(c => c.id === activeCategory)!;
      const q      = debouncedQ.trim() || cat.query;
      const from   = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
                       .toISOString().split("T")[0];

      const apiKey = process.env.NEXT_PUBLIC_GNEWS_API_KEY;

      if (!apiKey) {
        /* No key — show demo articles */
        await new Promise(r => setTimeout(r, 600)); // simulate loading
        setArticles(DEMO_ARTICLES);
        setTotalResults(DEMO_ARTICLES.length);
        setLoading(false);
        return;
      }

      /* ── GNews API ── */
      const url =
        `https://gnews.io/api/v4/search?` +
        `q=${encodeURIComponent(q)}&` +
        `lang=en&country=in&` +
        `max=${PAGE_SIZE}&page=${page}&` +
        `from=${from}T00:00:00Z&` +
        `token=${apiKey}`;

      const res  = await fetch(url);
      const data = await res.json();
      if (data.errors) throw new Error(data.errors.join(", "));

      /* Normalise GNews shape → our Article shape */
      const normalised: Article[] = (data.articles ?? []).map((a: any) => ({
        source:      { id: null, name: a.source?.name ?? "Unknown" },
        author:      a.source?.name ?? null,
        title:       a.title,
        description: a.description,
        url:         a.url,
        urlToImage:  a.image,
        publishedAt: a.publishedAt,
        content:     a.content,
      }));

      setArticles(normalised);
      setTotalResults(data.totalArticles ?? normalised.length);

      /*
      ── OPTION B: NewsAPI (need NEXT_PUBLIC_NEWS_API_KEY) ──
      const url = `https://newsapi.org/v2/everything?` +
        `q=${encodeURIComponent(q)}&language=en&sortBy=publishedAt&` +
        `pageSize=${PAGE_SIZE}&page=${page}&from=${from}&` +
        `apiKey=${process.env.NEXT_PUBLIC_NEWS_API_KEY}`;
      const res  = await fetch(url);
      const data = await res.json();
      if (data.status !== "ok") throw new Error(data.message);
      setArticles(data.articles.filter((a: Article) => a.title !== "[Removed]"));
      setTotalResults(data.totalResults ?? 0);
      */

    } catch (err: any) {
      setError(err.message ?? "Failed to load news.");
      setArticles(DEMO_ARTICLES);
      setTotalResults(DEMO_ARTICLES.length);
    } finally {
      setLoading(false);
    }
  }, [activeCategory, page, debouncedQ]);

  useEffect(() => { fetchNews(); }, [fetchNews]);

  const totalPages = Math.ceil(totalResults / PAGE_SIZE);
  const hasKey     = !!process.env.NEXT_PUBLIC_GNEWS_API_KEY;

  return (
    <div className="min-h-screen bg-[#f7faf8] flex flex-col">
      <Header />
      <section className="bg-gradient-to-br from-[#1a4d2e] via-[#2d6a4f] to-[#44834e]
                           pt-28 sm:pt-32 pb-10 sm:pb-14 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-white/5 rounded-full
                        -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 sm:w-64 h-40 sm:h-64 bg-white/5 rounded-full
                        translate-y-1/2 -translate-x-1/4 pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                          bg-white/10 border border-white/20 text-white/80
                          text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80] animate-pulse flex-shrink-0" />
            Live Agriculture News
          </div>

          <h1 className="text-[28px] sm:text-[42px] lg:text-[52px] font-extrabold text-white
                         leading-tight tracking-tight mb-3 sm:mb-4">
            India Farm &amp;<br className="hidden sm:block" /> Agri-Tech Daily
          </h1>
          <p className="text-[13px] sm:text-[16px] text-white/70 max-w-lg mx-auto
                        leading-relaxed mb-6 sm:mb-8 px-2">
            Latest news on Indian farming, government schemes, market prices,
            and agricultural technology — updated daily.
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto">
            <div className="flex items-center bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="pl-4 text-gray-400 flex-shrink-0">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search — wheat, drone, kisan, mandi…"
                className="flex-1 px-3 py-3 sm:py-3.5 text-[13px] sm:text-[14px]
                           text-[#1a2e44] placeholder-gray-400 outline-none bg-transparent"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")}
                  className="px-2 text-gray-400 hover:text-gray-600">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              )}
              <button onClick={fetchNews}
                className="m-1.5 px-4 py-2 bg-[#2d8a4e] hover:bg-[#1f6b3a] text-white
                           text-[12px] sm:text-[13px] font-bold rounded-xl transition-colors flex-shrink-0">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-white border-b border-gray-100 sticky top-[104px] z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1.5 overflow-x-auto py-3 scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full
                            text-[11px] sm:text-[13px] font-semibold whitespace-nowrap
                            flex-shrink-0 transition-all duration-200
                  ${activeCategory === cat.id
                    ? "bg-[#2d8a4e] text-white shadow-sm"
                    : "text-gray-600 hover:bg-[#e8f5e9] hover:text-[#1a4d2e]"
                  }`}
              >
                <span className="text-[13px]">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
            <button
              onClick={() => { setPage(1); fetchNews(); }}
              disabled={loading}
              className="ml-auto flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px]
                         font-semibold text-gray-500 hover:bg-gray-100 border border-gray-200
                         flex-shrink-0 transition-all duration-200 disabled:opacity-50"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                className={loading ? "animate-spin" : ""}>
                <polyline points="23 4 23 10 17 10"/>
                <polyline points="1 20 1 14 7 14"/>
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
              </svg>
              Refresh
            </button>
          </div>
        </div>
      </div>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-7 sm:py-10">
        <div className="flex items-start sm:items-center justify-between mb-5 gap-3 flex-wrap">
          <div>
            <h2 className="text-[16px] sm:text-[20px] font-extrabold text-[#1a2e44]">
              {debouncedQ
                ? `Results for "${debouncedQ}"`
                : `${categories.find(c => c.id === activeCategory)?.label} News`}
            </h2>
            {!loading && (
              <p className="text-[11px] sm:text-[12px] text-gray-400 mt-0.5">
                {totalResults.toLocaleString()} articles
                {hasKey ? " • Updates daily" : " • Demo mode"}
              </p>
            )}
          </div>
          {totalPages > 1 && (
            <span className="text-[11px] sm:text-[12px] text-gray-400 flex-shrink-0">
              Page {page} of {totalPages}
            </span>
          )}
        </div>
        {!hasKey && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl
                          flex items-start gap-3">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#d97706"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0 mt-0.5">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <div>
              <p className="text-[12px] sm:text-[13px] font-bold text-amber-800">
                Demo Mode — showing sample articles
              </p>
              <p className="text-[11px] sm:text-[12px] text-amber-700 mt-0.5">
                To load live news, get a free key at{" "}
                <a href="https://gnews.io" target="_blank" rel="noopener noreferrer"
                  className="font-bold underline">gnews.io</a>
                , then add{" "}
                <code className="bg-amber-100 px-1 rounded text-[10px]">
                  NEXT_PUBLIC_GNEWS_API_KEY=your_key
                </code>{" "}
                to your <code className="bg-amber-100 px-1 rounded text-[10px]">.env.local</code>
              </p>
            </div>
          </div>
        )}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#dc2626"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p className="text-[12px] sm:text-[13px] text-red-700 font-medium">
              {error} — showing sample articles instead.
            </p>
          </div>
        )}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            <SkeletonCard featured />
            {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}
        {!loading && articles.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {articles.map((article, i) => (
              <ArticleCard
                key={article.url + i}
                article={article}
                featured={i === 0}
                categoryId={activeCategory}
              />
            ))}
          </div>
        )}
        {!loading && articles.length === 0 && (
          <div className="text-center py-16 sm:py-24">
            <div className="text-5xl mb-4">🌾</div>
            <p className="text-[15px] sm:text-[17px] font-bold text-[#1a2e44]">No articles found</p>
            <p className="text-[12px] sm:text-[13px] text-gray-400 mt-1">
              Try a different search term or category
            </p>
            <button
              onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
              className="mt-4 px-5 py-2.5 bg-[#2d8a4e] text-white text-[13px] font-bold
                         rounded-xl hover:bg-[#1f6b3a] transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10 flex-wrap">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl
                         border-2 border-gray-200 text-[12px] sm:text-[13px] font-bold text-gray-600
                         hover:border-[#2d8a4e] hover:text-[#2d8a4e]
                         disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
              </svg>
              Prev
            </button>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const p = Math.max(1, Math.min(page - 2, totalPages - 4)) + i;
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-9 h-9 rounded-xl text-[12px] sm:text-[13px] font-bold
                                transition-all duration-200
                      ${p === page
                        ? "bg-[#2d8a4e] text-white"
                        : "text-gray-600 hover:bg-[#e8f5e9] hover:text-[#1a4d2e]"
                      }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl
                         border-2 border-gray-200 text-[12px] sm:text-[13px] font-bold text-gray-600
                         hover:border-[#2d8a4e] hover:text-[#2d8a4e]
                         disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
            >
              Next
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        )}
      </main>

      <Footer />

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        .line-clamp-2 { display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden; }
        .line-clamp-3 { display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden; }
      `}</style>
    </div>
  );
}
const DEMO_ARTICLES: Article[] = [
  {
    source: { id: null, name: "The Hindu BusinessLine" }, author: "Shishir Sinha",
    title: "Kharif crop sowing surpasses last year's area amid good monsoon progress",
    description: "Farmers across major states have sown kharif crops on over 105 million hectares this season, surpassing last year's coverage by nearly 4%, boosted by timely and well-distributed monsoon rainfall.",
    url: "https://www.thehindubusinessline.com", urlToImage: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80",
    publishedAt: new Date(Date.now() - 2 * 3600000).toISOString(), content: null,
  },
  {
    source: { id: null, name: "Economic Times" }, author: "Dipak Dash",
    title: "Government launches PM-KISAN 16th instalment — ₹2,000 credited to 9.4 crore farmers",
    description: "The Prime Minister Kisan Samman Nidhi scheme's 16th instalment has been released, directly crediting ₹2,000 into the bank accounts of 9.4 crore eligible farmers across India.",
    url: "https://economictimes.indiatimes.com", urlToImage: "https://images.unsplash.com/photo-1607863680198-23d4b2565df0?w=800&q=80",
    publishedAt: new Date(Date.now() - 5 * 3600000).toISOString(), content: null,
  },
  {
    source: { id: null, name: "AgriTech India" }, author: "Riya Mehta",
    title: "Precision farming drones now affordable for small farmers under SMAM scheme",
    description: "Under the Sub-Mission on Agricultural Mechanisation, drones for crop spraying are now available to small farmers at 50% government subsidy, transforming productivity.",
    url: "https://agritechindiaexpo.com", urlToImage: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
    publishedAt: new Date(Date.now() - 8 * 3600000).toISOString(), content: null,
  },
  {
    source: { id: null, name: "Mint" }, author: "Zia Haq",
    title: "MSP for rabi crops hiked by up to ₹150 per quintal for wheat and mustard",
    description: "The Cabinet Committee on Economic Affairs approved a hike in the Minimum Support Price for all rabi crops, with wheat MSP raised to ₹2,425 per quintal.",
    url: "https://livemint.com", urlToImage: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80",
    publishedAt: new Date(Date.now() - 12 * 3600000).toISOString(), content: null,
  },
  {
    source: { id: null, name: "Down To Earth" }, author: "Kundan Pandey",
    title: "Natural farming movement gains momentum — 25 lakh farmers adopt zero-budget practices",
    description: "India's zero-budget natural farming initiative has enrolled over 25 lakh farmers, reducing input costs by 40–60% and improving soil health across multiple states.",
    url: "https://downtoearth.org.in", urlToImage: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
    publishedAt: new Date(Date.now() - 16 * 3600000).toISOString(), content: null,
  },
  {
    source: { id: null, name: "Krishi Jagran" }, author: "Pramod Kumar",
    title: "IMD predicts above-normal northeast monsoon for Tamil Nadu and Andhra Pradesh",
    description: "IMD has forecast above-normal rainfall projecting 108% of the long-period average for Tamil Nadu, Andhra Pradesh, and parts of Karnataka this season.",
    url: "https://krishijagran.com", urlToImage: "https://images.unsplash.com/photo-1504386106331-3e4e71712b38?w=800&q=80",
    publishedAt: new Date(Date.now() - 20 * 3600000).toISOString(), content: null,
  },
  {
    source: { id: null, name: "Business Standard" }, author: "Sanjeeb Mukherjee",
    title: "AI-based soil health cards to replace manual testing in 100 districts by 2025",
    description: "The Agriculture Ministry plans to deploy AI-powered mobile soil testing units in 100 priority districts, cutting turnaround time from weeks to hours.",
    url: "https://business-standard.com", urlToImage: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80",
    publishedAt: new Date(Date.now() - 24 * 3600000).toISOString(), content: null,
  },
  {
    source: { id: null, name: "The Indian Express" }, author: "Harikishan Sharma",
    title: "Punjab farmers shift to direct seeded rice to save water and reduce stubble burning",
    description: "Over 8 lakh acres in Punjab have shifted to Direct Seeded Rice technology, helping conserve groundwater and reduce paddy straw burning.",
    url: "https://indianexpress.com", urlToImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    publishedAt: new Date(Date.now() - 30 * 3600000).toISOString(), content: null,
  },
  {
    source: { id: null, name: "Financial Express" }, author: "Subhash Narayan",
    title: "NABARD releases ₹1.2 lakh crore for rural and agricultural credit in 2024–25",
    description: "NABARD has disbursed a record ₹1.2 lakh crore for short-term crop loans and long-term agricultural infrastructure credit this financial year.",
    url: "https://financialexpress.com", urlToImage: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80",
    publishedAt: new Date(Date.now() - 36 * 3600000).toISOString(), content: null,
  },
];