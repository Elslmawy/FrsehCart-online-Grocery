"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Category } from "@/types";

// Swiper styles
import "swiper/css";

interface HomeCategoriesSliderProps {
  categories: Category[];
}

export default function HomeCategoriesSlider({
  categories,
}: HomeCategoriesSliderProps) {
  if (!categories || categories.length === 0) return null;

  return (
    <section className="my-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Shop Popular Categories
          </h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Browse items across our top trending categories
          </p>
        </div>
        <Link
          href="/categories"
          className="text-xs sm:text-sm font-semibold text-[#0aad0a] hover:underline"
        >
          View All →
        </Link>
      </div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={14}
        slidesPerView={2}
        loop={categories.length > 5}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        breakpoints={{
          480: { slidesPerView: 3, spaceBetween: 14 },
          640: { slidesPerView: 4, spaceBetween: 16 },
          768: { slidesPerView: 5, spaceBetween: 18 },
          1024: { slidesPerView: 6, spaceBetween: 20 },
        }}
        className="py-2"
      >
        {categories.map((cat) => (
          <SwiperSlide key={cat._id}>
            <Link
              href={`/categories/${cat._id}`}
              className="group block bg-gray-50 hover:bg-emerald-50/50 border border-gray-100 hover:border-[#0aad0a]/30 rounded-xl p-3 text-center transition-all duration-200"
            >
              <div className="relative w-full aspect-square rounded-lg overflow-hidden mb-2 bg-white">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 33vw, 16vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-[#0aad0a] truncate">
                {cat.name}
              </h3>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
