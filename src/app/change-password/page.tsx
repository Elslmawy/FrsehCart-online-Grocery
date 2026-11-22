"use client";

import React, { useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { Loader2, Lock, ShieldCheck, User } from "lucide-react";

export default function ChangePasswordPage() {
  const { user, updateUser, login } = useAuth();
  const [loadingPassword, setLoadingPassword] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(false);

  // Formik for Change Password
  const passwordFormik = useFormik({
    initialValues: {
      currentPassword: "",
      password: "",
      rePassword: "",
    },
    validationSchema: Yup.object({
      currentPassword: Yup.string().required("Current password is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("New password is required"),
      rePassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm new password is required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      setLoadingPassword(true);
      try {
        const response = await api.put("/users/changeMyPassword", values);
        if (response.data?.token) {
          login(response.data.token);
        }
        toast.success("Password changed successfully!");
        resetForm();
      } catch (err: unknown) {
        const error = err as {
          response?: { data?: { message?: string } };
        };
        toast.error(
          error?.response?.data?.message || "Failed to change password"
        );
      } finally {
        setLoadingPassword(false);
      }
    },
  });

  // Formik for Update Profile (updateMe)
  const profileFormik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: user?.name || "",
      email: user?.email || "",
      phone: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().min(3).required("Name is required"),
      email: Yup.string().email().required("Email is required"),
      phone: Yup.string().matches(
        /^01[0125][0-9]{8}$/,
        "Valid Egyptian phone required (e.g. 01012345678)"
      ),
    }),
    onSubmit: async (values) => {
      setLoadingProfile(true);
      try {
        const response = await api.put("/users/updateMe", {
          name: values.name,
          email: values.email,
          phone: values.phone,
        });
        if (response.data?.user) {
          updateUser(response.data.user);
          toast.success("Profile updated successfully!");
        }
      } catch (err: unknown) {
        const error = err as {
          response?: { data?: { message?: string } };
        };
        toast.error(
          error?.response?.data?.message || "Failed to update profile"
        );
      } finally {
        setLoadingProfile(false);
      }
    },
  });

  return (
    <ProtectedRoute>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
          <p className="text-gray-500 mt-1">
            Manage your password and profile credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Change Password Card */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0aad0a] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Change Password
                </h2>
                <p className="text-xs text-gray-500">
                  Ensure your account uses a secure password.
                </p>
              </div>
            </div>

            <form onSubmit={passwordFormik.handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Current Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    {...passwordFormik.getFieldProps("currentPassword")}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-300 focus:border-[#0aad0a] focus:outline-hidden"
                  />
                </div>
                {passwordFormik.touched.currentPassword &&
                  passwordFormik.errors.currentPassword && (
                    <p className="text-xs text-red-500 mt-1">
                      {passwordFormik.errors.currentPassword}
                    </p>
                  )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    {...passwordFormik.getFieldProps("password")}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-300 focus:border-[#0aad0a] focus:outline-hidden"
                  />
                </div>
                {passwordFormik.touched.password &&
                  passwordFormik.errors.password && (
                    <p className="text-xs text-red-500 mt-1">
                      {passwordFormik.errors.password}
                    </p>
                  )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    {...passwordFormik.getFieldProps("rePassword")}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-300 focus:border-[#0aad0a] focus:outline-hidden"
                  />
                </div>
                {passwordFormik.touched.rePassword &&
                  passwordFormik.errors.rePassword && (
                    <p className="text-xs text-red-500 mt-1">
                      {passwordFormik.errors.rePassword}
                    </p>
                  )}
              </div>

              <button
                type="submit"
                disabled={loadingPassword}
                className="w-full mt-2 py-2.5 px-4 bg-[#0aad0a] hover:bg-[#088c08] text-white rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {loadingPassword ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Updating Password...</span>
                  </>
                ) : (
                  <span>Update Password</span>
                )}
              </button>
            </form>
          </div>

          {/* Update Profile Card */}
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Profile Information
                </h2>
                <p className="text-xs text-gray-500">
                  Update your display name, email, or phone.
                </p>
              </div>
            </div>

            <form onSubmit={profileFormik.handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  {...profileFormik.getFieldProps("name")}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-300 focus:border-[#0aad0a] focus:outline-hidden"
                />
                {profileFormik.touched.name && profileFormik.errors.name && (
                  <p className="text-xs text-red-500 mt-1">
                    {profileFormik.errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  {...profileFormik.getFieldProps("email")}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-300 focus:border-[#0aad0a] focus:outline-hidden"
                />
                {profileFormik.touched.email && profileFormik.errors.email && (
                  <p className="text-xs text-red-500 mt-1">
                    {profileFormik.errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  {...profileFormik.getFieldProps("phone")}
                  placeholder="01012345678"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-300 focus:border-[#0aad0a] focus:outline-hidden"
                />
                {profileFormik.touched.phone && profileFormik.errors.phone && (
                  <p className="text-xs text-red-500 mt-1">
                    {profileFormik.errors.phone}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loadingProfile}
                className="w-full mt-2 py-2.5 px-4 bg-gray-900 hover:bg-black text-white rounded-lg text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {loadingProfile ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving Profile...</span>
                  </>
                ) : (
                  <span>Save Profile Changes</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
