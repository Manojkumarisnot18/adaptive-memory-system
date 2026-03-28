import React, { useEffect, useState } from 'react';
import { getLessons, reviseLesson, deleteLesson } from '../services/api';
import confetti from 'canvas-confetti';
import LessonCard from '../components/LessonCard';
import InsightBanner from '../components/InsightBanner';
import EmptyState from '../components/EmptyState';
import { Layers, Zap, CheckCircle2, LayoutGrid } from 'lucide-react';
import toast from 'react-hot-toast';

const SectionContainer = ({ title, icon: Icon, color, count, children, borderColor }) => (
  <section className="mb-20 animate-fade-in px-4">
    <div className="flex items-center justify-between mb-10 px-8 py-5 bg-white border border-slate-200/60 rounded-3xl shadow-sm hover:shadow-md transition-all border-l-[6px]" style={{ borderLeftColor: borderColor }}>
      <div className="flex items-center gap-6">
        <div className={`p-3 rounded-2xl ${color.replace('text-', 'bg-').concat('/10')} ${color} shadow-sm border border-black/5`}>
          <Icon size={22} strokeWidth={2.5} />
        </div>
        <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-black text-[#111827] tracking-tight uppercase leading-none">{title}</h2>
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#9ca3af]">Total Lessons: {count}</p>
        </div>
      </div>
      <button className="hidden sm:flex items-center gap-2 p-3 text-[#9ca3af] hover:text-[#111827] transition-all bg-[#f8fafc] hover:bg-[#f1f5f9] rounded-2xl border border-[#e2e8f0] shadow-sm active:scale-95">
        <LayoutGrid size={18} />
      </button>
    </div>
    {children}
  </section>
);

const Dashboard = ({ refreshKey, doomMode }) => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLessons = async () => {
    try {
      const response = await getLessons();
      const mappedData = response.data.map(l => ({ ...l, _id: l._id || l.id }));
      setLessons(mappedData);
    } catch (err) {
      toast.error('Could not load lessons. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLessons();
    const interval = setInterval(fetchLessons, 15000);
    return () => clearInterval(interval);
  }, [refreshKey]);

  const handleRevise = async (id) => {
    try {
      await reviseLesson(id);
      
      const lesson = lessons.find(l => l._id === id);
      if (lesson && lesson.strength === 4) {
        toast.custom((t) => (
          <div className={`${t.visible ? 'animate-in slide-in-from-top-2 duration-300' : 'animate-out fade-out duration-300'} bg-white border border-slate-200/80 shadow-xl shadow-slate-200/40 rounded-2xl p-4 flex items-center gap-4`}>
             <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center border border-emerald-100"><span className="text-emerald-500 text-lg">✨</span></div>
             <div className="flex flex-col gap-0.5">
                <span className="text-[9px] uppercase font-black tracking-[0.25em] text-slate-400">Achievement</span>
                <span className="text-sm font-bold tracking-tight text-slate-900">Topic Mastered</span>
             </div>
          </div>
        ), { duration: 3000 });

        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.25 }, // Top-center pop
          colors: ['#fbcfe8', '#e9d5ff', '#bae6fd', '#fef08a'], // Soft pastel pink, lavender, sky, light gold
          gravity: 0.35, // Slow floaty fall
          scalar: 0.7, // Slightly smaller pieces for a minimal feel
          ticks: 200, // Lingers for ~2.5s before fading
          disableForReducedMotion: true,
          zIndex: 9999
        });
      } else {
        toast.success('✅ Great! Memory strengthened');
      }

      fetchLessons();
    } catch (err) {
      toast.error('Oops! Something went wrong.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteLesson(id);
      toast.success('Topic deleted forever 🗑️');
      fetchLessons();
    } catch (err) {
      toast.error('Could not delete topic.');
    }
  };

  const categorized = {
    due: lessons.filter(l => new Date(l.nextReview) <= new Date()),
    upcoming: lessons.filter(l => new Date(l.nextReview) > new Date() && l.strength < 5),
    mastered: lessons.filter(l => l.strength >= 5),
  };

  if (loading) return (
    <div className="flex flex-col justify-center items-center h-[60vh] gap-8">
      <div className="w-20 h-20 bg-white border border-slate-200 rounded-3xl shadow-xl flex items-center justify-center relative group">
        <div className="w-10 h-10 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin shadow-inner"></div>
      </div>
      <p className="text-[10px] uppercase font-black text-slate-400 tracking-[0.4em] animate-pulse">Loading Your Study Guide...</p>
    </div>
  );

  return (
    <div className="px-10 py-12 max-w-[1500px] mx-auto">
      <div className="mb-10 px-4">
          <h1 className="text-3xl font-black text-slate-900 tracking-tighter uppercase leading-none mb-2">Welcome Back 👋</h1>
          <p className="text-sm font-bold text-slate-400 tracking-tight">
            {categorized.due.length > 0 
              ? `${categorized.due.length} topic${categorized.due.length > 1 ? 's' : ''} need revision now` 
              : "You're all caught up! Great work."}
          </p>
      </div>

      <InsightBanner dueCount={categorized.due.length} />

      <SectionContainer title="🔴 Due Now" icon={Zap} color="text-red-500" count={categorized.due.length} borderColor="#ef4444">
        {categorized.due.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {categorized.due.map(l => <LessonCard key={l._id} lesson={l} onRevise={handleRevise} onDelete={handleDelete} doomMode={doomMode} />)}
          </div>
        ) : <EmptyState type="due" />}
      </SectionContainer>

      <SectionContainer title="🟡 Upcoming" icon={Layers} color="text-yellow-600" count={categorized.upcoming.length} borderColor="#f59e0b">
        {categorized.upcoming.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {categorized.upcoming.map(l => <LessonCard key={l._id} lesson={l} onRevise={handleRevise} onDelete={handleDelete} />)}
          </div>
        ) : <EmptyState type="upcoming" />}
      </SectionContainer>

      {categorized.mastered.length > 0 && (
        <SectionContainer title="🟢 Mastered" icon={CheckCircle2} color="text-emerald-500" count={categorized.mastered.length} borderColor="#10b981">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 opacity-70 hover:opacity-100 transition-all duration-500">
            {categorized.mastered.map(l => <LessonCard key={l._id} lesson={l} onRevise={handleRevise} onDelete={handleDelete} />)}
          </div>
        </SectionContainer>
      )}

    </div>
  );
};

export default Dashboard;
