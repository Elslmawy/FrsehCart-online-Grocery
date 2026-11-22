"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { Star, Heart, ShoppingCart, Loader2 } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [isHeartLoading, setIsHeartLoading] = useState(false);
  const [isCartLoading, setIsCartLoading] = useState(false);

  const productId = product._id || product.id;
  const inWishlist = isInWishlist(productId);

  const handleWishlistToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsHeartLoading(true);
    try {
      if (inWishlist) {
        await removeFromWishlist(productId);
      } else {
        await addToWishlist(productId);
      }
    } finally {
      setIsHeartLoading(false);
    }
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsCartLoading(true);
    try {
      await addToCart(productId);
    } finally {
      setIsCartLoading(false);
    }
  };

  return (
    <div className="group relative bg-white border border-gray-100 hover:border-[#0aad0a]/30 rounded-xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col p-4">
      {/* Wishlist Heart Button */}
      <button
        onClick={handleWishlistToggle}
        disabled={isHeartLoading}
        title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 shadow-sm flex items-center justify-center hover:scale-110 active:scale-95 transition cursor-pointer"
      >
        {isHeartLoading ? (
          <Loader2 className="w-4 h-4 animate-spin text-gray-500" />
        ) : (
          <Heart
            className={`w-5 h-5 transition-colors ${
              inWishlist
                ? "text-red-500 fill-red-500"
                : "text-gray-400 hover:text-red-500"
            }`}
          />
        )}
      </button>

      {/* Product Image & Link */}
      <Link href={`/products/${productId}`} className="flex-1 flex flex-col">
        <div className="relative w-full aspect-square overflow-hidden rounded-lg bg-gray-50 mb-3">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
            className="object-contain group-hover:scale-105 transition-transform duration-300"
            priority={false}
          />
        </div>

        {/* Category badge */}
        {product.category?.name && (
          <span className="text-xs font-semibold text-[#0aad0a] uppercase tracking-wider mb-1 line-clamp-1">
            {product.category.name}
          </span>
        )}

        {/* Product Title */}
        <h3 className="text-sm font-semibold text-gray-800 group-hover:text-[#0aad0a] transition-colors line-clamp-2 min-h-[40px] mb-2">
          {product.title}
        </h3>

        {/* Price & Rating */}
        <div className="flex items-center justify-between text-sm mt-auto mb-3">
          <div className="flex items-center gap-1.5 font-bold text-gray-900">
            {product.priceAfterDiscount ? (
              <>
                <span className="text-[#0aad0a]">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-xs font-normal text-gray-400 line-through">
                  {product.price} EGP
                </span>
              </>
            ) : (
              <span>{product.price} EGP</span>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs font-semibold text-gray-700 bg-amber-50 px-2 py-0.5 rounded-md">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{product.ratingsAverage ?? 4.0}</span>
          </div>
        </div>
      </Link>

      {/* Add To Cart Button */}
      <button
        onClick={handleAddToCart}
        disabled={isCartLoading}
        className="w-full mt-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#0aad0a] hover:bg-[#088c08] active:bg-[#077007] text-white text-sm font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer disabled:opacity-70"
      >
        {isCartLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Adding...</span>
          </>
        ) : (
          <>
            <ShoppingCart className="w-4 h-4" />
            <span>+ Add to Cart</span>
          </>
        )}
      </button>
    </div>
  );
}
