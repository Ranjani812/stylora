"use client";
import { useState } from "react";
import {
  Search, Download, Eye, X, Tractor, Calendar, AlertTriangle,
  ChevronLeft, ChevronRight, Ban, Clock, Wrench
} from "lucide-react";

const tabs = ["All Bookings", "Active Rentals", "Overdue Returns", "Damage Reports", "Disputes"];

type Booking = {
  id: string;
  farmer: string;
  equipment: string;
  owner: string;
  startDate: string;
  endDate: string;
  amount: string;
  status: string;
  district: string;
};

const EMPTY_BOOKINGS: Booking[] = [];

const STATS = [
  { label: "Active Rentals",   value: "0", icon: Tractor,       color: "#1B5E20" },
  { label: "Upcoming",         value: "0", icon: Calendar,      color: "#2196F3" },
  { label: "Overdue Returns",  value: "0", icon: Clock,         color: "#F44336" },
  { label: "Open Disputes",    value: "0", icon: AlertTriangle, color: "#9C27B0" },
];

export function MachineryPage() {
  const [activeTab, setActiveTab] = useState("All Bookings");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Active":        return "bg-[#E8F5E9] text-[#1B5E20]";
      case "Overdue":       return "bg-red-50 text-red-700";
      case "Upcoming":      return "bg-blue-50 text-blue-700";
      case "Completed":     return "bg-gray-100 text-gray-600";
      case "Damage Report": return "bg-amber-50 text-amber-700";
      case "Dispute":       return "bg-red-50 text-red-700";
      default:              return "";
    }
  };

  const filtered = EMPTY_BOOKINGS
    .filter(b => {
      if (activeTab === "Active Rentals")  return b.status === "Active";
      if (activeTab === "Overdue Returns") return b.status === "Overdue";
      if (activeTab === "Damage Reports")  return b.status === "Damage Report";
      if (activeTab === "Disputes")        return b.status === "Dispute";
      return true;
    })
    .filter(b =>
      b.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.equipment.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="space-y-4 sm:space-y-6 p-2 sm:p-4 lg:p-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1a1a2e]">Machinery Rental Management</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Manage equipment bookings, rentals, and disputes</p>
        </div>
      </div>

     
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
        {STATS.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-3 sm:p-4 min-w-[250px] flex-shrink-0">
            <s.icon className="w-4 h-4 sm:w-5 sm:h-5 mb-2" style={{ color: s.color }} />
            <p className="text-lg sm:text-xl text-gray-700 font-bold">{s.value}</p>
            <p className="text-[11px] sm:text-xs text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

  
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="flex overflow-x-auto scrollbar-hide border-b border-gray-200">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-3 sm:px-4 py-3 text-xs sm:text-sm border-b-2 transition-colors whitespace-nowrap flex-shrink-0 ${
                activeTab === tab ? "border-[#1B5E20] text-[#1B5E20] font-semibold" : "border-transparent text-gray-500"
              }`}>
              {tab}
            </button>
          ))}
        </div>


        <div className="p-3 sm:p-4">
          <div className="relative max-w-full sm:max-w-[360px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search bookings..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-green-300 border-none" />
          </div>
        </div>

  
        <div className="overflow-x-auto">
          <div className="min-w-[750px]">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  {["BOOKING ID", "FARMER", "EQUIPMENT", "OWNER", "DATES", "RATE", "STATUS", "ACTIONS"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[11px] text-gray-500 font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-14 text-sm text-gray-400">No bookings found.</td>
                  </tr>
                ) : filtered.map(b => (
                  <tr key={b.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                    <td className="px-4 py-3 text-xs text-[#1B5E20] font-medium whitespace-nowrap">{b.id}</td>
                    <td className="px-4 py-3 text-xs text-gray-700 font-medium whitespace-nowrap">{b.farmer}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{b.equipment}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{b.owner}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{b.startDate} — {b.endDate}</td>
                    <td className="px-4 py-3 text-xs text-gray-700 font-medium whitespace-nowrap">{b.amount}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-[11px] font-medium ${getStatusStyle(b.status)}`}>{b.status}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setSelectedBooking(b)} className="p-1.5 rounded-lg hover:bg-gray-100"><Eye className="w-4 h-4 text-gray-400" /></button>
                        {(b.status === "Active" || b.status === "Upcoming") && (
                          <button className="p-1.5 rounded-lg hover:bg-red-50"><Ban className="w-4 h-4 text-gray-400" /></button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
          <p className="text-xs text-gray-500">Showing {filtered.length} results</p>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronLeft className="w-4 h-4 text-gray-500" /></button>
            <button className="w-7 h-7 rounded-lg bg-[#1B5E20] text-white text-xs">1</button>
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronRight className="w-4 h-4 text-gray-500" /></button>
          </div>
        </div>
      </div>


      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4" onClick={() => setSelectedBooking(null)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-[500px] max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-200">
              <h3 className="font-semibold text-sm text-gray-800 sm:text-base">Booking Details</h3>
              <button onClick={() => setSelectedBooking(null)} className="p-1 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{selectedBooking.id}</span>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${getStatusStyle(selectedBooking.status)}`}>{selectedBooking.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Farmer",    value: selectedBooking.farmer    },
                  { label: "Equipment", value: selectedBooking.equipment },
                  { label: "Owner",     value: selectedBooking.owner     },
                  { label: "Rate",      value: selectedBooking.amount    },
                ].map(item => (
                  <div key={item.label} className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-[11px] text-gray-500">{item.label}</p>
                    <p className="text-sm text-gray-700 font-medium mt-1">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 p-4 sm:p-5 border-t border-gray-200">
              {selectedBooking.status === "Active"  && <button className="px-3 py-2 bg-red-50 text-red-700 rounded-xl text-xs font-medium">Force Cancel</button>}
              {selectedBooking.status === "Dispute" && <button className="px-3 py-2 bg-[#1B5E20] text-white rounded-xl text-xs font-medium">Resolve Dispute</button>}
              {selectedBooking.status === "Overdue" && <button className="px-3 py-2 bg-amber-50 text-amber-700 rounded-xl text-xs font-medium">Send Reminder</button>}
              <button onClick={() => setSelectedBooking(null)} className="px-3 py-2 bg-gray-100 rounded-xl text-xs text-gray-600 font-medium ml-auto">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}