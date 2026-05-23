import { useState, useMemo } from 'react';
import { Star, Sliders, Search, Check, ShoppingBag, Eye, Heart, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ProductListing() {
  const {
    products,
    categories,
    currentCategory,
    setCategory,
    searchQuery,
    setSearchQuery,
    navigateTo,
    addToCart,
    toggleWishlist,
    isInWishlist
  } = useApp();

  const [sortBy, setSortBy] = useState<string>('featured');
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(500);

  // Filter products by search, category and price range
  const filteredSortedProducts = useMemo(() => {
    let result = products.filter(p => {
      // Filter by category
      if (currentCategory !== 'All' && p.category !== currentCategory) {
        return false;
      }
      
      // Filter by search query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(query);
        const matchesBrand = p.brand.toLowerCase().includes(query);
        const matchesDesc = p.description.toLowerCase().includes(query);
        if (!matchesName && !matchesBrand && !matchesDesc) {
          return false;
        }
      }

      // Filter by price
      const activePrice = p.discountPrice || p.price;
      return activePrice >= minPrice && activePrice <= maxPrice;
    });

    // Sorting selections
    if (sortBy === 'price-asc') {
      result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, currentCategory, searchQuery, sortBy, minPrice, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200 animate-fade-in">
      
      {/* Title & Stats Ribbon */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-indigo-50/50 dark:border-gray-800 pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">✨</span>
            <span className="text-[11px] font-extrabold uppercase bg-gradient-to-r from-pink-500 to-indigo-500 bg-clip-text text-transparent tracking-widest">
              Premium Store Catalog
            </span>
          </div>
          <h1 className="text-3xl font-black text-gray-900 dark:text-gray-100 tracking-tight font-sans">
            {currentCategory === 'All' ? 'All Collections' : `${currentCategory} Curation`}
          </h1>
          <p className="text-xs text-gray-550 dark:text-gray-400 mt-1">
            Displaying <span className="font-extrabold text-indigo-500">{filteredSortedProducts.length}</span> of {products.length} products
          </p>
        </div>

        {/* Sorting controls */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
            Sort Goods
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs py-2.5 pl-4 pr-10 rounded-full border border-indigo-100/30 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-350 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 cursor-pointer font-bold"
          >
            <option value="featured">Featured Picks</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Loved Ratings First</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* SIDE BAR FILTER BAR (Glassmorphism layout) */}
        <aside className="space-y-6 lg:sticky lg:top-24 bg-white/70 dark:bg-gray-950/70 p-6 rounded-[28px] border border-indigo-100/30 dark:border-white/5 shadow-xl shadow-indigo-100/5 backdrop-blur-md">
          
          {/* Categories select list */}
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 flex items-center gap-2">
              <Sliders className="h-4 w-4 text-pink-500" />
              <span>Department</span>
            </h3>
            <div className="flex flex-col gap-1.5">
              <button
                onClick={() => setCategory('All')}
                className={`flex items-center justify-between text-xs font-extrabold px-4 py-3 rounded-2xl cursor-pointer text-left transition-all ${
                  currentCategory === 'All'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20'
                }`}
              >
                <span>All Departments</span>
                {currentCategory === 'All' && <Check className="h-3.5 w-3.5" />}
              </button>

              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.categoryName)}
                  className={`flex items-center justify-between text-xs font-extrabold px-4 py-3 rounded-2xl cursor-pointer text-left transition-all ${
                    currentCategory === cat.categoryName
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20'
                  }`}
                >
                  <span className="truncate">{cat.categoryName}</span>
                  {currentCategory === cat.categoryName && <Check className="h-3.5 w-3.5 animate-pulse" />}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-indigo-100/40 dark:bg-gray-800" />

          {/* Price Range sliders filter */}
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500">
              Price Range max (${maxPrice})
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] text-gray-400 font-bold">
                <span>Min: $0</span>
                <span>Max: $500</span>
              </div>
              <input
                type="range"
                min="0"
                max="500"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full h-2 bg-indigo-50 dark:bg-gray-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
              />
            </div>
          </div>

          {searchQuery.trim() !== '' && (
            <>
              <div className="h-px bg-indigo-100/40 dark:bg-gray-800" />
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase">Search Active</span>
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-pink-50/50 dark:bg-pink-950/10 border border-pink-100/50 dark:border-pink-950/30">
                  <span className="text-xs truncate font-semibold text-pink-700 dark:text-pink-300 max-w-[120px]">
                    "{searchQuery}"
                  </span>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-[10px] font-bold text-gray-500 dark:text-gray-400 hover:text-pink-500 hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </>
          )}
        </aside>

        {/* PRODUCTS LISTING GRID */}
        <section className="col-span-1 lg:col-span-3">
          {filteredSortedProducts.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-gray-900 border border-indigo-50/50 dark:border-gray-800 rounded-[32px] space-y-4 cute-shadow">
              <div className="w-16 h-16 rounded-full bg-pink-100 dark:bg-pink-950/40 flex items-center justify-center mx-auto text-3xl animate-bounce-short">
                🌸
              </div>
              <h3 className="font-extrabold text-gray-800 dark:text-gray-200">No cute products found</h3>
              <p className="text-xs text-gray-450 dark:text-gray-400 max-w-sm mx-auto leading-relaxed">
                Try widening your price range boundaries, wiping out search queries, or checking back later!
              </p>
              <button 
                onClick={() => {
                  setCategory('All');
                  setSearchQuery('');
                  setMinPrice(0);
                  setMaxPrice(500);
                }}
                className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white text-xs font-black rounded-full shadow-md hover:shadow-indigo-500/20 cursor-pointer select-none transition-all"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSortedProducts.map((prod) => {
                const isSaved = isInWishlist(prod.id);
                const discountPercent = prod.discountPrice 
                  ? Math.round(((prod.price - prod.discountPrice) / prod.price) * 100) 
                  : 0;

                return (
                  <div
                    key={prod.id}
                    className="group relative flex flex-col justify-between bg-white dark:bg-gray-900 rounded-[28px] border border-indigo-50/50 dark:border-gray-805/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5"
                  >
                    
                    {/* Discount badge */}
                    {discountPercent > 0 && (
                      <span className="absolute top-4 left-4 z-10 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold text-[9px] px-3 py-1 rounded-full uppercase tracking-wider shadow-sm pointer-events-none">
                        Save {discountPercent}%
                      </span>
                    )}

                    {/* Wishlist toggle */}
                    <button
                      onClick={() => toggleWishlist(prod)}
                      className="absolute top-4 right-4 z-10 p-2 bg-white/90 dark:bg-gray-900/90 shadow-md rounded-full hover:scale-110 active:scale-95 transition-all text-gray-400 hover:text-rose-500 cursor-pointer border border-indigo-50/20 dark:border-white/5"
                    >
                      <Heart className={`h-4.5 w-4.5 transition-colors ${isSaved ? 'text-rose-500 fill-current' : 'text-gray-400'}`} />
                    </button>

                    {/* Image block and details popup link */}
                    <div 
                      onClick={() => navigateTo('ProductDetail', { productId: prod.id })}
                      className="relative aspect-square overflow-hidden bg-gradient-to-tr from-indigo-50/30 to-pink-50/30 dark:from-indigo-950/10 dark:to-pink-950/10 hover:cursor-pointer"
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-705 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/25 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                        <span className="flex items-center gap-1.5 px-4 py-2 bg-white text-gray-900 rounded-full text-xs font-extrabold shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                          <Eye className="h-4 w-4 text-indigo-500" />
                          <span>View Detail</span>
                        </span>
                      </div>
                    </div>

                    {/* Copy details */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[9px] text-indigo-400 font-extrabold uppercase tracking-widest">
                          <span>{prod.brand}</span>
                          <div className="flex items-center gap-0.5 text-[10px] text-amber-500 font-extrabold bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded-full">
                            <Star className="h-2.5 w-2.5 fill-current shrink-0" />
                            <span>{prod.rating || 'New'}</span>
                          </div>
                        </div>

                        <h3
                          onClick={() => navigateTo('ProductDetail', { productId: prod.id })}
                          className="font-extrabold text-xs sm:text-sm text-gray-800 dark:text-gray-100 line-clamp-2 hover:text-pink-500 cursor-pointer transition-colors"
                        >
                          {prod.name}
                        </h3>
                        <p className="text-[11px] text-gray-450 dark:text-gray-400 line-clamp-2 leading-relaxed">
                          {prod.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-indigo-50/30 dark:border-gray-800">
                        <div className="flex flex-col">
                          {prod.discountPrice ? (
                            <>
                              <span className="text-base font-black text-gray-900 dark:text-gray-50">
                                ${prod.discountPrice}
                              </span>
                              <span className="text-[11px] text-gray-405 line-through">
                                ${prod.price}
                              </span>
                            </>
                          ) : (
                            <span className="text-base font-black text-gray-900 dark:text-gray-50">
                              ${prod.price}
                            </span>
                          )}
                        </div>

                        {prod.stock <= 0 ? (
                          <span className="text-[10px] font-black text-rose-500 bg-rose-50 dark:bg-rose-955/20 px-3 py-1.5 rounded-full border border-rose-100/50 dark:border-rose-900/30 uppercase tracking-wider">
                            Sold Out
                          </span>
                        ) : (
                          <button
                            onClick={() => addToCart(prod.id, 1)}
                            className="px-4 py-2 bg-indigo-50 hover:bg-gradient-to-r hover:from-indigo-500 hover:to-pink-500 text-indigo-600 hover:text-white dark:bg-indigo-950/40 dark:text-indigo-400 dark:hover:text-white rounded-full text-xs font-bold transition-all cursor-pointer shadow-sm hover:shadow-indigo-500/10"
                          >
                            <span>Add To Cart</span>
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
