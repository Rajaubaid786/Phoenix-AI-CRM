import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function Analytics({ bookings }) {
  const stats = useMemo(() => {
    const total = bookings.length;
    if (total === 0) return { conv: 0, canc: 0, total: 0, active: 0 };
    
    const active = bookings.filter(b => b.status === 'BOOKING_CREATED').length;
    const cancelled = bookings.filter(b => b.status === 'Cancelled').length;
    
    return {
      conv: ((active / total) * 100).toFixed(1),
      canc: ((cancelled / total) * 100).toFixed(1),
      total,
      active
    };
  }, [bookings]);

  const statusData = useMemo(() => {
    const active = bookings.filter(b => b.status === 'BOOKING_CREATED').length;
    const resched = bookings.filter(b => b.status === 'BOOKING_RESCHEDULED' || b.status === 'Rescheduled').length;
    const canc = bookings.filter(b => b.status === 'Cancelled').length;
    return [
      { name: 'Created', count: active, color: '#4ade80' },
      { name: 'Rescheduled', count: resched, color: '#facc15' },
      { name: 'Cancelled', count: canc, color: '#f87171' }
    ];
  }, [bookings]);

  const topServices = useMemo(() => {
    const counts = {};
    bookings.forEach(b => {
      if (b.service) counts[b.service] = (counts[b.service] || 0) + 1;
    });
    const sorted = Object.keys(counts).map(k => ({ name: k, count: counts[k] })).sort((a, b) => b.count - a.count);
    const max = sorted[0]?.count || 1;
    return sorted.map(s => ({ ...s, percent: (s.count / max) * 100 }));
  }, [bookings]);

  const clientFreq = useMemo(() => {
    const counts = {};
    bookings.forEach(b => {
      const name = b.name || 'Unknown';
      const shortName = name.split(' ')[0];
      counts[shortName] = (counts[shortName] || 0) + 1;
    });
    return Object.keys(counts)
      .map(k => ({ name: k, count: counts[k] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // Top 10
  }, [bookings]);

  return (
    <div className="space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Conversion Rate', value: `${stats.conv}%` },
          { label: 'Cancellation Rate', value: `${stats.canc}%` },
          { label: 'Total Events', value: stats.total },
          { label: 'Active Now', value: stats.active }
        ].map((s, i) => (
          <motion.div 
            key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: i * 0.05 }}
            className="bg-card border border-white/5 rounded-2xl p-5"
          >
            <p className="text-sm text-subtext mb-2">{s.label}</p>
            <p className="text-3xl font-bold text-text">{s.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.2 }}
          className="bg-card border border-white/5 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold mb-6">Status Distribution</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#111111', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} maxBarSize={60}>
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Top Services */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.3 }}
          className="bg-card border border-white/5 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold mb-6">Top Services</h3>
          <div className="space-y-5">
            {topServices.map((s, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-text font-medium">{s.name}</span>
                  <span className="text-subtext">{s.count} bookings</span>
                </div>
                <div className="w-full bg-soft rounded-full h-2.5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} animate={{ width: `${s.percent}%` }} transition={{ duration: 0.8, delay: 0.4 }}
                    className="bg-primary h-full rounded-full"
                  />
                </div>
              </div>
            ))}
            {topServices.length === 0 && <p className="text-subtext text-sm">No service data available.</p>}
          </div>
        </motion.div>
      </div>

      {/* Client Frequency */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.4 }}
        className="bg-card border border-white/5 rounded-2xl p-5"
      >
        <h3 className="text-lg font-semibold mb-6">Top Clients (Frequency)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={clientFreq} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#111111', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }} itemStyle={{ color: '#f97316' }} />
              <Bar dataKey="count" fill="#f97316" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
}