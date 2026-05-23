import { ShoppingCart, Trash2, ArrowLeft, ArrowRight, Minus, Plus, Sparkles, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const {
    cart,
    cartTotalAmount,
    cartTotalCount,
    updateCartQuantity,
    removeFromCart,
    navigateTo,
    clearCart
  } = useApp();

  // Price calculations
  const itemTax = cartTotalAmount * 0.08; // 8% tax
  const shippingCharge = cartTotalAmount > 150 ? 0 : 15.00; // Free over $150
  const grandTotal = cartTotalAmount + itemTax + shippingCharge;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-6 animate-fade-in pb-32">
        <div className="relative w-28 h-28 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-200 to-indigo-100 dark:from-pink-950/40 dark:to-indigo-950/40 rounded-full blur-xl animate-pulse-glow" />
          <div className="relative w-24 h-24 bg-white dark:bg-gray-900 rounded-[32px] border border-indigo-100/40 dark:border-white/5 flex items-center justify-center mx-auto text-5xl shadow-xl animate-bounce-short">
            🛍️
          </div>
          <span className="absolute -bottom-2 -right-1 text-3xl animate-pulse">✨</span>
        </div>
        
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-100 font-sans">
            Your Cart is Wide Empty!
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
            Your little cart pouch is waiting for sweet tech gadgets, cute items, or active fitness wear. Let's fill it up!
          </p>
        </div>

        <button
          onClick={() => navigateTo('Products')}
          className="px-8 py-3.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-black rounded-full text-xs shadow-lg shadow-indigo-500/20 transform hover:-translate-y-0.5 hover:scale-105 transition-all cursor-pointer"
        >
          Start Cute Shopping ✨
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200 animate-fade-in pb-20">
      
      {/* Page Title */}
      <div className="mb-8 space-y-1">
        <div className="flex items-center gap-1.5 text-[10px] font-black text-pink-500 uppercase tracking-widest">
          <span>Shopping Basket</span>
        </div>
        <h1 className="text-3xl font-black text-gray-950 dark:text-gray-100 tracking-tight font-sans">
          Your Shopping Cart{' '}
          <span className="text-sm font-bold text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-full ml-1">
            {cartTotalCount} items listed
          </span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left column: Cart Items List */}
        <section className="col-span-1 lg:col-span-2 space-y-4">
          
          {cart.map((item) => {
            const prod = item.product;
            const singleItemPrice = prod.discountPrice || prod.price;
            const rowTotal = (singleItemPrice * item.quantity).toFixed(2);

            return (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-white dark:bg-gray-900 border border-indigo-50/40 dark:border-gray-850 rounded-3xl shadow-sm hover:shadow-md hover:border-pink-300 dark:hover:border-pink-800 transition-all duration-300"
              >
                
                {/* Thumb + Title */}
                <div className="flex gap-4 items-center">
                  <div className="relative shrink-0">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 object-cover rounded-2xl bg-indigo-50/20 dark:bg-gray-950 border border-indigo-50/50 dark:border-white/5 shadow-inner"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-black tracking-widest text-pink-400 dark:text-pink-400 uppercase">
                      {prod.category}
                    </span>
                    <h3
                      onClick={() => navigateTo('ProductDetail', { productId: prod.id })}
                      className="font-extrabold text-xs sm:text-sm text-gray-800 dark:text-gray-100 line-clamp-1 hover:text-pink-500 cursor-pointer transition-colors"
                    >
                      {prod.name}
                    </h3>
                    <p className="text-xs font-bold text-gray-400 dark:text-gray-500 font-mono">
                      ${singleItemPrice.toFixed(2)} each
                    </p>
                  </div>
                </div>

                {/* Counter & Subtotal */}
                <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-10 border-t sm:border-t-0 pt-3 sm:pt-0 border-indigo-50/20 dark:border-gray-800">
                  
                  {/* Plus Minus control (Delightful Round Pills) */}
                  <div className="flex items-center border border-indigo-100/30 dark:border-gray-800 rounded-full overflow-hidden h-10 bg-indigo-50/25 dark:bg-gray-950/40">
                    <button
                      onClick={() => updateCartQuantity(prod.id, item.quantity - 1)}
                      className="px-3.5 h-full hover:bg-white dark:hover:bg-gray-850 hover:text-pink-500 flex items-center justify-center text-gray-400 transition-all cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-3.5 font-black text-xs text-gray-800 dark:text-gray-200 w-10 text-center select-none font-mono">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateCartQuantity(prod.id, item.quantity + 1)}
                      className="px-3.5 h-full hover:bg-white dark:hover:bg-gray-850 hover:text-pink-500 flex items-center justify-center text-gray-400 transition-all cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Calculations & Delete */}
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400 dark:text-gray-550 font-bold uppercase tracking-wider">Subtotal</p>
                      <p className="text-sm font-black text-gray-900 dark:text-gray-50 font-mono">
                        ${rowTotal}
                      </p>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/15 rounded-full transition-all cursor-pointer border border-transparent hover:border-rose-100/30"
                      title="Remove Item"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </button>
                  </div>

                </div>

              </div>
            );
          })}

          {/* Action Row options */}
          <div className="flex justify-between items-center flex-wrap gap-4 pt-2">
            <button
              onClick={() => navigateTo('Products')}
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-550 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-300 transition-colors cursor-pointer group"
            >
              <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" />
              <span>Continue Shopping</span>
            </button>
            <button
              onClick={clearCart}
              className="text-xs font-black uppercase tracking-widest text-rose-500 hover:text-rose-600 border border-rose-100 dark:border-rose-950/50 hover:bg-rose-50/50 dark:hover:bg-rose-950/15 px-4 py-2.5 rounded-full transition-all"
            >
              Clear Entire Cart
            </button>
          </div>

        </section>

        {/* Right column: Order Summary Card (White glassmorphism panel style) */}
        <section className="bg-white/70 dark:bg-gray-950/70 backdrop-blur-md border border-indigo-100/30 dark:border-white/5 p-6 rounded-[28px] shadow-xl space-y-6">
          <h2 className="font-black text-sm uppercase tracking-widest text-gray-900 dark:text-gray-100 border-b border-indigo-50/40 dark:border-gray-800 pb-3">
            Summary Bill 🎀
          </h2>

          <div className="space-y-3.5 font-bold text-xs text-gray-600 dark:text-gray-400">
            <div className="flex justify-between items-center">
              <span className="text-gray-450">Items subtotal</span>
              <span className="font-mono text-xs font-black text-gray-800 dark:text-gray-200">${cartTotalAmount.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-450">Estimated Sales Tax (8%)</span>
              <span className="font-mono text-xs font-black text-gray-800 dark:text-gray-200">${itemTax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-450">Standard Insured Shipping</span>
              <span className="font-mono text-xs font-black text-gray-800 dark:text-gray-200">
                {shippingCharge === 0 ? (
                  <span className="text-emerald-500 uppercase tracking-widest font-black text-[10px] bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded">Free</span>
                ) : (
                  `$${shippingCharge.toFixed(2)}`
                )}
              </span>
            </div>

            {shippingCharge > 0 && (
              <div className="flex gap-1.5 p-3 rounded-2xl bg-indigo-50/30 dark:bg-gray-900/40 border border-indigo-100/20 text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold leading-relaxed">
                <AlertCircle className="w-4 h-4 shrink-0 text-indigo-400" />
                <span>Add just <span className="font-black text-pink-500">${(150.01 - cartTotalAmount).toFixed(2)}</span> more to unlock FREE Shipping!</span>
              </div>
            )}
          </div>

          <div className="h-px bg-indigo-50/50 dark:bg-gray-800" />

          <div className="flex justify-between items-end">
            <span className="text-xs font-black uppercase tracking-widest text-gray-750 dark:text-gray-300">Grand Total</span>
            <span className="text-2xl font-black text-gray-950 dark:text-gray-50 font-mono bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              ${grandTotal.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => navigateTo('Checkout')}
            className="w-full py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-extrabold rounded-full text-xs flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 transform hover:-translate-y-0.5 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer uppercase tracking-widest animate-pulse-glow"
          >
            <span>Proceed to Secure Checkout</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>

      </div>
    </div>
  );
}
