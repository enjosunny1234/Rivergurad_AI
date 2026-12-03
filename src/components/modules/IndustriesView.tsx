import React, { useState } from 'react';
import { RiverRoute, Industry } from '../../types';
import { Factory, AlertTriangle, ShieldCheck, Search, MapPin } from 'lucide-react';

interface IndustriesViewProps {
  selectedRiver: RiverRoute;
}

export const IndustriesView: React.FC<IndustriesViewProps> = ({ selectedRiver }) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Chemical', 'Textile', 'Pharmaceutical', 'Paper & Pulp', 'Sugar', 'Thermal Power', 'Mining', 'Sewage Treatment'];

  const filteredIndustries = selectedRiver.industries.filter((ind) => {
    const matchesCat = filterCategory === 'All' || ind.category === filterCategory;
    const matchesSearch = ind.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ind.potentialPollutants.some(p => p.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <Factory className="w-5 h-5 text-amber-400 mr-2" />
            Industrial Pollution Sources & Risk Assessment ({selectedRiver.name})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Track effluent discharge points, potential pollutants, and verified compliance status.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search industry or pollutant..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
              filterCategory === cat
                ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIndustries.length === 0 ? (
          <div className="col-span-full py-12 text-center text-slate-400 bg-slate-900 border border-slate-800 rounded-2xl">
            No industries match the selected filter criteria.
          </div>
        ) : (
          filteredIndustries.map((ind) => (
            <div
              key={ind.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    {ind.category}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      ind.riskLevel === 'Critical'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : ind.riskLevel === 'High'
                        ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    Risk: {ind.riskLevel}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">{ind.name}</h3>
                <p className="text-xs text-slate-400 mt-1 flex items-center">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 mr-1 shrink-0" />
                  Distance from River: <b className="text-white ml-1">{ind.distanceFromRiverKm} km</b>
                </p>

                <div className="mt-3 text-xs space-y-1.5">
                  <p className="text-slate-300">
                    <span className="text-slate-400 font-medium">Potential Pollutants:</span>{' '}
                    <span className="text-cyan-300">{ind.potentialPollutants.join(', ')}</span>
                  </p>
                  <p className="text-slate-300">
                    <span className="text-slate-400 font-medium">Discharge Status:</span>{' '}
                    <span>{ind.dischargeInfo}</span>
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-400">Affected Downstream:</span>
                <span className="font-semibold text-rose-300">{ind.affectedTowns.join(', ') || 'None'}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
