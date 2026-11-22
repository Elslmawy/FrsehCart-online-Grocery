"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import {
  FaAmazonPay,
  FaCcMastercard,
  FaCcAmex,
  FaCcPaypal,
  FaApple,
  FaGooglePlay,
} from "react-icons/fa6";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleShareApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }
    toast.success("Download link has been sent to your email!");
    setEmail("");
  };

  return (
    <footer className="bg-gray-100 text-gray-700 mt-auto border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* App download section */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Get the FreshCart app
          </h3>
          <p className="text-gray-500 text-sm mb-4">
            We will send you a link, open it on your phone to download the app.
          </p>
          <form
            onSubmit={handleShareApp}
            className="flex flex-col sm:flex-row gap-3 max-w-3xl"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email .."
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 bg-white focus:outline-hidden focus:border-[#0aad0a] text-sm"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#0aad0a] hover:bg-[#088c08] text-white rounded-lg text-sm font-semibold transition shrink-0"
            >
              Share App Link
            </button>
          </form>
        </div>

        {/* Partners & App Stores row */}
        <div className="py-6 border-y border-gray-200 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Payment partners */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-gray-900">
              Payment Partners:
            </span>
            <div className="flex items-center gap-3 text-2xl text-gray-600">
              <span title="Amazon Pay" className="hover:text-black transition">
                <FaAmazonPay />
              </span>
              <span title="American Express" className="hover:text-blue-800 transition">
                <FaCcAmex />
              </span>
              <span title="MasterCard" className="hover:text-orange-600 transition">
                <FaCcMastercard />
              </span>
              <span title="PayPal" className="hover:text-blue-600 transition">
                <FaCcPaypal />
              </span>
            </div>
          </div>

          {/* Deliveries / App Store */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-gray-900">
              Get deliveries with FreshCart:
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => toast("App Store download coming soon!")}
                className="flex items-center gap-2 px-3 py-1.5 bg-black text-white rounded-lg text-xs hover:bg-gray-800 transition"
              >
                <FaApple className="text-base" />
                <div className="text-left leading-tight">
                  <div className="text-[9px] text-gray-400">Available on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </button>
              <button
                onClick={() => toast("Google Play download coming soon!")}
                className="flex items-center gap-2 px-3 py-1.5 bg-black text-white rounded-lg text-xs hover:bg-gray-800 transition"
              >
                <FaGooglePlay className="text-base" />
                <div className="text-left leading-tight">
                  <div className="text-[9px] text-gray-400">GET IT ON</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 text-center text-xs text-gray-500">
          <p suppressHydrationWarning>© 2026 FreshCart, All rights reserved. Built with Next.js & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
