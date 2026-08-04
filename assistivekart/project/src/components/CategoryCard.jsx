import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

export default function CategoryCard({ category, index = 0 }) {
  const IconComponent = Icons[category.icon] || Icons.Package;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link to={`/products?category=${category.slug}`}>
        <motion.div
          whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(45, 212, 191, 0.15)' }}
          transition={{ duration: 0.3 }}
          className="glass-card overflow-hidden group cursor-pointer"
        >
          {/* Image */}
          <div className="relative overflow-hidden h-40 bg-gradient-to-b from-[#F0FDFA] to-[#CCFBF1]">
            {category.image ? (
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                onError={e => { e.currentTarget.style.display = 'none'; }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <IconComponent size={48} className="text-[#2DD4BF] opacity-40" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/70 backdrop-blur-sm flex items-center justify-center shadow-sm">
              <IconComponent size={20} className="text-[#2DD4BF]" />
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="font-semibold text-[#0F172A] text-sm mb-1 group-hover:text-[#0D9488] transition-colors">
              {category.name}
            </h3>
            {category.description && (
              <p className="text-xs text-[#64748B] line-clamp-2 mb-1.5 leading-snug">
                {category.description}
              </p>
            )}
            <p className="text-xs font-semibold text-[#0D9488]">{category.productCount} Products</p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
