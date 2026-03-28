import React from 'react';

const StrengthBar = ({ strength }) => {
  const getProgress = (s) => Math.min((s / 5) * 100, 100);
  const getStrengthColor = (s) => {
    if (s <= 2) return 'bg-red-500';
    if (s <= 4) return 'bg-yellow-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#9ca3af]">
        <span>Memory Strength</span>
        <span className="text-[#4b5563]">LVL {strength}</span>
      </div>
      <div className="h-2 w-full bg-[#f1f5f9] rounded-full overflow-hidden border border-[#e2e8f0]/50">
        <div 
          className={`h-full ${getStrengthColor(strength)} transition-all duration-1000 ease-out shadow-sm`}
          style={{ width: `${getProgress(strength)}%` }}
        ></div>
      </div>
    </div>
  );
};

export default StrengthBar;
