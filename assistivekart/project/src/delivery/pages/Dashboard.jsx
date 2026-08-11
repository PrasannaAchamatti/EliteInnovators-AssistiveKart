import { useState, useEffect } from 'react';
import { Package, Search, MapPin, Phone, Key, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../../services/api';
import Button from '../../components/Button';

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // OTP modal/inline state
  const [activeOrderForOtp, setActiveOrderForOtp] = useState(null);
  const [otpInput, setOtpInput] = useState('');
  const [verifying, setVerifying] = useState(false);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await api.getDeliveryOrders();
      setOrders(data);
    } catch (err) {
      toast.error('Failed to load delivery orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleVerifyOtp = async (e, orderRef) => {
    e.preventDefault();
    if (!otpInput || otpInput.length !== 4) {
      return toast.error('Please enter a valid 4-digit OTP');
    }
    setVerifying(true);
    try {
      await api.verifyOrderDeliveryOTP(orderRef, otpInput);
      toast.success('Order successfully marked as Delivered!');
      setActiveOrderForOtp(null);
      setOtpInput('');
      fetchOrders();
    } catch (err) {
      toast.error(err.message || 'Invalid OTP. Please try again.');
    } finally {
      setVerifying(false);
    }
  };

  const filteredOrders = orders.filter(o => 
    o.orderRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (o.address?.name || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingOrders = filteredOrders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled');
  const deliveredOrders = filteredOrders.filter(o => o.status === 'delivered');

  return (
    <div className="space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Active Deliveries</h1>
          <p className="text-slate-500 text-sm mt-1">Manage and verify order deliveries.</p>
        </div>
        <div className="relative w-full sm:w-auto">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text"
            placeholder="Search by Order ID or Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-80 pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-sm"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20 text-slate-500">Loading delivery tasks...</div>
      ) : (
        <div className="space-y-8">
          {/* Pending Deliveries Section */}
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Clock size={20} className="text-amber-500" /> Pending ({pendingOrders.length})
            </h2>
            
            {pendingOrders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500">
                No pending deliveries found.
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {pendingOrders.map(order => (
                  <div key={order.orderRef} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs font-bold px-2 py-1 bg-amber-100 text-amber-700 rounded-md uppercase tracking-wider">
                          {order.status}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 mt-2">{order.orderRef}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">Placed: {new Date(order.createdAt).toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-teal-600">₹{order.total.toLocaleString()}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{order.itemCount} items</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4 mb-4 space-y-2">
                      <div className="flex items-start gap-2">
                        <MapPin size={16} className="text-slate-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{order.address?.name}</p>
                          <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                            {order.address?.houseNo}, {order.address?.area}, {order.address?.place}, {order.address?.city} - {order.address?.pincode}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <Phone size={14} className="text-slate-400 shrink-0" />
                        <p className="text-xs font-medium text-slate-700">{order.address?.mobile}</p>
                      </div>
                      

                    </div>

                    {activeOrderForOtp === order.orderRef ? (
                      <form onSubmit={(e) => handleVerifyOtp(e, order.orderRef)} className="bg-teal-50 border border-teal-100 rounded-xl p-4 flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                          <Key size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-600" />
                          <input 
                            type="text" 
                            maxLength={4}
                            placeholder="Enter 4-digit OTP"
                            value={otpInput}
                            onChange={(e) => setOtpInput(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-white border border-teal-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 text-sm font-mono tracking-widest text-center"
                            autoFocus
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button variant="primary" size="sm" type="submit" disabled={verifying}>
                            {verifying ? '...' : 'Verify'}
                          </Button>
                          <Button variant="ghost" size="sm" type="button" onClick={() => setActiveOrderForOtp(null)}>
                            Cancel
                          </Button>
                        </div>
                      </form>
                    ) : (
                      <Button variant="primary" className="w-full" onClick={() => { setActiveOrderForOtp(order.orderRef); setOtpInput(''); }}>
                        Mark as Delivered (OTP)
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Delivered Section */}
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <CheckCircle size={20} className="text-teal-600" /> Completed ({deliveredOrders.length})
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {deliveredOrders.map(order => (
                <div key={order.orderRef} className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-between opacity-75">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                      <CheckCircle size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">{order.orderRef}</h4>
                      <p className="text-xs text-slate-500">{order.address?.name}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded">DELIVERED</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
