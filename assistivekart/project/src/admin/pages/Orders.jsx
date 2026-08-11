import React, { useState, useEffect } from 'react';
import { dashboardApi } from '../services/api';
import { Search, Filter, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

const statusColors = {
  'PLACED': 'bg-blue-100 text-blue-700',
  'CONFIRMED': 'bg-indigo-100 text-indigo-700',
  'SHIPPED': 'bg-purple-100 text-purple-700',
  'OUT_FOR_DELIVERY': 'bg-fuchsia-100 text-fuchsia-700',
  'DELIVERED': 'bg-emerald-100 text-emerald-700',
  'CANCELLED': 'bg-gray-100 text-gray-700',
  'RETURN_REQUESTED': 'bg-orange-100 text-orange-700 border border-orange-300 shadow-sm animate-pulse',
  'RETURNED': 'bg-slate-200 text-slate-700',
  'EXCHANGE_REQUESTED': 'bg-orange-100 text-orange-700 border border-orange-300 shadow-sm animate-pulse',
  'EXCHANGED': 'bg-slate-200 text-slate-700',
  'SUCCESS': 'bg-emerald-100 text-emerald-700',
  'PENDING': 'bg-amber-100 text-amber-700',
  'FAILED': 'bg-red-100 text-red-700',
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const data = await dashboardApi.getAllOrders();
      setOrders(data);
    } catch (error) {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      await dashboardApi.updateOrderStatus(id, newStatus);
      toast.success('Order status updated');
      setOrders(orders.map(o => o.id === id ? { ...o, status: newStatus } : o));
    } catch (error) {
      toast.error('Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customerName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 md:p-10 space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Orders Management</h1>
          <p className="text-gray-500 mt-1">View and fulfill customer orders.</p>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-gray-100/50 bg-white/40 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by Order ID or Customer Name..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <Filter size={16} /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50/50 text-gray-500 uppercase font-semibold text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100/50 bg-white/40">
              {loading ? (
                <tr><td colSpan="6" className="px-6 py-12 text-center text-gray-500">Loading orders...</td></tr>
              ) : filteredOrders.length === 0 ? (
                <tr><td colSpan="6" className="px-6 py-12 text-center text-gray-500">No orders found.</td></tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-teal-50/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                    <td className="px-6 py-4 text-gray-600">{order.customerName}</td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(order.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">₹{order.amount.toFixed(2)}</td>
                    <td className="px-6 py-4 text-center">
                      <select 
                        disabled={updatingId === order.id}
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wide outline-none cursor-pointer border border-transparent hover:border-gray-300 transition-all ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}
                      >
                        <option value="PLACED" className="bg-white text-gray-900">PLACED</option>
                        <option value="CONFIRMED" className="bg-white text-gray-900">CONFIRMED</option>
                        <option value="SHIPPED" className="bg-white text-gray-900">SHIPPED</option>
                        <option value="OUT_FOR_DELIVERY" className="bg-white text-gray-900">OUT FOR DELIVERY</option>
                        <option value="DELIVERED" className="bg-white text-gray-900">DELIVERED</option>
                        <option value="CANCELLED" className="bg-white text-gray-900">CANCELLED</option>
                        <option value="RETURN_REQUESTED" className="bg-white text-gray-900">RETURN REQUESTED</option>
                        <option value="RETURNED" className="bg-white text-gray-900">RETURNED</option>
                        <option value="EXCHANGE_REQUESTED" className="bg-white text-gray-900">EXCHANGE REQUESTED</option>
                        <option value="EXCHANGED" className="bg-white text-gray-900">EXCHANGED</option>
                        <option value="PENDING" className="bg-white text-gray-900">PENDING</option>
                        <option value="SUCCESS" className="bg-white text-gray-900">SUCCESS</option>
                        <option value="FAILED" className="bg-white text-gray-900">FAILED</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-gray-400 hover:text-teal-600 transition-colors p-1.5 rounded-full hover:bg-teal-50">
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
