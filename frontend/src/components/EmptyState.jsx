import React from 'react';
import { Coffee, CheckCircle2, Moon } from 'lucide-react';

const EmptyState = ({ type }) => {
  const configs = {
    due: {
      icon: CheckCircle2,
      title: "You're all set! 😌",
      message: "No reviews for now. Enjoy your break!",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    upcoming: {
      icon: Coffee,
      title: "Nothing coming up next",
      message: "You've finished everything for now. See you soon! ☕",
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    default: {
      icon: Moon,
      title: "Nothing here yet",
      message: "Add your first lesson to start learning today!",
      color: "text-slate-400",
      bg: "bg-slate-50"
    }
  };

  const config = configs[type] || configs.default;
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 bg-white border border-slate-200 border-dashed rounded-3xl transition-all duration-300 hover:border-slate-300 group mx-4">
      <div className={`p-4 rounded-2xl ${config.bg} ${config.color} mb-6 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
        <Icon size={32} strokeWidth={2} />
      </div>
      <h3 className="text-slate-900 font-bold mb-2">{config.title}</h3>
      <p className="text-slate-500 text-sm max-w-[220px] text-center leading-relaxed">
        {config.message}
      </p>
    </div>
  );
};

export default EmptyState;
