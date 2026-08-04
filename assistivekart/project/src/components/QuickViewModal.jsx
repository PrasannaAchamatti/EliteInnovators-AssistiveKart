import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, Star, ShoppingCart, Heart, Truck } from 'lucide-react';
import { useCart } from '../hooks/useCartContext';
import { useWishlist } from '../hooks/useWishlistContext';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  if (!product) return null;

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      >
        <div
          className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ duration: 0.25 }}
          className="glass-card-strong relative w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl border border-white/60 p-6 sm:p-8"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-500 hover:text-slate-800 shadow-md transition-colors cursor-pointer"
            aria-label="Close quick view"
          >
            <X size={17} />
          </button>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden bg-slate-100 aspect-square">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-500 block mb-1">
                {product.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-2 leading-snug">
                {product.title}
              </h2>

              <div className="flex items-center gap-1.5 mb-4">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-slate-200'}
                      fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-700">{product.rating}</span>
                <span className="text-[11px] text-slate-400">
                  ({product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'})
                </span>
              </div>

              <p className="text-sm text-slate-500 leading-relaxed mb-5 line-clamp-4">
                {product.description}
              </p>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 mb-6">
                <Truck size={14} />
                Free delivery available
              </div>

              <div className="mt-auto">
                <span className="text-2xl font-black text-slate-900 block mb-4">
                  ₹{Number(product.price).toLocaleString('en-IN')}
                </span>
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => addToCart(product)}
                    className={`flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer shadow-sm ${
                      inCart
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-teal-500 text-white hover:bg-teal-600 shadow-teal-400/25'
                    }`}
                  >
                    <ShoppingCart size={16} />
                    {inCart ? 'Added to Cart' : 'Add to Cart'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleWishlist(product)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-sm shrink-0 ${
                      inWishlist
                        ? 'bg-red-50 text-red-500 border border-red-200'
                        : 'bg-slate-50 text-slate-400 hover:text-red-500 border border-slate-200'
                    }`}
                    aria-label="Toggle wishlist"
                  >
                    <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
                  </motion.button>
                </div>
                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="block text-center text-xs font-semibold text-[#0D9488] hover:underline mt-4"
                >
                  View full details →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
