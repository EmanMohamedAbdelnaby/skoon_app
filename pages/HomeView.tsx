
import React, { useEffect, useState } from 'react';
import { AppView, SavedPosition, TazkiyahState } from '../types';
import { HADITHS } from '../constants';

interface HomeViewProps {
  onNavigate: (view: AppView) => void;
  adhkarCount: number;
  quranProgress: number;
  savedPosition: SavedPosition | null;
  onContinueReading: (surahId: number) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate, adhkarCount, quranProgress, savedPosition, onContinueReading }) => {
  const featuredHadith = HADITHS[0];
  const [tazkiyah, setTazkiyah] = useState<TazkiyahState | null>(null);

  useEffect(() => {
    // جلب بيانات التزكية لمزامنة التقدم الأسبوعي
    const saved = localStorage.getItem('sukoon_tazkiyah');
    if (saved) {
      setTazkiyah(JSON.parse(saved));
    }
  }, []);

  // مصفوفة افتراضية في حال عدم وجود بيانات
  const weeklyProgress = tazkiyah?.weeklyProgress || [false, false, false, false, false, false, false];
  const todayIndex = new Date().getDay(); // 0 (الأحد) إلى 6 (السبت)

  return (
    <div className="flex flex-col pb-24">
      {/* Header */}
      <header className="flex items-center justify-between px-6 pt-8 pb-4">
        <div>
          <h1 className="text-2xl font-bold dark:text-beige-warm">أهلاً بك في سكون</h1>
          <p className="text-sm text-gray-500 mt-1 italic">بالدوام نقترب..</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onNavigate('notifications')}
            className="p-2 bg-primary/10 rounded-full text-primary relative active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-0 right-0 size-2.5 bg-red-500 border-2 border-background-light dark:border-background-dark rounded-full"></span>
          </button>
        </div>
      </header>

      {/* Continue Reading Section */}
      {savedPosition && (
        <section className="px-6 py-2 animate-in slide-in-from-top-4 duration-500">
          <div className="bg-terracotta/10 border border-terracotta/20 rounded-3xl p-5 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
               <div className="size-12 bg-terracotta rounded-2xl flex items-center justify-center text-white shadow-lg shadow-terracotta/20">
                  <span className="material-symbols-outlined">auto_stories</span>
               </div>
               <div>
                  <p className="text-[10px] font-bold text-terracotta uppercase tracking-[0.2em] mb-1">تابعي من حيث توقفتِ</p>
                  <p className="text-lg font-bold font-quran dark:text-beige-warm">{savedPosition.surahName}</p>
               </div>
            </div>
            <button 
              onClick={() => onContinueReading(savedPosition.surahId)}
              className="bg-terracotta text-white px-5 py-2 rounded-xl text-xs font-bold active:scale-95 transition-all shadow-md"
            >
              متابعة
            </button>
          </div>
        </section>
      )}

      {/* Adhkar Cards Section */}
      <section className="px-6 py-4">
        <h3 className="font-bold text-lg dark:text-beige-warm mb-4 px-2">الأوراد اليومية</h3>
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => onNavigate('adhkarMorning')}
            className="flex flex-col items-center justify-center p-6 bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30 rounded-[2.5rem] group active:scale-95 transition-all shadow-sm"
          >
            <div className="size-14 bg-orange-100 dark:bg-orange-900/40 rounded-full flex items-center justify-center text-orange-600 mb-3 shadow-inner">
               <span className="material-symbols-outlined text-3xl">light_mode</span>
            </div>
            <span className="font-bold text-orange-900 dark:text-orange-200">أذكار الصباح</span>
            <span className="text-[10px] text-orange-400 mt-1 uppercase font-bold tracking-widest">Sunrise</span>
          </button>

          <button 
            onClick={() => onNavigate('adhkarEvening')}
            className="flex flex-col items-center justify-center p-6 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 rounded-[2.5rem] group active:scale-95 transition-all shadow-sm"
          >
            <div className="size-14 bg-indigo-100 dark:bg-indigo-900/40 rounded-full flex items-center justify-center text-indigo-600 mb-3 shadow-inner">
               <span className="material-symbols-outlined text-3xl">dark_mode</span>
            </div>
            <span className="font-bold text-indigo-900 dark:text-indigo-200">أذكار المساء</span>
            <span className="text-[10px] text-indigo-400 mt-1 uppercase font-bold tracking-widest">Sunset</span>
          </button>
        </div>
      </section>

      {/* Tazkiyah Progress Card (Modified Dots Color) */}
      <section className="px-6 py-4">
        <div 
          onClick={() => onNavigate('tazkiyah')}
          className="bg-primary/5 p-6 rounded-[2.5rem] border border-primary/10 flex items-center justify-between cursor-pointer hover:bg-primary/10 transition-all group"
        >
          <div className="flex items-center gap-4">
             <div className="size-16 bg-white dark:bg-surface-dark rounded-2xl flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
             </div>
             <div>
                <h4 className="text-lg font-bold dark:text-beige-warm">تزكية النفس</h4>
                <p className="text-[11px] text-gray-500 dark:text-beige-muted italic leading-relaxed">"الخير إذا وُضع مكان الخطأ… غلبه"</p>
             </div>
          </div>
          <div className="flex gap-1.5">
             {weeklyProgress.map((done, i) => (
               <div 
                 key={i} 
                 className={`size-2 rounded-full transition-all duration-500 
                   ${done ? 'bg-primary shadow-sm shadow-primary/40' : 'bg-primary/20'}
                   ${!done && i === todayIndex ? 'animate-pulse scale-125 bg-primary/40' : ''}
                 `}
               ></div>
             ))}
          </div>
        </div>
      </section>

      {/* Daily Motivation Card */}
      <section className="px-6 py-2">
        <div className="relative overflow-hidden rounded-3xl bg-primary/5 border border-primary/10 p-6 group cursor-pointer" onClick={() => onNavigate('search')}>
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <span className="material-symbols-outlined text-6xl">flare</span>
          </div>
          <p className="text-sm font-bold text-primary mb-2 uppercase tracking-widest">آية اليوم</p>
          <p className="text-xl font-medium leading-relaxed mb-4 text-right font-quran">
            "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ"
          </p>
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span>سورة الرعد - آية 28</span>
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </div>
        </div>
      </section>

      {/* Featured Hadith Section */}
      <section className="px-6 py-4">
        <div className="flex justify-between items-center mb-4 px-2">
          <h3 className="font-bold text-lg dark:text-beige-warm">حديث اليوم</h3>
          <button 
            onClick={() => onNavigate('hadithList')}
            className="text-xs font-bold text-primary flex items-center gap-1"
          >
            عرض الكل
            <span className="material-symbols-outlined text-xs">open_in_new</span>
          </button>
        </div>
        <div 
          onClick={() => onNavigate('hadithList')}
          className="p-5 bg-white dark:bg-surface-dark border border-primary/5 rounded-3xl cursor-pointer hover:border-primary/20 transition-all group"
        >
          <div className="flex items-center gap-2 mb-3 text-gray-400 group-hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-base">description</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{featuredHadith.category || 'حديث'}</span>
          </div>
          <p className="text-sm leading-relaxed mb-4 font-medium dark:text-beige-warm">
            "{featuredHadith.body.substring(0, 100)}..."
          </p>
          <div className="flex justify-between items-center text-[10px] text-gray-400">
            <span className="font-bold">{featuredHadith.source}</span>
            <div className="flex items-center gap-1 text-primary font-bold uppercase">
              <span>تصفح الأحاديث</span>
              <span className="material-symbols-outlined text-xs">arrow_left</span>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center mt-10 mb-12">
         <p className="text-[10px] text-gray-400 font-medium uppercase tracking-[0.2em]">هذا التطبيق ليس للمنافسة، بل للدوام</p>
      </div>
    </div>
  );
};

export default HomeView;
