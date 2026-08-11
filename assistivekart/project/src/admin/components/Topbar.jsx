import React, { useState, useEffect } from 'react';
import { Search, Bell, User, LogOut, ChevronRight, Menu } from 'lucide-react';
import { useLocation, Link, useNavigate } from 'react-router-dom';

const Topbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pathnames = location.pathname.split('/').filter((x) => x);
  const [adminName, setAdminName] = useState(localStorage.getItem('admin_name') || 'Super Admin');

  useEffect(() => {
    const handleNameChange = () => setAdminName(localStorage.getItem('admin_name') || 'Super Admin');
    window.addEventListener('adminNameChanged', handleNameChange);
    return () => window.removeEventListener('adminNameChanged', handleNameChange);
  }, []);

  return (
    <header className="h-20 glass-panel bg-white/70 flex items-center justify-between px-6 z-10 sticky top-0">
      <div className="flex items-center gap-6 flex-1">
        
        {/* Breadcrumb Navigation */}
        <nav className="hidden md:flex items-center text-sm font-medium text-gray-500">
          <Link to="/admin" className="hover:text-teal-600 transition-colors">Dashboard</Link>
          {pathnames.map((value, index) => {
            const last = index === pathnames.length - 1;
            const to = `/${pathnames.slice(0, index + 1).join('/')}`;
            return (
              <React.Fragment key={to}>
                <ChevronRight size={14} className="mx-2 text-gray-400" />
                {last ? (
                  <span className="text-gray-900 capitalize">{value}</span>
                ) : (
                  <Link to={to} className="hover:text-teal-600 transition-colors capitalize">
                    {value}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* Global Search Bar */}
        <div className="relative max-w-md w-full ml-auto md:ml-0">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search orders, products, customers..." 
            className="w-full bg-gray-50/50 border border-gray-200/60 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all placeholder:text-gray-400 text-gray-700"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 pl-6">
        {/* Notification Bell */}
        <button 
          onClick={() => {
            import('react-hot-toast').then(module => module.toast('You have no new notifications.'));
          }}
          className="relative p-2 text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-colors"
        >
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="h-8 w-px bg-gray-200 mx-2 hidden sm:block"></div>

        {/* Admin Profile & Dropdown */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center shadow-md text-white border-2 border-white">
            <User size={18} />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800 leading-none mb-1">Admin User</p>
            <p className="text-xs text-gray-500 leading-none">{adminName}</p>
          </div>
        </div>

        {/* Logout Button */}
        <button 
          onClick={() => {
            localStorage.removeItem('admin_token');
            navigate('/admin/login');
          }}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors ml-2" 
          title="Logout"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
