"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Heart, Trash2, ShoppingCart, ArrowRight } from "lucide-react";

export default function WishlistPage() {
  const { wishlist, isLoading, isActionLoading, removeFromWishlist } =
    useWishlist();
  const { addToCart } = useCart();

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-red-500 fill-red-500" />
            <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Keep track of your favorite products and easily move them to your
            cart.
          </p>
        </div>

        {isLoading ? (
          <LoadingSpinner text="Fetching your wishlist..." />
        ) : wishlist.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200 max-w-xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 text-red-500 flex items-center justify-center">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
              Save your favorite products to buy them later or keep an eye on
              discounts.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0aad0a] hover:bg-[#088c08] text-white font-semibold text-sm rounded-xl transition shadow-sm"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden divide-y divide-gray-100">
            {wishlist.map((product) => {
              const prodId = product._id || product.id;
              return (
                <div
                  key={prodId}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-6 hover:bg-gray-50/50 transition"
                >
                  {/* Left: Image & Info */}
                  <div className="flex items-center gap-5 w-full sm:w-auto">
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                      <Image
                        src={product.imageCover}
                        alt={product.title}
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <div>
                      <Link
                        href={`/products/${prodId}`}
                        className="text-base font-bold text-gray-900 hover:text-[#0aad0a] transition line-clamp-1"
                      >
                        {product.title}
                      </Link>
                      <p className="text-xs text-gray-400 mt-1">
                        Category: {product.category?.name || "General"}
                      </p>
                      <div className="mt-2 flex items-baseline gap-2">
                        {product.priceAfterDiscount ? (
                          <>
                            <span className="text-base font-extrabold text-[#0aad0a]">
                              {product.priceAfterDiscount} EGP
                            </span>
                            <span className="text-xs text-gray-400 line-through">
                              {product.price} EGP
                            </span>
                          </>
                        ) : (
                          <span className="text-base font-extrabold text-gray-900">
                            {product.price} EGP
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => addToCart(prodId)}
                      className="flex-1 sm:flex-none px-4 py-2.5 bg-[#0aad0a] hover:bg-[#088c08] text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add To Cart</span>
                    </button>

                    <button
                      onClick={() => removeFromWishlist(prodId)}
                      disabled={isActionLoading}
                      title="Remove from wishlist"
                      className="p-2.5 border border-red-200 text-red-500 hover:bg-red-50 rounded-xl transition cursor-pointer disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
