import { useCallback } from 'react';
import type { Language } from '../types';

const translations = {
  en: {
    title: "Scent Persona",
    subtitle: "Craft Your Signature Scent",
    quizTitle: "Discover Your Scent Profile",
    quizInstructions: "Answer the following questions to reveal the essence of your personality. Your answers will help us craft a unique fragrance just for you.",
    startQuiz: "Start Discovery",
    submitQuiz: "Generate My Scent",
    loadingTitle: "Distilling Your Essence...",
    loadingMessages: [
      "Analyzing your personality traits...",
      "Translating character into scent notes...",
      "Searching for the perfect aromatic blend...",
      "Crafting your unique perfume story...",
      "The final touches are being added...",
    ],
    resultsTitle: "Your Scent Persona is Ready!",
    perfumeProfile: "Perfume Profile",
    perfumeStory: "Your Scent's Story",
    perfumerNotes: "Artisan's Formula (For Production Only)",
    customizeTitle: "Customize Your Creation",
    bottleSelection: "Choose Your Bottle",
    yourBottle: "Your Bespoke Bottle",
    sizeSelection: "Select Size",
    nameYourScent: "Name Your Scent",
    placeholderName: "e.g., 'Midnight Bloom'",
    confirmOrder: "Confirm & Create",
    orderConfirmedTitle: "Your Creation is Confirmed!",
    orderConfirmedMessage: "Your unique perfume is now being meticulously crafted. You can use the QR code below to track your order or share your creation with friends.",
    yourQRCode: "Your Unique QR Code",
    startOver: "Create Another",
    agree: "Agree",
    disagree: "Disagree",
    previousQuestion: "Previous Question",
    goHome: "Go to homepage",
    aboutTitle: "About Scent Persona",
    aboutParagraph1: "Scent Persona is an exploration into the art of fragrance, powered by cutting-edge AI. By analyzing your answers to a personality quiz based on the Big Five model, we generate a completely unique scent profile that reflects your individuality.",
    aboutParagraph2: "From the poetic scent description and story to the photorealistic bottle design, every element is crafted by Google's Gemini API to provide a deeply personal and immersive experience. Discover the fragrance that tells your story.",
    createYourScent: "Create Your Scent",
    aboutLink: "About",
    bottleGenerationError: "A custom bottle could not be generated at this time. A standard design will be used.",
    regenerateBottle: "Regenerate Design",
  },
  ar: {
    title: "شخصية العطر",
    subtitle: "اصنع عطرك المميز",
    quizTitle: "اكتشف بصمتك العطرية",
    quizInstructions: "أجب عن الأسئلة التالية للكشف عن جوهر شخصيتك. ستساعدنا إجاباتك في تصميم عطر فريد خصيصًا لك.",
    startQuiz: "ابدأ الاكتشاف",
    submitQuiz: "اصنع عطري",
    loadingTitle: "نقطّر جوهرك...",
    loadingMessages: [
      "تحليل سمات شخصيتك...",
      "ترجمة الطابع الشخصي إلى نوتات عطرية...",
      "البحث عن المزيج العطري المثالي...",
      "صياغة قصة عطرك الفريدة...",
      "تُضاف الآن اللمسات الأخيرة...",
    ],
    resultsTitle: "شخصيتك العطرية جاهزة!",
    perfumeProfile: "بصمة العطر",
    perfumeStory: "قصة عطرك",
    perfumerNotes: "صيغة الحرفي (للاستخدام الإنتاجي فقط)",
    customizeTitle: "خصّص إبداعك",
    bottleSelection: "اختر القارورة",
    yourBottle: "زجاجتك المصممة خصيصًا",
    sizeSelection: "اختر الحجم",
    nameYourScent: "أطلق اسمًا على عطرك",
    placeholderName: "مثال: 'همس الليل'",
    confirmOrder: "تأكيد والبدء بالصنع",
    orderConfirmedTitle: "تم تأكيد إبداعك!",
    orderConfirmedMessage: "عطرك الفريد قيد التحضير الآن بدقة وعناية. يمكنك استخدام رمز الاستجابة السريعة أدناه لتتبع طلبك أو مشاركة إبداعك مع الأصدقاء.",
    yourQRCode: "رمز QR الخاص بك",
    startOver: "اصنع عطرًا آخر",
    agree: "أوافق",
    disagree: "لا أوافق",
    previousQuestion: "السؤال السابق",
    goHome: "الذهاب إلى الصفحة الرئيسية",
    aboutTitle: "عن شخصية العطر",
    aboutParagraph1: "شخصية العطر هو استكشاف لفن العطور، مدعوم بأحدث تقنيات الذكاء الاصطناعي. من خلال تحليل إجاباتك على اختبار شخصية يستند إلى نموذج العوامل الخمسة الكبرى، نبتكر بصمة عطرية فريدة تمامًا تعكس شخصيتك.",
    aboutParagraph2: "من الوصف الشعري للعطر وقصته إلى تصميم الزجاجة الواقعي، كل عنصر تم إبداعه بواسطة واجهة برمجة تطبيقات Gemini من Google لتقديم تجربة شخصية وغامرة بعمق. اكتشف العطر الذي يروي قصتك.",
    createYourScent: "اصنع عطرك",
    aboutLink: "عن التطبيق",
    bottleGenerationError: "تعذر إنشاء تصميم قارورة مخصص في الوقت الحالي. سيتم استخدام تصميم قياسي.",
    regenerateBottle: "إعادة إنشاء التصميم",
  }
};

export const useLocalization = (language: Language) => {
  const t = useCallback((key: keyof typeof translations.en) => {
    // FIX: The value could be string or string[], but we assume `t` is only for strings.
    // The `T` function is for arrays. The component using this hook must use the right function.
    // A type assertion is used here to satisfy TypeScript, as the return type of `t` is otherwise inferred
    // as `string | string[]`, causing type errors where a `string` is explicitly required.
    return (translations[language][key] || translations.en[key]) as string;
  }, [language]);

  const T = useCallback((key: keyof typeof translations.en, index: number) => {
      const messages = translations[language][key];
      if (Array.isArray(messages)) {
          return messages[index % messages.length];
      }
      return '';
  }, [language]);


  return { t, T };
};