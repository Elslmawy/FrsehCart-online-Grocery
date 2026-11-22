"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Package, ArrowRight, ShoppingBag } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const type = searchParams.get("type");

  return (
    <div className="max-w-xl mx-auto py-16 px-4 text-center">
      <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-100 text-[#0aad0a] flex items-center justify-center animate-in zoom-in-50 duration-300">
        <CheckCircle2 className="w-12 h-12" />
      </div>

      <span className="text-xs font-bold uppercase tracking-wider text-[#0aad0a] bg-emerald-50 px-3 py-1 rounded-full">
        Order Placed Successfully
      </span>

      <h1 className="text-3xl font-extrabold text-gray-900 mt-4 mb-2">
        Thank You for Your Order!
      </h1>

      <p className="text-sm text-gray-600 mb-6">
        We have received your request and our delivery team is preparing your
        items with care.
      </p>

      {orderId && (
        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 mb-6 text-left max-w-sm mx-auto">
          <p className="text-xs text-gray-400">Reference Number</p>
          <p className="text-sm font-mono font-bold text-gray-900 break-all">
            {orderId}
          </p>
          {type === "cash" && (
            <p className="text-xs text-amber-700 bg-amber-50 p-2 rounded-lg mt-2 font-medium">
              💵 Cash on Delivery: Please have the payment ready when courier arrives.
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/allorders"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0aad0a] hover:bg-[#088c08] text-white font-semibold text-sm transition shadow-sm"
        >
          <Package className="w-4 h-4" />
          <span>View My Orders</span>
        </Link>

        <Link
          href="/products"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold text-sm transition"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<LoadingSpinner text="Loading order confirmation..." />}>
      <OrderSuccessContent />
    </Suspense>
  );
}
