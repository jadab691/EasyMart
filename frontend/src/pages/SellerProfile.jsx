import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Store,
  User,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Package,
  ShoppingBag,
  Star,
  LogOut,
  Edit3,
  CheckCircle2,
  AlertCircle,
  Save,
  X,
  Building,
  CreditCard,
} from "lucide-react";
import { authApi, getAuthSession, clearAuthSession } from "../utils/api";

export default function SellerProfile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [seller, setSeller] = useState(() => {
    const { user } = getAuthSession("seller");
    if (user) {
      const displayName = user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Seller";
      return {
        name: displayName,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        storeName: user.storeName || "My Store",
        email: user.email || "seller@example.com",
        phone: user.phone || "+880 1XXXXXXXXX",
        storeDescription: user.storeDescription || "Quality products directly from our verified store.",
        storeAddress: typeof user.storeAddress === "string" ? user.storeAddress : (user.storeAddress?.street || "Add store address"),
        isVerified: user.isVerified || false,
        rating: user.rating || 5.0,
        totalProducts: user.totalProducts || 0,
        totalOrders: user.totalOrders || 0,
      };
    }
    return {
      name: "Seller Partner",
      firstName: "Seller",
      lastName: "Partner",
      storeName: "My Store",
      email: "seller@example.com",
      phone: "+880 1XXXXXXXXX",
      storeDescription: "Quality products directly from our store.",
      storeAddress: "Add store address",
      isVerified: false,
      rating: 5.0,
      totalProducts: 0,
      totalOrders: 0,
    };
  });

  const [editForm, setEditForm] = useState(seller);

  // Fetch real profile from backend on mount
  useEffect(() => {
    async function loadProfile() {
      try {
        const { token } = getAuthSession("seller");
        if (!token) {
          setLoading(false);
          return;
        }

        const res = await authApi.getProfile("seller");
        if (res.success && (res.user || res.seller)) {
          const u = res.user || res.seller;
          const fullName = u.name || `${u.firstName || ""} ${u.lastName || ""}`.trim();
          const loaded = {
            name: fullName || "Seller Partner",
            firstName: u.firstName || "",
            lastName: u.lastName || "",
            storeName: u.storeName || "My Store",
            email: u.email || "",
            phone: u.phone || "",
            storeDescription: u.storeDescription || "Quality products directly from our verified store.",
            storeAddress: typeof u.storeAddress === "string" ? u.storeAddress : (u.storeAddress?.street || "Add store address"),
            isVerified: !!u.isVerified,
            rating: u.rating || 5.0,
            totalProducts: u.totalProducts || 0,
            totalOrders: u.totalOrders || 0,
          };
          setSeller(loaded);
          setEditForm(loaded);
        }
      } catch (err) {
        console.warn("Could not load seller profile:", err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, []);

  const handleLogout = () => {
    clearAuthSession("seller");
    navigate("/seller-login");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaveLoading(true);
    setMessage("");

    try {
      const parts = (editForm.name || "").trim().split(/\s+/);
      const firstName = parts[0] || editForm.firstName;
      const lastName = parts.slice(1).join(" ") || editForm.lastName || parts[0];

      const res = await authApi.updateProfile("seller", {
        firstName,
        lastName,
        phone: editForm.phone,
        storeDescription: editForm.storeDescription,
        storeAddress: { street: editForm.storeAddress },
      });

      if (res.success) {
        const updated = {
          ...seller,
          ...editForm,
          name: `${firstName} ${lastName}`.trim(),
        };
        setSeller(updated);
        setShowEdit(false);
        setMessage("Profile updated successfully!");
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
              Seller Portal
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
          {/* Banner Graphic */}
          <div className="relative h-36 bg-gradient-to-r from-[#1F1A1B] via-[#2A3B4C] to-[#6086EC] p-6">
            <div className="flex justify-between items-start">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#B0FF94]">
                Verified Seller Profile
              </span>
              <button
                onClick={() => {
                  setEditForm(seller);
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
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-[#B0FF94] shadow-md text-3xl font-black text-[#1F1A1B]">
                  <Store size={44} />
                </div>
                <div className="mb-1">
                  <div className="flex items-center gap-2">
                    {/* SELLER NAME PROMINENTLY DISPLAYED */}
                    <h1 className="text-2xl sm:text-3xl font-black text-[#1F1A1B]">
                      {seller.name}
                    </h1>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#B0FF94]/30 px-2.5 py-0.5 text-xs font-bold text-green-800">
                      <CheckCircle2 size={12} />
                      Active Seller
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#6086EC] mt-0.5">
                    Store: {seller.storeName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail size={16} />
                <span>{seller.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Store Rating</span>
              <Star size={18} className="text-yellow-400 fill-yellow-400" />
            </div>
            <p className="mt-2 text-2xl font-black text-[#1F1A1B]">
              {seller.rating} / 5.0
            </p>
            <p className="text-xs text-gray-400 mt-1">Excellent seller rating</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Products</span>
              <Package size={18} className="text-[#6086EC]" />
            </div>
            <p className="mt-2 text-2xl font-black text-[#1F1A1B]">
              {seller.totalProducts}
            </p>
            <p className="text-xs text-gray-400 mt-1">Active items in catalog</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
              <ShoppingBag size={18} className="text-[#B0FF94]" />
            </div>
            <p className="mt-2 text-2xl font-black text-[#1F1A1B]">
              {seller.totalOrders}
            </p>
            <p className="text-xs text-gray-400 mt-1">Fulfilled customer orders</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs font-bold uppercase tracking-wider">Verification</span>
              <ShieldCheck size={18} className="text-green-500" />
            </div>
            <p className="mt-2 text-2xl font-black text-[#1F1A1B]">
              {seller.isVerified ? "Verified" : "Pending"}
            </p>
            <p className="text-xs text-gray-400 mt-1">Status on EasyMart</p>
          </div>
        </div>

        {/* Detailed Information */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Personal Account Information */}
          <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-lg font-black text-[#1F1A1B] flex items-center gap-2">
                <User size={20} className="text-[#6086EC]" />
                Seller Account Information
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Owner Full Name</span>
                <p className="mt-1 text-base font-bold text-[#1F1A1B]">{seller.name}</p>
              </div>

              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Registered Email</span>
                <p className="mt-1 text-base font-bold text-[#1F1A1B]">{seller.email}</p>
              </div>

              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Phone Number</span>
                <p className="mt-1 text-base font-bold text-[#1F1A1B]">{seller.phone || "Not set"}</p>
              </div>
            </div>
          </div>

          {/* Store Details */}
          <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-lg font-black text-[#1F1A1B] flex items-center gap-2">
                <Store size={20} className="text-[#B0FF94]" />
                Storefront Details
              </h2>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Store Brand Name</span>
                <p className="mt-1 text-base font-bold text-[#1F1A1B]">{seller.storeName}</p>
              </div>

              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Store Description</span>
                <p className="mt-1 text-sm text-gray-700 leading-relaxed">{seller.storeDescription}</p>
              </div>

              <div className="rounded-2xl bg-[#F8F9FB] p-4">
                <span className="text-xs font-bold uppercase text-gray-400">Store / Pickup Address</span>
                <p className="mt-1 text-base font-bold text-[#1F1A1B]">{seller.storeAddress}</p>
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
                Edit Seller Profile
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
                  Store Description
                </label>
                <textarea
                  rows={3}
                  value={editForm.storeDescription}
                  onChange={(e) =>
                    setEditForm({ ...editForm, storeDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#6086EC]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
                  Store Address
                </label>
                <input
                  type="text"
                  value={editForm.storeAddress}
                  onChange={(e) =>
                    setEditForm({ ...editForm, storeAddress: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#6086EC]"
                />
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
