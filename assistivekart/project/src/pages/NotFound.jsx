import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <div className="page-transition min-h-[75vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-12 text-center max-w-lg w-full"
      >
        <span className="text-7xl font-extrabold text-[#2DD4BF] mb-4 block">404</span>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mb-3">Page Not Found</h1>
        <p className="text-[#64748B] text-sm leading-relaxed mb-8">
          The page you are looking for might have been moved, removed, or doesn't exist. Let's get you back on track!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <Button variant="primary" icon={Home}>
              Go to Home
            </Button>
          </Link>
          <Link to="/products">
            <Button variant="secondary" icon={ArrowLeft}>
              Browse Products
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
