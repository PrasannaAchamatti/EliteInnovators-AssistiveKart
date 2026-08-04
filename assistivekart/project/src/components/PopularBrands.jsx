import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';

const brands = ['Karma', 'Vissco', 'Tynor', 'Omron', 'Philips', 'Flamingo'];

export default function PopularBrands() {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Popular Brands"
          subtitle="Trusted manufacturers we proudly stock"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {brands.map((brand, i) => (
            <motion.div
              key={brand}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ y: -4, scale: 1.03 }}
              className="glass-card h-24 flex items-center justify-center border border-white/60 cursor-default group"
            >
              <span className="text-lg sm:text-xl font-black tracking-tight text-slate-300 grayscale group-hover:text-[#0D9488] group-hover:grayscale-0 transition-all duration-300">
                {brand}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
