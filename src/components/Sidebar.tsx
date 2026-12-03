import React from 'react';
import { ModuleTab } from '../types';
import {
  LayoutDashboard,
  Compass,
  Map,
  Factory,
  Building2,
  CloudRain,
  Waves,
  Cpu,
  Brain,
  TrendingUp,
  Activity,
  MapPin,
  CpuIcon,
  BellRing,
  GitMerge,
  PlayCircle,
  FileSpreadsheet,
} from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: ModuleTab;
  setActiveTab: (tab: ModuleTab) => void;
}

interface NavItem {
  id: ModuleTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems: NavItem[] = [
    { id: 'overview', label: 'Overview Dashboard', icon: LayoutDashboard },
    { id: 'explore', label: 'Explore Rivers', icon: Compass },
    { id: 'mapping', label: 'River Mapping & GIS', icon: Map },
    { id: 'industries', label: 'Industries & Sources', icon: Factory, badge: 'Risk' },
    { id: 'towns', label: 'Towns & Population', icon: Building2 },
    { id: 'rainfall', label: 'Rainfall Analysis', icon: CloudRain },
    { id: 'dams', label: 'Dams & Reservoirs', icon: Waves },
    { id: 'sensors', label: 'Live Sensor IoT', icon: Cpu, badge: 'Live' },
    { id: 'ai-detection', label: 'AI Pollution Detection', icon: Brain, badge: 'AI' },
    { id: 'prediction', label: 'Pollution Prediction', icon: TrendingUp },
    { id: 'simulation', label: 'Pollution Simulation', icon: Activity, badge: 'Plume' },
    { id: 'planner', label: 'Sensor Deployment', icon: MapPin },
    { id: 'hardware', label: 'Hardware & Inventory', icon: CpuIcon },
    { id: 'alerts', label: 'Community Alerts', icon: BellRing, badge: 'Auto' },
    { id: 'pipeline', label: 'Data Pipeline', icon: GitMerge },
    { id: 'scenarios', label: 'Simulation Scenarios', icon: PlayCircle },
    { id: 'reports', label: 'Reports & Analytics', icon: FileSpreadsheet },
  ];

  return (
    <aside className="w-64 bg-slate-900/95 backdrop-blur-md border-r border-slate-800 flex flex-col shrink-0 select-none overflow-y-auto">
      <div className="p-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800/80">
        Command Modules
      </div>
      <nav className="p-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <motion.button
              key={item.id}
              whileHover={{ x: 4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition group relative ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-600/30 to-blue-600/30 text-cyan-300 border border-cyan-500/30 shadow-md shadow-cyan-950'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-cyan-400 rounded-r shadow-[0_0_10px_#22d3ee]"></div>
              )}
              <div className="flex items-center space-x-3">
                <Icon className={`w-4 h-4 shrink-0 transition ${isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                    item.badge === 'Live'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse'
                      : item.badge === 'AI'
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      : item.badge === 'Plume'
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                      : item.badge === 'Auto'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </motion.button>
          );
        })}
      </nav>

      <div className="mt-auto p-4 border-t border-slate-800/80 bg-slate-950/40 text-[11px] text-slate-400">
        <div className="flex items-center justify-between mb-1">
          <span>System Health</span>
          <span className="text-emerald-400 font-bold flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-1.5 animate-ping"></span>
            Operational
          </span>
        </div>
        <p className="text-[10px] text-slate-400">IoT & AI pipeline active across 9 major river basins.</p>
      </div>
    </aside>
  );
};
