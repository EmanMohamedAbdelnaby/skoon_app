
import React, { useState } from 'react';
import { SURAHS } from '../constants';
import { SavedPosition } from '../types';

interface ReadingViewProps {
  surahId: number;
  onBack: () => void;
  onSavePosition: (pos: SavedPosition) => void;
  savedPosition: SavedPosition | null;
}

const ReadingView: React.FC<ReadingViewProps> = ({ surahId, onBack, onSavePosition, savedPosition }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [activeTafsir, setActiveTafsir] = useState<{ ayah: string; text: string } | null>(null);
  
  const surah = SURAHS.find(s => s.id === surahId) || SURAHS[0];

  const handleBookmark = () => {
    onSavePosition({
      surahId: surah.id,
      surahName: surah.name
    });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
    if (navigator.vibrate) navigator.vibrate(50);
  };

  const isBookmarked = savedPosition?.surahId === surah.id;

  const verses = [
    {
      num: 1,
      text: "الْحَمْدُ لِلَّهِ الَّذِي أَنْزَلَ عَلَى عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَلْ لَهُ عِوجًا ۜ",
      tafsir: "الثناء على الله بصفاته التي كلُّها كمال، وبنعمه الظاهرة والباطنة، الدينية والدنيوية، الذي أنزل على عبده ورسوله محمد صلى الله عليه وسلم القرآن، ولم يجعل فيه شيئًا من الميل عن الحق."
    },
    {
      num: 2,
      text: "قَيِّمًا لِيُنْذِرَ بَأْسًا شَدِيدًا مِنْ لَدُنْهُ وَيُبَشِّرَ الْمُؤْمِنِينَ الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا",
      tafsir: "جعله كتابًا مستقيمًا، لا تناقض فيه ولا اختلاف؛ لينذر الكافرين من عذاب شديد من عنده، ويبشر المؤمنين الذين يعملون الصالحات بأن لهم ثوابًا حسنًا وهو الجنة، مقيمين فيه أبدًا."
    },
    {
      num: 4,
      text: "وَيُنْذِرَ الَّذِينَ قَالُوا اتَّخَذَ اللَّهُ وَلَدًا",
      tafsir: "وينذر بهذا القرآن المشركين الذين قالوا: اتخذ الله ولدًا -من الملائكة أو المسيح أو عزير-؛ تنزَّه الله عن ذلك علوًا كبيرًا."
    }
  ];

  return (
    <div className="h-screen flex flex-col bg-[#fdf6e3] dark:bg-background-dark text-gray-800 dark:text-beige-warm">
      <header className="sticky top-0 z-50 flex items-center bg-[#fdf6e3]/80 dark:bg-background-dark/80 backdrop-blur-md p-4 border-b border-primary/10 justify-between">
        <button onClick={onBack} className="p-2 text-primary">
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
        
        <div className="text-center">
          <h2 className="text-lg font-bold font-quran">{surah.name}</h2>
          <p className="text-primary text-[10px] uppercase tracking-widest">الجزء الخامس عشر</p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={handleBookmark}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all duration-300 border-2
              ${isBookmarked 
                ? 'bg-terracotta text-white border-terracotta shadow-md' 
                : 'bg-white/50 dark:bg-white/5 text-gray-500 border-primary/10 hover:border-primary/40'
              }`}
          >
            <span className={`material-symbols-outlined text-[18px] ${isBookmarked ? 'fill-1' : ''}`}>
              {isBookmarked ? 'bookmark_added' : 'bookmark'}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-tight">
              {isBookmarked ? 'تم الحفظ' : 'حفظ التقدم'}
            </span>
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[60] bg-terracotta text-white px-8 py-3 rounded-full shadow-2xl text-xs font-bold animate-in fade-in slide-in-from-top-4 border border-white/20">
           ✨ تم حفظ مكانك في {surah.name}
        </div>
      )}

      {/* Tafsir Bottom Sheet */}
      {activeTafsir && (
        <div 
          className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm transition-opacity animate-in fade-in"
          onClick={() => setActiveTafsir(null)}
        >
          <div 
            className="absolute bottom-0 left-0 right-0 bg-white dark:bg-surface-dark rounded-t-[3rem] p-8 pb-12 shadow-2xl animate-in slide-in-from-bottom-full duration-500 max-w-md mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-1.5 bg-gray-200 dark:bg-white/10 rounded-full mx-auto mb-8"></div>
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-primary">menu_book</span>
              <h3 className="text-lg font-bold">التفسير الميسر</h3>
            </div>
            
            <p className="text-xl font-quran text-right leading-loose mb-6 p-4 bg-primary/5 rounded-2xl border-r-4 border-primary/30">
              "{activeTafsir.ayah}"
            </p>
            
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-gray-600 dark:text-beige-muted text-right">
                {activeTafsir.text}
              </p>
            </div>
            
            <button 
              onClick={() => setActiveTafsir(null)}
              className="mt-8 w-full py-4 bg-primary/10 text-primary rounded-2xl font-bold text-sm active:scale-95 transition-all"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      <main className="flex-1 overflow-y-auto px-6 py-12 pb-72 no-scrollbar">
        {!isBookmarked && (
          <div className="mb-8 p-3 rounded-2xl bg-terracotta/5 border border-terracotta/10 text-center animate-pulse">
            <p className="text-[9px] font-bold text-terracotta uppercase tracking-[0.2em]">
              اضغطي على "حفظ التقدم" بالأعلى للعودة هنا لاحقاً
            </p>
          </div>
        )}

        <div className="mb-16 text-center">
          <h1 className="text-4xl font-quran text-gray-700 dark:text-primary opacity-80 leading-loose">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </h1>
        </div>

        <div className="space-y-12">
          {verses.map((v) => (
            <div 
              key={v.num}
              className={`relative p-6 rounded-[2.5rem] transition-all group border-2 border-transparent hover:bg-primary/5 hover:border-primary/5
                ${v.num === 2 ? 'bg-primary/5 border-primary/10 shadow-sm' : ''}`}
            >
              <p className="text-3xl text-right leading-[2.5] font-quran">
                {v.text}
                <span className={`inline-flex items-center justify-center size-9 rounded-full border-2 text-sm font-display mr-3 leading-none transition-colors
                  ${v.num === 2 ? 'bg-primary border-primary text-white shadow-lg' : 'border-primary/30 text-primary group-hover:border-primary'}`}>
                  {v.num}
                </span>
              </p>
              
              <div className="mt-6 flex items-center justify-between border-t border-primary/5 pt-4">
                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-1.5 text-[10px] font-bold text-primary/60 hover:text-primary transition-colors uppercase tracking-widest"
                >
                  <span className="material-symbols-outlined text-sm">{isPlaying && v.num === 2 ? 'pause' : 'play_circle'}</span>
                  استماع
                </button>

                <button 
                  onClick={() => setActiveTafsir({ ayah: v.text, text: v.tafsir })}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold hover:bg-primary hover:text-white transition-all active:scale-90"
                >
                  <span className="material-symbols-outlined text-[16px]">menu_book</span>
                  تفسير الآية
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 py-10 flex flex-col items-center border-t border-primary/5">
           <button 
             onClick={handleBookmark}
             className={`px-8 py-4 rounded-[2rem] font-bold text-sm flex items-center gap-3 transition-all active:scale-95 shadow-xl
               ${isBookmarked 
                 ? 'bg-white dark:bg-surface-dark text-green-600 border border-green-500/20' 
                 : 'bg-terracotta text-white shadow-terracotta/30 animate-bounce'
               }`}
           >
             <span className="material-symbols-outlined">
               {isBookmarked ? 'task_alt' : 'bookmark_heart'}
             </span>
             {isBookmarked ? 'تم حفظ تقدمكِ هنا' : 'اضغطي هنا لحفظ مكانكِ'}
           </button>
           <p className="mt-4 text-[10px] text-gray-400 font-medium uppercase tracking-[0.2em]">سيظهر لكِ في الصفحة الرئيسية تلقائياً</p>
        </div>
      </main>

      {/* Floating Player */}
      <section className="fixed bottom-6 left-4 right-4 bg-background-dark/95 dark:bg-surface-dark border border-white/5 rounded-[2.5rem] shadow-2xl p-6 z-40 flex flex-col gap-4 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="size-12 rounded-full overflow-hidden ring-2 ring-primary/20">
              <img src="https://picsum.photos/id/1027/100/100" alt="Reciter" className="w-full h-full object-cover grayscale" />
            </div>
            <div>
              <p className="text-white text-sm font-bold">مشاري راشد العفاسي</p>
              <p className="text-gray-400 text-[10px]">الآية 2 • {surah.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <button className="text-white/40"><span className="material-symbols-outlined">skip_next</span></button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="size-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 active:scale-90 transition-transform"
            >
              <span className="material-symbols-outlined text-4xl">{isPlaying ? 'pause' : 'play_arrow'}</span>
            </button>
            <button className="text-white/40"><span className="material-symbols-outlined">skip_previous</span></button>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-[9px] text-gray-500 font-bold tabular-nums">
            <span>0:45</span>
            <span>2:15</span>
          </div>
          <div className="h-1 bg-white/5 rounded-full relative">
            <div className="absolute top-0 right-0 h-full bg-primary/60 w-1/3 rounded-full"></div>
            <div className="absolute top-1/2 right-1/3 -translate-y-1/2 translate-x-1/2 size-2.5 bg-white rounded-full shadow-lg"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReadingView;
