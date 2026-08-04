import { motion } from 'framer-motion';
import { Heart, ShieldCheck, Award, Users, Target, Eye, Sparkles } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "We design and select every product with empathy, understanding that true care starts with deep respect for every individual's needs."
    },
    {
      icon: ShieldCheck,
      title: "Uncompromising Safety",
      description: "All products undergo rigorous quality testing and medical standards certification to guarantee complete safety and durability."
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Inspired by modern ergonomics and Apple-grade craftsmanship, our equipment seamlessly combines function with aesthetics."
    },
    {
      icon: Users,
      title: "Inclusive Design",
      description: "We build intuitive solutions designed for users of all ages, physical abilities, and cognitive levels."
    }
  ];

  return (
    <div className="page-transition min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionTitle
          title="About AssistiveKart"
          subtitle="Empowering independence and enhancing life quality through thoughtful assistive care."
        />

        {/* Hero Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-[#2DD4BF]/10 text-[#2DD4BF] text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <Sparkles size={14} /> Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0F172A] mb-6 leading-tight">
              Redefining Assistive Equipment for Modern Living
            </h2>
            <p className="text-[#64748B] leading-relaxed mb-4 text-base">
              AssistiveKart was born out of a simple yet profound vision: to ensure that assistive tools and mobility aids are not just functional, but dignified, comfortable, and beautifully designed.
            </p>
            <p className="text-[#64748B] leading-relaxed mb-6 text-base">
              We believe that accessibility should never mean sacrificing quality or style. From ergonomic wheelchairs to smart monitoring devices, our platform brings together top-tier medical engineering and compassionate customer care.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="glass-card p-4 overflow-hidden rounded-[32px] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80"
                alt="Healthcare and mobility support"
                className="w-full h-80 sm:h-96 object-cover rounded-[24px]"
              />
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <motion.div
            whileHover={{ y: -4 }}
            className="glass-card p-8 text-left"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#2DD4BF]/10 flex items-center justify-center text-[#2DD4BF] mb-6">
              <Target size={28} />
            </div>
            <h3 className="text-2xl font-bold text-[#0F172A] mb-4">Our Mission</h3>
            <p className="text-[#64748B] leading-relaxed">
              To empower individuals of all abilities to live confident, independent, and joyful lives by delivering state-of-the-art assistive technologies directly to their homes with ease and warmth.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="glass-card p-8 text-left"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#2DD4BF]/10 flex items-center justify-center text-[#2DD4BF] mb-6">
              <Eye size={28} />
            </div>
            <h3 className="text-2xl font-bold text-[#0F172A] mb-4">Our Vision</h3>
            <p className="text-[#64748B] leading-relaxed">
              To create a world where mobility barriers cease to exist, and where healthcare equipment is celebrated for its elegance, accessibility, and positive impact on daily human experience.
            </p>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="mb-20">
          <SectionTitle
            title="What Drives Us"
            subtitle="The foundational principles behind every product we offer."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#2DD4BF]/10 text-[#2DD4BF] flex items-center justify-center mx-auto mb-4">
                  <val.icon size={26} />
                </div>
                <h4 className="font-bold text-[#0F172A] text-lg mb-2">{val.title}</h4>
                <p className="text-xs text-[#64748B] leading-relaxed">{val.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
