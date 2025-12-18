
import React, { useState } from 'react';
import { UpgradeParams } from '../types';
import { Server, Calendar, Layers, CheckCircle, Clock } from 'lucide-react';

interface InputFormProps {
  onSubmit: (params: UpgradeParams) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [params, setParams] = useState<UpgradeParams>({
    currentVersion: 'S/4HANA 2021 FPS02',
    targetVersion: 'S/4HANA 2023 FPS00',
    systemId: 'HCP',
    landscapeSize: 'Medium (Dev/QaS/Prd)',
    includeFiori: true,
    parallelPayroll: true,
    parallelTimeManagement: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(params);
  };

  const inputClasses = "w-full px-3 py-2 bg-indigo-50/30 border border-indigo-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-all placeholder-indigo-300";
  const labelClasses = "block text-sm font-semibold text-slate-700 mb-1";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Server className="w-5 h-5 text-indigo-600" />
        Configurazione Sistema
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClasses}>Versione Attuale</label>
            <input
              type="text"
              required
              className={inputClasses}
              value={params.currentVersion}
              onChange={(e) => setParams({ ...params, currentVersion: e.target.value })}
              placeholder="es. S/4HANA 2021"
            />
          </div>
          <div>
            <label className={labelClasses}>Versione Target</label>
            <input
              type="text"
              required
              className={inputClasses}
              value={params.targetVersion}
              onChange={(e) => setParams({ ...params, targetVersion: e.target.value })}
              placeholder="es. S/4HANA 2023 FPS02"
            />
          </div>
          <div>
            <label className={labelClasses}>System ID (SID)</label>
            <input
              type="text"
              required
              className={`${inputClasses} uppercase font-mono`}
              value={params.systemId}
              onChange={(e) => setParams({ ...params, systemId: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClasses}>Dimensione Landscape</label>
            <select
              className={inputClasses}
              value={params.landscapeSize}
              onChange={(e) => setParams({ ...params, landscapeSize: e.target.value as any })}
            >
              <option value="Small (Dev/Prd)">Piccolo (Dev/Prd)</option>
              <option value="Medium (Dev/QaS/Prd)">Medio (Dev/QaS/Prd)</option>
              <option value="Large (N+1 Landscape)">Grande (Landscape N+1)</option>
            </select>
          </div>
        </div>

        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer p-3 border border-indigo-100 rounded-lg hover:bg-indigo-50 transition-colors">
            <input
              type="checkbox"
              className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              checked={params.includeFiori}
              onChange={(e) => setParams({ ...params, includeFiori: e.target.checked })}
            />
            <span className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Layers className="w-4 h-4 text-slate-500" /> Includi Fiori Frontend Server
            </span>
          </label>
          
          <label className="flex items-center gap-3 cursor-pointer p-3 border border-indigo-100 rounded-lg hover:bg-indigo-50 transition-colors">
            <input
              type="checkbox"
              className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              checked={params.parallelPayroll}
              onChange={(e) => setParams({ ...params, parallelPayroll: e.target.checked })}
            />
            <span className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-slate-500" /> Parallelo Payroll (Paghe)
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer p-3 border border-indigo-100 rounded-lg hover:bg-indigo-50 transition-colors">
            <input
              type="checkbox"
              className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              checked={params.parallelTimeManagement}
              onChange={(e) => setParams({ ...params, parallelTimeManagement: e.target.checked })}
            />
            <span className="text-sm font-medium text-slate-700 flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-500" /> Parallelo Time Management (Tempi)
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 mt-2 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2 ${
            isLoading 
              ? 'bg-indigo-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-indigo-200'
          }`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Elaborazione in corso...
            </>
          ) : (
            <>
              <CheckCircle className="w-5 h-5" />
              Genera Piano di Upgrade
            </>
          )}
        </button>
      </form>
    </div>
  );
};
