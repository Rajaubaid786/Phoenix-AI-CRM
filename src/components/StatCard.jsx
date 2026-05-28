import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ label, value, icon, iconBg, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      className="bg-card border border-white/5 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden group hover:border-white/10 transition-colors"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-subtext">{label}</h3>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${iconBg}`}>
          {icon}
        </div>
      </div>
      <div>
        <p className="text-3xl font-bold text-text">{value}</p>
      </div>
    </motion.div>
  );
}