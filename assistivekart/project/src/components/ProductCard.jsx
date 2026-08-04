import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, ShoppingCart, Sparkles, TrendingUp, Truck, Eye, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCartContext';
import { useWishlist } from '../hooks/useWishlistContext';
import QuickViewModal from './QuickViewModal';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  // Use real discount from DB if available, otherwise compute a deterministic one
  const discountPercent = product.discount > 0
    ? Math.round(product.discount)
    : 10 + ((product.id * 7) % 26);
  const originalPrice = product.mrp > product.price
    ? product.mrp
    : product.price / (1 - discountPercent / 100);

  const stockStatus =
    product.stock === 0
      ? { label: 'Out of Stock', className: 'text-red-500 bg-red-50 border-red-100' }
      : product.stock <= 5
      ? { label: 'Low Stock', className: 'text-amber-600 bg-amber-50 border-amber-100' }
      : { label: 'In Stock', className: 'text-emerald-600 bg-emerald-50 border-emerald-100' };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(20, 184, 166, 0.15)' }}
        className="glass-card overflow-hidden group flex flex-col justify-between border border-white/60 relative"
      >
        <div>
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
            <span className="flex items-center gap-1 bg-rose-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
              <Tag size={11} /> {discountPercent}% OFF
            </span>
            {product.isNew && (
              <span className="flex items-center gap-1 bg-teal-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                <Sparkles size={11} /> New
              </span>
            )}
            {product.isTrending && (
              <span className="flex items-center gap-1 bg-amber-400 text-amber-950 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md">
                <TrendingUp size={11} /> Trending
              </span>
            )}
          </div>

          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product);
            }}
            className={`absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer shadow-md ${
              inWishlist
                ? 'bg-red-50 text-red-500 border border-red-200'
                : 'bg-white/80 backdrop-blur-md text-slate-400 hover:text-red-500 hover:bg-white border border-white/60'
            }`}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={17} fill={inWishlist ? 'currentColor' : 'none'} />
          </motion.button>

          {/* Image */}
          <Link to={`/product/${product.id}`} className="block relative">
            <div className="relative overflow-hidden bg-gradient-to-b from-teal-50/60 to-slate-100/50 aspect-[4/3]">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover product-image-zoom"
                  loading="lazy"
                  onError={e => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement.classList.add('no-image');
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ShoppingCart size={40} className="text-slate-300" />
                </div>
              )}
              {/* Quick View overlay button (desktop hover) */}
              <motion.button
                initial={{ opacity: 0, y: 8 }}
                whileHover={{ scale: 1.03 }}
                onClick={(e) => {
                  e.preventDefault();
                  setQuickViewOpen(true);
                }}
                className="hidden sm:flex absolute bottom-3 left-1/2 -translate-x-1/2 items-center gap-1.5 bg-white/90 backdrop-blur-md text-slate-800 text-xs font-bold px-4 py-2 rounded-full shadow-md border border-white/60 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 cursor-pointer"
              >
                <Eye size={13} />
                Quick View
              </motion.button>
            </div>
          </Link>

          {/* Details */}
          <div className="p-5 pb-3">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-500">
                {product.category}
              </span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${stockStatus.className}`}>
                {stockStatus.label}
              </span>
            </div>
            <Link to={`/product/${product.id}`}>
              <h3 className="font-bold text-slate-900 text-base mb-2 line-clamp-1 group-hover:text-teal-600 transition-colors leading-snug">
                {product.title}
              </h3>
            </Link>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-slate-200'}
                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-700">{product.rating}</span>
            </div>

            {/* Free delivery badge */}
            <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mb-1">
              <Truck size={12} />
              Free Delivery
            </div>
          </div>
        </div>

        {/* Card Footer: Price & Add button */}
        <div className="p-5 pt-0 flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-slate-400 block font-medium">Price</span>
            <div className="flex items-center gap-1.5">
              <span className="text-lg sm:text-xl font-extrabold text-slate-900 leading-none">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-slate-400 line-through">
                ₹{Math.round(originalPrice).toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shadow-sm disabled:opacity-50 disabled:cursor-not-allowed ${
              inCart
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-teal-500 text-white hover:bg-teal-600 shadow-teal-400/25'
            }`}
          >
            <ShoppingCart size={14} />
            <span>{inCart ? 'Added' : 'Add to Cart'}</span>
          </motion.button>
        </div>
      </motion.div>

      {quickViewOpen && (
        <QuickViewModal product={product} onClose={() => setQuickViewOpen(false)} />
      )}
    </>
  );
}
