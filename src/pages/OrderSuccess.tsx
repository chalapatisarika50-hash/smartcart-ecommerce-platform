import { CheckCircle, Truck, PackageCheck, Calendar, MapPin, UserCheck, ArrowRight, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function OrderSuccess() {
  const { lastPlacedOrder, navigateTo } = useApp();

  // If page accessed directly without checking out, backtrack to home
  if (!lastPlacedOrder) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4 animate-fade-in">
        <div className="text-4xl animate-bounce-short">📦</div>
        <h2 className="text-xl font-black">No active transactions logged</h2>
        <button 
          onClick={() => navigateTo('Home')} 
          className="px-6 py-2.5 bg-indigo-650 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold rounded-full text-xs"
        >
          Return Home
        </button>
      </div>
    );
  }

  const { id, products, totalAmount, paymentMethod, shippingAddress, createdAt } = lastPlacedOrder;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 transition-colors duration-200 animate-fade-in text-center space-y-10 pb-24">
      
      {/* 1. Congratulatory Banner Card */}
      <div className="space-y-4">
        <div className="relative w-20 h-20 mx-auto">
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-400 to-emerald-400 rounded-full blur-xl opacity-50 animate-pulse-glow" />
          <div className="relative w-18 h-18 bg-white dark:bg-gray-900 rounded-[28px] border border-indigo-105/30 flex items-center justify-center mx-auto text-4xl shadow-xl animate-bounce-short">
            🎉
          </div>
        </div>
        
        <div className="space-y-1">
          <h1 className="text-3xl sm:text-4xl font-black text-gray-950 dark:text-gray-100 tracking-tight font-sans">
            Your Order is Placed! 🎀
          </h1>
          <p className="text-xs sm:text-sm text-gray-550 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
            Transaction approved successfully! We are already packing your gorgeous goods with tender love and care.
          </p>
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs font-black font-mono text-pink-500 bg-pink-50 dark:bg-pink-950/30 px-4 py-1.5 rounded-full select-all">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Receipt ID: {id}</span>
        </p>
      </div>

      {/* 2. ORDER SHIP TRACKING TIMELINE */}
      <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-md border border-indigo-100/30 dark:border-white/5 p-6 rounded-[28px] shadow-sm text-left space-y-6">
        <h3 className="font-extrabold text-[10px] uppercase tracking-widest text-gray-400 dark:text-gray-500 flex items-center gap-2">
          <Truck className="h-4.5 w-4.5 text-pink-500" />
          <span>Real-time Courier Delivery Stream</span>
        </h3>

        <div className="relative flex flex-col sm:flex-row items-center justify-between gap-6 pl-4 sm:pl-0 border-l sm:border-l-0 sm:border-t border-indigo-100/30 dark:border-gray-805 pt-2 sm:pt-6">
          
          {/* Milestone 1: Pending */}
          <div className="flex sm:flex-col items-center gap-3 text-left sm:text-center relative z-10 w-full">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-md ring-4 ring-emerald-50 dark:ring-emerald-950/20">
              ✓
            </div>
            <div className="space-y-0.5">
              <h4 className="font-black text-xs text-gray-900 dark:text-gray-100 font-sans">Order Approved</h4>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-none">Database validation success</p>
            </div>
          </div>

          {/* Milestone 2: Processing */}
          <div className="flex sm:flex-col items-center gap-3 text-left sm:text-center relative z-10 w-full">
            <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold text-xs shadow-md ring-4 ring-indigo-50 dark:ring-indigo-950/20 animate-pulse">
              ●
            </div>
            <div className="space-y-0.5">
              <h4 className="font-black text-xs text-gray-900 dark:text-gray-100 font-sans">Sourcing Items</h4>
              <p className="text-[10px] text-gray-405 dark:text-gray-500 leading-none">Adding beautiful packaging labels</p>
            </div>
          </div>

          {/* Milestone 3: Shipped */}
          <div className="flex sm:flex-col items-center gap-3 text-left sm:text-center relative z-10 w-full animate-pulse-glow">
            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-gray-800 text-indigo-400 dark:text-gray-500 flex items-center justify-center font-black text-xs border border-indigo-100/30">
              3
            </div>
            <div className="space-y-0.5">
              <h4 className="font-bold text-xs text-gray-400">Cargo Shipped</h4>
              <p className="text-[10px] text-gray-405 dark:text-gray-550 leading-none">Handing packaging to road couriers</p>
            </div>
          </div>

          {/* Milestone 4: Delivered */}
          <div className="flex sm:flex-col items-center gap-3 text-left sm:text-center relative z-10 w-full">
            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-gray-800 text-indigo-400 dark:text-gray-550 flex items-center justify-center font-black text-xs border border-indigo-100/30">
              4
            </div>
            <div className="space-y-0.5">
              <h4 className="font-bold text-xs text-gray-400">Drop Complete</h4>
              <p className="text-[10px] text-gray-405 dark:text-gray-550 leading-none">Delivered straight to your doorstep</p>
            </div>
          </div>

        </div>
      </div>

      {/* 3. ORDER RECEIPT RECAP DETAILS */}
      <div className="bg-white/50 dark:bg-gray-900/40 border border-indigo-50/50 dark:border-gray-850 p-6 rounded-[32px] text-left grid grid-cols-1 md:grid-cols-2 gap-8 items-start shadow-inner">
        
        {/* Invoice Products listed */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-xs text-indigo-600 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-1.5 border-b pb-2">
            <PackageCheck className="h-4.5 w-4.5 text-pink-500" />
            <span>Invoice Summary</span>
          </h3>

          <div className="space-y-3.5 max-h-48 overflow-y-auto pr-1">
            {products.map((item, idx) => (
              <div key={idx} className="flex gap-3 justify-between items-center text-xs">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-10 h-10 object-cover rounded-xl bg-indigo-50/20 border border-indigo-50/10 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-black text-[11px] text-gray-850 dark:text-gray-200 truncate">{item.name}</h4>
                  <p className="text-[10px] text-gray-400">Qty: {item.quantity}</p>
                </div>
                <span className="font-mono font-black text-gray-900 dark:text-gray-100">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="h-px bg-indigo-50/45 dark:bg-gray-850" />
          <div className="flex justify-between items-end text-xs font-semibold text-gray-500">
            <span>Payment Method:</span>
            <span className="font-black text-pink-500 uppercase tracking-widest bg-pink-50 dark:bg-pink-955 px-2.5 py-0.5 rounded-full">{paymentMethod}</span>
          </div>
          <div className="flex justify-between items-end">
            <span className="text-xs font-black uppercase text-gray-700 dark:text-gray-300">Grand Total Charged</span>
            <span className="text-lg font-black text-indigo-650 dark:text-indigo-400 font-mono">${totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* Shipping details */}
        <div className="space-y-4 text-xs font-semibold">
          <h3 className="font-extrabold text-[10px] text-indigo-600 dark:text-indigo-400 uppercase tracking-widest flex items-center gap-1.5 border-b pb-2">
            <MapPin className="h-4.5 w-4.5 text-pink-500" />
            <span>Delivery Courier Target</span>
          </h3>

          <div className="space-y-3 p-4 bg-indigo-50/15 dark:bg-gray-950 border border-indigo-100/20 rounded-2xl text-gray-655 dark:text-gray-450 leading-relaxed font-semibold">
            <div className="flex items-center gap-2">
              <UserCheck className="h-4.5 w-4.5 text-pink-550 shrink-0" />
              <span className="font-black text-gray-950 dark:text-gray-100">{shippingAddress.fullName}</span>
            </div>
            <p className="pl-6">{shippingAddress.addressLine}</p>
            <p className="pl-6">{shippingAddress.city}, {shippingAddress.postalCode}</p>
            <div className="h-px bg-indigo-100/10 dark:bg-gray-850" />
            <div className="flex items-center gap-2 text-gray-400 text-[10px] font-mono font-bold">
              <Calendar className="h-3.5 w-3.5 text-pink-300" />
              <span>Checked Out: {new Date(createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Footer Navigation link triggers */}
      <div className="flex items-center justify-center gap-4 flex-wrap pt-2">
        <button
          onClick={() => navigateTo('Products')}
          className="px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-extrabold rounded-full text-xs flex items-center gap-1.5 cursor-pointer shadow-md transition-all transform hover:-translate-y-0.5"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="h-4 w-4 shrink-0" />
        </button>
        <button
          onClick={() => navigateTo('Profile')}
          className="px-6 py-3 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-305 font-extrabold rounded-full text-xs cursor-pointer border border-indigo-100/30 hover:bg-indigo-100/50"
        >
          Manage Order Histories
        </button>
      </div>

    </div>
  );
}
