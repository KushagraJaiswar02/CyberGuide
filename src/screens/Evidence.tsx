import { useNavigate } from 'react-router-dom';
import { useAppState } from '../state/AppStateProvider';
import type { EvidenceChecklist as EvidenceTypes } from '../state/types';
import { ArrowRight, ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Evidence() {
  const navigate = useNavigate();
  const { evidence, setEvidence } = useAppState();

  const toggleEvidence = (key: keyof EvidenceTypes) => {
    setEvidence(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const checklistItems: { key: keyof EvidenceTypes; label: string; desc: string }[] = [
    { key: 'transactionScreenshot', label: 'Transaction Screenshot', desc: 'Screenshot from your banking app showing the deduction.' },
    { key: 'bankSms', label: 'Bank SMS', desc: 'Screenshot of the SMS received from your bank.' },
    { key: 'upiReceipt', label: 'UPI Receipt', desc: 'Screenshot of the GPay/PhonePe/Paytm receipt if applicable.' },
    { key: 'conversationScreenshot', label: 'Chat Screenshots', desc: 'Any WhatsApp, Telegram, or SMS chats with the suspect.' },
    { key: 'suspectUpiId', label: "Suspect's Details", desc: 'Any screenshots showing their phone number, UPI ID, or bank account.' }
  ];

  const completedCount = Object.values(evidence).filter(Boolean).length;
  const totalCount = checklistItems.length;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors text-sm font-medium"
        >
          <ArrowLeft size={16} className="mr-1" /> Back
        </button>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">Evidence Checklist</h1>
        <p className="text-slate-600 mb-8">Tap to check off the evidence you have ready. You don't need all of it, but the more you have, the better.</p>

        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 mb-8">
          <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-100">
            <div>
              <h3 className="font-semibold text-slate-900">Gathered Evidence</h3>
              <p className="text-sm text-slate-500">{completedCount} of {totalCount} items ready</p>
            </div>
            <div className="h-16 w-16 rounded-full border-4 border-slate-100 flex items-center justify-center relative">
              <svg className="absolute inset-0 h-full w-full -rotate-90">
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8%"
                  className="text-blue-600 transition-all duration-500 ease-out"
                  strokeDasharray={`${(completedCount / totalCount) * 100} 100`}
                  pathLength="100"
                />
              </svg>
              <span className="font-bold text-slate-800 text-sm">{completedCount}/{totalCount}</span>
            </div>
          </div>

          <div className="space-y-4">
            {checklistItems.map((item, index) => (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                key={item.key}
                onClick={() => toggleEvidence(item.key)}
                className={`w-full text-left p-4 rounded-xl border flex items-start gap-4 transition-all ${
                  evidence[item.key] 
                    ? 'border-blue-200 bg-blue-50/50' 
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="shrink-0 mt-0.5">
                  <AnimatePresence mode="wait">
                    {evidence[item.key] ? (
                      <motion.div key="checked" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <CheckCircle2 className="text-blue-600" />
                      </motion.div>
                    ) : (
                      <motion.div key="unchecked" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Circle className="text-slate-300" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div>
                  <h4 className={`font-medium transition-colors ${evidence[item.key] ? 'text-blue-900' : 'text-slate-900'}`}>
                    {item.label}
                  </h4>
                  <p className={`text-sm mt-1 transition-colors ${evidence[item.key] ? 'text-blue-700/80' : 'text-slate-500'}`}>
                    {item.desc}
                  </p>
                  <AnimatePresence>
                    {evidence[item.key] && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="inline-flex items-center text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          mock_{item.key}_file.jpg
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            onClick={() => navigate('/summary')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-colors flex items-center gap-2"
          >
            Review Report
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
