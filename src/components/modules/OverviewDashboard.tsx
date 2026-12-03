import React from 'react';
import { RiverRoute, PollutionAlert, ModuleTab } from '../../types';
import { MapComponent } from '../MapComponent';
import { MotionContainer } from '../ui/MotionContainer';
import {
  ShieldAlert,
  Activity,
  Cpu,
  Building2,
  Factory,
  Waves,
  ArrowUpRight,
  TrendingUp,
  AlertTriangle,
  Bell,
} from 'lucide-react';
import { motion } from 'motion/react';

interface OverviewDashboardProps {
  selectedRiver: RiverRoute;
  alerts: PollutionAlert[];
  setActiveTab: (tab: ModuleTab) => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  selectedRiver,
  alerts,
  setActiveTab,
}) => {
  const activeIncidents = alerts.filter((a) => a.status === 'Active');
  const criticalTowns = selectedRiver.towns.filter((t) => t.riskLevel === 'Critical' || t.riskLevel === 'High');
  const onlineSensors = selectedRiver.sensors.filter((s) => s.status === 'Online').length;

  return (
    <div className="space-y-6">
      {/* Top Banner Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MotionContainer className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">Active River Basin</p>
              <h3 className="text-xl font-bold text-white mt-0.5">{selectedRiver.name}</h3>
              <p className="text-[11px] text-cyan-400 mt-1">{selectedRiver.basin} • {selectedRiver.lengthKm} km</p>
            </div>
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6 }}
              className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30"
            >
              <Activity className="w-6 h-6" />
            </motion.div>
          </div>
        </MotionContainer>

        <MotionContainer className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">IoT Sensor Stations</p>
              <h3 className="text-xl font-bold text-emerald-400 mt-0.5">
                {onlineSensors} / {selectedRiver.sensors.length} Active
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">Real-time telemetry streaming</p>
            </div>
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
            >
              <Cpu className="w-6 h-6" />
            </motion.div>
          </div>
        </MotionContainer>

        <MotionContainer className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">Pollution Risk Incidents</p>
              <h3 className="text-xl font-bold text-rose-400 mt-0.5">{activeIncidents.length} Detected</h3>
              <p className="text-[11px] text-rose-400 mt-1">Automated early warning active</p>
            </div>
            <motion.div
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="p-3 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30"
            >
              <ShieldAlert className="w-6 h-6" />
            </motion.div>
          </div>
        </MotionContainer>

        <MotionContainer className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-medium">Downstream Communities At Risk</p>
              <h3 className="text-xl font-bold text-amber-400 mt-0.5">{criticalTowns.length} Towns</h3>
              <p className="text-[11px] text-slate-400 mt-1">Population dependency monitored</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30">
              <Building2 className="w-6 h-6" />
            </div>
          </div>
        </MotionContainer>
      </div>

      {/* Main Map & Quick Actions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Preview (2 cols) */}
        <div className="lg:col-span-2 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-white flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block mr-2 animate-ping"></span>
              Live Geographical Command GIS
            </h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('mapping')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-medium flex items-center bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/30"
            >
              Expand Full Map <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </motion.button>
          </div>
          <div className="h-[420px] rounded-xl overflow-hidden">
            <MapComponent selectedRiver={selectedRiver} />
          </div>
        </div>

        {/* Right Panel: Active Alerts & Quick Modules */}
        <div className="space-y-6 flex flex-col">
          <MotionContainer className="p-5 flex-1">
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <h3 className="font-bold text-white flex items-center text-sm">
                <Bell className="w-4 h-4 text-rose-400 mr-2 animate-bounce" />
                Recent Early Warnings
              </h3>
              <button
                onClick={() => setActiveTab('alerts')}
                className="text-[11px] text-cyan-400 hover:underline"
              >
                View All
              </button>
            </div>
            <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1">
              {alerts.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">No active pollution warnings.</p>
              ) : (
                alerts.slice(0, 3).map((alert) => (
                  <div
                    key={alert.id}
                    className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/80 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-rose-400 flex items-center">
                        <AlertTriangle className="w-3 h-3 mr-1" />
                        {alert.severity} Risk
                      </span>
                      <span className="text-[10px] text-slate-400">{alert.timestamp}</span>
                    </div>
                    <p className="text-white font-medium">{alert.sourceName} — {alert.pollutant}</p>
                    <p className="text-[11px] text-slate-400">Affected: {alert.affectedTowns.join(', ')}</p>
                  </div>
                ))
              )}
            </div>
          </MotionContainer>

          {/* Quick AI & Simulation Trigger Card */}
          <div className="bg-gradient-to-br from-cyan-950/80 via-blue-950/80 to-slate-900 border border-cyan-500/30 rounded-2xl p-4 shadow-xl">
            <h3 className="font-bold text-white text-sm mb-1 flex items-center">
              <TrendingUp className="w-4 h-4 text-cyan-400 mr-2" />
              AI Pollution Prediction & Simulation
            </h3>
            <p className="text-xs text-slate-300 mb-3">
              Run downstream contaminant dispersion models or check 48-hour AI water quality forecasts.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab('simulation')}
                className="px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition shadow-lg shadow-cyan-500/20"
              >
                Simulate Plume
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab('ai-detection')}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-cyan-500/40 font-semibold text-xs transition"
              >
                AI Anomaly Check
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Basin Infrastructure Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MotionContainer className="p-5 cursor-pointer" onClick={() => setActiveTab('industries')}>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-white flex items-center">
              <Factory className="w-4 h-4 text-amber-400 mr-2" />
              Industries & Effluents
            </h4>
            <span className="text-xs text-slate-400 group-hover:text-cyan-400">
              {selectedRiver.industries.length} Sources →
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Monitoring chemical, textile, and tannery discharge points along {selectedRiver.name}.
          </p>
        </MotionContainer>

        <MotionContainer className="p-5 cursor-pointer" onClick={() => setActiveTab('towns')}>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-white flex items-center">
              <Building2 className="w-4 h-4 text-blue-400 mr-2" />
              Downstream Towns
            </h4>
            <span className="text-xs text-slate-400 group-hover:text-cyan-400">
              {selectedRiver.towns.length} Settlements →
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Tracking municipal drinking water intake dependency and community vulnerability.
          </p>
        </MotionContainer>

        <MotionContainer className="p-5 cursor-pointer" onClick={() => setActiveTab('dams')}>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-white flex items-center">
              <Waves className="w-4 h-4 text-cyan-400 mr-2" />
              Dams & Reservoirs
            </h4>
            <span className="text-xs text-slate-400 group-hover:text-cyan-400">
              {selectedRiver.dams.length} Barrages →
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Evaluating water level, storage capacity, and flow release impact on contaminant dilution.
          </p>
        </MotionContainer>
      </div>
    </div>
  );
};
