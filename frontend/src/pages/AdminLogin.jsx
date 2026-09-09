import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { authApi } from "../utils/api";

function AdminLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError("");

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please fill in both email and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await authApi.login("admin", {
        email: formData.email.trim(),
        password: formData.password,
      });

      if (res.success) {
        navigate("/admin-profile");
      } else {
        setError(res.message || "Invalid admin email or password.");
      }
    } catch (err) {
      setError(err.message || "Login failed. Please check your admin credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">
      <div className="grid min-h-screen lg:grid-cols-2">

        <div className="hidden bg-[#1F1A1B] px-10 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-14 2xl:px-16">

          <div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B0FF94] text-2xl font-extrabold text-[#1F1A1B]">
                E
              </div>

              <span className="text-2xl font-extrabold">
                Easy<span className="text-[#6086EC]">Mart</span>
              </span>
            </div>

            <div className="mt-20 max-w-xl">

              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#6086EC]">
                Admin Portal
              </p>

              <h1 className="mt-4 text-4xl font-extrabold leading-tight xl:text-5xl">
                Keep EasyMart
                <span className="text-[#B0FF94]">
                  {" "}running smoothly.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-gray-300">
                Manage users, sellers, products, orders, categories,
                coupons and platform operations from the admin portal.
              </p>

            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <ShieldCheck
                  size={21}
                  className="text-[#B0FF94]"
                />

                <p className="mt-3 font-bold">
                  Secure Access
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  Protected administration.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <KeyRound
                  size={21}
                  className="text-[#6086EC]"
                />

                <p className="mt-3 font-bold">
                  Admin Controls
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  Centralized management.
                </p>
              </div>

            </div>

          </div>

          <p className="text-sm text-gray-500">
            © 2026 EasyMart. Admin Portal.
          </p>

        </div>

        <div className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10">

          <div className="w-full max-w-md">

            <div className="mb-8 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#B0FF94] text-xl font-extrabold">
                E
              </div>

              <span className="text-2xl font-extrabold">
                Easy<span className="text-[#6086EC]">Mart</span>
              </span>
            </div>

            <div className="rounded-[30px] border border-gray-100 bg-white p-7 shadow-[0_25px_70px_rgba(31,26,27,0.08)] sm:p-9">

              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#6086EC]">
                Admin Account
              </p>

              <h2 className="mt-2 text-3xl font-extrabold sm:text-[32px]">
                Admin Sign In
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Access the EasyMart administration portal.
              </p>

              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm text-center">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">

                <div>

                  <label className="mb-2 block text-sm font-bold">
                    Admin Email
                  </label>

                  <div className="relative">

                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="admin@example.com"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm text-[#1F1A1B] outline-none placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                    />

                  </div>

                </div>

                <div>

                  <label className="mb-2 block text-sm font-bold">
                    Password
                  </label>

                  <div className="relative">

                    <LockKeyhole
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-12 text-sm text-[#1F1A1B] outline-none placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>

                  </div>

                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] font-bold text-white transition hover:bg-[#6086EC] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Signing in..." : "Admin Sign In"}
                  <ArrowRight size={18} />
                </button>

              </form>

              <div className="mt-7 border-t border-gray-100 pt-6 text-center">

                <p className="text-sm text-gray-500">
                  Need an admin account?{" "}
                  <Link
                    to="/admin/admin-signup"
                    className="font-bold text-[#6086EC] hover:underline"
                  >
                    Register
                  </Link>
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AdminLogin;