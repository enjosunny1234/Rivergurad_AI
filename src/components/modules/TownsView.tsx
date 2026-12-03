import React, { useState } from 'react';
import { RiverRoute, Town } from '../../types';
import { Building2, Search, AlertTriangle, Users, MapPin } from 'lucide-react';

interface TownsViewProps {
  selectedRiver: RiverRoute;
}

export const TownsView: React.FC<TownsViewProps> = ({ selectedRiver }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTowns = selectedRiver.towns.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.waterUsage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <Building2 className="w-5 h-5 text-blue-400 mr-2" />
            Towns & Downstream Communities ({selectedRiver.name})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Analyze municipal water dependency, population vulnerability, and pollution risk status.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search town or usage..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTowns.map((town) => (
          <div
            key={town.id}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-300 flex items-center">
                  <Users className="w-3.5 h-3.5 text-cyan-400 mr-1.5" />
                  {town.population.toLocaleString()} Residents
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    town.riskLevel === 'Critical'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : town.riskLevel === 'High'
                      ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  {town.riskLevel} Risk
                </span>
              </div>

              <h3 className="text-lg font-bold text-white">{town.name}</h3>
              <p className="text-xs text-slate-400 mt-1 flex items-center">
                <MapPin className="w-3.5 h-3.5 text-blue-400 mr-1 shrink-0" />
                Distance from Source: <b className="text-white ml-1">{town.distanceFromSourceKm} km</b>
              </p>

              <div className="mt-4 space-y-2 text-xs">
                <p className="text-slate-300">
                  <span className="text-slate-400 font-medium">Water Usage:</span> {town.waterUsage}
                </p>
                <p className="text-slate-300">
                  <span className="text-slate-400 font-medium">Drinking Dependency:</span>{' '}
                  <span className="text-cyan-300 font-semibold">{town.drinkingWaterDependency}</span>
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-300 italic bg-slate-950/40 p-2.5 rounded-xl">
              {town.statusMessage}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
