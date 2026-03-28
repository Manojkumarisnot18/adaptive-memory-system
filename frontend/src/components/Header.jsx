import React, { useState, useRef, useEffect } from 'react';
import { Search, Plus, Bell, User, LogOut, Shield, Settings, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Header = ({ onAddClick, dueLessons = [] }) => {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) setShowNotif(false);
      if (profileRef.current && !profileRef.current.contains(event.target)) setShowProfile(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full px-10 py-6 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between">
      <div className="flex items-center gap-6 flex-grow max-w-2xl">
        <div className="relative w-full group">
          <Search size={16} strokeWidth={2.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
          <input 
            type="text" 
            placeholder="Search for lessons..." 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-[2.75rem] pr-5 py-3 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-blue-100/50 focus:border-blue-400/50 transition-all font-medium"
          />
        </div>
      </div>

      <div className="flex items-center gap-6 pl-10">
        <div className="flex items-center gap-3 text-slate-400 hidden md:flex">
            
            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
                <button 
                  onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
                  className={`p-2.5 rounded-xl transition-all relative group ${showNotif ? 'bg-blue-50 text-blue-600' : 'hover:bg-slate-100/80 hover:text-slate-900'}`}
                >
                    <Bell size={18} strokeWidth={2.5} />
                    {dueLessons.length > 0 && (
                        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white group-hover:animate-ping"></span>
                    )}
                </button>

                {showNotif && (
                    <div className="absolute right-0 mt-3 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="flex justify-between items-center mb-4 px-2">
                             <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Study Reminder</h4>
                             <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-lg">{dueLessons.length} Ready</span>
                        </div>
                        <div className="max-h-64 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                            {dueLessons.length > 0 ? (
                                dueLessons.map((l, idx) => (
                                    <div key={idx} className="p-3 bg-slate-50 hover:bg-slate-100 rounded-xl cursor-pointer transition-colors border border-transparent hover:border-slate-200 flex items-center gap-3" onClick={() => navigate('/')}>
                                         <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                                            <BookOpen size={16} />
                                         </div>
                                         <div className="flex flex-col overflow-hidden">
                                            <span className="text-xs font-bold text-slate-900 truncate">{l.topic}</span>
                                            <span className="text-[10px] text-slate-500 font-medium tracking-tight">Time to review this topic</span>
                                         </div>
                                    </div>
                                ))
                            ) : (
                                <div className="py-8 text-center text-slate-400 text-[10px] font-black uppercase tracking-widest">
                                    All topics mastered 😌
                                </div>
                            )}
                        </div>
                        <button 
                          onClick={() => { navigate('/'); setShowNotif(false); }} 
                          className="w-full mt-4 py-2.5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-black transition-all"
                        >
                            Open Dashboard
                        </button>
                    </div>
                )}
            </div>

            {/* Profile */}
            <div className="relative" ref={profileRef}>
                <button 
                  onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
                  className={`p-2.5 rounded-xl transition-all ${showProfile ? 'bg-blue-50 text-blue-600' : 'hover:bg-slate-100/80 hover:text-slate-900'}`}
                >
                    <User size={18} strokeWidth={2.5} />
                </button>

                {showProfile && (
                    <div className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-2xl shadow-2xl p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="p-4 border-b border-slate-100 mb-2">
                            <p className="text-sm font-black text-slate-900">My Profile</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Plan: Free</p>
                        </div>
                        <button onClick={() => { navigate('/'); setShowProfile(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
                            <User size={16} /> My Profile
                        </button>
                        <button onClick={() => { navigate('/settings'); setShowProfile(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
                            <Settings size={16} /> Settings
                        </button>

                        <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
                            <Shield size={16} /> My Data
                        </button>
                        <div className="p-2 mt-2 border-t border-slate-100">
                            <button className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all">
                                <LogOut size={16} /> Log Out
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>

        <button
          onClick={onAddClick}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3 rounded-xl transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-blue-600/10 active:scale-[0.98] group relative overflow-hidden text-[10px] uppercase tracking-wider"
        >
          <Plus size={16} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" /> 
          New Topic
        </button>
      </div>
    </header>
  );
};

export default Header;
