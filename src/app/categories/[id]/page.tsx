"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import api from "@/lib/api";
import { Category, Subcategory, Product } from "@/types";
import ProductCard from "@/components/ProductCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { ChevronRight } from "lucide-react";

export default function CategoryDetailsPage() {
  const params = useParams();
  const id = params?.id as string;

  const [category, setCategory] = useState<Category | null>(null);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategoryData = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const [catRes, subRes, prodRes] = await Promise.all([
        api.get(`/categories/${id}`),
        api.get(`/categories/${id}/subcategories`),
        api.get(`/products?category=${id}`),
      ]);

      setCategory(catRes.data?.data || null);
      setSubcategories(subRes.data?.data || []);
      setProducts(prodRes.data?.data || []);
    } catch (err: unknown) {
      console.error("Error fetching category details:", err);
      setError("Failed to load category products.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCategoryData();
  }, [fetchCategoryData]);

  if (loading) {
    return <LoadingSpinner text="Loading category products..." />;
  }

  if (error || !category) {
    return (
      <ErrorMessage
        message={error || "Category not found"}
        onRetry={fetchCategoryData}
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
        <Link href="/categories" className="hover:text-[#0aad0a] transition">
          Categories
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-gray-900 font-medium">{category.name}</span>
      </nav>

      {/* Category Banner Card */}
      <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/40 border border-emerald-200/60 rounded-3xl p-6 sm:p-8 mb-10 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-white shadow-sm shrink-0 border border-gray-100">
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="text-center sm:text-left">
          <span className="text-xs font-bold text-[#0aad0a] uppercase tracking-wider">
            Category Collection
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 mt-1 mb-2">
            {category.name}
          </h1>
          <p className="text-sm text-gray-600 max-w-xl">
            Browse all quality items and latest releases under {category.name}. Found {products.length} products.
          </p>
        </div>
      </div>

      {/* Subcategories chips if any */}
      {subcategories.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
            Subcategories
          </h3>
          <div className="flex flex-wrap gap-2">
            {subcategories.map((sub) => (
              <span
                key={sub._id}
                className="px-3.5 py-1.5 bg-gray-100 hover:bg-emerald-50 hover:text-[#0aad0a] border border-gray-200 text-xs font-semibold rounded-full text-gray-700 transition"
              >
                {sub.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
          <p className="text-gray-500 font-medium">
            No products available under {category.name} at the moment.
          </p>
          <Link
            href="/products"
            className="inline-block mt-3 px-4 py-2 bg-[#0aad0a] text-white text-xs font-semibold rounded-lg"
          >
            Browse Other Products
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
