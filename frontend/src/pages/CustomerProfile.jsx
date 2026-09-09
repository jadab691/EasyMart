import { useState, useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit3,
  Package,
  Heart,
  ShoppingCart,
  Settings,
  LogOut,
  ShieldCheck,
  ChevronRight,
  Camera,
  CheckCircle2,
  X,
  Save,
  Image as ImageIcon,
} from "lucide-react";

import { CartContext } from "../Context/CartContext";
import { WishlistContext } from "../Context/WishlistContext";
import { authApi, getAuthSession, clearAuthSession } from "../utils/api";

export default function CustomerProfile() {
  const navigate = useNavigate();

  const { cartCount } = useContext(CartContext);
  const { wishlistCount } = useContext(WishlistContext);

  const [showEdit, setShowEdit] = useState(false);
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState(() => {
    const { user } = getAuthSession("customer");
    const savedProfile = localStorage.getItem("easymart-profile");
    const parsedSaved = savedProfile ? JSON.parse(savedProfile) : null;

    if (user) {
      const displayName = user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Customer";
      return {
        name: displayName,
        email: user.email || "customer@example.com",
        phone: user.phone || "+880 1XXXXXXXXX",
        address: typeof user.address === "string" ? user.address : (user.address?.street || "Add your address"),
        image: user.profileImage || "",
      };
    }

    return parsedSaved || {
      name: "Customer",
      email: "customer@example.com",
      phone: "+880 1XXXXXXXXX",
      address: "Add your address",
      image: "",
    };
  });

  const [editData, setEditData] = useState(profile);

  // Fetch fresh profile from backend on mount
  useEffect(() => {
    async function loadCustomerProfile() {
      try {
        const { token } = getAuthSession("customer");
        if (!token) {
          setLoading(false);
          return;
        }

        const res = await authApi.getProfile("customer");
        if (res.success && (res.user || res.customer)) {
          const u = res.user || res.customer;
          const fullName = u.name || `${u.firstName || ""} ${u.lastName || ""}`.trim();
          const updated = {
            name: fullName || "Customer",
            email: u.email || "",
            phone: u.phone || "+880 1XXXXXXXXX",
            address: typeof u.address === "string" ? u.address : (u.address?.street || "Add your address"),
            image: u.profileImage || "",
          };
          setProfile(updated);
          setEditData(updated);
        }
      } catch (err) {
        console.warn("Could not fetch profile from backend:", err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCustomerProfile();
  }, []);

  const openEdit = () => {
    setEditData(profile);
    setShowEdit(true);
  };

  /* ==============================
     PROFILE IMAGE
  ============================== */

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setEditData((previous) => ({
        ...previous,
        image: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setEditData((previous) => ({
      ...previous,
      image: "",
    }));
  };

  /* ==============================
     SAVE PROFILE
  ============================== */

  const handleSave = async () => {
    setProfile(editData);

    localStorage.setItem(
      "easymart-profile",
      JSON.stringify(editData)
    );

    // Also persist to backend if logged in
    try {
      const parts = (editData.name || "").trim().split(/\s+/);
      const firstName = parts[0] || "";
      const lastName = parts.slice(1).join(" ") || parts[0] || "";

      await authApi.updateProfile("customer", {
        firstName,
        lastName,
        phone: editData.phone,
        address: editData.address,
        profileImage: editData.image,
      });
    } catch (err) {
      console.warn("Could not update backend profile:", err.message);
    }

    setShowEdit(false);
  };

  /* ==============================
     LOGOUT
  ============================== */

  const handleLogout = () => {
    clearAuthSession("customer");
    navigate("/customer-login");
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">

      {/* Navbar */}
      <Navbar />


      {/* ==============================
          PAGE HEADER
      ============================== */}

      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6086EC]">
                Account
              </p>

              <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">
                My Profile
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Manage your account, preferences and activity
              </p>

            </div>


            <div className="hidden items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-600 sm:flex">

              <ShieldCheck
                size={17}
                className="text-[#6086EC]"
              />

              Secure Account

            </div>

          </div>

        </div>
      </section>


      {/* ==============================
          MAIN CONTENT
      ============================== */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">


          {/* =====================================
              LEFT PROFILE CARD
          ====================================== */}

          <aside>

            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

              {/* Cover */}
              <div className="relative h-28 bg-gradient-to-br from-[#B0FF94] via-[#C7FFB5] to-[#6086EC]">

                <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/20 blur-xl" />

                <div className="absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-white/20 blur-xl" />

              </div>


              {/* Profile Content */}
              <div className="relative px-6 pb-6">

                {/* Profile Picture */}
                <div className="-mt-12 flex justify-center">

                  <div className="relative">

                    <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-[#B0FF94] shadow-lg">

                      {profile.image ? (
                        <img
                          src={profile.image}
                          alt="Profile"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <User
                          size={46}
                          strokeWidth={2}
                          className="text-[#1F1A1B]"
                        />
                      )}

                    </div>


                    {/* Camera */}
                    <button
                      onClick={openEdit}
                      className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#1F1A1B] text-white shadow-md transition hover:bg-[#6086EC]"
                      title="Change Profile Picture"
                    >
                      <Camera size={14} />
                    </button>

                  </div>

                </div>


                {/* Name */}
                <div className="mt-4 text-center">

                  <h2 className="text-2xl font-black">
                    {profile.name}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    EasyMart Customer
                  </p>

                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#B0FF94]/30 px-3 py-1 text-xs font-bold">

                    <CheckCircle2 size={13} />

                    Active Account

                  </div>

                </div>


                {/* Profile Completion */}
                <div className="mt-6 rounded-2xl bg-[#F8F9FB] p-4">

                  <div className="flex items-center justify-between">

                    <span className="text-xs font-bold text-gray-500">
                      Profile Completion
                    </span>

                    <span className="text-xs font-black text-[#6086EC]">
                      {profile.address !== "Add your address" ? "100%" : "75%"}
                    </span>

                  </div>


                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">

                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#B0FF94] to-[#6086EC]"
                      style={{
                        width:
                          profile.address !== "Add your address"
                            ? "100%"
                            : "75%",
                      }}
                    />

                  </div>


                  <p className="mt-2 text-[11px] text-gray-400">

                    {profile.address !== "Add your address"
                      ? "Your profile is complete."
                      : "Add your address to complete your profile."}

                  </p>

                </div>


                {/* Edit Profile */}
                <button
                  onClick={openEdit}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#6086EC]"
                >

                  <Edit3 size={16} />

                  Edit Profile

                </button>


                {/* Quick Navigation */}
                <div className="mt-6 border-t border-gray-200 pt-5">

                  <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    Quick Navigation
                  </p>


                  {/* Orders */}
                  <Link
                    to="/customer-orders"
                    className="group flex items-center justify-between rounded-xl px-3 py-3 transition hover:bg-gray-50"
                  >

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6086EC]/10 text-[#6086EC]">
                        <Package size={18} />
                      </div>

                      <span className="text-sm font-semibold">
                        My Orders
                      </span>

                    </div>

                    <ChevronRight
                      size={16}
                      className="text-gray-400 transition group-hover:translate-x-1"
                    />

                  </Link>


                  {/* Wishlist */}
                  <Link
                    to="/customer-wishlist"
                    className="group flex items-center justify-between rounded-xl px-3 py-3 transition hover:bg-gray-50"
                  >

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F49CBB]/15 text-[#F49CBB]">
                        <Heart size={18} />
                      </div>

                      <span className="text-sm font-semibold">
                        My Wishlist
                      </span>

                    </div>

                    <ChevronRight
                      size={16}
                      className="text-gray-400 transition group-hover:translate-x-1"
                    />

                  </Link>


                  {/* Cart */}
                  <Link
                    to="/cart"
                    className="group flex items-center justify-between rounded-xl px-3 py-3 transition hover:bg-gray-50"
                  >

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#45DBEF]/10 text-[#2498A8]">
                        <ShoppingCart size={18} />
                      </div>

                      <span className="text-sm font-semibold">
                        My Cart
                      </span>

                    </div>

                    <ChevronRight
                      size={16}
                      className="text-gray-400 transition group-hover:translate-x-1"
                    />

                  </Link>


                  {/* Settings */}
                  <Link
                    to="/customer-settings"
                    className="group flex items-center justify-between rounded-xl px-3 py-3 transition hover:bg-gray-50"
                  >

                    <div className="flex items-center gap-3">

                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
                        <Settings size={18} />
                      </div>

                      <span className="text-sm font-semibold">
                        Settings
                      </span>

                    </div>

                    <ChevronRight
                      size={16}
                      className="text-gray-400 transition group-hover:translate-x-1"
                    />

                  </Link>

                </div>

              </div>

            </div>

          </aside>


          {/* =====================================
              RIGHT CONTENT
          ====================================== */}

          <div className="space-y-6">


            {/* Personal Information */}
            <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

              <div className="flex items-center justify-between border-b border-gray-200 pb-5">

                <div>

                  <p className="text-xs font-bold uppercase tracking-wider text-[#6086EC]">
                    Account Details
                  </p>

                  <h2 className="mt-1 text-xl font-black">
                    Personal Information
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Your personal account information
                  </p>

                </div>


                <button
                  onClick={openEdit}
                  className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-bold transition hover:border-[#6086EC] hover:bg-[#6086EC]/10"
                >

                  <Edit3 size={16} />

                  <span className="hidden sm:inline">
                    Edit
                  </span>

                </button>

              </div>


              {/* Information */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">


                {/* Name */}
                <div className="rounded-2xl border border-gray-100 bg-[#F8F9FB] p-4 transition hover:-translate-y-0.5 hover:shadow-sm">

                  <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B0FF94]">
                      <User size={19} />
                    </div>

                    <div className="min-w-0">

                      <p className="text-xs font-semibold text-gray-400">
                        Full Name
                      </p>

                      <p className="mt-1 truncate text-sm font-bold">
                        {profile.name}
                      </p>

                    </div>

                  </div>

                </div>


                {/* Email */}
                <div className="rounded-2xl border border-gray-100 bg-[#F8F9FB] p-4 transition hover:-translate-y-0.5 hover:shadow-sm">

                  <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F49CBB]/20">
                      <Mail size={19} />
                    </div>

                    <div className="min-w-0">

                      <p className="text-xs font-semibold text-gray-400">
                        Email Address
                      </p>

                      <p className="mt-1 truncate text-sm font-bold">
                        {profile.email}
                      </p>

                    </div>

                  </div>

                </div>


                {/* Phone */}
                <div className="rounded-2xl border border-gray-100 bg-[#F8F9FB] p-4 transition hover:-translate-y-0.5 hover:shadow-sm">

                  <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6086EC]/15">
                      <Phone size={19} />
                    </div>

                    <div>

                      <p className="text-xs font-semibold text-gray-400">
                        Phone Number
                      </p>

                      <p className="mt-1 text-sm font-bold">
                        {profile.phone}
                      </p>

                    </div>

                  </div>

                </div>


                {/* Address */}
                <div className="rounded-2xl border border-gray-100 bg-[#F8F9FB] p-4 transition hover:-translate-y-0.5 hover:shadow-sm">

                  <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B0FF94]">
                      <MapPin size={19} />
                    </div>

                    <div className="min-w-0">

                      <p className="text-xs font-semibold text-gray-400">
                        Address
                      </p>

                      <p className="mt-1 truncate text-sm font-bold">
                        {profile.address}
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </section>


            {/* Account Overview */}
            <section>

              <div className="mb-4">

                <p className="text-xs font-bold uppercase tracking-wider text-[#6086EC]">
                  Activity
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Account Overview
                </h2>

              </div>


              <div className="grid gap-4 sm:grid-cols-3">


                {/* Orders */}
                <Link
                  to="/customer-orders"
                  className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#6086EC]/5 transition group-hover:scale-150" />

                  <div className="relative">

                    <div className="flex items-center justify-between">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6086EC]/10 text-[#6086EC]">
                        <Package size={22} />
                      </div>

                      <ChevronRight
                        size={18}
                        className="text-gray-400 transition group-hover:translate-x-1"
                      />

                    </div>

                    <p className="mt-5 text-3xl font-black">
                      0
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-500">
                      Total Orders
                    </p>

                  </div>

                </Link>


                {/* Wishlist */}
                <Link
                  to="/customer-wishlist"
                  className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#F49CBB]/5 transition group-hover:scale-150" />

                  <div className="relative">

                    <div className="flex items-center justify-between">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F49CBB]/15 text-[#F49CBB]">
                        <Heart size={22} />
                      </div>

                      <ChevronRight
                        size={18}
                        className="text-gray-400 transition group-hover:translate-x-1"
                      />

                    </div>

                    <p className="mt-5 text-3xl font-black">
                      {wishlistCount}
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-500">
                      Wishlist Items
                    </p>

                  </div>

                </Link>


                {/* Cart */}
                <Link
                  to="/cart"
                  className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >

                  <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#45DBEF]/5 transition group-hover:scale-150" />

                  <div className="relative">

                    <div className="flex items-center justify-between">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#45DBEF]/10 text-[#2498A8]">
                        <ShoppingCart size={22} />
                      </div>

                      <ChevronRight
                        size={18}
                        className="text-gray-400 transition group-hover:translate-x-1"
                      />

                    </div>

                    <p className="mt-5 text-3xl font-black">
                      {cartCount}
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-500">
                      Cart Items
                    </p>

                  </div>

                </Link>

              </div>

            </section>


            {/* Security */}
            <section className="overflow-hidden rounded-3xl border border-[#B0FF94]/40 bg-gradient-to-r from-[#F4FFF0] to-white p-6">

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-start gap-4">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#B0FF94]">
                    <ShieldCheck size={23} />
                  </div>

                  <div>

                    <h3 className="font-black">
                      Your account is protected
                    </h3>

                    <p className="mt-1 max-w-xl text-sm leading-6 text-gray-500">
                      Keep your account information updated and use a strong
                      password to maintain account security.
                    </p>

                  </div>

                </div>


                <Link
                  to="/customer-settings"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#6086EC]"
                >

                  Security Settings

                  <ChevronRight size={16} />

                </Link>

              </div>

            </section>


            {/* Logout */}
            <section className="rounded-3xl border border-red-100 bg-white p-4 shadow-sm">

              <button
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-3.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
              >

                <LogOut size={18} />

                Logout

              </button>

            </section>

          </div>

        </div>

      </main>


      {/* Footer */}
      <Footer />


      {/* =====================================
          EDIT PROFILE MODAL
      ====================================== */}

      {showEdit && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm"
          onClick={() => setShowEdit(false)}
        >

          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >


            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5">

              <div>

                <p className="text-xs font-bold uppercase tracking-wider text-[#6086EC]">
                  Account
                </p>

                <h2 className="mt-1 text-xl font-black">
                  Edit Profile
                </h2>

              </div>


              <button
                onClick={() => setShowEdit(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-gray-200"
              >
                <X size={18} />
              </button>

            </div>


            {/* Modal Body */}
            <div className="space-y-5 p-6">


              {/* ============================
                  PROFILE IMAGE UPLOAD
              ============================= */}

              <div className="rounded-2xl border border-gray-200 bg-[#F8F9FB] p-5">

                <div className="flex flex-col items-center">

                  {/* Preview */}
                  <div className="relative">

                    <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-[#B0FF94] shadow-md">

                      {editData.image ? (
                        <img
                          src={editData.image}
                          alt="Profile Preview"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <User
                          size={52}
                          className="text-[#1F1A1B]"
                        />
                      )}

                    </div>


                    {/* Camera */}
                    <label
                      htmlFor="profile-image"
                      className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#1F1A1B] text-white shadow-md transition hover:bg-[#6086EC]"
                    >

                      <Camera size={16} />

                    </label>


                    <input
                      id="profile-image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />

                  </div>


                  <h3 className="mt-4 text-sm font-black">
                    Profile Picture
                  </h3>

                  <p className="mt-1 text-center text-xs text-gray-500">
                    JPG, PNG or WEBP • Maximum 2MB
                  </p>


                  {/* Upload / Remove */}
                  <div className="mt-4 flex gap-2">

                    <label
                      htmlFor="profile-image"
                      className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#1F1A1B] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#6086EC]"
                    >

                      <ImageIcon size={15} />

                      Choose Image

                    </label>


                    {editData.image && (
                      <button
                        onClick={removeImage}
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-100"
                      >
                        Remove
                      </button>
                    )}

                  </div>

                </div>

              </div>


              {/* Name */}
              <div>

                <label className="mb-2 block text-sm font-bold">
                  Full Name
                </label>

                <div className="relative">

                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        name: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm font-medium outline-none transition focus:border-[#6086EC] focus:bg-white"
                  />

                </div>

              </div>


              {/* Email */}
              <div>

                <label className="mb-2 block text-sm font-bold">
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        email: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm font-medium outline-none transition focus:border-[#6086EC] focus:bg-white"
                  />

                </div>

              </div>


              {/* Phone */}
              <div>

                <label className="mb-2 block text-sm font-bold">
                  Phone Number
                </label>

                <div className="relative">

                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="text"
                    value={editData.phone}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        phone: e.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm font-medium outline-none transition focus:border-[#6086EC] focus:bg-white"
                  />

                </div>

              </div>


              {/* Address */}
              <div>

                <label className="mb-2 block text-sm font-bold">
                  Address
                </label>

                <div className="relative">

                  <MapPin
                    size={18}
                    className="absolute left-4 top-3.5 text-gray-400"
                  />

                  <textarea
                    rows="3"
                    value={editData.address}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        address: e.target.value,
                      })
                    }
                    className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm font-medium outline-none transition focus:border-[#6086EC] focus:bg-white"
                  />

                </div>

              </div>

            </div>


            {/* Modal Footer */}
            <div className="sticky bottom-0 flex gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4">

              <button
                onClick={() => setShowEdit(false)}
                className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </button>


              <button
                onClick={handleSave}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#6086EC]"
              >

                <Save size={17} />

                Save Changes

              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}