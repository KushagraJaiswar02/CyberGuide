import { useNavigate } from 'react-router-dom';
import { PhoneCall, AlertTriangle, ArrowRight, ShieldCheck, XOctagon } from 'lucide-react';

export default function ImmediateAction() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 flex justify-center">
      <div className="max-w-2xl w-full">
        <div className="bg-red-50 text-red-800 p-4 rounded-xl flex items-start gap-3 mb-8">
          <AlertTriangle className="shrink-0 mt-0.5" />
          <div>
            <h2 className="font-semibold text-red-900">This may involve financial cyber fraud.</h2>
            <p className="text-sm mt-1">If money was recently taken, time is critical. You should contact the National Cyber Crime Reporting Portal helpline immediately.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
          <div className="bg-slate-900 text-white p-8 text-center">
            <h3 className="text-lg font-medium text-slate-300 mb-2">National Helpline</h3>
            <div className="text-6xl font-bold tracking-tight mb-4 flex items-center justify-center gap-4">
              <PhoneCall size={48} />
              1930
            </div>
            <p className="text-slate-400 text-sm max-w-sm mx-auto">Call immediately to freeze the fraudulent transaction if it happened within the last 24 hours.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2 mb-4">
              <ShieldCheck className="text-green-600" /> Do this now
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex gap-2"><div className="h-1.5 w-1.5 rounded-full bg-green-500 shrink-0 mt-1.5"></div> Contact your bank to block your cards/UPI.</li>
              <li className="flex gap-2"><div className="h-1.5 w-1.5 rounded-full bg-green-500 shrink-0 mt-1.5"></div> Take screenshots of all transactions and chats.</li>
              <li className="flex gap-2"><div className="h-1.5 w-1.5 rounded-full bg-green-500 shrink-0 mt-1.5"></div> Note down the exact time and amount.</li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2 mb-4">
              <XOctagon className="text-red-500" /> Do not do this
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex gap-2"><div className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0 mt-1.5"></div> Do not delete any messages or call logs.</li>
              <li className="flex gap-2"><div className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0 mt-1.5"></div> Do not engage further with the scammer.</li>
              <li className="flex gap-2"><div className="h-1.5 w-1.5 rounded-full bg-red-400 shrink-0 mt-1.5"></div> Do not share any OTPs with anyone.</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between bg-blue-50 p-6 rounded-xl border border-blue-100">
          <div className="mb-4 sm:mb-0">
            <h4 className="font-semibold text-blue-900">Have you called 1930?</h4>
            <p className="text-sm text-blue-700">You can continue preparing your report while you wait.</p>
          </div>
          <button 
            onClick={() => navigate('/details')}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shrink-0"
          >
            Continue preparing report
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
