import React, { useState } from 'react';
import { PollutionAlert } from '../../types';
import { BellRing, AlertTriangle, CheckCircle2, ShieldAlert, Send } from 'lucide-react';

interface CommunityAlertsProps {
  alerts: PollutionAlert[];
  onResolveAlert: (id: string) => void;
}

export const CommunityAlerts: React.FC<CommunityAlertsProps> = ({ alerts, onResolveAlert }) => {
  const [testNotificationSent, setTestNotificationSent] = useState(false);

  const triggerTestAlert = () => {
    setTestNotificationSent(true);
    setTimeout(() => setTestNotificationSent(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <BellRing className="w-5 h-5 text-rose-400 mr-2" />
            Automated Community Early-Warning & Incident Alerts
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Multichannel dispatch (Dashboard, SMS, Email, WhatsApp) triggered when sensor telemetry exceeds safe thresholds.
          </p>
        </div>
        <button
          onClick={triggerTestAlert}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition shadow-lg shadow-cyan-500/20 flex items-center space-x-2"
        >
          <Send className="w-4 h-4" />
          <span>{testNotificationSent ? 'Test Alert Broadcasted!' : 'Trigger Test Broadcast'}</span>
        </button>
      </div>

      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 p-12 text-center text-slate-400 rounded-2xl">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-white">All Monitored Basins Operating Within Safe Limits</p>
            <p className="text-xs text-slate-400 mt-1">No active pollution incidents requiring community evacuation or warning.</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center">
                    <AlertTriangle className="w-3.5 h-3.5 mr-1" />
                    {alert.severity} Alert
                  </span>
                  <span className="text-xs font-mono text-slate-400">{alert.riverName} • {alert.timestamp}</span>
                </div>
                <h3 className="text-base font-bold text-white">{alert.sourceName} — {alert.pollutant}</h3>
                <p className="text-xs text-slate-300">
                  <span className="text-slate-400 font-medium">Potentially Affected Towns:</span>{' '}
                  <span className="text-cyan-300 font-semibold">{alert.affectedTowns.join(', ')}</span> (Est. Arrival: {alert.estimatedArrivalTime})
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {alert.precautions.map((p, idx) => (
                    <span key={idx} className="text-[10px] bg-slate-800 text-amber-300 px-2 py-0.5 rounded border border-slate-700">
                      ⚠️ {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-3 shrink-0">
                <button
                  onClick={() => onResolveAlert(alert.id)}
                  className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition shadow"
                >
                  Mark Resolved
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
