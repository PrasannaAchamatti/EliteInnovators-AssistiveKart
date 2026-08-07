import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const RecentCustomers = ({ customers, loading }) => {
  const navigate = useNavigate();
  return (
    <div className="glass-card flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-gray-100/50 flex justify-between items-center bg-white/40">
        <h3 className="text-lg font-bold text-gray-800">New Customers</h3>
        <button onClick={() => navigate('/admin/customers')} className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors">View All</button>
      </div>
      
      <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-4">
        {loading ? (
          [1,2,3].map(i => (
            <div key={i} className="flex items-center gap-4 animate-pulse">
              <div className="w-10 h-10 rounded-full bg-gray-200 shrink-0"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))
        ) : customers?.map(customer => (
          <div key={customer.id} className="flex items-center gap-4 p-3 hover:bg-gray-50/50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
            <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-sm shrink-0">
              {customer.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-gray-900 truncate text-sm">{customer.name}</h4>
              <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                <span className="flex items-center gap-1 truncate"><Mail size={12}/> {customer.email}</span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs font-medium text-gray-900">{customer.orders} Orders</p>
              <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-sm mt-1 inline-block ${
                customer.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {customer.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
