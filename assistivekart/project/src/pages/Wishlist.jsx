import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import { useWishlist } from '../hooks/useWishlistContext';
import { useCart } from '../hooks/useCartContext';

export default function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToCart = (product) => {
    addToCart(product);
    removeFromWishlist(product.id);
  };

  return (
    <div className="page-transition min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionTitle
          title="Your Wishlist"
          subtitle="Keep track of products you love and wish to purchase later."
        />

        {wishlistItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 text-center max-w-lg mx-auto my-12"
          >
            <div className="w-20 h-20 rounded-full bg-red-50 text-red-400 flex items-center justify-center mx-auto mb-6">
              <Heart size={36} />
            </div>
            <h3 className="text-2xl font-bold text-[#0F172A] mb-2">Your wishlist is empty</h3>
            <p className="text-[#64748B] mb-8">
              Explore our equipment catalog and tap the heart icon to save products for later.
            </p>
            <Link to="/products">
              <Button variant="primary" icon={ArrowRight}>
                Explore Products
              </Button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-card overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] bg-gradient-to-b from-[#F0FDFA] to-[#F0FDFA]">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/70 backdrop-blur-sm text-red-500 flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#2DD4BF] font-medium mb-1">{product.category}</p>
                    <Link to={`/product/${product.id}`}>
                      <h4 className="font-semibold text-[#0F172A] text-base mb-2 hover:text-[#2DD4BF] transition-colors line-clamp-1">
                        {product.title}
                      </h4>
                    </Link>
                    <p className="text-lg font-bold text-[#0F172A]">
                      ₹{Number(product.price).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    icon={ShoppingCart}
                    onClick={() => handleMoveToCart(product)}
                  >
                    Move to Cart
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
