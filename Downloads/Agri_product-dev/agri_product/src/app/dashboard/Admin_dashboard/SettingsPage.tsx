'use client';
import { useState } from "react";
import {
  Settings, IndianRupee, Video, MessageSquare, CloudSun,
  TrendingUp, Waves, Save, RefreshCw, Shield, ToggleLeft,
  ToggleRight, AlertTriangle, Globe, Server, Key, Bell
} from "lucide-react";

interface SettingSection {
  id: string;
  label: string;
  icon: typeof Settings;
  color: string;
}

const sections: SettingSection[] = [
  { id: "commission", label: "Commission & Fees",  icon: IndianRupee, color: "#1B5E20" },
  { id: "video-api",  label: "Video API",          icon: Video,       color: "#9C27B0" },
  { id: "sms-api",    label: "SMS API",            icon: MessageSquare,color: "#2196F3"},
  { id: "weather-api",label: "Weather API",        icon: CloudSun,    color: "#FF9800" },
  { id: "market-api", label: "Market Price API",   icon: TrendingUp,  color: "#4CAF50" },
  { id: "dam-api",    label: "Dam Data API",       icon: Waves,       color: "#3F51B5" },
  { id: "maintenance",label: "Maintenance",        icon: Server,      color: "#F44336" },
];

export function SettingsPage() {
  const [activeSection, setActiveSection] = useState("commission");
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [callRecording, setCallRecording] = useState(false);
  const [autoSyncWeather, setAutoSyncWeather] = useState(false);
  const [autoAlertWeather, setAutoAlertWeather] = useState(false);
  const [autoAlertDam, setAutoAlertDam] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);

  const handleSave = () => {
    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a2e]">System Settings</h1>
          <p className="text-sm text-gray-500 mt-0.5">Configure platform settings, API integrations, and fees</p>
        </div>
        <button onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-[#1B5E20] text-white rounded-xl text-sm font-medium hover:bg-[#2E7D32] transition-colors">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-3">
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {sections.map(section => (
              <button key={section.id} onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors border-b border-gray-100 last:border-0 ${
                  activeSection === section.id ? "bg-[#E8F5E9]" : "hover:bg-gray-50"
                }`}>
                <section.icon className="w-4 h-4 shrink-0" style={{ color: activeSection === section.id ? section.color : "#9CA3AF" }} />
                <span className={`text-sm ${activeSection === section.id ? "text-[#1B5E20] font-semibold" : "text-gray-700"}`}>
                  {section.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-12 md:col-span-9">

          {activeSection === "commission" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              <div>
                <h3 className="text-gray-800 font-semibold mb-1">Commission & Platform Fees</h3>
                <p className="text-sm text-gray-500">Configure commission percentages and platform fees</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: "Video Consultation Commission (%)", hint: "Applied on each consultation fee",    type: "number" },
                  { label: "Machinery Rental Commission (%)",   hint: "Applied on each rental transaction", type: "number" },
                  { label: "Labour Booking Commission (%)",     hint: "Applied on each labour hiring",      type: "number" },
                ].map(f => (
                  <div key={f.label}>
                    <label className="text-sm text-gray-600 mb-1.5 block">{f.label}</label>
                    <input type={f.type} placeholder="0"
                      className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                    <p className="text-[11px] text-gray-500 mt-1">{f.hint}</p>
                  </div>
                ))}
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">Platform Fee (Fixed per transaction)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">INR</span>
                    <input type="number" placeholder="0"
                      className="w-full pl-12 pr-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1">Fixed fee on every platform transaction</p>
                </div>
              </div>
              <div className="p-4 bg-amber-50 rounded-xl">
                <p className="text-xs text-amber-700 font-medium flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" /> Changes to commission rates will affect all future transactions. Existing bookings remain unchanged.
                </p>
              </div>
            </div>
          )}

      
          {activeSection === "video-api" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              <div>
                <h3 className="text-gray-800 font-semibold mb-1">Video API Settings</h3>
                <p className="text-sm text-gray-500">Configure video consultation API integration</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">API Provider</label>
                  <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>Agora.io</option><option>Twilio Video</option><option>100ms</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 flex items-center gap-1 block"><Key className="w-3 h-3" /> API Key</label>
                  <input type="password" placeholder="Enter API key..."
                    className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 flex items-center gap-1 block"><Key className="w-3 h-3" /> API Secret</label>
                  <input type="password" placeholder="Enter API secret..."
                    className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">Max Call Duration (min)</label>
                    <input type="number" placeholder="0"
                      className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">Recording Storage</label>
                    <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                      <option>AWS S3</option><option>Google Cloud Storage</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-700 font-medium">Enable Call Recording</p>
                    <p className="text-[11px] text-gray-500">Record all consultations for quality assurance</p>
                  </div>
                  <button onClick={() => setCallRecording(!callRecording)}>
                    {callRecording
                      ? <ToggleRight className="w-8 h-8 text-[#4CAF50]" />
                      : <ToggleLeft  className="w-8 h-8 text-gray-400"  />}
                  </button>
                </div>
              </div>
            </div>
          )}

  
          {activeSection === "sms-api" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              <div>
                <h3 className="text-gray-800 font-semibold mb-1">SMS API Settings</h3>
                <p className="text-sm text-gray-500">Configure SMS gateway for notifications and OTP</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">SMS Provider</label>
                  <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>MSG91</option><option>Twilio</option><option>Gupshup</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 flex items-center gap-1 block"><Key className="w-3 h-3" /> Auth Key</label>
                  <input type="password" placeholder="Enter auth key..."
                    className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">Sender ID</label>
                  <input type="text" placeholder="e.g. MYAPP"
                    className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">Daily Limit</label>
                    <input type="number" placeholder="0"
                      className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">OTP Expiry (seconds)</label>
                    <input type="number" placeholder="0"
                      className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                  </div>
                </div>
                <div className="p-3 bg-[#E8F5E9] rounded-xl flex items-center gap-3">
                  <Shield className="w-5 h-5 text-[#1B5E20]" />
                  <div>
                    <p className="text-sm text-[#1B5E20] font-medium">DLT Registered</p>
                    <p className="text-[11px] text-[#1B5E20]/70">Templates registered with TRAI DLT platform</p>
                  </div>
                </div>
              </div>
            </div>
          )}

  
          {activeSection === "weather-api" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              <div>
                <h3 className="text-gray-800 font-semibold mb-1">Weather API Integration</h3>
                <p className="text-sm text-gray-500">Configure weather data source and alert settings</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">API Provider</label>
                  <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>IMD (Indian Meteorological Department)</option>
                    <option>OpenWeatherMap</option><option>AccuWeather</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 flex items-center gap-1 block"><Key className="w-3 h-3" /> API Key</label>
                  <input type="password" placeholder="Enter API key..."
                    className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">Sync Interval (minutes)</label>
                    <input type="number" placeholder="0"
                      className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">Rainfall Alert Threshold (mm)</label>
                    <input type="number" placeholder="0"
                      className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                  </div>
                </div>
                {[
                  { label: "Auto-sync Weather Data",     hint: "Automatically fetch and update weather data",              state: autoSyncWeather,  setter: setAutoSyncWeather  },
                  { label: "Auto-alert on Severe Weather",hint: "Send emergency alerts when thresholds are exceeded",      state: autoAlertWeather, setter: setAutoAlertWeather },
                ].map(t => (
                  <div key={t.label} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div>
                      <p className="text-sm text-gray-700 font-medium">{t.label}</p>
                      <p className="text-[11px] text-gray-500">{t.hint}</p>
                    </div>
                    <button onClick={() => t.setter(!t.state)}>
                      {t.state ? <ToggleRight className="w-8 h-8 text-[#4CAF50]" /> : <ToggleLeft className="w-8 h-8 text-gray-400" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Market Price API */}
          {activeSection === "market-api" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              <div>
                <h3 className="text-gray-800 font-semibold mb-1">Market Price API Integration</h3>
                <p className="text-sm text-gray-500">Configure mandi price data source</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">Data Source</label>
                  <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>Agmarknet (Government)</option><option>eNAM API</option><option>Custom API</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 flex items-center gap-1 block"><Globe className="w-3 h-3" /> API Endpoint</label>
                  <input type="text" placeholder="https://"
                    className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 flex items-center gap-1 block"><Key className="w-3 h-3" /> API Key</label>
                  <input type="password" placeholder="Enter API key..."
                    className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">Sync Frequency</label>
                    <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                      <option>Every 30 minutes</option><option>Every hour</option><option>Every 6 hours</option><option>Daily</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">Auto-publish</label>
                    <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                      <option>Require admin approval</option><option>Auto-publish</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === "dam-api" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              <div>
                <h3 className="text-gray-800 font-semibold mb-1">Dam Data API Integration</h3>
                <p className="text-sm text-gray-500">Configure reservoir and dam level data source</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 block">Data Source</label>
                  <select className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300">
                    <option>Maharashtra Water Resources Dept.</option><option>CWC (Central Water Commission)</option><option>Custom API</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 flex items-center gap-1 block"><Globe className="w-3 h-3" /> API Endpoint</label>
                  <input type="text" placeholder="https://"
                    className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1.5 flex items-center gap-1 block"><Key className="w-3 h-3" /> API Key</label>
                  <input type="password" placeholder="Enter API key..."
                    className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">Update Interval (minutes)</label>
                    <input type="number" placeholder="0"
                      className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-1.5 block">Critical Level Threshold (%)</label>
                    <input type="number" placeholder="0"
                      className="w-full px-3 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm border-none focus:outline-none focus:ring-2 focus:ring-green-300" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div>
                    <p className="text-sm text-gray-700 font-medium">Auto-alert on Critical Level</p>
                    <p className="text-[11px] text-gray-500">Send irrigation advisory when threshold exceeded</p>
                  </div>
                  <button onClick={() => setAutoAlertDam(!autoAlertDam)}>
                    {autoAlertDam ? <ToggleRight className="w-8 h-8 text-[#4CAF50]" /> : <ToggleLeft className="w-8 h-8 text-gray-400" />}
                  </button>
                </div>
              </div>
            </div>
          )}

      
          {activeSection === "maintenance" && (
            <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
              <div>
                <h3 className="text-gray-800 font-semibold mb-1">Maintenance Settings</h3>
                <p className="text-sm text-gray-500">Platform maintenance mode and system controls</p>
              </div>
              <div className={`p-5 rounded-xl border-2 ${maintenanceMode ? "border-red-300 bg-red-50" : "border-gray-200 bg-gray-50"}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Server className={`w-6 h-6 ${maintenanceMode ? "text-red-600" : "text-gray-400"}`} />
                    <div>
                      <p className="text-sm text-gray-700 font-semibold">Maintenance Mode</p>
                      <p className="text-xs text-gray-500">When enabled, users will see a maintenance page</p>
                    </div>
                  </div>
                  <button onClick={() => setMaintenanceMode(!maintenanceMode)} className="flex items-center gap-2">
                    {maintenanceMode
                      ? <ToggleRight className="w-10 h-10 text-red-600" />
                      : <ToggleLeft  className="w-10 h-10 text-gray-400" />}
                    <span className={`text-sm font-medium ${maintenanceMode ? "text-red-600" : "text-gray-600"}`}>
                      {maintenanceMode ? "Enabled" : "Disabled"}
                    </span>
                  </button>
                </div>
                {maintenanceMode && (
                  <div className="mt-4 pt-4 border-t border-red-200 space-y-3">
                    <div>
                      <label className="text-sm text-red-700 mb-1.5 block">Maintenance Message</label>
                      <textarea rows={2} placeholder="Describe the maintenance..."
                        className="w-full px-3 py-2.5 bg-white rounded-xl text-sm text-gray-700 border border-red-200 focus:outline-none focus:ring-2 focus:ring-red-300 resize-none" />
                    </div>
                    <div>
                      <label className="text-sm text-red-700 mb-1.5 block">Estimated Downtime</label>
                      <input type="text" placeholder="e.g. 2 hours"
                        className="w-full px-3 py-2.5 bg-white rounded-xl text-sm text-gray-700 border border-red-200 focus:outline-none focus:ring-2 focus:ring-red-300" />
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {[
                  { icon: RefreshCw, label: "Clear Application Cache",  hint: "Clear all cached data and refresh",          action: "Clear Cache"  },
                  { icon: Bell,      label: "System Health Check",      hint: "Run diagnostics on all API connections",     action: "Run Check"   },
                  { icon: Shield,    label: "Security Audit Log",       hint: "View all admin actions and system events",   action: "View Log"    },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-700 font-medium">{item.label}</p>
                        <p className="text-[11px] text-gray-500">{item.hint}</p>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-50">
                      {item.action}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>


      {showSaveToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 bg-[#1B5E20] text-white rounded-xl shadow-lg">
          <Save className="w-4 h-4" />
          <span className="text-sm font-medium">Settings saved successfully</span>
        </div>
      )}
    </div>
  );
}