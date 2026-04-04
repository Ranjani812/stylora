'use client';
import { useState } from "react";

type Farmer = {
  id: string;
  initials: string;
  name: string;
  phone: string;
  location: string;
  land: string;
  crops: string[];
  bookings: number;
  status: string;
  lastActive: string;
};

const FARMERS: Farmer[] = [];

const CROP_COLORS: Record<string, string> = {
  Sugarcane: "bg-green-100 text-green-700",
  Turmeric:  "bg-yellow-100 text-yellow-700",
  Grapes:    "bg-purple-100 text-purple-700",
  Banana:    "bg-orange-100 text-orange-700",
  Cotton:    "bg-blue-100 text-blue-700",
  Soybean:   "bg-lime-100 text-lime-700",
  Orange:    "bg-amber-100 text-amber-700",
};

const STATUS_STYLE: Record<string, string> = {
  Active:    "bg-green-50 text-green-700 border border-green-200",
  Suspended: "bg-orange-50 text-orange-600 border border-orange-200",
  Blocked:   "bg-red-50 text-red-600 border border-red-200",
};

const AVATAR_COLORS = [
  "bg-green-600","bg-blue-600","bg-purple-600","bg-orange-500",
  "bg-teal-600","bg-rose-500","bg-indigo-600","bg-cyan-600",
  "bg-emerald-600","bg-amber-600",
];

const COLUMNS = [
  { key:"id",         label:"FARMER ID",   w: 110 },
  { key:"name",       label:"NAME",        w: 190 },
  { key:"location",   label:"LOCATION",    w: 190 },
  { key:"land",       label:"LAND",        w: 110 },
  { key:"crops",      label:"CROPS",       w: 190 },
  { key:"bookings",   label:"BOOKINGS",    w: 100 },
  { key:"status",     label:"STATUS",      w: 115 },
  { key:"lastActive", label:"LAST ACTIVE", w: 130 },
  { key:"actions",    label:"",            w:  80 },
];

const TABLE_MIN_WIDTH = COLUMNS.reduce((s, c) => s + c.w, 0);

export function FarmersPage() {
  const [search, setSearch]             = useState("");
  const [stateFilter, setStateFilter]   = useState("All States");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [cropFilter, setCropFilter]     = useState("All Crops");

  const filtered = FARMERS.filter(f => {
    const q = search.toLowerCase();
    const matchSearch = !q || f.name.toLowerCase().includes(q) || f.id.toLowerCase().includes(q) || f.location.toLowerCase().includes(q);
    const matchStatus = statusFilter === "All Status" || f.status === statusFilter;
    const matchCrop   = cropFilter   === "All Crops"  || f.crops.includes(cropFilter);
    const matchState  = stateFilter  === "All States" || f.location.includes(stateFilter);
    return matchSearch && matchStatus && matchCrop && matchState;
  });

  const totalFarmers  = FARMERS.length;
  const activeFarmers = FARMERS.filter(f => f.status === "Active").length;
  const suspended     = FARMERS.filter(f => f.status === "Suspended").length;
  const newThisMonth  = 0;

  return (
    <div className="space-y-4">

    
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-[22px] sm:text-[26px] font-bold text-gray-900" style={{ letterSpacing:"-0.4px" }}>Farmers</h1>
          <p className="text-[13px] text-gray-500 mt-0.5">Manage registered farmers on the platform</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900 text-white text-[13px] font-semibold hover:bg-gray-800 transition-colors shrink-0 self-start sm:self-auto">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
          </svg>
          Export
        </button>
      </div>

      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {[
          { label:"Total Farmers",  value: totalFarmers,  color:"text-gray-900"   },
          { label:"Active Farmers", value: activeFarmers, color:"text-green-600"  },
          { label:"Suspended",      value: suspended,     color:"text-orange-500" },
          { label:"New This Month", value: newThisMonth,  color:"text-blue-600"   },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100">
            <p className="text-[11px] text-gray-500 mb-1">{s.label}</p>
            <p className={`text-[20px] sm:text-[22px] font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

     
      <div className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100 space-y-3">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4-4m0 0A7 7 0 105 5a7 7 0 0012 12z"/>
          </svg>
          <input
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-[13px] text-gray-700 placeholder-gray-400 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-50 transition-all"
            placeholder="Search by name, ID, or district..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { val: stateFilter,  set: setStateFilter,  opts: ["All States","Maharashtra","Karnataka","Uttar Pradesh"] },
            { val: statusFilter, set: setStatusFilter, opts: ["All Status","Active","Suspended","Blocked"] },
            { val: cropFilter,   set: setCropFilter,   opts: ["All Crops","Sugarcane","Grapes","Turmeric","Banana","Cotton","Soybean","Orange"] },
          ].map((f, i) => (
            <div key={i} className="relative">
              <select value={f.val} onChange={e => f.set(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2 rounded-xl border border-gray-200 text-[12px] sm:text-[13px] text-gray-700 bg-white outline-none focus:border-green-400 cursor-pointer">
                {f.opts.map(o => <option key={o}>{o}</option>)}
              </select>
              <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7"/>
              </svg>
            </div>
          ))}
        </div>
      </div>

     
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
          <p className="text-[12px] text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> of{" "}
            <span className="font-semibold text-gray-700">{FARMERS.length}</span> farmers
          </p>
          <div className="flex sm:hidden items-center gap-1 text-[10px] text-gray-400">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/>
            </svg>
            Swipe to scroll
          </div>
        </div>

        <div style={{ overflowX:"auto", overflowY:"auto", maxHeight:"56vh", WebkitOverflowScrolling:"touch" }}>
          <table style={{ minWidth: TABLE_MIN_WIDTH, width:"100%", borderCollapse:"collapse" }}>
            <thead>
              <tr>
                {COLUMNS.map(col => (
                  <th key={col.key} style={{
                    minWidth: col.w, width: col.w,
                    borderBottom:"1px solid #f3f4f6", backgroundColor:"#f9fafb",
                    position:"sticky", top:0, zIndex:10,
                    paddingLeft:16, paddingRight:16, paddingTop:12, paddingBottom:12,
                    textAlign:"left", fontSize:10, fontWeight:700, color:"#6b7280",
                    letterSpacing:"0.05em", whiteSpace:"nowrap",
                  }}>
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS.length} style={{ textAlign:"center", padding:"56px 16px", fontSize:13, color:"#9ca3af" }}>
                    No farmers found.
                  </td>
                </tr>
              ) : filtered.map((farmer, idx) => (
                <tr key={farmer.id} style={{ borderBottom:"1px solid #f9fafb" }} className="hover:bg-gray-50 transition-colors">
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ fontSize:12, fontWeight:700, color:"#1B5E20" }}>{farmer.id}</span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div className={AVATAR_COLORS[idx % AVATAR_COLORS.length]}
                        style={{ width:32, height:32, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:"white", fontWeight:700, fontSize:11 }}>
                        {farmer.initials}
                      </div>
                      <div>
                        <p style={{ fontSize:13, fontWeight:600, color:"#1f2937", margin:0 }}>{farmer.name}</p>
                        <p style={{ fontSize:11, color:"#9ca3af", margin:0 }}>{farmer.phone}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                      <svg style={{ width:14, height:14, color:"#9ca3af", flexShrink:0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                      </svg>
                      <span style={{ fontSize:12, color:"#4b5563" }}>{farmer.location}</span>
                    </div>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                      <svg style={{ width:14, height:14, color:"#9ca3af", flexShrink:0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/>
                      </svg>
                      <span style={{ fontSize:12, color:"#4b5563" }}>{farmer.land}</span>
                    </div>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", gap:4, flexWrap:"nowrap" }}>
                      {farmer.crops.map(c => (
                        <span key={c} className={CROP_COLORS[c] ?? "bg-gray-100 text-gray-600"}
                          style={{ display:"inline-flex", alignItems:"center", padding:"2px 8px", borderRadius:999, fontSize:10, fontWeight:600 }}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ fontSize:13, fontWeight:600, color:"#374151" }}>{farmer.bookings}</span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span className={STATUS_STYLE[farmer.status]}
                      style={{ display:"inline-flex", alignItems:"center", padding:"3px 10px", borderRadius:999, fontSize:11, fontWeight:600 }}>
                      {farmer.status}
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ fontSize:12, color:"#6b7280" }}>{farmer.lastActive}</span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", gap:4 }}>
                      <button className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                        </svg>
                      </button>
                      <button className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}