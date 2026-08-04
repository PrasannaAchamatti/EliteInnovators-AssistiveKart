import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Accessibility, Plus, Minus, Contrast, Moon, Sun,
  Mic, Keyboard, X, RotateCcw
} from 'lucide-react';

const MIN_FONT = 14;
const MAX_FONT = 22;
const DEFAULT_FONT = 16;

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [fontSize, setFontSize] = useState(DEFAULT_FONT);
  const [highContrast, setHighContrast] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [keyboardNav, setKeyboardNav] = useState(false);
  const [listening, setListening] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  useEffect(() => {
    document.body.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  useEffect(() => {
    document.body.classList.toggle('keyboard-nav', keyboardNav);
  }, [keyboardNav]);

  useEffect(() => {
    const handleClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleVoiceSearch = () => {
    setListening(true);
    setTimeout(() => setListening(false), 2500);
  };

  const resetAll = () => {
    setFontSize(DEFAULT_FONT);
    setHighContrast(false);
    setDarkMode(false);
    setKeyboardNav(false);
  };

  const toggleRow = [
    {
      label: 'High Contrast Mode',
      icon: Contrast,
      active: highContrast,
      onClick: () => setHighContrast((v) => !v),
    },
    {
      label: darkMode ? 'Dark Mode: On' : 'Dark Mode',
      icon: darkMode ? Sun : Moon,
      active: darkMode,
      onClick: () => setDarkMode((v) => !v),
    },
    {
      label: 'Keyboard Navigation',
      icon: Keyboard,
      active: keyboardNav,
      onClick: () => setKeyboardNav((v) => !v),
    },
  ];

  return (
    <div ref={panelRef} className="fixed bottom-6 left-6 z-[60]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="glass-card-strong absolute bottom-16 left-0 w-72 p-5 shadow-2xl border border-white/60"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Accessibility size={17} className="text-[#0D9488]" />
                Accessibility
              </h3>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close accessibility panel"
              >
                <X size={15} />
              </button>
            </div>

            {/* Font Size */}
            <div className="mb-4">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-2">
                Font Size
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFontSize((s) => Math.max(MIN_FONT, s - 1))}
                  disabled={fontSize <= MIN_FONT}
                  className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-teal-50 hover:text-[#0D9488] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Decrease font size"
                >
                  <Minus size={15} />
                </button>
                <div className="flex-1 text-center text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl py-2">
                  {fontSize}px
                </div>
                <button
                  onClick={() => setFontSize((s) => Math.min(MAX_FONT, s + 1))}
                  disabled={fontSize >= MAX_FONT}
                  className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-teal-50 hover:text-[#0D9488] transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  aria-label="Increase font size"
                >
                  <Plus size={15} />
                </button>
              </div>
            </div>

            {/* Toggles */}
            <div className="space-y-2 mb-4">
              {toggleRow.map(({ label, icon: Icon, active, onClick }) => (
                <button
                  key={label}
                  onClick={onClick}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0D9488] text-white'
                      : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-teal-50 hover:text-[#0D9488]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon size={15} />
                    {label}
                  </span>
                  <span
                    className={`w-8 h-4.5 rounded-full relative transition-colors ${
                      active ? 'bg-white/30' : 'bg-slate-300'
                    }`}
                    style={{ height: '18px' }}
                  >
                    <span
                      className={`absolute top-0.5 w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                        active ? 'translate-x-4' : 'translate-x-0.5'
                      }`}
                    />
                  </span>
                </button>
              ))}

              {/* Voice Search (UI only) */}
              <button
                onClick={handleVoiceSearch}
                className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  listening
                    ? 'bg-red-50 text-red-600 border border-red-200'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-teal-50 hover:text-[#0D9488]'
                }`}
              >
                <motion.span
                  animate={listening ? { scale: [1, 1.25, 1] } : {}}
                  transition={{ duration: 0.8, repeat: listening ? Infinity : 0 }}
                  className="flex"
                >
                  <Mic size={15} />
                </motion.span>
                {listening ? 'Listening...' : 'Voice Search'}
              </button>
            </div>

            <button
              onClick={resetAll}
              className="w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-700 transition-colors py-1 cursor-pointer"
            >
              <RotateCcw size={13} />
              Reset to Default
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-[#0D9488] hover:bg-[#0F766E] text-white flex items-center justify-center shadow-xl shadow-teal-500/30 cursor-pointer border-2 border-white/40"
        aria-label="Open accessibility options"
      >
        <Accessibility size={24} />
      </motion.button>
    </div>
  );
}
