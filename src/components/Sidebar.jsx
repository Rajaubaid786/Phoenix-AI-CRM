import React from 'react';

export default function Sidebar({ activePage, setActivePage, isOpen, setIsOpen }) {
  const navItems = [
    { section: 'Overview', items: [{ id: 'overview', label: 'Dashboard', icon: '📊' }] },
    { section: 'Bookings', items: [
      { id: 'bookings', label: 'All Bookings', icon: '📅' },
      { id: 'analytics', label: 'Analytics', icon: '📈' }
    ]},
    { section: 'AI System', items: [
      { id: 'ai-performance', label: 'AI Performance', icon: '🤖' },
      { id: 'activity-log', label: 'Activity Log', icon: '⚡' }
    ]}
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-screen w-[220px] bg-card border-r border-white/5 z-50 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        
        {/* Logo Area */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔥</span>
            <div>
              <h1 className="font-bold text-text leading-tight">Phoenix AI</h1>
              <p className="text-xs text-subtext">Client Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {navItems.map((group, idx) => (
            <div key={idx}>
              <h2 className="text-[10px] uppercase tracking-wider text-subtext font-semibold mb-2 px-3">
                {group.section}
              </h2>
              <div className="space-y-1">
                {group.items.map(item => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActivePage(item.id);
                        setIsOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl transition-colors text-sm font-medium ${
                        isActive 
                          ? 'bg-primary text-white' 
                          : 'text-subtext hover:bg-white/[0.04] hover:text-text'
                      }`}
                    >
                      <span className="text-lg">{item.icon}</span>
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Status */}
        <div className="p-4 border-t border-white/5 bg-soft/50">
          <div className="flex items-center gap-2 px-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.6)]"></div>
            <span className="text-xs text-subtext font-medium">AI Receptionist Online</span>
          </div>
        </div>
      </aside>
    </>
  );
}