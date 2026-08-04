import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight, ShieldCheck, Tag, Check, PackageSearch, MapPin } from 'lucide-react';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import AddressModal from '../components/AddressModal';
import { useCart } from '../hooks/useCartContext';
import { useAuth } from '../hooks/useAuthContext';
import { api } from '../services/api';

// Loads the Razorpay checkout.js script once and reuses it on later checkouts
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function addressStorageKey(userId) {
  return `assistivekart_address_${userId}`;
}

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const { user, openAuthModal } = useAuth();
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [orderRef, setOrderRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [showAddressModal, setShowAddressModal] = useState(false);

  const subtotal = getCartTotal();
  const deliveryCharges = subtotal > 100 || subtotal === 0 ? 0 : 15;
  const total = Math.max(0, subtotal + deliveryCharges - discount);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (coupon.toUpperCase() === 'CARE20') {
      setDiscount(subtotal * 0.2);
      setCouponApplied(true);
    } else if (coupon.toUpperCase() === 'WELCOME10') {
      setDiscount(10);
      setCouponApplied(true);
    } else {
      alert('Invalid coupon code. Try CARE20 or WELCOME10!');
    }
  };

  // Saves the order (with delivery address) to our backend after Razorpay confirms payment
  const finalizeOrder = async (address, paymentId) => {
    const orderData = {
      items: cartItems,
      subtotal,
      discount,
      delivery: deliveryCharges,
      total,
      couponCode: couponApplied ? coupon : null,
      userId: user?.id,
      paymentId,
      address,
    };
    try {
      const res = await api.placeOrder(orderData);
      setOrderRef(res.orderRef || `#AK-${Math.floor(100000 + Math.random() * 900000)}`);
    } catch (err) {
      console.error('Failed to save order:', err);
      setPaymentError(err.message || 'Payment succeeded, but we could not save your order. Please contact support.');
      return;
    }
    setCheckoutSuccess(true);
    clearCart();
  };

  // Step 1: clicking "Proceed to Checkout" — require login, then collect address
  const handleProceedClick = () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    setShowAddressModal(true);
  };

  // Step 2: address confirmed — kick off Razorpay payment
  const handleAddressConfirm = async (address) => {
    setShowAddressModal(false);
    localStorage.setItem(addressStorageKey(user.id), JSON.stringify(address));
    await handleCheckout(address);
  };

  const handleCheckout = async (address) => {
    setPaymentError('');
    setIsSubmitting(true);

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Could not load Razorpay checkout. Check your internet connection.');
      }

      // Ask our backend to create a Razorpay order for the current cart total
      const { orderId, amount, currency, keyId } = await api.createPaymentOrder(total);

      const options = {
        key: keyId,
        amount,
        currency,
        order_id: orderId,
        name: 'AssistiveKart',
        description: 'Order payment',
        prefill: {
          name: user?.name || address.name || '',
          email: user?.email || '',
          contact: address.mobile || '',
        },
        theme: { color: '#2DD4BF' },
        handler: async (response) => {
          try {
            await api.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            await finalizeOrder(address, response.razorpay_payment_id);
          } catch (verifyErr) {
            setPaymentError(verifyErr.message || 'Payment verification failed. Please contact support.');
          } finally {
            setIsSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => setIsSubmitting(false),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (response) => {
        setPaymentError(response.error?.description || 'Payment failed. Please try again.');
        setIsSubmitting(false);
      });
      rzp.open();
    } catch (err) {
      setPaymentError(err.message || 'Something went wrong while starting payment.');
      setIsSubmitting(false);
    }
  };

  if (checkoutSuccess) {
    return (
      <div className="page-transition min-h-screen flex items-center justify-center py-12 px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-12 text-center max-w-md w-full"
        >
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} />
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Order Placed Successfully!</h2>
          <p className="text-[#64748B] text-sm mb-8">
            Thank you for shopping with AssistiveKart. Your order reference is <span className="font-semibold text-[#0F172A]">{orderRef}</span>.
          </p>
          <div className="flex flex-col gap-3">
            <Link to={`/orders/${orderRef}`}>
              <Button variant="primary" className="w-full" icon={PackageSearch}>
                Track My Order
              </Button>
            </Link>
            <Link to="/orders">
              <Button variant="secondary" className="w-full">
                View My Orders
              </Button>
            </Link>
            <Link to="/products">
              <Button variant="ghost" className="w-full">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-transition min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionTitle
          title="Shopping Cart"
          subtitle="Review your chosen assistive items before placing your order."
        />

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 text-center max-w-lg mx-auto my-12"
          >
            <div className="w-20 h-20 rounded-full bg-[#2DD4BF]/10 text-[#2DD4BF] flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={36} />
            </div>
            <h3 className="text-2xl font-bold text-[#0F172A] mb-2">Your cart is empty</h3>
            <p className="text-[#64748B] mb-8">
              Looks like you haven't added any products to your cart yet.
            </p>
            <Link to="/products">
              <Button variant="primary" icon={ArrowRight}>
                Start Shopping
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="glass-card p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-24 rounded-2xl object-cover bg-slate-100 shrink-0"
                    />

                    <div className="flex-1 text-center sm:text-left">
                      <p className="text-xs text-[#2DD4BF] font-medium">{item.category}</p>
                      <Link to={`/product/${item.id}`}>
                        <h4 className="font-semibold text-[#0F172A] text-base hover:text-[#2DD4BF] transition-colors">
                          {item.title}
                        </h4>
                      </Link>
                      <p className="text-sm font-bold text-[#0F172A] mt-1">
                        ₹{Number(item.price).toLocaleString('en-IN')}
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center bg-white/60 backdrop-blur-sm rounded-xl p-1 border border-white/40">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-white transition-colors cursor-pointer"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold text-[#0F172A]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-white transition-colors cursor-pointer"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-9 h-9 rounded-xl text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6 sticky top-24">
                <h3 className="text-lg font-bold text-[#0F172A] mb-6">Order Summary</h3>

                {/* Coupon Input */}
                <form onSubmit={handleApplyCoupon} className="mb-6">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]" />
                      <input
                        type="text"
                        placeholder="Promo code (CARE20)"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/60 border border-white/40 text-xs text-[#0F172A] uppercase placeholder:normal-case placeholder:text-[#94A3B8] outline-none focus:ring-2 focus:ring-[#2DD4BF]"
                      />
                    </div>
                    <Button variant="secondary" size="sm" type="submit">
                      Apply
                    </Button>
                  </div>
                  {couponApplied && (
                    <p className="text-xs text-emerald-600 font-medium mt-2 flex items-center gap-1">
                      <Check size={12} /> Coupon applied!
                    </p>
                  )}
                </form>

                {/* Price Breakdown */}
                <div className="space-y-3 text-sm pb-6 border-b border-white/30">
                  <div className="flex justify-between text-[#64748B]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#0F172A]">₹{Number(subtotal).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[#64748B]">
                    <span>Delivery Charges</span>
                    <span className="font-semibold text-[#0F172A]">
                      {deliveryCharges === 0 ? 'FREE' : `₹${Number(deliveryCharges).toLocaleString('en-IN')}`}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Discount</span>
                      <span>-₹{Number(discount).toLocaleString('en-IN')}</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="flex justify-between items-center py-6">
                  <div>
                    <span className="text-base font-bold text-[#0F172A]">Total Amount</span>
                    <p className="text-[10px] text-[#64748B]">Includes taxes & shipping</p>
                  </div>
                  <span className="text-2xl font-black text-[#2DD4BF]">
                    ₹{Number(total).toLocaleString('en-IN')}
                  </span>
                </div>

                {paymentError && (
                  <p className="text-xs text-red-500 font-medium mb-3 text-center">{paymentError}</p>
                )}

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={handleProceedClick}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Processing...' : 'Proceed to Checkout'}
                </Button>

                {!user && (
                  <p className="text-[11px] text-[#64748B] text-center mt-3 flex items-center justify-center gap-1">
                    <MapPin size={12} /> Sign in to add a delivery address and checkout
                  </p>
                )}

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#64748B]">
                  <ShieldCheck size={16} className="text-[#2DD4BF]" />
                  <span>100% Secure Checkout Guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <AddressModal
        isOpen={showAddressModal}
        onClose={() => setShowAddressModal(false)}
        onConfirm={handleAddressConfirm}
        initialAddress={(() => {
          if (!user) return null;
          try {
            return JSON.parse(localStorage.getItem(addressStorageKey(user.id)) || 'null');
          } catch {
            return null;
          }
        })()}
      />
    </div>
  );
}
