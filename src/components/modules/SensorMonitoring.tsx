import React, { useState } from 'react';
import { RiverRoute, SensorStation } from '../../types';
import { Cpu, Activity, Battery, Signal, RefreshCw, CheckCircle2, AlertTriangle, Layers } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

interface SensorMonitoringProps {
  selectedRiver: RiverRoute;
}

export const SensorMonitoring: React.FC<SensorMonitoringProps> = ({ selectedRiver }) => {
  const [selectedSensorId, setSelectedSensorId] = useState<string>(
    selectedRiver.sensors[0]?.id || ''
  );

  const currentSensor =
    selectedRiver.sensors.find((s) => s.id === selectedSensorId) || selectedRiver.sensors[0];

  // Mock historical chart data for the selected sensor
  const historicalData = [
    { time: '00:00', pH: currentSensor ? currentSensor.readings.pH - 0.2 : 7.2, do: currentSensor ? currentSensor.readings.dissolvedOxygenMgL + 0.5 : 7.0, turbidity: currentSensor ? currentSensor.readings.turbidityNtu - 2 : 10 },
    { time: '04:00', pH: currentSensor ? currentSensor.readings.pH - 0.1 : 7.3, do: currentSensor ? currentSensor.readings.dissolvedOxygenMgL + 0.3 : 7.1, turbidity: currentSensor ? currentSensor.readings.turbidityNtu - 1 : 12 },
    { time: '08:00', pH: currentSensor ? currentSensor.readings.pH : 7.4, do: currentSensor ? currentSensor.readings.dissolvedOxygenMgL : 6.8, turbidity: currentSensor ? currentSensor.readings.turbidityNtu : 14 },
    { time: '12:00', pH: currentSensor ? currentSensor.readings.pH + 0.2 : 7.6, do: currentSensor ? currentSensor.readings.dissolvedOxygenMgL - 0.4 : 6.5, turbidity: currentSensor ? currentSensor.readings.turbidityNtu + 5 : 18 },
    { time: '16:00', pH: currentSensor ? currentSensor.readings.pH + 0.1 : 7.5, do: currentSensor ? currentSensor.readings.dissolvedOxygenMgL - 0.2 : 6.7, turbidity: currentSensor ? currentSensor.readings.turbidityNtu + 2 : 15 },
    { time: '20:00', pH: currentSensor ? currentSensor.readings.pH : 7.4, do: currentSensor ? currentSensor.readings.dissolvedOxygenMgL + 0.2 : 7.0, turbidity: currentSensor ? currentSensor.readings.turbidityNtu : 14 },
    { time: 'Now', pH: currentSensor ? currentSensor.readings.pH : 7.4, do: currentSensor ? currentSensor.readings.dissolvedOxygenMgL : 7.2, turbidity: currentSensor ? currentSensor.readings.turbidityNtu : 14 },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <Cpu className="w-5 h-5 text-emerald-400 mr-2" />
            Live IoT Sensor Monitoring ({selectedRiver.name})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetry from deployed water quality probes along the river route.
          </p>
        </div>

        {/* Station Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400">Station:</span>
          <select
            value={selectedSensorId}
            onChange={(e) => setSelectedSensorId(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-xs font-semibold text-white rounded-xl px-3 py-2 focus:outline-none focus:border-emerald-500 cursor-pointer"
          >
            {selectedRiver.sensors.map((s) => (
              <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {currentSensor && (
        <>
          {/* Station Status Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Station Status</p>
                <h3 className={`text-base font-bold mt-0.5 ${currentSensor.status === 'Online' ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {currentSensor.status}
                </h3>
              </div>
              <CheckCircle2 className={`w-6 h-6 ${currentSensor.status === 'Online' ? 'text-emerald-400' : 'text-amber-400'}`} />
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Battery Level</p>
                <h3 className="text-base font-bold text-white mt-0.5">{currentSensor.batteryLevel}%</h3>
              </div>
              <Battery className="w-6 h-6 text-cyan-400" />
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Signal Strength</p>
                <h3 className="text-base font-bold text-white mt-0.5">{currentSensor.signalStrength}</h3>
              </div>
              <Signal className="w-6 h-6 text-blue-400" />
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">Last Telemetry Sync</p>
                <h3 className="text-base font-bold text-slate-200 mt-0.5">{currentSensor.lastCommunication}</h3>
              </div>
              <RefreshCw className="w-5 h-5 text-slate-400 animate-spin" />
            </div>
          </div>

          {/* Parameters Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
              <p className="text-[11px] text-slate-400 font-medium">pH Level</p>
              <h3 className="text-2xl font-bold text-cyan-400 mt-1">{currentSensor.readings.pH}</h3>
              <p className="text-[10px] text-slate-500 mt-1">Normal: 6.5 - 8.5</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
              <p className="text-[11px] text-slate-400 font-medium">Dissolved Oxygen</p>
              <h3 className="text-2xl font-bold text-emerald-400 mt-1">{currentSensor.readings.dissolvedOxygenMgL} <span className="text-xs">mg/L</span></h3>
              <p className="text-[10px] text-slate-500 mt-1">Safe: &gt; 6.0 mg/L</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
              <p className="text-[11px] text-slate-400 font-medium">Turbidity</p>
              <h3 className="text-2xl font-bold text-amber-400 mt-1">{currentSensor.readings.turbidityNtu} <span className="text-xs">NTU</span></h3>
              <p className="text-[10px] text-slate-500 mt-1">Cloudiness measure</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
              <p className="text-[11px] text-slate-400 font-medium">Ammonia</p>
              <h3 className="text-2xl font-bold text-rose-400 mt-1">{currentSensor.readings.ammoniaMgL} <span className="text-xs">mg/L</span></h3>
              <p className="text-[10px] text-slate-500 mt-1">Sewage indicator</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
              <p className="text-[11px] text-slate-400 font-medium">BOD</p>
              <h3 className="text-2xl font-bold text-orange-400 mt-1">{currentSensor.readings.bodMgL} <span className="text-xs">mg/L</span></h3>
              <p className="text-[10px] text-slate-500 mt-1">Biochemical demand</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl">
              <p className="text-[11px] text-slate-400 font-medium">Total Dissolved Solids</p>
              <h3 className="text-2xl font-bold text-blue-400 mt-1">{currentSensor.readings.tdsMgL} <span className="text-xs">mg/L</span></h3>
              <p className="text-[10px] text-slate-500 mt-1">Mineral & salt content</p>
            </div>
          </div>

          {/* Historical Trends Chart */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
            <h3 className="font-bold text-white text-sm mb-4 flex items-center">
              <Activity className="w-4 h-4 text-cyan-400 mr-2" />
              24-Hour Parameter Trend Analysis ({currentSensor.name})
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="pH" stroke="#06b6d4" strokeWidth={2} name="pH" />
                  <Line type="monotone" dataKey="do" stroke="#10b981" strokeWidth={2} name="Dissolved Oxygen (mg/L)" />
                  <Line type="monotone" dataKey="turbidity" stroke="#f59e0b" strokeWidth={2} name="Turbidity (NTU)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
