import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  PersonStanding, Eye, Ear, Hand, Dumbbell, Shield,
  ShowerHead, BedDouble, Baby, Cpu, Activity, Sofa,
} from 'lucide-react';
import SectionTitle from './SectionTitle';

// slugs match LOWER(REPLACE(category_name,' ','-')) from the e_commerce DB
const needs = [
  {
    icon: PersonStanding,
    title: 'Mobility Aids',
    description: 'Wheelchairs, walkers, crutches and rollators',
    query: 'mobility-aids',
  },
  {
    icon: Eye,
    title: 'Vision Assistance',
    description: 'Magnifiers, braille tools and talking watches',
    query: 'vision-assistance',
  },
  {
    icon: Ear,
    title: 'Hearing Assistance',
    description: 'Hearing aids, amplifiers and ear protection',
    query: 'hearing-assistance',
  },
  {
    icon: Hand,
    title: 'Daily Living Aids',
    description: 'Adaptive cutlery, reachers and dressing aids',
    query: 'daily-living-aids',
  },
  {
    icon: Dumbbell,
    title: 'Exercise & Rehab',
    description: 'Therapy bands, pedal exercisers and balance boards',
    query: 'exercise-and-rehabilitation',
  },
  {
    icon: Shield,
    title: 'Prosthetics & Orthotics',
    description: 'Artificial limbs, braces and orthopedic supports',
    query: 'prosthetics-and-orthotics',
  },
  {
    icon: ShowerHead,
    title: 'Bathroom Safety',
    description: 'Shower chairs, grab bars and non-slip mats',
    query: 'bathroom-safty',
  },
  {
    icon: BedDouble,
    title: 'Bedroom & Patient Care',
    description: 'Hospital beds, bed rails and patient lifts',
    query: 'bedroom-and-patient-care',
  },
  {
    icon: Sofa,
    title: 'Cushions & Comforts',
    description: 'Wheelchair cushions, seat cushions and lumbar supports',
    query: 'cushions-and-comforts',
  },
  {
    icon: Cpu,
    title: 'Smart Assistive Devices',
    description: 'GPS trackers, SOS pendants and voice assistants',
    query: 'smart-assistive-devices',
  },
  {
    icon: Baby,
    title: 'Kids Assistive Products',
    description: 'Pediatric wheelchairs, kids walkers and therapy toys',
    query: 'kids-assistive-products',
  },
  {
    icon: Activity,
    title: 'Medical Supplies',
    description: 'BP monitors, glucometers and first aid kits',
    query: 'medical-supplies',
  },
];

export default function ShopByNeed() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Shop by Need"
          subtitle="Find the right assistive solution for your specific situation"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {needs.map((need, i) => (
            <motion.div
              key={need.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <Link to={`/products?category=${need.query}`}>
                <motion.div
                  whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(20,184,166,0.15)' }}
                  className="glass-card p-5 flex items-start gap-4 h-full border border-white/60 cursor-pointer group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#0D9488]/10 flex items-center justify-center shrink-0 group-hover:bg-[#0D9488]/20 transition-colors">
                    <need.icon size={20} className="text-[#0D9488]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm mb-1 group-hover:text-[#0D9488] transition-colors">
                      {need.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {need.description}
                    </p>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
