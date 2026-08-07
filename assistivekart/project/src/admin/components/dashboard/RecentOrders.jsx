import React from 'react';
import { Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const statusColors = {
  'Delivered': 'bg-emerald-100 text-emerald-700',
  'Processing': 'bg-blue-100 text-blue-700',
  'Pending': 'bg-amber-100 text-amber-700',
  'Cancelled': 'bg-red-100 text-red-700',
};

const paymentColors = {
  'Paid': 'text-emerald-600 font-medium',
  'Pending': 'text-amber-600 font-medium',
  'Failed': 'text-red-600 font-medium',
};

export const RecentOrders = ({ orders, loading }) => {
  const navigate = useNavigate();
  return (
    <div className="glass-card flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-gray-100/50 flex justify-between items-center bg-white/40">
        <h3 className="text-lg font-bold text-gray-800">Recent Orders</h3>
        <button onClick={() => navigate('/admin/orders')} className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors">View All</button>
      </div>
      
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-gray-50/50 text-gray-500 uppercase font-semibold text-xs tracking-wider">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4 text-right">Amount</th>
              <th className="px-6 py-4 text-center">Payment</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100/50">
            {loading ? (
              [1,2,3,4,5].map(i => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
                  <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
                  <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
                  <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-16 ml-auto"></div></td>
                  <td className="px-6 py-4"><div className="h-4 bg-gray-200 rounded w-16 mx-auto"></div></td>
                  <td className="px-6 py-4"><div className="h-6 bg-gray-200 rounded-full w-20 mx-auto"></div></td>
                  <td className="px-6 py-4"><div className="h-6 w-6 bg-gray-200 rounded-full mx-auto"></div></td>
                </tr>
              ))
            ) : orders?.map((order) => (
              <tr key={order.id} className="hover:bg-teal-50/30 transition-colors group">
                <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                <td className="px-6 py-4 text-gray-600">{order.customerName}</td>
                <td className="px-6 py-4 text-gray-500">
                  {new Date(order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-6 py-4 text-right font-medium text-gray-900">₹{order.amount.toFixed(2)}</td>
                <td className="px-6 py-4 text-center">
                  <span className={paymentColors[order.paymentStatus]}>{order.paymentStatus}</span>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button onClick={() => navigate(`/orders/${order.id}`)} className="text-gray-400 hover:text-teal-600 transition-colors p-1.5 rounded-full hover:bg-teal-50">
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {!loading && (!orders || orders.length === 0) && (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                  No recent orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
