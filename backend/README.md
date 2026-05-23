# SmartCart Backend

Production-ready, robust E-Commerce API built with Node.js, Express, and MongoDB. Includes secure JWT Role-Based Authentication, Cart & Pricing recalculation engines, stock subtraction safety hooks, and dashboard business metrics.

---

## 🛠️ Technology Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js (v4.21+)
- **Database Mapping**: MongoDB & Mongoose ODM
- **Security Check**: bcryptjs (for password hashing) & JSONWebToken (secure header signature validation)
- **Image handling**: Multer middleware (restricted multipart files verification)
- **Input sanitize**: express-validator middleware list
- **Policy Control**: CORS (Cross-Origin Resource Sharing)

---

## 📂 Project Structure

```text
backend/
├── config/
│   └── db.js                 # MongoDB connection logic
├── controllers/
│   ├── authController.js     # User authentication endpoints
│   ├── productController.js  # Product management actions
│   ├── cartController.js     # User Cart operations
│   ├── orderController.js    # Order Placement and status logic
│   └── adminController.js    # Administration panel & stats
├── middleware/
│   ├── authMiddleware.js     # Verify bearer JWT tokens
│   ├── adminMiddleware.js    # Verify Administrator privileges
│   └── errorHandler.js       # Express centralized error wrapper
├── models/
│   ├── User.js               # User Schema
│   ├── Product.js            # Product Schema with Reviews
│   ├── Cart.js               # Cart items with totals
│   └── Order.js              # Order records
├── routes/
│   ├── authRoutes.js         # /api/auth Routing
│   ├── productRoutes.js      # /api/products Routing
│   ├── cartRoutes.js         # /api/cart Routing
│   ├── orderRoutes.js        # /api/orders Routing
│   └── adminRoutes.js        # /api/admin Routing
├── uploads/                  # Generated dynamic storage directory
├── .env.example              # Sample environment profile
└── server.js                 # Main server entrypoint
```

---

## 🚀 Setup Instructions

Follow these five simple steps to run the SmartCart Backend:

### 1. Extract to folder
Navigate inside the backend directory:
```bash
cd backend
```

### 2. Install Project Dependencies
Use npm to download Mongoose, Multer, JWT, and other modules:
```bash
npm install
```

### 3. Create Environment Profile
Duplicate `.env.example` to establish configuration credentials:
```bash
cp .env.example .env
```
Open the `.env` file and set your custom values:
- Set `MONGO_URI` to your Mongoose Atlas or local database instance string.
- Update `JWT_SECRET` to a unique private string.

### 4. Seed First Admin Account (Optional DB Setup)
By default, the application registers any new user. You can also change a user's role to `'admin'` directly in your Atlas Collection dashboard to unlock dashboard views.

### 5. Boot Development Server
Run the live hot-reloaded development portal via `nodemon`:
```bash
npm run dev
```
The console will log database connection state and declare startup port listener:
```text
SmartCart Backend Server running on port 5000...
Mode: development
MongoDB Database Connected successfully: cluster0-instance.mongodb.net
```

---

## 🛡️ Secure API Routes Checklist

### 1. Authentication Pathways (`/api/auth`)
*   `POST /api/auth/register` - Create standard membership profile.
*   `POST /api/auth/login` - Authenticates user & yields bearer JWT token.
*   `GET /api/auth/profile` - Retrieves active authenticated user details. [Requires JWT Auth]

### 2. Product Catalog Pathways (`/api/products`)
*   `GET  /api/products` - Returns paginated, searchable, categories-filtered list. [Public]
*   `GET  /api/products/:id` - View full single-item details. [Public]
*   `POST /api/products` - Adds item + image attachments. [Requires Admin JWT]
*   `PUT  /api/products/:id` - Updates product information. [Requires Admin JWT]
*   `DELETE /api/products/:id` - Deletes product. [Requires Admin JWT]

### 3. Shopping Cart Pathways (`/api/cart`)
*   `GET    /api/cart` - Returns current items list, product info, and total price. [Requires JWT Auth]
*   `POST   /api/cart/add` - Appends item or increments quantity. [Requires JWT Auth]
*   `PUT    /api/cart/update` - Sets direct cart item quantity. [Requires JWT Auth]
*   `DELETE /api/cart/remove/:id` - Drops product from cart. [Requires JWT Auth]
*   `DELETE /api/cart` - Clears out shopping cart. [Requires JWT Auth]

### 4. Booking Order Pathways (`/api/orders`)
*   `POST   /api/orders` - Checkout items, subtract store stocks, and clears cart. [Requires JWT Auth]
*   `GET    /api/orders` - View historical orders index for customer. [Requires JWT Auth]
*   `GET    /api/orders/:id` - Inspect specific order slip. [Requires JWT Auth / Owner Check]
*   `PUT    /api/orders/status/:id` - Status updater (Processing, Shipped, Shipped). [Requires Admin JWT]

### 5. Console Dashboard Pathways (`/api/admin`) [Requires Admin JWT]
*   `GET /api/admin/users` - List all registered user accounts.
*   `GET /api/admin/orders` - Manage complete transaction list globally.
*   `GET /api/admin/stats` - Pull aggregate financial totals and inventory low-stock counts.

---

## 🧪 cURL Testing Examples

### 1. Registration (`POST /api/auth/register`)
```bash
curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"name": "Alice Green", "email": "alice@gmail.com", "password": "alicepassword123", "phone": "555-0155"}'
```

### 2. Login (`POST /api/auth/login`)
```bash
curl -X POST http://localhost:5000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email": "alice@gmail.com", "password": "alicepassword123"}'
```
*Note: Copy the `token` string returned here in order to authorize private endpoints below.*

### 3. Fetching User Profile (`GET /api/auth/profile`)
```bash
curl -X GET http://localhost:5050/api/auth/profile \
     -H "Authorization: Bearer <PASTE_YOUR_COPIED_TOKEN_HERE>"
```

### 4. Create Product with files (`POST /api/products`)
```bash
curl -X POST http://localhost:5000/api/products \
     -H "Authorization: Bearer <PASTE_YOUR_ADMIN_TOKEN_HERE>" \
     -F "name=Smart Gaming Keyboard" \
     -F "description=Mechanical RGB clicks" \
     -F "price=89.99" \
     -F "category=Electronics" \
     -F "brand=Keychron" \
     -F "stock=32" \
     -F "image=@/path/to/keyboard.png"
```

### 5. Checking Out Cart (`POST /api/orders`)
```bash
curl -X POST http://localhost:5000/api/orders \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer <PASTE_YOUR_COPIED_TOKEN_HERE>" \
     -d '{
       "paymentMethod": "Credit Card",
       "shippingAddress": {
         "fullName": "Alice Green",
         "addressLine": "789 Emerald Rd, Apt C",
         "city": "Seattle",
         "postalCode": "98101",
         "phone": "555-0155"
       }
     }'
```
