import React, { useState } from 'react';
import { AppView, Dhikr } from '../types';

interface AdhkarViewProps {
  onNavigate: (view: AppView) => void;
  title: string;
  adhkarList: Dhikr[];
  type: 'morning' | 'evening';
}

const AdhkarView: React.FC<AdhkarViewProps> = ({ onNavigate, title, adhkarList, type }) => {
  const [counts, setCounts] = useState<{ [key: number]: number }>(
    adhkarList.reduce((acc, d) => ({ ...acc, [d.id]: 0 }), {})
  );

  const isMorning = type === 'morning';

  const handleIncrement = (id: number, goal: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card-level interactions if any
    if ((counts[id] || 0) < goal) {
      setCounts(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
      if (navigator.vibrate) {
        navigator.vibrate([15]);
      }
    }
  };

  const totalGoal = adhkarList.reduce((acc, d) => acc + d.countGoal, 0);
  // Fix: Explicitly ensure totalCurrent is a number to resolve arithmetic operation error on the following line
  const totalCurrent = Object.values(counts).reduce((acc: number, c: any) => acc + (Number(c) || 0), 0) as number;
  // Fix: Handle potential division by zero to ensure overallProgress is a valid number
  const overallProgress = totalGoal > 0 ? (totalCurrent / totalGoal) * 100 : 0;

  const theme = isMorning 
    ? {
        bg: "bg-orange-50/30 dark:bg-[#120e0d]",
        accent: "text-orange-600",
        accentBg: "bg-orange-500",
        header: "bg-orange-100/80 dark:bg-orange-950/20",
        button: "bg-orange-500/10 dark:bg-orange-500/20",
        icon: "light_mode"
      }
    : {
        bg: "bg-indigo-50/30 dark:bg-[#0d0e12]",
        accent: "text-indigo-600",
        accentBg: "bg-indigo-500",
        header: "bg-indigo-100/80 dark:bg-indigo-950/20",
        button: "bg-indigo-500/10 dark:bg-indigo-500/20",
        icon: "dark_mode"
      };

  return (
    <div className={`min-h-screen flex flex-col ${theme.bg} transition-colors duration-700 pb-20`}>
      {/* Dynamic Floating Header */}
      <header className={`sticky top-0 z-50 ${theme.header} backdrop-blur-xl border-b border-white/5 p-4`}>
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => onNavigate('home')} className="p-2 text-gray-500 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <div className="flex flex-col items-center">
             <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-sm ${theme.accent}`}>{theme.icon}</span>
                <h2 className="text-lg font-bold font-arabic">{title}</h2>
             </div>
             <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-0.5">
                التقدم الكلي: {totalCurrent} / {totalGoal}
             </p>
          </div>
          <button 
            onClick={() => { if(confirm('هل تودين تصفير جميع العدادات؟')) setCounts(adhkarList.reduce((acc, d) => ({ ...acc, [d.id]: 0 }), {})); }}
            className="p-2 text-gray-400"
          >
            <span className="material-symbols-outlined text-xl">restart_alt</span>
          </button>
        </div>
        
        <div className="h-1.5 w-full bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden shadow-inner">
          <div 
            className={`h-full ${theme.accentBg} transition-all duration-700 ease-out shadow-lg`}
            style={{ width: `${overallProgress}%` }}
          ></div>
        </div>
      </header>

      <main className="flex-1 p-5 space-y-6">
        {adhkarList.map((dhikr) => {
          const currentCount = counts[dhikr.id] || 0;
          const isDone = currentCount >= dhikr.countGoal;
          const itemProgress = (currentCount / dhikr.countGoal) * 100;

          return (
            <div 
              key={dhikr.id}
              className={`group relative overflow-hidden bg-white dark:bg-surface-dark p-6 rounded-[2.5rem] border transition-all duration-500 
                ${isDone 
                  ? 'border-green-500/20 opacity-70 shadow-none grayscale-[0.3]' 
                  : 'border-primary/5 shadow-sm hover:shadow-md hover:border-primary/10'
                }`}
            >
              {/* Top Meta info */}
              <div className="flex justify-between items-start mb-5">
                <div className="flex items-center gap-2">
                   <div className={`size-2 rounded-full ${isDone ? 'bg-green-500' : `${theme.accentBg} animate-pulse`}`}></div>
                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                     ذكر رقم {dhikr.id}
                   </span>
                </div>
                {isDone && (
                  <span className="material-symbols-outlined text-green-500 text-xl animate-in zoom-in duration-300">verified</span>
                )}
              </div>

              {/* Text content */}
              <h3 className="text-2xl font-bold font-quran leading-[2.2] text-right mb-6 dark:text-beige-warm">
                {dhikr.text}
              </h3>

              <div className="flex gap-4 items-start mb-6">
                 <div className="flex-1">
                    <p className="text-xs text-gray-500 dark:text-beige-muted leading-relaxed italic mb-4">
                      {dhikr.translation}
                    </p>
                    <div className="p-3 rounded-2xl bg-primary/5 border border-primary/10">
                       <p className="text-[10px] text-gray-600 dark:text-beige-muted leading-relaxed">
                         <span className="font-bold text-primary ml-1">الفضل:</span>
                         {dhikr.virtue}
                       </p>
                    </div>
                 </div>
              </div>

              {/* Counting Section (THE PLACE TO CLICK) */}
              <div className="flex items-center justify-between gap-4 mt-2">
                <div className="flex-1 h-2 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                   <div 
                     className={`h-full transition-all duration-300 ${isDone ? 'bg-green-500' : theme.accentBg}`}
                     style={{ width: `${itemProgress}%` }}
                   ></div>
                </div>

                <div className="relative flex items-center gap-3">
                   <div className="text-right">
                      <p className={`text-xl font-bold tabular-nums ${isDone ? 'text-green-600' : theme.accent}`}>
                        {currentCount} <span className="text-xs text-gray-400">/ {dhikr.countGoal}</span>
                      </p>
                   </div>
                   
                   {/* THE COUNTING BUTTON */}
                   <button 
                     onClick={(e) => handleIncrement(dhikr.id, dhikr.countGoal, e)}
                     disabled={isDone}
                     className={`size-16 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 shadow-lg 
                       ${isDone 
                         ? 'bg-green-500 text-white shadow-green-500/20' 
                         : `${theme.button} ${theme.accent} border-2 border-primary/5 hover:border-primary/20`
                       }`}
                   >
                     {isDone ? (
                       <span className="material-symbols-outlined text-3xl">check</span>
                     ) : (
                       <span className="text-2xl font-bold">{dhikr.countGoal - currentCount}</span>
                     )}
                   </button>
                </div>
              </div>
            </div>
          );
        })}

        {overallProgress === 100 && (
          <div className="py-12 flex flex-col items-center animate-in fade-in slide-in-from-bottom-8">
            <div className="size-24 bg-green-500 text-white rounded-full flex items-center justify-center mb-6 shadow-2xl shadow-green-500/30">
               <span className="material-symbols-outlined text-6xl">emoji_events</span>
            </div>
            <h4 className="text-2xl font-bold mb-2">ما شاء الله!</h4>
            <p className="text-gray-500 text-center px-8">لقد أتممتِ ورد {isMorning ? 'الصباح' : 'المساء'} بالكامل. تقبل الله منكِ.</p>
            <button 
              onClick={() => onNavigate('home')}
              className="mt-8 px-10 py-4 bg-primary text-white rounded-3xl font-bold shadow-xl shadow-primary/20 active:scale-95 transition-all"
            >
              العودة للرئيسية
            </button>
          </div>
        )}
      </main>
      
      {/* Visual background hint */}
      <div className="fixed -bottom-20 -left-20 size-80 bg-primary/5 rounded-full blur-[80px] pointer-events-none"></div>
    </div>
  );
};

export default AdhkarView;