export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
}

export interface Rating {
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  brand: string;
  image: string;
  stock: number;
  rating: number; // calculated average
  reviews: Rating[];
}

export interface CartItem {
  id: string; // matches product id
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  products: OrderItem[];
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

export interface Category {
  id: string;
  categoryName: string;
}

export interface SalesAnalytics {
  totalSales: number;
  totalOrders: number;
  totalProducts: number;
  totalUsers: number;
  salesByCategory: Record<string, number>;
  recentSales: { date: string; amount: number }[];
}
