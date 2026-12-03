import React from 'react';
import { CpuIcon, ShieldCheck } from 'lucide-react';

export const HardwareInventory: React.FC = () => {
  const hardwareItems = [
    {
      name: 'ESP32 / Industrial IoT Gateway Controller',
      category: 'Microcontroller',
      range: 'Wi-Fi / LoRaWAN / BLE',
      price: '$18.50',
      specs: 'Dual-core Tensilica LX6 microprocessor, ultra-low power co-processor, IP67 waterproof housing support.',
    },
    {
      name: 'Industrial pH & Temperature Probe',
      category: 'Water Quality Sensor',
      range: '0.0 - 14.0 pH | -10°C to 80°C',
      price: '$65.00',
      specs: 'Glass electrode with built-in PT100 temperature compensation and RS485 Modbus output.',
    },
    {
      name: 'Optical Dissolved Oxygen (DO) Sensor',
      category: 'Water Quality Sensor',
      range: '0 to 20 mg/L',
      price: '$240.00',
      specs: 'Luminescent fluorescence quenching technology, minimal maintenance, self-cleaning wiper.',
    },
    {
      name: 'Turbidity & Total Suspended Solids (TSS) Sensor',
      category: 'Water Quality Sensor',
      range: '0 to 4000 NTU',
      price: '$120.00',
      specs: '90° scattered light infrared LED method, compliant with ISO 7027 standards.',
    },
    {
      name: 'LoRaWAN Long-Range Transceiver Module',
      category: 'Communication',
      range: 'Up to 15 km line-of-sight',
      price: '$22.00',
      specs: '868/915 MHz frequency band, AES-128 secure encryption for remote riverbank telemetry.',
    },
    {
      name: 'Solar Power Supply & LiFePO4 Battery Unit',
      category: 'Power Management',
      range: '12V 20W Monocrystalline Panel + 12Ah Battery',
      price: '$85.00',
      specs: 'Smart MPPT solar charge controller ensuring 7-day autonomous operation without direct sunlight.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <CpuIcon className="w-5 h-5 text-cyan-400 mr-2" />
            Sensor Hardware Inventory & Technical Specs
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Low-cost IoT prototype specifications and commercial supplier estimates for river station deployment.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hardwareItems.map((item) => (
          <div
            key={item.name}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                  {item.category}
                </span>
                <span className="text-sm font-bold text-emerald-400">{item.price}</span>
              </div>

              <h3 className="text-base font-bold text-white">{item.name}</h3>
              <p className="text-xs text-cyan-300 mt-1 font-medium">{item.range}</p>
              <p className="text-xs text-slate-300 mt-3">{item.specs}</p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
              <span>Prototype Ready:</span>
              <span className="text-emerald-400 font-semibold flex items-center">
                <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Verified
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
