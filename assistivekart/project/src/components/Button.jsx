import { motion } from 'framer-motion';

function createRipple(event) {
  const button = event.currentTarget;
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement('span');
  ripple.className = 'ripple-effect';
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
  button.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  onClick,
  ...props
}) {
  const baseStyles = 'relative overflow-hidden inline-flex items-center justify-center gap-2.5 font-semibold rounded-2xl transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 shrink-0';

  const variants = {
    primary: 'bg-gradient-to-r from-teal-400 to-teal-500 text-white hover:from-teal-500 hover:to-teal-600 shadow-md shadow-teal-400/25 hover:shadow-lg hover:shadow-teal-400/35 border border-teal-300/30',
    secondary: 'bg-white/80 backdrop-blur-xl text-slate-800 border border-white/60 hover:bg-white hover:border-slate-200 shadow-sm hover:shadow-md',
    outline: 'bg-transparent text-teal-500 border-2 border-teal-400/80 hover:bg-teal-50 hover:border-teal-500',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100/70 hover:text-slate-900',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200/60 shadow-sm',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs font-semibold tracking-wide',
    md: 'px-6 py-3 text-sm font-semibold tracking-wide',
    lg: 'px-8 py-4 text-base font-semibold tracking-wide',
  };

  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={(e) => {
        createRipple(e);
        onClick?.(e);
      }}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={iconSize} className="shrink-0" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon size={iconSize} className="shrink-0" />}
    </motion.button>
  );
}
