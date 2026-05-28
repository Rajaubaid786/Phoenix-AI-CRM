import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';

const PIE_COLORS = ['#f97316', '#60a5fa', '#4ade80', '#facc15', '#f87171', '#a78bfa'];

export default function Overview({ bookings }) {
  const stats = useMemo(() => {
    const active = bookings.filter(b => b.status === 'BOOKING_CREATED').length;
    const cancelled = bookings.filter(b => b.status === 'Cancelled').length;
    const rescheduled = bookings.filter(b => b.status === 'BOOKING_RESCHEDULED' || b.status === 'Rescheduled').length;
    const uniqueClients = new Set(bookings.map(b => b.email || b.name)).size;

    return [
      { label: 'Total Bookings', value: bookings.length, icon: '📅', bg: 'bg-primary/10 text-primary' },
      { label: 'Active Bookings', value: active, icon: '✅', bg: 'bg-green-400/10 text-green-400' },
      { label: 'Cancelled', value: cancelled, icon: '❌', bg: 'bg-red-400/10 text-red-400' },
      { label: 'Rescheduled', value: rescheduled, icon: '🔄', bg: 'bg-yellow-400/10 text-yellow-400' },
      { label: 'Unique Clients', value: uniqueClients, icon: '👥', bg: 'bg-blue-400/10 text-blue-400' },
    ];
  }, [bookings]);

  const lineData = useMemo(() => {
    const counts = {};
    bookings.forEach(b => {
      if (b.date) {
        counts[b.date] = (counts[b.date] || 0) + 1;
      }
    });
    return Object.keys(counts).map(date => ({ date, count: counts[date] })).reverse();
  }, [bookings]);

  const pieData = useMemo(() => {
    const counts = {};
    bookings.forEach(b => {
      const s = b.service || 'Unknown';
      counts[s] = (counts[s] || 0) + 1;
    });
    return Object.keys(counts).map(name => ({ name, value: counts[name] }));
  }, [bookings]);

  const recentBookings = [...bookings].reverse().slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {stats.map((s, i) => (
          <StatCard key={i} index={i} label={s.label} value={s.value} icon={s.icon} iconBg={s.bg} />
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.2 }}
          className="bg-card border border-white/5 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold mb-6">Booking Trend</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="date" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111111', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#f97316' }}
                />
                <Line type="monotone" dataKey="count" stroke="#f97316" strokeWidth={3} dot={{ r: 4, fill: '#f97316', strokeWidth: 0 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.3 }}
          className="bg-card border border-white/5 rounded-2xl p-5"
        >
          <h3 className="text-lg font-semibold mb-6">Service Breakdown</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="45%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#111111', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#888888' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Recent Bookings Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.4 }}
        className="bg-card border border-white/5 rounded-2xl overflow-hidden"
      >
        <div className="p-5 border-b border-white/5">
          <h3 className="text-lg font-semibold">Recent Bookings</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-soft text-subtext">
              <tr>
                <th className="px-5 py-3 font-medium">Client</th>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Date & Time</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentBookings.map((b, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-medium text-text">{b.name || 'Unknown'}</div>
                    <div className="text-xs text-subtext">{b.email}</div>
                  </td>
                  <td className="px-5 py-4 text-text">{b.service}</td>
                  <td className="px-5 py-4">
                    <div className="text-text">{b.date}</div>
                    <div className="text-xs text-subtext">{b.time}</div>
                  </td>
                  <td className="px-5 py-4">
                    <Badge status={b.status} />
                  </td>
                </tr>
              ))}
              {recentBookings.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-5 py-8 text-center text-subtext">No recent bookings found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}