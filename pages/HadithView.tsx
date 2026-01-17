
import React from 'react';
import { HADITHS } from '../constants';

interface HadithViewProps {
  hadithId: number;
  onBack: () => void;
}

const HadithView: React.FC<HadithViewProps> = ({ hadithId, onBack }) => {
  const hadith = HADITHS.find(h => h.id === hadithId) || HADITHS[0];

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 flex items-center justify-between border-b border-primary/5">
        <button onClick={onBack} className="p-2 text-primary">
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
        <h2 className="text-lg font-bold">الحديث النبوي</h2>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 p-6 flex flex-col">
        <div className="mb-8 text-center">
          <div className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-4">
            {hadith.category || 'مختارات اليوم'}
          </div>
          <h1 className="text-2xl font-bold dark:text-beige-warm leading-tight">
            {hadith.title}
          </h1>
        </div>

        <article className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 shadow-sm border border-primary/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 p-6 opacity-5 pointer-events-none">
             <span className="material-symbols-outlined text-8xl">format_quote</span>
          </div>
          
          <div className="relative z-10">
            <p className="text-xl font-medium leading-[2] text-right font-arabic dark:text-beige-warm mb-8">
              {hadith.body}
            </p>
            
            <div className="flex items-center gap-3 pt-6 border-t border-gray-50 dark:border-white/5 mb-8">
              <span className="material-symbols-outlined text-primary">verified</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                {hadith.source}
              </span>
            </div>

            <div className="bg-background-light dark:bg-black/20 rounded-3xl p-6 border border-primary/10">
              <h3 className="text-sm font-bold text-primary mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-base">lightbulb</span>
                شرح الحديث
              </h3>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-beige-muted">
                {hadith.explanation}
              </p>
            </div>
          </div>
        </article>

        <section className="mt-10 grid grid-cols-2 gap-4">
           <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-3xl border border-primary/5 gap-2 text-gray-500 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">share</span>
              <span className="text-[10px] font-bold uppercase">مشاركة</span>
           </button>
           <button className="flex flex-col items-center justify-center p-4 bg-white dark:bg-surface-dark rounded-3xl border border-primary/5 gap-2 text-gray-500 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">bookmark_add</span>
              <span className="text-[10px] font-bold uppercase">حفظ</span>
           </button>
        </section>

        <div className="mt-auto py-12 text-center opacity-30">
          <p className="text-[10px] uppercase tracking-[0.3em] font-medium">سكون • بالدوام نقترب</p>
        </div>
      </main>
    </div>
  );
};

export default HadithView;
