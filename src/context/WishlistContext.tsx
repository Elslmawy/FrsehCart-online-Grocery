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
import { Product } from "@/types";
import { useAuth } from "./AuthContext";
import toast from "react-hot-toast";

interface WishlistContextType {
  wishlist: Product[];
  wishlistIds: string[];
  isLoading: boolean;
  isActionLoading: boolean;
  isInWishlist: (productId: string) => boolean;
  addToWishlist: (productId: string) => Promise<boolean>;
  removeFromWishlist: (productId: string) => Promise<boolean>;
  getLoggedUserWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(
  undefined
);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const { token } = useAuth();
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isActionLoading, setIsActionLoading] = useState<boolean>(false);

  const getLoggedUserWishlist = useCallback(async () => {
    if (!token) {
      setWishlist([]);
      setWishlistIds([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.get("/wishlist");
      if (response.data?.status === "success") {
        const items: Product[] = response.data.data || [];
        setWishlist(items);
        setWishlistIds(items.map((item) => item._id || item.id));
      }
    } catch (err) {
      console.error("Error fetching wishlist:", err);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      getLoggedUserWishlist();
    } else {
      setWishlist([]);
      setWishlistIds([]);
    }
  }, [token, getLoggedUserWishlist]);

  const isInWishlist = (productId: string): boolean => {
    return wishlistIds.includes(productId);
  };

  const addToWishlist = async (productId: string): Promise<boolean> => {
    if (!token) {
      toast.error("Please login first to add items to your wishlist");
      return false;
    }

    setIsActionLoading(true);
    try {
      const response = await api.post("/wishlist", { productId });
      if (response.data?.status === "success") {
        // response.data.data contains array of ids in wishlist
        const updatedIds: string[] = response.data.data || [];
        setWishlistIds(updatedIds);
        // Refresh full wishlist items list
        getLoggedUserWishlist();
        toast.success(
          response.data.message || "Added to wishlist successfully"
        );
        return true;
      }
      return false;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(
        error?.response?.data?.message || "Failed to add to wishlist"
      );
      return false;
    } finally {
      setIsActionLoading(false);
    }
  };

  const removeFromWishlist = async (productId: string): Promise<boolean> => {
    if (!token) return false;

    setIsActionLoading(true);
    try {
      const response = await api.delete(`/wishlist/${productId}`);
      if (response.data?.status === "success") {
        const updatedIds: string[] = response.data.data || [];
        setWishlistIds(updatedIds);
        setWishlist((prev) =>
          prev.filter((item) => (item._id || item.id) !== productId)
        );
        toast.success(
          response.data.message || "Removed from wishlist successfully"
        );
        return true;
      }
      return false;
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(
        error?.response?.data?.message || "Failed to remove from wishlist"
      );
      return false;
    } finally {
      setIsActionLoading(false);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistIds,
        isLoading,
        isActionLoading,
        isInWishlist,
        addToWishlist,
        removeFromWishlist,
        getLoggedUserWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};
