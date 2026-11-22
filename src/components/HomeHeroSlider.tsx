"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/pagination";

export default function HomeHeroSlider() {
  const slides = [
    {
      id: 1,
      title: "Fresh Vegetables & Big Discounts",
      subtitle: "Save up to 30% off on your first order",
      buttonText: "Shop Now",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
      tag: "Fresh Organics",
    },
    {
      id: 2,
      title: "Delicious Bakery & Artisan Breads",
      subtitle: "Delivered warm right to your doorstep",
      buttonText: "Explore Bakery",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80",
      tag: "Daily Fresh",
    },
    {
      id: 3,
      title: "Premium Tech & Electronic Essentials",
      subtitle: "Top brands with guaranteed official warranty",
      buttonText: "Discover Tech",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
      tag: "Electronics",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 my-6">
      {/* Main Slider (2 Columns on large screens) */}
      <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-xs relative bg-gray-100 min-h-[340px] sm:min-h-[420px]">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="h-full w-full"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id} className="relative h-full w-full min-h-[340px] sm:min-h-[420px]">
              <div className="relative w-full h-[340px] sm:h-[420px]">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-transparent flex flex-col justify-center px-6 sm:px-12 text-white">
                  <span className="inline-block px-3 py-1 bg-[#0aad0a] text-white font-semibold text-xs rounded-full w-fit mb-3 uppercase tracking-wider">
                    {slide.tag}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold max-w-md leading-tight mb-3">
                    {slide.title}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-200 max-w-sm mb-6">
                    {slide.subtitle}
                  </p>
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#0aad0a] hover:bg-[#088c08] text-white font-semibold text-sm transition w-fit shadow-md"
                  >
                    {slide.buttonText}
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Side Static Promo Banners (1 Column) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
        {/* Banner 1 */}
        <div className="relative rounded-2xl overflow-hidden shadow-xs h-[162px] sm:h-[202px] group">
          <Image
            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=600&q=80"
            alt="Organic Fruits Banner"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex flex-col justify-center p-6 text-white">
            <span className="text-xs uppercase font-bold text-amber-400 mb-1">
              Save 20%
            </span>
            <h3 className="text-lg font-bold leading-tight mb-2">
              Fresh & Sweet Fruits
            </h3>
            <Link
              href="/products"
              className="text-xs font-semibold text-[#0aad0a] hover:underline flex items-center gap-1"
            >
              Shop Deals →
            </Link>
          </div>
        </div>

        {/* Banner 2 */}
        <div className="relative rounded-2xl overflow-hidden shadow-xs h-[162px] sm:h-[202px] group">
          <Image
            src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=600&q=80"
            alt="Daily Essentials Banner"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex flex-col justify-center p-6 text-white">
            <span className="text-xs uppercase font-bold text-emerald-400 mb-1">
              Top Quality
            </span>
            <h3 className="text-lg font-bold leading-tight mb-2">
              Daily Pantry Staples
            </h3>
            <Link
              href="/products"
              className="text-xs font-semibold text-[#0aad0a] hover:underline flex items-center gap-1"
            >
              Order Now →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
