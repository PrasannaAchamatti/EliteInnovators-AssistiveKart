import { motion } from 'framer-motion';

export default function FeatureCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="glass-card p-8 text-center group"
    >
      <div className="w-16 h-16 rounded-2xl bg-[#2DD4BF]/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-[#2DD4BF]/20 transition-colors duration-300">
        <Icon size={28} className="text-[#2DD4BF]" />
      </div>
      <h3 className="font-semibold text-[#0F172A] text-lg mb-2">{title}</h3>
      <p className="text-[#64748B] text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}
