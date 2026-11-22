<div align="center">

# 🛒 FreshCart — Modern E-Commerce Web Application

**A blazing-fast, responsive, production-ready E-Commerce platform built with Next.js 16 (App Router), React 19, and Tailwind CSS v4.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-22c55e?style=for-the-badge&logo=github)](https://elslmawy.github.io/FrsehCart-online-Grocery/)
[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

[🌐 View Live Demo](https://elslmawy.github.io/FrsehCart-online-Grocery/) • [Report Bug](https://github.com/Elslmawy/FrsehCart-online-Grocery/issues) • [Request Feature](https://github.com/Elslmawy/FrsehCart-online-Grocery/issues)

</div>

---

## 📖 Overview

**FreshCart** is a modern e-commerce web application designed to deliver an exceptional shopping experience. It incorporates real-world features including complete authentication, catalog browsing, live search & filtering, shopping cart, dynamic wishlist, multi-option checkout (Cash on Delivery & Stripe), and comprehensive order history tracking.

Connected directly to the **Route Misr E-Commerce RESTful API**.

---

## ✨ Features & Functionality

### 🔐 1. Authentication & Security
- **User Registration**: Client-side form validation via **Formik + Yup** (enforcing Egyptian mobile format `01[0125][0-9]{8}`, matching passwords, and email standards).
- **Secure Login**: JWT token generation and storage in `localStorage`. Automated authorization header injection (`token: <jwt>`) across all protected endpoints using custom **Axios Interceptors**.
- **3-Step Password Recovery**:
  1. *Request Code*: sends OTP code to registered email (`POST /auth/forgotPasswords`).
  2. *Verify Code*: validates 6-digit OTP code (`POST /auth/verifyResetCode`).
  3. *Set New Password*: updates password securely (`PUT /auth/resetPassword`).
- **Account Settings**: Change current password (`PUT /users/changeMyPassword`) and update user profile info (`PUT /users/updateMe`).
- **Protected Routes**: Custom route guard automatically redirecting unauthenticated visitors to `/login`.

### 🛍️ 2. Storefront & Catalog
- **Interactive Homepage**:
  - Auto-playing Hero carousel paired with static high-converting promo banners.
  - Responsive Category slider powered by **Swiper**.
  - Value proposition strip (Free Shipping, Secure Payments, 24/7 Support, Easy Returns).
  - Popular products grid with live search filtering.
  - Featured brands showcase.
- **Product Listing & Discovery**:
  - Live search by product title.
  - Sorting options: Price (Low to High, High to Low) and Top Rated.
  - Server-paginated navigation.
- **Product Details Page**:
  - Multi-image interactive gallery with thumbnail previews.
  - Automatic discount percentage calculator.
  - Stock quantity indicator and units sold counter.
  - Quantity counter selector before adding to cart.
  - Related products carousel from the same category.
- **Categories & Subcategories**: Browse all main store categories or explore specialized subcategory collections.
- **Brands Directory**: Discover official catalog products grouped by brand.

### 🛒 3. Cart & Wishlist Management
- **Shopping Cart**:
  - Real-time cart counter badge in the navigation bar.
  - Quantity increment/decrement with instant total calculation.
  - Remove single item or clear the entire cart.
  - Order summary breakdown with free shipping indicator.
- **Wishlist**:
  - $O(1)$ heart toggle state on all product cards with instant visual feedback.
  - Dedicated wishlist view allowing 1-click item transfer straight to the shopping cart.

### 💳 4. Checkout & Order Tracking
- **Flexible Shipping Address**: Enter street details, phone, and city, or 1-click select from saved account addresses (`GET /addresses`).
- **Payment Gateways**:
  - **Cash on Delivery**: Instant order placement (`POST /orders/:cartId`).
  - **Online Payment**: Seamless integration with **Stripe Checkout** (`POST /orders/checkout-session/:cartId?url=...`).
- **Order Confirmation**: Clean success feedback screen with order reference IDs.
- **Order History (`/allorders`)**: Comprehensive tracking portal displaying purchased products, pricing, payment methods, delivery status, and payment badges.

---

## 🛠️ Tech Stack & Libraries

| Technology | Purpose |
| :--- | :--- |
| **Next.js 16** | App Router, Server & Client Components, Turbopack, Static Export (`output: export`) |
| **React 19** | Modern UI components, Hooks, and Concurrent features |
| **TypeScript** | Strict type-safety across models, API responses, and context providers |
| **Tailwind CSS v4** | Modern utility-first CSS styling with `@tailwindcss/postcss` |
| **Context API** | Clean state management (`AuthContext`, `CartContext`, `WishlistContext`) without boilerplate |
| **Formik + Yup** | Robust form validation and error handling |
| **Axios** | HTTP client with automatic `token` header interceptors |
| **Swiper** | Touch-friendly responsive hero and category sliders |
| **Lucide React & React Icons** | Crisp modern SVG iconography |
| **React Hot Toast** | Elegant toast alerts for user feedback |
| **GitHub Actions** | Automated CI/CD deployment pipeline to GitHub Pages |

---

## 📂 Project Architecture

```
src/
├── app/
│   ├── layout.tsx                # Global layout with Context providers, Toaster, Navbar & Footer
│   ├── page.tsx                  # Storefront homepage
│   ├── not-found.tsx             # Custom 404 page
│   ├── login/page.tsx            # Login page (Formik + Yup)
│   ├── register/page.tsx         # Register page (Formik + Yup)
│   ├── forgot-password/page.tsx  # 3-step Password Recovery wizard
│   ├── change-password/page.tsx  # User credentials & password settings
│   ├── products/
│   │   ├── page.tsx              # Products catalog with search & pagination
│   │   └── [id]/                 # Product details (Server + Client wrapper with generateStaticParams)
│   ├── categories/
│   │   ├── page.tsx              # Categories listing & subcategories explorer
│   │   └── [id]/                 # Category products listing
│   ├── brands/
│   │   ├── page.tsx              # Brands listing & search
│   │   └── [id]/                 # Brand products listing
│   ├── cart/page.tsx             # Shopping Cart view
│   ├── wishlist/page.tsx         # Wishlist management
│   ├── checkout/page.tsx         # Shipping address form & Payment selection
│   ├── order-success/page.tsx    # Order confirmation screen
│   └── allorders/page.tsx        # Order history & status tracking
├── components/
│   ├── Navbar.tsx                # Responsive navigation with badges & social links
│   ├── Footer.tsx                # App download form, payment partners, app store badges
│   ├── ProductCard.tsx           # Product card with live heart wishlist toggle
│   ├── HomeHeroSlider.tsx        # Hero banner carousel & side promo cards
│   ├── HomeCategoriesSlider.tsx  # Swiper categories slider
│   ├── ProtectedRoute.tsx        # Route authentication wrapper
│   ├── LoadingSpinner.tsx        # Reusable spinner component
│   └── ErrorMessage.tsx          # Reusable error handler with retry action
├── context/
│   ├── AuthContext.tsx           # Global user authentication state
│   ├── CartContext.tsx           # Cart state & API actions
│   └── WishlistContext.tsx       # Wishlist state & sync
├── lib/
│   └── api.ts                    # Axios instance with automated token attachment
└── types/
    └── index.ts                  # TypeScript models and interfaces
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18.18+` or `v20+` / `v24+`
- npm, yarn, or pnpm

### 1. Clone the repository
```bash
git clone https://github.com/Elslmawy/FrsehCart-online-Grocery.git
cd FrsehCart-online-Grocery
```

### 2. Configure environment variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=https://ecommerce.routemisr.com/api/v1
```

### 3. Install dependencies
```bash
npm install
```

### 4. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production build
```bash
npm run build
```

---

## 🌐 Deployment

### GitHub Pages (Automated via GitHub Actions)
This project is configured with automated deployment to **GitHub Pages** via `.github/workflows/deploy.yml`.
- Builds static export (`output: export`) with `generateStaticParams()`.
- Automatically deploys on every push to `main`.

---

## 👨‍💻 Author

**Ahmed Elslmawy**
- GitHub: [@Elslmawy](https://github.com/Elslmawy)
- Project Repository: [FrsehCart-online-Grocery](https://github.com/Elslmawy/FrsehCart-online-Grocery)

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
