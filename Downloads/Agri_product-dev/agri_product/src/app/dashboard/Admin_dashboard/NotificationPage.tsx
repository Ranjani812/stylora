import { useState } from "react";
import {
  Send, Plus, Search, X, Smartphone, Monitor, MessageSquare,
  MapPin, Sprout, Users, AlertTriangle, Eye, ChevronLeft, ChevronRight,
  CheckCircle, Clock, BarChart3
} from "lucide-react";

const tabs = ["All Sent", "Push Notifications", "In-App Banners", "SMS", "Emergency Alerts"];

type Notification = {
  id: string;
  title: string;
  type: string;
  channel: string;
  targeting: string;
  district: string;
  sentAt: string;
  deliveryRate: string;
  clickRate: string;
  status: string;
  recipients: number;
};

const EMPTY_NOTIFICATIONS: Notification[] = [];

const STATS = [
  { label: "Total Sent",         value: "0",   icon: Send,          color: "#1B5E20" },
  { label: "Push Notifications", value: "0",   icon: Smartphone,    color: "#2196F3" },
  { label: "SMS Sent",           value: "0",   icon: MessageSquare, color: "#4CAF50" },
  { label: "Avg Delivery Rate",  value: "0%",  icon: CheckCircle,   color: "#FF9800" },
  { label: "Avg Click Rate",     value: "0%",  icon: BarChart3,     color: "#9C27B0" },
];

export function NotificationPage() {
  const [activeTab, setActiveTab]           = useState("All Sent");
  const [searchTerm, setSearchTerm]         = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [notificationType, setNotificationType] = useState("push");

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case "push":   return <Smartphone className="w-3.5 h-3.5 text-blue-600" />;
      case "banner": return <Monitor className="w-3.5 h-3.5 text-purple-600" />;
      case "sms":    return <MessageSquare className="w-3.5 h-3.5 text-green-600" />;
      default:       return null;
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Delivered": return "bg-green-50 text-green-700 border border-green-200";
      case "Active":    return "bg-blue-50 text-blue-700 border border-blue-200";
      case "Scheduled": return "bg-orange-50 text-orange-600 border border-orange-200";
      case "Failed":    return "bg-red-50 text-red-600 border border-red-200";
      default:          return "";
    }
  };

  const filtered = EMPTY_NOTIFICATIONS
    .filter(n => {
      if (activeTab === "Push Notifications") return n.channel === "push";
      if (activeTab === "In-App Banners")     return n.channel === "banner";
      if (activeTab === "SMS")                return n.channel === "sms";
      if (activeTab === "Emergency Alerts")   return n.type === "Emergency";
      return true;
    })
    .filter(n => n.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-4">

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-[22px] sm:text-[26px] font-bold text-gray-900" style={{ letterSpacing: "-0.4px" }}>
            Notification & Broadcast Center
          </h1>
          <p className="text-[13px] text-gray-500 mt-0.5">Send notifications, banners, and SMS broadcasts</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-red-600 text-white rounded-xl text-[13px] font-semibold hover:bg-red-700 transition-colors">
            <AlertTriangle className="w-4 h-4" /> Emergency Alert
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-xl text-[13px] font-semibold hover:bg-gray-800 transition-colors"
          >
            <Plus className="w-4 h-4" /> New Broadcast
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
        {STATS.map(s => (
          <div key={s.label} className="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-gray-100">
            <s.icon className="w-5 h-5 mb-2" style={{ color: s.color }} />
            <p className="text-[20px] sm:text-[22px] font-bold text-gray-800">{s.value}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>


      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center gap-1 px-5 pt-4 pb-0 border-b border-gray-100 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-2.5 text-[13px] border-b-2 transition-colors whitespace-nowrap"
              style={{
                borderColor: activeTab === tab ? "#1B5E20" : "transparent",
                color:       activeTab === tab ? "#1B5E20" : "#6b7280",
                fontWeight:  activeTab === tab ? 600 : 400,
              }}
            >
              {tab}
            </button>
          ))}
        </div>

    
        <div className="p-4">
          <div className="relative max-w-[360px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-[13px] text-gray-700 placeholder-gray-400 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-50 transition-all"
            />
          </div>
        </div>

  
        <div className="overflow-x-auto">
          <table className="w-full" style={{ minWidth: 860, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f9fafb", borderBottom: "1px solid #f3f4f6" }}>
                {["NOTIFICATION", "CHANNEL", "TARGETING", "RECIPIENTS", "DELIVERY", "CLICK RATE", "STATUS", ""].map(h => (
                  <th
                    key={h}
                    style={{
                      padding: "12px 20px",
                      textAlign: "left",
                      fontSize: 10,
                      fontWeight: 700,
                      color: "#6b7280",
                      letterSpacing: "0.05em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    style={{ textAlign: "center", padding: "56px 16px", fontSize: 13, color: "#9ca3af" }}
                  >
                    No notifications found.
                  </td>
                </tr>
              ) : (
                filtered.map(n => (
                  <tr key={n.id} style={{ borderBottom: "1px solid #f9fafb" }} className="hover:bg-gray-50 transition-colors">
                    <td style={{ padding: "14px 20px" }}>
                      <p className="text-[13px] font-semibold text-gray-800">{n.title}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{n.id} · {n.sentAt}</p>
                    </td>
                    <td style={{ padding: "14px 20px" }}>
                      <span className="flex items-center gap-1.5 text-[12px] text-gray-600">
                        {getChannelIcon(n.channel)} {n.type}
                      </span>
                    </td>
                    <td style={{ padding: "14px 20px" }}>
                      <p className="text-[13px] text-gray-700">{n.targeting}</p>
                      <p className="text-[11px] text-gray-400">{n.district}</p>
                    </td>
                    <td style={{ padding: "14px 20px" }}>
                      <span className="text-[13px] font-semibold text-gray-700">{n.recipients.toLocaleString()}</span>
                    </td>
                    <td style={{ padding: "14px 20px" }}>
                      <span className="text-[13px] font-semibold text-green-700">{n.deliveryRate}</span>
                    </td>
                    <td style={{ padding: "14px 20px" }}>
                      <span className="text-[13px] font-semibold text-gray-700">{n.clickRate}</span>
                    </td>
                    <td style={{ padding: "14px 20px" }}>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold ${getStatusStyle(n.status)}`}>
                        {n.status}
                      </span>
                    </td>
                    <td style={{ padding: "14px 20px", textAlign: "right" }}>
                      <button className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
          <p className="text-[12px] text-gray-500">
            Showing <span className="font-semibold text-gray-700">{filtered.length}</span> results
          </p>
          <div className="flex items-center gap-1">
            <button className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-lg bg-gray-900 text-white text-[13px] font-semibold">1</button>
            <button className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setShowCreateModal(false)}>
          <div className="bg-white rounded-2xl w-full max-w-[600px] mx-4 max-h-[85vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>

            
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="text-[17px] font-bold text-gray-900">New Broadcast</h2>
              <button onClick={() => setShowCreateModal(false)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-5 space-y-4">  
              <div>
                <label className="text-[13px] font-semibold text-gray-700 mb-2 block">Channel</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "push",   label: "Push Notification", icon: Smartphone    },
                    { value: "banner", label: "In-App Banner",     icon: Monitor       },
                    { value: "sms",    label: "SMS",               icon: MessageSquare },
                  ].map(ch => (
                    <button
                      key={ch.value}
                      type="button"
                      onClick={() => setNotificationType(ch.value)}
                      className="p-3 rounded-xl border text-center transition-all"
                      style={{
                        borderColor:     notificationType === ch.value ? "#4CAF50" : "#e5e7eb",
                        backgroundColor: notificationType === ch.value ? "#E8F5E9" : "white",
                      }}
                    >
                      <ch.icon className="w-5 h-5 mx-auto mb-1" style={{ color: notificationType === ch.value ? "#1B5E20" : "#9ca3af" }} />
                      <p className="text-[12px] font-semibold" style={{ color: notificationType === ch.value ? "#1B5E20" : "#374151" }}>
                        {ch.label}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[13px] font-semibold text-gray-700 mb-1.5 block">Title</label>
                <input
                  type="text"
                  placeholder="Notification title..."
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-[13px] text-gray-700 placeholder-gray-400 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-50 transition-all"
                />
              </div>

              <div>
                <label className="text-[13px] font-semibold text-gray-700 mb-1.5 block">Message</label>
                <textarea
                  rows={3}
                  placeholder="Write your message..."
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-[13px] text-gray-700 placeholder-gray-400 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-50 transition-all resize-none"
                />
              </div>

              {/* Targeting */}
              <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                <p className="text-[13px] font-semibold text-gray-700">Targeting</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "District",  icon: MapPin, opts: ["All Districts", "Pune", "Nashik", "Kolhapur", "Solapur", "Sangli"] },
                    { label: "Crop",      icon: Sprout, opts: ["All Crops", "Sugarcane", "Turmeric", "Grapes", "Banana"] },
                    { label: "User Role", icon: Users,  opts: ["All Users", "Farmers", "Experts", "Machinery Owners", "Labour Heads"] },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="text-[12px] text-gray-500 mb-1 flex items-center gap-1">
                        <f.icon className="w-3 h-3" /> {f.label}
                      </label>
                      <select className="w-full px-3 py-2 bg-white rounded-lg text-[13px] text-gray-700 border border-gray-200 outline-none focus:border-green-400">
                        {f.opts.map(o => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                  <div>
                    <label className="text-[12px] text-gray-500 mb-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Schedule
                    </label>
                    <input
                      type="datetime-local"
                      className="w-full px-3 py-2 bg-white rounded-lg text-[13px] text-gray-700 border border-gray-200 outline-none focus:border-green-400"
                    />
                  </div>
                </div>
              </div>

              <label className="flex items-center gap-2 text-[13px] text-gray-700 cursor-pointer">
                <input type="checkbox" className="rounded" />
                Emergency Alert Mode (bypasses preferences)
              </label>
            </div>

           
            <div className="flex items-center gap-2 p-5 border-t border-gray-100">
              <button className="px-4 py-2.5 bg-gray-900 text-white rounded-xl text-[13px] font-semibold hover:bg-gray-800 transition-colors">
                Send Now
              </button>
              <button className="px-4 py-2.5 bg-blue-50 text-blue-700 rounded-xl text-[13px] font-semibold hover:bg-blue-100 transition-colors">
                Schedule
              </button>
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-[13px] font-semibold hover:bg-gray-200 transition-colors ml-auto"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}