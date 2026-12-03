import React from 'react';
import { RiverRoute } from '../../types';
import { CloudRain, Calendar, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface RainfallViewProps {
  selectedRiver: RiverRoute;
}

export const RainfallView: React.FC<RainfallViewProps> = ({ selectedRiver }) => {
  const rainfall = selectedRiver.rainfall;

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <CloudRain className="w-5 h-5 text-cyan-400 mr-2" />
            Annual Rainfall & Monsoon Analysis ({selectedRiver.name})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Historical monthly precipitation averages, runoff impact, and pollutant dilution trends.
          </p>
        </div>
        <div className="flex items-center space-x-3 bg-slate-800/90 px-4 py-2.5 rounded-xl border border-slate-700">
          <Calendar className="w-4 h-4 text-cyan-400" />
          <div className="text-xs">
            <p className="text-slate-400">Annual Average:</p>
            <p className="font-bold text-white text-sm">{rainfall.annualAverageMm} mm</p>
          </div>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
          <p className="text-xs text-slate-400">Highest Precipitation Month</p>
          <h3 className="text-lg font-bold text-cyan-400 mt-1">{rainfall.highestMonth}</h3>
          <p className="text-[11px] text-slate-500 mt-0.5">Peak monsoon run-off & river velocity</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
          <p className="text-xs text-slate-400">Lowest Precipitation Month</p>
          <h3 className="text-lg font-bold text-amber-400 mt-1">{rainfall.lowestMonth}</h3>
          <p className="text-[11px] text-slate-500 mt-0.5">Low base flow & pollutant concentration peak</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
          <p className="text-xs text-slate-400">Historical Climate Trend</p>
          <p className="text-xs font-medium text-slate-200 mt-1">{rainfall.historicalTrend}</p>
        </div>
      </div>

      {/* Monthly Precipitation Chart */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <h3 className="font-bold text-white text-sm mb-4 flex items-center">
          <TrendingUp className="w-4 h-4 text-cyan-400 mr-2" />
          Monthly Rainfall Distribution (mm)
        </h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rainfall.monthlyDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
              />
              <Bar dataKey="rainfallMm" fill="#06b6d4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
