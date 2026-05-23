import { ArrowRight, Sparkles, Star, Tag, Truck, ShieldCheck, RefreshCw, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Home() {
  const { products, categories, setCategory, navigateTo, toggleWishlist, isInWishlist } = useApp();

  // Pick top 4 products as featured spotlight products
  const featuredProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <div className="space-y-16 pb-20 transition-colors duration-200 animate-fade-in">
      
      {/* 1. Hero Spotlight Carousel Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-950 to-pink-950 text-white rounded-[32px] mx-4 sm:mx-6 lg:mx-8 py-20 px-8 sm:px-16 flex flex-col lg:flex-row items-center justify-between gap-12 shadow-2xl mt-6 border border-pink-500/10">
        
        {/* Floating Decorative Shapes */}
        <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full bg-pink-500/15 blur-3xl animate-bounce-short" />
        <div className="absolute -bottom-12 -right-12 w-64 h-64 rounded-full bg-indigo-500/15 blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/3 right-1/4 w-12 h-12 rounded-full bg-purple-500/10 blur-xl animate-bounce" />
        
        {/* Background Grid Accent */}
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#ec4899_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <div className="z-10 max-w-xl space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500/25 to-indigo-500/25 text-pink-300 border border-pink-400/30 text-xs font-extrabold uppercase tracking-widest backdrop-blur-md animate-pulse">
            <Sparkles className="h-3.5 w-3.5 text-pink-400 fill-current" />
            <span>Adorably Smart Tech & Fit • 25% Off</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight select-none font-sans">
            Find Yours & <br />
            Shop the <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-sm font-sans">Cutest Goods!</span>
          </h1>

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-md mx-auto lg:mx-0">
            SmartCart brings together premium consumer electronics, designer accessories, active fitnesswear, and self-care curation into an immersive, aesthetic e-commerce universe.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <button
              onClick={() => {
                setCategory('All');
                navigateTo('Products');
              }}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-500 via-purple-505 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-extrabold rounded-full transition-all shadow-lg shadow-indigo-500/35 transform hover:-translate-y-1 hover:scale-105 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Explore Curation</span>
              <ArrowRight className="h-4.5 w-4.5 transform group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex items-center gap-2 text-xs text-indigo-200 font-bold">
              <span className="w-2.5 h-2.5 bg-pink-400 rounded-full animate-ping" />
              <span>Free Express Delivery Active</span>
            </div>
          </div>
        </div>

        {/* Featured Product Promo Hero Highlight */}
        <div className="z-10 shrink-0 relative bg-white/5 border border-white/10 p-5 rounded-[24px] max-w-sm hidden lg:block backdrop-blur-md cute-shadow animate-bounce-short">
          <div className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-md">
            HOT PICK
          </div>
          <img
            src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=350&q=80"
            alt="AeroSound Headsets"
            className="w-full h-44 object-cover rounded-[20px] shadow-lg transition-transform hover:scale-105 duration-300 pointer-events-none"
          />
          <div className="mt-4 space-y-2">
            <h3 className="font-extrabold text-sm text-white">AeroSound Noise-Cancelling Headphones</h3>
            <p className="text-xs text-gray-400 line-clamp-2">Spatial acoustics with 40-hour hybrid ANC playback.</p>
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-black text-white">$159.99</span>
                <span className="text-xs text-slate-500 line-through">$199.99</span>
              </div>
              <button 
                onClick={() => navigateTo('Products', { productId: 'prod_1' })}
                className="text-xs font-bold text-pink-400 hover:text-pink-300 underline underline-offset-4 cursor-pointer"
              >
                Snag Detail
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Value Props Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Truck, title: "Free Mini Shipping", desc: "For secure orders above $150", bg: "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500" },
          { icon: ShieldCheck, title: "Secured Portals", desc: "Role-authorized checkout flow", bg: "bg-pink-50 dark:bg-pink-950/40 text-pink-500" },
          { icon: Tag, title: "Sweet Price Reductions", desc: "Unmatched custom discounts", bg: "bg-purple-50 dark:bg-purple-950/40 text-purple-500" },
          { icon: RefreshCw, title: "30-Day Pure Return", desc: "No hard feelings test guarantee", bg: "bg-amber-50 dark:bg-amber-950/40 text-amber-500" }
        ].map((prop, i) => (
          <div key={i} className="flex gap-4 p-5 rounded-3xl bg-white dark:bg-gray-900 border border-indigo-50/50 dark:border-gray-800 shadow-sm transition-all hover:scale-[1.02] duration-200">
            <div className={`p-3 rounded-2xl ${prop.bg} shrink-0 flex items-center justify-center h-12 w-12 shadow-sm`}>
              <prop.icon className="h-5.5 w-5.5" />
            </div>
            <div className="space-y-0.5">
              <h4 className="font-extrabold text-xs text-gray-950 dark:text-gray-100">{prop.title}</h4>
              <p className="text-[11px] text-gray-450 dark:text-gray-400 leading-snug">{prop.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 3. Shop by Category board */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center sm:text-left space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-100 tracking-tight font-sans">
            Shop by Curation ✨
          </h2>
          <p className="text-xs sm:text-sm text-gray-550 dark:text-gray-400">
            Discover cute handpicked high quality departments of premium items.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {categories.map((cat, idx) => {
            const icons = ['💻', '👗', '🍳', '🧴', '🏀', '📚'];
            const icon = icons[idx % icons.length];
            return (
              <div
                key={cat.id}
                onClick={() => {
                  setCategory(cat.categoryName);
                  navigateTo('Products');
                }}
                className="group p-6 rounded-[24px] bg-white dark:bg-gray-900 border border-indigo-50/30 dark:border-gray-800 hover:border-pink-300 dark:hover:border-pink-800 hover:ring-4 hover:ring-pink-500/5 cursor-pointer text-center space-y-3 transition-all transform hover:-translate-y-1 duration-200 shadow-sm"
              >
                <div className="text-4xl text-center flex justify-center items-center h-16 w-16 mx-auto bg-gradient-to-tr from-indigo-50/50 to-pink-50/50 dark:from-indigo-950/20 dark:to-pink-950/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                  <span>{icon}</span>
                </div>
                <h4 className="font-extrabold text-xs text-gray-800 dark:text-gray-200 truncate group-hover:text-pink-500 dark:group-hover:text-pink-400 transition-colors">
                  {cat.categoryName}
                </h4>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Featured Spotlight product catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-gray-100 tracking-tight font-sans">
              Trending Spotlight 🎀
            </h2>
            <p className="text-xs sm:text-sm text-gray-550 dark:text-gray-400">
              The highest rated items and delightful goodies chosen around our store.
            </p>
          </div>
          <button
            onClick={() => {
              setCategory('All');
              navigateTo('Products');
            }}
            className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 hover:text-pink-500 dark:hover:text-pink-400 flex items-center gap-1 group transition-colors"
          >
            <span>See All Products</span>
            <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 duration-250 text-indigo-500 hover:text-pink-500" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.length === 0 ? (
            <div className="col-span-full py-12 text-center text-gray-500 dark:text-gray-400 bg-white/50 dark:bg-gray-900 rounded-[24px]">
              No products available at the moment.
            </div>
          ) : (
            featuredProducts.map((prod) => {
              const discountPercent = prod.discountPrice 
                ? Math.round(((prod.price - prod.discountPrice) / prod.price) * 100) 
                : 0;
              const isSaved = isInWishlist(prod.id);

              return (
                <div
                  key={prod.id}
                  className="group relative flex flex-col justify-between bg-white dark:bg-gray-900 rounded-[28px] border border-indigo-50/50 dark:border-gray-800/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5"
                >
                  
                  {discountPercent > 0 && (
                    <span className="absolute top-4 left-4 z-10 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold text-[9px] px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      -{discountPercent}% OFF
                    </span>
                  )}

                  {/* Wishlist Heart */}
                  <button
                    onClick={() => toggleWishlist(prod)}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/90 dark:bg-gray-900/90 shadow-md rounded-full hover:scale-110 active:scale-95 transition-all text-gray-400 hover:text-rose-500 cursor-pointer border border-indigo-50/20 dark:border-white/5"
                  >
                    <Heart className={`h-4.5 w-4.5 transition-colors ${isSaved ? 'text-rose-500 fill-current' : 'text-gray-400'}`} />
                  </button>

                  <div 
                    onClick={() => navigateTo('ProductDetail', { productId: prod.id })}
                    className="relative aspect-square overflow-hidden bg-gradient-to-tr from-indigo-50/30 to-pink-50/30 dark:from-indigo-950/10 dark:to-pink-950/10 hover:cursor-pointer"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/25 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                      <span className="px-5 py-2.5 bg-white text-gray-950 rounded-full text-xs font-extrabold shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                        Quick Sneak Peek
                      </span>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[9px] font-extrabold tracking-widest text-indigo-400 dark:text-indigo-400 uppercase">
                          {prod.brand}
                        </span>
                        <div className="flex items-center gap-0.5 text-[10px] text-amber-500 font-extrabold bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded-full">
                          <Star className="h-2.5 w-2.5 fill-current shrink-0" />
                          <span>{prod.rating || 'New'}</span>
                        </div>
                      </div>

                      <h3 
                        onClick={() => navigateTo('ProductDetail', { productId: prod.id })}
                        className="font-extrabold text-xs sm:text-sm text-gray-800 dark:text-gray-100 line-clamp-2 hover:text-pink-500 hover:cursor-pointer transition-colors"
                      >
                        {prod.name}
                      </h3>
                    </div>

                    <div className="flex items-end justify-between pt-1">
                      <div className="flex flex-col">
                        {prod.discountPrice ? (
                          <>
                            <span className="text-base font-black text-gray-900 dark:text-gray-50">
                              ${prod.discountPrice}
                            </span>
                            <span className="text-[11px] text-gray-400 line-through">
                              ${prod.price}
                            </span>
                          </>
                        ) : (
                          <span className="text-base font-black text-gray-900 dark:text-gray-50">
                            ${prod.price}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => navigateTo('ProductDetail', { productId: prod.id })}
                        className="px-4 py-2 bg-indigo-50 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-pink-500 text-indigo-600 hover:text-white dark:bg-indigo-950/40 dark:text-indigo-400 dark:hover:text-white rounded-full text-xs font-bold transition-all cursor-pointer shadow-sm hover:shadow-indigo-500/10"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>

                </div>
              );
            })
          )}
        </div>
      </section>

    </div>
  );
}
