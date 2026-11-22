# FreshCart — Modern E-Commerce Web Application 🛒

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![State Management](https://img.shields.io/badge/State-React_Context-brightgreen)](#state-management)

A full-featured, responsive, production-ready E-Commerce web application built with **Next.js (App Router)**, **React 19**, and **Tailwind CSS v4**, connected to the Route Misr E-Commerce RESTful API.

---

## 🌟 Key Features

### 1. 🔐 Complete Authentication & Profile Management
- **User Registration**: Client-side validation using **Formik + Yup** (validating email, Egyptian phone numbers `010/011/012/015`, password confirmation).
- **Secure Sign-in**: Automatic JWT storage and bearer token interception.
- **3-Step Forgot Password Wizard**:
  1. Request reset code to email (`POST /auth/forgotPasswords`).
  2. Verify 6-digit code (`POST /auth/verifyResetCode`).
  3. Set new password (`PUT /auth/resetPassword`).
- **Account Settings**: Update user profile credentials (`PUT /users/updateMe`) and change passwords (`PUT /users/changeMyPassword`).
- **Protected Routes**: Custom route guard automatically redirecting unauthenticated visitors to `/login`.

### 2. 🏪 Storefront & Catalog Experience
- **Interactive Homepage**:
  - Auto-playing Hero carousel paired with high-converting promotional banners.
  - Category slider powered by **Swiper**.
  - Value proposition strip (Free shipping, secure payments, 24/7 support, easy returns).
  - Popular products showcase with live search filter.
  - Featured brands grid.
- **Product Listing & Discovery**:
  - Live search by product title.
  - Sorting by price (Low to High, High to Low) and customer ratings.
  - Server-paginated navigation.
- **Product Details Page**:
  - Multi-image interactive gallery with thumbnail previews.
  - Discount badges with automated percentage calculation.
  - Stock quantity indicator and units sold tracker.
  - Quantity selector before adding to cart.
  - Related products from the same category.
- **Categories & Subcategories**: Browse all main categories or explore specialized subcategory collections.
- **Brands Directory**: Discover official catalog products grouped by brand.

### 3. 🛍️ Shopping Cart & Wishlist
- **Cart Management**: Real-time cart counter badge in the navbar, quantity increment/decrement, single item removal, clear entire cart, and order summary breakdown.
- **Interactive Wishlist**: $O(1)$ heart toggle state on all product cards; dedicated wishlist management view to move items straight into the cart.

### 4. 💳 Multi-Method Checkout & Order Tracking
- **Flexible Shipping**: Enter street details, phone, and city, or 1-click select from saved account addresses (`GET /addresses`).
- **Payment Options**:
  - **Cash on Delivery**: instant order placement (`POST /orders/:cartId`).
  - **Online Payment**: direct integration with **Stripe Checkout** (`POST /orders/checkout-session/:cartId?url=...`).
- **Order Confirmation**: Clean success feedback screen with order reference IDs.
- **Order History (`/allorders`)**: Detailed tracking view displaying purchased products, pricing, payment methods, delivery state, and payment badges.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + `@tailwindcss/postcss`
- **State Management**: Pure **React Context API** (`AuthContext`, `CartContext`, `WishlistContext`)
- **Forms & Validation**: [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup)
- **HTTP Client**: [Axios](https://axios-http.com/) (with custom token interceptors)
- **Carousels**: [Swiper](https://swiperjs.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)
- **JWT Handling**: `jwt-decode`

---

## 📁 Directory Structure

```
src/
├── app/
│   ├── layout.tsx                # Root layout with providers, toaster, navbar & footer
│   ├── page.tsx                  # Storefront Homepage
│   ├── not-found.tsx             # Custom 404 page
│   ├── login/page.tsx            # Login page
│   ├── register/page.tsx         # Register page
│   ├── forgot-password/page.tsx  # 3-step Password Recovery
│   ├── change-password/page.tsx  # Account & Security Settings
│   ├── products/
│   │   ├── page.tsx              # Products catalog with search & pagination
│   │   └── [id]/page.tsx         # Product details with gallery & related items
│   ├── categories/
│   │   ├── page.tsx              # Categories listing & subcategories explorer
│   │   └── [id]/page.tsx         # Category products listing
│   ├── brands/
│   │   ├── page.tsx              # Brands listing & search
│   │   └── [id]/page.tsx         # Brand products listing
│   ├── cart/page.tsx             # Shopping Cart view
│   ├── wishlist/page.tsx         # Wishlist management
│   ├── checkout/page.tsx         # Shipping address form & Payment selection
│   ├── order-success/page.tsx    # Order confirmation screen
│   └── allorders/page.tsx        # Order history & status tracking
├── components/
│   ├── Navbar.tsx                # Responsive navigation with badges & social links
│   ├── Footer.tsx                # Download links, payment partners, legal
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
git clone https://github.com/your-username/freshcart.git
cd freshcart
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

### 4. Start development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for production
```bash
npm run build
npm start
```

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
