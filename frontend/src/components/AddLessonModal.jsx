import React, { useState } from 'react';
import { createLesson } from '../services/api';
import { X, Plus, BookOpen, Target } from 'lucide-react';
import toast from 'react-hot-toast';

const AddLessonModal = ({ isOpen, onClose, onAdded }) => {
  const [formData, setFormData] = useState({ topic: '', description: '', file: null });
  const [loading, setLoading] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  const handleClose = () => {
    setShowNotes(false);
    onClose();
  };

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.topic.trim()) return toast.error('Please enter a topic name');

    
    setLoading(true);
    try {
      await createLesson(formData);
      toast.success('Great! Topic added 👋');
      onAdded();
      onClose();
      setFormData({ topic: '', description: '', file: null });
      setShowNotes(false);
    } catch (err) {
      toast.error('Could not add lesson.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/10 backdrop-blur-sm transition-all duration-300 px-4">
      <div className="absolute inset-0" onClick={handleClose}></div>
      <div className="relative bg-white border border-slate-200 w-full max-w-xl shadow-2xl rounded-3xl animate-in fade-in zoom-in-95 duration-300 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-100 via-blue-600 to-blue-100 opacity-80"></div>
        
        <div className="p-10">
            <div className="flex justify-between items-start mb-10">
              <div className="flex items-center gap-5">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl shadow-sm border border-blue-100">
                    <BookOpen size={24} strokeWidth={2.5} />
                </div>
                <div className="flex flex-col gap-1.5">
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight uppercase leading-none">Add New Topic</h2>
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-[0.2em]">Works for any subject — coding, exams, languages, anything</p>
                </div>
              </div>
              <button onClick={handleClose} className="p-2 text-slate-400 hover:text-slate-900 transition-all bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200">
                <X size={18} strokeWidth={3} />
              </button>
            </div>


            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <div className="flex items-center justify-between pl-1">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Topic Name</label>
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest italic">Required</span>
                </div>
                <div className="relative group">
                    <Target size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Psychology Chapter 1"
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-6 py-4.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100/50 focus:border-blue-400/50 transition-all font-bold tracking-tight"
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    />
                </div>
                <p className="text-[10px] font-bold text-blue-500/80 mt-2 px-1">Just add your topic — we’ll handle the rest.</p>
              </div>

              {showNotes ? (
                <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                  <div className="flex items-center justify-between pl-1">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Notes & Settings</label>
                  </div>
                  <textarea
                    placeholder="Any extra notes or hints for yourself..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100/50 focus:border-blue-400/50 transition-all min-h-[100px] resize-none font-medium leading-relaxed"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                  
                  <div className="flex items-center justify-between pl-1 mt-4">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Add Attachment (PDF, JPG, TXT)</label>
                  </div>
                  <input
                    type="file"
                    accept=".pdf,.txt,.jpg,.jpeg,.png"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-100/50 transition-all font-medium file:cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    onChange={(e) => setFormData({ ...formData, file: e.target.files[0] })}
                  />
                </div>
              ) : (
                <button 
                  type="button" 
                  onClick={() => setShowNotes(true)}
                  className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-colors"
                >
                  + Add Notes & Attachments
                </button>
              )}


              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-600/10 flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50 text-[10px] uppercase tracking-[0.2em]"
                >
                  {loading ? 'Adding...' : <><Plus size={18} strokeWidth={4} /> Add Topic</>}
                </button>
              </div>

            </form>
        </div>
      </div>
    </div>
  );
};

export default AddLessonModal;
