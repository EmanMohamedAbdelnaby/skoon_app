
import React, { useState, useEffect } from 'react';
import { AppView, SavedPosition } from './types';
import HomeView from './pages/HomeView';
import MushafView from './pages/MushafView';
import AdhkarView from './pages/AdhkarView';
import TazkiyahView from './pages/TazkiyahView';
import SettingsView from './pages/SettingsView';
import SearchView from './pages/SearchView';
import ReadingView from './pages/ReadingView';
import HadithView from './pages/HadithView';
import HadithListView from './pages/HadithListView';
import NotificationsView from './pages/NotificationsView';
import Navigation from './components/Navigation';
import SplashScreen from './components/SplashScreen';
import { MORNING_ADHKAR, EVENING_ADHKAR } from './constants';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [view, setView] = useState<AppView>('home');
  const [adhkarCount, setAdhkarCount] = useState(0);
  const [quranProgress, setQuranProgress] = useState(50);
  const [currentSurahId, setCurrentSurahId] = useState<number | null>(null);
  const [currentHadithId, setCurrentHadithId] = useState<number>(1);
  const [savedPosition, setSavedPosition] = useState<SavedPosition | null>(null);

  useEffect(() => {
    // تطبيق السمة المخزنة عند التحميل
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }

    // Load saved position from localStorage on mount
    const saved = localStorage.getItem('sukoon_bookmark');
    if (saved) {
      setSavedPosition(JSON.parse(saved));
    }

    const timer = setTimeout(() => setIsLoading(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  const handleSavePosition = (pos: SavedPosition) => {
    setSavedPosition(pos);
    localStorage.setItem('sukoon_bookmark', JSON.stringify(pos));
  };

  const renderView = () => {
    switch (view) {
      case 'home':
        return (
          <HomeView 
            onNavigate={setView} 
            adhkarCount={adhkarCount} 
            quranProgress={quranProgress} 
            savedPosition={savedPosition}
            onContinueReading={(id) => {
              setCurrentSurahId(id);
              setView('reading');
            }}
          />
        );
      case 'mushaf':
        return <MushafView onNavigate={setView} onSelectSurah={(id) => { setCurrentSurahId(id); setView('reading'); }} />;
      case 'adhkarMorning':
        return <AdhkarView onNavigate={setView} title="أذكار الصباح" adhkarList={MORNING_ADHKAR} type="morning" />;
      case 'adhkarEvening':
        return <AdhkarView onNavigate={setView} title="أذكار المساء" adhkarList={EVENING_ADHKAR} type="evening" />;
      case 'tazkiyah':
        return <TazkiyahView onNavigate={setView} />;
      case 'settings':
        return <SettingsView onBack={() => setView('home')} />;
      case 'search':
        return <SearchView onNavigate={setView} />;
      case 'notifications':
        return <NotificationsView onBack={() => setView('home')} />;
      case 'reading':
        return (
          <ReadingView 
            surahId={currentSurahId || 18} 
            onBack={() => setView('mushaf')} 
            onSavePosition={handleSavePosition}
            savedPosition={savedPosition}
          />
        );
      case 'hadithList':
        return <HadithListView onBack={() => setView('home')} onSelectHadith={(id) => { setCurrentHadithId(id); setView('hadith'); }} />;
      case 'hadith':
        return <HadithView hadithId={currentHadithId} onBack={() => setView('hadithList')} />;
      default:
        return <HomeView onNavigate={setView} adhkarCount={adhkarCount} quranProgress={quranProgress} savedPosition={savedPosition} onContinueReading={(id) => { setCurrentSurahId(id); setView('reading'); }} />;
    }
  };

  if (isLoading) return <SplashScreen />;

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-background-light dark:bg-background-dark relative shadow-xl overflow-x-hidden animate-in fade-in duration-700">
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {renderView()}
      </div>
      {!['reading', 'adhkarMorning', 'adhkarEvening', 'hadith', 'notifications'].includes(view) && (
        <Navigation currentView={view} onNavigate={setView} />
      )}
    </div>
  );
};

export default App;
