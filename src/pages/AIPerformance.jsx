import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AIPerformance({ bookings }) {
  const activeBookings = bookings.filter(b => b.status === 'BOOKING_CREATED').length;

  const metrics = [
    { emoji: '📞', value: '247', label: 'Calls Handled' },
    { emoji: '📅', value: activeBookings.toString(), label: 'Bookings Made' },
    { emoji: '⚡', value: '1.8s', label: 'Avg Response' },
    { emoji: '🎯', value: '94%', label: 'Success Rate' },
    { emoji: '⭐', value: '4.8', label: 'Satisfaction' },
    { emoji: '🔁', value: '38%', label: 'Repeat Callers' },
  ];

  const callVolumeData = [
    { day: 'Mon', calls: 32 },
    { day: 'Tue', calls: 41 },
    { day: 'Wed', calls: 28 },
    { day: 'Thu', calls: 55 },
    { day: 'Fri', calls: 47 },
    { day: 'Sat', calls: 38 },
    { day: 'Sun', calls: 6 },
  ];

  const progressBars = [
    { label: 'Booking Conversion', percent: 78, color: 'bg-primary', text: '78%' },
    { label: 'Call Resolution', percent: 94, color: 'bg-green-400', text: '94%' },
    { label: 'Avg Call Duration', percent: 60, color: 'bg-blue-400', text: '2.4 min' },
    { label: 'No-Show Rate', percent: 12, color: 'bg-red-400', text: '12%' },
    { label: 'Rescheduling Rate', percent: 23, color: 'bg-yellow-400', text: '23%' },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {metrics.map((m, i) => (
          <motion.div 
            key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: i * 0.05 }}
            className="bg-soft border border-white/5 rounded-2xl p-4 text-center flex flex-col items-center justify-center"
          >
            <span className="text-2xl mb-2">{m.emoji}</span>
            <span className="text-3xl font-bold text-primary mb-1">{m.value}</span>
            <span className="text-xs text-subtext uppercase tracking-wider font-medium">{m.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Call Volume Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.3 }}
          className="bg-card border border-white/5 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold mb-6">Call Volume (Last 7 Days)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={callVolumeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="day" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#111111', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }} itemStyle={{ color: '#f97316' }} />
                <Bar dataKey="calls" fill="#f97316" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Performance Progress */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.4 }}
          className="bg-card border border-white/5 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold mb-6">AI Agent Metrics</h3>
          <div className="space-y-6">
            {progressBars.map((p, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-text font-medium">{p.label}</span>
                  <span className="text-subtext">{p.text}</span>
                </div>
                <div className="w-full bg-soft rounded-full h-2.5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} animate={{ width: `${p.percent}%` }} transition={{ duration: 0.8, delay: 0.5 + (i * 0.1) }}
                    className={`${p.color} h-full rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}