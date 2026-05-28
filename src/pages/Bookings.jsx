import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import Badge from '../components/Badge';

export default function Bookings({ bookings }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

  const tabs = ['All', 'Created', 'Rescheduled', 'Cancelled'];

  const filteredBookings = useMemo(() => {
    return bookings.filter(b => {
      const matchesSearch = (b.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
                            (b.email?.toLowerCase() || '').includes(searchTerm.toLowerCase());
      
      let matchesFilter = true;
      if (filter === 'Created') matchesFilter = b.status === 'BOOKING_CREATED';
      if (filter === 'Rescheduled') matchesFilter = b.status === 'BOOKING_RESCHEDULED' || b.status === 'Rescheduled';
      if (filter === 'Cancelled') matchesFilter = b.status === 'Cancelled';

      return matchesSearch && matchesFilter;
    }).reverse(); // Newest first
  }, [bookings, searchTerm, filter]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === tab 
                  ? 'bg-primary text-white' 
                  : 'bg-soft text-subtext hover:text-text hover:bg-white/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-72">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-subtext" />
          <input 
            type="text" 
            placeholder="Search name or email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-soft border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm text-text outline-none focus:border-primary/40 transition-colors"
          />
        </div>
      </div>

      <p className="text-sm text-subtext">{filteredBookings.length} bookings found</p>

      {/* Table */}
      <div className="bg-card border border-white/5 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-soft text-subtext sticky top-0 z-10">
              <tr>
                <th className="px-5 py-4 font-medium">Client</th>
                <th className="px-5 py-4 font-medium">Contact</th>
                <th className="px-5 py-4 font-medium">Service</th>
                <th className="px-5 py-4 font-medium">Date & Time</th>
                <th className="px-5 py-4 font-medium">Booked On</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredBookings.map((b, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-semibold text-text">{b.name || 'Unknown'}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-subtext">{b.email || '-'}</div>
                    <div className="text-xs text-subtext mt-0.5">{b.phone || '-'}</div>
                  </td>
                  <td className="px-5 py-4 text-text">{b.service || '-'}</td>
                  <td className="px-5 py-4">
                    <div className="text-text">{b.date || '-'}</div>
                    <div className="text-xs text-subtext mt-0.5">{b.time || '-'}</div>
                  </td>
                  <td className="px-5 py-4 text-xs text-subtext">{b.createdAt || '-'}</td>
                  <td className="px-5 py-4">
                    <Badge status={b.status} />
                  </td>
                </tr>
              ))}
              {filteredBookings.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-12 text-center text-subtext">
                    No bookings match your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}