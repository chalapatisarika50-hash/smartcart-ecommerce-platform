import { useApp } from '../context/AppContext';

export default function Footer() {
  const { navigateTo } = useApp();

  return (
    <footer className="bg-white/40 dark:bg-gray-950/40 border-t border-indigo-100/30 dark:border-white/5 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Column 1 - Brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-pink-500 to-indigo-500 flex items-center justify-center font-black text-white text-xs">
                S
              </div>
              <span className="text-sm font-black tracking-widest bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent uppercase">
                SmartCart
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
              Experience the smartest way to shop premium consumer electronics, designer apparel, luxury home gear, and organic skincare in one immersive, cozy portal.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Shopping Board
            </h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => navigateTo('Products')}
                  className="text-xs text-gray-500 hover:text-pink-500 dark:text-gray-400 dark:hover:text-pink-400 transition-colors font-bold cursor-pointer"
                >
                  Browse Store Catalog
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('Cart')}
                  className="text-xs text-gray-500 hover:text-pink-500 dark:text-gray-400 dark:hover:text-pink-400 transition-colors font-bold cursor-pointer"
                >
                  My Cart Basket
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 - Settings */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Customer Area
            </h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => navigateTo('Profile')}
                  className="text-xs text-gray-500 hover:text-pink-500 dark:text-gray-400 dark:hover:text-pink-400 transition-colors font-bold cursor-pointer"
                >
                  Account Dashboard
                </button>
              </li>
              <li>
                <button 
                  onClick={() => navigateTo('Profile')}
                  className="text-xs text-gray-500 hover:text-pink-500 dark:text-gray-400 dark:hover:text-pink-400 transition-colors font-bold cursor-pointer"
                >
                  Tracking My Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4 - Developer Info & DB seeds */}
          <div className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Demo Credentials
            </h4>
            <div className="p-3 bg-gradient-to-tr from-indigo-50/50 to-pink-50/50 dark:from-gray-900/60 dark:to-gray-900/10 border border-indigo-100/40 dark:border-white/5 rounded-2xl space-y-1">
              <p className="text-[10px] text-gray-500 dark:text-gray-400 font-mono font-semibold">
                Admin: admin@smartcart.com / admin123
              </p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400 font-mono font-semibold">
                User: user@smartcart.com / user123
              </p>
            </div>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-indigo-50/40 dark:border-white/5 text-center">
          <p className="text-xs text-gray-400 dark:text-gray-600 font-semibold">
            &copy; {new Date().getFullYear()} SmartCart E-Commerce. Built with Node Express backend, Mongoose schema structures, and Vite React.
          </p>
        </div>
      </div>
    </footer>
  );
}
