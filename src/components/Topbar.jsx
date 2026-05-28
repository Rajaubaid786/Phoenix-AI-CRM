import React from 'react';
import { FiMenu, FiRefreshCw } from 'react-icons/fi';

export default function Topbar({ toggleSidebar, activePage, refetch, loading }) {
  const pageTitles = {
    'overview': { title: 'Dashboard', subtitle: 'Overview of your AI receptionist performance' },
    'bookings': { title: 'All Bookings', subtitle: 'Manage and view all client appointments' },
    'analytics': { title: 'Analytics', subtitle: 'Deep dive into booking metrics and trends' },
    'ai-performance': { title: 'AI Performance', subtitle: 'Real-time metrics of your AI agent' },
    'activity-log': { title: 'Activity Log', subtitle: 'Chronological timeline of all events' }
  };

  const current = pageTitles[activePage];

  return (
    <header className="sticky top-0 z-30 bg-bg/80 backdrop-blur-md border-b border-white/5 px-4 sm:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 -ml-2 text-subtext hover:text-text rounded-lg hover:bg-soft transition"
        >
          <FiMenu size={24} />
        </button>
        <div>
          <h2 className="text-xl font-semibold text-text">{current.title}</h2>
          <p className="text-xs sm:text-sm text-subtext hidden sm:block">{current.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <button 
          onClick={refetch}
          disabled={loading}
          className="flex items-center gap-2 bg-soft hover:bg-white/[0.04] border border-white/5 text-subtext hover:text-text px-3 py-2 rounded-xl transition text-sm font-medium disabled:opacity-50"
        >
          <FiRefreshCw className={loading ? 'animate-spin' : ''} />
          <span className="hidden sm:inline">{loading ? 'Syncing...' : 'Sync'}</span>
        </button>
        
        <div className="flex items-center gap-2 bg-green-400/10 border border-green-400/20 px-3 py-2 rounded-full">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-xs font-medium text-green-400">Live</span>
        </div>
      </div>
    </header>
  );
}