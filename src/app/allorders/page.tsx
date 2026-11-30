"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import api from "@/lib/api";
import { Order } from "@/types";
import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorMessage from "@/components/ErrorMessage";
import { jwtDecode } from "jwt-decode";
import {
  Package,
  Calendar,
  CreditCard,
  MapPin,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

interface DecodedTokenPayload {
  id?: string;
  _id?: string;
  name?: string;
  role?: string;
}

export default function AllOrdersPage() {
  const { userId, token, isLoading: authLoading } = useAuth();
  const { getLoggedUserCart } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Refresh cart counter in navbar when landing on orders page (especially after Stripe redirect)
  useEffect(() => {
    getLoggedUserCart().catch(() => {});
  }, [getLoggedUserCart]);

  const fetchOrders = useCallback(async () => {
    let resolvedUserId = userId;

    // If userId not yet in state, extract directly from token or localStorage
    if (!resolvedUserId && typeof window !== "undefined") {
      const activeToken = token || localStorage.getItem("freshcart_token");
      if (activeToken) {
        try {
          const decoded = jwtDecode<DecodedTokenPayload>(activeToken);
          resolvedUserId = decoded.id || decoded._id || null;
        } catch (e) {
          console.error("Token decoding error in AllOrders:", e);
        }
      }
    }

    // Still waiting for auth to initialize
    if (!resolvedUserId) {
      if (!authLoading) {
        setLoading(false);
      }
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/orders/user/${resolvedUserId}`);
      
      // Route Misr API returns array directly: [ { ...order } ]
      let ordersList: Order[] = [];
      if (Array.isArray(res.data)) {
        ordersList = res.data;
      } else if (Array.isArray(res.data?.data)) {
        ordersList = res.data.data;
      }

      // Safe sort by date (newest first)
      ordersList.sort((a, b) => {
        const timeA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const timeB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return timeB - timeA;
      });

      setOrders(ordersList);
    } catch (err: unknown) {
      console.error("Error fetching user orders:", err);
      const axiosError = err as { response?: { data?: { message?: string } } };
      setError(
        axiosError?.response?.data?.message ||
          "Failed to load your orders history. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, [userId, token, authLoading]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <ProtectedRoute>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <Package className="w-7 h-7 text-[#0aad0a]" />
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              My Orders
            </h1>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Track your order statuses, deliveries, and purchase history.
          </p>
        </div>

        {loading ? (
          <LoadingSpinner text="Fetching your order history..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={fetchOrders} />
        ) : orders.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200 max-w-xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 text-[#0aad0a] flex items-center justify-center">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              No orders placed yet
            </h2>
            <p className="text-sm text-gray-500 mb-6 max-w-sm mx-auto">
              You haven&apos;t placed any orders so far. Explore our products and
              place your first order!
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0aad0a] hover:bg-[#088c08] text-white font-semibold text-sm rounded-xl transition shadow-sm"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order, orderIdx) => {
              const orderRef =
                order.id ??
                (order._id ? order._id.slice(-6) : `ORD-${orderIdx + 1}`);

              return (
                <div
                  key={order._id || String(order.id) || `order-${orderIdx}`}
                  className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden hover:border-gray-300 transition"
                >
                  {/* Order Header */}
                  <div className="bg-gray-50/90 px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                      <div>
                        <span className="text-gray-400">Order ID: </span>
                        <span className="font-mono font-bold text-gray-900">
                          #{orderRef}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-gray-500">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span>
                          {order.createdAt
                            ? new Date(order.createdAt).toLocaleDateString(
                                "en-US",
                                {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )
                            : "Recent"}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-gray-600">
                        <CreditCard className="w-4 h-4 text-gray-400" />
                        <span className="capitalize font-medium">
                          {order.paymentMethodType || "Cash"}
                        </span>
                      </div>
                    </div>

                    {/* Status Badges */}
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                          order.isPaid
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {order.isPaid ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Paid</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-3.5 h-3.5" />
                            <span>Unpaid</span>
                          </>
                        )}
                      </span>

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                          order.isDelivered
                            ? "bg-blue-100 text-blue-800"
                            : "bg-purple-100 text-purple-800"
                        }`}
                      >
                        {order.isDelivered ? "Delivered" : "Processing / In Transit"}
                      </span>
                    </div>
                  </div>

                  {/* Items & Address Body */}
                  <div className="p-6">
                    {/* Cart Items List */}
                    <div className="divide-y divide-gray-100">
                      {order.cartItems && Array.isArray(order.cartItems) && order.cartItems.map((item, itemIdx) => {
                        if (!item) return null;

                        const isPopulated =
                          item.product && typeof item.product === "object";
                        const prod = isPopulated ? item.product : null;
                        const prodTitle = prod?.title || "Purchased Item";
                        const prodImage = prod?.imageCover || null;
                        const prodId =
                          prod?._id ||
                          prod?.id ||
                          (typeof item.product === "string"
                            ? item.product
                            : "");
                        const itemPrice = item.price ?? prod?.price ?? 0;
                        const itemCount = item.count ?? 1;

                        return (
                          <div
                            key={item._id || `item-${itemIdx}`}
                            className="py-3 flex items-center justify-between gap-4"
                          >
                            <div className="flex items-center gap-4">
                              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                                {prodImage ? (
                                  <Image
                                    src={prodImage}
                                    alt={prodTitle}
                                    fill
                                    sizes="64px"
                                    className="object-contain p-1"
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                                    <ShoppingBag className="w-6 h-6" />
                                  </div>
                                )}
                              </div>
                              <div>
                                {prodId ? (
                                  <Link
                                    href={`/products/${prodId}`}
                                    className="text-sm font-semibold text-gray-800 hover:text-[#0aad0a] transition line-clamp-1"
                                  >
                                    {prodTitle}
                                  </Link>
                                ) : (
                                  <p className="text-sm font-semibold text-gray-800 line-clamp-1">
                                    {prodTitle}
                                  </p>
                                )}
                                <p className="text-xs text-gray-400 mt-0.5">
                                  Qty: {itemCount} × {itemPrice} EGP
                                </p>
                              </div>
                            </div>

                            <div className="text-right">
                              <span className="text-sm font-bold text-gray-900">
                                {itemCount * itemPrice} EGP
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Order Footer with Address & Grand Total */}
                    <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-gray-600">
                      {order.shippingAddress &&
                      (order.shippingAddress.details ||
                        order.shippingAddress.city ||
                        order.shippingAddress.phone) ? (
                        <div className="flex items-start gap-1.5">
                          <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-semibold text-gray-800">
                              Deliver to: {order.shippingAddress.city || "Standard Delivery"}
                            </p>
                            <p className="text-gray-500">
                              {[
                                order.shippingAddress.details,
                                order.shippingAddress.phone,
                              ]
                                .filter(Boolean)
                                .join(" • ")}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="text-gray-400 italic">
                          Standard Shipping
                        </div>
                      )}

                      <div className="sm:text-right">
                        <span className="text-xs text-gray-400 block">
                          Total Order Price
                        </span>
                        <span className="text-2xl font-extrabold text-[#0aad0a]">
                          {order.totalOrderPrice ?? 0} EGP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
