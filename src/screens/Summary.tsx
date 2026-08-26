import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../state/AppStateProvider';
import { generateSummary, calculateReadiness } from '../state/logic';
import { ArrowRight, ArrowLeft, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Summary() {
  const navigate = useNavigate();
  const { incident, evidence } = useAppState();
  const [summaryText, setSummaryText] = useState('');
  
  useEffect(() => {
    setSummaryText(generateSummary(incident));
  }, [incident]);

  const readiness = calculateReadiness(incident, evidence);
  
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors text-sm font-medium"
        >
          <ArrowLeft size={16} className="mr-1" /> Back
        </button>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">Review your report</h1>
        <p className="text-slate-600 mb-8">We've generated a formal complaint based on your answers. You can edit this text before submitting.</p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="bg-slate-50 border-b border-slate-200 p-4 flex items-center gap-2">
              <FileText size={18} className="text-slate-500" />
              <span className="font-medium text-slate-700">Incident Narrative</span>
            </div>
            <div className="p-1 grow flex flex-col">
              <textarea 
                value={summaryText}
                onChange={(e) => setSummaryText(e.target.value)}
                className="w-full h-64 p-5 resize-none outline-none text-slate-700 leading-relaxed rounded-xl"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col">
            <h3 className="font-semibold text-slate-900 mb-4">Report Readiness</h3>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-slate-700">Completeness</span>
                <span className="font-bold text-blue-600">{readiness}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${readiness}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-3 mt-auto">
              <div className="flex gap-2 text-sm">
                {readiness >= 80 ? (
                  <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                ) : (
                  <AlertCircle size={18} className="text-amber-500 shrink-0" />
                )}
                <span className={readiness >= 80 ? 'text-slate-700' : 'text-slate-600'}>
                  {readiness >= 80 
                    ? "Your report is highly detailed and ready for submission." 
                    : "You can submit this now, but adding more details later will help the investigation."}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            onClick={() => navigate('/submit')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-colors flex items-center gap-2"
          >
            File Complaint
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
