import { motion } from 'framer-motion';
import { BadgeCheck, Truck, RefreshCcw, ShieldCheck } from 'lucide-react';

const badges = [
  {
    icon: BadgeCheck,
    title: 'Certified Medical Products',
    description: 'Meets international healthcare standards',
  },
  {
    icon: Truck,
    title: 'Free Shipping Above ₹999',
    description: 'Fast, careful doorstep delivery',
  },
  {
    icon: RefreshCcw,
    title: 'Easy Returns',
    description: 'Hassle-free 30-day return policy',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payments',
    description: '100% encrypted, safe checkout',
  },
];

export default function TrustBadges() {
  return (
    <section className="relative py-6 lg:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -5, boxShadow: '0 16px 32px rgba(20, 184, 166, 0.15)' }}
              className="glass-card p-4 sm:p-5 flex items-center gap-3 sm:gap-4 border border-white/60 cursor-default"
            >
              <motion.div
                whileHover={{ rotate: 8, scale: 1.08 }}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#0D9488]/10 flex items-center justify-center shrink-0"
              >
                <badge.icon size={22} className="text-[#0D9488]" />
              </motion.div>
              <div className="min-w-0">
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm leading-snug">
                  {badge.title}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-snug hidden sm:block">
                  {badge.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
