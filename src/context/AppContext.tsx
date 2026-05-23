import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Product, Order, Category, CartItem } from '../types';
import { apiService } from '../services/api';

interface Toast {
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AppContextType {
  // Navigation
  screen: string;
  selectedProductId: string | null;
  navigateTo: (screen: string, extraData?: { productId?: string }) => void;

  // General States
  loading: boolean;
  setLoading: (b: boolean) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  toast: Toast | null;
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
  hideToast: () => void;

  // Catalog States
  products: Product[];
  categories: Category[];
  currentCategory: string;
  searchQuery: string;
  setCategory: (cat: string) => void;
  setSearchQuery: (q: string) => void;
  fetchProducts: () => Promise<void>;

  // Authentication States
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, password: string, email: string) => Promise<void>;
  logout: () => void;
  updateLocalProfile: () => Promise<void>;

  // Cart States
  cart: CartItem[];
  addToCart: (productId: string, quantity: number) => Promise<void>;
  updateCartQuantity: (productId: string, newQuantity: number) => Promise<void>;
  removeFromCart: (cartItemIdOrProductId: string) => Promise<void>;
  clearCart: () => void;
  cartTotalAmount: number;
  cartTotalCount: number;

  // Wishlist States
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;

  // Checkout and Orders
  lastPlacedOrder: Order | null;
  setLastPlacedOrder: (order: Order | null) => void;
  placeOrder: (shippingAddress: any, paymentMethod: 'COD' | 'Stripe') => Promise<Order>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Navigation Routing State
  const [screen, setScreen] = useState<string>('Home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // General App States
  const [loading, setLoading] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('smartcart_dark') === 'true';
  });
  const [toast, setToast] = useState<Toast | null>(null);

  // Authentication State
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('smartcart_token');
  });
  const [user, setUser] = useState<User | null>(() => {
    const cached = localStorage.getItem('smartcart_user');
    return cached ? JSON.parse(cached) : null;
  });

  // Shop Catalog State
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currentCategory, setCurrentCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart State (fallback to localStorage if offline/guest)
  const [cart, setCart] = useState<CartItem[]>([]);

  // Wishlist State
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    const cached = localStorage.getItem('smartcart_wishlist');
    return cached ? JSON.parse(cached) : [];
  });

  // Last successful checkout
  const [lastPlacedOrder, setLastPlacedOrder] = useState<Order | null>(null);

  // Auto-init Theme effect
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('smartcart_dark', 'true');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('smartcart_dark', 'false');
    }
  }, [darkMode]);

  // Sync Wishlist to localstorage
  useEffect(() => {
    localStorage.setItem('smartcart_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Auto-fetch profile and products catalog when launching
  useEffect(() => {
    const initApp = async () => {
      setLoading(true);
      try {
        await fetchProducts();
        
        // If token existing, try fetching actual profile and matching server-cart
        if (token) {
          try {
            const profileRes = await apiService.getProfile();
            setUser(profileRes.user);
            localStorage.setItem('smartcart_user', JSON.stringify(profileRes.user));
            
            const cartRes = await apiService.getCart();
            setCart(cartRes);
          } catch (err) {
            console.warn('Stale authentication. Resetting credential state.');
            logout();
          }
        }
      } catch (e) {
        console.error('Failed to pre-fetch catalogues.', e);
      } finally {
        setLoading(false);
      }
    };
    initApp();
  }, [token]);

  // Trigger catalog refetch when category filter or query changes
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchProducts();
    }, 300); // 300ms debounce
    return () => clearTimeout(delayDebounce);
  }, [currentCategory, searchQuery]);

  // Fetch Catalog listings
  const fetchProducts = async () => {
    try {
      const res = await apiService.getProducts(currentCategory, searchQuery);
      setProducts(res.products);
      setCategories(res.categories);
    } catch (err) {
      console.error(err);
    }
  };

  // Toast Management helpers
  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
    // Auto-clear
    setTimeout(() => {
      setToast(prev => prev?.message === message ? null : prev);
    }, 4000);
  };

  const hideToast = () => {
    setToast(null);
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  // Handle seamless programmatic navigation routing
  const navigateTo = (screenName: string, extraData?: { productId?: string }) => {
    setScreen(screenName);
    if (extraData?.productId) {
      setSelectedProductId(extraData.productId);
    }
    window.scrollTo(0, 0);
  };

  // Auth Operations
  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      const data = await apiService.login(email, password);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('smartcart_token', data.token);
      localStorage.setItem('smartcart_user', JSON.stringify(data.user));
      showToast(`Welcome back, ${data.user.name}!`, 'success');
      
      // Auto fetch cart in background
      const serverCart = await apiService.getCart();
      setCart(serverCart);
      
      // Navigate to home after logging in successfully
      navigateTo('Home');
    } catch (e: any) {
      showToast(e.message || 'Login failed', 'error');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    try {
      const data = await apiService.register(name, email, password);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('smartcart_token', data.token);
      localStorage.setItem('smartcart_user', JSON.stringify(data.user));
      showToast(`Account registered! Welcome to SmartCart, ${data.user.name}.`, 'success');
      
      setCart([]);
      navigateTo('Home');
    } catch (e: any) {
      showToast(e.message || 'Registration failed', 'error');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setCart([]);
    localStorage.removeItem('smartcart_token');
    localStorage.removeItem('smartcart_user');
    showToast('Logged out successfully.', 'info');
    navigateTo('Home');
  };

  const updateLocalProfile = async () => {
    if (!token) return;
    try {
      const res = await apiService.getProfile();
      setUser(res.user);
      localStorage.setItem('smartcart_user', JSON.stringify(res.user));
    } catch (e) {
      console.error(e);
    }
  };

  // Cart Operations
  const addToCart = async (productId: string, quantity: number) => {
    if (!token) {
      // Guest User local storage shopping cart
      const prod = products.find(p => p.id === productId);
      if (!prod) return;

      const existingIdx = cart.findIndex(i => i.id === productId);
      let updatedCart: CartItem[] = [];

      if (existingIdx !== -1) {
        const item = { ...cart[existingIdx] };
        item.quantity += quantity;
        if (item.quantity <= 0) {
          updatedCart = cart.filter(i => i.id !== productId);
        } else {
          updatedCart = [...cart];
          updatedCart[existingIdx] = item;
        }
      } else if (quantity > 0) {
        updatedCart = [...cart, { id: productId, product: prod, quantity }];
      }

      setCart(updatedCart);
      showToast('Added item to cart locally', 'success');
      return;
    }

    try {
      setLoading(true);
      // Fetch currently matching quantity in cart first
      const currentCartItem = cart.find(c => c.productId === productId || c.id === productId);
      const newQty = (currentCartItem?.quantity || 0) + quantity;
      
      const res = await apiService.addToCart(productId, newQty);
      setCart(res);
      showToast('Cart updated successfully.', 'success');
    } catch (err: any) {
      showToast(err.message || 'Failed to add to cart.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const updateCartQuantity = async (productId: string, newQuantity: number) => {
    if (!token) {
      if (newQuantity <= 0) {
        setCart(prev => prev.filter(c => c.id !== productId));
        return;
      }
      setCart(prev => prev.map(c => c.id === productId ? { ...c, quantity: newQuantity } : c));
      return;
    }

    try {
      setLoading(true);
      const res = await apiService.addToCart(productId, newQuantity);
      setCart(res);
    } catch (err: any) {
      showToast(err.message || 'Failed to update quantity.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (cartItemIdOrProductId: string) => {
    if (!token) {
      setCart(prev => prev.filter(c => c.id !== cartItemIdOrProductId));
      showToast('Item removed from cart locally.', 'info');
      return;
    }

    try {
      setLoading(true);
      const res = await apiService.removeFromCart(cartItemIdOrProductId);
      setCart(res);
      showToast('Removed item from your cart.', 'info');
    } catch (err: any) {
      showToast(err.message || 'Failed to remove from cart.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist local operations
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some(p => p.id === product.id);
    if (exists) {
      setWishlist(prev => prev.filter(p => p.id !== product.id));
      showToast(`${product.name} removed from your Wishlist.`, 'info');
    } else {
      setWishlist(prev => [...prev, product]);
      showToast(`${product.name} added to your Wishlist!`, 'success');
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some(p => p.id === productId);
  };

  // Calculate cart aggregates
  const cartTotalAmount = cart.reduce((total, item) => {
    const price = item.product.discountPrice || item.product.price;
    return total + (price * item.quantity);
  }, 0);

  const cartTotalCount = cart.reduce((total, item) => total + item.quantity, 0);

  // checkout Order
  const placeOrder = async (shippingAddress: any, paymentMethod: 'COD' | 'Stripe') => {
    if (!token) {
      showToast('Please sign in or register to place your order.', 'error');
      navigateTo('Login');
      throw new Error('Authentication required');
    }

    setLoading(true);
    try {
      // Build proper products array
      const orderProducts = cart.map(item => ({
        productId: item.productId || item.id,
        name: item.product.name,
        price: item.product.discountPrice || item.product.price,
        quantity: item.quantity,
        image: item.product.image
      }));

      // In real e-commerce checkout we add standard shipping and taxes
      const itemTax = cartTotalAmount * 0.08; // 8% tax
      const shippingCharge = cartTotalAmount > 150 ? 0 : 15.00; // Free shipping over $150
      const finalGrandTotal = cartTotalAmount + itemTax + shippingCharge;

      const res = await apiService.placeOrder({
        products: orderProducts,
        totalAmount: parseFloat(finalGrandTotal.toFixed(2)),
        paymentMethod,
        shippingAddress
      });

      setLastPlacedOrder(res.order);
      setCart([]);
      showToast('Order placed successfully! Thank you.', 'success');
      navigateTo('Success');
      return res.order;
    } catch (e: any) {
      showToast(e.message || 'Checkout failed.', 'error');
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const value: AppContextType = {
    screen,
    selectedProductId,
    navigateTo,
    loading,
    setLoading,
    darkMode,
    toggleDarkMode,
    toast,
    showToast,
    hideToast,
    products,
    categories,
    currentCategory,
    searchQuery,
    setCategory: setCurrentCategory,
    setSearchQuery,
    fetchProducts,
    user,
    token,
    isAuthenticated: !!token,
    login,
    register,
    logout,
    updateLocalProfile,
    cart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    cartTotalAmount,
    cartTotalCount,
    wishlist,
    toggleWishlist,
    isInWishlist,
    lastPlacedOrder,
    setLastPlacedOrder,
    placeOrder
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used inside an AppProvider context hierarchy.');
  }
  return context;
}
