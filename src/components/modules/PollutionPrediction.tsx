import React from 'react';
import { RiverRoute } from '../../types';
import { TrendingUp, Calendar, ArrowRight, ShieldAlert } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface PollutionPredictionProps {
  selectedRiver: RiverRoute;
}

export const PollutionPrediction: React.FC<PollutionPredictionProps> = ({ selectedRiver }) => {
  const forecastData = [
    { time: 'Current', risk: 25, dissolvedOxygen: 7.8, ammonia: 0.4 },
    { time: '+6h', risk: 32, dissolvedOxygen: 7.5, ammonia: 0.6 },
    { time: '+12h', risk: 58, dissolvedOxygen: 5.2, ammonia: 2.1 },
    { time: '+24h', risk: 74, dissolvedOxygen: 4.1, ammonia: 4.5 },
    { time: '+36h', risk: 45, dissolvedOxygen: 6.0, ammonia: 1.5 },
    { time: '+48h', risk: 28, dissolvedOxygen: 7.4, ammonia: 0.5 },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <TrendingUp className="w-5 h-5 text-cyan-400 mr-2" />
            AI Future Pollution Forecast (48-Hour Horizon)
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Predictive time-series modeling incorporating weather forecasts, dam release schedules, and industrial discharge patterns.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 px-3 py-2 rounded-xl text-cyan-300 text-xs font-bold">
          <Calendar className="w-4 h-4" />
          <span>Forecast Horizon: 48 Hours</span>
        </div>
      </div>

      {/* Forecast Chart */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <h3 className="font-bold text-white text-sm mb-4">Pollution Risk Index (%) Over Next 48 Hours</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
              <YAxis stroke="#94a3b8" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
              />
              <Area type="monotone" dataKey="risk" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#riskGradient)" name="Pollution Risk Index (%)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Influencing Factors */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <h3 className="font-bold text-white text-sm mb-3">Key Influencing Factors for Current Forecast</h3>
        <ul className="space-y-2 text-xs text-slate-300">
          <li className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>Upstream industrial discharge peak expected near Kanpur cluster at +12h.</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>Scheduled dam water release at +24h will provide adequate dilution and flush organic load.</span>
          </li>
          <li className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span>Precipitation forecast indicates moderate rainfall, reducing agricultural runoff concentration.</span>
          </li>
        </ul>
      </div>
    </div>
  );
};
