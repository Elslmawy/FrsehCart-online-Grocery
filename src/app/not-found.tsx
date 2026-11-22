import React from "react";
import Link from "next/link";
import { ShoppingBag, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-16 px-4 text-center">
      <div className="max-w-md w-full">
        <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-emerald-50 text-[#0aad0a] flex items-center justify-center">
          <span className="text-4xl font-extrabold">404</span>
        </div>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Page Not Found
        </h1>

        <p className="text-sm text-gray-500 mb-8">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0aad0a] hover:bg-[#088c08] text-white font-semibold text-sm transition shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explore Products</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
