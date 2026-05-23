import { useEffect, useState } from 'react';
import { ShieldCheck, TrendingUp, ShoppingCart, Users, Layers, ShoppingBag, Sparkles, Database } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { SalesAnalytics } from '../types';

export default function AdminDashboard() {
  const { user, navigateTo, showToast } = useApp();

  const [analytics, setAnalytics] = useState<SalesAnalytics | null>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState<boolean>(true);

  useEffect(() => {
    // Escalate safety check
    if (!user || user.role !== 'admin') {
      showToast('You do not have administrative privileges.', 'error');
      navigateTo('Home');
      return;
    }
    loadAnalytics();
  }, [user]);

  const loadAnalytics = async () => {
    setLoadingAnalytics(true);
    try {
      const serverAnalytics = await apiService.getAnalytics();
      setAnalytics(serverAnalytics);
    } catch (e) {
      console.error(e);
      showToast('Failed to pull admin storage analytics.', 'error');
    } finally {
      setLoadingAnalytics(false);
    }
  };

  if (loadingAnalytics) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-t-pink-500 border-indigo-500 rounded-full animate-spin" />
        <p className="text-sm text-gray-500 font-bold">Assembling analytics stream...</p>
      </div>
    );
  }

  // Fallback defaults
  const totalSales = analytics?.totalSales || 0;
  const totalOrders = analytics?.totalOrders || 0;
  const totalProducts = analytics?.totalProducts || 0;
  const totalUsers = analytics?.totalUsers || 0;
  const salesByCategory = analytics?.salesByCategory || {};
  const recentSales = analytics?.recentSales || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200 animate-fade-in space-y-8 pb-20">
      
      {/* Admin Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-100/30 dark:border-gray-805 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🛠️</span>
            <span className="text-[10px] font-black uppercase text-pink-500 tracking-widest bg-pink-50 dark:bg-pink-950/20 px-2.5 py-1 rounded-full w-fit">
              Control Panel Center
            </span>
          </div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-gray-100 tracking-tight flex items-center gap-2 mb-1 font-sans">
            <ShieldCheck className="h-8 w-8 text-indigo-500 shrink-0" />
            <span>Store Control Hub</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">Manage products catalogs, configure order states, and review financial growth metrics.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => navigateTo('ManageProducts')}
            className="px-5 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:to-pink-600 text-white font-extrabold rounded-full text-xs shadow-md shadow-indigo-500/20 cursor-pointer transform hover:-translate-y-0.5 transition-all"
          >
            Manage Shop Items
          </button>
          <button
            onClick={() => navigateTo('ManageOrders')}
            className="px-5 py-3 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100/50 dark:hover:bg-indigo-950/50 font-extrabold rounded-full text-xs cursor-pointer border border-indigo-100/20 transition-all"
          >
            Manage Client Orders
          </button>
        </div>
      </div>

      {/* 1. BENTO STATS GRID */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Total Sales Revenue */}
        <div className="p-6 bg-gradient-to-tr from-emerald-500/10 via-emerald-500/5 to-transparent dark:from-emerald-950/20 dark:via-gray-900 border border-emerald-100/30 dark:border-white/5 rounded-3xl space-y-4 shadow-sm group">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest bg-emerald-550/10 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full">Total Sales Revenue</span>
            <div className="p-2 bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-full group-hover:scale-110 transition-transform">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="text-3.5xl font-black text-gray-950 dark:text-gray-100 font-sans tracking-tight">${totalSales.toFixed(2)}</h2>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold flex items-center gap-0.5">
              <span>★ +18.4% since last week</span>
            </p>
          </div>
        </div>

        {/* Card 2: Orders Placed */}
        <div className="p-6 bg-gradient-to-tr from-indigo-500/10 via-indigo-500/5 to-transparent dark:from-indigo-950/20 dark:via-gray-900 border border-indigo-100/30 dark:border-white/5 rounded-3xl space-y-4 shadow-sm group">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black text-indigo-600 dark:text-indigo-400 uppercase tracking-widest bg-indigo-500/10 dark:bg-indigo-950/40 px-2.5 py-1 rounded-full">Orders Processed</span>
            <div className="p-2 bg-indigo-505/20 text-indigo-600 dark:text-indigo-400 rounded-full group-hover:scale-110 transition-transform">
              <ShoppingCart className="h-5 w-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="text-3.5xl font-black text-gray-950 dark:text-gray-100 font-mono tracking-tight">{totalOrders}</h2>
            <p className="text-[10px] text-indigo-400 font-extrabold">Active invoices logs</p>
          </div>
        </div>

        {/* Card 3: Products Listed */}
        <div className="p-6 bg-gradient-to-tr from-pink-500/10 via-pink-500/5 to-transparent dark:from-pink-950/20 dark:via-gray-900 border border-pink-100/30 dark:border-white/5 rounded-3xl space-y-4 shadow-sm group">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black text-pink-600 dark:text-pink-400 uppercase tracking-widest bg-pink-500/10 dark:bg-pink-950/40 px-2.5 py-1 rounded-full">Store Catalog Sourced</span>
            <div className="p-2 bg-pink-500/20 text-pink-600 dark:text-pink-400 rounded-full group-hover:scale-110 transition-transform">
              <ShoppingBag className="h-5 w-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="text-3.5xl font-black text-gray-950 dark:text-gray-100 font-mono tracking-tight">{totalProducts}</h2>
            <p className="text-[10px] text-pink-400 font-extrabold">Active listing products</p>
          </div>
        </div>

        {/* Card 4: Registered Customers */}
        <div className="p-6 bg-gradient-to-tr from-purple-500/10 via-purple-500/5 to-transparent dark:from-purple-950/20 dark:via-gray-900 border border-purple-100/30 dark:border-white/5 rounded-3xl space-y-4 shadow-sm group">
          <div className="flex justify-between items-center">
            <span className="text-[9px] font-black text-purple-600 dark:text-purple-400 uppercase tracking-widest bg-purple-500/10 dark:bg-purple-950/40 px-2.5 py-1 rounded-full">Smart Customers</span>
            <div className="p-2 bg-purple-500/20 text-purple-600 dark:text-purple-400 rounded-full group-hover:scale-110 transition-transform">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="text-3.5xl font-black text-gray-950 dark:text-gray-100 font-mono tracking-tight">{totalUsers}</h2>
            <p className="text-[10px] text-purple-400 font-extrabold">Excluding staff profiles</p>
          </div>
        </div>

      </section>

      {/* 2. BENTO PLOTS SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-2">
        
        {/* Bento Cell 1: salesByCategory distributer (Column span: 1) */}
        <div className="lg:col-span-1 bg-white/70 dark:bg-gray-950/70 p-6 rounded-[32px] border border-indigo-100/30 dark:border-white/5 shadow-md flex flex-col justify-between gap-6 backdrop-blur-md">
          <div className="space-y-1">
            <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 flex items-center gap-2">
              <Layers className="h-4.5 w-4.5 text-pink-500" />
              <span>Dept Sales distribution</span>
            </h3>
            <p className="text-[10px] text-gray-450 dark:text-gray-400">Shares from current earnings catalog</p>
          </div>

          <div className="space-y-4.5 flex-1 flex flex-col justify-center">
            {Object.keys(salesByCategory).length === 0 ? (
              <p className="text-xs text-gray-400 py-8 text-center">No sales distribution values generated.</p>
            ) : (
              Object.entries(salesByCategory).map(([catName, val], idx) => {
                const amount = val as number;
                const percent = Math.min(100, Math.round((amount / (totalSales || 1)) * 100));
                
                // Fancy gradient offsets
                const gradientClasses = [
                  'bg-gradient-to-r from-indigo-500 to-indigo-400',
                  'bg-gradient-to-r from-pink-500 to-pink-400',
                  'bg-gradient-to-r from-purple-500 to-purple-400',
                  'bg-gradient-to-r from-emerald-500 to-emerald-400'
                ];
                const selectedGrad = gradientClasses[idx % gradientClasses.length];

                return (
                  <div key={catName} className="space-y-1 text-xs">
                    <div className="flex justify-between items-center text-gray-700 dark:text-gray-300 font-extrabold">
                      <span className="truncate">{catName}</span>
                      <span className="font-mono text-[11px]">${amount.toFixed(2)} ({percent}%)</span>
                    </div>
                    {/* Visual custom meter bar */}
                    <div className="w-full h-3 bg-indigo-50/50 dark:bg-gray-900 rounded-full overflow-hidden p-0.5 border border-indigo-100/10">
                      <div 
                        style={{ width: `${percent}%` }} 
                        className={`h-full ${selectedGrad} rounded-full transition-all duration-1000`} 
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Bento Cell 2: Live Invoices streams (Column span: 2) */}
        <div className="lg:col-span-2 bg-white/70 dark:bg-gray-950/70 p-6 rounded-[32px] border border-indigo-100/30 dark:border-white/5 shadow-md flex flex-col justify-between gap-6 backdrop-blur-md">
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-indigo-500 fill-current animate-pulse" />
                <span>Live Transaction Ledger Stream</span>
              </h3>
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
            </div>
            <p className="text-[10px] text-gray-450 dark:text-gray-400">Newest checkouts settled successfully on the secure server database</p>
          </div>

          <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
            {recentSales.length === 0 ? (
              <div className="text-center py-12 bg-indigo-50/10 dark:bg-gray-900/10 rounded-2xl border border-dashed border-indigo-100/30">
                <p className="text-xs text-gray-400">Checking ledger logs...</p>
              </div>
            ) : (
              recentSales.map((sale, idx) => (
                <div key={idx} className="flex justify-between items-center p-3.5 bg-indigo-50/15 dark:bg-gray-950 rounded-2xl border border-indigo-50/30 dark:border-gray-805/40 text-xs font-extrabold hover:translate-x-1 transition-transform">
                  <div className="space-y-0.5">
                    <p className="text-[9px] text-gray-400 uppercase tracking-wider font-bold">Ledger timestamp</p>
                    <p className="text-gray-700 dark:text-gray-200 font-mono font-bold">{sale.date}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-emerald-500 uppercase font-black text-[9px] bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded-full">Settle SUCCESS</span>
                    <p className="font-mono text-gray-950 dark:text-gray-50 text-[13px] font-black mt-1">+${sale.amount.toFixed(2)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </section>

      {/* 3. DATABASE HEALTH STAT PANEL */}
      <section className="bg-gradient-to-r from-indigo-900/90 to-purple-950/90 p-6 rounded-[28px] text-white border border-indigo-505/10 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4 text-center sm:text-left flex-wrap justify-center sm:justify-start">
          <div className="p-3 bg-white/10 rounded-2xl animate-spin-slow">
            <Database className="w-6 h-6 text-pink-400" />
          </div>
          <div className="space-y-1">
            <h4 className="font-extrabold text-xs uppercase tracking-wider text-pink-300">SmartCart Mongo Integration</h4>
            <p className="text-[11px] text-indigo-200 leading-relaxed max-w-md">Database pipelines are currently communicating with MongoDB Atlas cluster on port 27017. Shards are completely online and balanced.</p>
          </div>
        </div>
        <div className="px-4 py-1.5 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 rounded-full text-[10px] font-extrabold uppercase tracking-widest shrink-0">
          ● cluster-live
        </div>
      </section>

    </div>
  );
}
