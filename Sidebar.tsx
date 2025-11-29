import React from 'react';
import { 
  LayoutDashboard, 
  BrainCircuit, 
  History, 
  Settings, 
  DatabaseZap,
  Menu,
  X
} from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, isMobileOpen, setIsMobileOpen }) => {
  const navItems = [
    { name: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { name: "analyzer", label: "AI Analyzer", icon: BrainCircuit },
    { name: "history", label: "History", icon: History },
    { name: "settings", label: "Settings", icon: Settings },
  ] as const;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <h1 className="text-xl font-bold mb-1 text-purple-400 flex items-center gap-2">
          <DatabaseZap size={24} />
          AI Analyst
        </h1>
        <p className="text-xs text-gray-500 ml-8">Trading Intelligence</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => {
              setView(item.name);
              setIsMobileOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              currentView === item.name
                ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg shadow-purple-900/20 font-medium"
                : "text-gray-400 hover:bg-[#1c1c2e] hover:text-white"
            }`}
          >
            <item.icon 
              size={20} 
              className={currentView === item.name ? "text-white" : "text-gray-500 group-hover:text-white"} 
            />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6">
        <div className="bg-[#141425] rounded-xl p-4 border border-[#2d2d44]">
          <p className="text-xs text-gray-400 mb-2">Model Version</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs font-mono text-purple-300">Gemini 3.0 Pro</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 bg-[#0f0f1f] border-r border-[#1f1f35] flex-shrink-0 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      {/* Mobile Header & Sidebar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-[#0f0f1f] border-b border-[#1f1f35] flex items-center justify-between px-4 z-40">
        <div className="flex items-center gap-2 text-purple-400 font-bold">
          <DatabaseZap size={20} />
          AI Analyst
        </div>
        <button 
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 text-gray-300 hover:bg-[#1c1c2e] rounded-lg"
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-black/50 backdrop-blur-sm pt-16">
          <div className="bg-[#0f0f1f] w-64 h-full shadow-2xl border-r border-[#1f1f35]">
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
};