import { Routes, Route, Link } from 'react-router-dom';
import { Package, LogOut } from 'lucide-react';
import Dashboard from './pages/Dashboard';

export default function DeliveryApp() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Simple Header */}
      <header className="bg-teal-600 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/delivery" className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <Package size={24} className="text-teal-100" />
            <span>AssistiveKart Delivery</span>
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className="hidden sm:inline opacity-80">Delivery Agent</span>
            <Link to="/" className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
              <LogOut size={16} /> <span className="hidden sm:inline">Exit Portal</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </main>
    </div>
  );
}
