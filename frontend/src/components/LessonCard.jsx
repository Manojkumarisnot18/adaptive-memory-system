import React, { useState } from 'react';
import { CheckCircle2, MoreHorizontal, Trash2 } from 'lucide-react';
import StrengthBar from './StrengthBar';
import CountdownTimer from './CountdownTimer';

const LessonCard = ({ lesson, onRevise, onDelete, doomMode }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const isDue = new Date(lesson.nextReview) <= new Date();
  
  const handleRevise = async () => {
    setIsUpdating(true);
    await onRevise(lesson._id);
    setTimeout(() => setIsUpdating(false), 500);
  }

  const getStatus = () => {
    if (lesson.strength >= 5) return { 
        text: 'Mastered! ✨', 
        color: 'text-[#10b981] bg-[#dcfce7]', 
        borderColor: 'border-l-[#10b981]' 
    };
    if (isDue) return { 
        text: doomMode ? 'FORGETTING... 💀' : 'Review Now ⚡', 
        color: doomMode ? 'text-red-500 bg-red-900/20' : 'text-[#ef4444] bg-[#fee2e2]', 
        borderColor: 'border-l-[#ef4444]' 
    };
    return { 
        text: 'Ready soon...', 
        color: 'text-[#f59e0b] bg-[#fef3c7]', 
        borderColor: 'border-l-[#f59e0b]' 
    };
  };

  const status = getStatus();

  return (
    <div className={`
      relative bg-white p-6 flex flex-col gap-6 
      border border-[#e2e8f0] border-l-[6px] rounded-2xl
      transition-all duration-300 shadow-sm
      group active:scale-[0.98] hover:shadow-md hover:-translate-y-1 
      ${status.borderColor}
      ${isUpdating ? 'scale-[1.02] shadow-xl border-blue-500/20' : ''}
      ${doomMode && isDue ? 'doom-shake due-now-doom' : ''}
      ${doomMode && !isDue ? 'opacity-40 grayscale group-hover:opacity-100 group-hover:grayscale-0' : ''}
    `}>

      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-2">
          <span className={`status-badge-light w-fit ${status.color}`}>
            {status.text}
          </span>
          {isDue && (
            <span className="text-[9px] font-black text-red-500 uppercase tracking-widest animate-pulse">
              ⚠️ You may forget this soon
            </span>
          )}
          <h3 className="text-xl font-bold text-[#111827] tracking-tight group-hover:text-blue-600 transition-colors">
            {lesson.topic}
          </h3>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onDelete(lesson._id)} 
            className="p-2 text-red-400 hover:text-red-600 transition-all bg-[#f8fafc] hover:bg-red-50 rounded-xl border border-[#e2e8f0] opacity-0 group-hover:opacity-100"
            title="Delete this topic"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="min-h-[44px]">
        <p className="text-sm text-[#4b5563] leading-relaxed line-clamp-2">
          {lesson.description || "Review this topic to keep your memory sharp!"}
        </p>
        
        {lesson.file && (
            <a href={lesson.file.startsWith('http') ? lesson.file : `http://localhost:8000${lesson.file}`} target="_blank" rel="noopener noreferrer" className="inline-flex mt-2 text-xs font-bold text-blue-500 items-center justify-centerpx-3 py-1 bg-blue-50 hover:bg-blue-100 transition-all rounded-lg max-w-full overflow-hidden text-ellipsis whitespace-nowrap p-2">
                📎 View File Attachment
            </a>
        )}
      </div>


      <div className="pt-2 space-y-6">
        <StrengthBar strength={lesson.strength} />
        
        <div className="flex items-center justify-between pt-5 border-t border-[#f1f5f9]">
          <CountdownTimer nextReview={lesson.nextReview} />
          
          <button
            onClick={handleRevise}
            disabled={isUpdating}
            className={`
              flex items-center gap-2 font-bold uppercase text-[10px] tracking-widest px-5 py-3 rounded-xl border transition-all
              ${isDue 
                ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 active:scale-95' 
                : 'bg-[#f1f5f9] text-[#475569] border-[#e2e8f0] hover:bg-[#e2e8f0] hover:text-[#111827]'
              }
              ${isUpdating ? 'opacity-50 grayscale scale-95' : ''}
            `}
          >
            {isUpdating ? '✅ Strengthened' : <><CheckCircle2 size={13} strokeWidth={2.5}/> Mark as Revised</>}
          </button>
        </div>

      </div>
    </div>
  );
};

export default LessonCard;
