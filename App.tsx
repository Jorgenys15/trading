import React, { useState, useEffect } from 'react';
import { initializeAuth } from './services/firebase';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Analyzer } from './components/Analyzer';
import { HistoryView } from './components/History';
import { Settings } from './components/Settings';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { ViewState } from './types';

export default function App() {
  const [view, setView] = useState<ViewState>('dashboard');
  const [userId, setUserId] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = initializeAuth((user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        setUserId(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0c0c16] flex items-center justify-center">
        <LoadingSpinner text="Initializing secure session..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0c16] text-white flex font-sans">
      <Sidebar 
        currentView={view} 
        setView={setView} 
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
      />

      <main className="flex-1 relative overflow-x-hidden overflow-y-auto h-screen pt-20 md:pt-0">
        <div className="max-w-7xl mx-auto p-6 md:p-10 min-h-full">
          {view === 'dashboard' && <Dashboard setView={setView} />}
          {view === 'analyzer' && <Analyzer userId={userId} />}
          {view === 'history' && <HistoryView userId={userId} />}
          {view === 'settings' && <Settings userId={userId} />}
        </div>
      </main>
    </div>
  );
}