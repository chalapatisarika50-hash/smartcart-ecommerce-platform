import { ShoppingCart, Heart, User, LogOut, Sun, Moon, Search, Sliders, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar() {
  const {
    user,
    isAuthenticated,
    logout,
    cartTotalCount,
    wishlist,
    navigateTo,
    darkMode,
    toggleDarkMode,
    searchQuery,
    setSearchQuery,
    categories,
    currentCategory,
    setCategory
  } = useApp();

  return (
    <header className="sticky top-0 z-40 w-full glass-nav cute-shadow transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <div 
            onClick={() => navigateTo('Home')} 
            className="flex items-center gap-2 cursor-pointer shrink-0 group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-extrabold text-xl font-sans">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400 hidden sm:block font-sans">
                SmartCart
              </span>
              <span className="text-[9px] font-bold text-pink-500 dark:text-pink-400 tracking-widest uppercase hidden sm:block -mt-1 pl-0.5">
                • CUTE PREMIUM •
              </span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md relative hidden md:block group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 dark:text-gray-500 group-focus-within:text-pink-500 transition-colors">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="Search cute goodies, brands, categories..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                // Redirect to shop view if searching from home
                navigateTo('Products');
              }}
              className="w-full pl-11 pr-5 py-2.5 text-xs bg-indigo-50/40 dark:bg-gray-900 border border-indigo-100/40 dark:border-gray-800 rounded-full focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 dark:text-gray-100 transition-all placeholder:text-gray-400 dark:placeholder:text-gray-500"
            />
          </div>

          {/* Actions & Navigation Links */}
          <div className="flex items-center gap-2 sm:gap-4 ml-auto shrink-0">
            
            {/* Catalog Navigate */}
            <button
              onClick={() => navigateTo('Products')}
              className="px-4 py-2 rounded-full text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-pink-500 dark:hover:text-pink-400 transition-all cursor-pointer"
            >
              Shop
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-full text-gray-600 dark:text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all cursor-pointer transform hover:scale-110"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5 text-indigo-600" />}
            </button>

            {/* Wishlist Link */}
            <button
              onClick={() => navigateTo('Profile')}
              className="p-2.5 rounded-full text-gray-600 dark:text-gray-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 hover:text-rose-500 dark:hover:text-rose-400 transition-all relative cursor-pointer transform hover:scale-110"
              title="Wishlist"
            >
              <Heart className={`h-4.5 w-4.5 ${wishlist.length > 0 ? 'text-rose-500 fill-current' : ''}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center animate-bounce shadow-md">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Cart Link */}
            <button
              onClick={() => navigateTo('Cart')}
              className="p-2.5 rounded-full text-gray-600 dark:text-gray-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all relative cursor-pointer transform hover:scale-110"
              title="My Cart"
            >
              <ShoppingCart className="h-4.5 w-4.5" />
              {cartTotalCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                  {cartTotalCount}
                </span>
              )}
            </button>

            {/* Member Panel Links */}
            <div className="h-5 w-px bg-indigo-100/60 dark:bg-gray-800" />

            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                
                {/* Admin Indicator */}
                {user.role === 'admin' && (
                  <button
                    onClick={() => navigateTo('AdminDashboard')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-pink-50 dark:bg-pink-950/30 text-pink-600 dark:text-pink-400 text-[10px] font-extrabold hover:opacity-95 transition-all border border-pink-150/40 animate-pulse cursor-pointer"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Admin</span>
                  </button>
                )}

                {/* Profile Link */}
                <button
                  onClick={() => navigateTo('Profile')}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs text-gray-700 dark:text-gray-200 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all font-bold cursor-pointer border border-transparent hover:border-indigo-100/30"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-400 to-indigo-500 p-0.5 flex items-center justify-center shadow-md shadow-indigo-100/50 dark:shadow-none">
                    <div className="w-full h-full bg-white dark:bg-gray-900 rounded-full flex items-center justify-center overflow-hidden">
                      <User className="h-3 w-3 text-indigo-500" />
                    </div>
                  </div>
                  <span className="hidden sm:inline max-w-[90px] truncate">{user.name}</span>
                </button>

                {/* Logout Button */}
                <button
                  onClick={logout}
                  className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-full transition-all cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => navigateTo('Login')}
                  className="px-4 py-2 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-full transition-all cursor-pointer"
                >
                  Login
                </button>
                <button
                  onClick={() => navigateTo('Register')}
                  className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 rounded-full shadow-md shadow-indigo-500/20 transform hover:-translate-y-0.5 transition-all cursor-pointer text-center"
                >
                  Sign Up
                </button>
              </div>
            )}

          </div>

        </div>
      </div>
    </header>
  );
}
