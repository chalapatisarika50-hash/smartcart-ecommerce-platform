import React, { useEffect, useState } from 'react';
import { Star, Truck, ShieldCheck, Heart, ShoppingCart, Plus, Minus, ArrowLeft, Send, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { Product } from '../types';

export default function ProductDetail() {
  const {
    selectedProductId,
    navigateTo,
    addToCart,
    toggleWishlist,
    isInWishlist,
    isAuthenticated,
    user,
    showToast
  } = useApp();

  const [product, setProduct] = useState<Product | null>(null);
  const [qty, setQty] = useState<number>(1);
  const [detailLoading, setDetailLoading] = useState<boolean>(true);

  // Review state
  const [ratingInput, setRatingInput] = useState<number>(5);
  const [commentInput, setCommentInput] = useState<string>('');
  const [reviewSubmitting, setReviewSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!selectedProductId) {
      navigateTo('Products');
      return;
    }
    loadDetails();
  }, [selectedProductId]);

  const loadDetails = async () => {
    setDetailLoading(true);
    try {
      const data = await apiService.getProduct(selectedProductId!);
      setProduct(data.product);
    } catch (e) {
      console.error(e);
      showToast('Failed to load product details.', 'error');
      navigateTo('Products');
    } finally {
      setDetailLoading(false);
    }
  };

  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast('You must be signed in to submit product reviews.', 'error');
      navigateTo('Login');
      return;
    }
    if (!commentInput.trim()) return;

    setReviewSubmitting(true);
    try {
      const res = await apiService.reviewProduct(product!.id, ratingInput, commentInput);
      setProduct(res.product); // update local detail instantly
      setCommentInput('');
      setRatingInput(5);
      showToast('Review registered! Thank you.', 'success');
    } catch (err: any) {
      showToast(err.message || 'Review failed.', 'error');
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (detailLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-t-pink-500 border-indigo-500 rounded-full animate-spin" />
        <p className="text-sm text-gray-500 font-bold">Assembling details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-black">Product Not Found</h2>
        <button 
          onClick={() => navigateTo('Products')} 
          className="mt-4 px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-pink-505 text-white font-bold rounded-full text-xs"
        >
          Return to Catalogue
        </button>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const currentPrice = product.discountPrice || product.price;
  const savingAmount = product.discountPrice ? (product.price - product.discountPrice).toFixed(2) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200 animate-fade-in pb-20">
      
      {/* Return action link */}
      <button
        onClick={() => navigateTo('Products')}
        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 hover:text-pink-500 transition-colors mb-6 cursor-pointer group"
      >
        <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-1 transition-transform" />
        <span>Return to Catalog Collections</span>
      </button>

      {/* Main detail columns grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 border-b border-indigo-50/50 dark:border-gray-850 pb-16 mb-16">
        
        {/* Left Side: Dynamic image display */}
        <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-tr from-indigo-50/50 to-pink-55/30 dark:from-indigo-950/15 dark:to-pink-950/20 p-6 border border-indigo-100/30 dark:border-gray-800 shadow-xl aspect-square max-h-[500px] flex items-center justify-center group">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-[24px] shadow-sm group-hover:scale-105 transition-transform duration-500 pointer-events-none"
          />
          {product.discountPrice && (
            <span className="absolute top-8 left-8 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold text-[10px] px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-md">
              Promo Active
            </span>
          )}
        </div>

        {/* Right Side: Product Details */}
        <div className="space-y-6 flex flex-col justify-center">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <span className="px-3.5 py-1.5 rounded-full bg-pink-50 dark:bg-pink-950/30 text-pink-500 dark:text-pink-400 text-[10px] font-black uppercase tracking-widest">
                {product.category}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-amber-500 font-extrabold bg-amber-50/50 dark:bg-amber-950/10 px-3 py-1 rounded-full border border-amber-100/30">
                <Star className="h-3.5 w-3.5 fill-current shrink-0" />
                <span>{product.rating ? `${product.rating} Weighted Stars` : 'Not Rated'}</span>
                {product.reviews && (
                  <span className="text-gray-400 dark:text-gray-500 font-semibold text-[11px]">({product.reviews.length} feedback posts)</span>
                )}
              </div>
            </div>

            <h1 className="text-2xl sm:text-3.5xl font-black text-gray-900 dark:text-gray-100 tracking-tight leading-tight font-sans">
              {product.name}
            </h1>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">
              Brand Curation: <span className="text-indigo-600 dark:text-indigo-400">{product.brand}</span>
            </p>
          </div>

          <div className="h-px bg-indigo-50/50 dark:bg-gray-800" />

          {/* Pricing Details */}
          <div className="p-5 bg-gradient-to-tr from-white to-indigo-50/20 dark:from-gray-900 dark:to-gray-900/40 rounded-3xl border border-indigo-100/30 dark:border-gray-800 space-y-1.5 cute-shadow">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-gray-950 dark:text-gray-100">
                ${currentPrice}
              </span>
              {product.discountPrice && (
                <span className="text-base text-gray-400 line-through">
                  ${product.price}
                </span>
              )}
            </div>
            {product.discountPrice && (
              <div className="flex items-center gap-1 text-[11px] font-bold text-pink-500 dark:text-pink-400">
                <Sparkles className="w-3.5 h-3.5 text-pink-400 fill-current shrink-0" />
                <span>Save ${savingAmount}! Unlocked seasonal promo deduction.</span>
              </div>
            )}
          </div>

          {/* Description list */}
          <div className="space-y-2 text-xs sm:text-sm text-gray-655 dark:text-gray-400 leading-relaxed">
            <h3 className="font-extrabold text-xs text-gray-950 dark:text-gray-100 uppercase tracking-widest">Item description</h3>
            <p>{product.description}</p>
          </div>

          {/* Inventory info & Wishlist/Cart Trigger actions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-gray-400 dark:text-gray-500">
              <span>Availability:</span>
              {product.stock > 0 ? (
                <span className="text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1 rounded-full border border-emerald-100/50 dark:border-emerald-900/30 text-[11px] font-black">
                  {product.stock} items currently active
                </span>
              ) : (
                <span className="text-rose-500 bg-rose-50 dark:bg-rose-950/20 px-3 py-1 rounded-full border border-rose-100/50 dark:border-rose-900/30 text-[11px] font-black">
                  Temporarily Sold Out
                </span>
              )}
            </div>

            {product.stock > 0 && (
              <div className="flex items-center gap-4 flex-wrap">
                
                {/* Quantity selector */}
                <div className="flex items-center border border-indigo-100/40 dark:border-gray-800 rounded-full bg-white dark:bg-gray-900 overflow-hidden shadow-sm h-12">
                  <button
                    onClick={() => setQty(prev => Math.max(1, prev - 1))}
                    className="px-4 text-gray-500 hover:text-pink-500 hover:bg-indigo-50/50 dark:hover:bg-gray-800 h-full flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-3 font-extrabold text-sm text-gray-800 dark:text-gray-100 w-10 text-center select-none font-mono">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(prev => Math.min(product.stock, prev + 1))}
                    className="px-4 text-gray-500 hover:text-pink-500 hover:bg-indigo-50/50 dark:hover:bg-gray-800 h-full flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Add To Cart button */}
                <button
                  onClick={() => addToCart(product.id, qty)}
                  className="flex-1 min-w-[170px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-550 hover:from-indigo-600 hover:to-pink-600 active:scale-95 text-white font-extrabold rounded-full text-xs h-12 flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 transition-all cursor-pointer"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add {qty} to Shopping Cart</span>
                </button>

                {/* Wishlist toggle icon */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="p-3 bg-white hover:bg-rose-50 dark:bg-gray-900 border border-indigo-100/30 dark:border-gray-800 rounded-full hover:text-rose-500 hover:border-rose-200 transition-all h-12 w-12 flex items-center justify-center cursor-pointer shadow-sm hover:scale-110"
                  title="Add to Wishlist"
                >
                  <Heart className={`h-5 w-5 ${isFavorited ? 'text-rose-500 fill-current' : 'text-gray-500'}`} />
                </button>

              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-indigo-50/30 dark:border-gray-800 text-[11px] text-gray-400 font-semibold">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-pink-500 animate-bounce-short" />
              <span>Free Express Cargo Included</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Full Protection Guarantee</span>
            </div>
          </div>

        </div>

      </div>

      {/* REVIEWS & FEEDBACK BOARD */}
      <section className="space-y-8 max-w-4xl">
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-black text-gray-950 dark:text-gray-100 tracking-tight font-sans">
            Rating & Cozy Remarks 🎀
          </h2>
          <p className="text-xs text-gray-550 dark:text-gray-400">
            Hear what other smart shoppers are saying, or register your own verified review below!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Write a review form */}
          <div className="md:col-span-1 bg-white dark:bg-gray-900 border border-indigo-100/30 dark:border-white/5 p-6 rounded-[28px] shadow-md space-y-4">
            <h3 className="font-extrabold text-xs text-gray-800 dark:text-gray-200 uppercase tracking-wider">Leave Feedback</h3>
            
            {isAuthenticated ? (
              <form onSubmit={handleCreateReview} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Select Weighted Stars</label>
                  <div className="flex items-center gap-1.5 bg-indigo-50/20 dark:bg-gray-950 p-2 rounded-2xl w-fit">
                    {[1, 2, 3, 4, 5].map((stars) => (
                      <button
                        key={stars}
                        type="button"
                        onClick={() => setRatingInput(stars)}
                        className="text-amber-500 hover:scale-120 active:scale-95 transition-transform"
                      >
                        <Star className={`h-5 w-5 ${stars <= ratingInput ? 'fill-current' : 'stroke-1'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Describe your opinion</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about the design, acoustics, or delivery..."
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    className="w-full text-xs p-3.5 bg-indigo-50/30 dark:bg-gray-950 border border-indigo-100/30 dark:border-gray-800 rounded-2xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-500/10 placeholder:text-gray-400 dark:placeholder:text-gray-600 transition-all font-sans"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={reviewSubmitting}
                  className="w-full h-11 bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-extrabold rounded-full text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-md transition-all"
                >
                  {reviewSubmitting ? (
                    <div className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Publish Remarks</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-3">
                <p className="text-xs text-gray-400">Please sign in to rate or review.</p>
                <button
                  type="button"
                  onClick={() => navigateTo('Login')}
                  className="px-6 py-2.5 bg-indigo-55 bg-gradient-to-r from-indigo-550 to-pink-500 text-white hover:opacity-90 rounded-full text-xs font-bold w-full shadow-sm"
                >
                  Log In Now
                </button>
              </div>
            )}
          </div>

          {/* List of reviews */}
          <div className="md:col-span-2 space-y-4">
            {(!product.reviews || product.reviews.length === 0) ? (
              <div className="text-center py-12 bg-white dark:bg-gray-900 border border-dashed border-indigo-100/40 dark:border-gray-800 rounded-3xl">
                <p className="text-xs text-gray-405">Zero remarks recorded so far. Be the first to share your experience!</p>
              </div>
            ) : (
              // Newer reviews at the top
              [...product.reviews]
                .reverse()
                .map((rev, idx) => (
                  <div
                    key={idx}
                    className="p-5 bg-white dark:bg-gray-900 border border-indigo-50/50 dark:border-gray-850 rounded-2xl space-y-3 shadow-xs hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h4 className="font-extrabold text-xs text-gray-850 dark:text-gray-200 flex items-center gap-1">
                          <span>{rev.userName}</span>
                          <span className="text-emerald-500 text-[9px] bg-emerald-50 dark:bg-emerald-950/30 px-1.5 py-0.5 rounded-full font-black uppercase tracking-widest leading-none">Verified Buyer</span>
                        </h4>
                        <p className="text-[10px] text-gray-400 font-mono mt-0.5">
                          {new Date(rev.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-0.5 text-xs text-amber-500 font-extrabold bg-amber-50/50 dark:bg-amber-950/30 px-2.5 py-0.5 rounded-full shrink-0">
                        <Star className="h-3 w-3 fill-current shrink-0" />
                        <span>{rev.rating}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-655 dark:text-gray-350 leading-relaxed font-sans pr-4">
                      {rev.comment}
                    </p>
                  </div>
                ))
            )}
          </div>

        </div>

      </section>

    </div>
  );
}
