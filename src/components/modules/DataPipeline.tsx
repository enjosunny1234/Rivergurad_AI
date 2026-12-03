import React from 'react';
import { GitMerge, Database, Cpu, Activity, Bell, ArrowDown } from 'lucide-react';

export const DataPipeline: React.FC = () => {
  const steps = [
    { num: '01', title: 'Data Collection', desc: 'IoT sensors, historical rainfall records, river flow and dam discharge telemetry.', icon: Cpu },
    { num: '02', title: 'Data Cleaning', desc: 'Removal of duplicate readings, filtering sensor noise and missing packet imputation.', icon: Activity },
    { num: '03', title: 'Data Processing', desc: 'Normalization, unit conversion, temporal aggregation by station and timestamp.', icon: GitMerge },
    { num: '04', title: 'Data Storage', desc: 'PostgreSQL with PostGIS geospatial database persistence and time-series indexing.', icon: Database },
    { num: '05', title: 'Machine Learning', desc: 'Isolation Forest anomaly detection and Random Forest pollution classification.', icon: Cpu },
    { num: '06', title: 'Pollution Simulation', desc: 'Advection-dispersion hydraulic modeling for downstream contaminant plume tracking.', icon: Activity },
    { num: '07', title: 'Visualization', desc: 'Interactive GIS mapping command center, live telemetry charts and predictive graphs.', icon: GitMerge },
    { num: '08', title: 'Automatic Alerts', desc: 'Multichannel dispatch (Dashboard, SMS, Email, WhatsApp) for communities at risk.', icon: Bell },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <h2 className="text-xl font-bold text-white flex items-center">
          <GitMerge className="w-5 h-5 text-cyan-400 mr-2" />
          Complete End-to-End Data Processing Pipeline
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Visualizing how environmental telemetry flows from IoT sensors to predictive AI models and community early warnings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between relative group hover:border-cyan-500/50 transition"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/30">
                    STEP {step.num}
                  </span>
                  <Icon className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition" />
                </div>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-400 mt-2">{step.desc}</p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 items-center justify-center text-cyan-400">
                  <ArrowDown className="w-3.5 h-3.5 rotate-[-90deg]" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
