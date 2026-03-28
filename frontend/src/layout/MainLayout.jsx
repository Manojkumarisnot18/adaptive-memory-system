import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { getLessons } from '../services/api';

const MainLayout = ({ onAddClick }) => {
  const [lessons, setLessons] = useState([]);

  const fetchDueStatus = async () => {
    try {
      const res = await getLessons();
      setLessons(res.data);
    } catch (err) {
      console.error('Header sync error');
    }
  };

  useEffect(() => {
    fetchDueStatus();
    const interval = setInterval(fetchDueStatus, 30000); // Check every 30s for header status
    return () => clearInterval(interval);
  }, []);

  const dueLessons = lessons.filter(l => new Date(l.nextReview) <= new Date());

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar />

      <div className="flex flex-col flex-grow ml-0 lg:ml-64 transition-all duration-300 relative">
        <Header onAddClick={onAddClick} dueLessons={dueLessons} />

        <main className="flex-grow">
          <Outlet />
        </main>

        <footer className="py-16 border-t border-slate-200 mx-10 sm:mx-20 flex flex-col md:flex-row items-center justify-between gap-8 text-[#9ca3af]">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em]">Mnemonic | Easy Study Guide</p>
            <div className="flex items-center gap-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Always synced</span>
                <div className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full shadow-lg shadow-blue-500/50 animate-pulse"></span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#64748b]">App is all good! 👋</span>
                </div>
            </div>
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
