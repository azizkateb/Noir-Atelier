export type Language = "en" | "ar";

type NestedTranslations = {
  [key: string]: string | NestedTranslations;
};

export const translations: Record<Language, NestedTranslations> = {
  en: {
    nav: {
      work: "Work",
      skills: "Skills",
      journal: "Journal",
      faq: "FAQ",
      startProject: "Start a project",
      contact: "Contact",
    },
    hero: {
      badgeOne: "Luxury Launch Systems",
      badgeTwo: "Global / Remote",
      titleLineOne: "EDITORIAL SYSTEMS",
      titleLineTwo: "FOR BRANDS",
      titleLineThree: "THAT LEAD",
      description:
        "Noir Atelier builds poised digital flagships with oversized typography, high-clarity composition, and motion that feels smooth, minimal, and certain.",
      primaryCta: "View selected work",
      secondaryCta: "See our framework",
      statOneNumber: "28",
      statOneLabel: "Projects launched",
      statTwoNumber: "37%",
      statTwoLabel: "Avg. engagement lift",
      statThreeNumber: "Open",
      statThreeLabel: "Q3 availability",
    },
    featuredMedia: {
      eyebrow: "Featured Media Showcase",
      heading: "A full-bleed visual pause between strategy and proof.",
      copy: "Use this block for campaign imagery, film stills, launch art direction, or a premium studio reel thumbnail.",
    },
    featuredWorks: {
      eyebrow: "Featured Works",
      heading:
        "Selected launch systems with editorial restraint and commercial edge.",
      copy: "Each card is ready to become a deeper case study once you connect real project content.",
      caseStudy: "Case Study",
      workOneTitle: "Maison Arc Launch Platform",
      workOneCategory: "Brand Platform",
      workOneSummary:
        "A monochrome launch site pairing cinematic pacing with a cleaner conversion path for a luxury label.",
      workTwoTitle: "Hollow Objects Campaign",
      workTwoCategory: "Creative Direction",
      workTwoSummary:
        "An editorial-first campaign system built to scale from homepage takeovers to modular product storytelling.",
      workThreeTitle: "Northline Reintroduction",
      workThreeCategory: "Digital Flagship",
      workThreeSummary:
        "A calmer, sharper web experience for a mature studio ready to reposition around premium expertise.",
    },
    skills: {
      titleCore: "CORE",
      titleSkills: "SKILLS",
    },
    framework: {
      eyebrow: "Framework / Process",
      heading:
        "A three-step system for moving from clarity to launch without losing momentum.",
      stepOneTitle: "Discover",
      stepOneCopy:
        "We gather context, map audience tension, and identify the sharpest opportunity for differentiation.",
      stepTwoTitle: "Define & Design",
      stepTwoCopy:
        "We shape the visual system, narrative structure, and interface language into a cohesive flagship direction.",
      stepThreeTitle: "Launch & Scale",
      stepThreeCopy:
        "We refine, deploy, and expand the system so the launch feels polished now and durable later.",
    },
    journal: {
      eyebrow: "Journal",
      heading:
        "Thought pieces, references, and process notes that deepen the studio voice.",
      copy: "Placeholder entries are ready for essays, launch recaps, or commentary on visual culture.",
      entryOneDate: "May 2026",
      entryOneTitle: "Why premium websites need visual pauses",
      entryOneSummary:
        "A short note on rhythm, contrast, and giving content enough silence to feel expensive.",
      entryTwoDate: "April 2026",
      entryTwoTitle: "Case studies should edit, not explain",
      entryTwoSummary:
        "How to reduce noise while keeping substance in brand and product storytelling.",
      entryThreeDate: "March 2026",
      entryThreeTitle: "Spacing is a strategic decision",
      entryThreeSummary:
        "The relationship between negative space, trust, and perceived quality in agency pages.",
    },
    faq: {
      eyebrow: "FAQ",
      heading:
        "A restrained answer layer for the questions clients ask before they inquire.",
      copy: "The accordion is intentionally simple and avoids advanced motion so the page stays focused on structure and pace.",
      questionOne: "Can this become a full agency site?",
      answerOne:
        "Yes. The current build is intentionally modular, so you can add service pages, case-study routes, and CMS content without reworking the homepage architecture.",
      questionTwo: "Why are the interactions minimal?",
      answerTwo:
        "The first pass prioritizes layout, typography, spacing, and hierarchy. Motion can be layered in later once the static composition feels resolved.",
      questionThree: "Where should future animation logic live?",
      answerThree:
        "Use lib/animations.ts for reusable presets and lib/gsap.ts for future setup helpers when you are ready to add richer motion.",
    },
    cta: {
      eyebrow: "Call To Action",
      heading:
        "Ready to turn the scaffold into a client-ready agency presence?",
      copy: "Replace the placeholders with real work, tighten the copy, and later layer in motion once the static composition feels complete.",
      email: "hello@noiratelier.studio",
      backToTop: "Back to top",
    },
    footer: {
      name: "Noir Atelier",
      tech: "Next.js / TypeScript / Tailwind CSS",
    },
    stats: {
      statOneLabel: "Projects launched",
      statTwoLabel: "Avg. engagement lift",
      statThreeLabel: "Q3 availability",
    },
  },
  ar: {
    nav: {
      work: "الأعمال",
      skills: "المهارات",
      journal: "المقالات",
      faq: "الأسئلة",
      startProject: "ابدأ مشروعك",
      contact: "تواصل",
    },
    hero: {
      badgeOne: "أنظمة إطلاق فاخرة",
      badgeTwo: "عالمي / عن بُعد",
      titleLineOne: "أنظمة تحريرية",
      titleLineTwo: "للعلامات الرائدة",
      titleLineThree: "",
      description:
        "نصمم تجارب رقمية راقية للعلامات الطموحة، بتايبوغرافي قوي، وتكوين بصري واضح، وحركة سلسة وحديثة.",
      primaryCta: "شاهد الأعمال المختارة",
      secondaryCta: "اكتشف منهجيتنا",
      statOneNumber: "28",
      statOneLabel: "مشروعاً منجزاً",
      statTwoNumber: "37%",
      statTwoLabel: "زيادة التفاعل",
      statThreeNumber: "متاح",
      statThreeLabel: "توفر الربع الثالث",
    },
    featuredMedia: {
      eyebrow: "عرض بصري مميز",
      heading: "مساحة بصرية غامرة بين الاستراتيجية والإثبات.",
      copy: "استخدم هذا القسم لعرض صور الحملات، لقطات الأفلام، اتجاهات الإطلاق، أو لمحة فاخرة عن أعمال الاستوديو.",
    },
    featuredWorks: {
      eyebrow: "أعمال مختارة",
      heading: "مشاريع إطلاق مختارة تجمع بين الضبط التحريري والحافة التجارية.",
      copy: "كل بطاقة جاهزة لتصبح دراسة حالة أعمق بمجرد ربط محتوى المشروع الحقيقي.",
      caseStudy: "دراسة حالة",
      workOneTitle: "منصة إطلاق ميزون آرك",
      workOneCategory: "منصة علامة",
      workOneSummary:
        "موقع إطلاق أحادي اللون يجمع بين الإيقاع السينمائي ومسار تحويل أنظف لعلامة فاخرة.",
      workTwoTitle: "حملة الأجسام المجوفة",
      workTwoCategory: "إخراج إبداعي",
      workTwoSummary:
        "نظام حملة تحريري صُمم ليتوسع من واجهات رئيسية إلى سرد منتجات معياري.",
      workThreeTitle: "إعادة تقديم نورثلين",
      workThreeCategory: "منصة رقمية",
      workThreeSummary:
        "تجربة ويب أكثر هدوءاً ووضوحاً لاستوديو ناضج جاهز لإعادة التموضع حول الخبرة المتميزة.",
    },
    skills: {
      titleCore: "المهارات",
      titleSkills: "الأساسية",
    },
    framework: {
      eyebrow: "المنهجية / العملية",
      heading: "نظام من ثلاث خطوات للانتقال من الوضوح إلى الإطلاق دون فقدان الزخم.",
      stepOneTitle: "الاكتشاف",
      stepOneCopy:
        "نجمع السياق، ونحدد توتر الجمهور، ونكتشف الفرصة الأكثر وضوحاً للتميز.",
      stepTwoTitle: "التحديد والتصميم",
      stepTwoCopy:
        "نشكل النظام البصري والبنية السردية ولغة الواجهة في اتجاه رقمي متماسك.",
      stepThreeTitle: "الإطلاق والتوسع",
      stepThreeCopy:
        "نصقل وننشر ونوسع النظام ليكون الإطلاق متقناً الآن وقابلاً للاستمرار لاحقاً.",
    },
    journal: {
      eyebrow: "المقالات",
      heading: "أفكار ومراجع وملاحظات عملية تعمق صوت الاستوديو.",
      copy: "إدخالات تجريبية جاهزة لمقالات أو تلخيصات إطلاق أو تعليقات على الثقافة البصرية.",
      entryOneDate: "مايو 2026",
      entryOneTitle: "لماذا تحتاج المواقع الفاخرة إلى فواصل بصرية",
      entryOneSummary: "ملاحظة قصيرة عن الإيقاع والتباين ومنح المحتوى مساحة كافية ليشعر بالفخامة.",
      entryTwoDate: "أبريل 2026",
      entryTwoTitle: "دراسات الحالة يجب أن تحرر لا أن تشرح",
      entryTwoSummary: "كيف نقلل الضوضاء مع الحفاظ على الجوهر في سرد العلامات والمنتجات.",
      entryThreeDate: "مارس 2026",
      entryThreeTitle: "المسافات قرار استراتيجي",
      entryThreeSummary: "العلاقة بين المساحات السلبية والثقة والجودة الملموسة في صفحات الوكالات.",
    },
    faq: {
      eyebrow: "الأسئلة",
      heading: "طبقة إجابة منضبطة للأسئلة التي يطرحها العملاء قبل التواصل.",
      copy: "الأكورديون بسيط عن قصد ويتجنب الحركات المتقدمة ليبقى التركيز على البنية والإيقاع.",
      questionOne: "هل يمكن أن يصبح هذا موقع وكالة كامل؟",
      answerOne:
        "نعم. البنية الحالية معيارية عن قصد، لذا يمكنك إضافة صفحات الخدمات ومسارات دراسات الحالة ومحتوى CMS دون إعادة هيكلة الصفحة الرئيسية.",
      questionTwo: "لماذا التفاعلات بسيطة؟",
      answerTwo:
        "المرحلة الأولى تركز على التخطيط والطباعة والمسافات والتسلسل الهرمي. يمكن إضافة الحركات لاحقاً بعد اكتمال التكوين الثابت.",
      questionThree: "أين يجب أن تعيش حركات المستقبل؟",
      answerThree:
        "استخدم lib/animations.ts للإعدادات المسبقة القابلة لإعادة الاستخدام و lib/gsap.ts للمساعدات المستقبلية عندما تكون مستعداً لإضافة حركات أكثر ثراءً.",
    },
    cta: {
      eyebrow: "دعوة للتواصل",
      heading: "هل أنت مستعد لتحويل الهيكل إلى حضور وكالة جاهز للعملاء؟",
      copy: "استبدل العناصر المؤقتة بأعمال حقيقية، وضبط النصوص، وأضف الحركات لاحقاً بعد اكتمال التكوين الثابت.",
      email: "hello@noiratelier.studio",
      backToTop: "العودة للأعلى",
    },
    footer: {
      name: "نوار أتولييه",
      tech: "Next.js / TypeScript / Tailwind CSS",
    },
    stats: {
      statOneLabel: "مشروعاً منجزاً",
      statTwoLabel: "زيادة التفاعل",
      statThreeLabel: "توفر الربع الثالث",
    },
  },
};

export function getNestedValue(
  obj: NestedTranslations,
  path: string,
): string {
  const keys = path.split(".");
  let result: string | NestedTranslations = obj;

  for (const key of keys) {
    if (typeof result === "object" && result !== null && key in result) {
      result = (result as NestedTranslations)[key];
    } else {
      return path;
    }
  }

  return typeof result === "string" ? result : path;
}
