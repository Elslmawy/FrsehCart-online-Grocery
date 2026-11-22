"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import api from "@/lib/api";
import { Product } from "@/types";
import ProductCard from "@/components/ProductCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import {
  Star,
  Heart,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Plus,
  Minus,
  Loader2,
  ChevronRight,
} from "lucide-react";

export default function ProductDetailsPage() {
  const params = useParams();
  const id = params?.id as string;

  const { addToCart, updateQuantity } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [addingToCart, setAddingToCart] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProductDetails = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/products/${id}`);
      if (res.data?.data) {
        const prodData: Product = res.data.data;
        setProduct(prodData);
        setActiveImage(prodData.imageCover || prodData.images?.[0] || "");

        // Fetch related products from same category
        if (prodData.category?._id) {
          try {
            const relRes = await api.get(
              `/products?category=${prodData.category._id}&limit=6`
            );
            const filtered = (relRes.data?.data || []).filter(
              (p: Product) => (p._id || p.id) !== id
            );
            setRelatedProducts(filtered);
          } catch {
            // Ignore related products errors
          }
        }
      }
    } catch (err: unknown) {
      console.error("Error fetching product details:", err);
      setError("Failed to load product details.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProductDetails();
  }, [fetchProductDetails]);

  if (loading) {
    return <LoadingSpinner text="Loading product details..." />;
  }

  if (error || !product) {
    return (
      <ErrorMessage
        message={error || "Product not found"}
        onRetry={fetchProductDetails}
      />
    );
  }

  const inWishlist = isInWishlist(product._id || product.id);

  const handleWishlistToggle = async () => {
    const prodId = product._id || product.id;
    if (inWishlist) {
      await removeFromWishlist(prodId);
    } else {
      await addToWishlist(prodId);
    }
  };

  const handleAddToCart = async () => {
    const prodId = product._id || product.id;
    setAddingToCart(true);
    try {
      const success = await addToCart(prodId);
      if (success && quantity > 1) {
        await updateQuantity(prodId, quantity);
      }
    } finally {
      setAddingToCart(false);
    }
  };

  const discountPercentage =
    product.priceAfterDiscount && product.price
      ? Math.round(
          ((product.price - product.priceAfterDiscount) / product.price) * 100
        )
      : 0;

  const allImages = [
    product.imageCover,
    ...(product.images || []).filter((img) => img !== product.imageCover),
  ].filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6 flex-wrap">
        <Link href="/" className="hover:text-[#0aad0a] transition">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <Link href="/products" className="hover:text-[#0aad0a] transition">
          Products
        </Link>
        {product.category?.name && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <Link
              href={`/categories/${product.category._id}`}
              className="hover:text-[#0aad0a] transition"
            >
              {product.category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-gray-900 font-medium truncate max-w-xs">
          {product.title}
        </span>
      </nav>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-6 sm:p-10 rounded-3xl border border-gray-100 shadow-xs mb-16">
        {/* Images Gallery */}
        <div className="flex flex-col gap-4">
          {/* Main Big Image */}
          <div className="relative w-full aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
            {discountPercentage > 0 && (
              <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-red-500 text-white font-bold text-xs rounded-full shadow-sm">
                -{discountPercentage}% OFF
              </span>
            )}
            <Image
              src={activeImage || product.imageCover}
              alt={product.title}
              fill
              priority
              className="object-contain p-4"
            />
          </div>

          {/* Thumbnails list */}
          {allImages.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto py-2">
              {allImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(img)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 bg-gray-50 shrink-0 cursor-pointer transition ${
                    activeImage === img
                      ? "border-[#0aad0a] shadow-xs"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Product thumbnail ${index + 1}`}
                    fill
                    className="object-contain p-1"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info & Actions */}
        <div className="flex flex-col">
          {/* Category & Brand badges */}
          <div className="flex items-center gap-3 mb-3">
            {product.category?.name && (
              <Link
                href={`/categories/${product.category._id}`}
                className="px-2.5 py-1 bg-emerald-50 text-[#0aad0a] rounded-md text-xs font-semibold hover:bg-emerald-100 transition"
              >
                {product.category.name}
              </Link>
            )}
            {product.brand?.name && (
              <Link
                href={`/brands/${product.brand._id}`}
                className="px-2.5 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-semibold hover:bg-gray-200 transition"
              >
                {product.brand.name}
              </Link>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 leading-snug">
            {product.title}
          </h1>

          {/* Rating & Stock */}
          <div className="flex items-center gap-4 text-sm mb-6">
            <div className="flex items-center gap-1.5 text-amber-500 font-semibold bg-amber-50 px-2.5 py-1 rounded-md">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{product.ratingsAverage ?? 4.0}</span>
              <span className="text-gray-400 text-xs">
                ({product.ratingsQuantity || 0} reviews)
              </span>
            </div>

            <span className="text-gray-300">•</span>

            <span
              className={`font-semibold ${
                product.quantity > 0 ? "text-emerald-600" : "text-red-500"
              }`}
            >
              {product.quantity > 0 ? "In Stock" : "Out of Stock"}
            </span>

            {product.sold ? (
              <>
                <span className="text-gray-300">•</span>
                <span className="text-gray-500 text-xs">
                  {product.sold} sold
                </span>
              </>
            ) : null}
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-gray-100">
            {product.priceAfterDiscount ? (
              <>
                <span className="text-3xl font-extrabold text-[#0aad0a]">
                  {product.priceAfterDiscount} EGP
                </span>
                <span className="text-lg text-gray-400 line-through">
                  {product.price} EGP
                </span>
              </>
            ) : (
              <span className="text-3xl font-extrabold text-gray-900">
                {product.price} EGP
              </span>
            )}
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">
              Description
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Quantity and Actions */}
          <div className="mt-auto space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 hover:bg-gray-200 text-gray-700 transition cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold text-gray-900 min-w-[40px] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2 hover:bg-gray-200 text-gray-700 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Buttons: Add to Cart + Wishlist Heart */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="flex-1 py-3.5 px-6 rounded-xl bg-[#0aad0a] hover:bg-[#088c08] active:bg-[#077007] text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                {addingToCart ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Adding to Cart...</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>Add To Cart</span>
                  </>
                )}
              </button>

              <button
                onClick={handleWishlistToggle}
                className={`p-3.5 rounded-xl border transition cursor-pointer ${
                  inWishlist
                    ? "border-red-200 bg-red-50 text-red-500 hover:bg-red-100"
                    : "border-gray-300 text-gray-500 hover:text-red-500 hover:border-red-300"
                }`}
                title={inWishlist ? "In your wishlist" : "Add to wishlist"}
              >
                <Heart
                  className={`w-6 h-6 ${inWishlist ? "fill-red-500" : ""}`}
                />
              </button>
            </div>
          </div>

          {/* Guarantees Box */}
          <div className="grid grid-cols-3 gap-3 mt-8 pt-6 border-t border-gray-100 text-center">
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-gray-50">
              <Truck className="w-5 h-5 text-[#0aad0a]" />
              <span className="text-xs font-semibold text-gray-800">
                Fast Delivery
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-gray-50">
              <ShieldCheck className="w-5 h-5 text-[#0aad0a]" />
              <span className="text-xs font-semibold text-gray-800">
                100% Genuine
              </span>
            </div>
            <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-gray-50">
              <RotateCcw className="w-5 h-5 text-[#0aad0a]" />
              <span className="text-xs font-semibold text-gray-800">
                Free Return
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Related Products in {product.category?.name || "this category"}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {relatedProducts.map((relProd) => (
              <ProductCard
                key={relProd._id || relProd.id}
                product={relProd}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
