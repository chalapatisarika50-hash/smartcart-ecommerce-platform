import { useEffect, useState } from 'react';
import { Package, Heart, User, ClipboardList, ShoppingCart, Trash2, Calendar, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { Order } from '../types';

export default function UserDashboard() {
  const {
    user,
    navigateTo,
    wishlist,
    toggleWishlist,
    addToCart,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'profile'>('orders');
  
  // Orders history listing
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState<boolean>(true);

  useEffect(() => {
    if (activeTab === 'orders') {
      loadUserOrders();
    }
  }, [activeTab]);

  const loadUserOrders = async () => {
    setOrdersLoading(true);
    try {
      const serverOrders = await apiService.getOrders();
      setOrders(serverOrders);
    } catch (e) {
      console.error(e);
      showToast('Error loading order history.', 'error');
    } finally {
      setOrdersLoading(false);
    }
  };

  const getStatusBadge = (status: Order['status']) => {
    const styling = {
      Pending: 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200/40',
      Processing: 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-400 border-indigo-205/30',
      Shipped: 'bg-teal-50 dark:bg-teal-950/20 text-teal-700 dark:text-teal-400 border-teal-200/40',
      Delivered: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200/45',
      Cancelled: 'bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-450 border-rose-200/35'
    }[status];

    return (
      <span className={`px-3 py-1 text-[10px] font-black border rounded-full uppercase tracking-widest ${styling}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200 animate-fade-in pb-20">
      
      {/* 1. Header Profile Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-950 to-pink-950 text-white rounded-[32px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl mb-8 relative overflow-hidden border border-pink-500/10">
        
        {/* Decorative elements */}
        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl animate-bounce-short" />
        
        <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left z-10">
          <div className="w-16 h-16 rounded-[22px] bg-gradient-to-tr from-pink-400 to-indigo-550 border border-white/20 flex items-center justify-center font-black text-2xl shadow-xl transform rotate-3 hover:rotate-12 transition-transform duration-300">
            {user?.name.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2.5 justify-center sm:justify-start">
              <h1 className="text-xl sm:text-3xl font-black tracking-tight">{user?.name}</h1>
              {user?.role === 'admin' ? (
                <span className="bg-pink-500/30 text-pink-300 text-[9px] font-black tracking-widest border border-pink-400/30 px-3 py-1 rounded-full uppercase animate-pulse">
                  Staff Admin
                </span>
              ) : (
                <span className="bg-indigo-500/35 text-indigo-200 text-[9px] font-black tracking-widest border border-indigo-400/30 px-3 py-1 rounded-full uppercase">
                  Collector Member
                </span>
              )}
            </div>
            <p className="text-xs text-gray-300 font-semibold">{user?.email}</p>
            <p className="text-[10px] text-gray-400 font-mono">
              Member Since: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'May 2026'}
            </p>
          </div>
        </div>

        {/* Action Button */}
        {user?.role === 'admin' && (
          <button
            onClick={() => navigateTo('AdminDashboard')}
            className="px-6 py-3 bg-white text-indigo-950 hover:bg-pink-100 font-extrabold rounded-full text-xs flex items-center gap-1.5 shadow-lg shadow-black/10 z-10 cursor-pointer transition-all transform hover:-translate-y-0.5"
          >
            <ShieldCheck className="h-4 w-4 text-indigo-600 animate-bounce-short" />
            <span>Open Backoffice Hub</span>
          </button>
        )}
      </div>

      {/* 2. Selection Tabs */}
      <div className="flex border-b border-indigo-100/30 dark:border-gray-800 mb-8 overflow-x-auto gap-4">
        
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-4 px-2 font-black text-xs uppercase tracking-widest flex items-center gap-2 whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
            activeTab === 'orders'
              ? 'border-pink-500 text-pink-500 dark:text-pink-400'
              : 'border-transparent text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
          }`}
        >
          <ClipboardList className="h-4 w-4" />
          <span>Order History ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className={`pb-4 px-2 font-black text-xs uppercase tracking-widest flex items-center gap-2 whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
            activeTab === 'wishlist'
              ? 'border-pink-500 text-pink-500 dark:text-pink-400'
              : 'border-transparent text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
          }`}
        >
          <Heart className="h-4 w-4" />
          <span>Wishlist Collection ({wishlist.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-4 px-2 font-black text-xs uppercase tracking-widest flex items-center gap-2 whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
            activeTab === 'profile'
              ? 'border-pink-500 text-pink-500 dark:text-pink-400'
              : 'border-transparent text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
          }`}
        >
          <User className="h-4 w-4" />
          <span>Profile Specifications</span>
        </button>

      </div>

      {/* 3. DYNAMIC TAB CONTENTS */}
      <section className="space-y-6">
        
        {/* ======================= ORDERS HISTORY TAB ======================= */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {ordersLoading ? (
              <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
                <div className="w-8 h-8 border-4 border-t-pink-500 border-indigo-500 rounded-full animate-spin" />
                <p className="text-xs text-gray-400">Loading your purchase stream...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-gray-900 border border-indigo-50/50 dark:border-gray-805 rounded-[32px] space-y-4 shadow-sm">
                <div className="w-16 h-16 bg-pink-50 dark:bg-pink-950/20 rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce-short">
                  📦
                </div>
                <h3 className="font-extrabold text-gray-800 dark:text-gray-200">No Orders Logged</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                  Your delivery history is currently blank. Check out delicious items listed today!
                </p>
                <button
                  onClick={() => navigateTo('Products')}
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded-full text-xs font-black select-none uppercase tracking-wider cursor-pointer shadow-md hover:shadow-indigo-500/10"
                >
                  Browse Store Catalog
                </button>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white dark:bg-gray-900 border border-indigo-100/30 dark:border-gray-850 p-6 rounded-[28px] shadow-sm space-y-5 hover:border-pink-300 dark:hover:border-pink-800 transition-all duration-300"
                >
                  
                  {/* Title summary row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-100/10 dark:border-gray-850 pb-4">
                    <div className="space-y-1">
                      <p className="text-xs font-black text-indigo-500 dark:text-indigo-400 font-mono tracking-tight">Invoice Log: {order.id}</p>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-pink-405" />
                        Date Placed: {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm font-black text-gray-950 dark:text-gray-100">
                        Paid Amount: <span className="text-pink-500 font-mono">${order.totalAmount.toFixed(2)}</span>
                      </span>
                      {getStatusBadge(order.status)}
                    </div>
                  </div>

                  {/* Items scroll list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                    
                    {/* Products list detail */}
                    <div className="space-y-3.5">
                      <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest font-sans">Bought Items</h4>
                      <div className="space-y-3 max-h-44 overflow-y-auto pr-2">
                        {order.products.map((item, idx) => (
                          <div key={idx} className="flex gap-3 justify-between items-center text-xs font-semibold">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-11 h-11 object-cover rounded-xl bg-indigo-50/25 border border-indigo-50/20 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h5 className="font-extrabold text-[11px] text-gray-800 dark:text-gray-200 truncate">{item.name}</h5>
                              <p className="text-[10px] text-gray-400">Packs: {item.quantity} &times; ${item.price}</p>
                            </div>
                            <span className="font-mono font-black text-gray-950 dark:text-gray-100 shrink-0">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Ship info address card */}
                    <div className="p-4.5 bg-indigo-50/20 dark:bg-gray-955 rounded-2xl space-y-2 text-xs border border-indigo-100/30">
                      <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-widest font-sans">Delivery Address specified</h4>
                      <p className="font-black text-gray-950 dark:text-gray-100">{order.shippingAddress.fullName}</p>
                      <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">{order.shippingAddress.addressLine}, {order.shippingAddress.city}</p>
                      <p className="text-gray-500 dark:text-gray-400 font-mono">Postal Code: {order.shippingAddress.postalCode}</p>
                      <p className="text-gray-450 dark:text-gray-500 font-mono">Contact: {order.shippingAddress.phone}</p>
                    </div>

                  </div>

                </div>
              ))
            )}
          </div>
        )}

        {/* ======================= WISHLIST PREVIEW TAB ======================= */}
        {activeTab === 'wishlist' && (
          <div>
            {wishlist.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-gray-900 border border-indigo-50/50 dark:border-gray-805 rounded-[32px] space-y-4 shadow-sm">
                <div className="w-16 h-16 bg-pink-50 dark:bg-pink-950/20 rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce-short">
                  💖
                </div>
                <h3 className="font-extrabold text-gray-800 dark:text-gray-200">Your Wishlist is Empty</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                  Favorite items from the catalog index page to hold them nicely in this pocket.
                </p>
                <button
                  onClick={() => navigateTo('Products')}
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-pink-505 text-white rounded-full text-xs font-black uppercase tracking-wider shadow-md hover:shadow-indigo-500/10 cursor-pointer"
                >
                  Find Gorgeous Items
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlist.map((prod) => {
                  const currentPrice = prod.discountPrice || prod.price;
                  return (
                    <div
                      key={prod.id}
                      className="group bg-white dark:bg-gray-900 border border-indigo-50/40 dark:border-gray-850 rounded-[28px] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all transform hover:-translate-y-1"
                    >
                      <div className="relative aspect-square overflow-hidden bg-gradient-to-tr from-indigo-50/25 to-pink-50/25 dark:from-indigo-950/10 dark:to-pink-950/10">
                        <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <button
                          onClick={() => toggleWishlist(prod)}
                          className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-gray-900/90 rounded-full text-rose-500 border border-indigo-100/20 shadow-md cursor-pointer hover:scale-115 transition-transform"
                          title="Remove from favorites"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-1">
                          <h4 
                            onClick={() => navigateTo('ProductDetail', { productId: prod.id })}
                            className="font-extrabold text-xs sm:text-sm text-gray-800 dark:text-gray-200 hover:text-pink-550 cursor-pointer line-clamp-2 transition-colors"
                          >
                            {prod.name}
                          </h4>
                          <span className="font-mono text-sm font-black text-pink-500 dark:text-pink-400">${currentPrice}</span>
                        </div>

                        <button
                          onClick={() => addToCart(prod.id, 1)}
                          className="w-full text-[10px] uppercase tracking-wider font-extrabold py-2.5 bg-indigo-50 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-pink-500 hover:text-white text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 dark:hover:text-white rounded-full flex items-center justify-center gap-1 cursor-pointer transition-all border border-indigo-100/10"
                        >
                          <ShoppingCart className="h-3.5 w-3.5 shrink-0" />
                          <span>Add to Basket</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ======================= PROFILE MANAGEMENT ======================= */}
        {activeTab === 'profile' && (
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border border-indigo-100/30 dark:border-gray-850 rounded-[32px] p-6 shadow-md max-w-2xl space-y-6">
            <h3 className="font-extrabold text-xs text-gray-400 dark:text-gray-550 uppercase tracking-widest flex items-center gap-2">
              <User className="h-4.5 w-4.5 text-pink-500" />
              <span>Identity Specifications</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-semibold text-gray-700 dark:text-gray-300">
              <div className="space-y-1 p-4 bg-indigo-50/15 dark:bg-gray-950/60 rounded-2xl border border-indigo-50/10">
                <p className="text-gray-400 font-extrabold uppercase text-[9px] tracking-wider">Account Display Name</p>
                <p className="text-gray-900 dark:text-gray-100 font-black text-sm">{user?.name}</p>
              </div>
              <div className="space-y-1 p-4 bg-indigo-50/15 dark:bg-gray-955 rounded-2xl border border-indigo-50/10">
                <p className="text-gray-400 font-extrabold uppercase text-[9px] tracking-wider">Registered Email Address</p>
                <p className="text-gray-900 dark:text-gray-105 font-black text-sm truncate">{user?.email}</p>
              </div>
              <div className="space-y-1 p-4 bg-indigo-50/15 dark:bg-gray-955 rounded-2xl border border-indigo-50/10">
                <p className="text-gray-400 font-extrabold uppercase text-[9px] tracking-wider">Authorized Security Roles</p>
                <p className="text-pink-500 dark:text-pink-400 font-black uppercase text-xs tracking-wider">{user?.role}</p>
              </div>
              <div className="space-y-1 p-4 bg-indigo-50/15 dark:bg-gray-955 rounded-2xl border border-indigo-50/10">
                <p className="text-gray-400 font-extrabold uppercase text-[9px] tracking-wider">Secure Identity Seed ID</p>
                <p className="text-gray-500 font-mono text-[11px] select-all truncate">member_id_{user?.id || 'sandbox_u'}</p>
              </div>
            </div>

            <div className="h-px bg-indigo-50/40 dark:bg-gray-800" />
            <div className="p-4 bg-pink-50/30 dark:bg-pink-950/10 border border-pink-100/30 rounded-2xl text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
              ★ Security note: Session scopes are protected by double-salted JSON Web Token signatures. Actions performed here are stored safely on the persistent MongoDB cluster.
            </div>
          </div>
        )}

      </section>

    </div>
  );
}
