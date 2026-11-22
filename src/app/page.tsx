"use client";

import React, { useState, useEffect, useCallback } from "react";
import api from "@/lib/api";
import { Product, Category, Brand } from "@/types";
import HomeHeroSlider from "@/components/HomeHeroSlider";
import HomeCategoriesSlider from "@/components/HomeCategoriesSlider";
import ProductCard from "@/components/ProductCard";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import Link from "next/link";
import Image from "next/image";
import {
  Truck,
  ShieldCheck,
  Headphones,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHomeData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [productsRes, categoriesRes, brandsRes] = await Promise.all([
        api.get("/products?limit=24"),
        api.get("/categories"),
        api.get("/brands?limit=12"),
      ]);

      setProducts(productsRes.data?.data || []);
      setCategories(categoriesRes.data?.data || []);
      setBrands(brandsRes.data?.data || []);
    } catch (err: unknown) {
      console.error("Error loading home data:", err);
      setError("Failed to load store data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHomeData();
  }, [fetchHomeData]);

  const filteredProducts = products.filter((prod) =>
    prod.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner text="Loading FreshCart storefront..." />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchHomeData} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      {/* 1. Main Hero Slider + Static Banners */}
      <HomeHeroSlider />

      {/* 2. Value Proposition Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-8 p-6 bg-gray-50 rounded-2xl border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#0aad0a] flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900">Free Shipping</h4>
            <p className="text-xs text-gray-500">Orders over 500 EGP</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#0aad0a] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900">Secure Payment</h4>
            <p className="text-xs text-gray-500">100% secure checkout</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#0aad0a] flex items-center justify-center shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900">Easy Returns</h4>
            <p className="text-xs text-gray-500">14 days money back</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#0aad0a] flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-900">24/7 Support</h4>
            <p className="text-xs text-gray-500">Dedicated assistance</p>
          </div>
        </div>
      </section>

      {/* 3. Categories Slider */}
      <HomeCategoriesSlider categories={categories} />

      {/* 4. Featured & Popular Products */}
      <section className="my-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#0aad0a]" />
              <h2 className="text-2xl font-bold text-gray-900">
                Popular Products
              </h2>
            </div>
            <p className="text-sm text-gray-500">
              Check out our top rated & freshest picks of the week
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-hidden focus:border-[#0aad0a] bg-white"
            />
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-gray-500 font-medium">
              No products found matching &ldquo;{searchQuery}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id || product.id}
                product={product}
              />
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-gray-900 hover:bg-black text-white font-semibold text-sm transition shadow-sm"
          >
            Explore All Products →
          </Link>
        </div>
      </section>

      {/* 5. Promotional Big Banner */}
      <section className="my-12 relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-800 to-emerald-600 text-white p-8 sm:p-12">
        <div className="max-w-xl">
          <span className="px-3 py-1 bg-amber-400 text-black font-bold text-xs rounded-full uppercase tracking-wider inline-block mb-4">
            Super Discount
          </span>
          <h3 className="text-2xl sm:text-4xl font-extrabold mb-3">
            Stay home & get your daily needs delivered right now
          </h3>
          <p className="text-emerald-100 text-sm sm:text-base mb-6">
            Enjoy the easiest shopping experience with FreshCart. High quality
            groceries delivered on time.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center px-6 py-3 rounded-lg bg-white text-emerald-800 font-bold text-sm hover:bg-emerald-50 transition shadow-md"
          >
            Start Shopping Now
          </Link>
        </div>
      </section>

      {/* 6. Popular Brands Section */}
      {brands.length > 0 && (
        <section className="my-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Top Featured Brands
              </h2>
              <p className="text-sm text-gray-500">
                Select your favorite brand to view their products
              </p>
            </div>
            <Link
              href="/brands"
              className="text-sm font-semibold text-[#0aad0a] hover:underline"
            >
              All Brands →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {brands.map((brand) => (
              <Link
                key={brand._id}
                href={`/brands/${brand._id}`}
                className="group p-4 bg-white hover:bg-emerald-50/40 border border-gray-100 hover:border-[#0aad0a]/40 rounded-xl flex flex-col items-center justify-center transition shadow-xs"
              >
                <div className="relative w-20 h-16 mb-2">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="text-xs font-semibold text-gray-700 group-hover:text-[#0aad0a] transition text-center truncate max-w-full">
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
