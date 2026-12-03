import React, { useState } from 'react';
import { UserRole, ModuleTab, PollutionAlert, SimulationState } from './types';
import { mockRivers } from './data/mockRivers';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { OverviewDashboard } from './components/modules/OverviewDashboard';
import { ExploreRivers } from './components/modules/ExploreRivers';
import { RiverMapping } from './components/modules/RiverMapping';
import { IndustriesView } from './components/modules/IndustriesView';
import { TownsView } from './components/modules/TownsView';
import { RainfallView } from './components/modules/RainfallView';
import { DamsView } from './components/modules/DamsView';
import { SensorMonitoring } from './components/modules/SensorMonitoring';
import { AIPollutionDetection } from './components/modules/AIPollutionDetection';
import { PollutionPrediction } from './components/modules/PollutionPrediction';
import { PollutionSimulation } from './components/modules/PollutionSimulation';
import { SensorDeploymentPlanner } from './components/modules/SensorDeploymentPlanner';
import { HardwareInventory } from './components/modules/HardwareInventory';
import { CommunityAlerts } from './components/modules/CommunityAlerts';
import { DataPipeline } from './components/modules/DataPipeline';
import { SimulationScenarios } from './components/modules/SimulationScenarios';
import { ReportsAnalytics } from './components/modules/ReportsAnalytics';
import KineticGrid from './components/ui/kinetic-grid';
import { motion } from 'motion/react';

export default function App() {
  const [currentRole, setRole] = useState<UserRole>('Administrator');
  const [selectedRiverId, setSelectedRiverId] = useState<string>('ganga');
  const [activeTab, setActiveTab] = useState<ModuleTab>('overview');
  const [isSimulationMode, setIsSimulationMode] = useState<boolean>(false);

  const selectedRiver = mockRivers[selectedRiverId] || mockRivers['ganga'];

  const [alerts, setAlerts] = useState<PollutionAlert[]>([
    {
      id: 'alt-1',
      riverName: 'Ganga River',
      sourceName: 'Jajmau Tannery Cluster Kanpur',
      pollutant: 'Chromium & High BOD',
      severity: 'High',
      timestamp: '12 mins ago',
      affectedTowns: ['Kanpur', 'Unnao', 'Fatehpur'],
      estimatedArrivalTime: '+6 Hours',
      status: 'Active',
      precautions: ['Avoid direct bathing', 'Switch to alternate municipal intake wells', 'Boil drinking water thoroughly'],
    },
    {
      id: 'alt-2',
      riverName: 'Yamuna River',
      sourceName: 'Delhi Okhla Drainage Outfall',
      pollutant: 'Ammonia & Fecal Coliform',
      severity: 'Critical',
      timestamp: '45 mins ago',
      affectedTowns: ['New Delhi', 'Faridabad', 'Agra'],
      estimatedArrivalTime: '+12 Hours',
      status: 'Active',
      precautions: ['Halt raw water abstraction at Wazirabad', 'Activate tertiary water treatment plants'],
    },
  ]);

  const [simulationState, setSimulationState] = useState<SimulationState>({
    isActive: false,
    pollutantType: 'Industrial Chemical (BOD/COD)',
    concentrationPpm: 350,
    releaseQuantityTons: 75,
    flowVelocityKmh: 5.0,
    rainfallMm: 20,
    damReleaseCusecs: 4000,
    currentDistanceKm: 150,
    durationHours: 24,
    elapsedHours: 0,
  });

  const handleResolveAlert = (id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const handleTriggerScenario = (_scenarioNum: number) => {
    setIsSimulationMode(true);
    setActiveTab('simulation');
    setSimulationState((prev) => ({
      ...prev,
      isActive: true,
      elapsedHours: 2,
    }));
  };

  const handleResetSimulation = () => {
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
    <KineticGrid className="min-h-screen text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      <Navbar
        currentRole={currentRole}
        setRole={setRole}
        selectedRiver={selectedRiver}
        setSelectedRiverId={setSelectedRiverId}
        unreadAlertsCount={alerts.filter((a) => a.status === 'Active').length}
        onOpenAlerts={() => setActiveTab('alerts')}
        isSimulationMode={isSimulationMode}
        setIsSimulationMode={setIsSimulationMode}
        onResetSimulation={handleResetSimulation}
      />

      <div className="flex flex-1 overflow-hidden backdrop-blur-xs">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1 overflow-y-auto p-6 bg-slate-950/40"
        >
          <div className="max-w-7xl mx-auto">
            {activeTab === 'overview' && (
              <OverviewDashboard
                selectedRiver={selectedRiver}
                alerts={alerts}
                setActiveTab={setActiveTab}
              />
            )}
            {activeTab === 'explore' && (
              <ExploreRivers
                selectedRiver={selectedRiver}
                setSelectedRiverId={setSelectedRiverId}
              />
            )}
            {activeTab === 'mapping' && <RiverMapping selectedRiver={selectedRiver} />}
            {activeTab === 'industries' && <IndustriesView selectedRiver={selectedRiver} />}
            {activeTab === 'towns' && <TownsView selectedRiver={selectedRiver} />}
            {activeTab === 'rainfall' && <RainfallView selectedRiver={selectedRiver} />}
            {activeTab === 'dams' && <DamsView selectedRiver={selectedRiver} />}
            {activeTab === 'sensors' && <SensorMonitoring selectedRiver={selectedRiver} />}
            {activeTab === 'ai-detection' && <AIPollutionDetection selectedRiver={selectedRiver} />}
            {activeTab === 'prediction' && <PollutionPrediction selectedRiver={selectedRiver} />}
            {activeTab === 'simulation' && (
              <PollutionSimulation
                selectedRiver={selectedRiver}
                simulationState={simulationState}
                setSimulationState={setSimulationState}
              />
            )}
            {activeTab === 'planner' && <SensorDeploymentPlanner selectedRiver={selectedRiver} />}
            {activeTab === 'hardware' && <HardwareInventory />}
            {activeTab === 'alerts' && (
              <CommunityAlerts alerts={alerts} onResolveAlert={handleResolveAlert} />
            )}
            {activeTab === 'pipeline' && <DataPipeline />}
            {activeTab === 'scenarios' && (
              <SimulationScenarios onTriggerScenario={handleTriggerScenario} />
            )}
            {activeTab === 'reports' && <ReportsAnalytics selectedRiver={selectedRiver} />}
          </div>
        </motion.main>
      </div>
    </KineticGrid>
  );
}
