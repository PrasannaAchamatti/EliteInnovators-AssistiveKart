import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Heart, ShoppingBag, Menu, X, ChevronDown,
  Accessibility, User, LogOut, UserPlus, LayoutGrid, Package,
} from 'lucide-react';
import { useCart } from '../hooks/useCartContext';
import { useWishlist } from '../hooks/useWishlistContext';
import { useAuth } from '../hooks/useAuthContext';
import categories from '../data/categories';
import { api } from '../services/api';

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [mobileOpen,     setMobileOpen]     = useState(false);
  const [searchOpen,     setSearchOpen]     = useState(false);
  const [searchQuery,    setSearchQuery]    = useState('');
  const [searchResults,  setSearchResults]  = useState([]);
  const [catDropdown,    setCatDropdown]    = useState(false);
  const [userDropdown,   setUserDropdown]   = useState(false);

  const searchRef = useRef(null);
  const catRef    = useRef(null);
  const userRef   = useRef(null);
  const searchDebounce = useRef(null);

  const location = useLocation();
  const { getCartCount }     = useCart();
  const { getWishlistCount } = useWishlist();
  const { user, openAuthModal, logoutUser } = useAuth();

  const cartCount     = getCartCount();
  const wishlistCount = getWishlistCount();

  // scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close everything on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setCatDropdown(false);
    setUserDropdown(false);
  }, [location]);

  // close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
        setSearchQuery('');
        setSearchResults([]);
      }
      if (catRef.current  && !catRef.current.contains(e.target))  setCatDropdown(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserDropdown(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim().length < 2) { setSearchResults([]); return; }

    // Debounce — wait 300ms after user stops typing before hitting the API
    clearTimeout(searchDebounce.current);
    searchDebounce.current = setTimeout(async () => {
      try {
        const results = await api.getProducts({ search: query.trim() });
        setSearchResults(results.slice(0, 6));
      } catch {
        setSearchResults([]);
      }
    }, 300);
  };

  const navLinks = [
    { name: 'Home',       path: '/' },
    { name: 'Products',   path: '/products' },
    { name: 'About',      path: '/about' },
    { name: 'Contact',    path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-3'
            : 'bg-white/40 backdrop-blur-sm border-b border-white/40 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="w-9 h-9 rounded-2xl bg-[#0D9488] flex items-center justify-center shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform duration-200">
                <Accessibility size={20} className="text-white" />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight hidden sm:block">
                Assistive<span className="text-[#0D9488]">Kart</span>
              </span>
            </Link>

            {/* ── Desktop nav links ── */}
            <nav className="hidden lg:flex items-center gap-0.5 ml-2">
              {navLinks.map(link => {
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                      active
                        ? 'text-[#0D9488] bg-[#F0FDFA] font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              {/* Categories link + dropdown chevron — together as one unit */}
              <div className="relative flex items-center" ref={catRef}>
                <Link
                  to="/categories"
                  className={`px-4 py-1.5 rounded-l-full text-sm font-semibold transition-all duration-200 ${
                    location.pathname === '/categories'
                      ? 'text-[#0D9488] bg-[#F0FDFA] font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                  }`}
                >
                  Categories
                </Link>
                <button
                  onClick={() => setCatDropdown(v => !v)}
                  className={`flex items-center px-2 py-1.5 rounded-r-full text-sm font-semibold transition-all duration-200 cursor-pointer border-l border-slate-200/60 ${
                    catDropdown
                      ? 'text-[#0D9488] bg-[#F0FDFA]'
                      : 'text-slate-400 hover:text-[#0D9488] hover:bg-slate-100/60'
                  }`}
                  aria-label="Browse categories"
                >
                  <motion.span
                    animate={{ rotate: catDropdown ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex"
                  >
                    <ChevronDown size={15} />
                  </motion.span>
                </button>

                {/* Category mega-dropdown */}
                <AnimatePresence>
                  {catDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 mt-2 w-72 bg-white/95 backdrop-blur-xl rounded-2xl p-3 shadow-2xl border border-slate-100 z-50"
                    >
                      {/* Browse all */}
                      <Link
                        to="/categories"
                        onClick={() => setCatDropdown(false)}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0D9488] hover:bg-[#0F766E] transition-colors mb-2"
                      >
                        <LayoutGrid size={14} />
                        Browse All Categories
                      </Link>

                      {/* Category list — 2 columns */}
                      <div className="grid grid-cols-2 gap-0.5 max-h-72 overflow-y-auto">
                        {categories.map(cat => (
                          <Link
                            key={cat.id}
                            to={`/products?category=${cat.slug}`}
                            onClick={() => setCatDropdown(false)}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-medium text-slate-600 hover:bg-teal-50 hover:text-[#0D9488] transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shrink-0" />
                            <span className="truncate">{cat.name}</span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* ── Search bar (desktop) ── */}
            <div className="hidden md:flex flex-1 max-w-sm mx-2" ref={searchRef}>
              <div className="relative w-full">
                <div className="flex items-center gap-2 w-full bg-white/70 backdrop-blur-md border border-white/60 rounded-full px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-[#0D9488]/40 focus-within:bg-white transition-all">
                  <Search size={16} className="text-slate-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={e => handleSearch(e.target.value)}
                    onFocus={() => setSearchOpen(true)}
                    className="flex-1 bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400 min-w-0"
                  />
                  {searchQuery && (
                    <button onClick={() => { setSearchQuery(''); setSearchResults([]); }} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                      <X size={14} />
                    </button>
                  )}
                </div>

                <AnimatePresence>
                  {searchOpen && searchQuery.length >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 mt-2 w-full min-w-[22rem] bg-white rounded-2xl p-3 shadow-2xl border border-slate-100 z-50"
                    >
                      {searchResults.length > 0 ? (
                        <div className="space-y-1 max-h-64 overflow-y-auto">
                          {searchResults.map(p => (
                            <Link
                              key={p.id}
                              to={`/product/${p.id}`}
                              className="flex items-center gap-3 p-2 rounded-xl hover:bg-teal-50 transition-colors"
                              onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}
                            >
                              <img
                                src={p.image}
                                alt={p.title}
                                className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0"
                                onError={e => { e.currentTarget.style.display = 'none'; }}
                              />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold text-slate-800 truncate">{p.title}</p>
                                <p className="text-xs text-[#0D9488] font-bold">₹{Number(p.price).toLocaleString('en-IN')}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-xs text-slate-400 py-4">No products found</p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* ── Right side icons ── */}
            <div className="flex items-center gap-2 ml-auto">

              {/* Mobile search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:text-[#0D9488] hover:bg-slate-100 transition-all cursor-pointer"
              >
                <Search size={18} />
              </button>

              {/* Wishlist */}
              <Link to="/wishlist">
                <div className="relative w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:text-red-500 hover:bg-slate-100 transition-all">
                  <Heart size={18} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </div>
              </Link>

              {/* ── Auth: logged in → avatar + dropdown ── */}
              {user ? (
                <div className="flex items-center gap-2">
                  <Link
                    to="/orders"
                    className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-[#0D9488] text-xs font-bold transition-all"
                  >
                    <Package size={14} />
                    My Orders
                  </Link>
                  <div className="relative" ref={userRef}>
                  <button
                    onClick={() => setUserDropdown(v => !v)}
                    className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-full text-xs font-bold text-slate-800 transition-colors cursor-pointer"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#0D9488] text-white flex items-center justify-center text-[11px] font-black uppercase">
                      {user.name ? user.name.charAt(0) : 'U'}
                    </div>
                    <span className="hidden sm:inline max-w-[72px] truncate">{user.name}</span>
                    <motion.span animate={{ rotate: userDropdown ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex">
                      <ChevronDown size={13} />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {userDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full right-0 mt-2 w-52 bg-white rounded-2xl p-3 shadow-2xl border border-slate-100 z-50 text-xs"
                      >
                        <div className="px-3 py-2 border-b border-slate-100 mb-1">
                          <p className="font-bold text-slate-900 truncate">{user.name}</p>
                          <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                        </div>
                        <Link
                          to="/cart"
                          onClick={() => setUserDropdown(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-[#0D9488] font-medium transition-colors"
                        >
                          <ShoppingBag size={14} /> My Cart ({cartCount})
                        </Link>
                        <Link
                          to="/wishlist"
                          onClick={() => setUserDropdown(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-[#0D9488] font-medium transition-colors"
                        >
                          <Heart size={14} /> My Wishlist ({wishlistCount})
                        </Link>
                        <Link
                          to="/orders"
                          onClick={() => setUserDropdown(false)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-slate-700 hover:bg-teal-50 hover:text-[#0D9488] font-medium transition-colors"
                        >
                          <Package size={14} /> My Orders
                        </Link>
                        <button
                          onClick={() => { logoutUser(); setUserDropdown(false); }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-bold transition-colors mt-1 cursor-pointer"
                        >
                          <LogOut size={14} /> Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  </div>
                </div>

              ) : (
                /* ── Guest: separate Sign In + Sign Up + Cart buttons in one row ── */
                <div className="hidden sm:flex items-center gap-2">
                  {/* Sign In */}
                  <button
                    onClick={() => openAuthModal('login')}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 bg-white/80 backdrop-blur-md text-slate-700 hover:border-[#0D9488] hover:text-[#0D9488] text-xs font-bold transition-all cursor-pointer whitespace-nowrap shadow-sm"
                  >
                    <User size={13} />
                    Sign In
                  </button>

                  {/* Sign Up */}
                  <button
                    onClick={() => openAuthModal('register')}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold shadow-md shadow-teal-500/20 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <UserPlus size={13} />
                    Sign Up
                  </button>

                  {/* Cart */}
                  <Link to="/cart">
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold shadow-md shadow-teal-500/20 cursor-pointer whitespace-nowrap"
                    >
                      <ShoppingBag size={14} />
                      Cart
                      {cartCount > 0 && (
                        <span className="bg-white text-[#0D9488] text-[10px] font-black px-1.5 py-0.5 rounded-full leading-none">
                          {cartCount}
                        </span>
                      )}
                    </motion.div>
                  </Link>
                </div>
              )}

              {/* Cart — shown only when logged in */}
              {user && (
                <Link to="/cart">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="bg-[#0D9488] hover:bg-[#0F766E] text-white px-4 py-2 rounded-full font-bold text-sm flex items-center gap-1.5 shadow-md shadow-teal-500/20 cursor-pointer"
                  >
                    <ShoppingBag size={16} />
                    <span>Cart</span>
                    {cartCount > 0 && (
                      <span className="bg-white text-[#0D9488] text-[10px] font-black px-1.5 py-0.5 rounded-full">
                        {cartCount}
                      </span>
                    )}
                  </motion.div>
                </Link>
              )}

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-slate-700 hover:bg-slate-100 transition-all cursor-pointer"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile search panel ── */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t border-white/40"
            >
              <div className="px-4 py-3">
                <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-md border border-slate-200 rounded-full px-4 py-2.5 shadow-sm">
                  <Search size={16} className="text-slate-400 shrink-0" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={e => handleSearch(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-sm text-slate-800 placeholder:text-slate-400"
                    autoFocus
                  />
                </div>
                {searchResults.length > 0 && (
                  <div className="mt-2 space-y-1 max-h-56 overflow-y-auto bg-white rounded-2xl p-2 shadow-lg border border-slate-100">
                    {searchResults.map(p => (
                      <Link
                        key={p.id}
                        to={`/product/${p.id}`}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-teal-50 transition-colors"
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); setSearchResults([]); }}
                      >
                        <img src={p.image} alt={p.title} className="w-9 h-9 rounded-lg object-cover bg-slate-100 shrink-0"
                          onError={e => { e.currentTarget.style.display = 'none'; }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-slate-800 truncate">{p.title}</p>
                          <p className="text-xs text-[#0D9488] font-bold">₹{Number(p.price).toLocaleString('en-IN')}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl p-6 pt-16 overflow-y-auto"
              style={{ borderRadius: '24px 0 0 24px' }}
            >
              {/* Mobile auth buttons */}
              {!user && (
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => { openAuthModal('login'); setMobileOpen(false); }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl border border-slate-200 text-slate-700 text-sm font-bold cursor-pointer hover:border-[#0D9488] hover:text-[#0D9488] transition-colors"
                  >
                    <User size={14} /> Sign In
                  </button>
                  <button
                    onClick={() => { openAuthModal('register'); setMobileOpen(false); }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-[#0D9488] text-white text-sm font-bold cursor-pointer hover:bg-[#0F766E] transition-colors"
                  >
                    <UserPlus size={14} /> Sign Up
                  </button>
                </div>
              )}

              {user && (
                <div className="flex items-center gap-3 mb-6 p-3 rounded-2xl bg-teal-50">
                  <div className="w-9 h-9 rounded-full bg-[#0D9488] text-white flex items-center justify-center font-black uppercase">
                    {user.name?.charAt(0) || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 text-sm truncate">{user.name}</p>
                    <p className="text-xs text-slate-400 truncate">{user.email}</p>
                  </div>
                  <button onClick={() => { logoutUser(); setMobileOpen(false); }}
                    className="text-rose-500 hover:text-rose-700 cursor-pointer">
                    <LogOut size={16} />
                  </button>
                </div>
              )}

              {/* Nav links */}
              <div className="space-y-1 mb-6">
                {user && (
                  <Link
                    to="/orders"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                      location.pathname.startsWith('/orders')
                        ? 'text-[#0D9488] bg-teal-50 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Package size={15} /> My Orders
                  </Link>
                )}
                {navLinks.map(link => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`block px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                      location.pathname === link.path
                        ? 'text-[#0D9488] bg-teal-50 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/categories"
                  className={`block px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                    location.pathname === '/categories'
                      ? 'text-[#0D9488] bg-teal-50 font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Categories
                </Link>
              </div>

              {/* Quick category links */}
              <div className="border-t border-slate-100 pt-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 px-2">
                  Quick Browse
                </p>
                <div className="space-y-0.5">
                  {categories.slice(0, 8).map(cat => (
                    <Link
                      key={cat.id}
                      to={`/products?category=${cat.slug}`}
                      className="block px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-[#0D9488] hover:bg-teal-50 transition-colors"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <Link
                    to="/categories"
                    className="block px-4 py-2.5 rounded-xl text-sm font-bold text-[#0D9488] hover:bg-teal-50 transition-colors"
                  >
                    View All →
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-[60px]" />
    </>
  );
}
