import React, { useState } from 'react';
import { UpgradePlan, Phase, Task } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell
} from 'recharts';
import { 
  Briefcase, 
  AlertTriangle, 
  FileText, 
  Clock, 
  ChevronRight, 
  Users, 
  ShieldAlert 
} from 'lucide-react';

interface PlanViewerProps {
  plan: UpgradePlan;
}

const PhaseTimeline: React.FC<{ phases: Phase[] }> = ({ phases }) => {
  const data = phases.map(p => ({
    name: p.name,
    duration: p.totalDuration,
    tasks: p.tasks.length
  }));

  return (
    <div className="h-64 w-full bg-white p-4 rounded-lg shadow-sm border border-slate-200">
      <h3 className="text-lg font-medium text-slate-800 mb-4">Phase Duration Estimate (Days)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} />
          <XAxis type="number" />
          <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
            itemStyle={{ color: '#1e293b' }}
          />
          <Bar dataKey="duration" name="Duration (Days)" radius={[0, 4, 4, 0]}>
             {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'][index % 4]} />
              ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const TaskList: React.FC<{ phase: Phase }> = ({ phase }) => {
  return (
    <div className="space-y-3">
      {phase.tasks.map((task) => (
        <div key={task.id} className="p-3 bg-slate-50 border border-slate-100 rounded-md hover:bg-slate-100 transition-colors">
          <div className="flex justify-between items-start mb-1">
            <h4 className="font-semibold text-slate-700 text-sm">{task.title}</h4>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              task.criticality === 'High' ? 'bg-red-100 text-red-700' :
              task.criticality === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-green-100 text-green-700'
            }`}>
              {task.criticality}
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-2">{task.description}</p>
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {task.durationDays}d</span>
            <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {task.role}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export const PlanViewer: React.FC<PlanViewerProps> = ({ plan }) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'risks' | 'hcm'>('timeline');
  const [expandedPhase, setExpandedPhase] = useState<string | null>(plan.phases[0]?.name || null);

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-xl p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-2">{plan.projectName}</h1>
        <p className="text-slate-300 max-w-3xl">{plan.executiveSummary}</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        <button 
          onClick={() => setActiveTab('timeline')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'timeline' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <div className="flex items-center gap-2"><Briefcase className="w-4 h-4" /> Timeline & Tasks</div>
        </button>
        <button 
          onClick={() => setActiveTab('risks')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'risks' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
           <div className="flex items-center gap-2"><ShieldAlert className="w-4 h-4" /> Risk Analysis</div>
        </button>
        <button 
          onClick={() => setActiveTab('hcm')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'hcm' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
           <div className="flex items-center gap-2"><FileText className="w-4 h-4" /> HCM Specifics</div>
        </button>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === 'timeline' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-3">
              <PhaseTimeline phases={plan.phases} />
            </div>
            
            <div className="lg:col-span-3 flex flex-col gap-4">
               {plan.phases.map((phase) => (
                 <div key={phase.name} className="border border-slate-200 rounded-lg bg-white overflow-hidden">
                   <button 
                    onClick={() => setExpandedPhase(expandedPhase === phase.name ? null : phase.name)}
                    className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
                   >
                     <div className="flex items-center gap-3">
                        <div className={`p-1.5 rounded bg-blue-100 text-blue-600`}>
                          <ChevronRight className={`w-4 h-4 transition-transform ${expandedPhase === phase.name ? 'rotate-90' : ''}`} />
                        </div>
                        <span className="font-semibold text-slate-700">{phase.name}</span>
                     </div>
                     <span className="text-sm text-slate-500 font-medium">{phase.totalDuration} days</span>
                   </button>
                   
                   {expandedPhase === phase.name && (
                     <div className="p-4 border-t border-slate-200">
                       <TaskList phase={phase} />
                     </div>
                   )}
                 </div>
               ))}
            </div>
          </div>
        )}

        {activeTab === 'risks' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plan.risks.map((risk, idx) => (
              <div key={idx} className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm flex flex-col">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{risk.category}</span>
                  <div className="flex gap-2">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${risk.probability === 'High' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}`}>Prob: {risk.probability}</span>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${risk.impact === 'High' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}`}>Imp: {risk.impact}</span>
                  </div>
                </div>
                <h4 className="font-semibold text-slate-800 mb-2">{risk.description}</h4>
                <div className="mt-auto pt-3 border-t border-slate-100">
                  <p className="text-sm text-slate-600"><span className="font-medium text-blue-600">Mitigation:</span> {risk.mitigation}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'hcm' && (
          <div className="space-y-4">
            {plan.hcmSpecifics.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-purple-600" />
                  {item.topic}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">{item.details}</p>
                
                {item.sapNotes.length > 0 && (
                  <div className="bg-slate-50 p-4 rounded-md">
                    <h5 className="text-sm font-semibold text-slate-700 mb-2">Relevant SAP Notes / Transactions:</h5>
                    <div className="flex flex-wrap gap-2">
                      {item.sapNotes.map((note, nIdx) => (
                        <span key={nIdx} className="px-2 py-1 bg-white border border-slate-200 rounded text-xs font-mono text-blue-600">
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
