import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { RiverRoute, Town, Industry, Dam, SensorStation, SimulationState } from '../types';
import { Layers, ZoomIn, ZoomOut, AlertTriangle, Factory, Building2, Waves, Cpu } from 'lucide-react';

// Fix Leaflet marker icons in Vite/React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

interface MapComponentProps {
  selectedRiver: RiverRoute;
  simulationState?: SimulationState;
  onSelectTown?: (town: Town) => void;
  onSelectIndustry?: (industry: Industry) => void;
  onSelectDam?: (dam: Dam) => void;
  onSelectSensor?: (sensor: SensorStation) => void;
}

type MapLayerType = 'satellite' | 'roadmap' | 'terrain';

export const MapComponent: React.FC<MapComponentProps> = ({
  selectedRiver,
  simulationState,
}) => {
  const [mapLayer, setMapLayer] = useState<MapLayerType>('satellite');
  const [showTowns, setShowTowns] = useState(true);
  const [showIndustries, setShowIndustries] = useState(true);
  const [showDams, setShowDams] = useState(true);
  const [showSensors, setShowSensors] = useState(true);
  const [showPlume, setShowPlume] = useState(true);

  const tileUrls = {
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    roadmap: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    terrain: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
  };

  const center: [number, number] =
    selectedRiver.path.length > 0
      ? [selectedRiver.path[0].lat, selectedRiver.path[0].lng]
      : [20.5937, 78.9629];

  const plumeCoords = React.useMemo(() => {
    if (!simulationState?.isActive || selectedRiver.path.length < 2) return [];
    const points: [number, number][] = [];
    const totalPath = selectedRiver.path;
    const progressFraction = Math.min(1, simulationState.elapsedHours / (simulationState.durationHours || 24));
    const targetIdx = Math.floor(progressFraction * totalPath.length);
    
    for (let i = 0; i <= Math.min(targetIdx, totalPath.length - 1); i++) {
      points.push([totalPath[i].lat, totalPath[i].lng]);
    }
    return points;
  }, [simulationState, selectedRiver]);

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-slate-700/80 bg-slate-950">
      {/* Map Control Overlay Header */}
      <div className="absolute top-4 left-4 z-[400] flex flex-wrap items-center gap-2 bg-slate-900/95 backdrop-blur-md border border-slate-700/90 p-2.5 rounded-xl shadow-xl text-xs text-white">
        <div className="flex items-center space-x-1 border-r border-slate-700 pr-2">
          <Layers className="w-4 h-4 text-cyan-400 mr-1" />
          <span className="font-semibold text-slate-300">Style:</span>
          {(['satellite', 'roadmap', 'terrain'] as MapLayerType[]).map((layer) => (
            <button
              key={layer}
              onClick={() => setMapLayer(layer)}
              className={`px-2.5 py-1 rounded-lg capitalize font-medium transition ${
                mapLayer === layer
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>

        {/* Feature Toggles */}
        <div className="flex items-center space-x-3 pl-2">
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showTowns}
              onChange={(e) => setShowTowns(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-cyan-500 focus:ring-0"
            />
            <span className="text-slate-200">Towns</span>
          </label>
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showIndustries}
              onChange={(e) => setShowIndustries(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-amber-500 focus:ring-0"
            />
            <span className="text-slate-200">Industries</span>
          </label>
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showDams}
              onChange={(e) => setShowDams(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-blue-500 focus:ring-0"
            />
            <span className="text-slate-200">Dams</span>
          </label>
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showSensors}
              onChange={(e) => setShowSensors(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-emerald-500 focus:ring-0"
            />
            <span className="text-slate-200">Sensors</span>
          </label>
          <label className="flex items-center space-x-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={showPlume}
              onChange={(e) => setShowPlume(e.target.checked)}
              className="rounded bg-slate-800 border-slate-700 text-rose-500 focus:ring-0"
            />
            <span className="text-rose-400 font-bold">Plume</span>
          </label>
        </div>
      </div>

      {/* Map Legend Banner */}
      <div className="absolute bottom-4 left-4 z-[400] bg-slate-900/95 backdrop-blur-md border border-slate-700/80 p-2.5 rounded-xl shadow-xl text-[11px] text-slate-300 hidden md:flex items-center space-x-4">
        <span className="font-bold text-white flex items-center"><span className="w-3 h-1 bg-cyan-400 inline-block mr-1.5 rounded animate-pulse"></span>River Route</span>
        <span className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block mr-1"></span>Sensor</span>
        <span className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block mr-1"></span>Industry</span>
        <span className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block mr-1"></span>Dam</span>
        <span className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block mr-1"></span>Critical</span>
      </div>

      <MapContainer
        center={center}
        zoom={6}
        scrollWheelZoom={true}
        dragging={true}
        touchZoom={true}
        doubleClickZoom={true}
        boxZoom={true}
        keyboard={true}
        style={{ width: '100%', height: '100%', backgroundColor: '#090d16' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors & Esri'
          url={tileUrls[mapLayer]}
        />

        {/* River Route Polyline */}
        <Polyline
          positions={selectedRiver.path.map((p) => [p.lat, p.lng]) as [number, number][]}
          pathOptions={{ color: '#06b6d4', weight: 6, opacity: 0.9, dashArray: '10, 8' }}
        />

        {/* Simulated Pollution Plume Polyline */}
        {showPlume && plumeCoords.length > 1 && (
          <Polyline
            positions={plumeCoords as [number, number][]}
            pathOptions={{ color: '#f43f5e', weight: 9, opacity: 0.95 }}
          />
        )}

        {/* Sensor Markers */}
        {showSensors &&
          selectedRiver.sensors.map((sensor) => (
            <CircleMarker
              key={sensor.id}
              center={[sensor.coordinates.lat, sensor.coordinates.lng]}
              radius={9}
              pathOptions={{
                color: sensor.status === 'Online' ? '#10b981' : sensor.status === 'Warning' ? '#f59e0b' : '#ef4444',
                fillColor: sensor.status === 'Online' ? '#10b981' : sensor.status === 'Warning' ? '#f59e0b' : '#ef4444',
                fillOpacity: 0.9,
                weight: 2,
              }}
            >
              <Popup>
                <div className="p-2.5 text-slate-900 font-sans">
                  <div className="flex items-center space-x-1.5 font-bold text-sm text-slate-900 border-b pb-1 mb-1">
                    <Cpu className="w-4 h-4 text-emerald-600" />
                    <span>{sensor.name}</span>
                  </div>
                  <div className="text-xs space-y-1">
                    <p><b>Status:</b> <span className={sensor.status === 'Online' ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>{sensor.status}</span></p>
                    <p><b>pH:</b> {sensor.readings.pH} | <b>DO:</b> {sensor.readings.dissolvedOxygenMgL} mg/L</p>
                    <p><b>Turbidity:</b> {sensor.readings.turbidityNtu} NTU | <b>BOD:</b> {sensor.readings.bodMgL} mg/L</p>
                    <p><b>Battery:</b> {sensor.batteryLevel}% | <b>Signal:</b> {sensor.signalStrength}</p>
                    <p className="text-[10px] text-slate-500 mt-1">Last Sync: {sensor.lastCommunication}</p>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}

        {/* Town Markers */}
        {showTowns &&
          selectedRiver.towns.map((town) => (
            <Marker
              key={town.id}
              position={[town.coordinates.lat, town.coordinates.lng]}
            >
              <Popup>
                <div className="p-2.5 text-slate-900 font-sans">
                  <div className="flex items-center space-x-1.5 font-bold text-sm text-slate-900 border-b pb-1 mb-1">
                    <Building2 className="w-4 h-4 text-cyan-600" />
                    <span>{town.name}</span>
                  </div>
                  <div className="text-xs space-y-1">
                    <p><b>Population:</b> {town.population.toLocaleString()}</p>
                    <p><b>Risk Level:</b> <span className={`font-bold ${town.riskLevel === 'Critical' ? 'text-rose-600' : town.riskLevel === 'High' ? 'text-orange-600' : 'text-emerald-600'}`}>{town.riskLevel}</span></p>
                    <p><b>Water Dependency:</b> {town.drinkingWaterDependency}</p>
                    <p className="text-slate-600 mt-1 italic">{town.statusMessage}</p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}

        {/* Industry Markers */}
        {showIndustries &&
          selectedRiver.industries.map((ind) => (
            <CircleMarker
              key={ind.id}
              center={[ind.coordinates.lat, ind.coordinates.lng]}
              radius={8}
              pathOptions={{
                color: ind.riskLevel === 'Critical' ? '#991b1b' : '#d97706',
                fillColor: ind.riskLevel === 'Critical' ? '#ef4444' : '#f59e0b',
                fillOpacity: 0.9,
                weight: 2,
              }}
            >
              <Popup>
                <div className="p-2.5 text-slate-900 font-sans">
                  <div className="flex items-center space-x-1.5 font-bold text-sm text-slate-900 border-b pb-1 mb-1">
                    <Factory className="w-4 h-4 text-amber-600" />
                    <span>{ind.name}</span>
                  </div>
                  <div className="text-xs space-y-1">
                    <p><b>Category:</b> {ind.category}</p>
                    <p><b>Risk:</b> <span className="font-bold text-rose-600">{ind.riskLevel}</span></p>
                    <p><b>Pollutants:</b> {ind.potentialPollutants.join(', ')}</p>
                    <p><b>Discharge:</b> {ind.dischargeInfo}</p>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}

        {/* Dam Markers */}
        {showDams &&
          selectedRiver.dams.map((dam) => (
            <Marker
              key={dam.id}
              position={[dam.coordinates.lat, dam.coordinates.lng]}
            >
              <Popup>
                <div className="p-2.5 text-slate-900 font-sans">
                  <div className="flex items-center space-x-1.5 font-bold text-sm text-slate-900 border-b pb-1 mb-1">
                    <Waves className="w-4 h-4 text-blue-600" />
                    <span>{dam.name}</span>
                  </div>
                  <div className="text-xs space-y-1">
                    <p><b>Capacity:</b> {dam.capacityBcm} BCM</p>
                    <p><b>Water Level:</b> {dam.currentWaterLevelMeters} m</p>
                    <p><b>Discharge:</b> {dam.dischargeCusecs} cusecs</p>
                    <p><b>Status:</b> <span className="font-bold text-blue-600">{dam.status}</span></p>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
      </MapContainer>
    </div>
  );
};
