import React from 'react';
import { BrainCircuit, History, TrendingUp, Activity } from 'lucide-react';
import { ViewState } from '../types';

interface DashboardProps {
  setView: (view: ViewState) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
  return (
    <div className="animate-fadeIn max-w-6xl mx-auto">
      <header className="mb-10">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome back, Trader</h2>
        <p className="text-gray-400">Your AI-powered market analysis center is ready.</p>
      </header>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <ActionCard
          title="New Analysis"
          desc="Upload a chart to get AI-driven insights immediately."
          icon={BrainCircuit}
          color="purple"
          onClick={() => setView("analyzer")}
        />
        <ActionCard
          title="View History"
          desc="Review your past trades and AI recommendations."
          icon={History}
          color="blue"
          onClick={() => setView("history")}
        />
      </div>

      {/* Stats Row */}
      <div className="mb-12">
        <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
          <Activity size={18} className="text-purple-400" />
          Performance Overview
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="AI Version" value="v3.0" />
          <StatCard label="Model Type" value="Pro" />
          <StatCard label="Reasoning" value="Advanced" />
          <StatCard label="Status" value="Active" active />
        </div>
      </div>

      {/* Recent Features */}
      <div className="bg-gradient-to-br from-[#141425] to-[#0f0f1f] rounded-2xl p-8 border border-[#2d2d44]">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-900/30 rounded-lg text-purple-400">
            <TrendingUp size={24} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-white mb-2">Gemini 3.0 Power</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">
              Our latest update to Gemini 3.0 Pro brings superior reasoning capabilities and higher accuracy in identifying complex chart patterns like Head & Shoulders, Wedges, and Flags.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ActionCardProps {
  title: string;
  desc: string;
  icon: React.ElementType;
  color: 'purple' | 'blue';
  onClick: () => void;
}

const ActionCard: React.FC<ActionCardProps> = ({ title, desc, icon: Icon, color, onClick }) => {
  const colors = {
    purple: "bg-purple-600 hover:bg-purple-500 border-purple-500/30",
    blue: "bg-[#1e1e2e] hover:bg-[#25253a] border-[#2d2d44] hover:border-purple-500/50"
  };

  return (
    <button
      onClick={onClick}
      className={`relative overflow-hidden text-left p-6 rounded-2xl border transition-all duration-300 group ${colors[color]} ${color === 'blue' ? 'shadow-lg' : 'shadow-xl shadow-purple-900/20'}`}
    >
      <div className="relative z-10">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${color === 'purple' ? 'bg-white/10' : 'bg-[#2d2d44]'}`}>
          <Icon size={24} className={color === 'purple' ? 'text-white' : 'text-purple-400'} />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className={`text-sm ${color === 'purple' ? 'text-purple-100' : 'text-gray-400'}`}>{desc}</p>
      </div>
      {/* Decorative background blob */}
      <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-20 ${color === 'purple' ? 'bg-white' : 'bg-purple-500'}`}></div>
    </button>
  );
};

const StatCard = ({ label, value, active = false }: { label: string, value: string, active?: boolean }) => (
  <div className="bg-[#141425] p-4 rounded-xl border border-[#2d2d44]">
    <p className="text-gray-500 text-xs mb-1 uppercase tracking-wider">{label}</p>
    <p className={`text-xl font-bold ${active ? 'text-green-400' : 'text-white'}`}>{value}</p>
  </div>
);