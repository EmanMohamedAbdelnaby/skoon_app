
import React from 'react';

interface NotificationsViewProps {
  onBack: () => void;
}

interface AppNotification {
  id: number;
  title: string;
  message: string;
  time: string;
  icon: string;
  type: 'adhkar' | 'tazkiyah' | 'quran' | 'general';
  isRead: boolean;
}

const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: 1,
    title: 'تذكير بأذكار المساء',
    message: 'حان الآن وقت أذكار المساء، اجعلي لسانك رطباً بذكر الله.',
    time: 'منذ ١٠ دقائق',
    icon: 'dark_mode',
    type: 'adhkar',
    isRead: false
  },
  {
    id: 2,
    title: 'تزكية النفس',
    message: 'لقد أتممتِ ٥ أيام متواصلة في تبديل سلوك "الغضب السريع"، استمري!',
    time: 'منذ ساعتين',
    icon: 'spa',
    type: 'tazkiyah',
    isRead: false
  },
  {
    id: 3,
    title: 'ورد القرآن الكريم',
    message: 'لا تنسي وردك اليومي، لم يتبقَ لك سوى صفحة واحدة لإنهاء سورة الكهف.',
    time: 'منذ ٥ ساعات',
    icon: 'auto_stories',
    type: 'quran',
    isRead: true
  },
  {
    id: 4,
    title: 'آية اليوم',
    message: '"أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ"، تفكري في جمال هذه الآية اليوم.',
    time: 'أمس',
    icon: 'flare',
    type: 'general',
    isRead: true
  }
];

const NotificationsView: React.FC<NotificationsViewProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col">
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md p-4 flex items-center justify-between border-b border-primary/5">
        <button onClick={onBack} className="p-2 text-primary">
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
        <h2 className="text-lg font-bold">التنبيهات</h2>
        <button className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-1">مسح الكل</button>
      </header>

      <main className="flex-1 p-6 space-y-4">
        {MOCK_NOTIFICATIONS.map((notif) => (
          <div 
            key={notif.id}
            className={`flex items-start gap-4 p-5 rounded-3xl border transition-all 
              ${notif.isRead 
                ? 'bg-white/50 dark:bg-surface-dark/50 border-gray-100 dark:border-white/5 opacity-60' 
                : 'bg-white dark:bg-surface-dark border-primary/10 shadow-sm'
              }`}
          >
            <div className={`size-12 rounded-2xl flex items-center justify-center shrink-0 shadow-inner
              ${notif.type === 'adhkar' ? 'bg-orange-100 text-orange-600' : 
                notif.type === 'tazkiyah' ? 'bg-olive-muted/10 text-olive-muted' : 
                notif.type === 'quran' ? 'bg-terracotta/10 text-terracotta' : 
                'bg-primary/10 text-primary'}
            `}>
              <span className="material-symbols-outlined">{notif.icon}</span>
            </div>
            
            <div className="flex-1 space-y-1">
              <div className="flex justify-between items-center">
                <h3 className={`font-bold text-sm ${notif.isRead ? 'text-gray-500' : 'text-gray-900 dark:text-beige-warm'}`}>
                  {notif.title}
                </h3>
                <span className="text-[10px] text-gray-400">{notif.time}</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-beige-muted leading-relaxed">
                {notif.message}
              </p>
            </div>
          </div>
        ))}

        {MOCK_NOTIFICATIONS.length === 0 && (
          <div className="py-20 flex flex-col items-center opacity-30 text-center">
            <span className="material-symbols-outlined text-6xl mb-4">notifications_off</span>
            <p>لا توجد تنبيهات حالياً</p>
          </div>
        )}
      </main>

      <footer className="p-8 text-center">
        <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">تنبيهات سكون هادئة دائماً</p>
      </footer>
    </div>
  );
};

export default NotificationsView;
