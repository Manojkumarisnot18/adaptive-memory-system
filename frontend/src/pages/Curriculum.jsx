import React, { useState, useEffect } from 'react';
import { getLessons, reviseLesson } from '../services/api';
import LessonCard from '../components/LessonCard';
import { Library, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

const Curriculum = ({ refreshKey }) => {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchLessons = async () => {
    try {
      const response = await getLessons();
      const mappedData = response.data.map(l => ({ ...l, _id: l._id || l.id }));
      setLessons(mappedData);
    } catch (err) {
      toast.error('Could not load lessons.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLessons();
  }, [refreshKey]);

  const handleRevise = async (id) => {
    try {
      await reviseLesson(id);
      toast.success('Nice work! Topic reviewed 👋');
      fetchLessons();
    } catch (err) {
      toast.error('Could not update topics.');
    }
  };

  const filtered = lessons.filter(l => 
    l.topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="flex flex-col justify-center items-center h-[60vh] gap-6">
      <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
        <div className="w-1/2 h-full bg-blue-600 animate-slide"></div>
      </div>
      <p className="text-[10px] uppercase font-black text-slate-400 tracking-[0.4em]">Loading Your Library...</p>
    </div>
  );

  return (
    <div className="px-10 py-12 max-w-[1500px] mx-auto animate-fade-in">
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-10">
        <div>
            <div className="flex items-center gap-5 mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100 shadow-sm">
                    <Library size={22} strokeWidth={2.5} />
                </div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase leading-none">Your Library</h1>
            </div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] pl-16">Lessons Added: {lessons.length}</p>
        </div>

        <div className="relative w-full md:w-[450px] group">
          <Search size={16} strokeWidth={3} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Find a lesson..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-2xl pl-[3.25rem] pr-6 py-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100/50 shadow-sm transition-all font-bold tracking-tight"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {filtered.map(l => <LessonCard key={l._id} lesson={l} onRevise={handleRevise} />)}
      </div>
      
      {filtered.length === 0 && (
        <div className="py-24 text-center bg-white border border-slate-200 border-dashed rounded-[40px] flex flex-col items-center gap-4">
            <div className="p-4 bg-slate-50 text-slate-300 rounded-3xl">
                <Filter size={32} strokeWidth={1.5} />
            </div>
            <p className="text-slate-400 font-black uppercase tracking-[0.2em] text-[11px]">No matching lessons</p>
        </div>
      )}
    </div>
  );
};

export default Curriculum;
