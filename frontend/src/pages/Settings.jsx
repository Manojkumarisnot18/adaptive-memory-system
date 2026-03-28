import React, { useState } from 'react';
import { Settings as SettingsIcon, Trash2, Clock, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = ({ doomMode, setDoomMode }) => {
  const [demoMode, setDemoMode] = useState(true);

  const handleReset = () => {
    if (window.confirm("Warning: This will clear your current session. Your study data will remain safe. Proceed?")) {
        localStorage.clear();
        toast.success('App data reset successfully');
        setTimeout(() => window.location.reload(), 1000);
    }
  };

  return (
    <div className="px-10 py-12 max-w-[1500px] mx-auto animate-fade-in">
      <div className="flex items-center gap-6 mb-16">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100 shadow-sm">
            <SettingsIcon size={24} strokeWidth={3} />
        </div>
        <div className="flex flex-col">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase leading-none">Settings</h1>
            <p className="text-[10px] uppercase font-black tracking-[0.3em] text-slate-400 mt-3.5">Manage how you study</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white p-12 rounded-[45px] border border-slate-100 shadow-sm space-y-10 flex flex-col justify-between group transition-all hover:border-slate-200">
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-5">
                 <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:scale-110 transition-transform">
                    <Clock size={24} strokeWidth={2.5} />
                 </div>
                 <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest">Study Speed</h3>
              </div>
              <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${demoMode ? 'bg-emerald-100 text-emerald-600 shadow-sm shadow-emerald-500/10 animate-pulse' : 'bg-slate-100 text-slate-400'}`}>
                {demoMode ? 'FAST MODE' : 'NORMAL MODE'}
              </div>
           </div>
           
           <p className="text-sm text-slate-500 leading-relaxed font-bold tracking-tight">The clock is currently set to "Fast Mode" for learning sessions. This helps you review items more frequently.</p>

           <div className="bg-slate-50 p-8 rounded-3xl space-y-5 font-black uppercase text-[10px] tracking-widest text-slate-400 border border-slate-100/50">
                <div className="flex justify-between items-center">
                    <span className="opacity-60">1 Day</span> 
                    <span className="text-slate-900 tracking-normal border border-slate-200 bg-white px-3 py-1 rounded-lg">1 Minute</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="opacity-60">3 Days</span> 
                    <span className="text-slate-900 tracking-normal border border-slate-200 bg-white px-3 py-1 rounded-lg">3 Minutes</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="opacity-60">10 Days</span> 
                    <span className="text-slate-900 tracking-normal border border-slate-200 bg-white px-3 py-1 rounded-lg">10 Minutes</span>
                </div>
           </div>

           <button 
             onClick={() => setDemoMode(!demoMode)}
             className={`w-full py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-3 transition-all active:scale-[0.98] ${demoMode ? 'bg-slate-900 text-white hover:bg-black' : 'bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-500/20'}`}
           >
             <Zap size={16} strokeWidth={3} /> {demoMode ? 'Switch to Normal Mode' : 'Switch to Fast Mode'}
           </button>
        </div>

         <div className="bg-white p-12 rounded-[45px] border border-slate-100 shadow-sm space-y-10 flex flex-col justify-between group transition-all hover:border-slate-200">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-5">
                  <div className="p-3 bg-red-50 text-red-600 rounded-2xl group-hover:scale-110 transition-transform">
                     <Zap size={24} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest">Doom Mode</h3>
               </div>
               <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${doomMode ? 'bg-red-600 text-white shadow-lg shadow-red-500/50 animate-pulse' : 'bg-slate-100 text-slate-400'}`}>
                 {doomMode ? 'ACTIVE' : 'INACTIVE'}
               </div>
            </div>
            
            <p className="text-sm text-slate-500 leading-relaxed font-bold tracking-tight">High-intensity study mode. Darker theme, higher stakes, and zero distractions.</p>

            <button 
              onClick={() => {
                setDoomMode(!doomMode);
                if (!doomMode) toast.error('DOOM MODE ACTIVATED 💀', { icon: '🔥', style: { background: '#000', color: '#ff0000', border: '2px solid #ff0000' } });
                else toast.success('Doom mode deactivated. Resting...', { icon: '🛡️' });
              }}
              className={`w-full py-5 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-3 transition-all active:scale-[0.98] ${doomMode ? 'bg-black text-red-500 hover:bg-slate-900 border-2 border-red-900' : 'bg-red-600 text-white hover:bg-red-700 shadow-xl shadow-red-500/20'}`}
            >
              <Zap size={16} strokeWidth={3} /> {doomMode ? 'Deactivate High Stakes' : 'Activate Doom Mode'}
            </button>
         </div>

         <div className="bg-red-50/20 border border-red-100 p-12 rounded-[45px] space-y-10 flex flex-col justify-between group transition-all hover:bg-red-50/40">
            <div className="flex items-center gap-5">
                <div className="p-3 bg-red-100 text-red-600 rounded-2xl group-hover:rotate-12 transition-transform">
                    <Trash2 size={24} strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-black text-slate-900 uppercase tracking-widest">Reset App</h3>
            </div>
            
            <p className="text-sm text-slate-600 leading-relaxed font-bold tracking-tight">Need a fresh start? This will reset your current browser session. Your study lessons in our database will still be safe.</p>

            <button 
              onClick={handleReset}
              className="w-full py-5 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all active:scale-[0.98] flex items-center justify-center gap-3"
            >
              <Trash2 size={16} strokeWidth={3} /> Clear Current Session
            </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
