import React from 'react';
import { RiverRoute } from '../../types';
import { MapPin, CheckCircle2, ShieldCheck } from 'lucide-react';

interface SensorDeploymentPlannerProps {
  selectedRiver: RiverRoute;
}

export const SensorDeploymentPlanner: React.FC<SensorDeploymentPlannerProps> = ({ selectedRiver }) => {
  const recommendedLocations = [
    {
      id: 'loc-1',
      name: 'Station Alpha - Upstream Reference Baseline',
      coordinates: '29.9600° N, 78.1800° E',
      priority: 'High Priority',
      reason: 'Establish pristine natural water quality benchmark before industrial zones.',
      recommendedSensors: ['pH', 'Dissolved Oxygen', 'Turbidity', 'Temperature'],
    },
    {
      id: 'loc-2',
      name: 'Station Beta - Industrial Effluent Zone',
      coordinates: '26.4350° N, 80.3600° E',
      priority: 'Critical Emergency',
      reason: 'Immediate downstream placement from major tannery & chemical discharge cluster.',
      recommendedSensors: ['Ammonia', 'BOD', 'COD', 'Electrical Conductivity', 'TDS'],
    },
    {
      id: 'loc-3',
      name: 'Station Gamma - Municipal Water Intake Protection',
      coordinates: '25.3000° N, 82.9900° E',
      priority: 'High Priority',
      reason: 'Early warning trigger point 10km upstream of major municipal drinking water intake.',
      recommendedSensors: ['pH', 'Turbidity', 'Nitrates', 'Ammonia', 'Dissolved Oxygen'],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <MapPin className="w-5 h-5 text-cyan-400 mr-2" />
            Intelligent Sensor Deployment Planner ({selectedRiver.name})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Strategic placement recommendations for IoT monitoring stations based on industrial risk and population density.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {recommendedLocations.map((loc) => (
          <div
            key={loc.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {loc.priority}
                </span>
                <span className="text-[10px] text-slate-400">{loc.coordinates}</span>
              </div>

              <h3 className="text-base font-bold text-white">{loc.name}</h3>
              <p className="text-xs text-slate-300 mt-3">{loc.reason}</p>

              <div className="mt-4 pt-3 border-t border-slate-800">
                <p className="text-[11px] text-slate-400 font-medium mb-1.5">Recommended Sensor Suite:</p>
                <div className="flex flex-wrap gap-1.5">
                  {loc.recommendedSensors.map((s) => (
                    <span key={s} className="text-[10px] bg-slate-800 text-cyan-300 px-2 py-0.5 rounded border border-slate-700">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800 text-[11px] text-emerald-400 font-semibold flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
              Pilot Installation Site Approved
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
