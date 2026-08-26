import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Search, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full z-10"
      >
        <div className="flex justify-center mb-8">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="h-24 w-24 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-500/20 shadow-[0_0_40px_8px_rgba(59,130,246,0.15)]"
          >
            <ShieldAlert size={48} />
          </motion.div>
        </div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-6xl font-extrabold text-white tracking-tight mb-6"
        >
          Cyber<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Guide</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-xl text-slate-300 mb-12 leading-relaxed max-w-xl mx-auto"
        >
          The existing system asks citizens to understand the reporting process. 
          We make the process understand <span className="text-white font-medium">you</span>.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button 
            onClick={() => navigate('/triage')}
            className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-4 px-8 rounded-xl transition-all shadow-lg shadow-blue-900/50 flex items-center justify-center gap-2 group"
          >
            Start a new report
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={() => navigate('/coming-soon')}
            className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 font-medium py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            <Search size={20} className="text-slate-400" />
            Track my complaint
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
