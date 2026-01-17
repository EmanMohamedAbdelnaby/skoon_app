
import React, { useState, useEffect } from 'react';
import { AppView, TazkiyahState } from '../types';

interface TazkiyahViewProps {
  onNavigate: (view: AppView) => void;
}

const BEHAVIORS = [
  { id: 'phone', label: 'الإكثار من الهاتف', alt: 'ذكر قصير (30 ثانية)' },
  { id: 'anger', label: 'الغضب السريع', alt: 'الاستغفار عند الضيق' },
  { id: 'prayer', label: 'التكاسل عن الصلاة', alt: 'ركعتان خفيفتان' },
  { id: 'time', label: 'تضييع الوقت', alt: 'قراءة آية واحدة بتدبر' },
  { id: 'sight', label: 'النظر لما لا يفيد', alt: 'التسبيح والاشتغال بالذكر' },
];

const STAGE_ICONS = ['eco', 'potted_plant', 'psychiatry', 'local_florist', 'park'];

const TazkiyahView: React.FC<TazkiyahViewProps> = ({ onNavigate }) => {
  const [state, setState] = useState<TazkiyahState>(() => {
    const saved = localStorage.getItem('sukoon_tazkiyah');
    return saved ? JSON.parse(saved) : {
      selectedBehaviorId: null,
      lastActionDate: null,
      growthStage: 0,
      weeklyProgress: [false, false, false, false, false, false, false]
    };
  });

  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    localStorage.setItem('sukoon_tazkiyah', JSON.stringify(state));
  }, [state]);

  const handleSelectBehavior = (id: string) => {
    setState(prev => ({ ...prev, selectedBehaviorId: id }));
  };

  const handleActionComplete = () => {
    const today = new Date().toDateString();
    if (state.lastActionDate === today) return;

    setIsAnimating(true);
    
    setTimeout(() => {
      setState(prev => {
        const nextStage = Math.min(prev.growthStage + (prev.growthStage < 4 ? 0.2 : 0), 4);
        const newProgress = [...prev.weeklyProgress];
        const dayIndex = new Date().getDay(); // 0-6
        newProgress[dayIndex] = true;

        return {
          ...prev,
          lastActionDate: today,
          growthStage: prev.growthStage < 4 && Math.random() > 0.5 ? prev.growthStage + 1 : prev.growthStage,
          weeklyProgress: newProgress
        };
      });
      setIsAnimating(false);
    }, 1000);

    if (navigator.vibrate) navigator.vibrate([10, 30, 10]);
  };

  const selectedBehavior = BEHAVIORS.find(b => b.id === state.selectedBehaviorId);
  const today = new Date().toDateString();
  const isDoneToday = state.lastActionDate === today;

  // Setup Screen
  if (!state.selectedBehaviorId) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark p-6 pb-32 animate-in fade-in duration-700">
        <header className="mb-10 pt-8 text-center">
          <h1 className="text-2xl font-bold mb-3 dark:text-beige-warm">تزكية النفس</h1>
          <p className="text-gray-500 text-sm leading-relaxed px-4">
            اختر شيئاً واحداً تحب أن يقل أثره في حياتك، لنزرع مكانه عادة طيبة..
          </p>
        </header>

        <div className="space-y-4 max-w-sm mx-auto">
          {BEHAVIORS.map(b => (
            <button
              key={b.id}
              onClick={() => handleSelectBehavior(b.id)}
              className="w-full p-6 bg-white dark:bg-surface-dark border border-primary/5 rounded-[2rem] text-right flex items-center justify-between group active:scale-[0.98] transition-all shadow-sm hover:border-primary/20"
            >
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-full bg-olive-muted/10 text-olive-muted flex items-center justify-center group-hover:bg-olive-muted group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-xl">spa</span>
                </div>
                <span className="font-bold text-gray-700 dark:text-beige-warm">{b.label}</span>
              </div>
              <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">arrow_left</span>
            </button>
          ))}
        </div>

        <p className="mt-12 text-center text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">
          يمكنك تغيير اختيارك بعد 7 أيام
        </p>
      </div>
    );
  }

  // Daily Tazkiyah Screen
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-32 overflow-x-hidden">
      <header className="p-6 pt-10 flex flex-col items-center text-center">
        <h2 className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-4">تزكية النفس</h2>
        <p className="text-lg font-quran dark:text-beige-warm italic opacity-80 leading-loose px-8">
          "الخير إذا وُضع مكان الخطأ… غلبه"
        </p>
      </header>

      {/* Plant Growth Section */}
      <section className="flex flex-col items-center py-10 relative">
        <div className={`relative w-64 h-80 bg-gradient-to-b from-olive-muted/5 to-olive-muted/10 rounded-[4rem] border border-olive-muted/10 flex flex-col items-center justify-center shadow-inner transition-all duration-1000 ${isAnimating ? 'scale-105' : ''}`}>
          
          {/* Animated Glow Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
             <div className="size-40 bg-olive-muted rounded-full blur-[60px] animate-pulse"></div>
          </div>

          {/* The Plant Container */}
          <div className="relative z-10 flex flex-col items-center">
            <div className={`transition-all duration-1000 transform ${isAnimating ? 'scale-125 -translate-y-4' : 'scale-100'}`}>
               <span className="material-symbols-outlined text-8xl text-olive-muted select-none filter drop-shadow-lg" style={{ fontSize: '120px' }}>
                 {STAGE_ICONS[Math.floor(state.growthStage)]}
               </span>
            </div>
            
            {/* Stage Label */}
            <div className="mt-8 bg-white/50 dark:bg-black/20 backdrop-blur-sm px-4 py-1.5 rounded-full border border-olive-muted/10">
               <span className="text-[10px] font-bold text-olive-muted uppercase tracking-widest">
                 مرحلة النمو: {['بذرة', 'برعم', 'نبتة', 'إزهار', 'ثبات'][Math.floor(state.growthStage)]}
               </span>
            </div>
          </div>
        </div>
      </section>

      {/* Behavior Card */}
      <section className="px-8 mb-10">
        <div className="bg-white dark:bg-surface-dark p-8 rounded-[3rem] border border-olive-muted/10 shadow-sm text-center relative overflow-hidden group">
           <div className="absolute top-0 right-0 p-4 opacity-5">
              <span className="material-symbols-outlined text-6xl">spa</span>
           </div>
           
           <p className="text-[10px] font-bold text-olive-muted uppercase tracking-[0.2em] mb-3">السلوك المستبدل</p>
           <h3 className="text-xl font-bold mb-6 dark:text-beige-warm">{selectedBehavior?.label}</h3>
           
           <div className="h-px w-12 bg-gray-100 mx-auto mb-6"></div>
           
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">البديل اليومي</p>
           <p className="text-lg font-medium text-olive-muted mb-8">{selectedBehavior?.alt}</p>

           <button 
             onClick={handleActionComplete}
             disabled={isDoneToday || isAnimating}
             className={`w-full py-5 rounded-[2rem] font-bold text-sm transition-all duration-500 flex items-center justify-center gap-3 shadow-xl
               ${isDoneToday 
                 ? 'bg-gray-50 dark:bg-white/5 text-gray-400 border border-gray-100 dark:border-white/5 shadow-none' 
                 : 'bg-olive-muted text-white shadow-olive-muted/30 active:scale-95 hover:brightness-110 overflow-hidden relative'}`}
           >
             {isAnimating && (
               <div className="absolute inset-0 bg-white/20 animate-ping"></div>
             )}
             <span className="material-symbols-outlined">
               {isDoneToday ? 'done_all' : 'energy_savings_leaf'}
             </span>
             {isDoneToday ? 'قمتِ بالبديل اليوم' : 'قمتُ بالبديل اليوم'}
           </button>
        </div>
      </section>

      {/* Weekly Progress Dots (Modified to Primary Color) */}
      <section className="px-10 flex flex-col items-center">
        <div className="flex items-center gap-3">
          {state.weeklyProgress.map((done, i) => (
            <div 
              key={i} 
              className={`size-3 rounded-full transition-all duration-700 
                ${done 
                  ? 'bg-primary scale-110 shadow-md shadow-primary/20' 
                  : 'bg-gray-200 dark:bg-white/10'}`}
            ></div>
          ))}
        </div>
        <p className="mt-4 text-[9px] text-gray-400 font-bold uppercase tracking-[0.2em]">الالتزام الأسبوعي</p>
      </section>

      {/* Encouragement Footer */}
      <footer className="mt-16 px-10 text-center opacity-40">
        <p className="text-xs italic leading-relaxed">
          لا تحزني إن فاتك يوم، النمو الحقيقي يحدث بالاستمرارية لا بالكمال.
        </p>
      </footer>
    </div>
  );
};

export default TazkiyahView;
