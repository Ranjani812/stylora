'use client';
import { useState } from "react";
import { Search, Download, Eye, Ban, Star, Video, Clock, ChevronLeft, ChevronRight, X, CheckCircle, IndianRupee, Calendar } from "lucide-react";

type Expert = {
  id: string;
  name: string;
  specialty: string;
  phone: string;
  state: string;
  district: string;
  rating: number;
  consultations: number;
  earnings: string;
  status: string;
  availability: string;
  responseTime: string;
};

const experts: Expert[] = [];

const COLUMNS = [
  { key:"expert",        label:"EXPERT",        w: 200 },
  { key:"specialty",     label:"SPECIALTY",     w: 150 },
  { key:"rating",        label:"RATING",        w: 90  },
  { key:"consultations", label:"CONSULTATIONS", w: 130 },
  { key:"earnings",      label:"EARNINGS",      w: 120 },
  { key:"status",        label:"STATUS",        w: 110 },
  { key:"availability",  label:"AVAILABILITY",  w: 120 },
  { key:"actions",       label:"",              w: 90  },
];
const TABLE_MIN_WIDTH = COLUMNS.reduce((s, c) => s + c.w, 0);

const statusStyle = (s: string) =>
  s === "Verified"  ? "bg-[#E8F5E9] text-[#1B5E20]" :
  s === "Pending"   ? "bg-amber-50 text-amber-700"   : "bg-red-50 text-red-700";

const availStyle = (a: string) =>
  a === "Available" ? "text-[#1B5E20]" : a === "Busy" ? "text-amber-600" : "text-gray-400";

const availDot = (a: string) =>
  a === "Available" ? "bg-[#4CAF50]" : a === "Busy" ? "bg-amber-400" : "bg-gray-300";

const AVATAR_COLORS = ["bg-green-600","bg-blue-600","bg-purple-600","bg-orange-500","bg-teal-600","bg-rose-500"];

export function ExpertsPage() {
  const [searchTerm, setSearchTerm]           = useState("");
  const [statusFilter, setStatusFilter]       = useState("All Status");
  const [specialtyFilter, setSpecialtyFilter] = useState("All Specialties");
  const [selectedExpert, setSelectedExpert]   = useState<Expert | null>(null);

  const filtered = experts.filter(e =>
    (e.name.toLowerCase().includes(searchTerm.toLowerCase()) || e.id.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter    === "All Status"      || e.status    === statusFilter) &&
    (specialtyFilter === "All Specialties" || e.specialty === specialtyFilter)
  );

  return (
    <div className="space-y-4">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] sm:text-[26px] font-bold text-[#1a1a2e] leading-tight">Experts</h1>
          <p className="text-[13px] text-gray-500 mt-0.5">Manage agricultural experts and consultants</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-black text-white rounded-xl text-[13px] font-semibold hover:bg-gray-900 transition-colors w-fit">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        {[
          { label:"Total Experts",    value:"0",     color:"#1B5E20" },
          { label:"Avg Rating",       value:"0 ★",   color:"#FF9800" },
          { label:"Avg Response",     value:"0 min", color:"#2196F3" },
          { label:"Pending Approval", value:"0",     color:"#F44336" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-3 sm:p-4 shadow-sm">
            <p className="text-[11px] text-gray-400">{s.label}</p>
            <p className="text-[18px] sm:text-[20px] mt-1 font-bold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 p-3 sm:p-4 shadow-sm space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search experts by name or ID..."
            value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-[#F3F4F6] rounded-xl text-[13px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4CAF50]/30 border-none" />
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { val: statusFilter,    set: setStatusFilter,    opts: ["All Status","Verified","Pending","Suspended"] },
            { val: specialtyFilter, set: setSpecialtyFilter, opts: ["All Specialties","Crop Pathology","Soil Science","Entomology","Agronomy","Horticulture","Water Management"] },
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

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
        <div className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
          <p className="text-[12px] text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> experts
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
              <tr style={{ backgroundColor:"#f9fafb" }}>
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
                    No experts found.
                  </td>
                </tr>
              ) : filtered.map((expert, idx) => (
                <tr key={expert.id} style={{ borderBottom:"1px solid #f9fafb" }} className="hover:bg-gray-50 transition-colors">
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div className={AVATAR_COLORS[idx % AVATAR_COLORS.length]}
                        style={{ width:32, height:32, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:"white", fontWeight:700, fontSize:11 }}>
                        {expert.name.split(" ").slice(-1)[0][0]}{expert.name.split(" ")[0][0]}
                      </div>
                      <div>
                        <p style={{ fontSize:13, fontWeight:600, color:"#1f2937", margin:0 }}>{expert.name}</p>
                        <p style={{ fontSize:11, color:"#9ca3af", margin:0 }}>{expert.id} · {expert.district}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap", fontSize:12, color:"#374151" }}>{expert.specialty}</td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:13 }}>
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span style={{ fontWeight:500, color:"#1f2937" }}>{expert.rating}</span>
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap", fontSize:13, fontWeight:600, color:"#374151" }}>{expert.consultations}</td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap", fontSize:13, fontWeight:500, color:"#374151" }}>{expert.earnings}</td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span className={statusStyle(expert.status)}
                      style={{ display:"inline-flex", alignItems:"center", padding:"3px 10px", borderRadius:999, fontSize:11, fontWeight:600 }}>
                      {expert.status}
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span className={availStyle(expert.availability)} style={{ display:"flex", alignItems:"center", gap:6, fontSize:12 }}>
                      <span className={availDot(expert.availability)} style={{ width:8, height:8, borderRadius:"50%", flexShrink:0, display:"inline-block" }} />
                      {expert.availability}
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", gap:4 }}>
                      <button onClick={() => setSelectedExpert(expert)} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      {expert.status === "Pending" && (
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
          <p className="text-[12px] text-gray-400">Showing {filtered.length} experts</p>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-8 h-8 rounded-lg bg-[#1B5E20] text-white text-[13px]">1</button>
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedExpert && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4" onClick={() => setSelectedExpert(null)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-[560px] max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100 sticky top-0 bg-white z-10">
              <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-800">Expert Profile</h3>
              <button onClick={() => setSelectedExpert(null)} className="p-1.5 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#E8F5E9] flex items-center justify-center text-[16px] sm:text-[18px] text-[#1B5E20] font-bold shrink-0">
                  {selectedExpert.name.split(" ").slice(-1)[0][0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-800 text-[15px]">{selectedExpert.name}</p>
                  <p className="text-[12px] text-gray-400">{selectedExpert.specialty} · {selectedExpert.id}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium shrink-0 ${statusStyle(selectedExpert.status)}`}>{selectedExpert.status}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { icon:<Star className="w-4 h-4 text-amber-400 fill-amber-400" />, val:selectedExpert.rating,       label:"Rating"   },
                  { icon:<Video className="w-4 h-4 text-[#1B5E20]" />,              val:selectedExpert.consultations, label:"Calls"    },
                  { icon:<Clock className="w-4 h-4 text-[#2196F3]" />,              val:selectedExpert.responseTime,  label:"Response" },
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
                  <p className="text-[11px] text-gray-400 flex items-center gap-1 mb-1"><IndianRupee className="w-3 h-3" /> Total Earnings</p>
                  <p className="text-[14px] font-bold text-gray-800">{selectedExpert.earnings}</p>
                </div>
                <div className="p-3 bg-[#F8FAF8] rounded-xl">
                  <p className="text-[11px] text-gray-400 flex items-center gap-1 mb-1"><Calendar className="w-3 h-3" /> Schedule</p>
                  <p className="text-[13px] font-medium text-gray-700">—</p>
                </div>
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-gray-700 mb-2">Credentials</h4>
                <p className="text-[12px] text-gray-400">No credentials uploaded.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 sm:p-5 border-t border-gray-100 sticky bottom-0 bg-white">
              {selectedExpert.status === "Pending"
                ? <button className="px-4 py-2 bg-[#1B5E20] text-white rounded-xl text-[13px] font-medium hover:bg-[#154d1a] transition-colors">Approve Expert</button>
                : selectedExpert.status === "Verified"
                ? <button className="px-4 py-2 bg-red-50 text-red-700 rounded-xl text-[13px] font-medium hover:bg-red-100 transition-colors">Suspend Expert</button>
                : <button className="px-4 py-2 bg-[#E8F5E9] text-[#1B5E20] rounded-xl text-[13px] font-medium hover:bg-[#C8E6C9] transition-colors">Reactivate</button>
              }
              <button onClick={() => setSelectedExpert(null)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-[13px] font-medium ml-auto hover:bg-gray-200 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}