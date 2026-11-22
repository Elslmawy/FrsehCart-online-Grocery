"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import {
  ShoppingCart,
  Heart,
  Menu,
  X,
  User as UserIcon,
  LogOut,
  Package,
  KeyRound,
} from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaTiktok,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

export default function Navbar() {
  const pathname = usePathname();
  const { user, token, logout } = useAuth();
  const { numOfCartItems } = useCart();
  const { wishlist } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Cart", href: "/cart" },
    { label: "Wishlist", href: "/wishlist" },
    { label: "Products", href: "/products" },
    { label: "Categories", href: "/categories" },
    { label: "Brands", href: "/brands" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Brand Logo & Main Nav */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-[#0aad0a]/10 flex items-center justify-center text-[#0aad0a] group-hover:bg-[#0aad0a] group-hover:text-white transition">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-gray-900">fresh</span>
                <span className="text-[#0aad0a]">cart</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition ${
                    isActive(link.href)
                      ? "text-[#0aad0a] font-semibold"
                      : "text-gray-600 hover:text-[#0aad0a]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right: Icons & Auth */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Social Icons */}
            <div className="flex items-center gap-3 text-gray-600 border-r border-gray-300 pr-5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0aad0a] transition"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0aad0a] transition"
              >
                <FaFacebookF className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0aad0a] transition"
              >
                <FaTiktok className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0aad0a] transition"
              >
                <FaTwitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0aad0a] transition"
              >
                <FaLinkedinIn className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#0aad0a] transition"
              >
                <FaYoutube className="w-4 h-4" />
              </a>
            </div>

            {/* Cart & Wishlist Quick Icons */}
            <div className="flex items-center gap-4">
              <Link
                href="/wishlist"
                className="relative text-gray-700 hover:text-[#0aad0a] transition p-1"
                title="Wishlist"
              >
                <Heart className="w-6 h-6" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                href="/cart"
                className="relative text-gray-700 hover:text-[#0aad0a] transition p-1"
                title="Shopping Cart"
              >
                <ShoppingCart className="w-6 h-6" />
                {numOfCartItems > 0 && (
                  <span className="absolute -top-1 -right-2 bg-[#0aad0a] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {numOfCartItems}
                  </span>
                )}
              </Link>
            </div>

            {/* User Auth Info */}
            {token ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-[#0aad0a] focus:outline-hidden"
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-[#0aad0a] flex items-center justify-center font-bold">
                    {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <span>{user?.name || "Account"}</span>
                </button>

                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50 animate-in fade-in zoom-in-95"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-xs text-gray-400">Signed in as</p>
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {user?.name}
                      </p>
                    </div>
                    <Link
                      href="/allorders"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-[#0aad0a]"
                    >
                      <Package className="w-4 h-4" />
                      <span>My Orders</span>
                    </Link>
                    <Link
                      href="/change-password"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-[#0aad0a]"
                    >
                      <KeyRound className="w-4 h-4" />
                      <span>Change Password</span>
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4 text-sm font-medium">
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-[#0aad0a] transition"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-lg bg-[#0aad0a] text-white hover:bg-[#088c08] transition shadow-xs"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="/cart"
              className="relative text-gray-700 hover:text-[#0aad0a] p-1"
            >
              <ShoppingCart className="w-6 h-6" />
              {numOfCartItems > 0 && (
                <span className="absolute -top-1 -right-2 bg-[#0aad0a] text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                  {numOfCartItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-700 hover:text-[#0aad0a]"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-medium py-1 transition ${
                  isActive(link.href)
                    ? "text-[#0aad0a] font-semibold"
                    : "text-gray-700 hover:text-[#0aad0a]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-gray-100">
            {token ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <UserIcon className="w-4 h-4 text-[#0aad0a]" />
                  <span>{user?.name}</span>
                </div>
                <Link
                  href="/allorders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm text-gray-600 hover:text-[#0aad0a]"
                >
                  My Orders
                </Link>
                <Link
                  href="/change-password"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm text-gray-600 hover:text-[#0aad0a]"
                >
                  Change Password
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                  }}
                  className="w-full text-left text-sm text-red-600 font-medium pt-2"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 pt-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 text-gray-700 border border-gray-200 rounded-lg font-medium"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 bg-[#0aad0a] text-white rounded-lg font-medium"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
