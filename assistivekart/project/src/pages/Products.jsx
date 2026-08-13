import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown, Lock, User } from 'lucide-react';
import * as Icons from 'lucide-react';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import staticProducts from '../data/products';
import staticCategories from '../data/categories';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuthContext';

// ── Sidebar category group with collapsible subcategories ──────────────────
function SidebarCategoryGroup({ category, activeCategorySlug, activeSubSlug, onSelectCategory, onSelectSub }) {
  const [open, setOpen] = useState(activeCategorySlug === category.slug);
  const IconComp = Icons[category.icon] || Icons.Package;
  const isActive = activeCategorySlug === category.slug;

  useEffect(() => {
    if (activeCategorySlug === category.slug) setOpen(true);
  }, [activeCategorySlug, category.slug]);

  return (
    <div className="mb-1">
      {/* Category row */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => { onSelectCategory(category.slug); setOpen(true); }}
          className={`flex-1 text-left flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
            isActive && !activeSubSlug
              ? 'bg-[#2DD4BF]/10 text-[#0D9488] font-semibold'
              : 'text-slate-600 hover:bg-white/50'
          }`}
        >
          <IconComp size={14} className={isActive && !activeSubSlug ? 'text-[#0D9488]' : 'text-slate-400'} />
          <span className="truncate">{category.name}</span>
          <span className="ml-auto text-[10px] text-slate-400 shrink-0">{category.productCount}</span>
        </button>
        {category.subcategories?.length > 0 && (
          <button
            onClick={() => setOpen(v => !v)}
            className="p-1.5 text-slate-400 hover:text-[#0D9488] transition-colors cursor-pointer"
          >
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="block">
              <ChevronDown size={13} />
            </motion.span>
          </button>
        )}
      </div>

      {/* Subcategory list */}
      <AnimatePresence initial={false}>
        {open && category.subcategories?.length > 0 && (
          <motion.div
            key="subs"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden pl-5"
          >
            {category.subcategories.map(sub => (
              <button
                key={sub.id}
                onClick={() => onSelectSub(category.slug, sub.slug)}
                className={`w-full text-left flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs transition-colors cursor-pointer ${
                  activeSubSlug === sub.slug
                    ? 'bg-[#2DD4BF]/10 text-[#0D9488] font-semibold'
                    : 'text-slate-500 hover:bg-white/50'
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50 shrink-0" />
                <span className="truncate">{sub.name}</span>
                <span className="ml-auto text-[10px] text-slate-400 shrink-0">{sub.productCount}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categorySlug    = searchParams.get('category')    || '';
  const subCategorySlug = searchParams.get('subcategory') || '';

  const { isAuthenticated, openAuthModal } = useAuth();

  const FREE_LIMIT = 4; // products visible without login

  const [search,      setSearch]      = useState('');
  const [sortBy,      setSortBy]      = useState('default');
  const [priceRange,  setPriceRange]  = useState([0, 300000]);
  const [showFilters, setShowFilters] = useState(false);

  const [rawProducts,    setRawProducts]    = useState(staticProducts);
  const [categoriesList, setCategoriesList] = useState(staticCategories);
  const [loading,        setLoading]        = useState(true);

  // Load categories (with subcategories) once
  useEffect(() => {
    api.getCategories()
      .then(cats => { if (cats?.length) setCategoriesList(cats); })
      .catch(() => {});
  }, []);

  // Load products whenever filters change
  useEffect(() => {
    setLoading(true);
    api.getProducts({
      category:    categorySlug,
      subcategory: subCategorySlug,
      search,
      sort: sortBy,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
    })
      .then(prods => { if (prods) setRawProducts(prods); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [categorySlug, subCategorySlug, search, sortBy, priceRange]);

  // Derive selected labels for breadcrumb
  const selectedCategory    = categoriesList.find(c => c.slug === categorySlug);
  const selectedSubCategory = selectedCategory?.subcategories?.find(s => s.slug === subCategorySlug);

  // Client-side safety filter only for search/price/sort on top of API results
  const filteredProducts = useMemo(() => {
    let result = [...rawProducts];
    // NOTE: category + subcategory filtering is done server-side by the API.
    // Only apply client-side filters that aren't sent to the server.
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.title?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.subCategory?.toLowerCase().includes(q)
      );
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sortBy) {
      case 'price-low':  result.sort((a, b) => a.price  - b.price);  break;
      case 'price-high': result.sort((a, b) => b.price  - a.price);  break;
      case 'rating':     result.sort((a, b) => b.rating - a.rating); break;
      case 'name':       result.sort((a, b) => a.title.localeCompare(b.title)); break;
      default: break;
    }
    return result;
  }, [rawProducts, search, sortBy, priceRange]);

  const handleSelectCategory = (catSlug) => {
    setSearchParams({ category: catSlug });
    if (window.innerWidth < 1024) setShowFilters(false);
  };
  const handleSelectSub = (catSlug, subSlug) => {
    setSearchParams({ category: catSlug, subcategory: subSlug });
    if (window.innerWidth < 1024) setShowFilters(false);
  };
  const clearFilters = () => {
    setSearch('');
    setSortBy('default');
    setPriceRange([0, 300000]);
    setSearchParams({});
    if (window.innerWidth < 1024) setShowFilters(false);
  };

  const hasActiveFilters = categorySlug || subCategorySlug || search || sortBy !== 'default'
    || priceRange[0] > 0 || priceRange[1] < 300000;

  // Page title
  const pageTitle = selectedSubCategory
    ? selectedSubCategory.name
    : selectedCategory
      ? selectedCategory.name
      : 'All Products';
  const pageSubtitle = selectedCategory?.description
    || 'Browse our complete range of premium assistive equipment';

  return (
    <div className="page-transition min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <SectionTitle title={pageTitle} subtitle={pageSubtitle} />

        {/* Search & Sort bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/40 text-slate-900 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#2DD4BF] text-sm"
            />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="appearance-none px-5 py-3 pr-10 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/40 text-sm text-slate-900 outline-none focus:ring-2 focus:ring-[#2DD4BF] cursor-pointer"
            >
              <option value="default">Sort: Default</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Name: A–Z</option>
            </select>
            <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="sm:hidden flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/50 backdrop-blur-sm border border-white/40 text-sm font-medium text-slate-900 cursor-pointer"
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* ── Sidebar ── */}
          <aside className={`w-full lg:w-64 shrink-0 ${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="glass-card p-5 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-800 text-sm">Filters</h3>
                <div className="flex items-center gap-3">
                  {hasActiveFilters && (
                    <button onClick={clearFilters} className="text-xs text-[#0D9488] hover:underline cursor-pointer">
                      Clear all
                    </button>
                  )}
                  <button 
                    onClick={() => setShowFilters(false)} 
                    className="lg:hidden p-1 rounded-full text-slate-400 hover:text-slate-800 bg-white/50 border border-slate-200 cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              {/* All Products */}
              <div className="mb-3">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 px-1">Categories</p>
                <button
                  onClick={() => setSearchParams({})}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer mb-1 ${
                    !categorySlug
                      ? 'bg-[#2DD4BF]/10 text-[#0D9488] font-semibold'
                      : 'text-slate-600 hover:bg-white/50'
                  }`}
                >
                  <Icons.LayoutGrid size={14} className={!categorySlug ? 'text-[#0D9488]' : 'text-slate-400'} />
                  All Products
                </button>

                {/* Category groups */}
                <div className="max-h-[55vh] overflow-y-auto pr-1 space-y-0.5">
                  {categoriesList.map(cat => (
                    <SidebarCategoryGroup
                      key={cat.id}
                      category={cat}
                      activeCategorySlug={categorySlug}
                      activeSubSlug={subCategorySlug}
                      onSelectCategory={handleSelectCategory}
                      onSelectSub={handleSelectSub}
                    />
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="border-t border-white/40 pt-4 mt-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 px-1">Price Range</p>
                <div className="flex items-center gap-1 mb-2 px-1">
                  <span className="text-xs text-slate-500">₹{priceRange[0].toLocaleString('en-IN')}</span>
                  <span className="text-xs text-slate-400 mx-1">—</span>
                  <span className="text-xs text-slate-500">₹{priceRange[1].toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="300000"
                  step="500"
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full accent-[#2DD4BF]"
                />
              </div>
            </div>
          </aside>

          {/* ── Products grid ── */}
          <div className="flex-1 min-w-0">
            {/* Active filter chips */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-2 mb-5">
                {categorySlug && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2DD4BF]/10 text-[#0D9488] text-xs font-medium">
                    {selectedCategory?.name || categorySlug}
                    <X size={13} className="cursor-pointer" onClick={() => setSearchParams({})} />
                  </span>
                )}
                {subCategorySlug && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-100 text-teal-700 text-xs font-medium">
                    {selectedSubCategory?.name || subCategorySlug}
                    <X size={13} className="cursor-pointer"
                       onClick={() => setSearchParams(categorySlug ? { category: categorySlug } : {})} />
                  </span>
                )}
                {search && (
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2DD4BF]/10 text-[#0D9488] text-xs font-medium">
                    "{search}"
                    <X size={13} className="cursor-pointer" onClick={() => setSearch('')} />
                  </span>
                )}
              </div>
            )}

            <p className="text-sm text-slate-400 mb-5">
              {loading ? 'Loading…' : `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''}`}
            </p>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="glass-card h-80 animate-pulse bg-slate-100/60 rounded-2xl" />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <>
                {/* First FREE_LIMIT products — always visible */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.slice(0, isAuthenticated ? filteredProducts.length : FREE_LIMIT).map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>

                {/* Login wall — only shown to guests when there are more than FREE_LIMIT products */}
                {!isAuthenticated && filteredProducts.length > FREE_LIMIT && (
                  <div className="relative mt-6">
                    {/* Blurred preview of next 3 cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 pointer-events-none select-none"
                         style={{ filter: 'blur(6px)', opacity: 0.45 }}>
                      {filteredProducts.slice(FREE_LIMIT, FREE_LIMIT + 3).map((product, i) => (
                        <ProductCard key={product.id} product={product} index={i} />
                      ))}
                    </div>

                    {/* Overlay prompt */}
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="absolute inset-0 flex flex-col items-center justify-center z-10"
                    >
                      <div className="glass-card-strong px-8 py-8 rounded-3xl text-center max-w-sm mx-auto shadow-2xl border border-white/60">
                        <div className="w-14 h-14 rounded-2xl bg-[#0D9488]/10 flex items-center justify-center mx-auto mb-4">
                          <Lock size={26} className="text-[#0D9488]" />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2">
                          {filteredProducts.length - FREE_LIMIT} more product{filteredProducts.length - FREE_LIMIT !== 1 ? 's' : ''} available
                        </h3>
                        <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                          Sign in to browse all <span className="font-semibold text-slate-700">{filteredProducts.length}</span> products in full — it's free and takes 30 seconds.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <button
                            onClick={() => openAuthModal('login')}
                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-[#0D9488] text-[#0D9488] font-bold text-sm hover:bg-[#0D9488]/5 transition-colors cursor-pointer"
                          >
                            <User size={15} />
                            Sign In
                          </button>
                          <button
                            onClick={() => openAuthModal('register')}
                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#0D9488] text-white font-bold text-sm hover:bg-[#0F766E] shadow-lg shadow-teal-500/20 transition-colors cursor-pointer"
                          >
                            Create Account
                          </button>
                        </div>
                      </div>
                    </motion.div>

                    {/* Bottom fade gradient */}
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F8FBFF] to-transparent pointer-events-none" />
                  </div>
                )}
              </>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                <div className="w-20 h-20 rounded-full bg-[#2DD4BF]/10 flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-[#2DD4BF]" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">No products found</h3>
                <p className="text-slate-400 mb-6">Try adjusting your search or filters</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-[#2DD4BF] text-white rounded-2xl font-medium hover:bg-[#0D9488] transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
