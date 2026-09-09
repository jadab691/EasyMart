import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldAlert,
  User,
  Mail,
  Phone,
  ShieldCheck,
  KeyRound,
  LogOut,
  Edit3,
  CheckCircle2,
  Lock,
  Cpu,
  Database,
  Save,
  X,
  Server,
} from "lucide-react";
import { authApi, getAuthSession, clearAuthSession } from "../utils/api";

export default function SuperAdminProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [superAdmin, setSuperAdmin] = useState(() => {
    const { user } = getAuthSession("superadmin");
    if (user) {
      const displayName = user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Super Administrator";
      return {
        name: displayName,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "superadmin@example.com",
        phone: user.phone || "+880 1XXXXXXXXX",
        role: user.role || "SUPER_ADMIN",
        permissions: user.permissions || [
          "manage_all_admins",
          "manage_users",
          "manage_sellers",
          "view_analytics",
          "system_settings",
        ],
        isActive: user.isActive !== undefined ? user.isActive : true,
      };
    }
    return {
      name: "Master Super Admin",
      firstName: "Master",
      lastName: "Super Admin",
      email: "superadmin@example.com",
      phone: "+880 1XXXXXXXXX",
      role: "SUPER_ADMIN",
      permissions: [
        "manage_all_admins",
        "manage_users",
        "manage_sellers",
        "view_analytics",
        "system_settings",
      ],
      isActive: true,
    };
  });

  const [editForm, setEditForm] = useState(superAdmin);

  // Fetch real super admin profile from backend on mount
  useEffect(() => {
    async function loadSuperAdminProfile() {
      try {
        const { token } = getAuthSession("superadmin");
        if (!token) {
          setLoading(false);
          return;
        }

        const res = await authApi.getProfile("superadmin");
        if (res.success && (res.user || res.superAdmin)) {
          const u = res.user || res.superAdmin;
          const fullName = u.name || `${u.firstName || ""} ${u.lastName || ""}`.trim();
          const loaded = {
            name: fullName || "Super Administrator",
            firstName: u.firstName || "",
            lastName: u.lastName || "",
            email: u.email || "",
            phone: u.phone || "",
            role: u.role || "SUPER_ADMIN",
            permissions: u.permissions || [
              "manage_all_admins",
              "manage_users",
              "manage_sellers",
              "view_analytics",
              "system_settings",
            ],
            isActive: u.isActive !== undefined ? u.isActive : true,
          };
          setSuperAdmin(loaded);
          setEditForm(loaded);
        }
      } catch (err) {
        console.warn("Could not load super admin profile:", err.message);
      } finally {
        setLoading(false);
      }
    }

    loadSuperAdminProfile();
  }, []);

  const handleLogout = () => {
    clearAuthSession("superadmin");
    navigate("/super-admin-login");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    setMessage("");

    try {
      const parts = (editForm.name || "").trim().split(/\s+/);
      const firstName = parts[0] || editForm.firstName;
      const lastName = parts.slice(1).join(" ") || editForm.lastName || parts[0];

      const res = await authApi.updateProfile("superadmin", {
        firstName,
        lastName,
        phone: editForm.phone,
        role: editForm.role,
      });

      if (res.success) {
        const updated = {
          ...superAdmin,
          ...editForm,
          name: `${firstName} ${lastName}`.trim(),
        };
        setSuperAdmin(updated);
        setShowEdit(false);
        setMessage("Super Admin profile updated successfully!");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (err) {
      setMessage("Error updating profile: " + err.message);
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0E0E10] text-[#EAEAEA]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#141416]/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link to="/customer-home" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B0FF94] text-xl font-extrabold text-[#1F1A1B]">
                E
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Easy<span className="text-[#6086EC]">Mart</span>
              </span>
            </Link>
            <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-bold text-red-400">
              Super Admin Control
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/customer-home"
              className="text-sm font-semibold text-gray-400 hover:text-white"
            >
              Public Store
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-400 transition hover:bg-red-500 hover:text-white"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {message && (
          <div className="mb-6 rounded-2xl bg-green-500/20 border border-green-500/30 p-4 text-green-300 text-sm font-semibold text-center">
            {message}
          </div>
        )}

        {/* Profile Banner */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#16161A] shadow-xl">
          <div className="relative h-36 bg-gradient-to-r from-red-950 via-[#1C1F26] to-[#1F2937] p-6">
            <div className="flex justify-between items-start">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#B0FF94]">
                Root Platform Control System
              </span>
              <button
                onClick={() => {
                  setEditForm(superAdmin);
                  setShowEdit(true);
                }}
                className="flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <Edit3 size={14} />
                Edit Profile
              </button>
            </div>
          </div>

          {/* Profile Header Bar */}
          <div className="px-6 pb-6 pt-0 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12">
              <div className="flex items-end gap-4">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-[#16161A] bg-red-600 shadow-xl text-3xl font-black text-white">
                  <ShieldAlert size={44} />
                </div>
                <div className="mb-1">
                  <div className="flex items-center gap-2">
                    {/* SUPER ADMIN NAME DISPLAYED PROMINENTLY */}
                    <h1 className="text-2xl sm:text-3xl font-black text-white">
                      {superAdmin.name}
                    </h1>
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-500/20 border border-red-500/30 px-2.5 py-0.5 text-xs font-bold text-red-400">
                      <CheckCircle2 size={12} />
                      Super Authority
                    </span>
                  </div>
                  <p className="text-sm font-bold text-gray-400 mt-0.5">
                    Platform Role: <span className="text-[#B0FF94] font-mono">{superAdmin.role}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Mail size={16} />
                <span>{superAdmin.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-[#16161A] p-5">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Authority</span>
              <KeyRound size={18} className="text-red-400" />
            </div>
            <p className="mt-2 text-xl font-black text-white">Master Root</p>
            <p className="text-xs text-gray-500 mt-1">Unrestricted Platform Scope</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#16161A] p-5">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Database</span>
              <Database size={18} className="text-[#B0FF94]" />
            </div>
            <p className="mt-2 text-xl font-black text-white">EasyMart Atlas</p>
            <p className="text-xs text-gray-500 mt-1">Live Multi-Replica Connected</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#16161A] p-5">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">System State</span>
              <Server size={18} className="text-green-400" />
            </div>
            <p className="mt-2 text-xl font-black text-green-400">Healthy (200 OK)</p>
            <p className="text-xs text-gray-500 mt-1">All modules functioning</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#16161A] p-5">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Privileges</span>
              <ShieldCheck size={18} className="text-[#6086EC]" />
            </div>
            <p className="mt-2 text-xl font-black text-white">
              {superAdmin.permissions?.length || 5} Core Roles
            </p>
            <p className="text-xs text-gray-500 mt-1">Direct system override</p>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Identity Info */}
          <div className="rounded-3xl border border-white/10 bg-[#16161A] p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <User size={20} className="text-[#B0FF94]" />
                Super Admin Identity
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-[#1C1D22] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Full Name</span>
                <p className="mt-1 text-base font-bold text-white">{superAdmin.name}</p>
              </div>

              <div className="rounded-2xl bg-[#1C1D22] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Official Email</span>
                <p className="mt-1 text-base font-bold text-white">{superAdmin.email}</p>
              </div>

              <div className="rounded-2xl bg-[#1C1D22] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Direct Contact Phone</span>
                <p className="mt-1 text-base font-bold text-white">{superAdmin.phone || "Not configured"}</p>
              </div>
            </div>
          </div>

          {/* Root Privileges */}
          <div className="rounded-3xl border border-white/10 bg-[#16161A] p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <Lock size={20} className="text-red-400" />
                Root Platform Privileges
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-[#1C1D22] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">System Role Token</span>
                <p className="mt-1 text-base font-bold text-[#B0FF94] font-mono">{superAdmin.role}</p>
              </div>

              <div className="rounded-2xl bg-[#1C1D22] p-4">
                <span className="text-xs font-bold uppercase text-gray-400 block mb-2">
                  Enabled Permissions
                </span>
                <div className="flex flex-wrap gap-2">
                  {superAdmin.permissions?.map((perm, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-bold text-red-300 font-mono"
                    >
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Edit Profile Modal */}
      {showEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#16161A] p-7 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h3 className="text-xl font-extrabold text-white">
                Edit Super Admin Profile
              </h3>
              <button
                onClick={() => setShowEdit(false)}
                className="rounded-full p-2 text-gray-400 hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                  required
                  className="w-full rounded-xl border border-white/10 bg-[#1C1D22] px-4 py-2.5 text-sm text-white outline-none focus:border-[#6086EC]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) =>
                    setEditForm({ ...editForm, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#1C1D22] px-4 py-2.5 text-sm text-white outline-none focus:border-[#6086EC]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-bold text-gray-400 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
                >
                  <Save size={16} />
                  {saveLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
