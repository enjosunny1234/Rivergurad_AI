import React from 'react';
import { UserRole, RiverRoute } from '../types';
import { ShieldCheck, Bell, Play, RotateCcw, User, Globe, ChevronDown } from 'lucide-react';
import { mockRivers } from '../data/mockRivers';

interface NavbarProps {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  selectedRiver: RiverRoute;
  setSelectedRiverId: (id: string) => void;
  unreadAlertsCount: number;
  onOpenAlerts: () => void;
  isSimulationMode: boolean;
  setIsSimulationMode: (active: boolean) => void;
  onResetSimulation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  setRole,
  selectedRiver,
  setSelectedRiverId,
  unreadAlertsCount,
  onOpenAlerts,
  isSimulationMode,
  setIsSimulationMode,
  onResetSimulation,
}) => {
  return (
    <header className="bg-slate-900/95 backdrop-blur border-b border-slate-800 text-white sticky top-0 z-50 px-4 py-3 flex items-center justify-between shadow-xl">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-teal-400 flex items-center justify-center shadow-lg shadow-cyan-500/20 ring-1 ring-cyan-400/30">
          <ShieldCheck className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-cyan-400 via-blue-300 to-teal-300 bg-clip-text text-transparent">
              RiverGuard AI
            </h1>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              COMMAND v3.4
            </span>
          </div>
          <p className="text-xs text-slate-400">Intelligent River Water Quality Monitoring & Early-Warning</p>
        </div>
      </div>

      {/* River Selector & Role Selector */}
      <div className="flex items-center space-x-4">
        {/* River Dropdown */}
        <div className="relative flex items-center bg-slate-800/90 border border-slate-700/80 rounded-lg px-3 py-1.5 shadow-inner">
          <Globe className="w-4 h-4 text-cyan-400 mr-2 shrink-0" />
          <span className="text-xs text-slate-400 mr-2">River:</span>
          <select
            value={selectedRiver.id}
            onChange={(e) => setSelectedRiverId(e.target.value)}
            className="bg-transparent text-sm font-semibold text-white focus:outline-none cursor-pointer pr-4"
          >
            {Object.values(mockRivers).map((river) => (
              <option key={river.id} value={river.id} className="bg-slate-900 text-white">
                {river.name} ({river.basin})
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 pointer-events-none" />
        </div>

        {/* Demo Simulation Mode Toggle */}
        <div className="hidden lg:flex items-center space-x-2 bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-lg">
          <span className="text-xs text-slate-300 font-medium">Demo Mode:</span>
          <button
            onClick={() => setIsSimulationMode(!isSimulationMode)}
            className={`px-2.5 py-1 rounded text-xs font-bold transition flex items-center space-x-1 ${
              isSimulationMode
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'bg-slate-700 text-slate-400'
            }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{isSimulationMode ? 'Active Scenarios' : 'Standard'}</span>
          </button>
          <button
            onClick={onResetSimulation}
            title="Reset Simulation State"
            className="p-1 rounded bg-slate-700 hover:bg-slate-600 text-slate-300 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Role Selector */}
        <div className="hidden md:flex items-center space-x-2 bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-lg">
          <User className="w-4 h-4 text-blue-400 shrink-0" />
          <span className="text-xs text-slate-400">Role:</span>
          <select
            value={currentRole}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="bg-transparent text-xs font-semibold text-blue-300 focus:outline-none cursor-pointer"
          >
            <option value="Administrator" className="bg-slate-900 text-white">Administrator</option>
            <option value="Environmental Authority" className="bg-slate-900 text-white">Environmental Authority</option>
            <option value="Researcher" className="bg-slate-900 text-white">Researcher</option>
            <option value="General Public" className="bg-slate-900 text-white">General Public</option>
          </select>
        </div>

        {/* Notification Bell */}
        <button
          onClick={onOpenAlerts}
          className="relative p-2 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700/80 transition text-slate-200"
          title="Community Alerts & Incidents"
        >
          <Bell className="w-5 h-5 text-cyan-400" />
          {unreadAlertsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
              {unreadAlertsCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
