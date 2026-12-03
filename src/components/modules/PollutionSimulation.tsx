import React, { useState, useEffect } from 'react';
import { RiverRoute, SimulationState } from '../../types';
import { Activity, Play, Pause, RotateCcw, Sliders, ShieldAlert } from 'lucide-react';
import { MapComponent } from '../MapComponent';

interface PollutionSimulationProps {
  selectedRiver: RiverRoute;
  simulationState: SimulationState;
  setSimulationState: React.Dispatch<React.SetStateAction<SimulationState>>;
}

export const PollutionSimulation: React.FC<PollutionSimulationProps> = ({
  selectedRiver,
  simulationState,
  setSimulationState,
}) => {
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (simulationState.isActive) {
      timer = setInterval(() => {
        setSimulationState((prev) => {
          if (prev.elapsedHours >= prev.durationHours) {
            return { ...prev, isActive: false };
          }
          return { ...prev, elapsedHours: prev.elapsedHours + 1 };
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [simulationState.isActive, simulationState.durationHours, setSimulationState]);

  const toggleSimulation = () => {
    setSimulationState((prev) => ({ ...prev, isActive: !prev.isActive }));
  };

  const resetSimulation = () => {
    setSimulationState({
      isActive: false,
      pollutantType: 'Industrial Chemical (BOD/COD)',
      concentrationPpm: 250,
      releaseQuantityTons: 50,
      flowVelocityKmh: 4.5,
      rainfallMm: 15,
      damReleaseCusecs: 3500,
      currentDistanceKm: 0,
      durationHours: 24,
      elapsedHours: 0,
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <Activity className="w-5 h-5 text-rose-400 mr-2" />
            River Pollution Movement & Dispersion Simulation
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Simulate advection-dispersion transport of upstream contaminants along {selectedRiver.name}.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={toggleSimulation}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition ${
              simulationState.isActive
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                : 'bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-500 hover:to-pink-500 text-white shadow-lg shadow-rose-600/20'
            }`}
          >
            {simulationState.isActive ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{simulationState.isActive ? 'Pause Simulation' : 'Start Plume Simulation'}</span>
          </button>
          <button
            onClick={resetSimulation}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title="Reset Simulation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Simulation Controls (1 col) */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
          <h3 className="font-bold text-white text-sm flex items-center border-b border-slate-800 pb-2">
            <Sliders className="w-4 h-4 text-cyan-400 mr-2" />
            Simulation Parameters
          </h3>

          <div>
            <label className="text-xs text-slate-300 font-medium block mb-1">Pollutant Type</label>
            <select
              value={simulationState.pollutantType}
              onChange={(e) => setSimulationState((prev) => ({ ...prev, pollutantType: e.target.value as any }))}
              className="w-full bg-slate-800 border border-slate-700 text-xs text-white rounded-xl p-2.5 focus:outline-none focus:border-cyan-500"
            >
              <option>Industrial Chemical (BOD/COD)</option>
              <option>Heavy Metals (Lead/Cadmium)</option>
              <option>Untreated Sewage (Ammonia/Coliform)</option>
              <option>Agricultural Nitrate & Phosphate</option>
              <option>High Turbidity Sediment Runoff</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-300 font-medium block mb-1">
              Concentration (ppm): <span className="text-cyan-400 font-bold">{simulationState.concentrationPpm} ppm</span>
            </label>
            <input
              type="range"
              min="50"
              max="1000"
              step="50"
              value={simulationState.concentrationPpm}
              onChange={(e) => setSimulationState((prev) => ({ ...prev, concentrationPpm: Number(e.target.value) }))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs text-slate-300 font-medium block mb-1">
              River Flow Velocity: <span className="text-cyan-400 font-bold">{simulationState.flowVelocityKmh} km/h</span>
            </label>
            <input
              type="range"
              min="1.0"
              max="12.0"
              step="0.5"
              value={simulationState.flowVelocityKmh}
              onChange={(e) => setSimulationState((prev) => ({ ...prev, flowVelocityKmh: Number(e.target.value) }))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          <div>
            <label className="text-xs text-slate-300 font-medium block mb-1">
              Rainfall Runoff: <span className="text-cyan-400 font-bold">{simulationState.rainfallMm} mm</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={simulationState.rainfallMm}
              onChange={(e) => setSimulationState((prev) => ({ ...prev, rainfallMm: Number(e.target.value) }))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>

          {/* Timeline Progress */}
          <div className="pt-4 border-t border-slate-800">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Simulation Elapsed Time:</span>
              <span className="font-bold text-rose-400">
                {simulationState.elapsedHours} / {simulationState.durationHours} Hours
              </span>
            </div>
            <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-500 to-rose-500 h-full transition-all duration-500"
                style={{ width: `${(simulationState.elapsedHours / simulationState.durationHours) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Map Plume Visualization (2 cols) */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-white text-sm flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block mr-2 animate-ping"></span>
              Downstream Plume Dispersion Map View
            </h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
              {simulationState.isActive ? 'Simulating Plume...' : 'Paused / Ready'}
            </span>
          </div>
          <div className="h-[450px] rounded-xl overflow-hidden">
            <MapComponent selectedRiver={selectedRiver} simulationState={simulationState} />
          </div>
        </div>
      </div>
    </div>
  );
};
