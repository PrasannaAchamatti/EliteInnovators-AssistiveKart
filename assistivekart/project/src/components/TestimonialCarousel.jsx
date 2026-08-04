import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function TestimonialCarousel({ testimonials }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const go = (dir) => {
    setDirection(dir);
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);
  };

  const testimonial = testimonials[index];

  return (
    <div className="max-w-3xl mx-auto relative">
      <div className="relative overflow-hidden min-h-[280px] sm:min-h-[240px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 40 }}
            transition={{ duration: 0.4 }}
            className="glass-card p-8 sm:p-10 relative"
          >
            <Quote size={36} className="text-[#2DD4BF]/20 absolute top-6 right-6" />
            <div className="flex items-center gap-0.5 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < testimonial.rating ? 'text-amber-400' : 'text-gray-200'}
                  fill={i < testimonial.rating ? 'currentColor' : 'none'}
                />
              ))}
            </div>
            <p className="text-[#0F172A] leading-relaxed mb-6 text-sm sm:text-base italic">
              "{testimonial.text}"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#2DD4BF] to-[#0D9488] flex items-center justify-center text-white font-semibold text-sm shrink-0">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-[#0F172A] text-sm">{testimonial.name}</p>
                <p className="text-xs text-[#64748B]">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => go(-1)}
          className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-white/60 shadow-sm flex items-center justify-center text-slate-600 hover:text-[#0D9488] transition-colors cursor-pointer"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={18} />
        </motion.button>

        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === index ? 'w-6 bg-[#0D9488]' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => go(1)}
          className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-white/60 shadow-sm flex items-center justify-center text-slate-600 hover:text-[#0D9488] transition-colors cursor-pointer"
          aria-label="Next testimonial"
        >
          <ChevronRight size={18} />
        </motion.button>
      </div>
    </div>
  );
}
