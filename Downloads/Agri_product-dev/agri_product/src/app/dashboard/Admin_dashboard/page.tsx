'use client';
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  Video, Tractor, Briefcase, Leaf, CloudAlert, TrendingUp,
  Waves, Bell, BarChart2, Shield, Settings2, LayoutGrid,
  Users, UserCheck, HardHat,
} from "lucide-react";
import { FarmersPage } from "./FarmersPage";
import { ExpertsPage } from "./ExpertsPage";
import { LabourGroupsPage } from "./LabourGroupsPage";
import { MachineryOwnersPage } from "./MachineryOwnersPage";
import { ConsultationPage } from "./ConsultationPage";
import { MachineryPage } from "./MachineryPage";
import { LabourHiringPage } from "./LabourHiringPage";
import { CropAdvisoryPage } from "./CropAdvisoryPage";
import { WeatherPage } from "./WeatherPage";
import { MarketPricePage } from "./MarketPricePage";
import { RolesPage } from "./RolesPage";
import { ReportsPage } from "./ReportsPage";
import { SettingsPage } from "./SettingsPage";
import { NotificationPage } from "./NotificationPage";      

const SUB_NAV = ["Farmers", "Experts", "Machinery Owners", "Labour & Groups"];

// ✅ Lucide icons for SUB_NAV items
const SUB_NAV_ICONS: Record<string, React.ElementType> = {
  "Farmers":          Users,
  "Experts":          UserCheck,
  "Machinery Owners": Tractor,
  "Labour & Groups":  HardHat,
};

// ✅ Lucide icons for OTHER_NAV items (taken from DashboardPage.tsx)
const OTHER_NAV: { label: string; icon: React.ElementType }[] = [
  { label: "Consultations",       icon: Video      },
  { label: "Machinery Rental",    icon: Tractor    },
  { label: "Labour Hiring",       icon: Briefcase  },
  { label: "Crop Advisory",       icon: Leaf       },
  { label: "Weather",             icon: CloudAlert },
  { label: "Market Prices",       icon: TrendingUp },
  { label: "Dam Monitoring",      icon: Waves      },
  { label: "Notifications",       icon: Bell       },
  { label: "Reports",             icon: BarChart2  },
  { label: "Roles & Permissions", icon: Shield     },
  { label: "Settings",            icon: Settings2  },
];

const STAT_ROWS = [
  { label:"Total Farmers",         value:"0", change:"+0",   up:true,  bg:"bg-green-700",  path:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
  { label:"Active Experts",        value:"0", change:"+0%",  up:true,  bg:"bg-green-500",  path:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label:"Machinery Listed",      value:"0", change:"+0%",  up:true,  bg:"bg-orange-500", path:"M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10m0 0h2m8 0h2" },
  { label:"Labour Groups",         value:"0", change:"+0",   up:true,  bg:"bg-blue-500",   path:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
  { label:"Today's Consultations", value:"0", change:"+0%",  up:false, bg:"bg-purple-500", path:"M15 10l4.553-2.069A1 1 0 0121 8.82V15.18a1 1 0 01-1.447.894L15 14M3 8a2 2 0 012-2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" },
  { label:"Machinery Bookings",    value:"0", change:"+0%",  up:true,  bg:"bg-pink-500",   path:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
  { label:"Labour Bookings",       value:"0", change:"+0%",  up:true,  bg:"bg-cyan-500",   path:"M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { label:"Weather Alerts",        value:"0", change:"+0",   up:true,  bg:"bg-red-500",    path:"M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" },
  { label:"Dam Alerts",            value:"0", change:"0",    up:false, bg:"bg-indigo-500", path:"M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label:"Market Updates",        value:"0", change:"Live", up:true,  bg:"bg-green-500",  path:"M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" },
];

const INITIAL_NOTIFICATIONS: { id: number; text: string; time: string; unread: boolean }[] = [];

const QUICK_ACTIONS = [
  { label:"Approve Expert",        sub:"Review & approve expert profiles",      bg:"bg-green-100",  ic:"text-green-600",  path:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label:"Approve Machinery",     sub:"Verify machinery listings",             bg:"bg-orange-100", ic:"text-orange-500", path:"M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10m0 0h2m8 0h2" },
  { label:"Approve Labour Group",  sub:"Verify labour group registrations",     bg:"bg-blue-100",   ic:"text-blue-600",   path:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
  { label:"Push Weather Alert",    sub:"Send weather notifications to farmers", bg:"bg-red-100",    ic:"text-red-500",    path:"M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" },
  { label:"Create Advisory",       sub:"Publish crop advisory content",         bg:"bg-purple-100", ic:"text-purple-600", path:"M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label:"Document Verification", sub:"Review pending KYC documents",          bg:"bg-yellow-100", ic:"text-yellow-600", path:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
];

const RECENT_ACTIVITIES = [
  { text:"John Farmer joined",               time:"2 min ago"  },
  { text:"Payout request ₹5,000 from Kumar", time:"5 min ago"  },
  { text:"3 documents pending verification", time:"30 min ago" },
  { text:"Booking #1234 completed",          time:"1 hour ago" },
];

const ALL_PAGES = [
  { label:"Dashboard",           section:"Main"            },
  { label:"Farmers",             section:"User Management" },
  { label:"Experts",             section:"User Management" },
  { label:"Machinery Owners",    section:"User Management" },
  { label:"Labour & Groups",     section:"User Management" },
  { label:"Consultations",       section:"Services"        },
  { label:"Machinery Rental",    section:"Services"        },
  { label:"Labour Hiring",       section:"Services"        },
  { label:"Crop Advisory",       section:"Services"        },
  { label:"Weather",             section:"Monitoring"      },
  { label:"Market Prices",       section:"Monitoring"      },
  { label:"Dam Monitoring",      section:"Monitoring"      },
  { label:"Notifications",       section:"System"          },
  { label:"Reports",             section:"System"          },
  { label:"Roles & Permissions", section:"System"          },
  { label:"Settings",            section:"System"          },
];

const SIDEBAR_BG    = "#1B5E20";
const SIDEBAR_HDR   = "#154d1a";
const ACTIVE_BG     = "rgba(255,255,255,0.20)";
const HOVER_BG      = "rgba(255,255,255,0.08)";
const DIVIDER       = "rgba(255,255,255,0.12)";
const PAGE_BG       = "#f5f6f7";
const TOPBAR_BORDER = "#e5e7eb";

function getBreadcrumb(nav: string) {
  if (nav === "Dashboard") return ["Admin", "Dashboard"];
  if (SUB_NAV.includes(nav)) return ["Admin", "User Management", nav];
  if (["Consultations", "Machinery Rental", "Labour Hiring", "Crop Advisory"].includes(nav)) return ["Admin", "Services", nav];
  if (["Weather", "Market Prices", "Dam Monitoring"].includes(nav)) return ["Admin", "Monitoring", nav];
  return ["Admin", nav];
}

function NavBtn({ active, onClick, indent = false, children }: { active: boolean; onClick: () => void; indent?: boolean; children: React.ReactNode }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ backgroundColor: active ? ACTIVE_BG : hovered ? HOVER_BG : "transparent", transition: "background-color 150ms ease" }}
      className={`flex items-center gap-2.5 w-full text-left text-white ${indent ? "pl-8 pr-4 py-2" : "px-4 py-2.5"}`}
    >
      {children}
    </button>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center">
      <div className="w-16 h-16 rounded-2xl bg-[#E8F5E9] flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-[#1B5E20]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>
      <h2 className="text-[18px] font-bold text-gray-700">{title}</h2>
      <p className="text-[13px] text-gray-400 mt-1">This section is coming soon</p>
    </div>
  );
}

function DashboardHome({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
        <div>
          <h1 className="text-[22px] sm:text-[26px] font-bold text-gray-900" style={{ letterSpacing: "-0.4px" }}>Dashboard Overview</h1>
          <p className="text-[13px] text-gray-500 mt-1">Welcome back, Super Admin. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-1.5 text-[12px] text-gray-400 shrink-0 mt-1 sm:mt-0">
          <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />Last updated: 2 min ago
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
        {STAT_ROWS.map(s => (
          <div key={s.label} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl ${s.bg} flex items-center justify-center text-white shrink-0`}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.path} /></svg>
              </div>
              <span className={`text-[10px] sm:text-[11px] font-semibold px-1.5 py-0.5 rounded-full ${s.up ? "text-green-700 bg-green-50" : "text-red-600 bg-red-50"}`}>
                {s.up ? "↑" : "↓"} {s.change}
              </span>
            </div>
            <p className="text-[15px] sm:text-[17px] font-bold text-gray-800">{s.value}</p>
            <p className="text-[10px] sm:text-[11px] text-gray-400 mt-0.5 leading-tight">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100">
        <p className="text-[14px] font-bold text-gray-800">Quick Actions</p>
        <p className="text-[12px] text-gray-400 mb-3 mt-0.5">Common admin tasks</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {QUICK_ACTIONS.map(a => (
            <button key={a.label} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors text-left group">
              <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${a.bg} flex items-center justify-center shrink-0`}>
                <svg className={`w-4 h-4 sm:w-5 sm:h-5 ${a.ic}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={a.path} /></svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] sm:text-[13px] font-semibold text-gray-700 leading-tight">{a.label}</p>
                <p className="text-[10px] sm:text-[11px] text-gray-400 mt-0.5 truncate">{a.sub}</p>
              </div>
              <div className="w-6 h-6 rounded-full bg-gray-100 group-hover:bg-green-100 flex items-center justify-center shrink-0 transition-colors">
                <svg className="w-3.5 h-3.5 text-gray-400 group-hover:text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100">
        <p className="text-[13px] font-bold text-gray-700 mb-3 flex items-center gap-1.5">
          <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          Recent Activities
        </p>
        {RECENT_ACTIVITIES.map((a, i) => (
          <div key={i} className="flex items-center gap-2 sm:gap-3 py-2.5 sm:py-3 border-b border-gray-50 last:border-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
              <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <p className="flex-1 text-[11px] sm:text-[12px] text-gray-700">{a.text}</p>
            <span className="text-[10px] sm:text-[11px] text-gray-400 shrink-0">{a.time}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function SearchDropdown({ query, onSelect, onClose }: { query: string; onSelect: (label: string) => void; onClose: () => void }) {
  const results = ALL_PAGES.filter(p =>
    p.label.toLowerCase().includes(query.toLowerCase()) ||
    p.section.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute left-0 top-full mt-2 z-50 bg-white rounded-xl shadow-xl overflow-hidden"
        style={{ border: `1px solid ${TOPBAR_BORDER}`, width: "100%", minWidth: 260 }}>
        {results.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-4-4m0 0A7 7 0 105 5a7 7 0 0012 12z" />
            </svg>
            <p className="text-[12px] text-gray-400">No results for <span className="font-semibold text-gray-600">"{query}"</span></p>
          </div>
        ) : (
          <>
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{results.length} result{results.length !== 1 ? "s" : ""} found</p>
            </div>
            <div className="max-h-[260px] overflow-y-auto">
              {results.map((item, i) => (
                <button key={i} onClick={() => { onSelect(item.label); onClose(); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-[#F8FAF8] transition-colors text-left border-b border-gray-50 last:border-0">
                  <div className="w-7 h-7 rounded-lg bg-[#E8F5E9] flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-[#1B5E20]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-gray-800">{item.label}</p>
                    <p className="text-[10px] text-gray-400">{item.section}</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

function NotificationDropdown({ notifications, onMarkAllRead, onViewAll, onClose }: {
  notifications: typeof INITIAL_NOTIFICATIONS;
  onMarkAllRead: () => void;
  onViewAll: () => void;
  onClose: () => void;
}) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const content = (
    <>
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 sticky top-0 bg-white z-10">
        <span className="font-bold text-gray-900 text-[14px]">Notifications</span>
        <button onClick={onMarkAllRead} className="text-[12px] font-medium text-[#1B5E20] hover:underline">Mark all read</button>
      </div>
      {notifications.length === 0 ? (
        <div className="px-4 py-8 text-center"><p className="text-[13px] text-gray-400">No notifications</p></div>
      ) : (
        notifications.map(n => (
          <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-0">
            <div className="mt-1.5 shrink-0 w-2 h-2 rounded-full" style={{ backgroundColor: n.unread ? "#22c55e" : "#e5e7eb" }} />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-gray-800 leading-snug" style={{ fontWeight: n.unread ? 500 : 400 }}>{n.text}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{n.time}</p>
            </div>
          </div>
        ))
      )}
      <div className="px-4 py-3 text-center border-t border-gray-100">
        <button onClick={onViewAll} className="text-[12px] font-semibold text-[#1B5E20] hover:underline">View All Notifications</button>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <>
        <div className="fixed inset-0 z-40 bg-black/20" onClick={onClose} />
        <div className="fixed left-3 right-3 z-50 rounded-2xl shadow-2xl overflow-hidden bg-white"
          style={{ top: "64px", border: `1px solid ${TOPBAR_BORDER}`, maxHeight: "calc(100vh - 80px)", overflowY: "auto" }}>
          {content}
        </div>
      </>
    );
  }

  return (
    <div className="absolute right-0 top-full mt-2 z-50 rounded-xl shadow-xl overflow-hidden bg-white"
      style={{ border: `1px solid ${TOPBAR_BORDER}`, width: "340px" }}>
      {content}
    </div>
  );
}

export default function AdminDashboardPage() {
  const [activeNav, setActiveNav]         = useState("Dashboard");
  const [userOpen, setUserOpen]           = useState(true);
  const [profileOpen, setProfileOpen]     = useState(false);
  const [sidebarOpen, setSidebarOpen]     = useState(false);
  const [notifOpen, setNotifOpen]         = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [searchQuery, setSearchQuery]     = useState("");
  const [searchOpen, setSearchOpen]       = useState(false);

  const router = useRouter();

  const profileRef = useRef<HTMLDivElement>(null);
  const notifRef   = useRef<HTMLDivElement>(null);
  const searchRef  = useRef<HTMLDivElement>(null);
  const bellRef    = useRef<HTMLButtonElement>(null);
  const unread = notifications.filter(n => n.unread).length;

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    sessionStorage.clear();
    setProfileOpen(false);
    router.push("/login");
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
      if (notifRef.current   && !notifRef.current.contains(e.target as Node))   setNotifOpen(false);
      if (searchRef.current  && !searchRef.current.contains(e.target as Node))  { setSearchOpen(false); setSearchQuery(""); }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const nav = (label: string) => { setActiveNav(label); setSidebarOpen(false); };
  const breadcrumb = getBreadcrumb(activeNav);

  function renderPage() {
    switch (activeNav) {
      case "Farmers":             return <FarmersPage />;
      case "Experts":             return <ExpertsPage />;
      case "Labour & Groups":     return <LabourGroupsPage />;
      case "Machinery Owners":    return <MachineryOwnersPage />;
      case "Consultations":       return <ConsultationPage />;
      case "Machinery Rental":    return <MachineryPage />;
      case "Labour Hiring":       return <LabourHiringPage />;
      case "Crop Advisory":       return <CropAdvisoryPage />;
      case "Weather":             return <WeatherPage />;
      case "Market Prices":       return <MarketPricePage />;
      case "Roles & Permissions": return <RolesPage />;
      case "Reports":             return <ReportsPage />;
      case "Settings":            return <SettingsPage />;
      case "Notifications":       return <NotificationPage />;
      case "Dashboard":           return <DashboardHome onNavigate={nav} />;
      default:                    return <PlaceholderPage title={activeNav} />;
    }
  }

  return (
    <div className="flex min-h-screen text-[13px]" style={{ backgroundColor: PAGE_BG, fontFamily: "system-ui, -apple-system, sans-serif" }}>

      {sidebarOpen && (
        <div className="fixed inset-0 z-30 lg:hidden bg-black/30 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
      )}

      {/* SIDEBAR */}
      <aside
        style={{ backgroundColor: SIDEBAR_BG }}
        className={`fixed top-0 left-0 h-full z-40 w-[230px] flex flex-col transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:static lg:h-auto lg:min-h-full lg:translate-x-0 lg:z-auto`}
      >
        {/* Logo */}
        <div style={{ backgroundColor: SIDEBAR_HDR }} className="flex items-center gap-2.5 px-4 py-4 shrink-0">
          <div className="w-9 h-9 rounded-full bg-white shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
              <circle cx="12" cy="12" r="10" fill="#4CAF50" />
              <path d="M7 12.5l3.5 3.5 6.5-7" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-white font-bold text-[15px] tracking-wide">AgriAdmin</span>
          <button className="ml-auto lg:hidden text-white/70 hover:text-white transition-colors" onClick={() => setSidebarOpen(false)}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="flex flex-col flex-1 overflow-y-auto py-2">

          <NavBtn active={activeNav === "Dashboard"} onClick={() => nav("Dashboard")}>
            <LayoutGrid className="w-4 h-4 shrink-0 opacity-80" />
            <span className="text-[13px] font-semibold">Dashboard</span>
          </NavBtn>

          <div className="flex items-center justify-between px-4 pt-4 pb-1.5">
            <span className="text-[10px] font-bold text-white/60 tracking-widest uppercase">User Management</span>
            <button onClick={() => setUserOpen(!userOpen)} className="text-white/60 hover:text-white transition-colors">
              <svg className={`w-3 h-3 transition-transform duration-200 ${userOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          {userOpen && SUB_NAV.map(item => {
            const Icon = SUB_NAV_ICONS[item];
            return (
              <NavBtn key={item} active={activeNav === item} onClick={() => nav(item)} indent>
                <Icon className="w-4 h-4 shrink-0 opacity-70" />
                <span className="text-[12px]">{item}</span>
              </NavBtn>
            );
          })}

          <div className="mx-4 my-3 h-px" style={{ backgroundColor: DIVIDER }} />

          {OTHER_NAV.map(item => (
            <NavBtn key={item.label} active={activeNav === item.label} onClick={() => nav(item.label)}>
              <item.icon className="w-4 h-4 shrink-0 opacity-80" />
              <span className="text-[13px]">{item.label}</span>
            </NavBtn>
          ))}

          <div className="flex-1" />
        </div>
      </aside>
      <main className="flex-1 flex flex-col min-w-0 w-full">
        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-3 shrink-0 bg-white"
          style={{ borderBottom: `1px solid ${TOPBAR_BORDER}` }}>

          <button className="lg:hidden p-1.5 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors shrink-0" onClick={() => setSidebarOpen(true)}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>

          <div className="flex-1 min-w-0">
            <p className="sm:hidden text-[16px] font-bold text-gray-900 truncate">{activeNav}</p>
            <nav className="hidden sm:flex items-center gap-1.5 text-[13px] min-w-0">
              {breadcrumb.map((crumb, i) => (
                <span key={crumb} className="flex items-center gap-1.5 min-w-0 shrink-0">
                  {i > 0 && <svg className="w-3 h-3 shrink-0 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>}
                  <span className="truncate" style={{ color: i === breadcrumb.length - 1 ? "#111827" : "#6b7280", fontWeight: i === breadcrumb.length - 1 ? "600" : "400" }}>
                    {crumb}
                  </span>
                </span>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">

  
            <div className="hidden sm:block relative" ref={searchRef}>
              <div className="flex items-center gap-2 rounded-xl px-3 py-2 w-[180px] lg:w-[220px]"
                style={{ background: "#f9fafb", border: `1px solid ${searchOpen && searchQuery ? "#1B5E20" : TOPBAR_BORDER}`, transition: "border-color 150ms" }}>
                <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4-4m0 0A7 7 0 105 5a7 7 0 0012 12z" />
                </svg>
                <input
                  className="bg-transparent outline-none text-[13px] text-gray-700 w-full placeholder-gray-400"
                  placeholder="Search pages..."
                  value={searchQuery}
                  onChange={e => { setSearchQuery(e.target.value); setSearchOpen(true); }}
                  onFocus={() => setSearchOpen(true)}
                />
                {searchQuery && (
                  <button onClick={() => { setSearchQuery(""); setSearchOpen(false); }} className="text-gray-400 hover:text-gray-600 shrink-0 transition-colors">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              {searchOpen && searchQuery.trim().length > 0 && (
                <SearchDropdown
                  query={searchQuery}
                  onSelect={(label) => { nav(label); setSearchQuery(""); setSearchOpen(false); }}
                  onClose={() => { setSearchOpen(false); setSearchQuery(""); }}
                />
              )}
            </div>

            <div className="relative" ref={notifRef}>
              <button
                ref={bellRef}
                onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors"
                style={{ border: `1px solid ${TOPBAR_BORDER}`, backgroundColor: "#f9fafb" }}
              >
                <svg className="w-[18px] h-[18px] text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unread > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {unread}
                  </span>
                )}
              </button>
              {notifOpen && (
                <NotificationDropdown
                  notifications={notifications}
                  onMarkAllRead={() => setNotifications(p => p.map(n => ({ ...n, unread: false })))}
                  onViewAll={() => { nav("Notifications"); setNotifOpen(false); }}
                  onClose={() => setNotifOpen(false)}
                />
              )}
            </div>

            <div className="relative" ref={profileRef}>
              <button onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                className="flex items-center gap-1.5 sm:gap-2 hover:opacity-80 transition-opacity">
                <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-sm" style={{ backgroundColor: SIDEBAR_BG }}>
                  <span className="text-white font-bold text-[11px]">SA</span>
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <p className="font-semibold text-gray-800 text-[12px]">Super Admin</p>
                  <p className="text-gray-400 text-[10px]">admin@agritech.in</p>
                </div>
                <svg className={`hidden sm:block w-3.5 h-3.5 text-gray-400 ml-0.5 transition-transform ${profileOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 rounded-xl shadow-lg z-50 overflow-hidden bg-white" style={{ border: `1px solid ${TOPBAR_BORDER}` }}>
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2.5" style={{ background: "#f0f7f4" }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: SIDEBAR_BG }}>
                      <span className="text-white font-bold text-[12px]">SA</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-800 text-[12px]">Super Admin</p>
                      <p className="text-gray-400 text-[10px]">admin@agritech.in</p>
                    </div>
                  </div>
                  <button onClick={() => setProfileOpen(false)} className="w-full flex items-center gap-2.5 px-4 py-2.5 hover:bg-gray-50 transition-colors text-gray-700">
                    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    <span className="text-[13px] font-medium">Profile</span>
                  </button>
                  <button onClick={() => { nav("Settings"); setProfileOpen(false); }} className="w-full flex items-center gap-2.5 px-4 py-2.5 hover:bg-gray-50 transition-colors text-gray-700">
                    <Settings2 className="w-4 h-4 text-gray-400" />
                    <span className="text-[13px] font-medium">Settings</span>
                  </button>
                  <div className="border-t border-gray-100" />
                  <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-4 py-2.5 hover:bg-red-50 transition-colors text-red-600">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                    <span className="text-[13px] font-medium">Logout</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-5 space-y-4" style={{ backgroundColor: PAGE_BG }}>
          {renderPage()}
        </div>
      </main>
    </div>
  );
}