import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import staticCategories from '../data/categories';
import { api } from '../services/api';

// ── Single subcategory pill ────────────────────────────────────────────────
function SubCategoryBadge({ sub, catSlug }) {
  return (
    <Link
      to={`/products?category=${catSlug}&subcategory=${sub.slug}`}
      onClick={e => e.stopPropagation()}
    >
      <motion.div
        whileHover={{ scale: 1.04, backgroundColor: 'rgba(13,148,136,0.12)' }}
        className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/60 bg-white/40 backdrop-blur-sm cursor-pointer transition-colors group/sub"
      >
        {sub.image && (
          <img
            src={sub.image}
            alt={sub.name}
            className="w-8 h-8 rounded-lg object-cover shrink-0"
            onError={e => { e.currentTarget.style.display = 'none'; }}
          />
        )}
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-800 group-hover/sub:text-[#0D9488] truncate leading-tight">
            {sub.name}
          </p>
          <p className="text-[10px] text-slate-400">{sub.productCount} products</p>
        </div>
      </motion.div>
    </Link>
  );
}

// ── Category card with expandable subcategory grid ─────────────────────────
function CategorySection({ category, index }) {
  const [expanded, setExpanded] = useState(false);
  const IconComponent = Icons[category.icon] || Icons.Package;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card overflow-hidden"
    >
      {/* ── Category header ── */}
      <Link to={`/products?category=${category.slug}`} className="block relative h-44 overflow-hidden bg-gradient-to-br from-teal-50 to-slate-100 group cursor-pointer">
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={e => { e.currentTarget.style.display = 'none'; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
            <IconComponent size={56} className="text-[#2DD4BF] opacity-30" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

        {/* Icon badge */}
        <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/80 backdrop-blur-sm flex items-center justify-center shadow">
          <IconComponent size={20} className="text-[#0D9488]" />
        </div>

        {/* "Browse all" badge */}
        <span
          className="absolute top-3 right-3 text-[11px] font-bold text-white bg-[#0D9488]/80 backdrop-blur-sm px-3 py-1 rounded-full group-hover:bg-[#0D9488] transition-colors"
        >
          Browse all
        </span>

        {/* Title overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <h2 className="font-extrabold text-white text-base leading-tight drop-shadow">
            {category.name}
          </h2>
          <p className="text-xs text-white/80 mt-0.5">{category.productCount} products</p>
        </div>
      </Link>

      {/* ── Description + toggle ── */}
      <div className="px-4 pt-3 pb-2">
        {category.description && (
          <p className="text-xs text-slate-500 leading-relaxed mb-3">{category.description}</p>
        )}

        {/* Subcategory toggle button */}
        {category.subcategories && category.subcategories.length > 0 && (
          <button
            onClick={() => setExpanded(v => !v)}
            className="w-full flex items-center justify-between text-xs font-semibold text-[#0D9488] hover:text-[#0F766E] transition-colors py-1 cursor-pointer"
          >
            <span>{category.subcategories.length} Sub-categories</span>
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown size={15} />
            </motion.span>
          </button>
        )}
      </div>

      {/* ── Subcategory grid (expandable) ── */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="subs"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 grid grid-cols-2 gap-2">
              {category.subcategories.map(sub => (
                <SubCategoryBadge key={sub.id} sub={sub} catSlug={category.slug} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────
export default function CategoriesPage() {
  const [categories, setCategories] = useState(staticCategories);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    api.getCategories()
      .then(cats => { if (cats?.length) setCategories(cats); })
      .catch(() => {/* keep static fallback */})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-transition min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionTitle
          title="Browse All Categories"
          subtitle="Click any category to expand its sub-categories, or browse all products in a category at once."
        />

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="glass-card h-64 animate-pulse bg-slate-100/60 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <CategorySection key={cat.id} category={cat} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
