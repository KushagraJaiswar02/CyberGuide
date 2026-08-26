import { useParams, useNavigate } from 'react-router-dom';
import { useAppState } from '../state/AppStateProvider';
import { advanceStage } from '../state/logic';
import type { CaseStage } from '../state/types';
import { Check, Clock, ChevronRight, Home } from 'lucide-react';

const STAGE_CONFIG: Record<CaseStage, { label: string; desc: string }> = {
  submitted: { label: "Submitted", desc: "Your report has been received by the system." },
  received: { label: "Received", desc: "Forwarded to the relevant state nodal agency." },
  reviewed: { label: "Reviewed", desc: "Initial assessment by cyber cell." },
  assigned: { label: "Assigned", desc: "Assigned to an investigating officer." },
  investigation: { label: "Investigation", desc: "Active investigation with bank/service provider." },
  resolution: { label: "Resolution", desc: "Case resolved or closed." }
};

const STAGES_ORDER: CaseStage[] = ["submitted", "received", "reviewed", "assigned", "investigation", "resolution"];

export default function Tracking() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const { caseState, setCaseState } = useAppState();

  if (!caseState || caseState.acknowledgementNumber !== caseId) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-bold text-slate-900 mb-2">Report Not Found</h2>
        <p className="text-slate-600 mb-6">We couldn't find a report with that acknowledgement number.</p>
        <button onClick={() => navigate('/')} className="bg-blue-600 text-white px-6 py-2 rounded-lg">Return Home</button>
      </div>
    );
  }

  const handleAdvance = () => {
    setCaseState(prev => {
      if (!prev) return prev;
      const nextStage = advanceStage(prev.currentStage);
      if (nextStage === prev.currentStage) return prev; // already at end
      
      return {
        ...prev,
        currentStage: nextStage,
        stageHistory: [...prev.stageHistory, { stage: nextStage, timestamp: new Date().toISOString() }]
      };
    });
  };

  const currentStageIndex = STAGES_ORDER.indexOf(caseState.currentStage);

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => navigate('/')} className="text-slate-500 hover:text-slate-800 transition-colors">
            <Home size={20} />
          </button>
          <div className="bg-white px-4 py-1.5 rounded-full border border-slate-200 text-sm font-mono font-medium text-slate-700">
            {caseState.acknowledgementNumber}
          </div>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">Complaint Status</h1>
        <p className="text-slate-600 mb-10">Track the progress of your cyber fraud report.</p>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 mb-8 relative">
          <div className="absolute top-8 bottom-8 left-[39px] w-0.5 bg-slate-100 z-0"></div>
          
          <div className="space-y-8 relative z-10">
            {STAGES_ORDER.map((stageKey, index) => {
              const isCompleted = index < currentStageIndex;
              const isCurrent = index === currentStageIndex;
              const isFuture = index > currentStageIndex;
              
              const historyItem = caseState.stageHistory.find(h => h.stage === stageKey);

              return (
                <div key={stageKey} className={`flex gap-4 ${isFuture ? 'opacity-40' : ''}`}>
                  <div className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center border-2 ${
                    isCompleted ? 'bg-blue-600 border-blue-600 text-white' :
                    isCurrent ? 'bg-white border-blue-600 text-blue-600' :
                    'bg-white border-slate-300 text-slate-300'
                  }`}>
                    {isCompleted ? <Check size={16} strokeWidth={3} /> : 
                     isCurrent ? <div className="h-2.5 w-2.5 bg-blue-600 rounded-full animate-pulse"></div> : 
                     <div className="h-2 w-2 bg-slate-300 rounded-full"></div>}
                  </div>
                  <div className="pb-1">
                    <h3 className={`font-semibold ${isCurrent ? 'text-blue-900' : 'text-slate-900'}`}>
                      {STAGE_CONFIG[stageKey].label}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">{STAGE_CONFIG[stageKey].desc}</p>
                    {historyItem && (
                      <div className="flex items-center text-xs text-slate-400 mt-2 font-mono">
                        <Clock size={12} className="mr-1" />
                        {new Date(historyItem.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Manual control for Demo */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1">Demo Controls</p>
            <p className="text-sm text-amber-900">Manually advance the timeline</p>
          </div>
          <button 
            onClick={handleAdvance}
            disabled={currentStageIndex === STAGES_ORDER.length - 1}
            className="bg-amber-500 hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1 text-sm"
          >
            Advance Stage <ChevronRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}
