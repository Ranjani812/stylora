import { useState } from "react";
import {
  BarChart3, Download, FileText, Users, Video, Tractor,
  HardHat, Leaf, CloudSun, TrendingUp, Calendar, Filter
} from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, AreaChart, Area
} from "recharts";

const reportTypes = [
  { id: "user-growth", label: "User Growth", icon: Users, color: "#1B5E20", description: "Registration & activity trends", lastGenerated: "Feb 20, 2026" },
  { id: "district-activity", label: "District Activity", icon: BarChart3, color: "#4CAF50", description: "Performance by district", lastGenerated: "Feb 20, 2026" },
  { id: "consultation", label: "Consultation Performance", icon: Video, color: "#9C27B0", description: "Call volume, ratings & revenue", lastGenerated: "Feb 19, 2026" },
  { id: "machinery", label: "Machinery Utilization", icon: Tractor, color: "#FF9800", description: "Rental rates & equipment uptime", lastGenerated: "Feb 19, 2026" },
  { id: "labour", label: "Labour Utilization", icon: HardHat, color: "#2196F3", description: "Job completion & worker deployment", lastGenerated: "Feb 18, 2026" },
  { id: "crop-advisory", label: "Crop Advisory Engagement", icon: Leaf, color: "#4CAF50", description: "Advisory views & notification clicks", lastGenerated: "Feb 20, 2026" },
  { id: "weather", label: "Weather Alert Response", icon: CloudSun, color: "#F44336", description: "Alert delivery & farmer response", lastGenerated: "Feb 20, 2026" },
  { id: "market-price", label: "Market Price Analytics", icon: TrendingUp, color: "#1B5E20", description: "Price trends & mandi volumes", lastGenerated: "Feb 20, 2026" },
];

const userGrowthMonthly = [
  { month: "Sep", farmers: 82000, experts: 1100, owners: 620, labour: 540 },
  { month: "Oct", farmers: 91000, experts: 1250, owners: 680, labour: 610 },
  { month: "Nov", farmers: 98000, experts: 1380, owners: 720, labour: 680 },
  { month: "Dec", farmers: 108000, experts: 1520, owners: 790, labour: 750 },
  { month: "Jan", farmers: 116000, experts: 1680, owners: 850, labour: 820 },
  { month: "Feb", farmers: 124567, experts: 1842, owners: 892, labour: 892 },
];

const districtPerformance = [
  { district: "Pune", users: 18500, consultations: 4200, bookings: 1800, revenue: 24.5 },
  { district: "Nashik", users: 15200, consultations: 3500, bookings: 1400, revenue: 19.8 },
  { district: "Kolhapur", users: 12800, consultations: 2900, bookings: 1200, revenue: 16.2 },
  { district: "Solapur", users: 10500, consultations: 2400, bookings: 980, revenue: 12.8 },
  { district: "Sangli", users: 9800, consultations: 2200, bookings: 870, revenue: 11.5 },
];

const consultationRevenue = [
  { month: "Sep", revenue: 12.5 }, { month: "Oct", revenue: 15.2 },
  { month: "Nov", revenue: 18.8 }, { month: "Dec", revenue: 21.3 },
  { month: "Jan", revenue: 24.5 }, { month: "Feb", revenue: 28.7 },
];

export function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState("user-growth");
  const [dateRange, setDateRange] = useState("last-6-months");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[#1a1a2e]">Reports & Analytics</h1>
          <p className="text-[14px] text-muted-foreground mt-0.5">Generate and export comprehensive platform reports</p>
        </div>
        <div className="flex items-center gap-2">
          <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="px-3 py-2 bg-white border border-border rounded-xl text-[13px] focus:outline-none">
            <option value="last-30-days">Last 30 Days</option>
            <option value="last-3-months">Last 3 Months</option>
            <option value="last-6-months">Last 6 Months</option>
            <option value="last-year">Last Year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {reportTypes.map(report => (
          <button
            key={report.id}
            onClick={() => setSelectedReport(report.id)}
            className={`bg-white rounded-xl border p-4 text-left transition-all hover:shadow-md ${
              selectedReport === report.id ? "border-[#4CAF50] ring-1 ring-[#4CAF50]/30" : "border-border"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${report.color}15` }}>
                <report.icon className="w-4.5 h-4.5" style={{ color: report.color }} />
              </div>
              {selectedReport === report.id && <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />}
            </div>
            <p className="text-[13px] text-foreground" style={{ fontWeight: 500 }}>{report.label}</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{report.description}</p>
          </button>
        ))}
      </div>

      {selectedReport === "user-growth" && (
        <div className="space-y-6">
        
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Users", value: "1,28,193", change: "+12.4%", color: "#1B5E20" },
              { label: "New This Month", value: "8,567", change: "+3.2%", color: "#4CAF50" },
              { label: "Active Users (30d)", value: "89,450", change: "+7.8%", color: "#2196F3" },
              { label: "Retention Rate", value: "72.3%", change: "+1.5%", color: "#FF9800" },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl border border-border p-4">
                <p className="text-[12px] text-muted-foreground">{s.label}</p>
                <p className="text-[22px] mt-1" style={{ fontWeight: 700 }}>{s.value}</p>
                <p className="text-[12px] mt-1" style={{ fontWeight: 500, color: s.color }}>{s.change}</p>
              </div>
            ))}
          </div>

      
          <div className="bg-white rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3>User Growth Trend</h3>
                <p className="text-[13px] text-muted-foreground">Monthly registration across user types</p>
              </div>
              <div className="flex items-center gap-2">
                {["CSV", "Excel", "PDF"].map(fmt => (
                  <button key={fmt} className="flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-[12px] hover:bg-gray-50" style={{ fontWeight: 500 }}>
                    <Download className="w-3 h-3" /> {fmt}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={userGrowthMonthly}>
                <defs>
                  <linearGradient id="farmersG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1B5E20" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1B5E20" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 13 }} />
                <Area type="monotone" dataKey="farmers" stroke="#1B5E20" fill="url(#farmersG)" strokeWidth={2} name="Farmers" />
                <Area type="monotone" dataKey="experts" stroke="#4CAF50" fill="transparent" strokeWidth={2} strokeDasharray="5 5" name="Experts" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-3">
              <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground"><span className="w-3 h-0.5 bg-[#1B5E20] rounded" /> Farmers</span>
              <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground"><span className="w-3 h-0.5 bg-[#4CAF50] rounded" /> Experts</span>
            </div>
          </div>
        </div>
      )}

      {selectedReport === "district-activity" && (
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3>District Performance Overview</h3>
                <p className="text-[13px] text-muted-foreground">Key metrics by district</p>
              </div>
              <div className="flex items-center gap-2">
                {["CSV", "Excel", "PDF"].map(fmt => (
                  <button key={fmt} className="flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-[12px] hover:bg-gray-50" style={{ fontWeight: 500 }}>
                    <Download className="w-3 h-3" /> {fmt}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={districtPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="district" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 13 }} />
                <Bar dataKey="consultations" fill="#1B5E20" radius={[4, 4, 0, 0]} name="Consultations" />
                <Bar dataKey="bookings" fill="#4CAF50" radius={[4, 4, 0, 0]} name="Bookings" />
              </BarChart>
            </ResponsiveContainer>
          </div>

  
          <div className="bg-white rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F8FAF8] border-b border-border">
                    <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 600 }}>DISTRICT</th>
                    <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 600 }}>USERS</th>
                    <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 600 }}>CONSULTATIONS</th>
                    <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 600 }}>BOOKINGS</th>
                    <th className="text-left px-5 py-3 text-[12px] text-muted-foreground" style={{ fontWeight: 600 }}>REVENUE (L)</th>
                  </tr>
                </thead>
                <tbody>
                  {districtPerformance.map(d => (
                    <tr key={d.district} className="border-b border-border last:border-0 hover:bg-gray-50/50">
                      <td className="px-5 py-3.5 text-[13px]" style={{ fontWeight: 500 }}>{d.district}</td>
                      <td className="px-5 py-3.5 text-[13px]">{d.users.toLocaleString()}</td>
                      <td className="px-5 py-3.5 text-[13px]">{d.consultations.toLocaleString()}</td>
                      <td className="px-5 py-3.5 text-[13px]">{d.bookings.toLocaleString()}</td>
                      <td className="px-5 py-3.5 text-[13px] text-[#1B5E20]" style={{ fontWeight: 600 }}>{d.revenue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {selectedReport === "consultation" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Calls", value: "24,560", color: "#1B5E20" },
              { label: "Avg Duration", value: "18.5 min", color: "#2196F3" },
              { label: "Success Rate", value: "94.2%", color: "#4CAF50" },
              { label: "Revenue", value: "28.7L", color: "#FF9800" },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl border border-border p-4">
                <p className="text-[12px] text-muted-foreground">{s.label}</p>
                <p className="text-[22px] mt-1" style={{ fontWeight: 700, color: s.color }}>{s.value}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3>Monthly Revenue Trend</h3>
                <p className="text-[13px] text-muted-foreground">Consultation revenue in lakhs</p>
              </div>
              <div className="flex items-center gap-2">
                {["CSV", "Excel", "PDF"].map(fmt => (
                  <button key={fmt} className="flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-lg text-[12px] hover:bg-gray-50" style={{ fontWeight: 500 }}>
                    <Download className="w-3 h-3" /> {fmt}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={consultationRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e5e7eb", fontSize: 13 }} />
                <Line type="monotone" dataKey="revenue" stroke="#1B5E20" strokeWidth={2} dot={{ r: 4 }} name="Revenue (L)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {!["user-growth", "district-activity", "consultation"].includes(selectedReport) && (
        <div className="bg-white rounded-xl border border-border p-8 text-center">
          <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h3 className="text-foreground mb-1">{reportTypes.find(r => r.id === selectedReport)?.label} Report</h3>
          <p className="text-[13px] text-muted-foreground mb-4">{reportTypes.find(r => r.id === selectedReport)?.description}</p>
          <div className="flex items-center gap-3 justify-center">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <select className="px-3 py-2 bg-[#F3F4F6] rounded-lg text-[13px] border-none">
                <option>Last 30 Days</option>
                <option>Last 3 Months</option>
                <option>Last 6 Months</option>
              </select>
            </div>
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select className="px-3 py-2 bg-[#F3F4F6] rounded-lg text-[13px] border-none">
              <option>All Districts</option>
              <option>Pune</option>
              <option>Nashik</option>
            </select>
          </div>
          <div className="flex items-center gap-2 justify-center mt-6">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#1B5E20] text-white rounded-xl text-[13px] hover:bg-[#2E7D32] transition-colors" style={{ fontWeight: 500 }}>
              <BarChart3 className="w-4 h-4" /> Generate Report
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-[13px] hover:bg-gray-50" style={{ fontWeight: 500 }}>
              <Download className="w-4 h-4" /> Export CSV
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-[13px] hover:bg-gray-50" style={{ fontWeight: 500 }}>
              <Download className="w-4 h-4" /> Export Excel
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-[13px] hover:bg-gray-50" style={{ fontWeight: 500 }}>
              <Download className="w-4 h-4" /> Export PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
