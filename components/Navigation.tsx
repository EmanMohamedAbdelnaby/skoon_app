
import React from 'react';
import { AppView } from '../types';

interface NavigationProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'home', icon: 'home', label: 'الرئيسية' },
    { id: 'mushaf', icon: 'menu_book', label: 'المصحف' },
    { id: 'tazkiyah', icon: 'potted_plant', label: 'تزكية' },
    { id: 'search', icon: 'search', label: 'بحث' },
    { id: 'settings', icon: 'settings', label: 'إعدادات' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-background-dark/95 backdrop-blur-xl border-t border-primary/10 px-4 pt-3 pb-8 z-50 flex justify-around items-center max-w-md mx-auto">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id as AppView)}
          className={`flex flex-col items-center gap-1 transition-all duration-200 ${
            currentView === item.id ? 'text-primary scale-110' : 'text-gray-400'
          }`}
        >
          <span className={`material-symbols-outlined ${currentView === item.id ? 'fill-1' : ''}`}>
            {item.icon}
          </span>
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
