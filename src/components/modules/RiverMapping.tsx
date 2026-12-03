import React from 'react';
import { RiverRoute } from '../../types';
import { MapComponent } from '../MapComponent';
import { Map, Layers, Navigation } from 'lucide-react';

interface RiverMappingProps {
  selectedRiver: RiverRoute;
}

export const RiverMapping: React.FC<RiverMappingProps> = ({ selectedRiver }) => {
  return (
    <div className="space-y-4 h-[calc(100vh-120px)] flex flex-col">
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center">
            <Map className="w-5 h-5 text-cyan-400 mr-2" />
            Geographic GIS Command Map – {selectedRiver.name}
          </h2>
          <p className="text-xs text-slate-400">
            Interactive satellite, terrain, and roadmap views with real-time sensor, industrial, and town overlays.
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs text-slate-300">
          <Navigation className="w-4 h-4 text-cyan-400" />
          <span>Basin Length: <b>{selectedRiver.lengthKm} km</b></span>
        </div>
      </div>

      <div className="flex-1 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/80 bg-slate-900">
        <MapComponent selectedRiver={selectedRiver} />
      </div>
    </div>
  );
};
