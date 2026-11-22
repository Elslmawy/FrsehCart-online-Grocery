"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAuth } from "@/context/AuthContext";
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
  CheckCircle,
  Clock,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

export default function AllOrdersPage() {
  const { userId, token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    let resolvedUserId = userId;

    if (!resolvedUserId && token) {
      try {
        const decoded = jwtDecode<{ id: string }>(token);
        resolvedUserId = decoded.id;
      } catch {
        // failed decode
      }
    }

    if (!resolvedUserId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/orders/user/${resolvedUserId}`);
      // The API returns an array directly or { data: [...] }
      const data = Array.isArray(res.data) ? res.data : res.data?.data || [];
      // Sort newest first
      data.sort(
        (a: Order, b: Order) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setOrders(data);
    } catch (err: unknown) {
      console.error("Error fetching orders:", err);
      setError("Failed to load your orders.");
    } finally {
      setLoading(false);
    }
  }, [userId, token]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return (
    <ProtectedRoute>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-2">
            <Package className="w-6 h-6 text-[#0aad0a]" />
            <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Track and view your recent orders and delivery status.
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
              You haven&apos;t placed any orders so far. Start exploring our
              products to place your first order!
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
            {orders.map((order) => (
              <div
                key={order._id || order.id}
                className="bg-white rounded-3xl border border-gray-200 shadow-xs overflow-hidden"
              >
                {/* Order Header */}
                <div className="bg-gray-50/80 px-6 py-4 border-b border-gray-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                    <div>
                      <span className="text-gray-400">Order ID: </span>
                      <span className="font-bold text-gray-900">
                        #{order.id || order._id?.slice(-6)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-gray-500">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-gray-600">
                      <CreditCard className="w-4 h-4 text-gray-400" />
                      <span className="capitalize font-medium">
                        {order.paymentMethodType}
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
                          <CheckCircle className="w-3.5 h-3.5" />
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
                      {order.isDelivered ? "Delivered" : "In Transit"}
                    </span>
                  </div>
                </div>

                {/* Items & Address Body */}
                <div className="p-6">
                  {/* Cart Items Grid */}
                  <div className="divide-y divide-gray-100">
                    {order.cartItems?.map((item) => {
                      const prod = item.product;
                      if (!prod) return null;
                      return (
                        <div
                          key={item._id}
                          className="py-3 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-4">
                            <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                              <Image
                                src={prod.imageCover}
                                alt={prod.title}
                                fill
                                className="object-contain p-1"
                              />
                            </div>
                            <div>
                              <Link
                                href={`/products/${prod._id || prod.id}`}
                                className="text-sm font-semibold text-gray-800 hover:text-[#0aad0a] transition line-clamp-1"
                              >
                                {prod.title}
                              </Link>
                              <p className="text-xs text-gray-400 mt-0.5">
                                Qty: {item.count} × {item.price} EGP
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-sm font-bold text-gray-900">
                              {item.count * item.price} EGP
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Order Footer with Address & Grand Total */}
                  <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-gray-600">
                    {order.shippingAddress && (
                      <div className="flex items-start gap-1.5">
                        <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-gray-800">
                            Deliver to: {order.shippingAddress.city}
                          </p>
                          <p className="text-gray-500">
                            {order.shippingAddress.details} •{" "}
                            {order.shippingAddress.phone}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="sm:text-right">
                      <span className="text-xs text-gray-400 block">
                        Total Amount
                      </span>
                      <span className="text-xl font-extrabold text-[#0aad0a]">
                        {order.totalOrderPrice} EGP
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
