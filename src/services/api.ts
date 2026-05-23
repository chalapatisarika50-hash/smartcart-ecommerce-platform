import { User, Product, Order, Category, CartItem, Rating, SalesAnalytics } from '../types';

const API_BASE = '/api';

function getHeaders(token?: string | null): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json'
  };
  const activeToken = token || localStorage.getItem('smartcart_token');
  if (activeToken) {
    headers['Authorization'] = `Bearer ${activeToken}`;
  }
  return headers;
}

export const apiService = {
  // Authentication APIs
  async register(name: string, email: string, password: string) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: getHeaders(null),
      body: JSON.stringify({ name, email, password })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Registration failed.');
    }
    return res.json() as Promise<{ token: string; user: User }>;
  },

  async login(email: string, password: string) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getHeaders(null),
      body: JSON.stringify({ email, password })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Invalid credentials.');
    }
    return res.json() as Promise<{ token: string; user: User }>;
  },

  async getProfile() {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      method: 'GET',
      headers: getHeaders()
    });
    if (!res.ok) {
      throw new Error('Failed to retrieve user profile.');
    }
    return res.json() as Promise<{ user: User }>;
  },

  // Product APIs
  async getProducts(category?: string, search?: string) {
    let url = `${API_BASE}/products`;
    const params = new URLSearchParams();
    if (category && category !== 'All') {
      params.append('category', category);
    }
    if (search) {
      params.append('search', search);
    }
    const queryStr = params.toString();
    if (queryStr) {
      url += `?${queryStr}`;
    }

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error('Failed to fetch products catalogue.');
    }
    return res.json() as Promise<{ products: Product[]; categories: Category[] }>;
  },

  async getProduct(id: string) {
    const res = await fetch(`${API_BASE}/products/${id}`);
    if (!res.ok) {
      throw new Error('Failed to fetch product detail.');
    }
    return res.json() as Promise<{ product: Product }>;
  },

  async addProduct(product: Omit<Product, 'id' | 'reviews' | 'rating'>) {
    const res = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(product)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to add product.');
    }
    return res.json() as Promise<{ product: Product }>;
  },

  async updateProduct(id: string, updates: Partial<Product>) {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(updates)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to update product.');
    }
    return res.json() as Promise<{ product: Product }>;
  },

  async deleteProduct(id: string) {
    const res = await fetch(`${API_BASE}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to delete product.');
    }
    return res.json() as Promise<{ message: string }>;
  },

  // Cart APIs
  async getCart() {
    const res = await fetch(`${API_BASE}/cart`, {
      headers: getHeaders()
    });
    if (!res.ok) {
      throw new Error('Failed to fetch cart.');
    }
    return res.json() as Promise<CartItem[]>;
  },

  async addToCart(productId: string, quantity: number) {
    const res = await fetch(`${API_BASE}/cart/add`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ productId, quantity })
    });
    if (!res.ok) {
      throw new Error('Failed to update cart item.');
    }
    return res.json() as Promise<CartItem[]>;
  },

  async removeFromCart(cartItemIdOrProductId: string) {
    const res = await fetch(`${API_BASE}/cart/${cartItemIdOrProductId}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) {
      throw new Error('Failed to remove cart item.');
    }
    return res.json() as Promise<CartItem[]>;
  },

  // Order APIs
  async placeOrder(orderData: {
    products: any[];
    totalAmount: number;
    paymentMethod: 'COD' | 'Stripe';
    shippingAddress: any;
  }) {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(orderData)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to create order.');
    }
    return res.json() as Promise<{ order: Order }>;
  },

  async getOrders() {
    const res = await fetch(`${API_BASE}/orders`, {
      headers: getHeaders()
    });
    if (!res.ok) {
      throw new Error('Failed to fetch orders inventory.');
    }
    return res.json() as Promise<Order[]>;
  },

  async updateOrderStatus(id: string, status: Order['status']) {
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to change shipping status.');
    }
    return res.json() as Promise<{ order: Order }>;
  },

  // Ratings and Reviews
  async reviewProduct(productId: string, rating: number, comment: string) {
    const res = await fetch(`${API_BASE}/products/${productId}/reviews`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ rating, comment })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to register review.');
    }
    return res.json() as Promise<{ product: Product }>;
  },

  // Admin Dashboard Services
  async getAnalytics() {
    const res = await fetch(`${API_BASE}/admin/analytics`, {
      headers: getHeaders()
    });
    if (!res.ok) {
      throw new Error('Failed to load storage analytics.');
    }
    return res.json() as Promise<SalesAnalytics>;
  },

  async getCategories() {
    const res = await fetch(`${API_BASE}/admin/categories`, {
      headers: getHeaders()
    });
    if (!res.ok) {
      throw new Error('Failed to fetch admin categories.');
    }
    return res.json() as Promise<Category[]>;
  },

  async addCategory(name: string) {
    const res = await fetch(`${API_BASE}/admin/categories`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name })
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to add category.');
    }
    return res.json() as Promise<Category>;
  },

  async deleteCategory(id: string) {
    const res = await fetch(`${API_BASE}/admin/categories/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to delete category.');
    }
    return res.json() as Promise<{ message: string }>;
  },

  async getUsersList() {
    const res = await fetch(`${API_BASE}/admin/users`, {
      headers: getHeaders()
    });
    if (!res.ok) {
      throw new Error('Failed to retrieve user listing.');
    }
    return res.json() as Promise<User[]>;
  }
};
