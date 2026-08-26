import { useNavigate } from 'react-router-dom';
import { Construction, ArrowLeft } from 'lucide-react';

export default function ComingSoon() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-10">
        <div className="flex justify-center mb-6">
          <div className="h-16 w-16 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center">
            <Construction size={32} />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-slate-900 mb-3">
          Coming Soon
        </h1>
        <p className="text-slate-600 mb-8">
          This reporting flow is not yet available in the current demo build. Only the "Money was taken" flow is fully wired.
        </p>

        <button 
          onClick={() => navigate(-1)}
          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          <ArrowLeft size={18} />
          Go Back
        </button>
      </div>
    </div>
  );
}
