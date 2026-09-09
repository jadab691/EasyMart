import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  ShieldAlert,
  User,
} from "lucide-react";
import { authApi } from "../utils/api";

function SuperAdminSignup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    masterKey: "",
    password: "",
    confirmPassword: "",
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
    setSuccess("");

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.masterKey.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      const res = await authApi.signup("superadmin", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        masterKey: formData.masterKey.trim(),
        password: formData.password,
      });

      if (res.success) {
        setSuccess("Super Admin account created successfully! Redirecting...");
        setTimeout(() => {
          navigate("/super-admin-profile");
        }, 1000);
      } else {
        setError(res.message || "Failed to create Super Admin account.");
      }
    } catch (err) {
      setError(err.message || "Failed to register. Please verify your master authorization key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">

      <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-4 py-10 sm:px-6 lg:max-w-4xl">

        <div className="w-full">

          <div className="mb-8 flex items-center justify-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#B0FF94] text-2xl font-extrabold">
              E
            </div>

            <span className="text-2xl font-extrabold">
              Easy<span className="text-[#6086EC]">Mart</span>
            </span>

          </div>

          <div className="rounded-[30px] border border-gray-100 bg-white p-7 shadow-[0_25px_70px_rgba(31,26,27,0.08)] sm:p-9">

            <div className="text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50">
                <ShieldAlert
                  size={26}
                  className="text-red-500"
                />
              </div>

              <p className="mt-5 text-sm font-bold uppercase tracking-[0.18em] text-[#6086EC]">
                Restricted Registration
              </p>

              <h1 className="mt-2 text-3xl font-extrabold sm:text-[32px]">
                Create Super Admin
              </h1>

              <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-gray-500">
                This account has platform-level permissions.
                Only authorized users should register.
              </p>

            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm text-center">
                {error}
              </div>
            )}

            {success && (
              <div className="mt-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm text-center">
                {success}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >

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
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Super Admin full name"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                  />

                </div>

              </div>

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
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="superadmin@example.com"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                  />

                </div>

              </div>

              <div>

                <label className="mb-2 block text-sm font-bold">
                  Super Admin Master Key
                </label>

                <div className="relative">

                  <KeyRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="password"
                    name="masterKey"
                    value={formData.masterKey}
                    onChange={handleChange}
                    placeholder="Enter master authorization key"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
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
                    placeholder="Create password"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-12 text-sm outline-none placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>

                </div>

              </div>

              <div>

                <label className="mb-2 block text-sm font-bold">
                  Confirm Password
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-12 text-sm outline-none placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              <div className="rounded-2xl bg-red-50 p-4 text-sm leading-6 text-red-700">
                Only authorized personnel should create a Super Admin account.
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] font-bold text-white transition hover:bg-[#6086EC] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Super Admin..." : "Create Super Admin Account"}
                <ArrowRight size={18} />
              </button>

            </form>

            <div className="mt-7 border-t border-gray-100 pt-6 text-center">

              <p className="text-sm text-gray-500">
                Already have a Super Admin account?{" "}
                <Link
                  to="/super-admin/super-admin-login"
                  className="font-bold text-[#6086EC] hover:underline"
                >
                  Sign In
                </Link>
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default SuperAdminSignup;