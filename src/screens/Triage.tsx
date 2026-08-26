import { useNavigate } from 'react-router-dom';
import { useAppState } from '../state/AppStateProvider';
import type { TriageCategory } from '../state/types';
import { 
  CreditCard, 
  MessageSquareWarning, 
  Unlock, 
  UserX, 
  Megaphone, 
  Globe, 
  HelpCircle 
} from 'lucide-react';

export default function Triage() {
  const navigate = useNavigate();
  const { setIncident } = useAppState();

  const options: { id: TriageCategory; label: string; icon: any; route: string }[] = [
    { id: 'money_taken', label: 'Money was taken', icon: CreditCard, route: '/immediate-action' },
    { id: 'scammed', label: 'Scammed', icon: MessageSquareWarning, route: '/coming-soon' },
    { id: 'hacked', label: 'Hacked', icon: Unlock, route: '/coming-soon' },
    { id: 'impersonation', label: 'Impersonation', icon: UserX, route: '/coming-soon' },
    { id: 'harassment', label: 'Harassment', icon: Megaphone, route: '/coming-soon' },
    { id: 'suspicious_site', label: 'Suspicious site', icon: Globe, route: '/coming-soon' },
    { id: 'not_sure', label: 'Not sure', icon: HelpCircle, route: '/coming-soon' },
  ];

  const handleSelect = (option: typeof options[0]) => {
    setIncident(prev => ({ ...prev, category: option.id }));
    navigate(option.route);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">What happened?</h1>
        <p className="text-slate-600 mb-8">Select the option that best describes your situation. If you're unsure, we can help you figure it out.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {options.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.id}
                onClick={() => handleSelect(option)}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex flex-col items-center text-center gap-4 group"
              >
                <div className="h-14 w-14 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <Icon size={28} />
                </div>
                <span className="font-medium text-slate-800">{option.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  );
}
