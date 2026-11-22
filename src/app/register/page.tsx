"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import toast from "react-hot-toast";
import { Loader2, User, Mail, Lock, Phone } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const phoneRegExp = /^01[0125][0-9]{8}$/;

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    validationSchema: Yup.object({
      name: Yup.string()
        .min(3, "Name must be at least 3 characters")
        .max(30, "Name must be at most 30 characters")
        .required("Name is required"),
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      phone: Yup.string()
        .matches(
          phoneRegExp,
          "Please enter a valid Egyptian phone number (e.g., 01012345678)"
        )
        .required("Phone number is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
      rePassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm password is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setErrorMessage(null);
      try {
        const response = await api.post("/auth/signup", values);
        if (response.data?.message === "success") {
          login(response.data.token, response.data.user);
          toast.success("Account created successfully!");
          router.push("/");
        }
      } catch (err: unknown) {
        const error = err as {
          response?: { data?: { message?: string } };
        };
        const msg =
          error?.response?.data?.message ||
          "Registration failed. Please check your data.";
        setErrorMessage(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
            Register Now
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Create an account to start shopping on FreshCart.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm text-center">
            {errorMessage}
          </div>
        )}

        <form onSubmit={formik.handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              Full Name
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <User className="w-5 h-5" />
              </div>
              <input
                id="name"
                type="text"
                {...formik.getFieldProps("name")}
                placeholder="John Doe"
                className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm focus:outline-hidden transition ${
                  formik.touched.name && formik.errors.name
                    ? "border-red-400 focus:border-red-500 bg-red-50/20"
                    : "border-gray-300 focus:border-[#0aad0a]"
                }`}
              />
            </div>
            {formik.touched.name && formik.errors.name && (
              <p className="mt-1 text-xs text-red-500 font-medium">
                {formik.errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Mail className="w-5 h-5" />
              </div>
              <input
                id="email"
                type="email"
                {...formik.getFieldProps("email")}
                placeholder="name@example.com"
                className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm focus:outline-hidden transition ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-400 focus:border-red-500 bg-red-50/20"
                    : "border-gray-300 focus:border-[#0aad0a]"
                }`}
              />
            </div>
            {formik.touched.email && formik.errors.email && (
              <p className="mt-1 text-xs text-red-500 font-medium">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              Phone Number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Phone className="w-5 h-5" />
              </div>
              <input
                id="phone"
                type="tel"
                {...formik.getFieldProps("phone")}
                placeholder="01012345678"
                className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm focus:outline-hidden transition ${
                  formik.touched.phone && formik.errors.phone
                    ? "border-red-400 focus:border-red-500 bg-red-50/20"
                    : "border-gray-300 focus:border-[#0aad0a]"
                }`}
              />
            </div>
            {formik.touched.phone && formik.errors.phone && (
              <p className="mt-1 text-xs text-red-500 font-medium">
                {formik.errors.phone}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Lock className="w-5 h-5" />
              </div>
              <input
                id="password"
                type="password"
                {...formik.getFieldProps("password")}
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm focus:outline-hidden transition ${
                  formik.touched.password && formik.errors.password
                    ? "border-red-400 focus:border-red-500 bg-red-50/20"
                    : "border-gray-300 focus:border-[#0aad0a]"
                }`}
              />
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="mt-1 text-xs text-red-500 font-medium">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* RePassword */}
          <div>
            <label
              htmlFor="rePassword"
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <Lock className="w-5 h-5" />
              </div>
              <input
                id="rePassword"
                type="password"
                {...formik.getFieldProps("rePassword")}
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm focus:outline-hidden transition ${
                  formik.touched.rePassword && formik.errors.rePassword
                    ? "border-red-400 focus:border-red-500 bg-red-50/20"
                    : "border-gray-300 focus:border-[#0aad0a]"
                }`}
              />
            </div>
            {formik.touched.rePassword && formik.errors.rePassword && (
              <p className="mt-1 text-xs text-red-500 font-medium">
                {formik.errors.rePassword}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 py-3 px-4 rounded-lg bg-[#0aad0a] hover:bg-[#088c08] active:bg-[#077007] text-white font-semibold text-sm transition shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Creating Account...</span>
              </>
            ) : (
              <span>Register Now</span>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[#0aad0a] hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
