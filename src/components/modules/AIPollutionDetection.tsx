import React from 'react';
import { RiverRoute } from '../../types';
import { Brain, ShieldAlert, CheckCircle2, AlertTriangle, Cpu } from 'lucide-react';

interface AIPollutionDetectionProps {
  selectedRiver: RiverRoute;
}

export const AIPollutionDetection: React.FC<AIPollutionDetectionProps> = ({ selectedRiver }) => {
  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <Brain className="w-5 h-5 text-purple-400 mr-2" />
            AI Pollution Anomaly Detection ({selectedRiver.name})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Machine learning pipeline analyzing incoming IoT sensor streams via Isolation Forest & Random Forest models.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-purple-500/10 border border-purple-500/30 px-3 py-2 rounded-xl text-purple-300 text-xs font-bold">
          <Cpu className="w-4 h-4" />
          <span>Model: RiverGuard-IsolationForest v2.1</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {selectedRiver.sensors.map((sensor) => {
          const isWarning = sensor.status === 'Warning';
          const riskScore = isWarning ? 84 : 12;
          const statusLabel = isWarning ? 'Moderate Pollution Risk' : 'Normal Water Quality';

          return (
            <div
              key={sensor.id}
              className={`bg-slate-900 border rounded-2xl p-5 shadow-xl flex flex-col justify-between ${
                isWarning ? 'border-amber-500/60 ring-1 ring-amber-500/20' : 'border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                    ID: {sensor.id}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center ${
                      isWarning
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {isWarning ? <AlertTriangle className="w-3 h-3 mr-1" /> : <CheckCircle2 className="w-3 h-3 mr-1" />}
                    {statusLabel}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">{sensor.name}</h3>

                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">AI Risk Score:</span>
                    <span className={`font-bold ${riskScore > 50 ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {riskScore} / 100
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-400">Confidence Score:</span>
                    <span className="font-bold text-purple-300">96.8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Abnormal Parameters:</span>
                    <span className="font-bold text-slate-200">
                      {isWarning ? 'Ammonia, BOD, Turbidity' : 'None detected'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800 text-[11px] text-slate-300">
                <span className="font-semibold text-slate-400">AI Recommendation:</span>{' '}
                {isWarning
                  ? 'Trigger automatic downstream warning for municipal intake stations.'
                  : 'Maintain standard sensor polling interval (5 min).'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
