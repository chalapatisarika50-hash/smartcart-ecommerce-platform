import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from './db';
import { authMiddleware, adminMiddleware, AuthenticatedRequest } from './authMiddleware';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'smart_cart_super_secret_key_2026';

// ==========================================
// 1. AUTHENTICATION ENDPOINTS
// ==========================================

// POST /api/auth/register
router.post('/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ message: 'Name, email and password are required.' });
      return;
    }

    const existingUser = db.getUserByEmail(email);
    if (existingUser) {
      res.status(400).json({ message: 'Email is already registered.' });
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // First registered user gets Admin role, others get User
    const isFirstUser = db.getUsers().length === 0;
    const role = isFirstUser ? 'admin' : 'user';

    const newUser = db.createUser({
      name,
      email,
      password: passwordHash,
      role
    });

    const token = jwt.sign(
      { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        createdAt: newUser.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration.' });
  }
});

// POST /api/auth/login
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required.' });
      return;
    }

    const user = db.getUserByEmail(email);
    if (!user) {
      res.status(400).json({ message: 'Invalid credentials.' });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(400).json({ message: 'Invalid credentials.' });
      return;
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during login.' });
  }
});

// GET /api/auth/profile
router.get('/auth/profile', authMiddleware, (req: AuthenticatedRequest, res) => {
  if (!req.user) {
    res.status(404).json({ message: 'User session not found.' });
    return;
  }
  const userDetails = db.getUserById(req.user.id);
  if (!userDetails) {
    res.status(404).json({ message: 'User details not found in database.' });
    return;
  }
  res.json({
    user: {
      id: userDetails.id,
      name: userDetails.name,
      email: userDetails.email,
      role: userDetails.role,
      createdAt: userDetails.createdAt
    }
  });
});


// ==========================================
// 2. PRODUCT ENDPOINTS
// ==========================================

// GET /api/products (Retrieve listed products and supported categories)
router.get('/products', (req, res) => {
  try {
    let products = db.getProducts();
    const categories = db.getCategories();

    // Filtering by category
    const { category, search } = req.query;
    if (category) {
      products = products.filter(p => p.category.toLowerCase() === (category as string).toLowerCase());
    }

    // Searching
    if (search) {
      const q = (search as string).toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) || 
        p.brand.toLowerCase().includes(q)
      );
    }

    res.json({ products, categories });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving products.' });
  }
});

// GET /api/products/:id (Get product detail)
router.get('/products/:id', (req, res) => {
  try {
    const product = db.getProductById(req.params.id);
    if (!product) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }
    res.json({ product });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving product detail.' });
  }
});

// POST /api/products (Create new product - Admin only)
router.post('/products', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const { name, description, price, discountPrice, category, brand, image, stock } = req.body;

    if (!name || !price || !category || !brand || stock === undefined) {
      res.status(400).json({ message: 'Name, price, category, brand, and stock are required.' });
      return;
    }

    const doublePrice = parseFloat(price);
    const doubleDiscount = discountPrice ? parseFloat(discountPrice) : undefined;
    const intStock = parseInt(stock, 10);

    const newProduct = db.createProduct({
      name,
      description: description || '',
      price: doublePrice,
      discountPrice: doubleDiscount,
      category,
      brand,
      image: image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
      stock: intStock,
      rating: 0,
      reviews: []
    });

    // Make sure category exists
    db.createCategory(category);

    res.status(201).json({ product: newProduct });
  } catch (error) {
    res.status(500).json({ message: 'Error creating product.' });
  }
});

// PUT /api/products/:id (Update product - Admin only)
router.put('/products/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const doublePrice = req.body.price ? parseFloat(req.body.price) : undefined;
    const doubleDiscount = req.body.discountPrice !== undefined ? (req.body.discountPrice ? parseFloat(req.body.discountPrice) : undefined) : undefined;
    const intStock = req.body.stock !== undefined ? parseInt(req.body.stock, 10) : undefined;

    const updates: any = { ...req.body };
    if (doublePrice !== undefined) updates.price = doublePrice;
    if (doubleDiscount !== undefined) updates.discountPrice = doubleDiscount;
    if (intStock !== undefined) updates.stock = intStock;

    const updated = db.updateProduct(req.params.id, updates);
    if (!updated) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }

    if (req.body.category) {
      db.createCategory(req.body.category);
    }

    res.json({ product: updated });
  } catch (error) {
    res.status(500).json({ message: 'Error updating product.' });
  }
});

// DELETE /api/products/:id (Delete product - Admin only)
router.delete('/products/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const success = db.deleteProduct(req.params.id);
    if (!success) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }
    res.json({ message: 'Product deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product.' });
  }
});


// ==========================================
// 3. CART ENDPOINTS
// ==========================================

// GET /api/cart (Fetch user cart items)
router.get('/cart', authMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.user!.id;
    const cart = db.getCart(userId);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cart items.' });
  }
});

// POST /api/cart/add (Add or update item amount)
router.post('/cart/add', authMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.user!.id;
    const { productId, quantity } = req.body;

    if (!productId || quantity === undefined) {
      res.status(400).json({ message: 'Product ID and quantity are required.' });
      return;
    }

    const prod = db.getProductById(productId);
    if (!prod) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }

    const targetQuantity = parseInt(quantity, 10);
    const updatedCart = db.addToCart(userId, productId, targetQuantity);
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: 'Error updating cart item.' });
  }
});

// DELETE /api/cart/:id (Delete item from cart)
router.delete('/cart/:id', authMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.user!.id;
    const itemId = req.params.id;
    const updatedCart = db.removeFromCart(userId, itemId);
    res.json(updatedCart);
  } catch (error) {
    res.status(500).json({ message: 'Error removing cart item.' });
  }
});


// ==========================================
// 4. ORDER ENDPOINTS
// ==========================================

// POST /api/orders (Place new order)
router.post('/orders', authMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const userId = req.user!.id;
    const { products, totalAmount, paymentMethod, shippingAddress } = req.body;

    if (!products || !Array.isArray(products) || products.length === 0) {
      res.status(400).json({ message: 'At least one product is required to place an order.' });
      return;
    }

    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.addressLine || !shippingAddress.city || !shippingAddress.postalCode) {
      res.status(400).json({ message: 'Complete shipping address parameters are required.' });
      return;
    }

    const newOrder = db.createOrder({
      userId,
      userName: req.user!.name,
      userEmail: req.user!.email,
      products,
      totalAmount: parseFloat(totalAmount),
      status: 'Pending',
      paymentMethod: paymentMethod || 'COD',
      shippingAddress
    });

    // Clean user's database cart after ordering successfully
    db.clearCart(userId);

    res.status(201).json({ order: newOrder });
  } catch (error) {
    res.status(500).json({ message: 'Error placing your order.' });
  }
});

// GET /api/orders (Fetch lists of orders - User's own orders OR Admin gets all)
router.get('/orders', authMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const { id, role } = req.user!;
    let orders = db.getOrders();

    if (role !== 'admin') {
      orders = orders.filter(o => o.userId === id);
    }

    // Sort newer orders first
    orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving orders.' });
  }
});

// PUT /api/orders/:id/status (Set track status - Admin only)
router.put('/orders/:id/status', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      res.status(400).json({ message: 'Shipping status label is required.' });
      return;
    }

    const validStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      res.status(400).json({ message: 'Invalid order tracking status label.' });
      return;
    }

    const updated = db.updateOrderStatus(req.params.id, status as any);
    if (!updated) {
      res.status(404).json({ message: 'Order not found.' });
      return;
    }

    res.json({ order: updated });
  } catch (error) {
    res.status(500).json({ message: 'Error modification of order status.' });
  }
});


// ==========================================
// 5. ADDITIONAL ENGINE APIs (REVIEWS & ANALYTICS)
// ==========================================

// POST /api/products/:id/reviews (Add/edit review - Protected)
router.post('/products/:id/reviews', authMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const { rating, comment } = req.body;
    const productId = req.params.id;

    if (!rating || !comment) {
      res.status(400).json({ message: 'Rating weight and comment are required.' });
      return;
    }

    const numRating = parseFloat(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 5) {
      res.status(400).json({ message: 'Rating must be a decimal/number between 1 and 5.' });
      return;
    }

    const updatedProduct = db.addProductReview(productId, {
      userId: req.user!.id,
      userName: req.user!.name,
      rating: numRating,
      comment,
      createdAt: new Date().toISOString()
    });

    if (!updatedProduct) {
      res.status(404).json({ message: 'Product not found.' });
      return;
    }

    res.json({ product: updatedProduct });
  } catch (error) {
    res.status(500).json({ message: 'Error saving product review.' });
  }
});

// GET /api/admin/analytics (Sales dashboard aggregate - Admin Only)
router.get('/admin/analytics', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const products = db.getProducts();
    const orders = db.getOrders();
    const users = db.getUsers().filter(u => u.role === 'user');

    const totalSales = orders
      .filter(o => o.status !== 'Cancelled')
      .reduce((acc, o) => acc + o.totalAmount, 0);

    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalUsers = users.length;

    // sales by categories
    const categorySalesMap: Record<string, number> = {};
    for (const o of orders) {
      if (o.status === 'Cancelled') continue;
      for (const item of o.products) {
        const prod = products.find(p => p.id === item.productId);
        const category = prod ? prod.category : 'General';
        categorySalesMap[category] = (categorySalesMap[category] || 0) + (item.price * item.quantity);
      }
    }

    // Recent orders timelines
    const recentSales = orders
      .filter(o => o.status !== 'Cancelled')
      .slice(0, 10)
      .map(o => ({
        date: o.createdAt.split('T')[0],
        amount: o.totalAmount
      }));

    res.json({
      totalSales: parseFloat(totalSales.toFixed(2)),
      totalOrders,
      totalProducts,
      totalUsers,
      salesByCategory: categorySalesMap,
      recentSales
    });
  } catch (error) {
    res.status(500).json({ message: 'Error compiling sales analytics.' });
  }
});

// GET /api/admin/categories (Fetch listed categories - Admin utility)
router.get('/admin/categories', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    res.json(db.getCategories());
  } catch (error) {
    res.status(500).json({ message: 'Error fetching admin categories.' });
  }
});

// POST /api/admin/categories (Create listed category - Admin Only)
router.post('/admin/categories', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const { name } = req.body;
    if (!name || name.trim() === '') {
      res.status(400).json({ message: 'Category name is required.' });
      return;
    }
    const cat = db.createCategory(name.trim());
    res.status(201).json(cat);
  } catch (error) {
    res.status(500).json({ message: 'Error adding category.' });
  }
});

// DELETE /api/admin/categories/:id (Delete listed category - Admin Only)
router.delete('/admin/categories/:id', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const status = db.deleteCategory(req.params.id);
    if (!status) {
      res.status(404).json({ message: 'Category not found.' });
      return;
    }
    res.json({ message: 'Category deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting category.' });
  }
});

// GET /api/admin/users (Admin gets list of users)
router.get('/admin/users', authMiddleware, adminMiddleware, (req: AuthenticatedRequest, res) => {
  try {
    const users = db.getUsers().map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      createdAt: u.createdAt
    }));
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error pulling users directory.' });
  }
});

export default router;
