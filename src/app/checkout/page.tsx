"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useCart } from "@/context/CartContext";
import api from "@/lib/api";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import LoadingSpinner from "@/components/LoadingSpinner";
import {
  CreditCard,
  Banknote,
  MapPin,
  Phone,
  Building,
  ShieldCheck,
  Loader2,
  CheckCircle,
} from "lucide-react";

interface SavedAddress {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cartData, cartId, numOfCartItems, getLoggedUserCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState<"cash" | "online">("cash");
  const [loading, setLoading] = useState<boolean>(false);
  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>([]);
  const [saveAddressToAccount, setSaveAddressToAccount] = useState<boolean>(false);

  // Fetch saved user addresses from GET /addresses
  const fetchAddresses = useCallback(async () => {
    try {
      const res = await api.get("/addresses");
      if (res.data?.data) {
        setSavedAddresses(res.data.data);
      }
    } catch {
      // Ignore address list failure
    }
  }, []);

  useEffect(() => {
    fetchAddresses();
  }, [fetchAddresses]);

  const formik = useFormik({
    initialValues: {
      details: "",
      phone: "",
      city: "",
    },
    validationSchema: Yup.object({
      details: Yup.string()
        .min(5, "Please enter detailed address info")
        .required("Street and building details are required"),
      phone: Yup.string()
        .matches(
          /^01[0125][0-9]{8}$/,
          "Enter a valid Egyptian mobile number (e.g. 01012345678)"
        )
        .required("Phone number is required"),
      city: Yup.string().min(2).required("City is required"),
    }),
    onSubmit: async (values) => {
      if (!cartId) {
        toast.error("Your cart is empty or missing. Please add items first.");
        router.push("/cart");
        return;
      }

      setLoading(true);
      const shippingAddress = {
        details: values.details,
        phone: values.phone,
        city: values.city,
      };

      try {
        // Optionally save address to addresses list
        if (saveAddressToAccount) {
          try {
            await api.post("/addresses", {
              name: "Home",
              details: values.details,
              phone: values.phone,
              city: values.city,
            });
          } catch {
            // Ignore if duplicate
          }
        }

        if (paymentMethod === "cash") {
          // Cash on Delivery: POST /orders/:cartId
          const res = await api.post(`/orders/${cartId}`, {
            shippingAddress,
          });

          if (res.data?.status === "success") {
            const orderId = res.data.data?._id || res.data.data?.id;
            await getLoggedUserCart(); // reset cart in state
            toast.success("Order created successfully!");
            router.push(
              `/order-success?orderId=${orderId}&type=cash`
            );
          }
        } else {
          // Online Payment with Stripe: POST /orders/checkout-session/:cartId?url=...
          const origin = window.location.origin;
          const res = await api.post(
            `/orders/checkout-session/${cartId}?url=${origin}`,
            { shippingAddress }
          );

          if (res.data?.status === "success" && res.data.session?.url) {
            toast.loading("Redirecting to secure Stripe checkout...");
            window.location.href = res.data.session.url;
          } else {
            toast.error("Failed to generate payment session");
          }
        }
      } catch (err: unknown) {
        const error = err as {
          response?: { data?: { message?: string } };
        };
        toast.error(
          error?.response?.data?.message || "Failed to process your order"
        );
      } finally {
        setLoading(false);
      }
    },
  });

  const handleSelectSavedAddress = (addr: SavedAddress) => {
    formik.setFieldValue("details", addr.details || "");
    formik.setFieldValue("phone", addr.phone || "");
    formik.setFieldValue("city", addr.city || "");
    toast.success("Address loaded!");
  };

  if (!cartData && !loading) {
    return (
      <ProtectedRoute>
        <div className="max-w-xl mx-auto py-20 px-4 text-center">
          <LoadingSpinner text="Preparing checkout..." />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="text-sm text-gray-500 mt-1">
            Fill in your delivery address and choose your preferred payment
            method.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping Form & Payment Method (2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Saved Addresses Quick Pick */}
            {savedAddresses.length > 0 && (
              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <h3 className="text-sm font-bold text-gray-800 mb-3">
                  Use a Saved Address:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {savedAddresses.map((addr) => (
                    <button
                      key={addr._id}
                      type="button"
                      onClick={() => handleSelectSavedAddress(addr)}
                      className="p-3 text-left bg-white rounded-xl border border-gray-200 hover:border-[#0aad0a] transition cursor-pointer text-xs"
                    >
                      <p className="font-bold text-gray-900 truncate">
                        {addr.name || "Saved Address"}
                      </p>
                      <p className="text-gray-600 truncate">{addr.details}</p>
                      <p className="text-gray-400 mt-1">
                        {addr.city} • {addr.phone}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Address Form */}
            <form onSubmit={formik.handleSubmit} id="checkout-form">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs space-y-5">
                <h2 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#0aad0a]" />
                  <span>Delivery Address</span>
                </h2>

                <div>
                  <label
                    htmlFor="details"
                    className="block text-xs font-semibold text-gray-700 mb-1"
                  >
                    Street Details / Building / Apt
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <input
                      id="details"
                      type="text"
                      {...formik.getFieldProps("details")}
                      placeholder="e.g. 15 Tahrir Square, Apt 4"
                      className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-gray-300 focus:border-[#0aad0a] focus:outline-hidden"
                    />
                  </div>
                  {formik.touched.details && formik.errors.details && (
                    <p className="text-xs text-red-500 mt-1">
                      {formik.errors.details}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        id="phone"
                        type="tel"
                        {...formik.getFieldProps("phone")}
                        placeholder="01012345678"
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-gray-300 focus:border-[#0aad0a] focus:outline-hidden"
                      />
                    </div>
                    {formik.touched.phone && formik.errors.phone && (
                      <p className="text-xs text-red-500 mt-1">
                        {formik.errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="city"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      City / Governorate
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <Building className="w-4 h-4" />
                      </div>
                      <input
                        id="city"
                        type="text"
                        {...formik.getFieldProps("city")}
                        placeholder="e.g. Cairo"
                        className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-gray-300 focus:border-[#0aad0a] focus:outline-hidden"
                      />
                    </div>
                    {formik.touched.city && formik.errors.city && (
                      <p className="text-xs text-red-500 mt-1">
                        {formik.errors.city}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="saveAddress"
                    checked={saveAddressToAccount}
                    onChange={(e) => setSaveAddressToAccount(e.target.checked)}
                    className="w-4 h-4 text-[#0aad0a] focus:ring-[#0aad0a] rounded border-gray-300 cursor-pointer"
                  />
                  <label
                    htmlFor="saveAddress"
                    className="text-xs text-gray-600 cursor-pointer"
                  >
                    Save this address to my profile for future orders
                  </label>
                </div>
              </div>

              {/* Payment Methods Choice */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xs mt-6 space-y-4">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-[#0aad0a]" />
                  <span>Payment Method</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Cash on delivery */}
                  <div
                    onClick={() => setPaymentMethod("cash")}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition flex items-center justify-between ${
                      paymentMethod === "cash"
                        ? "border-[#0aad0a] bg-emerald-50/40"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#0aad0a] flex items-center justify-center">
                        <Banknote className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">
                          Cash on Delivery
                        </p>
                        <p className="text-xs text-gray-500">
                          Pay upon parcel arrival
                        </p>
                      </div>
                    </div>
                    {paymentMethod === "cash" && (
                      <CheckCircle className="w-5 h-5 text-[#0aad0a]" />
                    )}
                  </div>

                  {/* Online payment */}
                  <div
                    onClick={() => setPaymentMethod("online")}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition flex items-center justify-between ${
                      paymentMethod === "online"
                        ? "border-[#0aad0a] bg-emerald-50/40"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">
                          Pay Online
                        </p>
                        <p className="text-xs text-gray-500">
                          Visa, Mastercard (Stripe)
                        </p>
                      </div>
                    </div>
                    {paymentMethod === "online" && (
                      <CheckCircle className="w-5 h-5 text-[#0aad0a]" />
                    )}
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Right: Summary & Pay Button */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8 sticky top-28">
              <h2 className="text-lg font-bold text-gray-900 mb-5">
                Checkout Summary
              </h2>

              <div className="space-y-3 text-sm pb-5 border-b border-gray-200">
                <div className="flex justify-between text-gray-600">
                  <span>Items Count</span>
                  <span className="font-semibold text-gray-900">
                    {numOfCartItems}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping Cost</span>
                  <span className="font-semibold text-emerald-600">
                    FREE
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Payment Type</span>
                  <span className="font-semibold text-gray-900 capitalize">
                    {paymentMethod === "cash"
                      ? "Cash on Delivery"
                      : "Stripe Online"}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline py-5 border-b border-gray-200">
                <span className="text-base font-bold text-gray-900">
                  Grand Total
                </span>
                <span className="text-2xl font-extrabold text-[#0aad0a]">
                  {cartData?.totalCartPrice || 0} EGP
                </span>
              </div>

              <button
                type="submit"
                form="checkout-form"
                disabled={loading}
                className="w-full mt-6 py-4 px-4 bg-[#0aad0a] hover:bg-[#088c08] active:bg-[#077007] text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-2 shadow-sm cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processing Order...</span>
                  </>
                ) : (
                  <span>
                    {paymentMethod === "cash"
                      ? "Confirm Cash Order"
                      : "Proceed to Stripe Payment"}
                  </span>
                )}
              </button>

              <div className="flex items-center gap-2 text-xs text-gray-500 mt-5 justify-center">
                <ShieldCheck className="w-4 h-4 text-[#0aad0a]" />
                <span>100% Guaranteed Safe Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
