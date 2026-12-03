import React, { useState } from 'react';
import { RiverRoute } from '../../types';
import { mockRivers } from '../../data/mockRivers';
import { Globe, Search, MapPin, Waves, Building2, Factory, Cpu, ArrowRight } from 'lucide-react';

interface ExploreRiversProps {
  selectedRiver: RiverRoute;
  setSelectedRiverId: (id: string) => void;
}

export const ExploreRivers: React.FC<ExploreRiversProps> = ({
  selectedRiver,
  setSelectedRiverId,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRivers = Object.values(mockRivers).filter(
    (r) =>
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.basin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.source.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <Globe className="w-5 h-5 text-cyan-400 mr-2" />
            River Basins Directory & Selection
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Explore major river basins, tributaries, source glaciers, and monitoring networks.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search rivers or basins..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRivers.map((river) => {
          const isSelected = river.id === selectedRiver.id;
          return (
            <div
              key={river.id}
              className={`bg-slate-900 border rounded-2xl p-5 shadow-xl flex flex-col justify-between transition group ${
                isSelected
                  ? 'border-cyan-500/80 ring-2 ring-cyan-500/20 bg-gradient-to-b from-slate-900 to-cyan-950/20'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    {river.basin}
                  </span>
                  <span className="text-xs font-bold text-slate-400">{river.lengthKm} km</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                  {river.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1 flex items-center">
                  <MapPin className="w-3.5 h-3.5 text-rose-400 mr-1 shrink-0" />
                  Source: {river.source}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="flex items-center space-x-1.5">
                    <Building2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>{river.towns.length} Towns</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Factory className="w-3.5 h-3.5 text-amber-400" />
                    <span>{river.industries.length} Industries</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Waves className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{river.dams.length} Dams</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{river.sensors.length} Sensors</span>
                  </div>
                </div>

                <div className="mt-3 text-[11px] text-slate-400">
                  <span className="font-semibold text-slate-300">Tributaries:</span>{' '}
                  {river.tributaries.join(', ')}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800">
                <button
                  onClick={() => setSelectedRiverId(river.id)}
                  className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition ${
                    isSelected
                      ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                      : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700'
                  }`}
                >
                  <span>{isSelected ? 'Active Monitored River' : 'Select River Basin'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
