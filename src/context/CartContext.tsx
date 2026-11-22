"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import api from "@/lib/api";
import { CartData } from "@/types";
import { useAuth } from "./AuthContext";
import toast from "react-hot-toast";

interface CartContextType {
  cartData: CartData | null;
  numOfCartItems: number;
  cartId: string | null;
  isLoading: boolean;
  isActionLoading: boolean;
  getLoggedUserCart: () => Promise<void>;
  addToCart: (productId: string) => Promise<boolean>;
  updateQuantity: (productId: string, count: number) => Promise<boolean>;
  removeItem: (productId: string) => Promise<boolean>;
  clearCart: () => Promise<boolean>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { token } = useAuth();
  const [cartData, setCartData] = useState<CartData | null>(null);
  const [numOfCartItems, setNumOfCartItems] = useState<number>(0);
  const [cartId, setCartId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isActionLoading, setIsActionLoading] = useState<boolean>(false);

  const getLoggedUserCart = useCallback(async () => {
    if (!token) {
      setCartData(null);
      setNumOfCartItems(0);
      setCartId(null);
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.get("/cart");
      if (response.data?.status === "success") {
        setCartData(response.data.data);
        setNumOfCartItems(response.data.numOfCartItems || 0);
        setCartId(response.data.cartId || response.data.data?._id || null);
      }
    } catch (err: unknown) {
      // 404 means user has empty/no cart yet
      const error = err as { response?: { status?: number; data?: { message?: string } } };
      if (error?.response?.status === 404) {
        setCartData(null);
        setNumOfCartItems(0);
        setCartId(null);
      } else {
        console.error("Error fetching cart:", err);
      }
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      getLoggedUserCart();
    } else {
      setCartData(null);
      setNumOfCartItems(0);
      setCartId(null);
    }
  }, [token, getLoggedUserCart]);

  const addToCart = async (productId: string): Promise<boolean> => {
    if (!token) {
      toast.error("Please login first to add items to your cart");
      return false;
    }

    setIsActionLoading(true);
    try {
      const response = await api.post("/cart", { productId });
      if (response.data?.status === "success") {
        setCartData(response.data.data);
        setNumOfCartItems(response.data.numOfCartItems || 0);
        setCartId(response.data.cartId || response.data.data?._id || null);
        toast.success(response.data.message || "Added to cart successfully!");
        return true;
      }
      return false;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(
        error?.response?.data?.message || "Failed to add product to cart"
      );
      return false;
    } finally {
      setIsActionLoading(false);
    }
  };

  const updateQuantity = async (
    productId: string,
    count: number
  ): Promise<boolean> => {
    if (!token) return false;
    if (count < 1) {
      return removeItem(productId);
    }

    setIsActionLoading(true);
    try {
      const response = await api.put(`/cart/${productId}`, { count });
      if (response.data?.status === "success") {
        setCartData(response.data.data);
        setNumOfCartItems(response.data.numOfCartItems || 0);
        setCartId(response.data.cartId || response.data.data?._id || null);
        toast.success("Cart updated successfully");
        return true;
      }
      return false;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error?.response?.data?.message || "Failed to update item");
      return false;
    } finally {
      setIsActionLoading(false);
    }
  };

  const removeItem = async (productId: string): Promise<boolean> => {
    if (!token) return false;

    setIsActionLoading(true);
    try {
      const response = await api.delete(`/cart/${productId}`);
      if (response.data?.status === "success") {
        setCartData(response.data.data);
        setNumOfCartItems(response.data.numOfCartItems || 0);
        setCartId(response.data.cartId || response.data.data?._id || null);
        toast.success("Item removed from cart");
        return true;
      }
      return false;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(
        error?.response?.data?.message || "Failed to remove item from cart"
      );
      return false;
    } finally {
      setIsActionLoading(false);
    }
  };

  const clearCart = async (): Promise<boolean> => {
    if (!token) return false;

    setIsActionLoading(true);
    try {
      const response = await api.delete("/cart");
      if (
        response.data?.message === "success" ||
        response.data?.status === "success"
      ) {
        setCartData(null);
        setNumOfCartItems(0);
        setCartId(null);
        toast.success("Cart cleared");
        return true;
      }
      return false;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error?.response?.data?.message || "Failed to clear cart");
      return false;
    } finally {
      setIsActionLoading(false);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartData,
        numOfCartItems,
        cartId,
        isLoading,
        isActionLoading,
        getLoggedUserCart,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
