import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { PlanViewer } from './components/PlanViewer';
import { UpgradeParams, UpgradePlan } from './types';
import { generateUpgradePlan } from './services/geminiService';
import { Activity, LayoutGrid } from 'lucide-react';

const App: React.FC = () => {
  const [plan, setPlan] = useState<UpgradePlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (params: UpgradeParams) => {
    setIsLoading(true);
    setError(null);
    setPlan(null);
    try {
      const generatedPlan = await generateUpgradePlan(params);
      setPlan(generatedPlan);
    } catch (err: any) {
      console.error(err);
      setError("Failed to generate plan. Please verify API Key or try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <LayoutGrid className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">SAP S/4HANA Upgrade Assistant</h1>
              <p className="text-xs text-slate-500 font-medium">HCM Module Specialist</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-1">
               <Activity className="w-4 h-4 text-green-500" />
               <span>System Status: Online</span>
            </div>
            <span className="bg-slate-100 px-3 py-1 rounded-full text-xs font-mono border border-slate-200">
               v1.0.4
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Welcome / Benvenuto</h3>
              <p className="text-sm text-blue-800 leading-relaxed">
                This tool uses Gemini AI to structure your Support Package upgrade. 
                Enter your system details below. The plan will be generated in Italian as requested.
              </p>
            </div>
            <InputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>

          {/* Right Column: Output */}
          <div className="lg:col-span-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                {error}
              </div>
            )}

            {!plan && !isLoading && !error && (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 p-12 border-2 border-dashed border-slate-200 rounded-xl">
                <LayoutGrid className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-lg font-medium">Ready to Plan</p>
                <p className="text-sm">Configure your landscape on the left to begin.</p>
              </div>
            )}

            {plan && (
              <div className="animate-fade-in-up">
                <PlanViewer plan={plan} />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

// Helper icon for error state
function AlertTriangle(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

export default App;
