import { useState } from "react";
import {
  TrendingUp, TrendingDown, Search, Download, Upload, Eye, Edit, X,
  ChevronLeft, ChevronRight, RefreshCw, CheckCircle, ToggleLeft, ToggleRight
} from "lucide-react";

type MandiPrice = {
  id: string;
  crop: string;
  mandi: string;
  district: string;
  minPrice: string;
  maxPrice: string;
  avgPrice: string;
  unit: string;
  change: string;
  up: boolean;
  date: string;
  status: string;
};

const EMPTY_MANDI_PRICES: MandiPrice[] = [];

const STATS = [
  { label: "Total Mandis",    value: "0", color: "#1B5E20" },
  { label: "Crops Tracked",   value: "0", color: "#4CAF50" },
  { label: "Updates Today",   value: "0", color: "#2196F3" },
  { label: "Price Alerts",    value: "0", color: "#FF9800" },
  { label: "Pending Review",  value: "0", color: "#F44336" },
];

export function MarketPricePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [autoSync, setAutoSync] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState("All");

  const filtered = EMPTY_MANDI_PRICES
    .filter(p => selectedCrop === "All" || p.crop === selectedCrop)
    .filter(p =>
      p.crop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.mandi.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="space-y-6">
     
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a2e]">Live Market Prices</h1>
          <p className="text-sm text-gray-500 mt-0.5">Mandi prices, crop trends, and market data management</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-[#1B5E20] text-white rounded-xl text-sm font-medium hover:bg-[#2E7D32] transition-colors">
            <Edit className="w-4 h-4" /> Add Price
          </button>
        </div>
      </div>

    
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {STATS.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4">
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className="text-2xl font-bold mt-1" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      
      <div className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <RefreshCw className="w-5 h-5 text-[#1B5E20]" />
          <div>
            <p className="text-sm text-gray-700 font-medium">Auto-Sync API</p>
            <p className="text-xs text-gray-500">Automatically fetch prices from government mandi API</p>
          </div>
        </div>
        <button onClick={() => setAutoSync(!autoSync)} className="flex items-center gap-2">
          {autoSync
            ? <ToggleRight className="w-8 h-8 text-[#4CAF50]" />
            : <ToggleLeft  className="w-8 h-8 text-gray-400"  />}
          <span className="text-sm text-gray-600 font-medium">{autoSync ? "Enabled" : "Disabled"}</span>
        </button>
      </div>

      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-gray-800 font-semibold mb-1">Price Trend (4 Weeks)</h3>
          <p className="text-sm text-gray-500">Major crop price movements</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-gray-800 font-semibold mb-1">High / Low Comparison</h3>
          <p className="text-sm text-gray-500">Today's price range by crop</p>
        </div>
      </div>

     
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input type="text" placeholder="Search by crop or mandi..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-300 border-none" />
            </div>
            <select value={selectedCrop} onChange={(e) => setSelectedCrop(e.target.value)}
              className="px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-700 border-none">
              <option value="All">All Crops</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {["CROP", "MANDI", "DISTRICT", "MIN", "MAX", "AVG", "CHANGE", "STATUS", "ACTIONS"].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-[11px] text-gray-500 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-14 text-sm text-gray-400">No market prices found.</td>
                </tr>
              ) : filtered.map(p => (
                <tr key={p.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                  <td className="px-5 py-3.5">
                    <span className="px-2.5 py-1 bg-[#E8F5E9] text-[#1B5E20] rounded-full text-xs font-medium">{p.crop}</span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-700 font-medium">{p.mandi}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{p.district}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{p.minPrice}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-700 font-medium">{p.maxPrice}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-800 font-semibold">{p.avgPrice}</td>
                  <td className="px-5 py-3.5">
                    <span className={`flex items-center gap-1 text-xs font-medium ${p.up ? "text-[#1B5E20]" : "text-red-600"}`}>
                      {p.up ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      {p.change}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                      p.status === "Published" ? "bg-[#E8F5E9] text-[#1B5E20]" : "bg-amber-50 text-amber-700"
                    }`}>{p.status}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-gray-100"><Eye  className="w-4 h-4 text-gray-400" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-gray-100"><Edit className="w-4 h-4 text-gray-400" /></button>
                      {p.status === "Pending" && (
                        <button className="p-1.5 rounded-lg hover:bg-[#E8F5E9]"><CheckCircle className="w-4 h-4 text-[#1B5E20]" /></button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-200">
          <p className="text-sm text-gray-500">Showing {filtered.length} results</p>
          <div className="flex items-center gap-1">
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronLeft  className="w-4 h-4 text-gray-500" /></button>
            <button className="w-8 h-8 rounded-lg bg-[#1B5E20] text-white text-sm">1</button>
            <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronRight className="w-4 h-4 text-gray-500" /></button>
          </div>
        </div>
      </div>

     
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowAddModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-[520px] mx-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-200">
              <h3 className="text-gray-800 font-semibold">Add Market Price</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">Crop</label>
                  <select className="w-full px-3 py-2.5 bg-gray-100 rounded-xl text-sm text-gray-700 border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>Select Crop</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">Mandi</label>
                  <select className="w-full px-3 py-2.5 bg-gray-100 rounded-xl text-sm text-gray-700 border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>Select Mandi</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {["Min Price (₹)", "Max Price (₹)", "Modal Price (₹)"].map(label => (
                  <div key={label}>
                    <label className="text-sm text-gray-600 mb-1.5 block">{label}</label>
                    <input type="number" placeholder="0"
                      className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                  </div>
                ))}
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1.5 block">Date</label>
                <input type="date"
                  className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
              </div>
            </div>
            <div className="flex items-center gap-2 p-5 border-t border-gray-200">
              <button className="px-4 py-2 bg-[#1B5E20] text-white rounded-xl text-sm font-medium">Publish</button>
              <button className="px-4 py-2 bg-amber-50 text-amber-700 rounded-xl text-sm font-medium">Save as Pending</button>
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium ml-auto">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}