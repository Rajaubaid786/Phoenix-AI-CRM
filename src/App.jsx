import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import LoadingSpinner from './components/LoadingSpinner';
import { useSheetData } from './hooks/useSheetData';

// Pages
import Overview from './pages/Overview';
import Bookings from './pages/Bookings';
import Analytics from './pages/Analytics';
import AIPerformance from './pages/AIPerformance';
import ActivityLog from './pages/ActivityLog';

export default function App() {
  const [activePage, setActivePage] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const { bookings, loading, error, refetch } = useSheetData();

  const renderPage = () => {
    if (loading && bookings.length === 0) return <LoadingSpinner />;
    if (error) return (
      <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-center">
        <p className="font-semibold mb-2">Error loading data</p>
        <p className="text-sm">{error}</p>
        <button onClick={refetch} className="mt-4 bg-red-500 text-white px-4 py-2 rounded-xl text-sm">Try Again</button>
      </div>
    );

    switch (activePage) {
      case 'overview': return <Overview bookings={bookings} />;
      case 'bookings': return <Bookings bookings={bookings} />;
      case 'analytics': return <Analytics bookings={bookings} />;
      case 'ai-performance': return <AIPerformance bookings={bookings} />;
      case 'activity-log': return <ActivityLog bookings={bookings} />;
      default: return <Overview bookings={bookings} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-bg">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
      />
      
      <div className="flex-1 flex flex-col md:ml-[220px] w-full overflow-hidden">
        <Topbar 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
          activePage={activePage}
          refetch={refetch}
          loading={loading}
        />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}