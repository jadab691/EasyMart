import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit,
  Package,
  Heart,
  ShoppingCart,
  Settings,
  LogOut,
} from "lucide-react";

export default function CustomerProfile() {
  return (
    <div className="min-h-screen bg-[#F8F9FB]">

      {/* Page Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-[#1F1A1B]">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your account information and preferences
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <div className="grid gap-6 lg:grid-cols-3">

          {/* Profile Card */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            <div className="flex flex-col items-center text-center">

              {/* Profile Icon */}
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#B0FF94]">
                <User
                  size={48}
                  strokeWidth={2}
                  className="text-[#1F1A1B]"
                />
              </div>

              <h2 className="mt-5 text-2xl font-extrabold text-[#1F1A1B]">
                Customer
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                EasyMart Customer
              </p>

              <button
                className="mt-5 flex items-center gap-2 rounded-xl bg-[#1F1A1B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6086EC]"
              >
                <Edit size={17} />
                Edit Profile
              </button>

            </div>

            {/* Quick Links */}
            <div className="mt-8 space-y-2 border-t border-gray-200 pt-5">

              <Link
                to="/customer-orders"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#1F1A1B] transition hover:bg-gray-100"
              >
                <Package size={19} />
                My Orders
              </Link>

              <Link
                to="/customer-wishlist"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#1F1A1B] transition hover:bg-gray-100"
              >
                <Heart size={19} />
                My Wishlist
              </Link>

              <Link
                to="/customer-cart"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#1F1A1B] transition hover:bg-gray-100"
              >
                <ShoppingCart size={19} />
                My Cart
              </Link>

              <Link
                to="/customer-settings"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#1F1A1B] transition hover:bg-gray-100"
              >
                <Settings size={19} />
                Settings
              </Link>

            </div>

          </div>

          {/* Profile Information */}
          <div className="lg:col-span-2">

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

              <div className="flex items-center justify-between border-b border-gray-200 pb-5">
                <div>
                  <h2 className="text-xl font-extrabold text-[#1F1A1B]">
                    Personal Information
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Your personal account details
                  </p>
                </div>

                <button className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-[#1F1A1B] transition hover:border-[#6086EC] hover:bg-[#6086EC]/10">
                  <Edit size={16} />
                  Edit
                </button>
              </div>

              {/* Information Grid */}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">

                {/* Name */}
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B0FF94]">
                      <User size={19} />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-400">
                        Full Name
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#1F1A1B]">
                        Customer
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F49CBB]/30">
                      <Mail size={19} />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-400">
                        Email Address
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#1F1A1B]">
                        customer@example.com
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#6086EC]/20">
                      <Phone size={19} />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-400">
                        Phone Number
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#1F1A1B]">
                        +880 1XXXXXXXXX
                      </p>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#B0FF94]">
                      <MapPin size={19} />
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-400">
                        Address
                      </p>

                      <p className="mt-1 text-sm font-bold text-[#1F1A1B]">
                        Add your address
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Account Overview */}
            <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

              <h2 className="text-xl font-extrabold text-[#1F1A1B]">
                Account Overview
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">

                <Link
                  to="/customer-orders"
                  className="rounded-xl border border-gray-200 p-5 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <Package
                    size={24}
                    className="text-[#6086EC]"
                  />

                  <p className="mt-3 text-2xl font-extrabold text-[#1F1A1B]">
                    0
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Total Orders
                  </p>
                </Link>

                <Link
                  to="/customer-wishlist"
                  className="rounded-xl border border-gray-200 p-5 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <Heart
                    size={24}
                    className="text-[#F49CBB]"
                  />

                  <p className="mt-3 text-2xl font-extrabold text-[#1F1A1B]">
                    0
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Wishlist Items
                  </p>
                </Link>

                <Link
                  to="/customer-cart"
                  className="rounded-xl border border-gray-200 p-5 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <ShoppingCart
                    size={24}
                    className="text-[#6086EC]"
                  />

                  <p className="mt-3 text-2xl font-extrabold text-[#1F1A1B]">
                    0
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Cart Items
                  </p>
                </Link>

              </div>

            </div>

            {/* Logout */}
            <div className="mt-6 rounded-2xl border border-red-100 bg-white p-6 shadow-sm">

              <button
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
              >
                <LogOut size={18} />
                Logout
              </button>

            </div>

          </div>

        </div>

      </main>
    </div>
  );
}