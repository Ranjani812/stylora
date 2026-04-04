'use client';
import { useState } from "react";
import { Search, Download, Eye, Ban, ChevronLeft, ChevronRight, X, Tractor, IndianRupee, MapPin, Calendar } from "lucide-react";

type Owner = {
  id: string;
  name: string;
  contact: string;
  district: string;
  machines: number;
  activeRentals: number;
  commission: string;
  revenue: string;
  status: string;
};

const owners: Owner[] = [];

const COLUMNS = [
  { key:"owner",         label:"OWNER",          w: 210 },
  { key:"district",      label:"DISTRICT",       w: 120 },
  { key:"machines",      label:"MACHINES",       w: 110 },
  { key:"activeRentals", label:"ACTIVE RENTALS", w: 130 },
  { key:"commission",    label:"COMMISSION",     w: 120 },
  { key:"revenue",       label:"REVENUE",        w: 130 },
  { key:"status",        label:"STATUS",         w: 110 },
  { key:"actions",       label:"",               w: 80  },
];
const TABLE_MIN_WIDTH = COLUMNS.reduce((s, c) => s + c.w, 0);

const statusStyle = (s: string) =>
  s === "Active" ? "bg-[#E8F5E9] text-[#1B5E20]" : "bg-red-50 text-red-700";

export function MachineryOwnersPage() {
  const [searchTerm, setSearchTerm]       = useState("");
  const [statusFilter, setStatusFilter]   = useState("All Status");
  const [selectedOwner, setSelectedOwner] = useState<Owner | null>(null);

  const filtered = owners.filter(o =>
    (o.name.toLowerCase().includes(searchTerm.toLowerCase()) || o.id.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === "All Status" || o.status === statusFilter)
  );

  return (
    <div className="space-y-4">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] sm:text-[26px] font-bold text-[#1a1a2e] leading-tight">Machinery Owners</h1>
          <p className="text-[13px] text-gray-500 mt-0.5">Manage machinery owners and their listings</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-black text-white rounded-xl text-[13px] font-semibold hover:bg-gray-900 transition-colors w-fit">
          <Download className="w-4 h-4" /> Export
        </button>
      </div>

     
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
        {[
          { label:"Total Owners",   value:"0", color:"#1B5E20" },
          { label:"Total Machines", value:"0", color:"#FF9800" },
          { label:"Active Rentals", value:"0", color:"#4CAF50" },
          { label:"Suspended",      value:"0", color:"#F44336" },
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
          <input type="text" placeholder="Search owners by name or ID..."
            value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-[#F3F4F6] rounded-xl text-[13px] text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#4CAF50]/30 border-none" />
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { val: statusFilter,    set: setStatusFilter,    opts: ["All Status","Active","Suspended"] },
            { val: "All Districts", set: (_: string) => {},  opts: ["All Districts","Pune","Nashik","Kolhapur","Solapur","Sangli"] },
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
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> owners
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
                    No owners found.
                  </td>
                </tr>
              ) : filtered.map(owner => (
                <tr key={owner.id} style={{ borderBottom:"1px solid #f9fafb" }} className="hover:bg-gray-50 transition-colors">
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:32, height:32, borderRadius:8, backgroundColor:"#ffedd5", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                        <Tractor style={{ width:16, height:16, color:"#ea580c" }} />
                      </div>
                      <div>
                        <p style={{ fontSize:13, fontWeight:600, color:"#1f2937", margin:0 }}>{owner.name}</p>
                        <p style={{ fontSize:11, color:"#9ca3af", margin:0 }}>{owner.id} · {owner.contact}</p>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:"#6b7280" }}>
                      <MapPin style={{ width:13, height:13, flexShrink:0 }} />
                      {owner.district}
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span style={{ display:"flex", alignItems:"center", gap:5, fontSize:13, fontWeight:600, color:"#374151" }}>
                      <Tractor style={{ width:14, height:14, color:"#9ca3af" }} />
                      {owner.machines}
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap", fontSize:13, fontWeight:600, color:"#374151" }}>{owner.activeRentals}</td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap", fontSize:13, fontWeight:700, color:"#1B5E20" }}>{owner.commission}</td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap", fontSize:13, fontWeight:500, color:"#374151" }}>{owner.revenue}</td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <span className={statusStyle(owner.status)}
                      style={{ display:"inline-flex", alignItems:"center", padding:"3px 10px", borderRadius:999, fontSize:11, fontWeight:600 }}>
                      {owner.status}
                    </span>
                  </td>
                  <td style={{ padding:"14px 16px", whiteSpace:"nowrap" }}>
                    <div style={{ display:"flex", gap:4 }}>
                      <button onClick={() => setSelectedOwner(owner)} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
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
          <p className="text-[12px] text-gray-400">Showing {filtered.length} owners</p>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-8 h-8 rounded-lg bg-[#1B5E20] text-white text-[13px]">1</button>
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

  
      {selectedOwner && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4" onClick={() => setSelectedOwner(null)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-[500px] max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-100 sticky top-0 bg-white z-10">
              <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-800">Owner Details</h3>
              <button onClick={() => setSelectedOwner(null)} className="p-1.5 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                  <Tractor className="w-6 h-6 sm:w-7 sm:h-7 text-orange-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-800 text-[15px]">{selectedOwner.name}</p>
                  <p className="text-[12px] text-gray-400">{selectedOwner.id} · {selectedOwner.contact}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium shrink-0 ${statusStyle(selectedOwner.status)}`}>{selectedOwner.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon:<Tractor className="w-3 h-3" />,     label:"Machines",       val: selectedOwner.machines      },
                  { icon:<Calendar className="w-3 h-3" />,    label:"Active Rentals", val: selectedOwner.activeRentals },
                  { icon:<IndianRupee className="w-3 h-3" />, label:"Total Revenue",  val: selectedOwner.revenue       },
                  { icon:<MapPin className="w-3 h-3" />,      label:"District",       val: selectedOwner.district      },
                ].map((s, i) => (
                  <div key={i} className="p-3 bg-[#F8FAF8] rounded-xl">
                    <p className="text-[11px] text-gray-400 flex items-center gap-1 mb-1">{s.icon} {s.label}</p>
                    <p className="text-[15px] font-bold text-gray-800">{s.val}</p>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-gray-700 mb-2">Equipment List</h4>
                <p className="text-[12px] text-gray-400">No equipment listed.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-4 sm:p-5 border-t border-gray-100 sticky bottom-0 bg-white">
              {selectedOwner.status === "Active"
                ? <button className="px-4 py-2 bg-red-50 text-red-700 rounded-xl text-[13px] font-medium hover:bg-red-100 transition-colors">Suspend</button>
                : <button className="px-4 py-2 bg-[#E8F5E9] text-[#1B5E20] rounded-xl text-[13px] font-medium hover:bg-[#C8E6C9] transition-colors">Reactivate</button>
              }
              <button onClick={() => setSelectedOwner(null)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl text-[13px] font-medium ml-auto hover:bg-gray-200 transition-colors">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}