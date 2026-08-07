import React from 'react';
import { PlusCircle, Grid, ShoppingBag, Users, LineChart, PackageSearch } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const actions = [
  { id: 1, label: 'Add Product', icon: PlusCircle, path: '/products', color: 'text-blue-600', bg: 'bg-blue-50 hover:bg-blue-100 border-blue-200' },
  { id: 2, label: 'Categories', icon: Grid, path: '/products', color: 'text-purple-600', bg: 'bg-purple-50 hover:bg-purple-100 border-purple-200' },
  { id: 3, label: 'View Orders', icon: ShoppingBag, path: '/orders', color: 'text-emerald-600', bg: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200' },
  { id: 4, label: 'Customers', icon: Users, path: '/customers', color: 'text-orange-600', bg: 'bg-orange-50 hover:bg-orange-100 border-orange-200' },
  { id: 5, label: 'Analytics', icon: LineChart, path: '/analytics', color: 'text-teal-600', bg: 'bg-teal-50 hover:bg-teal-100 border-teal-200' },
  { id: 6, label: 'Inventory', icon: PackageSearch, path: '/products', color: 'text-rose-600', bg: 'bg-rose-50 hover:bg-rose-100 border-rose-200' },
];

export const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="glass-card flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-gray-100/50 bg-white/40">
        <h3 className="text-lg font-bold text-gray-800">Quick Actions</h3>
      </div>
      
      <div className="p-6 grid grid-cols-2 gap-4">
        {actions.map((action) => (
          <motion.button
            key={action.id}
            onClick={() => navigate(action.path)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-colors ${action.bg}`}
          >
            <action.icon size={24} className={`${action.color} mb-2`} />
            <span className="text-xs font-semibold text-gray-700 text-center">{action.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};
