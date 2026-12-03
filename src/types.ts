export type UserRole = 'Administrator' | 'Environmental Authority' | 'Researcher' | 'General Public';

export type RiverId = 'ganga' | 'yamuna' | 'brahmaputra' | 'godavari' | 'krishna' | 'kaveri' | 'narmada' | 'tapi' | 'mahanadi';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Town {
  id: string;
  name: string;
  population: number;
  coordinates: Coordinates;
  distanceFromSourceKm: number;
  waterUsage: string;
  drinkingWaterDependency: string;
  riskLevel: 'Safe' | 'Low' | 'Moderate' | 'High' | 'Critical';
  statusMessage: string;
}

export interface Industry {
  id: string;
  name: string;
  category: 'Chemical' | 'Textile' | 'Pharmaceutical' | 'Paper & Pulp' | 'Sugar' | 'Thermal Power' | 'Mining' | 'Food Processing' | 'Sewage Treatment';
  coordinates: Coordinates;
  distanceFromRiverKm: number;
  potentialPollutants: string[];
  dischargeInfo: string;
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  verifiedDischarge: boolean;
  affectedTowns: string[];
}

export interface Dam {
  id: string;
  name: string;
  coordinates: Coordinates;
  capacityBcm: number;
  currentWaterLevelMeters: number;
  dischargeCusecs: number;
  status: 'Normal' | 'Releasing Water' | 'Holding';
}

export interface SensorStation {
  id: string;
  name: string;
  coordinates: Coordinates;
  distanceFromSourceKm: number;
  batteryLevel: number;
  signalStrength: string;
  lastCommunication: string;
  status: 'Online' | 'Warning' | 'Offline';
  readings: {
    pH: number;
    turbidityNtu: number;
    temperatureC: number;
    dissolvedOxygenMgL: number;
    electricalConductivityUsCm: number;
    tdsMgL: number;
    nitrateMgL: number;
    phosphateMgL: number;
    ammoniaMgL: number;
    bodMgL: number;
    codMgL: number;
  };
}

export interface RainfallData {
  annualAverageMm: number;
  highestMonth: string;
  lowestMonth: string;
  monthlyDistribution: { month: string; rainfallMm: number }[];
  historicalTrend: string;
}

export interface RiverRoute {
  id: RiverId;
  name: string;
  source: string;
  basin: string;
  lengthKm: number;
  tributaries: string[];
  path: Coordinates[];
  towns: Town[];
  industries: Industry[];
  dams: Dam[];
  sensors: SensorStation[];
  rainfall: RainfallData;
}

export type ModuleTab =
  | 'overview'
  | 'explore'
  | 'mapping'
  | 'industries'
  | 'towns'
  | 'rainfall'
  | 'dams'
  | 'sensors'
  | 'ai-detection'
  | 'prediction'
  | 'simulation'
  | 'planner'
  | 'hardware'
  | 'alerts'
  | 'pipeline'
  | 'scenarios'
  | 'reports';

export interface PollutionAlert {
  id: string;
  riverName: string;
  sourceName: string;
  pollutant: string;
  severity: 'Info' | 'Warning' | 'High' | 'Critical';
  timestamp: string;
  affectedTowns: string[];
  estimatedArrivalTime: string;
  status: 'Active' | 'Acknowledged' | 'Resolved';
  precautions: string[];
}

export interface AIPrediction {
  stationId: string;
  stationName: string;
  timeframe: '6h' | '12h' | '24h' | '48h' | '7d';
  predictedRisk: 'Safe' | 'Low' | 'Moderate' | 'High' | 'Critical';
  confidenceScore: number;
  keyFactors: string[];
  expectedValues: {
    pH: number;
    dissolvedOxygenMgL: number;
    turbidityNtu: number;
    ammoniaMgL: number;
  };
}

export interface SimulationState {
  isActive: boolean;
  pollutantType: 'Industrial Chemical (BOD/COD)' | 'Heavy Metals (Lead/Cadmium)' | 'Untreated Sewage (Ammonia/Coliform)' | 'Agricultural Nitrate & Phosphate' | 'High Turbidity Sediment Runoff';
  concentrationPpm: number;
  releaseQuantityTons: number;
  flowVelocityKmh: number;
  rainfallMm: number;
  damReleaseCusecs: number;
  currentDistanceKm: number;
  durationHours: number;
  elapsedHours: number;
}
