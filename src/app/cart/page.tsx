"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useCart } from "@/context/CartContext";
import LoadingSpinner from "@/components/LoadingSpinner";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";

export default function CartPage() {
  const {
    cartData,
    numOfCartItems,
    isLoading,
    isActionLoading,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
            <p className="text-sm text-gray-500 mt-1">
              You have {numOfCartItems} item{numOfCartItems === 1 ? "" : "s"} in
              your cart
            </p>
          </div>

          {cartData && cartData.products?.length > 0 && (
            <button
              onClick={() => clearCart()}
              disabled={isActionLoading}
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold rounded-lg transition self-start sm:self-auto cursor-pointer disabled:opacity-60"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear Entire Cart</span>
            </button>
          )}
        </div>

        {isLoading ? (
          <LoadingSpinner text="Fetching your cart..." />
        ) : !cartData || !cartData.products || cartData.products.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200 max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 text-[#0aad0a] flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
              Looks like you haven&apos;t added any items to your shopping cart
              yet. Explore our catalogue and pick up fresh deals!
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0aad0a] hover:bg-[#088c08] text-white font-semibold text-sm rounded-xl transition shadow-sm"
            >
              <span>Start Shopping Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items List (2 columns on lg) */}
            <div className="lg:col-span-2 space-y-4">
              {cartData.products.map((item) => {
                const prod = item.product;
                if (!prod) return null;
                const prodId = prod._id || prod.id;

                return (
                  <div
                    key={item._id}
                    className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 sm:p-5 bg-white rounded-2xl border border-gray-100 shadow-xs hover:border-gray-200 transition"
                  >
                    {/* Image & Title */}
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                        <Image
                          src={prod.imageCover}
                          alt={prod.title}
                          fill
                          className="object-contain p-2"
                        />
                      </div>
                      <div className="flex-1">
                        <Link
                          href={`/products/${prodId}`}
                          className="text-sm sm:text-base font-bold text-gray-800 hover:text-[#0aad0a] transition line-clamp-2"
                        >
                          {prod.title}
                        </Link>
                        <p className="text-xs text-gray-400 mt-1">
                          Category: {prod.category?.name || "General"}
                        </p>
                        <p className="text-sm font-extrabold text-[#0aad0a] mt-1 sm:hidden">
                          {item.price} EGP
                        </p>
                      </div>
                    </div>

                    {/* Price & Quantity & Actions */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                      <div className="hidden sm:block text-right">
                        <p className="text-base font-extrabold text-gray-900">
                          {item.price * item.count} EGP
                        </p>
                        <p className="text-xs text-gray-400">
                          {item.price} EGP each
                        </p>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 overflow-hidden">
                        <button
                          onClick={() => updateQuantity(prodId, item.count - 1)}
                          disabled={isActionLoading}
                          className="p-1.5 hover:bg-gray-200 text-gray-700 transition cursor-pointer disabled:opacity-50"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-gray-900 min-w-[32px] text-center">
                          {item.count}
                        </span>
                        <button
                          onClick={() => updateQuantity(prodId, item.count + 1)}
                          disabled={isActionLoading}
                          className="p-1.5 hover:bg-gray-200 text-gray-700 transition cursor-pointer disabled:opacity-50"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(prodId)}
                        disabled={isActionLoading}
                        title="Remove product"
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary (1 column on lg) */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8 sticky top-28">
                <h2 className="text-lg font-bold text-gray-900 mb-5">
                  Order Summary
                </h2>

                <div className="space-y-3 text-sm pb-5 border-b border-gray-200">
                  <div className="flex justify-between text-gray-600">
                    <span>Total items</span>
                    <span className="font-semibold text-gray-900">
                      {numOfCartItems}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-emerald-600">Free</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline py-5 border-b border-gray-200">
                  <span className="text-base font-bold text-gray-900">
                    Total Price
                  </span>
                  <span className="text-2xl font-extrabold text-[#0aad0a]">
                    {cartData.totalCartPrice} EGP
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="w-full mt-6 py-3.5 px-4 bg-[#0aad0a] hover:bg-[#088c08] active:bg-[#077007] text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center gap-2 text-xs text-gray-500 mt-5 justify-center">
                  <ShieldCheck className="w-4 h-4 text-[#0aad0a]" />
                  <span>Secure SSL Encrypted Checkout</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
