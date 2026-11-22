import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "FreshCart - Online Grocery & Shopping",
    template: "%s | FreshCart",
  },
  description:
    "FreshCart - Your one-stop shop for fresh groceries, electronics, fashion, and daily essentials.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-gray-900 antialiased selection:bg-[#0aad0a] selection:text-white"
      >
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 3500,
                  style: {
                    background: "#333",
                    color: "#fff",
                    borderRadius: "8px",
                    fontSize: "14px",
                  },
                  success: {
                    iconTheme: {
                      primary: "#0aad0a",
                      secondary: "#fff",
                    },
                  },
                }}
              />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
