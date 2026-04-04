"use client";
import { useState } from "react";
import {
  Search, Download, Eye, X, HardHat, Clock,
  ChevronLeft, ChevronRight, CheckCircle, AlertTriangle, Users
} from "lucide-react";

const tabs = ["Job Postings", "Assignments", "Shift Calendar", "Attendance", "Payments", "Disputes"];

type Job = {
  id: string;
  farmer: string;
  type: string;
  workers: number;
  district: string;
  date: string;
  rate: string;
  status: string;
  assigned: string;
};

const EMPTY_JOBS: Job[] = [];

const STATS = [
  { label: "Active Jobs",       value: "0", icon: HardHat,       color: "#1B5E20" },
  { label: "Workers Deployed",  value: "0", icon: Users,         color: "#2196F3" },
  { label: "Open Disputes",     value: "0", icon: AlertTriangle, color: "#F44336" },
];

export function LabourHiringPage() {
  const [activeTab, setActiveTab] = useState("Job Postings");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Active":           return "bg-[#E8F5E9] text-[#1B5E20]";
      case "Pending Approval": return "bg-amber-50 text-amber-700";
      case "Completed":        return "bg-gray-100 text-gray-600";
      case "Dispute":          return "bg-red-50 text-red-700";
      default:                 return "";
    }
  };

  const filtered = EMPTY_JOBS.filter(j =>
    j.farmer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    j.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-4 sm:space-y-6 p-2 sm:p-4 lg:p-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1a1a2e]">Labour Hiring Management</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Manage job postings, assignments, and payments</p>
        </div>
      </div>

     
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
        {STATS.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-3 sm:p-4 min-w-[300px] flex-shrink-0">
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
            <input type="text" placeholder="Search jobs..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-green-300 border-none" />
          </div>
        </div>

      
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  {["JOB ID", "FARMER", "TYPE", "WORKERS", "DISTRICT", "DATES", "RATE", "ASSIGNED TO", "STATUS", "ACTIONS"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[11px] text-gray-500 font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="text-center py-14 text-sm text-gray-400">No jobs found.</td>
                  </tr>
                ) : filtered.map(j => (
                  <tr key={j.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                    <td className="px-4 py-3 text-xs text-[#1B5E20] font-medium whitespace-nowrap">{j.id}</td>
                    <td className="px-4 py-3 text-xs text-gray-700 font-medium whitespace-nowrap">{j.farmer}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{j.type}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 font-medium whitespace-nowrap">{j.workers}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{j.district}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{j.date}</td>
                    <td className="px-4 py-3 text-xs text-gray-700 font-medium whitespace-nowrap">{j.rate}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{j.assigned}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-[11px] font-medium ${getStatusStyle(j.status)}`}>{j.status}</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setSelectedJob(j)} className="p-1.5 rounded-lg hover:bg-gray-100"><Eye className="w-4 h-4 text-gray-400" /></button>
                        {j.status === "Pending Approval" && (
                          <button className="p-1.5 rounded-lg hover:bg-[#E8F5E9]"><CheckCircle className="w-4 h-4 text-[#1B5E20]" /></button>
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

  
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4" onClick={() => setSelectedJob(null)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-[500px] max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-200">
              <h3 className="font-semibold text-sm text-gray-800 sm:text-base">Job Details</h3>
              <button onClick={() => setSelectedJob(null)} className="p-1 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{selectedJob.id}</span>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${getStatusStyle(selectedJob.status)}`}>{selectedJob.status}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Job Type",       value: selectedJob.type              },
                  { label: "Workers Needed", value: String(selectedJob.workers)   },
                  { label: "Dates",          value: selectedJob.date              },
                  { label: "Rate",           value: selectedJob.rate              },
                ].map(item => (
                  <div key={item.label} className="p-3 bg-gray-50 rounded-xl">
                    <p className="text-[11px] text-gray-500">{item.label}</p>
                    <p className="text-sm text-gray-700 font-medium mt-1">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 p-4 sm:p-5 border-t border-gray-200">
              {selectedJob.status === "Pending Approval" && (
                <button className="px-3 py-2 bg-[#1B5E20] text-white rounded-xl text-xs font-medium">Approve Job</button>
              )}
              {selectedJob.status === "Dispute" && (
                <button className="px-3 py-2 bg-[#1B5E20] text-white rounded-xl text-xs font-medium">Resolve Dispute</button>
              )}
              {selectedJob.status === "Active" && (
                <button className="px-3 py-2 bg-blue-50 text-blue-700 rounded-xl text-xs font-medium">Reassign Labour</button>
              )}
              <button onClick={() => setSelectedJob(null)} className="px-3 py-2 bg-gray-100 rounded-xl text-xs text-gray-600 font-medium ml-auto">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}