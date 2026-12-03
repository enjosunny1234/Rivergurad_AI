import React from 'react';
import { RiverRoute, Dam } from '../../types';
import { Waves, MapPin, Activity } from 'lucide-react';

interface DamsViewProps {
  selectedRiver: RiverRoute;
}

export const DamsView: React.FC<DamsViewProps> = ({ selectedRiver }) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <Waves className="w-5 h-5 text-blue-400 mr-2" />
            Dams, Barrages & Reservoirs ({selectedRiver.name})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Monitor reservoir storage capacities, current water levels, and discharge rates influencing pollution movement.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedRiver.dams.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 bg-slate-900 border border-slate-800 rounded-2xl">
            No major dams registered along this river route in current database.
          </div>
        ) : (
          selectedRiver.dams.map((dam) => (
            <div
              key={dam.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30">
                    Hydraulic Barrage
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {dam.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">{dam.name}</h3>

                <div className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Storage Capacity:</span>
                    <span className="font-bold text-white">{dam.capacityBcm} BCM</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Current Water Level:</span>
                    <span className="font-bold text-cyan-300">{dam.currentWaterLevelMeters} m</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Discharge Rate:</span>
                    <span className="font-bold text-blue-300">{dam.dischargeCusecs.toLocaleString()} cusecs</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Dilution Impact:</span>
                <span className="text-emerald-400 font-semibold">Active flushing flow</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
