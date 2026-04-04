'use client';
import { useState } from "react";
import { Search, Download, Eye, Ban, Star, Users, MapPin, CheckCircle, ChevronLeft, ChevronRight, X } from "lucide-react";

type LabourGroup = {
  id: string;
  headName: string;
  groupName: string;
  size: number;
  skill: string;
  district: string;
  rating: number;
  bookings: number;
  status: string;
  availability: string;
};

const labourGroups: LabourGroup[] = [];

const COLUMNS = [
  { key:"group",    label:"GROUP",    w: 190 },
  { key:"head",     label:"HEAD",     w: 150 },
  { key:"size",     label:"SIZE",     w: 110 },
  { key:"skill",    label:"SKILL",    w: 120 },
  { key:"district", label:"DISTRICT", w: 120 },
  { key:"rating",   label:"RATING",   w: 90  },
  { key:"bookings", label:"BOOKINGS", w: 100 },
  { key:"status",   label:"STATUS",   w: 115 },
  { key:"actions",  label:"",         w: 90  },
];
const TABLE_MIN_WIDTH = COLUMNS.reduce((s, c) => s + c.w, 0);

const statusStyle = (s: string) =>
  s === "Approved" ? "bg-[#E8F5E9] text-[#1B5E20]" :
  s === "Pending"  ? "bg-amber-50 text-amber-700"   : "bg-red-50 text-red-700";

const AVATAR_COLORS = ["bg-green-600","bg-blue-600","bg-purple-600","bg-orange-500","bg-teal-600","bg-rose-500"];

export function LabourGroupsPage() {
  const [searchTerm, setSearchTerm]     = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [skillFilter, setSkillFilter]   = useState("All Skills");
  const [selected, setSelected]         = useState<LabourGroup | null>(null);

  const filtered = labourGroups.filter(g =>
    (g.groupName.toLowerCase().includes(searchTerm.toLowerCase()) || g.headName.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === "All Status" || g.status === statusFilter) &&
    (skillFilter  === "All Skills"  || g.skill  === skillFilter)
  );

  return (
    <div className="space-y-4">

    
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] sm:text-[26px] font-bold text-[#1a1a2e] leading-tight">Labour & Group Heads</h1>
          <p className="text-[13px] text-gray-500 mt-0.5">Manage labour groups and their heads</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-black text-white rounded-xl text-[13px] font-semibold hover:bg-gray-900 transition-colors w-fit">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

    
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        {[
          { label:"Total Groups",     value:"0",   color:"#1B5E20" },
          { label:"Total Workers",    value:"0",   color:"#4CAF50" },
          { label:"Pending Approval", value:"0",   color:"#FF9800" },
          { label:"Avg Rating",       value:"0 ★", color:"#2196F3" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-3 sm:p-4 shadow-sm">
            <p className="text-[11px] text-gray-400">{s.label}</p>
            <p className="text-[18px] sm:text-[20px] mt-1 font-bold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

    
      <div className="bg-white rounded-xl border border-gray-100 p-3 sm:p-4 shadow-sm space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search groups or head name..."
            value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-[#F3F4F6] rounded-xl text-[13px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4CAF50]/30 border-none" />
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { val: statusFilter, set: setStatusFilter, opts: ["All Status","Approved","Pending","Suspended"] },
            { val: skillFilter,  set: setSkillFilter,  opts: ["All Skills","Harvesting","Planting","Spraying","Irrigation","General"] },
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

     
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
          <p className="text-[12px] text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> groups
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
                    padding:"12px 16px", textAlign:"left",
                    fontSize:10, fontWeight:700, color:"#6b7280",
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
                    No groups found.
                  </td>
                </tr>
              ) : filtered.map((group, idx) => (
                <tr key={group.id} style={{ borderBottom:"1px solid #f9fafb" }} className="hover:bg-gray-50 transition-colors">
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div className={AVATAR_COLORS[idx % AVATAR_COLORS.length]}
                        style={{ width:32, height:32, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:"white", fontWeight:700, fontSize:11 }}>
                        {group.groupName[0]}
                      </div>
                      <div>
                        <p style={{ fontSize:13, fontWeight:600, color:"#1f2937", margin:0 }}>{group.groupName}</p>
                        <p style={{ fontSize:11, color:"#9ca3af", margin:0 }}>{group.id}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap", fontSize:13, color:"#374151" }}>{group.headName}</td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ display:"flex", alignItems:"center", gap:5, fontSize:13, fontWeight:500, color:"#374151" }}>
                      <Users style={{ width:14, height:14, color:"#9ca3af", flexShrink:0 }} />
                      {group.size} workers
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ display:"inline-flex", alignItems:"center", padding:"2px 10px", borderRadius:999, fontSize:11, fontWeight:600, backgroundColor:"#eff6ff", color:"#1d4ed8" }}>
                      {group.skill}
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:"#6b7280" }}>
                      <MapPin style={{ width:13, height:13, flexShrink:0 }} />
                      {group.district}
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:13 }}>
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span style={{ fontWeight:500, color:"#1f2937" }}>{group.rating}</span>
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap", fontSize:13, fontWeight:600, color:"#374151" }}>{group.bookings}</td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span className={statusStyle(group.status)}
                      style={{ display:"inline-flex", alignItems:"center", padding:"3px 10px", borderRadius:999, fontSize:11, fontWeight:600 }}>
                      {group.status}
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", gap:4 }}>
                      <button onClick={() => setSelected(group)} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      {group.status === "Pending" && (
                        <button className="w-7 h-7 rounded-lg flex items-center justify-center text-[#1B5E20] hover:bg-[#E8F5E9] transition-colors">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      <button className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                        <Ban className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 py-3 border-t border-gray-100 gap-2">
          <p className="text-[12px] text-gray-400">Showing {filtered.length} groups</p>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-8 h-8 rounded-lg bg-[#1B5E20] text-white text-[13px]">1</button>
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

     
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-[500px] max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100 sticky top-0 bg-white z-10">
              <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-800">Group Details</h3>
              <button onClick={() => setSelected(null)} className="p-1.5 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-gray-800 text-[15px]">{selected.groupName}</p>
                  <p className="text-[12px] text-gray-400 mt-0.5">Head: {selected.headName} · {selected.id}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium shrink-0 ${statusStyle(selected.status)}`}>{selected.status}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { icon:<Users className="w-4 h-4 text-[#1B5E20]" />,                      val: selected.size,     label:"Workers"  },
                  { icon:<Star className="w-4 h-4 text-amber-400 fill-amber-400" />,         val: selected.rating,   label:"Rating"   },
                  { icon:<MapPin className="w-4 h-4 text-[#2196F3]" />,                      val: selected.district, label:"District" },
                ].map((s, i) => (
                  <div key={i} className="p-2.5 sm:p-3 bg-[#F8FAF8] rounded-xl text-center">
                    <div className="flex justify-center mb-1">{s.icon}</div>
                    <p className="text-[14px] sm:text-[16px] font-bold text-gray-800">{s.val}</p>
                    <p className="text-[10px] sm:text-[11px] text-gray-400">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-[#F8FAF8] rounded-xl">
                  <p className="text-[11px] text-gray-400">Total Bookings</p>
                  <p className="text-[20px] font-bold text-[#1B5E20] mt-1">{selected.bookings}</p>
                </div>
                <div className="p-3 bg-[#F8FAF8] rounded-xl">
                  <p className="text-[11px] text-gray-400">Skill</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full text-[12px] font-medium">{selected.skill}</span>
                </div>
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-gray-700 mb-2">Availability Slots</h4>
                <p className="text-[12px] text-gray-400">No availability slots set.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 sm:p-5 border-t border-gray-100 sticky bottom-0 bg-white">
              {selected.status === "Pending"
                ? <button className="px-4 py-2 bg-[#1B5E20] text-white rounded-xl text-[13px] font-medium hover:bg-[#154d1a] transition-colors">Approve Group</button>
                : selected.status === "Approved"
                ? <button className="px-4 py-2 bg-red-50 text-red-700 rounded-xl text-[13px] font-medium hover:bg-red-100 transition-colors">Suspend</button>
                : <button className="px-4 py-2 bg-[#E8F5E9] text-[#1B5E20] rounded-xl text-[13px] font-medium hover:bg-[#C8E6C9] transition-colors">Reactivate</button>
              }
              <button onClick={() => setSelected(null)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-[13px] font-medium ml-auto hover:bg-gray-200 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}