import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Phone, Check, XCircle, PackageX } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import { api } from '../services/api';

export default function OrderTracking() {
  const { orderRef } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [modalConfig, setModalConfig] = useState({ isOpen: false, type: '', actionFn: null, successMsg: '' });
  const [reason, setReason] = useState('');

  const fetchOrder = () => {
    api.getOrderTracking(orderRef)
      .then(data => setOrder(data))
      .catch(err => setError(err.message || 'Order not found'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api.getOrderTracking(orderRef)
      .then(data => { if (!cancelled) setOrder(data); })
      .catch(err => { if (!cancelled) setError(err.message || 'Order not found'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [orderRef]);

  const openModal = (type, actionFn, successMsg) => {
    setModalConfig({ isOpen: true, type, actionFn, successMsg });
    setReason('');
  };

  const submitAction = async () => {
    if (!reason.trim()) {
      toast.error('Please provide a reason');
      return;
    }
    setActionLoading(true);
    try {
      await modalConfig.actionFn(orderRef, reason);
      toast.success(modalConfig.successMsg);
      setModalConfig({ isOpen: false, type: '', actionFn: null, successMsg: '' });
      fetchOrder();
    } catch (err) {
      toast.error(err.message || 'Action failed');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return <div className="page-transition min-h-screen flex items-center justify-center text-sm text-[#64748B]">Loading order…</div>;
  }

  if (error || !order) {
    return (
      <div className="page-transition min-h-screen flex items-center justify-center py-12 px-4">
        <div className="glass-card p-12 text-center max-w-md w-full">
          <div className="w-20 h-20 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-6">
            <PackageX size={36} />
          </div>
          <h3 className="text-2xl font-bold text-[#0F172A] mb-2">Order not found</h3>
          <p className="text-[#64748B] mb-8">{error || "We couldn't locate that order reference."}</p>
          <Link to="/orders">
            <Button variant="primary" icon={ArrowLeft}>Back to My Orders</Button>
          </Link>
        </div>
      </div>
    );
  }

  const { tracking, address } = order;
  const isCancelled = tracking.status === 'cancelled';

  return (
    <div className="page-transition min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/orders" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:underline mb-4">
          <ArrowLeft size={15} /> Back to My Orders
        </Link>

        <SectionTitle title={`Order ${order.orderRef}`} subtitle={`Placed on ${new Date(order.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}`} />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Tracking timeline */}
          <div className="lg:col-span-2 glass-card p-6 sm:p-8">
            <h3 className="text-lg font-bold text-[#0F172A] mb-6">
              {isCancelled ? 'Order Cancelled' : 'Delivery Status'}
            </h3>

            {isCancelled ? (
              <div className="flex items-center gap-3 text-red-600 bg-red-50 rounded-2xl p-4">
                <XCircle size={20} />
                <p className="text-sm font-semibold">This order has been cancelled.</p>
              </div>
            ) : (
              <div className="relative pl-2">
                {tracking.steps.map((step, i) => (
                  <div key={step.key} className="relative flex gap-4 pb-8 last:pb-0">
                    {i < tracking.steps.length - 1 && (
                      <div
                        className={`absolute left-[15px] top-8 bottom-0 w-0.5 ${
                          step.completed && tracking.steps[i + 1]?.completed ? 'bg-[#2DD4BF]' : 'bg-slate-200'
                        }`}
                      />
                    )}
                    <div
                      className={`relative z-10 w-8 h-8 shrink-0 rounded-full flex items-center justify-center ${
                        step.completed ? 'bg-[#2DD4BF] text-white' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {step.completed ? <Check size={16} /> : <span className="w-2 h-2 rounded-full bg-slate-300" />}
                    </div>
                    <div className="pt-1">
                      <p className={`text-sm font-bold ${step.completed ? 'text-[#0F172A]' : 'text-slate-400'}`}>
                        {step.label}
                      </p>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {step.date
                          ? new Date(step.date).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
                          : 'Pending'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Order summary + address */}
          <div className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-sm font-bold text-[#0F172A] mb-4 flex items-center gap-2">
                <MapPin size={16} className="text-[#2DD4BF]" /> Delivery Address
              </h3>
              <p className="text-sm font-semibold text-[#0F172A]">{address.name}</p>
              <p className="text-sm text-[#64748B] mt-1 leading-relaxed">
                {address.houseNo}, {address.area}<br />
                {address.place}, {address.city} - {address.pincode}
              </p>
              <p className="text-xs text-[#64748B] mt-2 flex items-center gap-1.5">
                <Phone size={12} /> {address.mobile}
              </p>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-sm font-bold text-[#0F172A] mb-4">Items ({order.itemCount})</h3>
              <div className="space-y-3 mb-4">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <img src={item.image} alt={item.title} className="w-12 h-12 rounded-xl object-cover bg-slate-100 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#0F172A] truncate">{item.title}</p>
                      <p className="text-[11px] text-[#64748B]">Qty {item.quantity} · ₹{Number(item.price).toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/30 pt-3 space-y-1.5 text-xs">
                <div className="flex justify-between text-[#64748B]">
                  <span>Subtotal</span><span>₹{order.subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#64748B]">
                  <span>Delivery</span><span>{order.delivery === 0 ? 'FREE' : `₹${order.delivery.toLocaleString('en-IN')}`}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount</span><span>-₹{order.discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-black text-[#0F172A] pt-2">
                  <span>Total</span><span>₹{order.total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {(!isCancelled && tracking.status !== 'return_requested' && tracking.status !== 'returned' && tracking.status !== 'exchange_requested' && tracking.status !== 'exchanged') && (
              <div className="glass-card p-6 flex flex-col gap-3">
                {(tracking.status === 'placed' || tracking.status === 'confirmed') && (
                  <Button 
                    variant="outline" 
                    className="w-full !border-red-200 !text-red-600 hover:!bg-red-50"
                    disabled={actionLoading}
                    onClick={() => openModal('cancel', api.cancelOrder, 'Order cancelled successfully')}
                  >
                    Cancel Order
                  </Button>
                )}
                {tracking.status === 'delivered' && (
                  <>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      disabled={actionLoading}
                      onClick={() => openModal('return', api.returnOrder, 'Return requested successfully')}
                    >
                      Return Order
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full"
                      disabled={actionLoading}
                      onClick={() => openModal('exchange', api.exchangeOrder, 'Exchange requested successfully')}
                    >
                      Exchange Order
                    </Button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Reason Modal */}
      {modalConfig.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-gray-900 mb-2 capitalize">{modalConfig.type} Order</h3>
            <p className="text-sm text-gray-500 mb-4">Please provide a reason for this {modalConfig.type}.</p>
            <textarea
              className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-teal-500 mb-4"
              rows={3}
              placeholder="Type your reason here..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              disabled={actionLoading}
            />
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                disabled={actionLoading}
                onClick={() => setModalConfig({ ...modalConfig, isOpen: false })}
              >
                Close
              </Button>
              <Button 
                variant="primary" 
                className="flex-1"
                disabled={actionLoading}
                onClick={submitAction}
              >
                {actionLoading ? 'Submitting...' : 'Submit'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
