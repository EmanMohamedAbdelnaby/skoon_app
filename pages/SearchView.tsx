
import React, { useState } from 'react';
import { AppView } from '../types';

interface SearchViewProps {
  onNavigate: (view: AppView) => void;
}

const SearchView: React.FC<SearchViewProps> = ({ onNavigate }) => {
  const [searchMode, setSearchMode] = useState<'meaning' | 'text'>('meaning');
  const [query, setQuery] = useState('');

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-32">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-white/5">
        <div className="flex items-center p-4 justify-between max-w-md mx-auto">
          <button onClick={() => onNavigate('home')} className="p-2 text-gray-500">
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
          <h2 className="text-lg font-bold">البحث القرآني</h2>
          <span className="material-symbols-outlined p-2 text-gray-400">info</span>
        </div>
        
        {/* Search Mode Toggle */}
        <div className="flex p-1 bg-gray-100 dark:bg-black/20 rounded-2xl mx-6 mb-4">
          <button 
            onClick={() => setSearchMode('meaning')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2
              ${searchMode === 'meaning' 
                ? 'bg-white dark:bg-surface-dark text-primary shadow-sm' 
                : 'text-gray-400'}`}
          >
            <span className="material-symbols-outlined text-sm">auto_awesome</span>
            بحث بالمعنى
          </button>
          <button 
            onClick={() => setSearchMode('text')}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2
              ${searchMode === 'text' 
                ? 'bg-white dark:bg-surface-dark text-primary shadow-sm' 
                : 'text-gray-400'}`}
          >
            <span className="material-symbols-outlined text-sm">text_fields</span>
            بحث بالنص
          </button>
        </div>
      </header>

      <div className="px-6 py-6">
        {/* Search Input */}
        <div className="relative mb-8">
          <input 
            className="w-full h-16 bg-white dark:bg-surface-dark border-none rounded-[2rem] pr-14 text-lg placeholder:text-gray-400 shadow-sm focus:ring-2 focus:ring-primary/30 transition-all"
            placeholder={searchMode === 'meaning' ? "عن ماذا تريدين البحث بالمعنى؟" : "اكتبي نص الآية الكريمة..."}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span className="material-symbols-outlined absolute right-5 top-1/2 -translate-y-1/2 text-primary">
            {searchMode === 'meaning' ? 'psychology' : 'search'}
          </span>
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500"
            >
              <span className="material-symbols-outlined">cancel</span>
            </button>
          )}
        </div>

        {/* Suggestion Chips */}
        <div className="mb-10">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
            {searchMode === 'meaning' ? 'مواضيع مقترحة' : 'كلمات شائعة'}
          </p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {(searchMode === 'meaning' 
              ? ['✨ السكينة', 'الصبر', 'التوكل', 'الرحمة', 'بر الوالدين'] 
              : ['الصلاة', 'الزكاة', 'الجبال', 'السموات', 'الناس']
            ).map(topic => (
              <button 
                key={topic}
                onClick={() => setQuery(topic.replace('✨ ', ''))}
                className="flex h-10 shrink-0 items-center justify-center px-6 rounded-full bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 text-sm font-medium shadow-sm active:scale-95 transition-all"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Results Container */}
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold">نتائج البحث</h3>
            <span className="text-[10px] font-bold text-primary bg-primary/10 px-3 py-1 rounded-full uppercase">
              {query ? '3 نتائج' : 'ابدئي البحث'}
            </span>
          </div>

          {query ? (
            <>
              {[
                { ref: 'سورة الشرح، آية 6', text: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', tafsir: 'إن مع الضيق والشدة فرجاً ومخرجاً قريباً.' },
                { ref: 'سورة الرعد، آية 28', text: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', tafsir: 'راحة القلوب الحقيقية تكون بالاتصال بخالقها.' }
              ].map((result, i) => (
                <div key={i} className="bg-white dark:bg-surface-dark rounded-[2rem] border border-gray-100 dark:border-white/5 shadow-sm overflow-hidden transition-all hover:border-primary/30 group">
                  <div className="h-1 w-full bg-primary/10">
                    <div className="h-full bg-primary w-1/4"></div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{result.ref}</span>
                      <span className="material-symbols-outlined text-gray-400 hover:text-primary cursor-pointer transition-colors">bookmark</span>
                    </div>
                    <p className="text-2xl font-bold font-quran mb-6 text-right leading-loose group-hover:text-primary transition-colors">{result.text}</p>
                    <div className="flex gap-3 pt-4 border-t border-gray-50 dark:border-white/5">
                      <span className="material-symbols-outlined text-primary/40 text-sm">description</span>
                      <p className="text-xs text-gray-500 dark:text-beige-muted leading-relaxed italic">
                        {searchMode === 'meaning' ? 'لماذا ظهرت؟ لأنها تتحدث عن طمأنينة القلب والفرج.' : `تفسير: ${result.tafsir}`}
                      </p>
                    </div>
                    <div className="mt-6 flex gap-3">
                      <button className="flex-1 bg-primary text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 active:scale-95 transition-all">
                        <span className="material-symbols-outlined text-sm">menu_book</span>
                        قراءة السورة
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <div className="p-8 flex flex-col items-center justify-center opacity-40">
                <div className="size-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4"></div>
                <p className="text-[10px] font-bold uppercase tracking-widest">تحميل المزيد من النتائج...</p>
              </div>
            </>
          ) : (
            <div className="py-20 flex flex-col items-center text-center opacity-30">
               <div className="size-20 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-5xl">
                    {searchMode === 'meaning' ? 'auto_awesome' : 'manage_search'}
                  </span>
               </div>
               <p className="text-sm font-medium">
                 {searchMode === 'meaning' 
                   ? 'ابحثي عن موضوعات مثل "الراحة النفسية" أو "الصبر"' 
                   : 'اكتبي كلمات من الآية للوصول إليها بسرعة'}
               </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchView;
