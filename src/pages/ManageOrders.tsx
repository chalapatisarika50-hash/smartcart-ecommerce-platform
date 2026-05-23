import { useEffect, useState } from 'react';
import { Package, Truck, ArrowLeft, ShieldAlert, Calendar, ClipboardCheck, AlertCircle, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/api';
import { Order } from '../types';

export default function ManageOrders() {
  const { user, navigateTo, showToast } = useApp();

  const [ordersList, setOrdersList] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      showToast('Administrative authorization required.', 'error');
      navigateTo('Home');
      return;
    }
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    try {
      const serverOrders = await apiService.getOrders();
      setOrdersList(serverOrders);
    } catch (e) {
      console.error(e);
      showToast('Failed to pull order logs catalog.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId: string, currentStatus: Order['status'], newStatus: Order['status']) => {
    if (currentStatus === newStatus) return;

    setUpdatingId(orderId);
    try {
      const res = await apiService.updateOrderStatus(orderId, newStatus);
      showToast(`Order status updated to "${newStatus}"!`, 'success');
      setOrdersList(prev => prev.map(o => o.id === orderId ? res.order : o));
    } catch (err: any) {
      showToast(err.message || 'Error editing shipping status.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusBadgeColor = (status: Order['status']) => {
    return {
      Pending: 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200/50',
      Processing: 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-405 border-indigo-200/50',
      Shipped: 'bg-teal-50 dark:bg-teal-950/20 text-teal-700 dark:text-teal-400 border-teal-200/55',
      Delivered: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-250/50',
      Cancelled: 'bg-rose-50 dark:bg-rose-955/20 text-rose-700 dark:text-rose-400 border-rose-200/40'
    }[status];
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-gray-400 font-mono">Loading user order sheets...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200 animate-fade-in space-y-10">
      
      {/* Page header banner */}
      <div>
        <button
          onClick={() => navigateTo('AdminDashboard')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-indigo-600 transition-colors mb-2 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Sales control panel</span>
        </button>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-955 dark:text-gray-100 tracking-tight flex items-center gap-2">
          <ClipboardCheck className="h-7 w-7 text-indigo-505 shrink-0" />
          <span>Manage Orders Logistics directory</span>
        </h1>
        <p className="text-xs text-slate-505 mt-1">Settle dispatch tracks, monitor payouts, or cancel stale invoices inside the master table.</p>
      </div>

      {ordersList.length === 0 ? (
        <div className="py-20 text-center bg-gray-50 dark:bg-gray-900 border border-gray-150 border-dashed rounded-2xl max-w-lg mx-auto space-y-3">
          <ShieldAlert className="h-8 w-8 text-indigo-500 mx-auto stroke-1" />
          <p className="text-xs font-bold text-gray-800 dark:text-gray-205">No orders registered in system databases.</p>
          <button onClick={() => navigateTo('Products')} className="text-xs font-bold text-indigo-600 underline">
            Perform mock checkout!
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-900 border border-gray-155 dark:border-gray-850 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-500 dark:text-gray-400">
              <thead className="text-[10px] uppercase bg-gray-50 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-850 font-extrabold text-gray-450 tracking-wider">
                <tr>
                  <th className="px-6 py-4">Invoice ID / Log Date</th>
                  <th className="px-6 py-4">Customer profile</th>
                  <th className="px-6 py-3">Ordered Items</th>
                  <th className="px-6 py-4">Total Amount ($)</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4">Delivery address Summary</th>
                  <th className="px-6 py-4">State / Logistics controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-855 select-none font-medium text-xs">
                {ordersList.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-950/15 transition-all">
                    
                    {/* ID & Date */}
                    <td className="px-6 py-4 space-y-1">
                      <p className="font-mono font-bold text-xs text-indigo-600 dark:text-indigo-400">{order.id}</p>
                      <span className="text-[10px] text-gray-450 flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-gray-400" />
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="px-6 py-4">
                      <p className="font-extrabold text-gray-850 dark:text-gray-200 leading-tight">{order.userName}</p>
                      <p className="text-[10px] text-gray-450 truncate max-w-[150px]">{order.userEmail}</p>
                    </td>

                    {/* Compact Products mapping */}
                    <td className="px-6 py-4">
                      <div className="space-y-1.5 max-h-24 overflow-y-auto max-w-[180px] pr-1">
                        {order.products.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-[10px] text-gray-600 dark:text-gray-350 shrink-0">
                            <span className="font-bold text-indigo-600 font-mono">x{item.quantity}</span>
                            <span className="truncate leading-none">{item.name}</span>
                          </div>
                        ))}
                      </div>
                    </td>

                    {/* Cost */}
                    <td className="px-6 py-4 font-mono font-bold text-gray-950 dark:text-gray-50">
                      ${order.totalAmount.toFixed(2)}
                    </td>

                    {/* Term */}
                    <td className="px-6 py-4">
                      <span className="font-black text-[9px] uppercase tracking-wider bg-slate-100 dark:bg-slate-950 border text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded">
                        {order.paymentMethod}
                      </span>
                    </td>

                    {/* Address details */}
                    <td className="px-6 py-4 text-[10px] text-gray-455 dark:text-gray-400 leading-relaxed max-w-[170px] truncate-clamp">
                      <p className="font-bold text-gray-800 dark:text-gray-200">{order.shippingAddress.fullName}</p>
                      <p className="truncate">{order.shippingAddress.addressLine}</p>
                      <p className="truncate">{order.shippingAddress.city}, ZIP {order.shippingAddress.postalCode}</p>
                    </td>

                    {/* Select box actions state */}
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2 min-w-[125px]">
                        <div className={`p-1.5 border border-transparent rounded-lg text-center ${getStatusBadgeColor(order.status)}`}>
                          <span className="text-[10px] font-bold uppercase tracking-wide">{order.status}</span>
                        </div>

                        {/* Drop select list */}
                        <select
                          value={order.status}
                          disabled={updatingId === order.id}
                          onChange={(e) => handleUpdateStatus(order.id, order.status, e.target.value as any)}
                          className="text-[10px] font-semibold py-1.5 pl-2 pr-6 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-500 select-none text-gray-700 dark:text-gray-350"
                        >
                          <option value="Pending">Mark Pending</option>
                          <option value="Processing">Mark Processing</option>
                          <option value="Shipped">Mark Shipped</option>
                          <option value="Delivered">Mark Delivered</option>
                          <option value="Cancelled">Cancel Order</option>
                        </select>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
