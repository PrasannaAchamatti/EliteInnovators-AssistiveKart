import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Settings, 
  BarChart3, 
  Wallet,
  ChevronLeft,
  ChevronRight,
  Package,
  ShoppingCart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
  { icon: Package, label: 'Products', path: '/admin/products' },
  { icon: Users, label: 'Customers', path: '/admin/customers' },
  { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
  { icon: Wallet, label: 'Billing', path: '/admin/billing' },
  { icon: Settings, label: 'Settings', path: '/admin/settings' },
];

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside 
      className="h-full glass-panel flex flex-col z-20 relative bg-white/80"
      animate={{ width: collapsed ? 80 : 260 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="flex items-center justify-between p-6 h-20 border-b border-gray-100/50">
        <AnimatePresence>
          {!collapsed && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-teal-500 shadow-lg shadow-teal-500/30 flex items-center justify-center">
                <ShoppingCart className="text-white w-4 h-4" />
              </div>
              <h2 className="font-bold text-xl tracking-tight text-gray-800">AssistiveKart</h2>
            </motion.div>
          )}
        </AnimatePresence>
        
        <button 
          className="absolute -right-4 top-6 bg-white border border-gray-100 shadow-md text-gray-500 rounded-full p-1.5 hover:text-teal-600 hover:scale-110 transition-all z-30"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2 no-scrollbar">
        {navItems.map((item) => (
          <NavLink 
            key={item.path}
            to={item.path} 
            className={({ isActive }) => 
              `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-teal-50 text-teal-600 font-medium' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
            title={collapsed ? item.label : ""}
          >
            {({ isActive }) => (
              <>
                <div className={`${isActive ? 'text-teal-500' : 'text-gray-400 group-hover:text-teal-500'} transition-colors`}>
                  <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, w: 0, display: 'none' }}
                      className="whitespace-nowrap flex-1"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {!collapsed && isActive && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="w-1.5 h-1.5 rounded-full bg-teal-500"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-gray-100/50">
        <div className={`bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-4 border border-teal-100 ${collapsed ? 'hidden' : 'block'}`}>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-semibold text-teal-800">Pro Plan</h4>
            <span className="text-xs bg-white text-teal-600 px-2 py-0.5 rounded-full shadow-sm font-medium">Active</span>
          </div>
          <p className="text-xs text-teal-600/80 mb-3">You're on the premium tier.</p>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
