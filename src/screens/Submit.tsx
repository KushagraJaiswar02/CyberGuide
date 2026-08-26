import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../state/AppStateProvider';
import { CheckCircle, Loader2 } from 'lucide-react';

export default function Submit() {
  const navigate = useNavigate();
  const { submitCase, caseState } = useAppState();
  const [isSubmitting, setIsSubmitting] = useState(true);

  useEffect(() => {
    // Simulate network delay
    const timer = setTimeout(() => {
      submitCase();
      setIsSubmitting(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [submitCase]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-10 text-center">
        {isSubmitting ? (
          <div className="flex flex-col items-center">
            <Loader2 size={48} className="text-blue-600 animate-spin mb-6" />
            <h2 className="text-xl font-bold text-slate-900 mb-2">Filing your report...</h2>
            <p className="text-slate-500">Securely generating your acknowledgement number.</p>
          </div>
        ) : (
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
            <div className="h-20 w-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <CheckCircle size={40} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Complaint Filed</h2>
            <p className="text-slate-600 mb-6">Your report has been successfully recorded in the National Cyber Crime Reporting Portal.</p>
            
            <div className="bg-slate-50 border border-slate-200 w-full rounded-xl p-4 mb-8">
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Acknowledgement Number</p>
              <p className="text-2xl font-mono font-bold text-slate-900">{caseState?.acknowledgementNumber}</p>
            </div>

            <button 
              onClick={() => navigate(`/tracking/${caseState?.acknowledgementNumber}`)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors"
            >
              Track Status
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
