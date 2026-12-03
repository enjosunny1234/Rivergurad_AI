import React, { useState } from 'react';
import { RiverRoute } from '../../types';
import { FileSpreadsheet, Download, FileText, CheckCircle2 } from 'lucide-react';
import jsPDF from 'jspdf';

interface ReportsAnalyticsProps {
  selectedRiver: RiverRoute;
}

export const ReportsAnalytics: React.FC<ReportsAnalyticsProps> = ({ selectedRiver }) => {
  const [downloading, setDownloading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const generatePDFReport = () => {
    setDownloading(true);
    setTimeout(() => {
      const doc = new jsPDF();
      doc.setFontSize(20);
      doc.setTextColor(6, 182, 212);
      doc.text('RiverGuard AI - Environmental Water Quality Report', 14, 20);

      doc.setFontSize(12);
      doc.setTextColor(100, 100, 100);
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);

      doc.setFontSize(14);
      doc.setTextColor(30, 41, 59);
      doc.text(`River Basin: ${selectedRiver.name} (${selectedRiver.basin})`, 14, 40);
      doc.text(`Total Length: ${selectedRiver.lengthKm} km`, 14, 48);
      doc.text(`Source Glacier: ${selectedRiver.source}`, 14, 56);

      doc.text('Monitored Sensor Stations:', 14, 70);
      let y = 78;
      selectedRiver.sensors.forEach((s, idx) => {
        doc.setFontSize(10);
        doc.text(`${idx + 1}. ${s.name} - pH: ${s.readings.pH}, DO: ${s.readings.dissolvedOxygenMgL} mg/L, Status: ${s.status}`, 20, y);
        y += 8;
      });

      doc.text('Registered Industries & Risk Points:', 14, y + 10);
      y += 18;
      selectedRiver.industries.forEach((ind, idx) => {
        doc.setFontSize(10);
        doc.text(`${idx + 1}. ${ind.name} (${ind.category}) - Risk: ${ind.riskLevel}`, 20, y);
        y += 8;
      });

      doc.save(`RiverGuard_AI_Report_${selectedRiver.id}.pdf`);
      setDownloading(false);
      setSuccessMsg('PDF Report successfully generated and downloaded.');
      setTimeout(() => setSuccessMsg(''), 4000);
    }, 1000);
  };

  const generateCSVExport = () => {
    const headers = 'Station ID,Station Name,pH,Turbidity (NTU),Dissolved Oxygen (mg/L),Ammonia (mg/L),Status\n';
    const rows = selectedRiver.sensors
      .map(
        (s) =>
          `"${s.id}","${s.name}",${s.readings.pH},${s.readings.turbidityNtu},${s.readings.dissolvedOxygenMgL},${s.readings.ammoniaMgL},"${s.status}"`
      )
      .join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `RiverGuard_Telemetry_${selectedRiver.id}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSuccessMsg('CSV Telemetry dataset successfully exported.');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <FileSpreadsheet className="w-5 h-5 text-cyan-400 mr-2" />
            Reports & Environmental Analytics Export ({selectedRiver.name})
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Download certified water quality reports, sensor telemetry logs, and compliance assessments in PDF or CSV formats.
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="bg-emerald-500/15 border border-emerald-500/40 p-4 rounded-xl flex items-center space-x-3 text-emerald-300 text-xs">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="p-3 rounded-xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 w-fit mb-4">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Certified PDF Executive Report</h3>
            <p className="text-xs text-slate-400 mt-2">
              Comprehensive environmental summary including basin overview, sensor telemetry statistics, industrial risk analysis, and AI predictions.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <button
              onClick={generatePDFReport}
              disabled={downloading}
              className="w-full py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition shadow-lg shadow-cyan-500/20 flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>{downloading ? 'Compiling PDF Report...' : 'Download Executive PDF'}</span>
            </button>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 w-fit mb-4">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Raw IoT Telemetry CSV Export</h3>
            <p className="text-xs text-slate-400 mt-2">
              Time-series sensor records containing pH, turbidity, dissolved oxygen, ammonia, and electrical conductivity for offline analysis.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <button
              onClick={generateCSVExport}
              className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40 font-bold text-xs transition flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Export Raw Telemetry CSV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
