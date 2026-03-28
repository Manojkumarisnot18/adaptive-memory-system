import React from 'react';
import { NavLink } from 'react-router-dom';
import { BrainCircuit, Layout, Settings, Book, BarChart3, HelpCircle } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: Layout, label: 'Dashboard', path: '/' },
    { icon: Book, label: 'Library', path: '/curriculum' },
    { icon: BarChart3, label: 'Progress', path: '/analytics' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 p-8 hidden lg:flex flex-col gap-12 z-40 shadow-[4px_0_24px_rgba(0,0,0,0.02)] transition-all">
      <NavLink to="/" className="flex items-center gap-3 px-2 group cursor-pointer transition-all">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:scale-110 transition-transform duration-300">
            <BrainCircuit size={22} className="text-white" />
        </div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Mnemonic</h1>
      </NavLink>

      <nav className="flex flex-col gap-1.5 flex-grow">
        <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400 mb-4 pl-3">Menu</p>
        {menuItems.map((item, idx) => (
          <NavLink 
            key={idx}
            to={item.path}
            className={({ isActive }) => `flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-all font-black text-[11px] uppercase tracking-widest ${isActive ? 'bg-blue-50 text-blue-600 border border-blue-100 shadow-sm' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <item.icon size={16} strokeWidth={3} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex flex-col gap-4 mt-auto">
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
            <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold uppercase text-slate-400">Sync Status</span>
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-sm shadow-emerald-500/50"></span>
            </div>
            <p className="text-[11px] text-slate-500 font-bold leading-relaxed mb-4">Your study data is safe and updated.</p>
            <NavLink to="/settings" className="w-full flex justify-center py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-[9px] font-bold uppercase tracking-widest rounded-lg transition-all shadow-md active:scale-95">Settings</NavLink>
        </div>
        <button className="flex items-center justify-center gap-2 py-3 text-slate-400 hover:text-slate-600 transition-all font-bold text-[10px] uppercase tracking-wider group">
            <HelpCircle size={14} className="group-hover:rotate-12 transition-transform" /> Help Center
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
