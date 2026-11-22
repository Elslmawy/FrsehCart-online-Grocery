"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { Loader2, Mail, KeyRound, Lock, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { login } = useAuth();
  // Step 1: Request Code | Step 2: Verify Code | Step 3: Reset Password
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Formik for Step 1: Send Code
  const emailFormik = useFormik({
    initialValues: { email: "" },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const response = await api.post("/auth/forgotPasswords", {
          email: values.email,
        });
        if (
          response.data?.statusMsg === "success" ||
          response.data?.message
        ) {
          setUserEmail(values.email);
          toast.success("Verification code sent to your email!");
          setStep(2);
        }
      } catch (err: unknown) {
        const error = err as {
          response?: { data?: { message?: string } };
        };
        const msg =
          error?.response?.data?.message || "Failed to send reset code.";
        setErrorMsg(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    },
  });

  // Formik for Step 2: Verify Code
  const codeFormik = useFormik({
    initialValues: { resetCode: "" },
    validationSchema: Yup.object({
      resetCode: Yup.string()
        .required("Reset code is required")
        .min(4, "Reset code must be at least 4 characters"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const response = await api.post("/auth/verifyResetCode", {
          resetCode: values.resetCode.trim(),
        });
        if (response.data?.status === "Success") {
          toast.success("Code verified successfully!");
          setStep(3);
        }
      } catch (err: unknown) {
        const error = err as {
          response?: { data?: { message?: string } };
        };
        const msg =
          error?.response?.data?.message || "Invalid or expired reset code.";
        setErrorMsg(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    },
  });

  // Formik for Step 3: Reset Password
  const resetFormik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      newPassword: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("New password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword")], "Passwords must match")
        .required("Confirm new password is required"),
    }),
    onSubmit: async (values) => {
      setLoading(true);
      setErrorMsg(null);
      try {
        const response = await api.put("/auth/resetPassword", {
          email: userEmail,
          newPassword: values.newPassword,
        });
        if (response.data?.token) {
          login(response.data.token);
          toast.success("Password reset successfully! Logged in.");
          router.push("/");
        } else {
          toast.success("Password reset successfully! Please sign in.");
          router.push("/login");
        }
      } catch (err: unknown) {
        const error = err as {
          response?: { data?: { message?: string } };
        };
        const msg =
          error?.response?.data?.message || "Failed to reset password.";
        setErrorMsg(msg);
        toast.error(msg);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        {/* Step indicator */}
        <div className="flex items-center justify-center gap-2 mb-6 text-xs font-semibold text-gray-500">
          <span
            className={`px-3 py-1 rounded-full ${
              step >= 1 ? "bg-emerald-100 text-[#0aad0a]" : "bg-gray-100"
            }`}
          >
            1. Email
          </span>
          <span>→</span>
          <span
            className={`px-3 py-1 rounded-full ${
              step >= 2 ? "bg-emerald-100 text-[#0aad0a]" : "bg-gray-100"
            }`}
          >
            2. Verify
          </span>
          <span>→</span>
          <span
            className={`px-3 py-1 rounded-full ${
              step >= 3 ? "bg-emerald-100 text-[#0aad0a]" : "bg-gray-100"
            }`}
          >
            3. New Password
          </span>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm text-center">
            {errorMsg}
          </div>
        )}

        {/* STEP 1: SEND CODE */}
        {step === 1 && (
          <div>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Forgot Password?
              </h2>
              <p className="text-sm text-gray-500 mt-2">
                Enter your registered email and we&apos;ll send you a
                verification code.
              </p>
            </div>

            <form onSubmit={emailFormik.handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    {...emailFormik.getFieldProps("email")}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#0aad0a] text-sm focus:outline-hidden transition"
                  />
                </div>
                {emailFormik.touched.email && emailFormik.errors.email && (
                  <p className="mt-1 text-xs text-red-500">
                    {emailFormik.errors.email}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-lg bg-[#0aad0a] hover:bg-[#088c08] text-white font-semibold text-sm transition shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sending Code...</span>
                  </>
                ) : (
                  <span>Send Reset Code</span>
                )}
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: VERIFY CODE */}
        {step === 2 && (
          <div>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Verify Reset Code
              </h2>
              <p className="text-sm text-gray-500 mt-2">
                Enter the code sent to{" "}
                <span className="font-semibold text-gray-800">{userEmail}</span>
              </p>
            </div>

            <form onSubmit={codeFormik.handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Reset Code
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    {...codeFormik.getFieldProps("resetCode")}
                    placeholder="Enter code"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#0aad0a] text-sm focus:outline-hidden transition tracking-widest text-center font-mono font-bold"
                  />
                </div>
                {codeFormik.touched.resetCode && codeFormik.errors.resetCode && (
                  <p className="mt-1 text-xs text-red-500">
                    {codeFormik.errors.resetCode}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-lg bg-[#0aad0a] hover:bg-[#088c08] text-white font-semibold text-sm transition shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <span>Verify Code</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full text-center text-xs text-gray-500 hover:text-gray-700 mt-2"
              >
                Change email address
              </button>
            </form>
          </div>
        )}

        {/* STEP 3: RESET PASSWORD */}
        {step === 3 && (
          <div>
            <div className="text-center mb-6">
              <div className="w-12 h-12 mx-auto mb-2 flex items-center justify-center rounded-full bg-emerald-100 text-[#0aad0a]">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                Create New Password
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Set a strong new password for your account.
              </p>
            </div>

            <form onSubmit={resetFormik.handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    {...resetFormik.getFieldProps("newPassword")}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#0aad0a] text-sm focus:outline-hidden transition"
                  />
                </div>
                {resetFormik.touched.newPassword &&
                  resetFormik.errors.newPassword && (
                    <p className="mt-1 text-xs text-red-500">
                      {resetFormik.errors.newPassword}
                    </p>
                  )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Confirm New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    {...resetFormik.getFieldProps("confirmPassword")}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:border-[#0aad0a] text-sm focus:outline-hidden transition"
                  />
                </div>
                {resetFormik.touched.confirmPassword &&
                  resetFormik.errors.confirmPassword && (
                    <p className="mt-1 text-xs text-red-500">
                      {resetFormik.errors.confirmPassword}
                    </p>
                  )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-lg bg-[#0aad0a] hover:bg-[#088c08] text-white font-semibold text-sm transition shadow-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Resetting Password...</span>
                  </>
                ) : (
                  <span>Reset Password</span>
                )}
              </button>
            </form>
          </div>
        )}

        <div className="mt-6 text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-[#0aad0a] font-medium transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
