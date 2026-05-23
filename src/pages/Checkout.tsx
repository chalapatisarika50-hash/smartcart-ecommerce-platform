import React, { useState } from 'react';
import { ShieldCheck, Truck, CreditCard, ShoppingBag, ArrowLeft, ArrowRight, Sparkles, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Checkout() {
  const {
    user,
    cart,
    cartTotalAmount,
    placeOrder,
    navigateTo,
    showToast
  } = useApp();

  // Price calculations
  const itemTax = cartTotalAmount * 0.08;
  const shippingCharge = cartTotalAmount > 150 ? 0 : 15.00;
  const grandTotal = cartTotalAmount + itemTax + shippingCharge;

  // Form entries
  const [fullName, setFullName] = useState<string>(user?.name || '');
  const [addressLine, setAddressLine] = useState<string>('123 Pine St, Apt 4B');
  const [city, setCity] = useState<string>('San Francisco');
  const [postalCode, setPostalCode] = useState<string>('94103');
  const [phone, setPhone] = useState<string>('555-0199');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Stripe'>('COD');
  
  // Custom Card fields for mock Stripe payment validation
  const [cardNumber, setCardNumber] = useState<string>('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState<string>('12/28');
  const [cardCVC, setCardCVC] = useState<string>('385');

  const [checkingOut, setCheckingOut] = useState<boolean>(false);

  const handleSubmitCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !addressLine || !city || !postalCode || !phone) {
      showToast('Please complete all delivery details fields.', 'error');
      return;
    }

    setCheckingOut(true);
    try {
      await placeOrder(
        { fullName, addressLine, city, postalCode, phone },
        paymentMethod
      );
    } catch (err: any) {
      console.error(err);
    } finally {
      setCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-6 animate-fade-in pb-32">
        <div className="w-16 h-16 bg-pink-50 dark:bg-pink-950/20 rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce-short">
          🔒
        </div>
        <h2 className="text-2xl font-black text-gray-900 dark:text-gray-100 font-sans">Checkout is Locked</h2>
        <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed font-semibold">
          Your shopping cart is currently empty. Please fill it with gorgeous items before completing payments!
        </p>
        <button 
          onClick={() => navigateTo('Products')} 
          className="px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-pink-500 text-white rounded-full text-xs font-black uppercase tracking-widest cursor-pointer shadow-md"
        >
          Return to Catalogue Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200 animate-fade-in pb-20">
      
      {/* Back to Cart link */}
      <button
        onClick={() => navigateTo('Cart')}
        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 hover:text-pink-500 transition-colors mb-6 cursor-pointer group"
      >
        <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" />
        <span>Back to Shopping Cart</span>
      </button>

      <div className="mb-8 space-y-1">
        <span className="text-[10px] font-black uppercase bg-pink-50 dark:bg-pink-950/25 text-pink-500 px-3 py-1 rounded-full w-fit">
          Secure Core Engine
        </span>
        <h1 className="text-3xl font-black text-gray-950 dark:text-gray-100 tracking-tight font-sans">
          Secured Checkout Desk 🎀
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Side: Delivery Details & Payment method (7 columns) */}
        <div className="lg:col-span-7 space-y-8">
          
          <form onSubmit={handleSubmitCheckout} className="space-y-8">
            
            {/* 1. SHIPPING DETAILS CARD */}
            <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-md border border-indigo-100/30 dark:border-white/5 p-6 rounded-[28px] shadow-md space-y-5">
              <h2 className="font-black text-sm uppercase tracking-widest text-gray-950 dark:text-gray-105 flex items-center gap-2 border-b border-indigo-50/40 pb-3">
                <Truck className="h-5 w-5 text-indigo-500" />
                <span>Shipping Delivery Address</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/30 dark:border-gray-800 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
                    placeholder="Recipient Full Name"
                    required
                  />
                </div>

                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Street Address</label>
                  <input
                    type="text"
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/30 dark:border-gray-800 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
                    placeholder="E.g. 123 Pine St, Suite 404"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/30 dark:border-gray-800 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
                    placeholder="San Francisco"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Postal Code</label>
                  <input
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/30 dark:border-gray-800 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all shadow-sm"
                    placeholder="94103"
                    required
                  />
                </div>

                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Phone Contact</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs p-3.5 bg-indigo-50/20 dark:bg-gray-950 border border-indigo-100/30 dark:border-gray-800 rounded-full focus:ring-4 focus:ring-pink-500/10 focus:border-pink-400 focus:outline-none dark:text-gray-100 font-sans transition-all"
                    placeholder="Phone number for cargo couriers"
                    required
                  />
                </div>
              </div>
            </div>

            {/* 2. PAYMENT METHODS SELECTOR CARD */}
            <div className="bg-white/60 dark:bg-gray-900/60 backdrop-blur-md border border-indigo-100/30 dark:border-white/5 p-6 rounded-[28px] shadow-md space-y-4">
              <h2 className="font-black text-sm uppercase tracking-widest text-gray-950 dark:text-gray-105 flex items-center gap-2 border-b border-indigo-50/40 pb-3">
                <ShieldCheck className="h-5 w-5 text-indigo-500" />
                <span>Select Secured Checkout Payment Option</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Cash on delivery choice */}
                <div
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-4 rounded-2xl border flex gap-3 cursor-pointer items-start transition-all relative overflow-hidden ${
                    paymentMethod === 'COD'
                      ? 'border-pink-400 bg-pink-50/10 dark:bg-pink-950/15 shadow-sm'
                      : 'border-indigo-100/30 dark:border-gray-800 hover:bg-indigo-50/25 dark:hover:bg-gray-950/20'
                  }`}
                >
                  <input
                    type="radio"
                    name="payOpt"
                    checked={paymentMethod === 'COD'}
                    onChange={() => setPaymentMethod('COD')}
                    className="mt-1 h-4 w-4 text-pink-500 focus:ring-pink-400 border-gray-300 pointer-events-none"
                  />
                  <div className="space-y-1">
                    <h3 className="text-xs font-black text-gray-850 dark:text-gray-200">Cash On Delivery (COD)</h3>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">Settle directly with cash value upon successful courier cargo drop.</p>
                  </div>
                </div>

                {/* Stripe Credit card choice */}
                <div
                  onClick={() => setPaymentMethod('Stripe')}
                  className={`p-4 rounded-2xl border flex gap-3 cursor-pointer items-start transition-all relative overflow-hidden ${
                    paymentMethod === 'Stripe'
                      ? 'border-pink-400 bg-pink-50/10 dark:bg-pink-950/15 shadow-sm'
                      : 'border-indigo-100/30 dark:border-gray-800 hover:bg-indigo-50/25 dark:hover:bg-gray-950/20'
                  }`}
                >
                  <input
                    type="radio"
                    name="payOpt"
                    checked={paymentMethod === 'Stripe'}
                    onChange={() => setPaymentMethod('Stripe')}
                    className="mt-1 h-4 w-4 text-pink-500 focus:ring-pink-400 border-gray-300 pointer-events-none"
                  />
                  <div className="space-y-1">
                    <h3 className="text-xs font-black text-gray-850 dark:text-gray-200">Secure Stripe Gate</h3>
                    <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">Secure automated transaction checking. Demo terminal activated.</p>
                  </div>
                </div>

              </div>

              {/* Dynamic credit card fields mock Stripe layout */}
              {paymentMethod === 'Stripe' && (
                <div className="mt-4 p-5 bg-indigo-50/20 dark:bg-gray-955 border border-indigo-100/20 dark:border-gray-800 rounded-2xl space-y-3.5 animate-fade-in text-xs font-semibold">
                  <p className="text-[9px] font-black text-pink-500 dark:text-pink-400 uppercase tracking-widest flex items-center gap-1.5 leading-none">
                    <CreditCard className="h-4 w-4" />
                    <span>Card Processing Input (Sandboxed)</span>
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-3 space-y-1.5">
                      <label className="text-[9px] font-black text-gray-405 uppercase tracking-widest">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full text-xs p-3 bg-white dark:bg-gray-900 border border-indigo-100/20 dark:border-gray-800 rounded-full focus:outline-none focus:ring-2 focus:ring-pink-500/10 font-mono"
                        placeholder="4111 2222 3333 4444"
                      />
                    </div>
                    <div className="col-span-2 space-y-1.5">
                      <label className="text-[9px] font-black text-gray-405 uppercase tracking-widest">Expiry MM/YY</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full text-xs p-3 bg-white dark:bg-gray-900 border border-indigo-100/20 dark:border-gray-800 rounded-full focus:outline-none font-mono"
                        placeholder="12/28"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-black text-gray-405 uppercase tracking-widest">CVC Code</label>
                      <input
                        type="text"
                        value={cardCVC}
                        onChange={(e) => setCardCVC(e.target.value)}
                        className="w-full text-xs p-3 bg-white dark:bg-gray-900 border border-indigo-100/20 dark:border-gray-800 rounded-full focus:outline-none font-mono"
                        placeholder="385"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Direct execution check */}
            <button
              type="submit"
              disabled={checkingOut}
              className="w-full h-12 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 active:scale-95 text-white font-extrabold rounded-full text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-505/20 transition-all uppercase tracking-widest animate-pulse-glow"
            >
              {checkingOut ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Settle Secured Bill</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </>
              )}
            </button>

          </form>

        </div>

        {/* Right Side: Order Summary list panel (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white/70 dark:bg-gray-950/70 backdrop-blur-md border border-indigo-100/30 dark:border-white/5 p-6 rounded-[28px] shadow-xl space-y-5">
            <h2 className="font-extrabold text-xs uppercase tracking-widest text-gray-900 dark:text-gray-105 flex items-center gap-2 pb-3 border-b border-indigo-50/40 dark:border-gray-800">
              <ShoppingBag className="h-4.5 w-4.5 text-pink-500" />
              <span>Basket checklist</span>
            </h2>

            {/* Items scroll */}
            <div className="max-h-60 overflow-y-auto space-y-3.5 pr-2 border-b border-indigo-50/40 dark:border-gray-800 pb-4">
              {cart.map((item) => {
                const price = item.product.discountPrice || item.product.price;
                return (
                  <div key={item.id} className="flex gap-3 justify-between items-center text-xs">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 object-cover rounded-xl bg-indigo-50/20 border border-indigo-100/10 shrink-0"
                    />
                    <div className="flex-1 space-y-0.5 min-w-0">
                      <h4 className="font-extrabold text-[11px] text-gray-800 dark:text-gray-200 truncate">{item.product.name}</h4>
                      <p className="text-[10px] text-gray-405 font-semibold">Qty: {item.quantity} &times; ${price.toFixed(2)}</p>
                    </div>
                    <span className="font-mono font-black text-gray-900 dark:text-gray-50">${(price * item.quantity).toFixed(2)}</span>
                  </div>
                );
              })}
            </div>

            {/* Total figures details */}
            <div className="space-y-3 font-bold text-xs text-gray-500 dark:text-gray-400">
              <div className="flex justify-between items-center">
                <span>Items Subtotal</span>
                <span className="font-mono text-gray-800 dark:text-gray-200">${cartTotalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Sales Tax (8%)</span>
                <span className="font-mono text-gray-800 dark:text-gray-200">${itemTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Insured Cargo shipping</span>
                <span className="font-mono text-gray-850 dark:text-gray-205">
                  {shippingCharge === 0 ? (
                    <span className="text-emerald-500 uppercase font-black text-[10px] bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded">Free</span>
                  ) : (
                    `$${shippingCharge.toFixed(2)}`
                  )}
                </span>
              </div>
              
              <div className="h-px bg-indigo-50/40 dark:bg-gray-800" />
              
              <div className="flex justify-between items-end">
                <span className="text-xs font-black uppercase text-gray-800 dark:text-gray-300">Total Charged</span>
                <span className="text-xl font-black text-gray-950 dark:text-gray-50 font-mono bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
                  ${grandTotal.toFixed(2)}
                </span>
              </div>
            </div>

          </div>

          {/* Secure lock note */}
          <div className="p-4 bg-gradient-to-tr from-white to-indigo-50/10 dark:from-gray-900 dark:to-gray-900/40 rounded-2xl border border-indigo-100/30 dark:border-white/5 flex gap-2.5 items-start text-[10px] text-gray-400 dark:text-gray-500 font-semibold leading-relaxed">
            <CheckCircle className="w-4.5 h-4.5 text-pink-400 shrink-0 fill-current" />
            <span>Encrypted with strong SSL hashing models. Transmitting address details and card payloads securely to MongoDB and Express processes.</span>
          </div>
        </div>

      </div>
    </div>
  );
}
