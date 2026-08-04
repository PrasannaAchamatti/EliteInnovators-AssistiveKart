import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, Check } from 'lucide-react';
import Button from '../components/Button';
import SectionTitle from '../components/SectionTitle';
import { api } from '../services/api';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.submitContact(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      console.log('Contact submit fallback:', err);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-transition min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionTitle
          title="Get in Touch"
          subtitle="Have questions about our assistive products or need personalized recommendations? Our compassionate team is here to help."
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Details Cards */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-6 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2DD4BF]/10 flex items-center justify-center text-[#2DD4BF] shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="font-bold text-[#0F172A] text-base mb-1">Our Headquarters</h4>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  123 Accessibility Way, Suite 400<br />
                  Health & Care District, CA 90210
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2DD4BF]/10 flex items-center justify-center text-[#2DD4BF] shrink-0">
                <Phone size={22} />
              </div>
              <div>
                <h4 className="font-bold text-[#0F172A] text-base mb-1">Phone Support</h4>
                <p className="text-sm text-[#64748B] mb-1">Toll-Free: +1 (800) 555-CARE</p>
                <p className="text-xs text-[#94A3B8]">Mon–Fri from 8:00 AM to 8:00 PM EST</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2DD4BF]/10 flex items-center justify-center text-[#2DD4BF] shrink-0">
                <Mail size={22} />
              </div>
              <div>
                <h4 className="font-bold text-[#0F172A] text-base mb-1">Email Care Team</h4>
                <p className="text-sm text-[#64748B] mb-1">support@assistivekart.com</p>
                <p className="text-xs text-[#94A3B8]">We reply within 24 business hours</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#2DD4BF]/10 flex items-center justify-center text-[#2DD4BF] shrink-0">
                <Clock size={22} />
              </div>
              <div>
                <h4 className="font-bold text-[#0F172A] text-base mb-1">Working Hours</h4>
                <p className="text-sm text-[#64748B]">Monday – Saturday: 9:00 AM – 7:00 PM</p>
                <p className="text-sm text-[#64748B]">Sunday: Closed for rest</p>
              </div>
            </motion.div>
          </div>

          {/* Contact Form & Map */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <h3 className="text-2xl font-bold text-[#0F172A] mb-6">Send Us a Message</h3>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-6 rounded-2xl text-center">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Check size={24} />
                  </div>
                  <h4 className="font-bold text-lg mb-1">Thank You!</h4>
                  <p className="text-sm">Your message has been received. Our team will reach out to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] uppercase mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/40 text-sm text-[#0F172A] outline-none focus:ring-2 focus:ring-[#2DD4BF]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] uppercase mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/40 text-sm text-[#0F172A] outline-none focus:ring-2 focus:ring-[#2DD4BF]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] uppercase mb-1">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/40 text-sm text-[#0F172A] outline-none focus:ring-2 focus:ring-[#2DD4BF]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] uppercase mb-1">Subject</label>
                      <input
                        type="text"
                        required
                        placeholder="Inquiry about Wheelchairs"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/40 text-sm text-[#0F172A] outline-none focus:ring-2 focus:ring-[#2DD4BF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F172A] uppercase mb-1">Message</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="How can we assist you today?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/60 border border-white/40 text-sm text-[#0F172A] outline-none focus:ring-2 focus:ring-[#2DD4BF] resize-none"
                    ></textarea>
                  </div>

                  <Button variant="primary" size="lg" icon={Send} type="submit" className="w-full">
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>

            {/* Embedded map placeholder */}
            <div className="glass-card p-2 h-64 overflow-hidden rounded-[24px]">
              <div className="w-full h-full rounded-[18px] bg-gradient-to-br from-[#CCFBF1] to-[#99F6E4] flex flex-col items-center justify-center p-6 text-center">
                <MapPin size={36} className="text-[#0D9488] mb-2" />
                <h4 className="font-bold text-[#0F172A]">AssistiveKart Experience Center</h4>
                <p className="text-xs text-[#64748B]">123 Accessibility Way, Health & Care District, CA 90210</p>
                <span className="mt-3 text-[10px] uppercase font-semibold tracking-wider text-[#0D9488] bg-white/70 px-3 py-1 rounded-full">
                  Interactive Map Placeholder
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
