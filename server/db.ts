import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { User, Product, Order, Category, Rating } from '../src/types';

const DB_FILE = path.join(process.cwd(), 'data', 'db.json');

interface DatabaseSchema {
  users: any[];
  products: Product[];
  orders: Order[];
  categories: Category[];
  carts?: Record<string, { id: string; productId: string; quantity: number }[]>;
}

// Initial seed data
const initialCategories: Category[] = [
  { id: 'cat_1', categoryName: 'Electronics' },
  { id: 'cat_2', categoryName: 'Fashion' },
  { id: 'cat_3', categoryName: 'Home & Kitchen' },
  { id: 'cat_4', categoryName: 'Health & Beauty' },
  { id: 'cat_5', categoryName: 'Sports & Outdoors' }
];

const initialProducts: Product[] = [
  {
    id: 'prod_1',
    name: 'AeroSound Pro Noise-Cancelling Headphones',
    description: 'Immerse yourself in pure studio sound. Features active noise cancellation (ANC), 40-hour battery life, and spatial audio support with extra plush memory foam earcups.',
    price: 199.99,
    discountPrice: 159.99,
    category: 'Electronics',
    brand: 'AeroSound',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    stock: 15,
    rating: 4.8,
    reviews: [
      { userId: 'u_seed_1', userName: 'John Doe', rating: 5, comment: 'Incredible bass and noise cancelling!', createdAt: '2026-05-15T12:00:00Z' },
      { userId: 'u_seed_2', userName: 'Sarah Jenkins', rating: 4, comment: 'Comfortable to wear all day.', createdAt: '2026-05-18T15:30:00Z' }
    ]
  },
  {
    id: 'prod_2',
    name: 'Apex Running Trail Shoes',
    description: 'Engineered for rugged terrain. Features a dual-density midsole, carbon rubber outer grip, and fully breathable waterproof weave to keep your feet dry on long mountain trails.',
    price: 129.99,
    discountPrice: 109.99,
    category: 'Fashion',
    brand: 'ApexFit',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    stock: 22,
    rating: 4.5,
    reviews: [
      { userId: 'u_seed_1', userName: 'John Doe', rating: 4.5, comment: 'Excellent grip on wet rocks.', createdAt: '2026-05-10T09:12:00Z' }
    ]
  },
  {
    id: 'prod_3',
    name: 'SmartPulse Active Fitness Watch V2',
    description: 'Track your health in real time. Features blood oxygen monitoring, 24/7 heart rate tracker, built-in GPS, multi-sport activity coach, and elegant AMOLED display.',
    price: 249.99,
    discountPrice: 199.99,
    category: 'Electronics',
    brand: 'SmartPulse',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    stock: 8,
    rating: 4.2,
    reviews: [
      { userId: 'u_seed_2', userName: 'Sarah Jenkins', rating: 4, comment: 'Battery easily lasts a week.', createdAt: '2026-05-20T10:00:00Z' }
    ]
  },
  {
    id: 'prod_4',
    name: 'DripBrew Deluxe Espresso Machine',
    description: 'Bring the gourmet cafe experience home. Heavy-duty boiler technology, commercial grade frothing wand, precision pressure dial, and custom micro-milled tamper.',
    price: 349.99,
    discountPrice: 299.99,
    category: 'Home & Kitchen',
    brand: 'DripBrew',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
    stock: 5,
    rating: 4.9,
    reviews: []
  },
  {
    id: 'prod_5',
    name: 'Luxe Leather Cardholder Wallet',
    description: 'Handcrafted from full-grain vegetable-tanned Italian leather. Slim silhouette fits 6 cards securely plus folded cash with RFID-blocking aluminum sandwich lining.',
    price: 49.99,
    category: 'Fashion',
    brand: 'Sartorial',
    image: 'https://images.unsplash.com/photo-1627124765135-56c2f74154fa?auto=format&fit=crop&w=600&q=80',
    stock: 50,
    rating: 4.6,
    reviews: []
  },
  {
    id: 'prod_6',
    name: 'HydroFlow Matte Vacuum Flask - 1L',
    description: 'Double-wall vacuum insulation keeps drinks ice cold up to 24 hours or piping hot up to 12. Heavy duty powder coat finish with leakproof sports cap.',
    price: 39.99,
    discountPrice: 34.99,
    category: 'Sports & Outdoors',
    brand: 'HydroFlow',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
    stock: 40,
    rating: 4.7,
    reviews: []
  }
];

class LocalDatabase {
  private data: DatabaseSchema = {
    users: [],
    products: [],
    orders: [],
    categories: []
  };

  constructor() {
    this.init();
  }

  private init() {
    try {
      const dir = path.dirname(DB_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);
        if (!this.data.carts) {
          this.data.carts = {};
          this.save();
        }
      } else {
        // Seed default database
        const salt = bcrypt.genSaltSync(10);
        const adminPasswordHash = bcrypt.hashSync('admin123', salt);
        const userPasswordHash = bcrypt.hashSync('user123', salt);

        this.data = {
          users: [
            {
              id: 'u_admin',
              name: 'Store Manager',
              email: 'admin@smartcart.com',
              password: adminPasswordHash,
              role: 'admin',
              createdAt: new Date().toISOString()
            },
            {
              id: 'u_user',
              name: 'John Doe',
              email: 'user@smartcart.com',
              password: userPasswordHash,
              role: 'user',
              createdAt: new Date().toISOString()
            }
          ],
          products: initialProducts,
          orders: [
            {
              id: 'ord_1',
              userId: 'u_user',
              userName: 'John Doe',
              userEmail: 'user@smartcart.com',
              products: [
                {
                  productId: 'prod_1',
                  name: 'AeroSound Pro Noise-Cancelling Headphones',
                  price: 159.99,
                  quantity: 1,
                  image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'
                }
              ],
              totalAmount: 184.99, // Includes estimated standard shipping and tax
              status: 'Delivered',
              paymentMethod: 'COD',
              shippingAddress: {
                fullName: 'John Doe',
                addressLine: '123 Pine St, Apt 4B',
                city: 'San Francisco',
                postalCode: '94103',
                phone: '555-0199'
              },
              createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
            }
          ],
          categories: initialCategories,
          carts: {}
        };
        this.save();
      }
    } catch (error) {
      console.error('Failed to initialize mock Database:', error);
    }
  }

  private save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (error) {
      console.error('Error saving mock database data:', error);
    }
  }

  // Users API
  getUsers() {
    return this.data.users;
  }

  getUserById(id: string) {
    return this.data.users.find(u => u.id === id);
  }

  getUserByEmail(email: string) {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  createUser(user: any) {
    const newUser = {
      ...user,
      id: user.id || 'u_' + Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString()
    };
    this.data.users.push(newUser);
    this.save();
    return newUser;
  }

  // Products API
  getProducts() {
    return this.data.products;
  }

  getProductById(id: string) {
    return this.data.products.find(p => p.id === id);
  }

  createProduct(product: Omit<Product, 'id'>) {
    const newProduct: Product = {
      ...product,
      id: 'prod_' + Math.random().toString(36).substring(2, 9),
      reviews: product.reviews || [],
      rating: product.rating || 0
    };
    this.data.products.push(newProduct);
    this.save();
    return newProduct;
  }

  updateProduct(id: string, updates: Partial<Product>) {
    const idx = this.data.products.findIndex(p => p.id === id);
    if (idx === -1) return null;
    this.data.products[idx] = { ...this.data.products[idx], ...updates };
    this.save();
    return this.data.products[idx];
  }

  deleteProduct(id: string) {
    const idx = this.data.products.findIndex(p => p.id === id);
    if (idx === -1) return false;
    this.data.products.splice(idx, 1);
    this.save();
    return true;
  }

  // Categories API
  getCategories() {
    return this.data.categories;
  }

  createCategory(name: string) {
    const exists = this.data.categories.find(c => c.categoryName.toLowerCase() === name.toLowerCase());
    if (exists) return exists;
    const newCategory: Category = {
      id: 'cat_' + Math.random().toString(36).substring(2, 9),
      categoryName: name
    };
    this.data.categories.push(newCategory);
    this.save();
    return newCategory;
  }

  deleteCategory(id: string) {
    const idx = this.data.categories.findIndex(c => c.id === id);
    if (idx === -1) return false;
    this.data.categories.splice(idx, 1);
    this.save();
    return true;
  }

  // Orders API
  getOrders() {
    return this.data.orders;
  }

  getOrderById(id: string) {
    return this.data.orders.find(o => o.id === id);
  }

  createOrder(order: Omit<Order, 'id' | 'createdAt'>) {
    const newOrder: Order = {
      ...order,
      id: 'ord_' + Math.random().toString(36).substring(2, 9).toUpperCase(),
      createdAt: new Date().toISOString()
    };
    this.data.orders.push(newOrder);

    // Adjust stock levels
    for (const item of order.products) {
      const prod = this.getProductById(item.productId);
      if (prod) {
        const newStock = Math.max(0, prod.stock - item.quantity);
        this.updateProduct(prod.id, { stock: newStock });
      }
    }

    this.save();
    return newOrder;
  }

  updateOrderStatus(id: string, status: Order['status']) {
    const order = this.data.orders.find(o => o.id === id);
    if (!order) return null;
    order.status = status;
    this.save();
    return order;
  }

  // Reviews System
  addProductReview(productId: string, rating: Rating) {
    const prod = this.getProductById(productId);
    if (!prod) return null;
    
    // Ensure reviews is initialized
    if (!prod.reviews) prod.reviews = [];
    
    // Check if user already reviewed
    const existingIdx = prod.reviews.findIndex(r => r.userId === rating.userId);
    if (existingIdx !== -1) {
      prod.reviews[existingIdx] = rating;
    } else {
      prod.reviews.push(rating);
    }
    
    // Calculate new average rating
    const sum = prod.reviews.reduce((acc, r) => acc + r.rating, 0);
    prod.rating = parseFloat((sum / prod.reviews.length).toFixed(1));
    
    this.save();
    return prod;
  }

  // Carts API
  getCart(userId: string) {
    if (!this.data.carts) this.data.carts = {};
    const items = this.data.carts[userId] || [];
    return items.map(item => {
      const prod = this.getProductById(item.productId);
      return {
        id: item.id,
        productId: item.productId,
        quantity: item.quantity,
        product: prod
      };
    }).filter(item => item.product !== undefined);
  }

  addToCart(userId: string, productId: string, quantity: number) {
    if (!this.data.carts) this.data.carts = {};
    if (!this.data.carts[userId]) {
      this.data.carts[userId] = [];
    }
    const items = this.data.carts[userId];
    const existing = items.find(i => i.productId === productId);
    if (existing) {
      existing.quantity = quantity; // Update directly or add
      if (existing.quantity <= 0) {
        this.removeFromCart(userId, existing.id);
      }
    } else if (quantity > 0) {
      items.push({
        id: 'cart_item_' + Math.random().toString(36).substring(2, 9),
        productId,
        quantity
      });
    }
    this.save();
    return this.getCart(userId);
  }

  removeFromCart(userId: string, cartItemId: string) {
    if (!this.data.carts || !this.data.carts[userId]) return [];
    this.data.carts[userId] = this.data.carts[userId].filter(i => i.id !== cartItemId && i.productId !== cartItemId);
    this.save();
    return this.getCart(userId);
  }

  clearCart(userId: string) {
    if (!this.data.carts) this.data.carts = {};
    this.data.carts[userId] = [];
    this.save();
    return [];
  }
}

export const db = new LocalDatabase();
