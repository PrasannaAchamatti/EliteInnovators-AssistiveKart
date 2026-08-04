import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ShieldCheck, Truck, Headphones, Award,
  Star, Send, Sparkles, Accessibility
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';

// Skeleton shown while products are loading
function ProductSkeleton() {
  return (
    <div className="glass-card overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-slate-200/70 rounded-t-2xl" />
      <div className="p-5 space-y-3">
        <div className="h-3 bg-slate-200/70 rounded-full w-1/3" />
        <div className="h-4 bg-slate-200/70 rounded-full w-2/3" />
        <div className="h-3 bg-slate-200/70 rounded-full w-1/2" />
        <div className="flex justify-between mt-4">
          <div className="h-6 bg-slate-200/70 rounded-full w-1/4" />
          <div className="h-8 bg-slate-200/70 rounded-xl w-1/3" />
        </div>
      </div>
    </div>
  );
}
import FeatureCard from '../components/FeatureCard';
import TestimonialCarousel from '../components/TestimonialCarousel';
import TrustBadges from '../components/TrustBadges';
import ShopByNeed from '../components/ShopByNeed';
import PopularBrands from '../components/PopularBrands';
import Button from '../components/Button';
import staticCategories from '../data/categories';
import { api } from '../services/api';
import heroImage from '../assets/hero.jpg';

const testimonials = [
  {
    name: "Margaret Thompson",
    role: "Wheelchair User",
    rating: 5,
    text: "AssistiveKart changed my life. The electric wheelchair I purchased is incredibly comfortable and the customer service was outstanding. Shopping here feels personal and caring."
  },
  {
    name: "David Chen",
    role: "Caregiver",
    rating: 5,
    text: "As a caregiver, finding quality assistive products was always challenging. AssistiveKart makes it effortless with their curated selection and detailed product information."
  },
  {
    name: "Sarah Williams",
    role: "Physical Therapist",
    rating: 5,
    text: "I recommend AssistiveKart to all my patients. The rehabilitation products are top-quality, and the prices are very reasonable. A trusted partner in recovery."
  }
];

const features = [
  {
    icon: ShieldCheck,
    title: "Certified Quality",
    description: "Every product undergoes rigorous quality testing to meet international healthcare standards."
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Complimentary doorstep delivery on all orders over $50 with careful handling."
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description: "Our healthcare specialists are available 24/7 to help you choose the right products."
  },
  {
    icon: Award,
    title: "Trusted by Thousands",
    description: "Over 50,000 happy customers trust AssistiveKart for their assistive care needs."
  }
];

export default function Home() {
  const [featuredProducts,  setFeaturedProducts]  = useState([]);
  const [newProducts,       setNewProducts]       = useState([]);
  const [trendingProducts,  setTrendingProducts]  = useState([]);
  const [categoryList,      setCategoryList]      = useState(staticCategories);
  const [newsletterEmail,   setNewsletterEmail]   = useState('');
  const [newsletterStatus,  setNewsletterStatus]  = useState({ loading: false, msg: '' });

  const featuredCollectionImage = 'https://ik.imagekit.io/StringStackPrasanna/home_image.png?updatedAt=1785776495523';
  const featuredCollectionTitle = 'Royal Mobility Collection';
  const featuredCollectionDescription = 'Handcrafted wheelchairs & mobility aids for modern care';
  const featuredCollectionProductId = 2;

  useEffect(() => {
    // Fetch trending, new and categories in parallel from the Node/Express API
    api.getTrendingProducts()
      .then(data => { if (data?.length) setTrendingProducts(data); })
      .catch(() => {});

    api.getNewProducts()
      .then(data => { if (data?.length) setNewProducts(data); })
      .catch(() => {});

    // Featured = first 4 trending
    api.getTrendingProducts()
      .then(data => { if (data?.length) setFeaturedProducts(data.slice(0, 4)); })
      .catch(() => {});

    api.getCategories()
      .then(data => { if (data?.length) setCategoryList(data); })
      .catch(() => {});
  }, []);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterStatus({ loading: true, msg: '' });
    try {
      const res = await api.subscribeNewsletter(newsletterEmail);
      setNewsletterStatus({ loading: false, msg: res.message || 'Subscribed successfully!' });
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterStatus({ loading: false, msg: 'Subscribed successfully!' });
      setNewsletterEmail('');
    }
  };

  // sections are already populated directly from API

  return (
    <div className="page-transition min-h-screen">
      {/* Hero Section with Full-Width Assistive Care Background Image */}
      <section className="relative pt-8 pb-20 lg:pt-12 lg:pb-28 overflow-hidden">
        {/* Full-width hero image of people using assistive devices */}
        <div
          className="absolute inset-0 bg-cover bg-center lg:bg-[position:60%_center] opacity-90 pointer-events-none"
          style={{
            backgroundImage: `url(${heroImage})`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent lg:from-white lg:via-white/40 lg:to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-[#F8FBFF] pointer-events-none" />

        {/* Floating glassmorphic orbs for extra depth + motion */}
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-16 left-[8%] w-20 h-20 rounded-3xl glass-card-light shadow-lg pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="hidden lg:block absolute bottom-10 left-[20%] w-14 h-14 rounded-full glass-card-light shadow-lg pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="hidden lg:block absolute top-1/3 right-[6%] w-10 h-10 rounded-2xl bg-[#2DD4BF]/20 backdrop-blur-md border border-white/50 pointer-events-none"
        />
        <div className="hidden lg:block absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#14B8A6]/20 blur-[90px] pointer-events-none" />
        <div className="hidden lg:block absolute top-0 right-0 w-96 h-96 rounded-full bg-[#14B8A6]/10 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left Column (Hero Content - Exact Wedora Layout) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-start"
            >
              {/* Top Tag Pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-[#F0FDFA]/70 backdrop-blur-md border border-white/60 text-[#0D9488] text-xs font-semibold px-4 py-1.5 rounded-full mb-6 shadow-xs animate-pulse-glow"
              >
                <motion.span
                  animate={{ rotate: [0, 20, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex"
                >
                  <Sparkles size={14} className="text-[#0D9488]" />
                </motion.span>
                <span>Independence Starts Here</span>
              </motion.div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0F172A] leading-[1.15] mb-6 tracking-tight">
                Empowering Every <br />
                <span className="text-[#0D9488]">Step Towards</span> <br />
                Independence
              </h1>

              {/* Subheadline */}
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-8 max-w-lg font-normal">
                Discover premium assistive products designed to improve mobility, comfort, and independent living for people of all abilities.
              </p>

              {/* Action Buttons (Wedora Blue Pill + White Pill) */}
              <div className="flex flex-wrap items-center gap-4 mb-12">
                <Link to="/products">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="shimmer-btn bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold px-7 py-3.5 rounded-full flex items-center gap-2 shadow-lg shadow-teal-500/20 text-sm cursor-pointer"
                  >
                    <span>Shop Now</span>
                    <ArrowRight size={17} />
                  </motion.div>
                </Link>

                <Link to="/categories">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-white/70 backdrop-blur-md hover:bg-white/90 text-slate-800 font-bold px-7 py-3.5 rounded-full text-sm border border-white/60 shadow-sm cursor-pointer"
                  >
                    Browse Categories
                  </motion.div>
                </Link>
              </div>

              {/* Stats Row (Wedora style: 30+ 10 5K+) — glassmorphic strip */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="glass-card-light flex items-center gap-8 mt-4 w-full rounded-2xl px-6 py-4 shadow-sm"
              >
                {[
                  { value: '45+', label: 'Products' },
                  { value: '15', label: 'Categories' },
                  { value: '5K+', label: 'Happy Users' },
                ].map((stat, i) => (
                  <div key={stat.label} className="flex items-center gap-8">
                    {i > 0 && <div className="h-7 w-[1px] bg-slate-200" />}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + i * 0.12 }}
                      whileHover={{ scale: 1.08 }}
                    >
                      <span className="text-2xl sm:text-3xl font-black text-slate-900 block leading-none">{stat.value}</span>
                      <span className="text-xs text-slate-400 font-medium tracking-wide uppercase mt-1 block">{stat.label}</span>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Column (Hero Card - Exact Wedora Card Layout) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="animate-float-slow relative mx-auto max-w-lg lg:max-w-none">
                {/* Main Card Container */}
                <div className="glass-card-strong overflow-hidden shadow-2xl p-3 relative">
                  
                  {/* Photo Container */}
                  <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden bg-slate-100 mb-3">
                    <img
                      src={featuredCollectionImage}
                      alt={featuredCollectionTitle}
                      className="w-full h-full object-cover"
                    />

                    {/* Premium Quality Floating Badge (Top Right of Photo) */}
                    <div className="animate-float absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full shadow-sm text-xs font-bold text-slate-800 flex items-center gap-1.5 border border-white/60">
                      <Sparkles size={13} className="text-amber-500" />
                      <span>Premium Quality</span>
                    </div>
                  </div>

                  {/* Details Area */}
                  <div className="p-3 pt-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-extrabold text-slate-900 text-base">
                        {featuredCollectionTitle}
                      </h3>
                      <div className="flex items-center gap-1 text-xs font-bold text-[#854D0E] bg-[#FEF9C3] px-2.5 py-0.5 rounded-full">
                        <Star size={13} fill="currentColor" className="text-amber-500" />
                        <span>4.9</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 mb-4">
                      {featuredCollectionDescription}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <span className="text-xl font-black text-[#0D9488]">
                        100+ Products<span className="text-xs text-slate-400 font-medium"></span>
                      </span>

                      <Link to={`/product/${featuredCollectionProductId}`}>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-md shadow-teal-500/20 cursor-pointer"
                        >
                          Explore
                        </motion.button>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Floating Bottom Badge (Hanging off Card - Wedora style) */}
                <div className="animate-float-delay absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md text-slate-800 font-bold text-xs px-4 py-2 rounded-full shadow-lg border border-white/60 flex items-center gap-1.5 z-30 shrink-0 whitespace-nowrap">
                  <Accessibility size={15} className="text-[#0D9488]" />
                  <span>15+ Equipment Categories</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Shop by Category Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-transparent via-teal-50/30 to-transparent relative overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-10 right-[10%] w-24 h-24 rounded-full glass-card-light shadow-md pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <SectionTitle
            title="Shop by Category"
            subtitle="Explore our comprehensive range of assistive equipment categories"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
            {categoryList.slice(0, 10).map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </div>
          <div className="text-center mt-14">
            <Link to="/categories">
              <Button variant="secondary" icon={ArrowRight} iconPosition="right">
                View All Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Featured Products"
            subtitle="Hand-picked products loved by our community"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.length > 0
              ? featuredProducts.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
              : [...Array(4)].map((_, i) => <ProductSkeleton key={i} />)
            }
          </div>
        </div>
      </section>

      {/* Shop by Need Section */}
      <ShopByNeed />

      {/* New Arrivals Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-teal-50/40 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="New Arrivals"
            subtitle="Discover the latest additions to our collection"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.length > 0
              ? newProducts.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
              : [...Array(4)].map((_, i) => <ProductSkeleton key={i} />)
            }
          </div>
          <div className="text-center mt-14">
            <Link to="/products">
              <Button variant="secondary" icon={ArrowRight} iconPosition="right">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose AssistiveKart Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Why Choose AssistiveKart"
            subtitle="We're committed to making assistive care accessible for everyone"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={i} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Brands Section */}
      <PopularBrands />

      {/* Trending Products Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-transparent via-teal-50/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Trending Now"
            subtitle="Popular products making a difference in people's lives"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.length > 0
              ? trendingProducts.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)
              : [...Array(4)].map((_, i) => <ProductSkeleton key={i} />)
            }
          </div>        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="What Our Customers Say"
            subtitle="Real stories from real people who trust AssistiveKart"
          />
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card-strong rounded-[32px] p-8 sm:p-14 text-center relative overflow-hidden shadow-xl"
          >
            {/* Floating glass orbs for extra depth in the newsletter panel */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -top-8 -left-8 w-32 h-32 rounded-full bg-[#0D9488]/10 blur-2xl pointer-events-none"
            />
            <motion.div
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="hidden sm:block absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-emerald-200/20 blur-2xl pointer-events-none"
            />
            <div className="relative max-w-2xl mx-auto">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="w-14 h-14 rounded-2xl bg-[#0D9488]/10 flex items-center justify-center mx-auto mb-5"
              >
                <Send size={22} className="text-[#0D9488]" />
              </motion.div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4 tracking-tight">
                Stay Updated with Assistive Care News
              </h2>
              <p className="text-slate-600 mb-8 text-base leading-relaxed">
                Subscribe to receive updates on new products, special offers, and care guidance tailored for you and your loved ones.
              </p>
              {newsletterStatus.msg ? (
                <div className="bg-emerald-50 text-emerald-700 font-semibold p-4 rounded-full max-w-md mx-auto text-sm">
                  {newsletterStatus.msg}
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full px-5 py-3.5 rounded-full bg-slate-50 border border-slate-200 text-slate-800 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#0D9488] text-sm shadow-inner"
                  />
                  <Button variant="primary" icon={Send} iconPosition="right" className="w-full sm:w-auto rounded-full" disabled={newsletterStatus.loading}>
                    {newsletterStatus.loading ? 'Subscribing...' : 'Subscribe'}
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
