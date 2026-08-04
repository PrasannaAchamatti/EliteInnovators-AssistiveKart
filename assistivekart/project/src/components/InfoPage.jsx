import { motion } from 'framer-motion';

export default function InfoPage({ title, intro, sections }) {
  return (
    <div className="page-transition min-h-screen py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-8 sm:p-12"
        >
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4 tracking-tight">
            {title}
          </h1>
          {intro && (
            <p className="text-slate-500 leading-relaxed mb-8">{intro}</p>
          )}
          <div className="space-y-6">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-bold text-slate-900 text-base mb-2">
                  {section.heading}
                </h2>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
