import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star, Heart, ShoppingCart, ShieldCheck, Truck, RotateCcw,
  Minus, Plus, Check, ArrowLeft, Sparkles, TrendingUp
} from 'lucide-react';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import staticProducts from '../data/products';
import { useCart } from '../hooks/useCartContext';
import { useWishlist } from '../hooks/useWishlistContext';
import { api } from '../services/api';

export default function ProductDetails() {
  const { id } = useParams();
  const productId = parseInt(id, 10);
  const fallbackProduct = staticProducts.find((p) => p.id === productId) || staticProducts[0];

  const [product, setProduct] = useState(fallbackProduct);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('features');

  useEffect(() => {
    if (!productId) return;
    setSelectedImageIndex(0);

    api.getProductById(productId)
      .then(data => {
        if (data) setProduct(data);
      })
      .catch(err => {
        console.log('Using static product fallback:', err);
        setProduct(fallbackProduct);
      });

    api.getRelatedProducts(productId)
      .then(related => {
        if (related && related.length > 0) {
          setRelatedProducts(related);
        } else {
          setRelatedProducts(
            staticProducts
              .filter((p) => p.categorySlug === fallbackProduct.categorySlug && p.id !== fallbackProduct.id)
              .slice(0, 4)
          );
        }
      })
      .catch(() => {
        setRelatedProducts(
          staticProducts
            .filter((p) => p.categorySlug === fallbackProduct.categorySlug && p.id !== fallbackProduct.id)
            .slice(0, 4)
        );
      });
  }, [id, productId]);

  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  return (
    <div className="page-transition min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Link */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-[#64748B] hover:text-[#2DD4BF] transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to products
        </Link>

        {/* Main Product Details Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Main Image */}
            <div className="glass-card overflow-hidden mb-4 relative aspect-[4/3] bg-gradient-to-b from-[#F0FDFA] to-[#F0FDFA]">
              <img
                src={images[selectedImageIndex] || product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="flex items-center gap-1 bg-[#2DD4BF] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                    <Sparkles size={12} /> New
                  </span>
                )}
                {product.isTrending && (
                  <span className="flex items-center gap-1 bg-amber-400 text-amber-900 text-xs font-semibold px-3 py-1 rounded-full shadow-lg">
                    <TrendingUp size={12} /> Trending
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-4">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`w-20 h-20 rounded-2xl overflow-hidden glass-card p-1 border-2 transition-all cursor-pointer ${
                      selectedImageIndex === index
                        ? 'border-[#2DD4BF] scale-105'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover rounded-xl" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Details Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between"
          >
            <div>
              {/* Category & Brand */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[#2DD4BF] uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="text-xs text-[#64748B] bg-white/50 px-3 py-1 rounded-full">
                  Brand: {product.brand}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">
                {product.title}
              </h1>

              {/* Rating & Availability */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-200'}
                      fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                    />
                  ))}
                  <span className="text-sm font-semibold text-[#0F172A] ml-2">
                    {product.rating}
                  </span>
                </div>

                <span className="text-[#64748B]">|</span>

                <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  <Check size={14} />
                  In Stock ({product.stock} units left)
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-extrabold text-[#0F172A]">
                  ₹{Number(product.price).toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-[#64748B] ml-2">Inclusive of all taxes</span>
              </div>

              {/* Description */}
              <p className="text-[#64748B] leading-relaxed mb-8 text-base">
                {product.description}
              </p>

              {/* Quantity selector & Actions */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium text-[#0F172A]">Quantity:</span>
                  <div className="flex items-center glass-card p-1 rounded-xl">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-white/60 transition-colors cursor-pointer"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-10 text-center font-semibold text-sm text-[#0F172A]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#0F172A] hover:bg-white/60 transition-colors cursor-pointer"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <Button
                    variant={inCart ? 'secondary' : 'primary'}
                    size="lg"
                    icon={ShoppingCart}
                    onClick={() => addToCart(product, quantity)}
                    className="flex-1 min-w-[200px]"
                  >
                    {inCart ? 'Added to Cart' : 'Add to Cart'}
                  </Button>

                  <Button
                    variant={inWishlist ? 'danger' : 'secondary'}
                    size="lg"
                    icon={Heart}
                    onClick={() => toggleWishlist(product)}
                  >
                    {inWishlist ? 'Saved' : 'Wishlist'}
                  </Button>
                </div>
              </div>
            </div>

            {/* Value Props / Guarantees */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/30">
              <div className="flex flex-col items-center text-center p-3 glass-card rounded-2xl">
                <Truck size={20} className="text-[#2DD4BF] mb-1" />
                <span className="text-xs font-semibold text-[#0F172A]">Free Shipping</span>
                <span className="text-[10px] text-[#64748B]">Orders over $50</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 glass-card rounded-2xl">
                <RotateCcw size={20} className="text-[#2DD4BF] mb-1" />
                <span className="text-xs font-semibold text-[#0F172A]">30-Day Returns</span>
                <span className="text-[10px] text-[#64748B]">Hassle-free</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 glass-card rounded-2xl">
                <ShieldCheck size={20} className="text-[#2DD4BF] mb-1" />
                <span className="text-xs font-semibold text-[#0F172A]">2 Year Warranty</span>
                <span className="text-[10px] text-[#64748B]">Certified quality</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabbed Specs / Features */}
        <div className="glass-card p-6 md:p-8 mb-16">
          <div className="flex border-b border-white/20 mb-6">
            <button
              onClick={() => setActiveTab('features')}
              className={`pb-3 px-4 font-medium text-sm transition-colors border-b-2 cursor-pointer ${
                activeTab === 'features'
                  ? 'border-[#2DD4BF] text-[#2DD4BF]'
                  : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Key Features
            </button>
            <button
              onClick={() => setActiveTab('specifications')}
              className={`pb-3 px-4 font-medium text-sm transition-colors border-b-2 cursor-pointer ${
                activeTab === 'specifications'
                  ? 'border-[#2DD4BF] text-[#2DD4BF]'
                  : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              Specifications
            </button>
          </div>

          {activeTab === 'features' && (
            <div className="grid sm:grid-cols-2 gap-4">
              {product.features?.map((feat, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/40">
                  <div className="w-6 h-6 rounded-full bg-[#2DD4BF]/20 flex items-center justify-center text-[#2DD4BF] shrink-0">
                    <Check size={14} />
                  </div>
                  <span className="text-sm font-medium text-[#0F172A]">{feat}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="divide-y divide-white/20">
              {product.specifications &&
                Object.entries(product.specifications).map(([key, val], i) => (
                  <div key={i} className="py-3 flex justify-between text-sm">
                    <span className="text-[#64748B] font-medium">{key}</span>
                    <span className="text-[#0F172A] font-semibold">{val}</span>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <SectionTitle
              title="Related Products"
              subtitle="Other products in this category you might find helpful"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
