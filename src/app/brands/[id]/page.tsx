"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import api from "@/lib/api";
import { Brand, Product } from "@/types";
import ProductCard from "@/components/ProductCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { ChevronRight } from "lucide-react";

export default function BrandDetailsPage() {
  const params = useParams();
  const id = params?.id as string;

  const [brand, setBrand] = useState<Brand | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBrandData = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const [brandRes, prodRes] = await Promise.all([
        api.get(`/brands/${id}`),
        api.get(`/products?brand=${id}`),
      ]);

      setBrand(brandRes.data?.data || null);
      setProducts(prodRes.data?.data || []);
    } catch (err: unknown) {
      console.error("Error fetching brand data:", err);
      setError("Failed to load brand products.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBrandData();
  }, [fetchBrandData]);

  if (loading) {
    return <LoadingSpinner text="Loading brand products..." />;
  }

  if (error || !brand) {
    return (
      <ErrorMessage
        message={error || "Brand not found"}
        onRetry={fetchBrandData}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-[#0aad0a] transition">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <Link href="/brands" className="hover:text-[#0aad0a] transition">
          Brands
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-gray-900 font-medium">{brand.name}</span>
      </nav>

      {/* Brand Header Banner */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-3xl p-6 sm:p-8 mb-10 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-white shadow-sm shrink-0 border border-gray-100 p-2">
          <Image
            src={brand.image}
            alt={brand.name}
            fill
            className="object-contain p-2"
          />
        </div>
        <div className="text-center sm:text-left">
          <span className="text-xs font-bold text-[#0aad0a] uppercase tracking-wider">
            Brand Spotlight
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 mt-1 mb-2">
            {brand.name}
          </h1>
          <p className="text-sm text-gray-600 max-w-xl">
            Official warranty items and catalog products by {brand.name}.
            Showing {products.length} items.
          </p>
        </div>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <p className="text-gray-500 font-medium">
            No products found for {brand.name} right now.
          </p>
          <Link
            href="/products"
            className="inline-block mt-3 px-4 py-2 bg-[#0aad0a] text-white text-xs font-semibold rounded-lg"
          >
            Explore Other Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product._id || product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  );
}
