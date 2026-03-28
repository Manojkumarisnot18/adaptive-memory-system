import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import io from 'socket.io-client';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';

import MainLayout from './layout/MainLayout';
import AddLessonModal from './components/AddLessonModal';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Curriculum = lazy(() => import('./pages/Curriculum'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Settings = lazy(() => import('./pages/Settings'));

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [doomMode, setDoomMode] = useState(localStorage.getItem('doomMode') === 'true');

  useEffect(() => {
    if (doomMode) {
      document.documentElement.classList.add('doom-mode');
    } else {
      document.documentElement.classList.remove('doom-mode');
    }
    localStorage.setItem('doomMode', doomMode);
  }, [doomMode]);

  useEffect(() => {
    const socket = io('http://localhost:8000');
    
    socket.on('reminder', (data) => {
      toast.custom((t) => (
        <div className={`${t.visible ? 'animate-in slide-in-from-right duration-500' : 'animate-out slide-out-to-right duration-500'} max-w-sm w-full bg-white border border-slate-200 rounded-3xl p-6 shadow-2xl flex items-center justify-between pointer-events-auto`}>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase font-black text-blue-600 tracking-[0.3em] mb-1.5">Study Reminder 👋</span>
            <span className="text-slate-900 font-bold text-lg leading-tight tracking-tight">{data.topic}</span>
          </div>
          <button 
            onClick={() => { 
                toast.dismiss(t.id); 
                setRefreshKey(prev => prev + 1); 
            }} 
            className="p-3 ml-6 bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white rounded-2xl transition-all active:scale-95"
          >
            <X size={16} strokeWidth={3} />
          </button>
        </div>
      ), { duration: 60000 });
      setRefreshKey(prev => prev + 1);
    });

    return () => socket.disconnect();
  }, []);

  const handleAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <BrowserRouter>
      <Toaster 
        position="top-right" 
        toastOptions={{
            style: {
                background: '#ffffff',
                color: '#111827',
                borderRadius: '1.25rem',
                border: '1px solid #e2e8f0',
                padding: '16px 24px',
                fontWeight: '700',
                fontSize: '13px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            }
        }}
      />

      <Suspense fallback={
        <div className="flex flex-col justify-center items-center h-screen bg-[#f8fafc] gap-6">
             <div className="w-14 h-14 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin"></div>
             <p className="text-[10px] uppercase font-black tracking-widest text-slate-400 animate-pulse">Syncing Pages...</p>
        </div>
      }>
        <Routes>
          <Route element={<MainLayout onAddClick={() => setIsModalOpen(true)} />}>
            <Route path="/" element={<Dashboard refreshKey={refreshKey} doomMode={doomMode} />} />
            <Route path="/curriculum" element={<Curriculum refreshKey={refreshKey} />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings doomMode={doomMode} setDoomMode={setDoomMode} />} />
          </Route>
        </Routes>
      </Suspense>

      <AddLessonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdded={handleAdded}
        doomMode={doomMode}
      />
    </BrowserRouter>
  );
};

export default App;
