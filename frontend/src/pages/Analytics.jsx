import React, { useState, useEffect } from 'react';
import { getLessons } from '../services/api';
import { BarChart3, TrendingUp, Brain, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const StatCard = ({ label, value, icon: Icon, color, subtext }) => (
  <div className="bg-white p-10 rounded-[35px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group flex flex-col gap-6 relative overflow-hidden">
    <div className={`absolute -top-10 -right-10 w-32 h-32 ${color.replace('text-', 'bg-').concat('/10')} rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700`}></div>
    <div className="flex justify-between items-start relative z-10">
      <div className={`p-4 rounded-2xl ${color.replace('text-', 'bg-').concat('/10')} ${color} shadow-sm border border-black/5`}>
        <Icon size={28} strokeWidth={2.5} />
      </div>
      <span className="text-[10px] uppercase font-black tracking-widest text-slate-300">Stat</span>
    </div>
    <div className="flex flex-col gap-1 relative z-10">
        <h3 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">{value}</h3>
        <p className="text-[10px] uppercase font-black tracking-[0.2em] text-slate-400 mt-2.5">{label}</p>
    </div>
    <p className="text-[11px] text-slate-500 font-bold leading-relaxed relative z-10 mt-2">{subtext}</p>
  </div>
);

const Analytics = () => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getLessons();
        setLessons(res.data);
      } catch (err) {
        toast.error('Could not load statistics.');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const total = lessons.length;
  const due = lessons.filter(l => new Date(l.nextReview) <= new Date()).length;
  const mastered = lessons.filter(l => l.strength >= 5).length;
  const avgStrength = total > 0 
    ? (lessons.reduce((acc, curr) => acc + curr.strength, 0) / total).toFixed(1)
    : 0;

  if (loading) return (
    <div className="flex flex-col justify-center items-center h-[60vh] gap-8">
      <div className="w-24 h-24 bg-white border border-slate-200 rounded-3xl shadow-xl flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-slate-50 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
      <p className="text-[10px] uppercase font-black text-slate-400 tracking-[0.4em] animate-pulse">Checking Your Progress...</p>
    </div>
  );

  return (
    <div className="px-10 py-12 max-w-[1500px] mx-auto animate-fade-in">
      <div className="flex items-center gap-6 mb-16">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100 shadow-sm">
            <BarChart3 size={24} strokeWidth={3} />
        </div>
        <div className="flex flex-col">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase leading-none">Your Progress</h1>
            <p className="text-[10px] uppercase font-black tracking-[0.3em] text-slate-400 mt-3.5">See how well you're learning!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <StatCard 
            label="Lessons Added" 
            value={total} 
            icon={TrendingUp} 
            color="text-blue-600"
            subtext="Total tasks in your library."
        />
        <StatCard 
            label="Reviews Ready" 
            value={due} 
            icon={Brain} 
            color="text-red-500"
            subtext="Tasks waiting for review today."
        />
        <StatCard 
            label="Mastered" 
            value={`${mastered}/${total}`} 
            icon={CheckCircle2} 
            color="text-emerald-500"
            subtext="Lessons you've learned well."
        />
        <StatCard 
            label="Avg Level" 
            value={avgStrength} 
            icon={BarChart3} 
            color="text-emerald-500"
            subtext="Overall understanding score."
        />
      </div>

      <div className="mt-16 bg-white p-14 rounded-[45px] border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-8 text-center sm:px-20 group transition-all hover:border-slate-200">
        <div className="p-5 bg-slate-50 text-slate-300 rounded-3xl group-hover:scale-110 transition-transform">
            <TrendingUp size={45} strokeWidth={1.5} />
        </div>
        <div className="flex flex-col gap-3">
            <h4 className="text-xl font-black text-slate-900 uppercase tracking-widest">You're doing great! 👋</h4>
            <p className="max-w-xl mx-auto text-sm font-black text-slate-500 leading-relaxed italic tracking-tight">"The more you review, the longer you'll remember. Study consistently to keep your memory sharp!"</p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
