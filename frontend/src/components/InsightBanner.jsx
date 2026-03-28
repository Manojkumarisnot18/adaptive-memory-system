import React from 'react';
import { AlertCircle, BrainCircuit } from 'lucide-react';

const InsightBanner = ({ dueCount }) => {
  if (dueCount === 0) return null;

  return (
    <div className="w-full bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-10 flex items-center justify-between group overflow-hidden relative shadow-sm transition-all duration-300 hover:shadow-md animate-fade-in mx-4">
      <div className="flex items-center gap-4 relative z-10">
        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg animate-pulse-light">
            <AlertCircle size={20} />
        </div>
        <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-blue-500 leading-none mb-1.5">Study Alert 👋</span>
            <p className="text-slate-900 font-bold leading-none tracking-tight text-sm">⚠️ You have {dueCount} topic{dueCount > 1 ? 's' : ''} to revise now</p>
        </div>
      </div>
      <div className="text-blue-500/50 hidden md:flex items-center gap-2 group-hover:text-blue-600 transition-colors relative z-10">
        <span className="text-[10px] font-bold uppercase tracking-widest">Keep going!</span>
        <BrainCircuit size={16} />
      </div>
    </div>
  );
};

export default InsightBanner;
