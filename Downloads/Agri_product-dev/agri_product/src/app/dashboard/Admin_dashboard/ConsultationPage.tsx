"use client";
import { useState } from "react";
import {
  Video, Clock, CheckCircle, XCircle, AlertTriangle, Search,
  Download, Eye, RefreshCw, X, Phone, ChevronLeft, ChevronRight, FileText
} from "lucide-react";

const tabs = ["All", "Upcoming", "Ongoing", "Completed", "Cancelled", "Complaints"];

type Consultation = {
  id: string;
  farmer: string;
  expert: string;
  topic: string;
  date: string;
  time: string;
  duration: string;
  status: string;
  amount: string;
  rating: number | null;
};

const EMPTY_CONSULTATIONS: Consultation[] = [];

const STATS = [
  { label: "Today's Calls",  value: "0",     icon: Video,          color: "#1B5E20" },
  { label:"Total Consultations", value: "0",  icon: CheckCircle,   color: "#4CAF50" },
  { label: "Avg Duration",   value: "0 min",  icon: Clock,          color: "#2196F3" },
  { label: "Avg Response",   value: "0 min",  icon: RefreshCw,      color: "#FF9800" },
  { label: "Complaints",     value: "0",      icon: AlertTriangle,  color: "#F44336" },
];

export function ConsultationPage() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedConsultation, setSelectedConsultation] = useState<Consultation | null>(null);

  const filtered = EMPTY_CONSULTATIONS
    .filter(c => {
      if (activeTab !== "All" && activeTab !== "Complaints") return c.status === activeTab;
      if (activeTab === "Complaints") return c.status === "Complaint";
      return true;
    })
    .filter(c =>
      c.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.expert.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":  return <CheckCircle className="w-3.5 h-3.5 text-[#1B5E20]" />;
      case "Ongoing":    return <Phone className="w-3.5 h-3.5 text-blue-600" />;
      case "Upcoming":   return <Clock className="w-3.5 h-3.5 text-amber-600" />;
      case "Cancelled":  return <XCircle className="w-3.5 h-3.5 text-red-600" />;
      case "Complaint":  return <AlertTriangle className="w-3.5 h-3.5 text-red-600" />;
      default:           return null;
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Completed":  return "bg-[#E8F5E9] text-[#1B5E20]";
      case "Ongoing":    return "bg-blue-50 text-blue-700";
      case "Upcoming":   return "bg-amber-50 text-amber-700";
      case "Cancelled":  return "bg-gray-100 text-gray-600";
      case "Complaint":  return "bg-red-50 text-red-700";
      default:           return "";
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 p-2 sm:p-4 lg:p-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1a1a2e]">Video Consultation Management</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Monitor and manage video consultations</p>
        </div>
      </div>

    
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
        {STATS.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-3 sm:p-4 min-w-[200px] flex-shrink-0">
            <s.icon className="w-4 h-4 sm:w-5 sm:h-5 mb-2" style={{ color: s.color }} />
            <p className="text-lg sm:text-xl font-bold text-gray-700">{s.value}</p>
            <p className="text-[11px] sm:text-xs text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Chart placeholder */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5">
        <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-1">Weekly Call Volume</h3>
        <p className="text-xs text-gray-500">Calls per day this week</p>
      </div>

     
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        
        <div className="flex overflow-x-auto scrollbar-hide border-b border-gray-200">
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`px-3 sm:px-4 py-3 text-xs sm:text-sm border-b-2 transition-colors whitespace-nowrap flex-shrink-0 ${
                activeTab === tab ? "border-[#1B5E20] text-[#1B5E20] font-semibold" : "border-transparent text-gray-500 hover:text-gray-800"
              }`}>
              {tab}
            </button>
          ))}
        </div>

       
        <div className="p-3 sm:p-4">
          <div className="relative max-w-full sm:max-w-[360px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search by farmer or expert..."
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-green-300 border-none" />
          </div>
        </div>

       
        <div className="overflow-x-auto">
          <div className="min-w-[700px]">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  {["ID", "FARMER", "EXPERT", "TOPIC", "DATE / TIME", "DURATION", "STATUS", "ACTIONS"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[11px] text-gray-500 font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-14 text-sm text-gray-400">No consultations found.</td>
                  </tr>
                ) : filtered.map(c => (
                  <tr key={c.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                    <td className="px-4 py-3 text-xs text-[#1B5E20] font-medium whitespace-nowrap">{c.id}</td>
                    <td className="px-4 py-3 text-xs text-gray-700 font-medium whitespace-nowrap">{c.farmer}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{c.expert}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{c.topic}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{c.date} · {c.time}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{c.duration}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-medium ${getStatusStyle(c.status)}`}>
                        {getStatusIcon(c.status)} {c.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setSelectedConsultation(c)} className="p-1.5 rounded-lg hover:bg-gray-100">
                          <Eye className="w-4 h-4 text-gray-400" />
                        </button>
                        {c.status === "Upcoming" && (
                          <button className="p-1.5 rounded-lg hover:bg-red-50">
                            <XCircle className="w-4 h-4 text-gray-400" />
                          </button>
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
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-7 h-7 rounded-lg bg-[#1B5E20] text-white text-xs">1</button>
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

    
      {selectedConsultation && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4" onClick={() => setSelectedConsultation(null)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-[520px] max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-200">
              <h3 className="font-semibold text-sm text-gray-800 sm:text-base">Consultation Details</h3>
              <button onClick={() => setSelectedConsultation(null)} className="p-1 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{selectedConsultation.id}</span>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${getStatusStyle(selectedConsultation.status)}`}>
                  {getStatusIcon(selectedConsultation.status)} {selectedConsultation.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Farmer", value: selectedConsultation.farmer },
                  { label: "Expert", value: selectedConsultation.expert },
                  { label: "Topic",  value: selectedConsultation.topic  },
                  { label: "Amount", value: selectedConsultation.amount },
                ].map(item => (
                  <div key={item.label} className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-[11px] text-gray-500">{item.label}</p>
                    <p className="text-sm text-gray-700 font-medium mt-1">{item.value}</p>
                  </div>
                ))}
              </div>
              {selectedConsultation.status === "Completed" && (
                <div className="space-y-2">
                  <button className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600 text-xs sm:text-sm">
                    <FileText className="w-4 h-4 text-[#1B5E20]" /> View Prescription
                  </button>
                  <button className="w-full flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600 text-xs sm:text-sm">
                    <Video className="w-4 h-4 text-[#1B5E20]" /> Download Call Recording
                  </button>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 p-4 sm:p-5 border-t border-gray-200">
              {selectedConsultation.status === "Upcoming" && (
                <>
                  <button className="px-3 py-2 bg-blue-50 text-blue-700 rounded-xl text-xs font-medium">Reassign Expert</button>
                  <button className="px-3 py-2 bg-red-50 text-red-700 rounded-xl text-xs font-medium">Cancel</button>
                </>
              )}
              {selectedConsultation.status === "Cancelled" && (
                <button className="px-3 py-2 bg-amber-50 text-amber-700 rounded-xl text-xs font-medium">Issue Refund</button>
              )}
              {selectedConsultation.status === "Complaint" && (
                <button className="px-3 py-2 bg-[#1B5E20] text-white rounded-xl text-xs font-medium">Resolve Complaint</button>
              )}
              <button onClick={() => setSelectedConsultation(null)} className="px-3 py-2 bg-gray-100 rounded-xl text-xs text-gray-600 font-medium ml-auto">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}