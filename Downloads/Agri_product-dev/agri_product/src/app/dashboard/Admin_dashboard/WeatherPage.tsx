"use client";
import { useState } from "react";
import {
  Thermometer, Droplets, CloudRain, AlertTriangle,
  Bell, X, MapPin, Eye, Archive, Settings
} from "lucide-react";

type DistrictWeather = {
  district: string;
  temp: string;
  humidity: string;
  rainfall: string;
  wind: string;
  condition: string;
  alert: string | null;
};

type WeatherAlert = {
  severity?: string;
  type?: string;
  district?: string;
  message?: string;
  issued?: string;
};

const EMPTY_DISTRICT_WEATHER: DistrictWeather[] = [];
const EMPTY_ACTIVE_ALERTS: WeatherAlert[] = [];

const STATS = [
  { label: "Avg Temperature", value: "0°C",  icon: Thermometer,  color: "#F44336", change: "—"   },
  { label: "Avg Humidity",    value: "0%",   icon: Droplets,     color: "#2196F3", change: "—"   },
  { label: "Today's Rainfall",value: "0 mm", icon: CloudRain,    color: "#4CAF50", change: "—"   },
  { label: "Active Alerts",   value: "0",    icon: AlertTriangle,color: "#FF9800", change: "—"   },
];

export function WeatherPage() {
  const [showAlertModal, setShowAlertModal] = useState(false);

  return (
    <div className="space-y-4 sm:space-y-6 p-2 sm:p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1a1a2e]">Weather Monitoring</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Real-time weather data and alert management</p>
        </div>
        <button onClick={() => setShowAlertModal(true)}
          className="flex items-center gap-2 px-3 sm:px-4 py-2 bg-red-600 text-white rounded-xl text-xs sm:text-sm font-medium hover:bg-red-700 transition-colors w-fit">
          <Bell className="w-4 h-4" /> Push Emergency Alert
        </button>
      </div>

  
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
        {STATS.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-3 sm:p-4 min-w-[145px] flex-shrink-0">
            <div className="flex items-center justify-between mb-2">
              <s.icon className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: s.color }} />
              <span className="text-[10px] text-gray-500 px-1.5 py-0.5 bg-gray-100 rounded-full">{s.change}</span>
            </div>
            <p className="text-lg sm:text-xl text-gray-700 font-bold">{s.value}</p>
            <p className="text-[11px] sm:text-xs text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

  
      <div className="bg-white rounded-xl border border-red-200 overflow-hidden">
        <div className="px-4 sm:px-5 py-3 bg-red-50 border-b border-red-200 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-600" />
          <span className="text-sm font-semibold text-red-700">Active Weather Alerts</span>
        </div>
        {EMPTY_ACTIVE_ALERTS.length === 0 ? (
          <div className="px-5 py-8 text-center text-sm text-gray-400">No active alerts.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {EMPTY_ACTIVE_ALERTS.map((alert, i) => (
              <div key={i} className="px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 hover:bg-gray-50">
                <span className="px-2 py-1 rounded-full text-[11px] font-medium w-fit bg-amber-100 text-amber-700">
                  {alert.severity ?? "—"}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-gray-700 font-medium">
                    {alert.type ?? "—"}{alert.district ? ` — ${alert.district}` : ""}
                  </p>
                  <p className="text-[11px] sm:text-xs text-gray-500">{alert.message ?? ""}</p>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-2">
                  <span className="text-[11px] text-gray-400">{alert.issued ?? ""}</span>
                  <div className="flex gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-gray-100"><Eye     className="w-4 h-4 text-gray-400" /></button>
                    <button className="p-1.5 rounded-lg hover:bg-gray-100"><Archive className="w-4 h-4 text-gray-400" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

  
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5">
          <h3 className="font-semibold text-sm text-gray-800 sm:text-base mb-1">Temperature Trend (Today)</h3>
          <p className="text-xs text-gray-500">Hourly temperature by district</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5">
          <h3 className="font-semibold text-sm text-gray-800 sm:text-base mb-1">Rainfall Forecast (7 Days)</h3>
          <p className="text-xs text-gray-500">Average rainfall prediction</p>
        </div>
      </div>


      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-4 sm:px-5 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-semibold text-sm text-gray-800 sm:text-base">District-wise Weather</h3>
            <p className="text-xs text-gray-500">Current conditions across all districts</p>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-medium text-gray-600 hover:bg-gray-50 w-fit">
            <Settings className="w-3.5 h-3.5" /> Configure Alerts
          </button>
        </div>
        <div className="overflow-x-auto">
          <div className="min-w-[650px]">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  {["DISTRICT", "TEMP", "HUMIDITY", "RAINFALL", "WIND", "CONDITION", "ALERT"].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-[11px] text-gray-500 font-semibold whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {EMPTY_DISTRICT_WEATHER.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-14 text-sm text-gray-400">No weather data available.</td>
                  </tr>
                ) : EMPTY_DISTRICT_WEATHER.map(d => (
                  <tr key={d.district} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                    <td className="px-4 py-3 text-xs text-gray-700 font-medium whitespace-nowrap">
                      <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-gray-400" />{d.district}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-700 font-medium whitespace-nowrap">{d.temp}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{d.humidity}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{d.rainfall}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{d.wind}</td>
                    <td className="px-4 py-3 text-xs text-gray-600 whitespace-nowrap">{d.condition}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {d.alert
                        ? <span className="px-2 py-1 rounded-full text-[11px] font-medium bg-red-50 text-red-700">{d.alert}</span>
                        : <span className="text-[11px] text-gray-400">—</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

  
      {showAlertModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4" onClick={() => setShowAlertModal(false)}>
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-[500px] max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-gray-200">
              <h3 className="font-semibold text-sm sm:text-base text-red-600">Push Emergency Alert</h3>
              <button onClick={() => setShowAlertModal(false)} className="p-1 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4 sm:p-5 space-y-4">
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Alert Type</label>
                <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-red-300">
                  <option>Heavy Rainfall</option>
                  <option>Storm Warning</option>
                  <option>Heat Wave</option>
                  <option>Flood Warning</option>
                  <option>Cyclone Alert</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Target Districts</label>
                <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-red-300">
                  <option>All Districts</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Alert Message</label>
                <textarea rows={3} placeholder="Describe the emergency..."
                  className="w-full px-3 py-2.5 text-gray-700 bg-gray-100 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-red-300 resize-none" />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1.5 block">Severity</label>
                <div className="flex flex-wrap items-center gap-2">
                  {["Low", "Medium", "High", "Critical"].map(s => (
                    <button key={s} className={`px-3 py-1.5 rounded-lg text-xs border font-medium ${
                      s === "High" ? "bg-red-50 border-red-300 text-red-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}>{s}</button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 p-4 sm:p-5 border-t border-gray-200">
              <button className="px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-medium">Send Emergency Alert</button>
              <button onClick={() => setShowAlertModal(false)} className="px-4 py-2 bg-gray-100 rounded-xl text-xs text-gray-600 font-medium ml-auto">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}