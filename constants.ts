
import { Surah, Dhikr, Hadith } from './types';

export const SURAHS: Surah[] = [
  { id: 1, name: 'سورة الفاتحة', nameEnglish: 'The Opening', type: 'مكية', versesCount: 7 },
  { id: 2, name: 'سورة البقرة', nameEnglish: 'The Cow', type: 'مدنية', versesCount: 286 },
  { id: 3, name: 'سورة آل عمران', nameEnglish: 'The Family of Imran', type: 'مدنية', versesCount: 200 },
  { id: 4, name: 'سورة النساء', nameEnglish: 'The Women', type: 'مدنية', versesCount: 176 },
  { id: 5, name: 'سورة المائدة', nameEnglish: 'The Table Spread', type: 'مدنية', versesCount: 120 },
  { id: 6, name: 'سورة الأنعام', nameEnglish: 'The Cattle', type: 'مكية', versesCount: 165 },
  { id: 7, name: 'سورة الأعراف', nameEnglish: 'The Heights', type: 'مكية', versesCount: 206 },
  { id: 18, name: 'سورة الكهف', nameEnglish: 'The Cave', type: 'مكية', versesCount: 110 }
];

export const MORNING_ADHKAR: Dhikr[] = [
  {
    id: 1,
    text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    translation: "We have reached the morning and at this very time unto Allah belongs all sovereignty...",
    countGoal: 1,
    virtue: "من قالها حين يصبح أجير من الجن حتى يمسي."
  },
  {
    id: 2,
    text: "اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ",
    translation: "O Allah, You are my Lord, there is none worthy of worship but You...",
    countGoal: 1,
    virtue: "سيد الاستغفار: من قالها موقناً بها فمات من يومه دخل الجنة."
  },
  {
    id: 3,
    text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شأْنِي كُلَّهُ وَلاَ تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    translation: "O Ever Living One, O Self-Sustaining One, in Your mercy I seek relief...",
    countGoal: 1,
    virtue: "كان النبي صلى الله عليه وسلم يوصي بها فاطمة رضي الله عنها."
  },
  {
    id: 4,
    text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",
    translation: "Glory is to Allah and praise is to Him, by the multitude of His creation...",
    countGoal: 3,
    virtue: "أفضل ما يذكر به العبد ربه في الصباح."
  },
  {
    id: 5,
    text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    translation: "Glory be to Allah and His is the praise.",
    countGoal: 100,
    virtue: "حطت خطاياه وإن كانت مثل زبد البحر."
  }
];

export const EVENING_ADHKAR: Dhikr[] = [
  {
    id: 1,
    text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    translation: "We have reached the evening and at this very time unto Allah belongs all sovereignty...",
    countGoal: 1,
    virtue: "من قالها حين يمسي أجير من الجن حتى يصبح."
  },
  {
    id: 2,
    text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
    translation: "O Allah, by You we enter the evening and by You we enter the morning...",
    countGoal: 1,
    virtue: "من أذكار المساء الثابتة."
  },
  {
    id: 3,
    text: "أَعُوذُ بِكَلِمَاتِ اللهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    translation: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    countGoal: 3,
    virtue: "لم تضره حمة تلك ليلته."
  },
  {
    id: 4,
    text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْبُخْلِ وَالْجُبْنِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
    translation: "O Allah, I seek refuge in You from anxiety and sorrow...",
    countGoal: 1,
    virtue: "دعاء النبي صلى الله عليه وسلم لتفريج الكروب."
  },
  {
    id: 5,
    text: "يَا رَبِّ لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ، وَلِعَظِيمِ سُلْطَانِكَ",
    translation: "O Lord, to You is praise as befits the glory of Your Face...",
    countGoal: 1,
    virtue: "تعجز الملائكة عن كتابة ثوابها فيرفعونه لله عز وجل."
  }
];

export const HADITHS: Hadith[] = [
  {
    id: 1,
    title: "إنما الأعمال بالنيات",
    body: "عن أمير المؤمنين أبي حفص عمر بن الخطاب رضي الله عنه قال: سمعت رسول الله صلى الله عليه وسلم يقول: \"إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى...\"",
    source: "رواه البخاري ومسلم",
    explanation: "هذا الحديث قاعدة عظيمة من قواعد الإسلام، ومعناه أن قبول الأعمال عند الله تعالى مرتبط بنية العبد وقصده.",
    category: "الإيمان"
  },
  {
    id: 2,
    title: "الدين النصيحة",
    body: "عن أبي رقية تميم بن أوس الداري رضي الله عنه أن النبي صلى الله عليه وسلم قال: \"الدين النصيحة\". قلنا: لمن؟ قال: \"لله ولكتابه ولرسوله ولأئمة المسلمين وعامتهم\".",
    source: "رواه مسلم",
    explanation: "النصيحة كلمة جامعة تتضمن قيام الناصح بحقوق المنصوح له، وهي عماد الدين وقوامه.",
    category: "الأخلاق"
  }
];
