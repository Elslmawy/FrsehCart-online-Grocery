"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import toast from "react-hot-toast";
import { Loader2, Lock, Mail } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const { login } = useAuth();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setErrorMessage(null);
      try {
        const response = await api.post("/auth/signin", values);
        if (response.data?.message === "success") {
          login(response.data.token, response.data.user);
          toast.success(`Welcome back, ${response.data.user?.name || "User"}!`);
          router.push(callbackUrl);
        }
      } catch (err: unknown) {
        const error = err as {
          response?: { data?: { message?: string } };
        };
        const msg =
          error?.response?.data?.message || "Invalid credentials. Please try again.";
        setErrorMessage(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
          Login Now
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Welcome back! Please enter your details.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm text-center">
          {errorMessage}
        </div>
      )}

      <form onSubmit={formik.handleSubmit} className="space-y-5">
        {/* Email field */}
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

        {/* Password field */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700"
            >
              Password
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-[#0aad0a] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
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

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 py-3 px-4 rounded-lg bg-[#0aad0a] hover:bg-[#088c08] active:bg-[#077007] text-white font-semibold text-sm transition shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>

      {/* Footer link */}
      <p className="text-center text-sm text-gray-600 mt-6">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#0aad0a] hover:underline"
        >
          Register now
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <Suspense fallback={<LoadingSpinner text="Loading login form..." />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}
