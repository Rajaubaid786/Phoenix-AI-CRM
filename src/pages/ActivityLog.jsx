import React from 'react';
import { motion } from 'framer-motion';

export default function ActivityLog({ bookings }) {
  const timeline = [...bookings].reverse();

  const getStatusConfig = (status) => {
    if (status === 'BOOKING_CREATED') return { color: 'bg-green-400', label: 'Created' };
    if (status === 'BOOKING_RESCHEDULED' || status === 'Rescheduled') return { color: 'bg-yellow-400', label: 'Rescheduled' };
    if (status === 'Cancelled') return { color: 'bg-red-400', label: 'Cancelled' };
    return { color: 'bg-subtext', label: status || 'Unknown' };
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
      className="bg-card border border-white/5 rounded-2xl p-6 max-w-3xl"
    >
      <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
        {timeline.map((b, i) => {
          const config = getStatusConfig(b.status);
          return (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Icon */}
              <div className={`flex items-center justify-center w-4 h-4 rounded-full border-4 border-card ${config.color} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_4px_#111111] z-10 ml-0 md:ml-auto md:mr-auto`} />
              
              {/* Content */}
              <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] bg-soft border border-white/5 p-4 rounded-xl hover:border-white/10 transition-colors ml-4 md:ml-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-text text-sm">{b.name || 'Unknown Client'}</h4>
                  <span className={`text-[10px] uppercase tracking-wider font-bold ${config.color.replace('bg-', 'text-')}`}>
                    {config.label}
                  </span>
                </div>
                <p className="text-sm text-text mb-2">{b.service || 'General Inquiry'} · {b.date} at {b.time}</p>
                <p className="text-xs text-subtext">Booked on {b.createdAt}</p>
              </div>
            </motion.div>
          );
        })}
        {timeline.length === 0 && (
          <p className="text-center text-subtext py-8">No activity recorded yet.</p>
        )}
      </div>
    </motion.div>
  );
}