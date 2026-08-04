import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Accessibility, Mail, Phone, MapPin, ArrowUp,
  Globe, Share2, MessageCircle, Send
} from 'lucide-react';
import categories from '../data/categories';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative mt-24">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#F0FDFA]/50 pointer-events-none" />

      <div className="glass-nav border-t border-white/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2DD4BF] to-[#0D9488] flex items-center justify-center shadow-lg shadow-[#2DD4BF]/25">
                  <Accessibility size={22} className="text-white" />
                </div>
                <span className="text-xl font-bold text-[#0F172A]">
                  Assistive<span className="text-[#2DD4BF]">Kart</span>
                </span>
              </Link>
              <p className="text-[#64748B] text-sm leading-relaxed mb-6">
                Empowering independence through premium assistive care equipment. Quality products for a better quality of life.
              </p>
              <div className="flex items-center gap-3">
                {[Globe, Share2, MessageCircle, Send].map((Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 rounded-xl bg-white/50 backdrop-blur-sm flex items-center justify-center text-[#64748B] hover:text-[#2DD4BF] hover:bg-[#2DD4BF]/10 transition-colors border border-white/30"
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-[#0F172A] mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
              <ul className="space-y-2.5">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'Products', path: '/products' },
                  { name: 'Categories', path: '/categories' },
                  { name: 'About Us', path: '/about' },
                  { name: 'Contact', path: '/contact' },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-[#64748B] hover:text-[#2DD4BF] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-semibold text-[#0F172A] mb-4 text-sm uppercase tracking-wider">Categories</h3>
              <ul className="space-y-2.5">
                {categories.slice(0, 6).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/products?category=${cat.slug}`}
                      className="text-sm text-[#64748B] hover:text-[#2DD4BF] transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Support */}
            <div>
              <h3 className="font-semibold text-[#0F172A] mb-4 text-sm uppercase tracking-wider">Support</h3>
              <ul className="space-y-2.5">
                {[
                  { name: 'FAQs', path: '/faqs' },
                  { name: 'Privacy Policy', path: '/privacy-policy' },
                  { name: 'Terms & Conditions', path: '/terms' },
                  { name: 'Accessibility', path: '/accessibility' },
                  { name: 'Returns & Refunds', path: '/returns-refunds' },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm text-[#64748B] hover:text-[#2DD4BF] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-[#0F172A] mb-4 text-sm uppercase tracking-wider">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#2DD4BF] mt-0.5 shrink-0" />
                  <span className="text-sm text-[#64748B]">123 Accessibility Ave, Health District, CA 90210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-[#2DD4BF] shrink-0" />
                  <span className="text-sm text-[#64748B]">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-[#2DD4BF] shrink-0" />
                  <span className="text-sm text-[#64748B]">support@assistivekart.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#64748B]">
              © {new Date().getFullYear()} AssistiveKart. All rights reserved.
            </p>
            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="w-10 h-10 rounded-xl bg-[#2DD4BF] text-white flex items-center justify-center shadow-lg shadow-[#2DD4BF]/25 cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
