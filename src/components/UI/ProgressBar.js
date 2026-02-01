import React from 'react';
import { Flag } from 'lucide-react';

const ProgressBar = ({ current, total }) => {
  const percentage = Math.min(100, (current / total) * 100);
  
  return (
    <div className="w-full mb-8">
      <div className="flex justify-between items-end mb-2">
        <div className="flex flex-col">
             <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Progress</span>
             <span className="text-slate-400 font-bold text-lg">
                Question <span className="text-indigo-600">{current}</span><span className="text-slate-400 text-base">/{total}</span>
             </span>
        </div>
        <div className="text-indigo-600 font-bold bg-indigo-50 px-3 py-1 rounded-lg text-sm border border-indigo-100">
            {Math.round(percentage)}%
        </div>
      </div>
      
      <div className="relative w-full h-4 bg-slate-100 rounded-full overflow-visible">
        {/* Background track */}
        <div className="absolute top-0 left-0 w-full h-full bg-slate-100 rounded-full shadow-inner"></div>
        
        {/* Progress Fill */}
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-700 ease-out shadow-lg shadow-blue-500/30" 
          style={{ width: `${percentage}%` }}
        >
            {/* Shimmer Effect */}
            <div className="absolute inset-0 bg-white/20 w-full h-full animate-shimmer" style={{ backgroundSize: '200% 100%' }}></div>
        </div>
        
        {/* Finish Line Icon */}
        <div 
             className="absolute -right-3 -top-3 bg-white p-1.5 rounded-full border-2 border-slate-200 shadow-sm z-10 text-slate-400"
             style={{ left: `calc(100% - 12px)` }}
        >
            <Flag size={14} fill="currentColor" />
        </div>
      </div>
    </div>
  );
};

export default ProgressBar;
