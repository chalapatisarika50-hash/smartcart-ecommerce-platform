# SmartCart E-Commerce Platform

SmartCart is a production-ready, feature-rich full-stack e-commerce application designed to provide a highly performant shopping experience for users, alongside a detailed statistics dashboard for store administrators. Built using a modern technical stack—**React.js, Express.js, TypeScript, Vite, Tailind CSS, and JWT**—the platform ensures seamless, secure operations.

To guarantee instant out-of-the-box local and preview execution (without requiring a sandboxed database container or external MongoDB cluster configuration), the backend implements a robust **Local JSON Database Persistence Engine** that mimics MongoDB's standard interfaces.

---

## 🚀 Key Features

### 👤 User Authentication
* **Register & Login**: Password hashing using `bcryptjs` and session tokens encoded using `jsonwebtoken (JWT)`.
* **Role-Based Access**: Role validation (`user` or `admin`) enforced via backend middlwares (`authMiddleware` and `adminMiddleware`).

### 🛍️ Shopper Experience
* **Product Catalog**: Live department filters, multi-term search query, and sorting metrics (price, rating, spotlight).
* **Feedback System**: Interactive 5-star product reviews and customized buyer feedback boards.
* **Persistent Wishlist**: Client-side storage tracking bookmarked accessories.
* **Seamless Cart**: Automated state syncing (guest users use browser LocalStorage; logged-in users synchronize cart objects to the server).
* **Robust Checkout**: Summary of line-items, tax (8%), shipping fee adjustments, and card inputs structured matching standard Stripe sandbox panels.
* **Timeline Orders**: View self-ordering inventory transactions and live delivery track metrics immediately.

### 🛡️ Store Administration
* **Analytical Bento Grid**: Live aggregated sales revenue, order books count, catalog quantities, and registered customer tracking.
* **Sales Distribution Meter**: Dynamic chart measuring category earnings percentage.
* **Interactive Live Timeline**: Sequential stream of completed invoice checkouts.
* **Inventory Control**: Live administrators can create, edit, delete, or hide products.
* **Department Registrar**: Create or remove listed categories in real-time.

---

## 📂 Project Architecture

```text
/
├── server.ts                 # Full-stack bootstrapped server (Express + Vite Proxy)
├── package.json              # Main project scripts and dependencies
├── tsconfig.json             # Global TypeScript structural config
├── vite.config.ts            # Vite asset compiling and proxy config
├── data/
│   └── db.json               # Auto-seeded local JSON database records (Users, Products, Orders)
├── server/
│   ├── db.ts                 # Local database storage query methods
│   ├── authMiddleware.ts     # JWT verify & Admin role validators
│   └── routes.ts             # REST API routers (Auth, Products, Cart, Orders, Admin)
└── src/
    ├── main.tsx              # React entry bootstrap
    ├── index.css             # Tailwind style imports
    ├── types.ts              # Share model interfaces (User, Product, Order, Category)
    ├── App.tsx               # State-driven UI router and general scaffold
    ├── components/
    │   ├── Navbar.tsx        # Navigation tracking sub-component
    │   ├── Footer.tsx        # Responsive site links board
    │   └── Toast.tsx         # Automated alerting pop-ups
    ├── context/
    │   └── AppContext.tsx    # State store (Auth methods, API updates, Cart synchronization)
    ├── services/
    │   └── api.ts            # Backend communication service wrapper
    └── pages/
        ├── Home.tsx          # Landing hero collections page
        ├── ProductListing.tsx# Advanced catalog filters page
        ├── ProductDetail.tsx # Review submitting and details card page
        ├── Cart.tsx          # Shopping bag checkout summary page
        ├── Checkout.tsx      # Secure delivery check and mock Stripe page
        ├── OrderSuccess.tsx  # Interactive order success checkout page
        ├── Login.tsx         # Sign-in authentication form
        ├── Register.tsx      # Sign-up registration credentials form
        ├── UserDashboard.tsx # Account profile and personal orders list
        ├── AdminDashboard.tsx# Bento statistics charts and analytics
        ├── ManageProducts.tsx# Stock listings editor and department categories add
        ├── ManageOrders.tsx  # Admin order-invoices status updater
        └── NotFound.tsx      # Fallback 404 router page
```

---

## 📈 Database Models

### 1. User Model
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Hashed with bcryptjs
  role: 'user' | 'admin';
  createdAt: string;
}
```

### 2. Product Model
```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  brand: string;
  image: string;
  stock: number;
  rating: number;
  reviews?: Rating[];
}
```

### 3. Cart System
```typescript
interface CartItem {
  id: string;
  productId?: string;
  quantity: number;
  product: Product;
}
```

### 4. Order Model
```typescript
interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  products: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  paymentMethod: 'COD' | 'Stripe';
  shippingAddress: {
    fullName: string;
    addressLine: string;
    city: string;
    postalCode: string;
    phone: string;
  };
  createdAt: string;
}
```

---

## 🔌 API Endpoints Map

### Auth Endpoints
* `POST /api/auth/register` - Create account and set JWT session token.
* `POST /api/auth/login` - Validate user credentials.
* `GET /api/auth/profile` - Resolve current user details securely.

### Products Endpoints
* `GET /api/products` - Retrieve catalogue, query strings, and departments.
* `GET /api/products/:id` - Fetch single item detail.
* `POST /api/products` - Instantiate new catalog listing (**Admin ONLY**).
* `PUT /api/products/:id` - Update existing product variables (**Admin ONLY**).
* `DELETE /api/products/:id` - Purge selected item from listings (**Admin ONLY**).
* `POST /api/products/:id/reviews` - Post customer star ratings.

### Cart Endpoints
* `GET /api/cart` - Fetch logged-in user's shopping cart.
* `POST /api/cart/add` - Sync specific items or quantity changes.
* `DELETE /api/cart/:id` - Remove reference item from cart.

### Order Endpoints
* `POST /api/orders` - Complete checkout and place order.
* `GET /api/orders` - View personal invoices (or all order lines if Admin).
* `PUT /api/orders/:id/status` - Update shipping tracking logs (**Admin ONLY**).

### Admin Dashboard Endpoints
* `GET /api/admin/analytics` - Pull aggregates, category charts, and invoice feeds.
* `GET /api/admin/users` - View current shoppers database.
* `GET /api/admin/categories` - Resolve listed store categories.
* `POST /api/admin/categories` - Create custom store department.
* `DELETE /api/admin/categories/:id` - Remove empty or listed department category.

---

## 🛠️ Commands

### Dev Startup
Launches Vite compilation and Express server on Port 3000 simultaneously:
```bash
npm run dev
```

### Build Production Bundle
```bash
npm run build
```

---

## 🔒 Security Implementations

1. **Password Encryption**: All password credential registers are instantly salted using `bcrypt.genSalt()` and hashed before database writes.
2. **Access Middleware Guard**: Validates bearer token header signature (`Bearer <jwt>`). Rejects malicious or expired queries automatically with `401 Unauthorized`.
3. **Role Enforcement**: Prevents normal consumers from accessing admin analytic, order tracking statuses, or inventory CRUD endpoints with explicit `403 Forbidden` limits.
4. **Resilient Sanitization**: Inputs are typed and validated directly within express handlers (ensures prices, categories, and IDs undergo type conversion checks).
