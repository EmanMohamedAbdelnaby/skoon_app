
import React, { useEffect, useState } from 'react';

const SplashScreen: React.FC = () => {
  const [showTagline, setShowTagline] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowTagline(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-background-light dark:bg-background-dark flex flex-col items-center justify-center overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-olive-muted/5 rounded-full blur-3xl"></div>

      <div className="relative flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-1000">
        {/* Logo/Icon Container */}
        <div className="relative">
          <div className="size-24 bg-primary rounded-[2rem] rotate-45 flex items-center justify-center shadow-2xl shadow-primary/20">
            <span className="material-symbols-outlined text-white text-5xl -rotate-45 select-none">
              eco
            </span>
          </div>
          <div className="absolute -inset-4 border border-primary/10 rounded-[2.5rem] rotate-45 animate-spin-slow"></div>
        </div>

        {/* Brand Name */}
        <div className="text-center">
          <h1 className="text-6xl font-quran font-bold text-gray-900 dark:text-beige-warm tracking-tighter mb-2">
            سُكُون
          </h1>
          <div className={`h-0.5 bg-primary/20 rounded-full transition-all duration-1000 mx-auto ${showTagline ? 'w-full' : 'w-0'}`}></div>
          <p className={`text-sm font-medium text-gray-400 mt-4 tracking-[0.3em] uppercase transition-all duration-1000 transform ${showTagline ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            بالدوامِ نَقترب
          </p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="absolute bottom-12 text-center">
        <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest animate-pulse">
          جاري التحميل...
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
