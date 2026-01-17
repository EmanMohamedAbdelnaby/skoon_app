
import React, { useState } from 'react';
import { AppView, Surah } from '../types';
import { SURAHS } from '../constants';

interface MushafViewProps {
  onNavigate: (view: AppView) => void;
  onSelectSurah: (id: number) => void;
}

const MushafView: React.FC<MushafViewProps> = ({ onNavigate, onSelectSurah }) => {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'surah' | 'juz'>('surah');

  const filteredSurahs = SURAHS.filter(s => 
    s.name.includes(search) || s.nameEnglish.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center p-4 justify-between">
          <span className="material-symbols-outlined text-gray-500">settings</span>
          <h2 className="text-xl font-bold">الفهرس</h2>
          <span className="material-symbols-outlined text-primary">menu_book</span>
        </div>

        <div className="px-4 py-3">
          <div className="relative">
            <input 
              className="w-full h-12 bg-white dark:bg-surface-dark border-none rounded-xl pr-12 text-sm placeholder:text-gray-400 focus:ring-1 focus:ring-primary/30"
              placeholder="ابحث عن سورة"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
          </div>
        </div>

        <div className="flex border-b border-gray-100 dark:border-white/5 px-4 gap-8 justify-center">
          <button 
            onClick={() => setTab('surah')}
            className={`flex flex-col items-center pb-3 pt-4 border-b-2 transition-all ${tab === 'surah' ? 'border-primary text-primary' : 'border-transparent text-gray-400'}`}
          >
            <span className="text-sm font-bold">السور</span>
          </button>
          <button 
            onClick={() => setTab('juz')}
            className={`flex flex-col items-center pb-3 pt-4 border-b-2 transition-all ${tab === 'juz' ? 'border-primary text-primary' : 'border-transparent text-gray-400'}`}
          >
            <span className="text-sm font-bold">الأجزاء</span>
          </button>
        </div>
      </header>

      <main className="px-4 py-6 flex flex-col gap-3 pb-32">
        {tab === 'surah' ? (
          filteredSurahs.map((surah) => (
            <div 
              key={surah.id}
              onClick={() => onSelectSurah(surah.id)}
              className="flex items-center gap-4 bg-white dark:bg-surface-dark px-4 py-4 justify-between rounded-2xl shadow-sm border border-gray-100 dark:border-white/5 hover:border-primary/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="text-primary flex items-center justify-center rounded-xl bg-primary/10 shrink-0 size-12 font-bold">
                  {surah.id}
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold font-quran">{surah.name}</p>
                  <p className="text-xs text-gray-400">{surah.nameEnglish} • {surah.type}</p>
                </div>
              </div>
              <div className="text-left">
                <p className="text-sm font-medium">{surah.versesCount} آية</p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-10 text-center text-gray-400 italic">
            قائمة الأجزاء قيد التطوير..
          </div>
        )}
      </main>
    </div>
  );
};

export default MushafView;
