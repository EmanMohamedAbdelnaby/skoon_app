
import React, { useState, useEffect } from 'react';

interface SettingsViewProps {
  onBack: () => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ onBack }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // التحقق من الوضع الحالي عند تحميل الصفحة
    const currentTheme = document.documentElement.classList.contains('dark');
    setIsDarkMode(currentTheme);
  }, []);

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      html.classList.add('light');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      html.classList.remove('light');
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
    
    if (navigator.vibrate) navigator.vibrate(10);
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-24 animate-in fade-in duration-500">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-white/5 p-4 flex items-center">
        <button onClick={onBack} className="p-2 text-primary">
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
        <h2 className="flex-1 text-center font-bold text-lg dark:text-beige-warm">الإعدادات</h2>
        <div className="w-10"></div>
      </header>

      <main className="p-6 space-y-10">
        <section>
          <h3 className="text-lg font-bold mb-4 dark:text-beige-warm">الإعدادات المرئية</h3>
          <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 space-y-6 shadow-sm border border-gray-100 dark:border-white/5">
            
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`size-10 rounded-2xl flex items-center justify-center transition-colors ${isDarkMode ? 'bg-primary/20 text-primary' : 'bg-gray-100 text-gray-500'}`}>
                  <span className="material-symbols-outlined">
                    {isDarkMode ? 'dark_mode' : 'light_mode'}
                  </span>
                </div>
                <div>
                  <p className="font-medium dark:text-beige-warm">الوضع الداكن</p>
                  <p className="text-[10px] text-gray-400">تحويل ألوان التطبيق للوضع الليلي</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={isDarkMode}
                  onChange={toggleDarkMode}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="h-px w-full bg-gray-50 dark:bg-white/5"></div>

            <div className="space-y-4">
              <div className="flex justify-between text-sm font-medium dark:text-beige-warm">
                <span>حجم الخط</span>
                <span className="text-primary">متوسط</span>
              </div>
              <div className="h-1.5 w-full bg-gray-100 dark:bg-white/10 rounded-full">
                <div className="h-full w-1/2 bg-primary rounded-full relative">
                  <div className="absolute -right-2 top-1/2 -translate-y-1/2 size-4 bg-primary rounded-full ring-4 ring-white dark:ring-surface-dark shadow-sm"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">psychiatry</span>
                <span className="font-medium dark:text-beige-warm">ظهور النبتة</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-4 dark:text-beige-warm">إعدادات الصوت</h3>
          <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-white/5">
             <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">record_voice_over</span>
                </div>
                <div>
                  <p className="font-medium dark:text-beige-warm">اختيار القارئ</p>
                  <p className="text-xs text-gray-400">مشاري بن راشد العفاسي</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-gray-400">expand_more</span>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold mb-4 dark:text-beige-warm">التنبيهات</h3>
          <div className="bg-white dark:bg-surface-dark rounded-3xl p-2 shadow-sm border border-gray-100 dark:border-white/5 divide-y divide-gray-50 dark:divide-white/5">
            <div className="flex items-center justify-between p-4">
               <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">notifications_active</span>
                <span className="font-medium dark:text-beige-warm">مواقيت الصلاة</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4">
               <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">auto_stories</span>
                <span className="font-medium dark:text-beige-warm">أذكار اليوم</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </section>

        <div className="text-center pt-8 space-y-2 opacity-40">
           <p className="text-xs dark:text-beige-muted">سكون - الإصدار 1.2.0</p>
           <div className="flex justify-center gap-4 text-xs font-bold text-primary">
             <button>سياسة الخصوصية</button>
             <span>•</span>
             <button>الشروط والأحكام</button>
           </div>
        </div>
      </main>
    </div>
  );
};

export default SettingsView;
