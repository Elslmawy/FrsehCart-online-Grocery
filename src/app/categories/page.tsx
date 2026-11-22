"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import api from "@/lib/api";
import { Category, Subcategory } from "@/types";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { ChevronRight, Layers } from "lucide-react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [subLoading, setSubLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/categories");
      const cats: Category[] = res.data?.data || [];
      setCategories(cats);
      if (cats.length > 0) {
        setSelectedCategory(cats[0]);
        fetchSubcategories(cats[0]._id);
      }
    } catch (err: unknown) {
      console.error("Error fetching categories:", err);
      setError("Failed to load categories.");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSubcategories = async (categoryId: string) => {
    setSubLoading(true);
    try {
      const res = await api.get(`/categories/${categoryId}/subcategories`);
      setSubcategories(res.data?.data || []);
    } catch (err) {
      console.error("Error fetching subcategories:", err);
      setSubcategories([]);
    } finally {
      setSubLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleSelectCategory = (cat: Category) => {
    setSelectedCategory(cat);
    fetchSubcategories(cat._id);
  };

  if (loading) {
    return <LoadingSpinner text="Loading categories..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchCategories} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Categories</h1>
        <p className="text-sm text-gray-500 mt-1">
          Explore products by category or dive into specialized subcategories.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mb-14">
        {categories.map((cat) => {
          const isSelected = selectedCategory?._id === cat._id;

          return (
            <div
              key={cat._id}
              onClick={() => handleSelectCategory(cat)}
              className={`group bg-white rounded-2xl p-4 border transition-all duration-200 cursor-pointer text-center flex flex-col justify-between ${
                isSelected
                  ? "border-[#0aad0a] ring-2 ring-[#0aad0a]/20 shadow-md"
                  : "border-gray-200 hover:border-[#0aad0a]/40 shadow-xs hover:shadow-md"
              }`}
            >
              <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-3 bg-gray-50">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 20vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div>
                <h3 className="font-bold text-gray-900 text-sm group-hover:text-[#0aad0a] transition mb-2">
                  {cat.name}
                </h3>
                <Link
                  href={`/categories/${cat._id}`}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0aad0a] hover:underline"
                >
                  <span>View Products</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subcategories Panel for Selected Category */}
      {selectedCategory && (
        <section className="bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0aad0a] flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedCategory.name} Subcategories
                </h2>
                <p className="text-xs text-gray-500">
                  Specialized collections within this category
                </p>
              </div>
            </div>

            <Link
              href={`/categories/${selectedCategory._id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0aad0a] hover:bg-[#088c08] text-white text-xs font-semibold rounded-lg transition shadow-xs self-start sm:self-auto"
            >
              <span>See All {selectedCategory.name} Products</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {subLoading ? (
            <LoadingSpinner size="sm" text="Loading subcategories..." />
          ) : subcategories.length === 0 ? (
            <p className="text-gray-500 text-sm py-4 italic">
              No specific subcategories registered for this category.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {subcategories.map((sub) => (
                <div
                  key={sub._id}
                  className="p-3.5 bg-white rounded-xl border border-gray-200 hover:border-[#0aad0a] text-center shadow-xs hover:shadow-sm transition"
                >
                  <p className="font-semibold text-gray-800 text-xs sm:text-sm">
                    {sub.name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
