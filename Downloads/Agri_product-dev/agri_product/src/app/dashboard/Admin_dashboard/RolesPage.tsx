'use client';
import { useState } from "react";
import {
  Shield, Plus, Edit, Eye, X, Users, CheckCircle,
  XCircle, Search, ChevronLeft, ChevronRight
} from "lucide-react";

type Permission = {
  view: boolean; edit: boolean; approve: boolean; suspend: boolean;
  broadcast: boolean; analytics: boolean; settings: boolean;
};

type Role = {
  id: string;
  name: string;
  description: string;
  users: number;
  color: string;
  permissions: Permission;
};

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  lastLogin: string;
  status: string;
};

const EMPTY_ROLES: Role[] = [];
const EMPTY_ADMIN_USERS: AdminUser[] = [];

const permissionLabels = [
  { key: "view",      label: "View Data"          },
  { key: "edit",      label: "Edit Records"        },
  { key: "approve",   label: "Approve/Reject"      },
  { key: "suspend",   label: "Suspend Users"       },
  { key: "broadcast", label: "Broadcast Messages"  },
  { key: "analytics", label: "Analytics Access"    },
  { key: "settings",  label: "System Settings"     },
];

export function RolesPage() {
  const [activeView, setActiveView] = useState<"roles" | "users">("roles");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = EMPTY_ADMIN_USERS.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Super Admin":      return { bg: "bg-[#E8F5E9]", text: "text-[#1B5E20]"  };
      case "Operations Admin": return { bg: "bg-blue-50",   text: "text-blue-700"   };
      case "Content Admin":    return { bg: "bg-amber-50",  text: "text-amber-700"  };
      case "Monitoring Admin": return { bg: "bg-purple-50", text: "text-purple-700" };
      default:                 return { bg: "bg-gray-100",  text: "text-gray-600"   };
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1a2e]">Roles & Permissions</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage admin roles and access control</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#1B5E20] text-white rounded-xl text-sm font-medium hover:bg-[#2E7D32] transition-colors">
          <Plus className="w-4 h-4" /> Add Admin User
        </button>
      </div>

      <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1 w-fit">
        <button onClick={() => setActiveView("roles")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeView === "roles" ? "bg-[#1B5E20] text-white" : "hover:bg-gray-100"}`}>
          <span className={`flex items-center gap-2 ${activeView === "roles" ? "text-white" : "text-gray-600"}`}>
            <Shield className="w-4 h-4" /> Roles
          </span>
        </button>
        <button onClick={() => setActiveView("users")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeView === "users" ? "bg-[#1B5E20] text-white" : "hover:bg-gray-100"}`}>
          <span className={`flex items-center gap-2 ${activeView === "users" ? "text-white" : "text-gray-600"}`}>
            <Users className="w-4 h-4" /> Admin Users
          </span>
        </button>
      </div>

      {activeView === "roles" ? (
        <>
          {EMPTY_ROLES.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 py-20 text-center">
              <Shield className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <p className="text-sm text-gray-400">No roles configured yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EMPTY_ROLES.map(role => (
                <div key={role.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${role.color}15` }}>
                        <Shield className="w-5 h-5" style={{ color: role.color }} />
                      </div>
                      <div>
                        <h3 className="text-gray-800 font-semibold">{role.name}</h3>
                        <p className="text-xs text-gray-500">{role.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setSelectedRole(role)} className="p-1.5 rounded-lg hover:bg-gray-100"><Eye  className="w-4 h-4 text-gray-400" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-gray-100"><Edit className="w-4 h-4 text-gray-400" /></button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-sm text-gray-500">{role.users} users assigned</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {permissionLabels.map(perm => {
                      const hasPermission = role.permissions[perm.key as keyof Permission];
                      return (
                        <span key={perm.key} className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                          hasPermission ? "bg-[#E8F5E9] text-[#1B5E20]" : "bg-gray-100 text-gray-500"
                        }`}>
                          {hasPermission ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                          {perm.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-200">
              <h3 className="text-gray-800 font-semibold">Permission Matrix</h3>
              <p className="text-sm text-gray-500">Overview of role permissions across the platform</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-5 py-3 text-[11px] text-gray-500 font-semibold">PERMISSION</th>
                    {EMPTY_ROLES.map(r => (
                      <th key={r.id} className="text-center px-5 py-3 text-[11px] text-gray-500 font-semibold">{r.name.toUpperCase()}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {permissionLabels.map(perm => (
                    <tr key={perm.key} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                      <td className="px-5 py-3 text-sm text-gray-700 font-medium">{perm.label}</td>
                      {EMPTY_ROLES.map(role => {
                        const has = role.permissions[perm.key as keyof Permission];
                        return (
                          <td key={role.id} className="text-center px-5 py-3">
                            {has
                              ? <CheckCircle className="w-4 h-4 text-[#4CAF50] mx-auto" />
                              : <XCircle    className="w-4 h-4 text-gray-300 mx-auto"   />}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <>
  
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[240px]">
                <Search className="absolute left-3 top-1/2 text-gray-400 -translate-y-1/2 w-4 h-4" />
                <input type="text" placeholder="Search admin users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-300 border-none" />
              </div>
              <select className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm border-none">
                <option>All Roles</option>
                {EMPTY_ROLES.map(r => <option key={r.id}>{r.name}</option>)}
              </select>
            </div>
          </div>


          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    {["ADMIN", "ROLE", "LAST LOGIN", "STATUS", "ACTIONS"].map((h, i) => (
                      <th key={h} className={`px-5 py-3 text-[11px] text-gray-500 font-semibold ${i === 4 ? "text-right" : "text-left"}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-14 text-sm text-gray-400">No admin users found.</td>
                    </tr>
                  ) : filteredUsers.map(user => {
                    const roleStyle = getRoleColor(user.role);
                    return (
                      <tr key={user.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50/50">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#1B5E20] flex items-center justify-center text-white text-xs font-semibold">
                              {user.name.split(" ").map(n => n[0]).join("")}
                            </div>
                            <div>
                              <p className="text-sm text-gray-800 font-medium">{user.name}</p>
                              <p className="text-[11px] text-gray-500">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${roleStyle.bg} ${roleStyle.text}`}>{user.role}</span>
                        </td>
                        <td className="px-5 py-3.5 text-sm text-gray-600">{user.lastLogin}</td>
                        <td className="px-5 py-3.5">
                          <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                            user.status === "Active" ? "bg-[#E8F5E9] text-[#1B5E20]" : "bg-gray-100 text-gray-500"
                          }`}>{user.status}</span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button className="p-1.5 rounded-lg hover:bg-gray-100"><Edit className="w-4 h-4 text-gray-400" /></button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-t border-gray-200">
              <p className="text-sm text-gray-500">Showing {filteredUsers.length} admin users</p>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronLeft  className="w-4 h-4 text-gray-500" /></button>
                <button className="w-8 h-8 rounded-lg bg-[#1B5E20] text-white text-sm">1</button>
                <button className="p-1.5 rounded-lg hover:bg-gray-100"><ChevronRight className="w-4 h-4 text-gray-500" /></button>
              </div>
            </div>
          </div>
        </>
      )}

    
      {selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setSelectedRole(null)}>
          <div className="bg-white rounded-2xl w-full max-w-[520px] mx-4 max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-gray-200">
              <h3 className="text-gray-800 font-semibold">Role Details</h3>
              <button onClick={() => setSelectedRole(null)} className="p-1 rounded-lg hover:bg-gray-100"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${selectedRole.color}15` }}>
                  <Shield className="w-6 h-6" style={{ color: selectedRole.color }} />
                </div>
                <div>
                  <p className="text-gray-800 font-semibold">{selectedRole.name}</p>
                  <p className="text-sm text-gray-500">{selectedRole.description}</p>
                </div>
              </div>
              <div>
                <h4 className="text-sm text-gray-700 font-semibold mb-3">Permissions</h4>
                <div className="space-y-2">
                  {permissionLabels.map(perm => {
                    const has = selectedRole.permissions[perm.key as keyof Permission];
                    return (
                      <div key={perm.key} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <span className="text-sm text-gray-700 font-medium">{perm.label}</span>
                        {has ? (
                          <span className="flex items-center gap-1.5 text-xs text-[#1B5E20] font-medium"><CheckCircle className="w-4 h-4" /> Granted</span>
                        ) : (
                          <span className="flex items-center gap-1.5 text-xs text-gray-400 font-medium"><XCircle className="w-4 h-4" /> Denied</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>
                <h4 className="text-sm text-gray-700 font-semibold mb-2">Assigned Users ({selectedRole.users})</h4>
                {EMPTY_ADMIN_USERS.filter(u => u.role === selectedRole.name).length === 0 ? (
                  <p className="text-xs text-gray-400">No users assigned to this role.</p>
                ) : (
                  <div className="space-y-2">
                    {EMPTY_ADMIN_USERS.filter(u => u.role === selectedRole.name).map(user => (
                      <div key={user.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                        <div className="w-7 h-7 rounded-full bg-[#1B5E20] flex items-center justify-center text-white text-[11px] font-semibold">
                          {user.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm text-gray-800 font-medium">{user.name}</p>
                          <p className="text-[11px] text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 p-5 border-t border-gray-200">
              <button className="px-4 py-2 bg-blue-50 text-blue-700 rounded-xl text-sm font-medium">Edit Permissions</button>
              <button onClick={() => setSelectedRole(null)} className="px-4 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium ml-auto">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}