import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  User,
  Lock,
  Bell,
  Moon,
  Globe,
  ShieldCheck,
  ChevronRight,
  Save,
} from "lucide-react";

function CustomerSettings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">
      <Navbar />

      {/* Header */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B0FF94]">
              <User size={27} />
            </div>

            <div>
              <h1 className="text-3xl font-black sm:text-4xl">
                Settings
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Manage your account and preferences
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-5xl px-6 py-10">

        {/* Profile Card */}
        <section className="mb-6 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6086EC]/10 text-[#6086EC]">
                <User size={20} />
              </div>

              <div>
                <h2 className="font-bold">Personal Information</h2>
                <p className="text-xs text-gray-500">
                  Update your account information
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 p-6 sm:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#6086EC] focus:bg-white focus:ring-4 focus:ring-[#6086EC]/10"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Phone Number
              </label>

              <input
                type="text"
                placeholder="017XXXXXXXX"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#6086EC] focus:bg-white focus:ring-4 focus:ring-[#6086EC]/10"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold">
                Email Address
              </label>

              <input
                type="email"
                placeholder="example@email.com"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[#6086EC] focus:bg-white focus:ring-4 focus:ring-[#6086EC]/10"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                onClick={() => alert("Profile updated successfully!")}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#6086EC]"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>

          </div>
        </section>


        {/* Security */}
        <section className="mb-6 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F49CBB]/20 text-[#1F1A1B]">
                <Lock size={20} />
              </div>

              <div>
                <h2 className="font-bold">Security</h2>
                <p className="text-xs text-gray-500">
                  Keep your account secure
                </p>
              </div>
            </div>
          </div>

          <div className="p-6">

            <div className="grid gap-4 sm:grid-cols-3">

              <input
                type="password"
                placeholder="Current password"
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#6086EC]"
              />

              <input
                type="password"
                placeholder="New password"
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#6086EC]"
              />

              <input
                type="password"
                placeholder="Confirm password"
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-[#6086EC]"
              />

            </div>

            <button
              onClick={() => alert("Password updated successfully!")}
              className="mt-5 rounded-xl border border-gray-300 px-5 py-3 text-sm font-bold transition hover:border-[#6086EC] hover:bg-[#6086EC]/10"
            >
              Update Password
            </button>

          </div>
        </section>


        {/* Preferences */}
        <section className="mb-6 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B0FF94]">
                <Globe size={20} />
              </div>

              <div>
                <h2 className="font-bold">Preferences</h2>
                <p className="text-xs text-gray-500">
                  Customize your EasyMart experience
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100">

            {/* Notifications */}
            <div className="flex items-center justify-between gap-5 px-6 py-5">

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
                  <Bell size={19} />
                </div>

                <div>
                  <p className="font-semibold">
                    Notifications
                  </p>

                  <p className="text-sm text-gray-500">
                    Receive order and promotional updates
                  </p>
                </div>
              </div>

              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative h-7 w-14 shrink-0 rounded-full transition ${
                  notifications
                    ? "bg-[#6086EC]"
                    : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                    notifications
                      ? "left-8"
                      : "left-1"
                  }`}
                />
              </button>

            </div>


            {/* Dark Mode */}
            <div className="flex items-center justify-between gap-5 px-6 py-5">

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
                  <Moon size={19} />
                </div>

                <div>
                  <p className="font-semibold">
                    Dark Mode
                  </p>

                  <p className="text-sm text-gray-500">
                    Change the appearance of EasyMart
                  </p>
                </div>
              </div>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`relative h-7 w-14 shrink-0 rounded-full transition ${
                  darkMode
                    ? "bg-[#6086EC]"
                    : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                    darkMode
                      ? "left-8"
                      : "left-1"
                  }`}
                />
              </button>

            </div>


            {/* Language */}
            <div className="flex items-center justify-between gap-5 px-6 py-5">

              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100">
                  <Globe size={19} />
                </div>

                <div>
                  <p className="font-semibold">
                    Language
                  </p>

                  <p className="text-sm text-gray-500">
                    Choose your preferred language
                  </p>
                </div>
              </div>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-semibold outline-none focus:border-[#6086EC]"
              >
                <option>English</option>
                <option>বাংলা</option>
              </select>

            </div>

          </div>
        </section>


        {/* Privacy & Account */}
        <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6086EC]/10 text-[#6086EC]">
                <ShieldCheck size={20} />
              </div>

              <div>
                <h2 className="font-bold">
                  Privacy & Account
                </h2>

                <p className="text-xs text-gray-500">
                  Manage your privacy and account options
                </p>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100">

            <button className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-gray-50">

              <div>
                <p className="font-semibold">
                  Privacy Policy
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Learn how your information is handled
                </p>
              </div>

              <ChevronRight size={20} className="text-gray-400" />

            </button>


            <button className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-gray-50">

              <div>
                <p className="font-semibold">
                  Terms & Conditions
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Review EasyMart's terms and conditions
                </p>
              </div>

              <ChevronRight size={20} className="text-gray-400" />

            </button>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

export default CustomerSettings;