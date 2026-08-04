import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, User, Phone, Home, Building2, MapPinned, Hash, ArrowRight } from 'lucide-react';
import Button from './Button';

const FIELDS = [
  { key: 'name',    label: 'Full Name',            placeholder: 'e.g. Priya Sharma',       icon: User,      span: 'col-span-2' },
  { key: 'mobile',  label: 'Mobile Number',        placeholder: '10-digit mobile number',  icon: Phone,     span: 'col-span-2 sm:col-span-1' },
  { key: 'pincode', label: 'Pincode',               placeholder: '6-digit pincode',         icon: Hash,      span: 'col-span-2 sm:col-span-1' },
  { key: 'houseNo', label: 'House / Flat Number',   placeholder: 'e.g. 12-B, Sunrise Apts', icon: Home,      span: 'col-span-2' },
  { key: 'area',    label: 'Area / Locality',       placeholder: 'e.g. MG Road',            icon: MapPinned, span: 'col-span-2 sm:col-span-1' },
  { key: 'place',   label: 'Place / Landmark',      placeholder: 'e.g. Near City Mall',     icon: MapPin,    span: 'col-span-2 sm:col-span-1' },
  { key: 'city',    label: 'City',                  placeholder: 'e.g. Bengaluru',          icon: Building2, span: 'col-span-2' },
];

const EMPTY_ADDRESS = { name: '', mobile: '', pincode: '', houseNo: '', area: '', place: '', city: '' };

export default function AddressModal({ isOpen, onClose, onConfirm, initialAddress }) {
  const [form, setForm] = useState(EMPTY_ADDRESS);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setForm({ ...EMPTY_ADDRESS, ...(initialAddress || {}) });
      setErrors({});
    }
  }, [isOpen, initialAddress]);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Required';
    if (!/^\d{10}$/.test(form.mobile.trim())) next.mobile = 'Enter a valid 10-digit number';
    if (!/^\d{6}$/.test(form.pincode.trim())) next.pincode = 'Enter a valid 6-digit pincode';
    if (!form.houseNo.trim()) next.houseNo = 'Required';
    if (!form.area.trim()) next.area = 'Required';
    if (!form.place.trim()) next.place = 'Required';
    if (!form.city.trim()) next.city = 'Required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onConfirm({ ...form, name: form.name.trim(), mobile: form.mobile.trim(), pincode: form.pincode.trim() });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-100 px-6 py-5 flex items-center justify-between rounded-t-3xl z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#0D9488]/10 text-[#0D9488] flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Delivery Address</h3>
                  <p className="text-xs text-slate-400">Where should we deliver your order?</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-2 gap-4">
                {FIELDS.map(({ key, label, placeholder, icon: Icon, span }) => (
                  <div key={key} className={span}>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
                    <div className="relative">
                      <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={form[key]}
                        onChange={(e) => handleChange(key, e.target.value)}
                        placeholder={placeholder}
                        inputMode={key === 'mobile' || key === 'pincode' ? 'numeric' : 'text'}
                        className={`w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:bg-white transition-all ${
                          errors[key] ? 'border-red-300' : 'border-slate-200'
                        }`}
                      />
                    </div>
                    {errors[key] && <p className="text-[11px] text-red-500 font-medium mt-1">{errors[key]}</p>}
                  </div>
                ))}
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full mt-6" icon={ArrowRight}>
                Continue to Payment
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
