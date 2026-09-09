import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  User,
  Mail,
  Phone,
  Building,
  KeyRound,
  LogOut,
  Edit3,
  CheckCircle2,
  Lock,
  Layers,
  Save,
  X,
  Activity,
} from "lucide-react";
import { authApi, getAuthSession, clearAuthSession } from "../utils/api";

export default function AdminProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [admin, setAdmin] = useState(() => {
    const { user } = getAuthSession("admin");
    if (user) {
      const displayName = user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Administrator";
      return {
        name: displayName,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "admin@example.com",
        phone: user.phone || "+880 1XXXXXXXXX",
        department: user.department || "Operations",
        permissions: user.permissions || ["view_dashboard", "manage_orders"],
        isActive: user.isActive !== undefined ? user.isActive : true,
      };
    }
    return {
      name: "EasyMart Administrator",
      firstName: "EasyMart",
      lastName: "Administrator",
      email: "admin@example.com",
      phone: "+880 1XXXXXXXXX",
      department: "Operations",
      permissions: ["view_dashboard", "manage_orders"],
      isActive: true,
    };
  });

  const [editForm, setEditForm] = useState(admin);

  // Fetch real admin profile from backend on mount
  useEffect(() => {
    async function loadAdminProfile() {
      try {
        const { token } = getAuthSession("admin");
        if (!token) {
          setLoading(false);
          return;
        }

        const res = await authApi.getProfile("admin");
        if (res.success && (res.user || res.admin)) {
          const u = res.user || res.admin;
          const fullName = u.name || `${u.firstName || ""} ${u.lastName || ""}`.trim();
          const loaded = {
            name: fullName || "Administrator",
            firstName: u.firstName || "",
            lastName: u.lastName || "",
            email: u.email || "",
            phone: u.phone || "",
            department: u.department || "Operations",
            permissions: u.permissions || ["view_dashboard", "manage_orders"],
            isActive: u.isActive !== undefined ? u.isActive : true,
          };
          setAdmin(loaded);
          setEditForm(loaded);
        }
      } catch (err) {
        console.warn("Could not load admin profile:", err.message);
      } finally {
        setLoading(false);
      }
    }

    loadAdminProfile();
  }, []);

  const handleLogout = () => {
    clearAuthSession("admin");
    navigate("/admin-login");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    setMessage("");

    try {
      const parts = (editForm.name || "").trim().split(/\s+/);
      const firstName = parts[0] || editForm.firstName;
      const lastName = parts.slice(1).join(" ") || editForm.lastName || parts[0];

      const res = await authApi.updateProfile("admin", {
        firstName,
        lastName,
        phone: editForm.phone,
        department: editForm.department,
      });

      if (res.success) {
        const updated = {
          ...admin,
          ...editForm,
          name: `${firstName} ${lastName}`.trim(),
        };
        setAdmin(updated);
        setShowEdit(false);
        setMessage("Admin profile updated successfully!");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (err) {
      setMessage("Error updating profile: " + err.message);
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link to="/customer-home" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B0FF94] text-xl font-extrabold text-[#1F1A1B]">
                E
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-[#1F1A1B]">
                Easy<span className="text-[#6086EC]">Mart</span>
              </span>
            </Link>
            <span className="rounded-full bg-[#1F1A1B] px-3 py-1 text-xs font-bold text-white">
              Admin Portal
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/customer-home"
              className="text-sm font-semibold text-gray-500 hover:text-[#1F1A1B]"
            >
              Customer Store
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-full border border-gray-200 px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-50"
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
          <div className="mb-6 rounded-2xl bg-green-100 border border-green-200 p-4 text-green-800 text-sm font-semibold text-center">
            {message}
          </div>
        )}

        {/* Profile Banner */}
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
          <div className="relative h-36 bg-gradient-to-r from-[#1F1A1B] via-[#1E293B] to-[#6086EC] p-6">
            <div className="flex justify-between items-start">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#B0FF94]">
                Administration Control Center
              </span>
              <button
                onClick={() => {
                  setEditForm(admin);
                  setShowEdit(true);
                }}
                className="flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white/30"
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
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-[#6086EC] shadow-md text-3xl font-black text-white">
                  <ShieldCheck size={44} />
                </div>
                <div className="mb-1">
                  <div className="flex items-center gap-2">
                    {/* ADMIN NAME DISPLAYED PROMINENTLY */}
                    <h1 className="text-2xl sm:text-3xl font-black text-[#1F1A1B]">
                      {admin.name}
                    </h1>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#B0FF94]/30 px-2.5 py-0.5 text-xs font-bold text-green-800">
                      <CheckCircle2 size={12} />
                      Authorized Admin
                    </span>
                  </div>
                  <p className="text-sm font-bold text-gray-500 mt-0.5">
                    Department: <span className="text-[#6086EC]">{admin.department}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail size={16} />
                <span>{admin.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Access Level</span>
              <KeyRound size={18} className="text-[#6086EC]" />
            </div>
            <p className="mt-2 text-xl font-black text-[#1F1A1B]">Staff Admin</p>
            <p className="text-xs text-gray-400 mt-1">Standard Administration</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Department</span>
              <Building size={18} className="text-[#B0FF94]" />
            </div>
            <p className="mt-2 text-xl font-black text-[#1F1A1B]">{admin.department}</p>
            <p className="text-xs text-gray-400 mt-1">Operational Unit</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Status</span>
              <Activity size={18} className="text-green-500" />
            </div>
            <p className="mt-2 text-xl font-black text-[#1F1A1B]">
              {admin.isActive ? "Active" : "Inactive"}
            </p>
            <p className="text-xs text-gray-400 mt-1">Account is in good standing</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Permissions</span>
              <Layers size={18} className="text-[#6086EC]" />
            </div>
            <p className="mt-2 text-xl font-black text-[#1F1A1B]">
              {admin.permissions?.length || 2} Active
            </p>
            <p className="text-xs text-gray-400 mt-1">Granted system roles</p>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Admin Details */}
          <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-lg font-black text-[#1F1A1B] flex items-center gap-2">
                <User size={20} className="text-[#6086EC]" />
                Personal Profile Details
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Full Name</span>
                <p className="mt-1 text-base font-bold text-[#1F1A1B]">{admin.name}</p>
              </div>

              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Admin Email</span>
                <p className="mt-1 text-base font-bold text-[#1F1A1B]">{admin.email}</p>
              </div>

              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Phone Number</span>
                <p className="mt-1 text-base font-bold text-[#1F1A1B]">{admin.phone || "Not set"}</p>
              </div>
            </div>
          </div>

          {/* Permissions & Security */}
          <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-lg font-black text-[#1F1A1B] flex items-center gap-2">
                <Lock size={20} className="text-[#6086EC]" />
                Assigned Privileges
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Department</span>
                <p className="mt-1 text-base font-bold text-[#1F1A1B]">{admin.department}</p>
              </div>

              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400 block mb-2">
                  System Permissions
                </span>
                <div className="flex flex-wrap gap-2">
                  {admin.permissions?.map((perm, idx) => (
                    <span
                      key={idx}
                      className="rounded-full bg-[#6086EC]/10 px-3 py-1 text-xs font-bold text-[#6086EC]"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-xl font-extrabold text-[#1F1A1B]">
                Edit Administrator Profile
              </h3>
              <button
                onClick={() => setShowEdit(false)}
                className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#6086EC]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={editForm.phone}
                  onChange={(e) =>
                    setEditForm({ ...editForm, phone: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#6086EC]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
                  Department
                </label>
                <select
                  value={editForm.department}
                  onChange={(e) =>
                    setEditForm({ ...editForm, department: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#6086EC] bg-white"
                >
                  <option value="Support">Support</option>
                  <option value="Sales">Sales</option>
                  <option value="Inventory">Inventory</option>
                  <option value="Billing">Billing</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowEdit(false)}
                  className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="flex items-center gap-2 rounded-xl bg-[#1F1A1B] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#6086EC] disabled:opacity-50"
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
