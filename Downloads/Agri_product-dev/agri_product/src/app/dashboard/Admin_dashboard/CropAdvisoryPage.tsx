"use client";
import { useState } from "react";
import {
  Leaf, Plus, Search, Eye, Edit, Trash2, X, Upload,
  Droplets, FlaskConical, Bug, FileText, Video, ChevronRight
} from "lucide-react";

type Crop = {
  id: string;
  name: string;
  stages: number;
  advisories: number;
  districts: number;
  lastUpdated: string;
  status: string;
  color: string;
};

type Advisory = {
  id: string;
  crop: string;
  title: string;
  stage: string;
  type: string;
  region: string;
  date: string;
  status: string;
};

const EMPTY_CROPS: Crop[] = [];
const EMPTY_ADVISORIES: Advisory[] = [];

export function CropAdvisoryPage() {
  const [activeView, setActiveView] = useState<"crops" | "advisories">("crops");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);

  const filteredAdvisories = EMPTY_ADVISORIES
    .filter(a => !selectedCrop || a.crop === selectedCrop)
    .filter(a => a.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-4 sm:space-y-6 p-2 sm:p-4 lg:p-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1a1a2e]">Crop Advisory CMS</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Create and manage crop-specific advisory content</p>
        </div>
        <button onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-[#1B5E20] text-white rounded-xl text-xs sm:text-sm font-medium hover:bg-[#2E7D32] transition-colors w-fit">
          <Plus className="w-4 h-4" /> Create Advisory
        </button>
      </div>

     
      <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1 w-fit">
        {(["crops", "advisories"] as const).map(v => (
          <button key={v} onClick={() => setActiveView(v)}
            className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors capitalize ${
              activeView === v ? "bg-[#1B5E20] text-white" : "text-gray-600 hover:bg-gray-100"
            }`}>
            {v}
          </button>
        ))}
      </div>

      {activeView === "crops" ? (
        EMPTY_CROPS.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 py-20 text-center">
            <Leaf className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-400">No crops added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EMPTY_CROPS.map(crop => (
              <div key={crop.id}
                className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => { setSelectedCrop(crop.name); setActiveView("advisories"); }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${crop.color}20` }}>
                    <Leaf className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: crop.color }} />
                  </div>
                  <span className={`px-2 py-1 rounded-full text-[10px] sm:text-[11px] font-medium ${crop.status === "Published" ? "bg-[#E8F5E9] text-[#1B5E20]" : "bg-amber-50 text-amber-700"}`}>
                    {crop.status}
                  </span>
                </div>
                <h3 className="font-semibold text-sm text-gray-800 sm:text-base mb-3">{crop.name}</h3>
                <div className="space-y-2">
                  {[
                    { label: "Agronomic Stages",  value: crop.stages    },
                    { label: "Total Advisories",  value: crop.advisories },
                    { label: "Districts Covered", value: crop.districts  },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-gray-500">{item.label}</span>
                      <span className="text-gray-700 font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400">Updated {crop.lastUpdated}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <>
          <div className="bg-white rounded-xl border border-gray-200 p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="Search advisories..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-green-300 border-none" />
              </div>
              <div className="flex gap-2 overflow-x-auto">
                <select value={selectedCrop || ""} onChange={(e) => setSelectedCrop(e.target.value || null)}
                  className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs sm:text-sm border-none flex-shrink-0">
                  <option value="">All Crops</option>
                  {EMPTY_CROPS.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
                <select className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-xs sm:text-sm border-none flex-shrink-0">
                  <option>All Types</option>
                  <option>Irrigation</option>
                  <option>Fertilizer</option>
                  <option>Pest & Disease</option>
                  <option>General</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <div className="min-w-[700px]">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      {["ADVISORY", "CROP", "STAGE", "TYPE", "REGION", "STATUS", "ACTIONS"].map(h => (
                        <th key={h} className="text-left px-4 py-3 text-[11px] text-gray-500 font-semibold whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAdvisories.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-14 text-sm text-gray-400">No advisories found.</td>
                      </tr>
                    ) : filteredAdvisories.map(a => (
                      <tr key={a.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                        <td className="px-4 py-3">
                          <p className="text-xs text-gray-800 font-medium">{a.title}</p>
                          <p className="text-[11px] text-gray-400">{a.id} · {a.date}</p>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="px-2 py-0.5 bg-[#E8F5E9] text-[#1B5E20] rounded-full text-[11px] font-medium">{a.crop}</span>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{a.stage}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="flex items-center gap-1.5 text-xs text-gray-600">
                            {a.type === "Irrigation"    ? <Droplets     className="w-3 h-3 text-blue-500"  /> :
                             a.type === "Fertilizer"    ? <FlaskConical className="w-3 h-3 text-green-500" /> :
                             a.type === "Pest & Disease"? <Bug          className="w-3 h-3 text-red-500"   /> :
                                                          <FileText     className="w-3 h-3 text-gray-500"  />}
                            {a.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{a.region}</td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded-full text-[11px] font-medium ${
                            a.status === "Published"  ? "bg-[#E8F5E9] text-[#1B5E20]" :
                            a.status === "Scheduled"  ? "bg-blue-50 text-blue-700"    : "bg-amber-50 text-amber-700"
                          }`}>{a.status}</span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1">
                            <button className="p-1.5 rounded-lg hover:bg-gray-100"><Eye    className="w-4 h-4 text-gray-400" /></button>
                            <button className="p-1.5 rounded-lg hover:bg-gray-100"><Edit   className="w-4 h-4 text-gray-400" /></button>
                            <button className="p-1.5 rounded-lg hover:bg-red-50"  ><Trash2 className="w-4 h-4 text-gray-400" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

  
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4" onClick={() => setShowCreateModal(false)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-[600px] max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-200">
              <h3 className="font-semibold text-sm text-gray-800 sm:text-base">Create New Advisory</h3>
              <button onClick={() => setShowCreateModal(false)} className="p-1 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Crop</label>
                  <select className="w-full px-3 py-2.5 text-gray-700 bg-gray-100 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>Select Crop</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Advisory Type</label>
                  <select className="w-full px-3 py-2.5 text-gray-700 bg-gray-100 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>Select Type</option>
                    <option>Irrigation</option>
                    <option>Fertilizer</option>
                    <option>Pest & Disease</option>
                    <option>General</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Advisory Title</label>
                <input type="text" placeholder="Enter advisory title..."
                  className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Agronomic Stage</label>
                <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                  <option>Select Stage</option>
                  <option>Germination</option>
                  <option>Vegetative</option>
                  <option>Tillering</option>
                  <option>Grand Growth</option>
                  <option>Ripening</option>
                  <option>Harvest</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Content</label>
                <textarea rows={4} placeholder="Write advisory content..."
                  className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300 resize-none" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Target Districts</label>
                  <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>All Districts</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-600 mb-1.5 block">Schedule</label>
                  <input type="date" className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-green-300 transition-colors">
                  <Upload className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                  <p className="text-[11px] text-gray-500">Upload PDF Guide</p>
                </div>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-green-300 transition-colors">
                  <Video className="w-5 h-5 text-gray-400 mx-auto mb-1" />
                  <p className="text-[11px] text-gray-500">Upload Video</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 p-4 sm:p-5 border-t border-gray-200">
              <button className="px-3 py-2 bg-[#1B5E20] text-white rounded-xl text-xs font-medium">Publish Now</button>
              <button className="px-3 py-2 bg-blue-50 text-blue-700 rounded-xl text-xs font-medium">Schedule</button>
              <button className="px-3 py-2 bg-amber-50 text-amber-700 rounded-xl text-xs font-medium">Save Draft</button>
              <button onClick={() => setShowCreateModal(false)} className="px-3 py-2 bg-gray-100 text-gray-600 rounded-xl text-xs font-medium ml-auto">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}