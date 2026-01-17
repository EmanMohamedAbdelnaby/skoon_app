
import React, { useState } from 'react';
import { HADITHS } from '../constants';

interface HadithListViewProps {
  onBack: () => void;
  onSelectHadith: (id: number) => void;
}

const HadithListView: React.FC<HadithListViewProps> = ({ onBack, onSelectHadith }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredHadiths = HADITHS.filter(h => 
    h.title.includes(searchTerm) || h.body.includes(searchTerm)
  );

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 flex items-center justify-between border-b border-primary/5">
        <button onClick={onBack} className="p-2 text-primary">
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
        <h2 className="text-lg font-bold">الأحاديث النبوية</h2>
        <div className="w-10"></div>
      </header>

      <div className="px-6 py-4">
        <div className="relative">
          <input 
            type="text"
            className="w-full h-12 bg-white dark:bg-surface-dark border-none rounded-xl pr-12 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-primary/20"
            placeholder="ابحث في الأحاديث..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
        </div>
      </div>

      <main className="flex-1 p-6 space-y-4 pb-32">
        {filteredHadiths.length > 0 ? (
          filteredHadiths.map((hadith) => (
            <div 
              key={hadith.id}
              onClick={() => onSelectHadith(hadith.id)}
              className="bg-white dark:bg-surface-dark p-6 rounded-3xl border border-primary/5 shadow-sm hover:border-primary/30 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold text-primary bg-primary/5 px-2 py-1 rounded-lg uppercase tracking-widest">
                  {hadith.category || 'عام'}
                </span>
                <span className="material-symbols-outlined text-gray-300 group-hover:text-primary transition-colors">arrow_left</span>
              </div>
              <h3 className="text-lg font-bold mb-3 dark:text-beige-warm">{hadith.title}</h3>
              <p className="text-sm text-gray-500 dark:text-beige-muted line-clamp-2 leading-relaxed">
                {hadith.body}
              </p>
              <div className="mt-4 pt-4 border-t border-gray-50 dark:border-white/5 flex items-center text-[10px] text-gray-400 italic">
                <span>{hadith.source}</span>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 opacity-30">
            <span className="material-symbols-outlined text-6xl mb-4">search_off</span>
            <p>لا توجد نتائج مطابقة</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default HadithListView;
