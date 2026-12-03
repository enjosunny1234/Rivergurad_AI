import React from 'react';
import { PlayCircle, ShieldAlert, CloudRain, Waves, Activity, Bell } from 'lucide-react';

interface SimulationScenariosProps {
  onTriggerScenario: (scenarioNum: number) => void;
}

export const SimulationScenarios: React.FC<SimulationScenariosProps> = ({ onTriggerScenario }) => {
  const scenarios = [
    {
      id: 1,
      title: 'Scenario 1: Industrial Effluent Discharge Spike',
      desc: 'Simulate unexpected release of untreated tannery chemical waste upstream of Kanpur, triggering high BOD/COD and heavy metal spikes.',
      icon: Activity,
      color: 'from-amber-600 to-orange-600',
    },
    {
      id: 2,
      title: 'Scenario 2: Heavy Monsoon Precipitation Runoff',
      desc: 'Simulate 120mm rainfall cloudburst causing massive soil erosion, turbidity surge, and agricultural fertilizer runoff.',
      icon: CloudRain,
      color: 'from-cyan-600 to-blue-600',
    },
    {
      id: 3,
      title: 'Scenario 3: Strategic Dam Water Release',
      desc: 'Simulate Tehri/Barrage water release of 25,000 cusecs to flush stagnant pollutant plumes and restore downstream dissolved oxygen.',
      icon: Waves,
      color: 'from-blue-600 to-indigo-600',
    },
    {
      id: 4,
      title: 'Scenario 4: Critical Dissolved Oxygen Depletion',
      desc: 'Simulate high organic load leading to severe oxygen sag (&lt; 2.5 mg/L), threatening aquatic biodiversity and fish stock.',
      icon: ShieldAlert,
      color: 'from-rose-600 to-pink-600',
    },
    {
      id: 5,
      title: 'Scenario 5: Automated Community Early Warning',
      desc: 'Simulate automated SMS, WhatsApp, and dashboard broadcast warning downstream municipal water intake stations of incoming contamination.',
      icon: Bell,
      color: 'from-purple-600 to-violet-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <h2 className="text-xl font-bold text-white flex items-center">
          <PlayCircle className="w-5 h-5 text-cyan-400 mr-2" />
          Interactive Demonstration Scenarios
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Execute pre-configured environmental stress scenarios to test AI detection, plume dispersion, and early-warning dispatch.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scenarios.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-tr ${s.color} text-white shadow-lg`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                    Scenario 0{s.id}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{s.title}</h3>
                <p className="text-xs text-slate-400 mt-2">{s.desc}</p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-800">
                <button
                  onClick={() => onTriggerScenario(s.id)}
                  className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 font-bold text-xs transition flex items-center justify-center space-x-2"
                >
                  <PlayCircle className="w-4 h-4 text-cyan-400" />
                  <span>Run Scenario Demo</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
