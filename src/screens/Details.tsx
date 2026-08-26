import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppState } from '../state/AppStateProvider';
import { ArrowRight, ArrowLeft } from 'lucide-react';

export default function Details() {
  const navigate = useNavigate();
  const { incident, setIncident } = useAppState();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/evidence');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setIncident(prev => ({
      ...prev,
      [name]: name === 'amount' ? (value ? Number(value) : null) : value
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-2xl mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors text-sm font-medium"
        >
          <ArrowLeft size={16} className="mr-1" /> Back
        </button>

        <h1 className="text-3xl font-bold text-slate-900 mb-2">Incident Details</h1>
        <p className="text-slate-600 mb-8">Please provide as much information as you can. It's okay if you don't have all the details yet.</p>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="dateTime" className="block text-sm font-medium text-slate-700">When did this happen?</label>
              <input 
                type="datetime-local" 
                id="dateTime" 
                name="dateTime"
                value={incident.dateTime}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="amount" className="block text-sm font-medium text-slate-700">Amount deducted (₹)</label>
              <input 
                type="number" 
                id="amount" 
                name="amount"
                placeholder="e.g. 5000"
                value={incident.amount || ''}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="channel" className="block text-sm font-medium text-slate-700">How was the money taken?</label>
            <select 
              id="channel" 
              name="channel"
              value={incident.channel || ''}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
            >
              <option value="" disabled>Select an option</option>
              <option value="upi">UPI</option>
              <option value="bank">Bank Transfer (IMPS/NEFT/RTGS)</option>
              <option value="card">Credit/Debit Card</option>
              <option value="wallet">Digital Wallet</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="bankOrProvider" className="block text-sm font-medium text-slate-700">Your Bank or App</label>
            <input 
              type="text" 
              id="bankOrProvider" 
              name="bankOrProvider"
              placeholder="e.g. HDFC Bank, PhonePe, Paytm"
              value={incident.bankOrProvider}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="transactionId" className="block text-sm font-medium text-slate-700">Transaction ID / UTR (if known)</label>
            <input 
              type="text" 
              id="transactionId" 
              name="transactionId"
              placeholder="12-digit UTR or Txn ID"
              value={incident.transactionId}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="suspectIdentifier" className="block text-sm font-medium text-slate-700">Suspect's Details (if known)</label>
            <input 
              type="text" 
              id="suspectIdentifier" 
              name="suspectIdentifier"
              placeholder="e.g. Scammer's UPI ID or Phone Number"
              value={incident.suspectIdentifier}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="pt-4 flex justify-end border-t border-slate-100">
            <button 
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition-colors flex items-center gap-2"
            >
              Continue to Evidence
              <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
