import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, ArrowRight, Truck, CheckCircle2, Clock, XCircle, LogIn } from 'lucide-react';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';

const DEFAULT_ORDER_IMAGE = 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=600&q=80';
import { useAuth } from '../hooks/useAuthContext';
import { api } from '../services/api';

const STATUS_META = {
  placed:            { label: 'Order Placed',     color: 'bg-slate-100 text-slate-700',   icon: Clock },
  confirmed:         { label: 'Confirmed',         color: 'bg-blue-50 text-blue-700',      icon: CheckCircle2 },
  shipped:           { label: 'Shipped',           color: 'bg-amber-50 text-amber-700',    icon: Truck },
  out_for_delivery:  { label: 'Out for Delivery',  color: 'bg-amber-50 text-amber-700',    icon: Truck },
  delivered:         { label: 'Delivered',         color: 'bg-emerald-50 text-emerald-700', icon: CheckCircle2 },
  cancelled:         { label: 'Cancelled',          color: 'bg-red-50 text-red-600',        icon: XCircle },
};

export default function Orders() {
  const { user, openAuthModal } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) { setLoading(false); return; }
    let cancelled = false;
    setLoading(true);
    api.getMyOrders(user.id)
      .then(data => { if (!cancelled) setOrders(data); })
      .catch(err => { if (!cancelled) setError(err.message || 'Failed to load orders'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [user]);

  if (!user) {
    return (
      <div className="page-transition min-h-screen flex items-center justify-center py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-12 text-center max-w-md w-full"
        >
          <div className="w-20 h-20 rounded-full bg-[#2DD4BF]/10 text-[#2DD4BF] flex items-center justify-center mx-auto mb-6">
            <Package size={36} />
          </div>
          <h3 className="text-2xl font-bold text-[#0F172A] mb-2">Sign in to view your orders</h3>
          <p className="text-[#64748B] mb-8">
            Track deliveries and revisit past purchases once you're signed in.
          </p>
          <Button variant="primary" icon={LogIn} onClick={() => openAuthModal('login')}>
            Sign In
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-transition min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionTitle title="My Orders" subtitle="Track and review everything you've ordered from AssistiveKart." />

        {loading && (
          <div className="text-center py-16 text-sm text-[#64748B]">Loading your orders…</div>
        )}

        {!loading && error && (
          <div className="glass-card p-8 text-center max-w-lg mx-auto text-sm text-red-500">{error}</div>
        )}

        {!loading && !error && orders.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 text-center max-w-lg mx-auto my-12"
          >
            <div className="w-20 h-20 rounded-full bg-[#2DD4BF]/10 text-[#2DD4BF] flex items-center justify-center mx-auto mb-6">
              <Package size={36} />
            </div>
            <h3 className="text-2xl font-bold text-[#0F172A] mb-2">No orders yet</h3>
            <p className="text-[#64748B] mb-8">Once you place an order, it'll show up here with live tracking.</p>
            <Link to="/products">
              <Button variant="primary" icon={ArrowRight}>Start Shopping</Button>
            </Link>
          </motion.div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map((order) => {
              const meta = STATUS_META[order.status] || STATUS_META.placed;
              const StatusIcon = meta.icon;
              const itemImages = (order.items || []).slice(0, 3);
              return (
                <motion.div
                  key={order.orderRef}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card p-5 sm:p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex -space-x-3 shrink-0">
                        {itemImages.map((item, i) => {
                          const itemImage = item.image || item.imageUrl || DEFAULT_ORDER_IMAGE;
                          return (
                            <Link key={i} to={`/product/${item.id}`}>
                              <img
                                src={itemImage}
                                alt={item.title || 'Product'}
                                onError={(e) => {
                                  e.currentTarget.src = DEFAULT_ORDER_IMAGE;
                                }}
                                className="w-14 h-14 rounded-2xl object-cover bg-slate-100 border-2 border-white transition-transform hover:scale-105"
                              />
                            </Link>
                          );
                        })}
                        {(order.items || []).length > 3 && (
                          <div className="w-14 h-14 rounded-2xl bg-slate-100 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-600">
                            +{(order.items || []).length - 3}
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-[#0F172A] text-sm">{order.orderRef}</p>
                        <p className="text-xs text-[#64748B]">
                          {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          {' · '}{order.itemCount || 0} item{(order.itemCount || 0) !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-6">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${meta.color}`}>
                        <StatusIcon size={13} /> {meta.label}
                      </span>
                      <p className="text-lg font-black text-[#0F172A]">₹{order.total.toLocaleString('en-IN')}</p>
                      <Link to={`/orders/${order.orderRef}`}>
                        <Button variant="secondary" size="sm" icon={ArrowRight}>Track</Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
