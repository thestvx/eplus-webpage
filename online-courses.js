/* online-courses.js — E-PLUS Online Courses (صفحة مستقلة) */
(() => {
  'use strict';

  /* ════════════════════════════════════════════════════════════
     CONFIG — عدّل هذه القيم من هنا فقط
     ════════════════════════════════════════════════════════════ */
  const OC_CONFIG = {
    // TODO: ضع رقم واتساب المركز الحقيقي هنا (بصيغة دولية بدون +)
    whatsappNumber: '213000000000',
    defaultLang: 'ar'
  };

  /* ════════════════════════════════════════════════════════════
     PACKAGES — بيانات الباقات (الأسماء والأسعار والمزايا)
     TODO: استبدل الأسعار المؤقتة "0000 دج" بالأسعار الحقيقية
     ════════════════════════════════════════════════════════════ */
  const PACKAGES = {
    monthly: {
      basic: {
        id: 'basic', icon: 'fa-seedling', featured: false,
        price: '0000 دج',
        period: { ar: 'شهرياً', en: 'per month', fr: 'par mois' },
        name: { ar: 'الأساسية', en: 'Basic', fr: 'Essentielle' },
        desc: { ar: 'بداية ممتازة لبناء الأساس', en: 'A great start to build your foundation', fr: 'Un excellent départ pour bâtir les bases' },
        features: {
          ar: ['حصص مباشرة أونلاين', 'فوج مناسب لمستواك', 'متابعة أساسية للتقدم', 'دعم عبر الرسائل'],
          en: ['Live online classes', 'A group suited to your level', 'Basic progress follow-up', 'Support via messages'],
          fr: ['Cours en direct en ligne', 'Groupe adapté à votre niveau', 'Suivi de progression de base', 'Support par messages']
        }
      },
      pro: {
        id: 'pro', icon: 'fa-star', featured: true,
        badge: { ar: 'الأكثر طلباً', en: 'Most Popular', fr: 'Le plus demandé' },
        price: '0000 دج',
        period: { ar: 'شهرياً', en: 'per month', fr: 'par mois' },
        name: { ar: 'المميزة', en: 'Premium', fr: 'Premium' },
        desc: { ar: 'التوازن المثالي بين القيمة والنتائج', en: 'The perfect balance of value and results', fr: 'Le meilleur équilibre entre prix et résultats' },
        features: {
          ar: ['كل مزايا الأساسية', 'حصص أسبوعية أكثر', 'متابعة أقرب للطالب', 'تمارين وتقييمات منتظمة', 'أولوية في التواصل'],
          en: ['Everything in Basic', 'More weekly sessions', 'Closer student follow-up', 'Regular exercises & assessments', 'Priority communication'],
          fr: ['Tout le contenu Essentiel', 'Plus de séances par semaine', 'Suivi plus rapproché', 'Exercices et évaluations réguliers', 'Communication prioritaire']
        }
      },
      vip: {
        id: 'vip', icon: 'fa-crown', featured: false,
        price: '0000 دج',
        period: { ar: 'شهرياً', en: 'per month', fr: 'par mois' },
        name: { ar: 'المتقدمة VIP', en: 'Advanced VIP', fr: 'Avancée VIP' },
        desc: { ar: 'أقصى متابعة ومرونة', en: 'Maximum follow-up and flexibility', fr: 'Suivi maximal et flexibilité' },
        features: {
          ar: ['كل مزايا المميزة', 'متابعة شخصية مكثفة', 'مرونة أكبر في المواعيد', 'خطة تعلم حسب الهدف', 'دعم مباشر وأولوية قصوى'],
          en: ['Everything in Premium', 'Intensive personal follow-up', 'More schedule flexibility', 'Goal-based learning plan', 'Direct support & top priority'],
          fr: ['Tout le contenu Premium', 'Suivi personnel intensif', 'Plus de flexibilité horaire', 'Plan selon vos objectifs', 'Support direct et priorité maximale']
        }
      }
    },
    quarterly: {
      basic: {
        id: 'basic', icon: 'fa-seedling', featured: false,
        price: '0000 دج',
        period: { ar: 'كل 3 أشهر', en: 'per 3 months', fr: 'par 3 mois' },
        name: { ar: 'الأساسية', en: 'Basic', fr: 'Essentielle' },
        desc: { ar: 'بداية ممتازة لبناء الأساس', en: 'A great start to build your foundation', fr: 'Un excellent départ pour bâtir les bases' },
        features: {
          ar: ['حصص مباشرة أونلاين', 'فوج مناسب لمستواك', 'متابعة أساسية للتقدم', 'دعم عبر الرسائل'],
          en: ['Live online classes', 'A group suited to your level', 'Basic progress follow-up', 'Support via messages'],
          fr: ['Cours en direct en ligne', 'Groupe adapté à votre niveau', 'Suivi de progression de base', 'Support par messages']
        }
      },
      pro: {
        id: 'pro', icon: 'fa-star', featured: true,
        badge: { ar: 'الأكثر طلباً', en: 'Most Popular', fr: 'Le plus demandé' },
        price: '0000 دج',
        period: { ar: 'كل 3 أشهر', en: 'per 3 months', fr: 'par 3 mois' },
        name: { ar: 'المميزة', en: 'Premium', fr: 'Premium' },
        desc: { ar: 'التوازن المثالي بين القيمة والنتائج', en: 'The perfect balance of value and results', fr: 'Le meilleur équilibre entre prix et résultats' },
        features: {
          ar: ['كل مزايا الأساسية', 'حصص أسبوعية أكثر', 'متابعة أقرب للطالب', 'تمارين وتقييمات منتظمة', 'أولوية في التواصل'],
          en: ['Everything in Basic', 'More weekly sessions', 'Closer student follow-up', 'Regular exercises & assessments', 'Priority communication'],
          fr: ['Tout le contenu Essentiel', 'Plus de séances par semaine', 'Suivi plus rapproché', 'Exercices et évaluations réguliers', 'Communication prioritaire']
        }
      },
      vip: {
        id: 'vip', icon: 'fa-crown', featured: false,
        price: '0000 دج',
        period: { ar: 'كل 3 أشهر', en: 'per 3 months', fr: 'par 3 mois' },
        name: { ar: 'المتقدمة VIP', en: 'Advanced VIP', fr: 'Avancée VIP' },
        desc: { ar: 'أقصى متابعة ومرونة', en: 'Maximum follow-up and flexibility', fr: 'Suivi maximal et flexibilité' },
        features: {
          ar: ['كل مزايا المميزة', 'متابعة شخصية مكثفة', 'مرونة أكبر في المواعيد', 'خطة تعلم حسب الهدف', 'دعم مباشر وأولوية قصوى'],
          en: ['Everything in Premium', 'Intensive personal follow-up', 'More schedule flexibility', 'Goal-based learning plan', 'Direct support & top priority'],
          fr: ['Tout le contenu Premium', 'Suivi personnel intensif', 'Plus de flexibilité horaire', 'Plan selon vos objectifs', 'Support direct et priorité maximale']
        }
      }
    }
  };

  /* ════════════════════════════════════════════════════════════
     TEACHERS — الأساتذة القائمون على الدروس الأونلاين
     (صورة اختيارية لاحقاً: أضف photo: 'teachersphotos/xxx.jpg')
     ════════════════════════════════════════════════════════════ */
  const TEACHERS = [
    { name: 'زلومة أحمد',        lang: 'english', role: { ar: 'أستاذ اللغة الإنجليزية',  en: 'English Teacher', fr: "Professeur d'anglais" } },
    { name: 'كرام الصادق',       lang: 'english', role: { ar: 'أستاذ اللغة الإنجليزية',  en: 'English Teacher', fr: "Professeur d'anglais" } },
    { name: 'بادة محمد العربي',  lang: 'english', role: { ar: 'أستاذ اللغة الإنجليزية',  en: 'English Teacher', fr: "Professeur d'anglais" } },
    { name: 'رويسي نور',         lang: 'english', role: { ar: 'أستاذة اللغة الإنجليزية', en: 'English Teacher', fr: "Professeure d'anglais" } },
    { name: 'حميدي بلقيس',       lang: 'french',  role: { ar: 'أستاذة اللغة الفرنسية',  en: 'French Teacher',  fr: 'Professeure de français' } },
    { name: 'حاصي أميرة',        lang: 'french',  role: { ar: 'أستاذة اللغة الفرنسية',  en: 'French Teacher',  fr: 'Professeure de français' } },
    { name: 'كرام وجدان',        lang: 'spanish', role: { ar: 'أستاذة اللغة الإسبانية',  en: 'Spanish Teacher', fr: "Professeure d'espagnol" } }
  ];

  const LANG_LABEL = {
    english: { ar: 'الإنجليزية', en: 'English', fr: 'Anglais',  flag: '🇬🇧' },
    french:  { ar: 'الفرنسية',  en: 'French',  fr: 'Français', flag: '🇫🇷' },
    spanish: { ar: 'الإسبانية', en: 'Spanish', fr: 'Espagnol', flag: '🇪🇸' }
  };

  /* ════════════════════════════════════════════════════════════
     I18N — نفس نظام الترجمة في الموقع الرئيسي (data-i18n)
     ════════════════════════════════════════════════════════════ */
  const I18N = {
    ar: {
      oc_title: 'الدروس الأونلاين | E-PLUS',
      oc_nav_home: 'الرئيسية', oc_nav_programs: 'المواد', oc_nav_teachers: 'الأساتذة', oc_nav_packages: 'الباقات', oc_nav_faq: 'الأسئلة الشائعة',
      oc_nav_back: 'العودة للموقع الرئيسي',
      oc_theme_aria: 'تبديل الوضع الليلي والنهاري', oc_menu_aria: 'القائمة', oc_close_aria: 'إغلاق',
      oc_hero_kicker: 'E-PLUS ONLINE',
      oc_hero_title_1: 'تعلّم اللغات من بيتك…', oc_hero_title_2: 'مع نخبة من الأساتذة',
      oc_hero_sub: 'حصص مباشرة تفاعلية ومتابعة مستمرة تساعدك على التقدّم بثقة في الإنجليزية أو الفرنسية أو الإسبانية، من أي مكان كنت.',
      oc_hero_cta_primary: 'اشترك الآن', oc_hero_cta_secondary: 'تعرّف على الباقات',
      oc_hero_trust: 'أساتذة أكفاء ومتابعة شخصية لكل طالب',
      oc_badge_live: 'مباشر LIVE', oc_visual_teacher: 'الأستاذ', oc_visual_student: 'طالب', oc_visual_you: 'أنت',
      oc_visual_chat: 'محادثة تفاعلية', oc_chat_1: 'How do you say "hello"?', oc_chat_2: 'I can answer! 🙋', oc_chat_3: 'Great job! 👏',
      oc_visual_progress: 'تقدّمك', oc_float_interactive: 'حصص تفاعلية', oc_float_anywhere: 'من أي مكان',
      oc_stat_teachers: 'أساتذة', oc_stat_langs: 'لغات', oc_stat_live: 'حصص تفاعلية', oc_stat_follow: 'متابعة للطالب',
      oc_stat_live_value: 'مباشرة', oc_stat_follow_value: 'مستمرة',
      oc_why_eyebrow: 'لماذا E-PLUS أونلاين؟', oc_why_title: 'تعلّم بذكاء… <span class="oc-accent">وبمرونة أكبر</span>',
      oc_why_desc: 'كل ما تحتاجه لتعلّم لغة جديدة من بيتك، بنفس جودة الحضور ومتابعة حقيقية.',
      oc_feat_1_t: 'حصص مباشرة تفاعلية', oc_feat_1_d: 'ليست تسجيلات فقط، بل تفاعل حقيقي مع الأستاذ وزملائك في كل حصة.',
      oc_feat_2_t: 'مرونة في المكان والزمان', oc_feat_2_d: 'تعلّم من أي مكان، وفي أوقات تناسب جدولك اليومي.',
      oc_feat_3_t: 'أساتذة أكفاء', oc_feat_3_d: 'نخبة من أساتذة E-PLUS بخبرة في تدريس اللغات وأسلوب واضح ومحفّز.',
      oc_feat_4_t: 'متابعة مستمرة للطالب', oc_feat_4_d: 'نرافقك خطوة بخطوة ونهتم بتقدّمك الحقيقي في كل مستوى.',
      oc_feat_5_t: 'مستويات لكل الأعمار', oc_feat_5_d: 'برامج للأطفال والمراهقين والكبار، من المبتدئ إلى المتقدّم.',
      oc_feat_6_t: 'دعم وتواصل', oc_feat_6_d: 'فريقنا جاهز للإجابة عن أسئلتك ومساعدتك قبل التسجيل وبعده.',
      oc_lang_eyebrow: 'اللغات المتاحة', oc_lang_title: 'اختر اللغة التي <span class="oc-accent">تفتح لك الأبواب</span>',
      oc_lang_desc: 'ثلاث لغات مطلوبة، ببرامج منظمة ومتابعة قريبة منك.',
      oc_lang_en_name: 'الإنجليزية', oc_lang_en_desc: 'لغة الدراسة والعمل والتواصل العالمية. ابنِ أساساً قوياً وتحدّث بثقة.', oc_lang_en_count: '4 أساتذة',
      oc_lang_fr_name: 'الفرنسية', oc_lang_fr_desc: 'أتقن الفرنسية ببرنامج تدريجي يركّز على التواصل والفهم.', oc_lang_fr_count: 'أستاذتان',
      oc_lang_es_name: 'الإسبانية', oc_lang_es_desc: 'اكتشف لغة حيوية ومطلوبة، وتعلّمها بطريقة ممتعة وتفاعلية من أول يوم.', oc_lang_es_count: 'أستاذة واحدة',
      oc_lang_levels: 'كل المستويات', oc_lang_btn: 'شاهد الباقات',
      oc_teach_eyebrow: 'الأساتذة', oc_teach_title: 'الأساتذة القائمون على <span class="oc-accent">الدروس الأونلاين</span>',
      oc_teach_desc: 'نخبة من أساتذة E-PLUS يرافقونك في حصص مباشرة عالية الجودة ومتابعة شخصية.',
      oc_tab_all: 'الكل', oc_tab_en: 'الإنجليزية', oc_tab_fr: 'الفرنسية', oc_tab_es: 'الإسبانية',
      oc_pkg_eyebrow: 'الباقات', oc_pkg_title: 'باقة تناسبك… <span class="oc-accent">بنتائج حقيقية</span>',
      oc_pkg_desc: 'اختر الباقة المناسبة لهدفك وابدأ مع متابعة حقيقية.',
      oc_billing_monthly: 'شهري', oc_billing_quarterly: 'فصلي', oc_billing_save: 'وفّر أكثر',
      oc_pkg_note: '* الأسعار المعروضة مؤقتة وقابلة للتحديث من طرف الإدارة. تواصل معنا للتفاصيل النهائية.',
      oc_pkg_btn: 'اشترك في هذه الباقة',
      oc_how_eyebrow: 'كيف تعمل الدروس؟', oc_how_title: '4 خطوات <span class="oc-accent">للبدء</span>',
      oc_how_desc: 'عملية بسيطة وسريعة توصلك إلى حصتك الأولى بسلاسة.',
      oc_step_1_t: 'سجّل', oc_step_1_d: 'املأ نموذج التسجيل السريع واختر اللغة التي تريدها.',
      oc_step_2_t: 'اختر الباقة', oc_step_2_d: 'اختر الباقة المناسبة لهدفك ووقتك.',
      oc_step_3_t: 'حدّد المستوى والموعد', oc_step_3_d: 'نتواصل معك لتحديد مستواك والموعد الأنسب لك.',
      oc_step_4_t: 'ابدأ الحصص', oc_step_4_d: 'انضم إلى الحصص المباشرة وتعلّم بتفاعل ومتابعة مستمرة.',
      oc_faq_eyebrow: 'الأسئلة الشائعة', oc_faq_title: 'أسئلة قد <span class="oc-accent">تخطر ببالك</span>',
      oc_faq_desc: 'إجابات سريعة عن أكثر الأسئلة تكراراً حول الدروس الأونلاين.',
      oc_faq_more: 'عندك سؤال آخر؟ تواصل معنا مباشرة.',
      oc_faq_1_q: 'ما المنصة المستخدمة للحصص؟', oc_faq_1_a: 'نستخدم منصات موثوقة مثل Zoom أو Google Meet حسب الفوج، وتصلك تفاصيل الدخول قبل الحصة.',
      oc_faq_2_q: 'كيف يتم تحديد المستوى؟', oc_faq_2_a: 'بعد التسجيل نتواصل معك لإجراء تقييم بسيط يساعدنا على وضعك في المستوى المناسب.',
      oc_faq_3_q: 'هل يمكن تغيير الباقة؟', oc_faq_3_a: 'نعم، يمكن مناقشة تغيير الباقة حسب احتياجاتك والإمكانيات المتاحة. تواصل مع الإدارة وسنساعدك.',
      oc_faq_4_q: 'ماذا لو غبت عن حصة؟', oc_faq_4_a: 'أعلمنا مسبقاً إن أمكن، وسنرشدك حسب سياسة المركز والخيارات المتاحة.',
      oc_faq_5_q: 'كيف أدفع؟', oc_faq_5_a: 'توجد عدة طرق للدفع، وتصلك التفاصيل عند تأكيد تسجيلك.',
      oc_cta_eyebrow: 'جاهز للبدء؟', oc_cta_title: 'مستقبلك في اللغات يبدأ من <span class="oc-accent">حصة واحدة</span>',
      oc_cta_desc: 'سجّل الآن ودعنا نساعدك على اختيار الباقة والمستوى المناسبين لك.',
      oc_cta_btn: 'سجّل الآن', oc_cta_whatsapp: 'راسلنا واتساب',
      oc_footer_copy: '© 2026 E-PLUS Center — جميع الحقوق محفوظة.',
      oc_footer_programs: 'البرامج', oc_footer_faq: 'الأسئلة الشائعة', oc_footer_contact: 'التواصل',
      oc_modal_eyebrow: 'التسجيل في الدروس الأونلاين', oc_modal_title: 'احجز مكانك الآن',
      oc_f_name: 'الاسم الكامل *', oc_f_phone: 'رقم الهاتف *', oc_f_email: 'البريد الإلكتروني',
      oc_f_lang: 'اللغة المطلوبة *', oc_f_package: 'الباقة *', oc_f_level: 'المستوى', oc_f_notes: 'ملاحظات',
      oc_f_select: 'اختر…', oc_f_cancel: 'إلغاء', oc_f_submit: 'إرسال التسجيل',
      oc_f_note: 'بعد الإرسال سيتواصل معك فريق E-PLUS لتأكيد التفاصيل. بياناتك تبقى خاصة.',
      oc_ph_name: 'مثال: أحمد بن علي', oc_ph_notes: 'أي تفاصيل إضافية…',
      oc_lvl_beginner: 'مبتدئ', oc_lvl_intermediate: 'متوسط', oc_lvl_advanced: 'متقدّم', oc_lvl_unsure: 'لست متأكداً',
      oc_err_name: 'يرجى إدخال الاسم الكامل.', oc_err_phone: 'يرجى إدخال رقم هاتف صحيح.', oc_err_email: 'البريد الإلكتروني غير صحيح.',
      oc_err_lang: 'يرجى اختيار اللغة.', oc_err_pkg: 'يرجى اختيار الباقة.',
      oc_err_generic: 'حدث خطأ أثناء الإرسال. حاول مرة أخرى.',
      oc_success: 'تم استلام طلبك بنجاح! سنتواصل معك قريباً لتأكيد التسجيل.',
      oc_wa_intro: 'طلب تسجيل جديد — الدروس الأونلاين (E-PLUS)',
      oc_wa_name: 'الاسم', oc_wa_phone: 'الهاتف', oc_wa_email: 'البريد', oc_wa_lang: 'اللغة',
      oc_wa_pkg: 'الباقة', oc_wa_level: 'المستوى', oc_wa_notes: 'ملاحظات'
    },
    en: {
      oc_title: 'Online Classes | E-PLUS',
      oc_nav_home: 'Home', oc_nav_programs: 'Subjects', oc_nav_teachers: 'Teachers', oc_nav_packages: 'Packages', oc_nav_faq: 'FAQ',
      oc_nav_back: 'Back to main site',
      oc_theme_aria: 'Toggle dark / light mode', oc_menu_aria: 'Menu', oc_close_aria: 'Close',
      oc_hero_kicker: 'E-PLUS ONLINE',
      oc_hero_title_1: 'Learn languages from home…', oc_hero_title_2: 'with top teachers',
      oc_hero_sub: 'Live, interactive classes and continuous follow-up to help you progress confidently in English, French, or Spanish — wherever you are.',
      oc_hero_cta_primary: 'Enroll now', oc_hero_cta_secondary: 'Explore packages',
      oc_hero_trust: 'Qualified teachers and personal follow-up for every student',
      oc_badge_live: 'LIVE', oc_visual_teacher: 'Teacher', oc_visual_student: 'Student', oc_visual_you: 'You',
      oc_visual_chat: 'Interactive chat', oc_chat_1: 'How do you say "hello"?', oc_chat_2: 'I can answer! 🙋', oc_chat_3: 'Great job! 👏',
      oc_visual_progress: 'Your progress', oc_float_interactive: 'Interactive classes', oc_float_anywhere: 'From anywhere',
      oc_stat_teachers: 'Teachers', oc_stat_langs: 'Languages', oc_stat_live: 'Interactive classes', oc_stat_follow: 'Student follow-up',
      oc_stat_live_value: 'Live', oc_stat_follow_value: 'Ongoing',
      oc_why_eyebrow: 'Why E-PLUS Online?', oc_why_title: 'Learn smarter… <span class="oc-accent">with more flexibility</span>',
      oc_why_desc: 'Everything you need to learn a new language from home, with real quality and real follow-up.',
      oc_feat_1_t: 'Live interactive classes', oc_feat_1_d: 'Not just recordings — real interaction with your teacher and classmates in every session.',
      oc_feat_2_t: 'Flexible time & place', oc_feat_2_d: 'Learn from anywhere, at times that fit your daily schedule.',
      oc_feat_3_t: 'Qualified teachers', oc_feat_3_d: 'A selection of E-PLUS teachers experienced in teaching languages with a clear, motivating style.',
      oc_feat_4_t: 'Continuous follow-up', oc_feat_4_d: 'We support you step by step and care about your real progress at every level.',
      oc_feat_5_t: 'Levels for all ages', oc_feat_5_d: 'Programs for kids, teens, and adults — from beginner to advanced.',
      oc_feat_6_t: 'Support & communication', oc_feat_6_d: 'Our team is here to answer your questions and help you before and after enrollment.',
      oc_lang_eyebrow: 'Available languages', oc_lang_title: 'Choose the language that <span class="oc-accent">opens doors</span>',
      oc_lang_desc: 'Three in-demand languages with structured programs and close follow-up.',
      oc_lang_en_name: 'English', oc_lang_en_desc: 'The global language for study, work, and communication. Build a strong base and speak with confidence.', oc_lang_en_count: '4 teachers',
      oc_lang_fr_name: 'French', oc_lang_fr_desc: 'Master French with a progressive program focused on communication and understanding.', oc_lang_fr_count: '2 teachers',
      oc_lang_es_name: 'Spanish', oc_lang_es_desc: 'Discover a vibrant, in-demand language and learn it in a fun, interactive way from day one.', oc_lang_es_count: '1 teacher',
      oc_lang_levels: 'All levels', oc_lang_btn: 'View packages',
      oc_teach_eyebrow: 'Teachers', oc_teach_title: 'The teachers behind our <span class="oc-accent">online classes</span>',
      oc_teach_desc: 'A selection of E-PLUS teachers guiding you through high-quality live sessions with personal follow-up.',
      oc_tab_all: 'All', oc_tab_en: 'English', oc_tab_fr: 'French', oc_tab_es: 'Spanish',
      oc_pkg_eyebrow: 'Packages', oc_pkg_title: 'A plan that fits you… <span class="oc-accent">with real results</span>',
      oc_pkg_desc: 'Choose the plan that matches your goal and start with real follow-up.',
      oc_billing_monthly: 'Monthly', oc_billing_quarterly: 'Quarterly', oc_billing_save: 'Save more',
      oc_pkg_note: '* Prices shown are temporary and may be updated by the administration. Contact us for final details.',
      oc_pkg_btn: 'Subscribe to this plan',
      oc_how_eyebrow: 'How it works', oc_how_title: '4 steps <span class="oc-accent">to get started</span>',
      oc_how_desc: 'A simple, fast process that gets you to your first class smoothly.',
      oc_step_1_t: 'Register', oc_step_1_d: 'Fill the quick form and choose the language you want.',
      oc_step_2_t: 'Choose a plan', oc_step_2_d: 'Pick the package that fits your goal and time.',
      oc_step_3_t: 'Set level & schedule', oc_step_3_d: 'We contact you to determine your level and the best schedule.',
      oc_step_4_t: 'Start classes', oc_step_4_d: 'Join live sessions and learn with interaction and continuous follow-up.',
      oc_faq_eyebrow: 'FAQ', oc_faq_title: 'Questions you may <span class="oc-accent">have</span>',
      oc_faq_desc: 'Quick answers to the most common questions about online classes.',
      oc_faq_more: 'Still have a question? Contact us directly.',
      oc_faq_1_q: 'Which platform is used for classes?', oc_faq_1_a: 'We use trusted platforms such as Zoom or Google Meet depending on the group. You will receive access details before class.',
      oc_faq_2_q: 'How is my level determined?', oc_faq_2_a: 'After registration, we contact you for a simple assessment to place you in the right level.',
      oc_faq_3_q: 'Can I change my plan?', oc_faq_3_a: 'Yes, plan changes can be discussed based on your needs and availability. Contact the administration and we will help.',
      oc_faq_4_q: 'What if I miss a class?', oc_faq_4_a: 'Please inform us in advance when possible. We will guide you according to the center policy and available options.',
      oc_faq_5_q: 'How do I pay?', oc_faq_5_a: 'Several payment methods are available. You will receive the details once your registration is confirmed.',
      oc_cta_eyebrow: 'Ready to start?', oc_cta_title: 'Your language future starts with <span class="oc-accent">one class</span>',
      oc_cta_desc: 'Register now and let us help you choose the right plan and level.',
      oc_cta_btn: 'Register now', oc_cta_whatsapp: 'WhatsApp us',
      oc_footer_copy: '© 2026 E-PLUS Center — All rights reserved.',
      oc_footer_programs: 'Programs', oc_footer_faq: 'FAQ', oc_footer_contact: 'Contact',
      oc_modal_eyebrow: 'Online classes registration', oc_modal_title: 'Reserve your spot now',
      oc_f_name: 'Full name *', oc_f_phone: 'Phone number *', oc_f_email: 'Email',
      oc_f_lang: 'Desired language *', oc_f_package: 'Package *', oc_f_level: 'Level', oc_f_notes: 'Notes',
      oc_f_select: 'Select…', oc_f_cancel: 'Cancel', oc_f_submit: 'Submit registration',
      oc_f_note: 'After submitting, the E-PLUS team will contact you to confirm the details. Your data stays private.',
      oc_ph_name: 'e.g. Ahmed Benali', oc_ph_notes: 'Any extra details…',
      oc_lvl_beginner: 'Beginner', oc_lvl_intermediate: 'Intermediate', oc_lvl_advanced: 'Advanced', oc_lvl_unsure: 'Not sure',
      oc_err_name: 'Please enter your full name.', oc_err_phone: 'Please enter a valid phone number.', oc_err_email: 'Invalid email address.',
      oc_err_lang: 'Please select a language.', oc_err_pkg: 'Please select a package.',
      oc_err_generic: 'Something went wrong. Please try again.',
      oc_success: 'Your request was received successfully! We will contact you soon to confirm.',
      oc_wa_intro: 'New registration request — Online Classes (E-PLUS)',
      oc_wa_name: 'Name', oc_wa_phone: 'Phone', oc_wa_email: 'Email', oc_wa_lang: 'Language',
      oc_wa_pkg: 'Package', oc_wa_level: 'Level', oc_wa_notes: 'Notes'
    },
    fr: {
      oc_title: 'Cours en ligne | E-PLUS',
      oc_nav_home: 'Accueil', oc_nav_programs: 'Matières', oc_nav_teachers: 'Enseignants', oc_nav_packages: 'Formules', oc_nav_faq: 'FAQ',
      oc_nav_back: 'Retour au site principal',
      oc_theme_aria: 'Basculer mode sombre / clair', oc_menu_aria: 'Menu', oc_close_aria: 'Fermer',
      oc_hero_kicker: 'E-PLUS ONLINE',
      oc_hero_title_1: 'Apprenez les langues depuis chez vous…', oc_hero_title_2: "avec des enseignants d'élite",
      oc_hero_sub: 'Des cours en direct, interactifs, avec un suivi continu pour progresser en anglais, français ou espagnol — où que vous soyez.',
      oc_hero_cta_primary: "S'inscrire maintenant", oc_hero_cta_secondary: 'Découvrir les formules',
      oc_hero_trust: 'Enseignants qualifiés et suivi personnalisé pour chaque élève',
      oc_badge_live: 'EN DIRECT', oc_visual_teacher: 'Enseignant', oc_visual_student: 'Élève', oc_visual_you: 'Vous',
      oc_visual_chat: 'Chat interactif', oc_chat_1: 'How do you say "hello"?', oc_chat_2: 'I can answer! 🙋', oc_chat_3: 'Great job! 👏',
      oc_visual_progress: 'Votre progrès', oc_float_interactive: 'Cours interactifs', oc_float_anywhere: "D'où vous voulez",
      oc_stat_teachers: 'Enseignants', oc_stat_langs: 'Langues', oc_stat_live: 'Cours interactifs', oc_stat_follow: 'Suivi des élèves',
      oc_stat_live_value: 'Live', oc_stat_follow_value: 'Continu',
      oc_why_eyebrow: 'Pourquoi E-PLUS en ligne ?', oc_why_title: 'Apprenez mieux… <span class="oc-accent">avec plus de flexibilité</span>',
      oc_why_desc: "Tout ce qu'il faut pour apprendre une langue depuis chez vous, avec la même qualité et un vrai suivi.",
      oc_feat_1_t: 'Cours en direct interactifs', oc_feat_1_d: "Pas seulement des enregistrements — une vraie interaction avec l'enseignant et le groupe.",
      oc_feat_2_t: 'Flexibilité de temps et lieu', oc_feat_2_d: "Apprenez d'où vous voulez, aux horaires qui vous conviennent.",
      oc_feat_3_t: 'Enseignants qualifiés', oc_feat_3_d: "Une équipe d'enseignants E-PLUS expérimentés, avec une méthode claire et motivante.",
      oc_feat_4_t: 'Suivi continu', oc_feat_4_d: 'Nous vous accompagnons étape par étape pour garantir votre progression réelle.',
      oc_feat_5_t: 'Niveaux pour tous les âges', oc_feat_5_d: "Des programmes pour enfants, ados et adultes, du débutant à l'avancé.",
      oc_feat_6_t: 'Support & communication', oc_feat_6_d: "Notre équipe est là pour vous aider avant et après l'inscription.",
      oc_lang_eyebrow: 'Langues disponibles', oc_lang_title: 'Choisissez la langue qui <span class="oc-accent">vous ouvre des portes</span>',
      oc_lang_desc: 'Trois langues très demandées, avec des programmes structurés et un suivi de proximité.',
      oc_lang_en_name: 'Anglais', oc_lang_en_desc: 'La langue internationale des études et du travail. Construisez une base solide et parlez avec confiance.', oc_lang_en_count: '4 enseignants',
      oc_lang_fr_name: 'Français', oc_lang_fr_desc: 'Maîtrisez le français avec un programme progressif axé sur la communication.', oc_lang_fr_count: '2 enseignantes',
      oc_lang_es_name: 'Espagnol', oc_lang_es_desc: "Découvrez une langue vivante et demandée, avec une méthode interactive dès le début.", oc_lang_es_count: '1 enseignante',
      oc_lang_levels: 'Tous niveaux', oc_lang_btn: 'Voir les formules',
      oc_teach_eyebrow: 'Enseignants', oc_teach_title: 'Les enseignants des <span class="oc-accent">cours en ligne</span>',
      oc_teach_desc: "Une sélection d'enseignants E-PLUS qui vous accompagnent en direct avec un suivi personnalisé.",
      oc_tab_all: 'Tous', oc_tab_en: 'Anglais', oc_tab_fr: 'Français', oc_tab_es: 'Espagnol',
      oc_pkg_eyebrow: 'Formules', oc_pkg_title: 'Une formule pour vous… <span class="oc-accent">avec des résultats</span>',
      oc_pkg_desc: "Choisissez le plan adapté à votre objectif et démarrez avec un vrai suivi.",
      oc_billing_monthly: 'Mensuel', oc_billing_quarterly: 'Trimestriel', oc_billing_save: 'Économisez',
      oc_pkg_note: "* Les prix affichés sont temporaires et peuvent être modifiés par l'administration. Contactez-nous pour les détails finaux.",
      oc_pkg_btn: 'Choisir cette formule',
      oc_how_eyebrow: 'Comment ça marche', oc_how_title: '4 étapes <span class="oc-accent">pour commencer</span>',
      oc_how_desc: 'Un processus simple et rapide pour rejoindre votre premier cours.',
      oc_step_1_t: 'Inscrivez-vous', oc_step_1_d: 'Remplissez le formulaire rapide et choisissez votre langue.',
      oc_step_2_t: 'Choisissez la formule', oc_step_2_d: "Sélectionnez l'offre qui correspond à votre objectif.",
      oc_step_3_t: 'Niveau et horaire', oc_step_3_d: 'Nous vous contactons pour définir votre niveau et le meilleur horaire.',
      oc_step_4_t: 'Commencez les cours', oc_step_4_d: 'Rejoignez les cours en direct avec interaction et suivi continu.',
      oc_faq_eyebrow: 'FAQ', oc_faq_title: 'Questions <span class="oc-accent">fréquentes</span>',
      oc_faq_desc: 'Des réponses rapides aux questions les plus courantes sur les cours en ligne.',
      oc_faq_more: 'Encore une question ? Contactez-nous directement.',
      oc_faq_1_q: 'Quelle plateforme est utilisée ?', oc_faq_1_a: "Nous utilisons des plateformes fiables comme Zoom ou Google Meet selon le groupe. Les détails d'accès sont envoyés avant le cours.",
      oc_faq_2_q: 'Comment le niveau est-il déterminé ?', oc_faq_2_a: "Après l'inscription, nous vous contactons pour une évaluation simple afin de vous placer au bon niveau.",
      oc_faq_3_q: 'Peut-on changer de formule ?', oc_faq_3_a: "Oui, le changement est possible selon les besoins et la disponibilité. Contactez l'administration pour vous aider.",
      oc_faq_4_q: "Que faire en cas d'absence ?", oc_faq_4_a: "Prévenez-nous à l'avance si possible. Nous vous guiderons selon la politique du centre et les options disponibles.",
      oc_faq_5_q: 'Comment payer ?', oc_faq_5_a: 'Plusieurs moyens de paiement sont disponibles. Les détails vous seront communiqués lors de la confirmation.',
      oc_cta_eyebrow: 'Prêt à commencer ?', oc_cta_title: 'Votre avenir linguistique commence par <span class="oc-accent">un cours</span>',
      oc_cta_desc: "Inscrivez-vous maintenant et laissez-nous vous aider à choisir la bonne formule et le bon niveau.",
      oc_cta_btn: "S'inscrire maintenant", oc_cta_whatsapp: 'WhatsApp',
      oc_footer_copy: '© 2026 E-PLUS Center — Tous droits réservés.',
      oc_footer_programs: 'Programmes', oc_footer_faq: 'FAQ', oc_footer_contact: 'Contact',
      oc_modal_eyebrow: 'Inscription aux cours en ligne', oc_modal_title: 'Réservez votre place',
      oc_f_name: 'Nom complet *', oc_f_phone: 'Téléphone *', oc_f_email: 'Email',
      oc_f_lang: 'Langue souhaitée *', oc_f_package: 'Formule *', oc_f_level: 'Niveau', oc_f_notes: 'Remarques',
      oc_f_select: 'Choisir…', oc_f_cancel: 'Annuler', oc_f_submit: 'Envoyer',
      oc_f_note: "Après l'envoi, l'équipe E-PLUS vous contactera pour confirmer les détails. Vos données restent privées.",
      oc_ph_name: 'Ex : Ahmed Benali', oc_ph_notes: 'Détails supplémentaires…',
      oc_lvl_beginner: 'Débutant', oc_lvl_intermediate: 'Intermédiaire', oc_lvl_advanced: 'Avancé', oc_lvl_unsure: 'Je ne sais pas',
      oc_err_name: 'Veuillez entrer votre nom complet.', oc_err_phone: 'Veuillez entrer un numéro valide.', oc_err_email: 'Email invalide.',
      oc_err_lang: 'Veuillez choisir une langue.', oc_err_pkg: 'Veuillez choisir une formule.',
      oc_err_generic: "Erreur lors de l'envoi. Réessayez.",
      oc_success: 'Votre demande a été reçue ! Nous vous contacterons bientôt pour confirmer.',
      oc_wa_intro: "Nouvelle demande d'inscription — Cours en ligne (E-PLUS)",
      oc_wa_name: 'Nom', oc_wa_phone: 'Téléphone', oc_wa_email: 'Email', oc_wa_lang: 'Langue',
      oc_wa_pkg: 'Formule', oc_wa_level: 'Niveau', oc_wa_notes: 'Remarques'
    }
  };

  /* ════════════════ الحالة والأدوات ════════════════ */
  let currentLang = localStorage.getItem('ep-lang') || OC_CONFIG.defaultLang;
  if (!I18N[currentLang]) currentLang = 'ar';
  let currentBilling = 'monthly';
  let lastFocusedEl = null;

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function t(key) {
    const dict = I18N[currentLang] || I18N.ar;
    return (dict && dict[key] != null) ? dict[key] : (I18N.ar[key] || '');
  }

  /* ════════════════ الوضع الليلي / النهاري (نفس نظام الموقع) ════════════════ */
  const LOGO_DARK = 'images/education-plus-center-logo.png';
  const LOGO_LIGHT = 'images/education-plus-center-logo---b.png';

  function applyTheme(mode) {
    const isLight = mode === 'light';
    document.documentElement.classList.toggle('light-mode', isLight);
    const icon = isLight ? '☀️' : '🌙';
    const btn = $('#ep-theme-toggle');
    const btnMob = $('#ep-theme-toggle-mob');
    if (btn) btn.textContent = icon;
    if (btnMob) btnMob.textContent = icon;
    const src = isLight ? LOGO_LIGHT : LOGO_DARK;
    const navLogo = $('#nav-logo-img');
    const footerLogo = $('#footer-logo-img');
    if (navLogo) navLogo.src = src;
    if (footerLogo) footerLogo.src = src;
    try { localStorage.setItem('ep-theme', mode); } catch (e) { /* تجاهل */ }
  }

  function toggleTheme() {
    const current = document.documentElement.classList.contains('light-mode') ? 'light' : 'dark';
    applyTheme(current === 'light' ? 'dark' : 'light');
  }
  window.toggleTheme = toggleTheme;

  /* ════════════════ اللغة AR / EN / FR ════════════════ */
  function setLang(lang) {
    currentLang = I18N[lang] ? lang : 'ar';
    try { localStorage.setItem('ep-lang', currentLang); } catch (e) { /* تجاهل */ }
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('oc_title');

    $$('.ep-lang-btn[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
      btn.setAttribute('aria-pressed', btn.dataset.lang === currentLang ? 'true' : 'false');
    });

    $$('[data-i18n]').forEach(el => {
      const val = t(el.getAttribute('data-i18n'));
      if (val !== '') el.innerHTML = val;
    });

    /* تسميات الوصول والعناصر النائبة */
    $$('#ep-theme-toggle, #ep-theme-toggle-mob').forEach(el => {
      el.setAttribute('aria-label', t('oc_theme_aria'));
      el.setAttribute('title', t('oc_theme_aria'));
    });
    const hamburger = $('#ep-hamburger');
    if (hamburger) hamburger.setAttribute('aria-label', t('oc_menu_aria'));
    const closeBtn = $('#modal-close');
    if (closeBtn) closeBtn.setAttribute('aria-label', t('oc_close_aria'));
    const name = $('#f-name');
    const notes = $('#f-notes');
    if (name) name.placeholder = t('oc_ph_name');
    if (notes) notes.placeholder = t('oc_ph_notes');

    /* خيارات القوائم المنسدلة */
    const setOpt = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
    $$('#f-language option[value=""], #f-package option[value=""], #f-level option[value=""]')
      .forEach(o => { o.textContent = t('oc_f_select'); });
    setOpt('#f-package option[value="basic"]', PACKAGES.monthly.basic.name[currentLang]);
    setOpt('#f-package option[value="pro"]', PACKAGES.monthly.pro.name[currentLang]);
    setOpt('#f-package option[value="vip"]', PACKAGES.monthly.vip.name[currentLang]);
    setOpt('#f-language option[value="english"]', t('oc_lang_en_name'));
    setOpt('#f-language option[value="french"]', t('oc_lang_fr_name'));
    setOpt('#f-language option[value="spanish"]', t('oc_lang_es_name'));
    setOpt('#f-level option[value="beginner"]', t('oc_lvl_beginner'));
    setOpt('#f-level option[value="intermediate"]', t('oc_lvl_intermediate'));
    setOpt('#f-level option[value="advanced"]', t('oc_lvl_advanced'));
    setOpt('#f-level option[value="not_sure"]', t('oc_lvl_unsure'));

    renderPackages();
    renderTeachers(getActiveTeacherFilter());
    updateBillingUI();
  }
  window.setLang = setLang;

  /* ════════════════ التنقّل والقائمة المتنقلة ════════════════ */
  function closeMobileMenu() {
    $('#ep-mobile-menu')?.classList.remove('open');
    const hamburger = $('#ep-hamburger');
    hamburger?.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
  }
  window.closeMobileMenu = closeMobileMenu;

  function initNav() {
    const hamburger = $('#ep-hamburger');
    const menu = $('#ep-mobile-menu');
    hamburger?.addEventListener('click', () => {
      const open = menu?.classList.toggle('open');
      hamburger.classList.toggle('open', !!open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('click', (e) => {
      if (!menu || !hamburger || !menu.classList.contains('open')) return;
      if (menu.contains(e.target) || hamburger.contains(e.target)) return;
      closeMobileMenu();
    });
    $$('#ep-mobile-menu a').forEach(a => a.addEventListener('click', closeMobileMenu));

    const nav = $('#ep-navbar');
    const onScroll = () => { if (nav) nav.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* تمرير سلس للروابط الداخلية مع تعويض ارتفاع الهيدر */
    $$('a[href^="#"]').forEach(a => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const navH = ($('#ep-navbar')?.offsetHeight || 72) + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced() ? 'auto' : 'smooth' });
        closeMobileMenu();
      });
    });
  }

  /* ════════════════ الأساتذة ════════════════ */
  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2);
    return (parts[0][0] || '') + ' ' + (parts[1][0] || '');
  }

  function getActiveTeacherFilter() {
    const active = $('.oc-tab.active');
    return active ? active.dataset.teacherTab : 'all';
  }

  function renderTeachers(filter = 'all') {
    const grid = $('#oc-teachers-grid');
    if (!grid) return;
    const items = filter === 'all' ? TEACHERS : TEACHERS.filter(tch => tch.lang === filter);
    grid.innerHTML = items.map((tch, i) => {
      const langMeta = LANG_LABEL[tch.lang];
      const role = tch.role[currentLang] || tch.role.ar;
      const langLabel = langMeta[currentLang] || langMeta.ar;
      const avatar = tch.photo
        ? `<img src="${tch.photo}" alt="${tch.name}" loading="lazy" decoding="async" />`
        : `<span class="oc-initials" aria-hidden="true">${getInitials(tch.name)}</span>`;
      return `
        <article class="oc-teacher-card oc-spot" data-lang="${tch.lang}" data-initials="${getInitials(tch.name).split(' ')[0]}" style="--i:${i}">
          <span class="oc-slot" aria-hidden="true"></span>
          <div class="oc-teacher-avatar"><div class="oc-teacher-avatar-inner">${avatar}</div></div>
          <span class="oc-teacher-lang lang-${tch.lang}">${langMeta.flag} ${langLabel}</span>
          <h3>${tch.name}</h3>
          <p class="oc-teacher-role">${role}</p>
          <div class="oc-teacher-barcode" aria-hidden="true"></div>
        </article>`;
    }).join('');
  }

  function initTeacherTabs() {
    const tabs = $$('.oc-tab');
    const activate = (tab) => {
      tabs.forEach(b => {
        b.classList.toggle('active', b === tab);
        b.setAttribute('aria-selected', b === tab ? 'true' : 'false');
      });
      renderTeachers(tab.dataset.teacherTab || 'all');
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        const dir = (e.key === 'ArrowRight') === (document.documentElement.dir === 'rtl') ? -1 : 1;
        const next = tabs[(i + dir + tabs.length) % tabs.length];
        next.focus();
        activate(next);
      });
    });
  }

  /* ════════════════ الباقات ════════════════ */
  function renderPackages() {
    const grid = $('#packages-grid');
    if (!grid) return;
    const data = PACKAGES[currentBilling];
    grid.innerHTML = ['basic', 'pro', 'vip'].map((id, i) => {
      const p = data[id];
      const badge = p.featured && p.badge ? `<div class="oc-pkg-badge">${p.badge[currentLang]}</div>` : '';
      const features = (p.features[currentLang] || p.features.ar)
        .map(f => `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>${f}</span></li>`).join('');
      return `
        <article class="oc-pkg-card oc-spot ${p.featured ? 'featured' : ''}" data-package="${p.id}" style="--i:${i}">
          ${badge}
          <div class="oc-pkg-icon"><i class="fa-solid ${p.icon}" aria-hidden="true"></i></div>
          <h3 class="oc-pkg-name">${p.name[currentLang]}</h3>
          <p class="oc-pkg-for">${p.desc[currentLang]}</p>
          <div class="oc-pkg-price-wrap">
            <div class="oc-pkg-price"><span class="oc-price-value">${p.price}</span></div>
            <span class="oc-pkg-period">${p.period[currentLang]}</span>
          </div>
          <ul class="oc-pkg-features">${features}</ul>
          <button class="oc-pkg-btn" type="button" data-choose-package="${p.id}">${t('oc_pkg_btn')}</button>
        </article>`;
    }).join('');
    $$('[data-choose-package]', grid).forEach(btn => {
      btn.addEventListener('click', () => openModal(btn.dataset.choosePackage));
    });
  }

  function updateBillingUI() {
    const sw = $('#billing-switch');
    if (!sw) return;
    const isQ = currentBilling === 'quarterly';
    sw.classList.toggle('active', isQ);
    sw.setAttribute('aria-checked', isQ ? 'true' : 'false');
  }

  function initBilling() {
    const sw = $('#billing-switch');
    if (!sw) return;
    /* زر أصلي: Enter/Space يطلقان click تلقائياً */
    sw.addEventListener('click', () => {
      currentBilling = currentBilling === 'monthly' ? 'quarterly' : 'monthly';
      updateBillingUI();
      const grid = $('#packages-grid');
      if (!grid || prefersReduced()) { renderPackages(); return; }
      grid.style.transition = 'opacity .2s ease, transform .2s ease';
      grid.style.opacity = '0.35';
      grid.style.transform = 'translateY(6px)';
      setTimeout(() => {
        renderPackages();
        grid.style.opacity = '1';
        grid.style.transform = 'translateY(0)';
      }, 180);
    });
  }

  /* ════════════════ Modal التسجيل ════════════════ */
  function openModal(packageId) {
    const modal = $('#register-modal');
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (packageId) {
      const sel = $('#f-package');
      if (sel) sel.value = packageId;
    }
    clearFeedback();
    clearErrors();
    setTimeout(() => $('#f-name')?.focus(), 60);
  }
  window.openModal = openModal;

  function closeModal() {
    const modal = $('#register-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }
  window.closeModal = closeModal;

  function trapFocus(e) {
    const modal = $('#register-modal');
    if (!modal || !modal.classList.contains('open') || e.key !== 'Tab') return;
    const focusables = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal)
      .filter(el => !el.disabled && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function initModal() {
    $('#modal-close')?.addEventListener('click', closeModal);
    $('#modal-cancel')?.addEventListener('click', closeModal);
    $('#modal-backdrop')?.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('#register-modal')?.classList.contains('open')) closeModal();
      trapFocus(e);
    });
    $('#hero-subscribe-btn')?.addEventListener('click', () => openModal());
    $('#cta-register-btn')?.addEventListener('click', () => openModal());
  }

  /* ════════════════ النموذج: تحقق وإرسال ════════════════ */
  function showError(id, msg) {
    const el = document.querySelector(`[data-error-for="${id}"]`);
    const input = document.getElementById(id);
    if (el) el.textContent = msg || '';
    if (input) {
      input.classList.toggle('error', !!msg);
      if (msg) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
  }
  function clearErrors() {
    $$('.oc-error').forEach(e => { e.textContent = ''; });
    $$('.oc-input').forEach(i => { i.classList.remove('error'); i.removeAttribute('aria-invalid'); });
  }
  function clearFeedback() { const fb = $('#form-feedback'); if (fb) { fb.className = 'oc-form-feedback'; fb.textContent = ''; } }
  function showFeedback(type, msg) { const fb = $('#form-feedback'); if (fb) { fb.className = 'oc-form-feedback show ' + type; fb.textContent = msg; } }

  function validateForm(data) {
    let firstInvalid = null;
    const check = (id, ok, msg) => {
      showError(id, ok ? '' : msg);
      if (!ok && !firstInvalid) firstInvalid = id;
      return ok;
    };
    let ok = true;
    ok = check('f-name', data.name.trim().length >= 3, t('oc_err_name')) && ok;
    const phone = (data.phone || '').replace(/[\s-]/g, '');
    ok = check('f-phone', /^\+?[0-9]{8,15}$/.test(phone), t('oc_err_phone')) && ok;
    ok = check('f-email', !data.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email), t('oc_err_email')) && ok;
    ok = check('f-language', !!data.language, t('oc_err_lang')) && ok;
    ok = check('f-package', !!data.package, t('oc_err_pkg')) && ok;
    if (firstInvalid) document.getElementById(firstInvalid)?.focus();
    return ok;
  }

  function getFormData() {
    return {
      name: $('#f-name')?.value.trim() || '',
      phone: $('#f-phone')?.value.trim() || '',
      email: $('#f-email')?.value.trim() || '',
      language: $('#f-language')?.value || '',
      package: $('#f-package')?.value || '',
      level: $('#f-level')?.value || '',
      notes: $('#f-notes')?.value.trim() || '',
      billing: currentBilling,
      langUI: currentLang,
      createdAt: new Date().toISOString()
    };
  }

  function buildWhatsAppMessage(data) {
    const pkgName = PACKAGES[currentBilling][data.package]?.name[currentLang] || data.package;
    const period = currentBilling === 'quarterly' ? t('oc_billing_quarterly') : t('oc_billing_monthly');
    const langName = LANG_LABEL[data.language]?.[currentLang] || data.language;
    const levelLabel = {
      beginner: t('oc_lvl_beginner'), intermediate: t('oc_lvl_intermediate'),
      advanced: t('oc_lvl_advanced'), not_sure: t('oc_lvl_unsure'), '': '-'
    }[data.level] || data.level || '-';
    return [
      t('oc_wa_intro'),
      '--------------------------',
      `${t('oc_wa_name')}: ${data.name}`,
      `${t('oc_wa_phone')}: ${data.phone}`,
      `${t('oc_wa_email')}: ${data.email || '-'}`,
      `${t('oc_wa_lang')}: ${langName}`,
      `${t('oc_wa_pkg')}: ${pkgName} (${period})`,
      `${t('oc_wa_level')}: ${levelLabel}`,
      `${t('oc_wa_notes')}: ${data.notes || '-'}`
    ].join('\n');
  }

  async function submitRegistration(data) {
    /* TODO: اربط الإرسال هنا لاحقاً بـ Google Sheets / Firebase / API خاص بالمركز.
       مثال:
       await fetch('YOUR_ENDPOINT', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(data)
       });
    */
    /* مؤقتاً: فتح رسالة واتساب جاهزة بالبيانات */
    const url = 'https://wa.me/' + OC_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(buildWhatsAppMessage(data));
    window.open(url, '_blank', 'noopener');
    return { ok: true, via: 'whatsapp' };
  }

  function initForm() {
    const form = $('#registration-form');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFeedback();
      const data = getFormData();
      if (!validateForm(data)) return;
      const btn = $('#form-submit');
      if (btn) { btn.disabled = true; btn.style.opacity = '0.7'; }
      try {
        await submitRegistration(data);
        showFeedback('success', t('oc_success'));
        form.reset();
      } catch (err) {
        console.error(err);
        showFeedback('error', t('oc_err_generic'));
      } finally {
        if (btn) { btn.disabled = false; btn.style.opacity = ''; }
      }
    });
    ['f-name', 'f-phone', 'f-email', 'f-language', 'f-package'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => showError(id, ''));
      el.addEventListener('change', () => showError(id, ''));
    });
  }

  /* ════════════════ الأسئلة الشائعة (Accordion) ════════════════ */
  function initFaq() {
    $$('.oc-acc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.oc-acc-item');
        const panel = item?.querySelector('.oc-acc-panel');
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        $$('.oc-acc-btn').forEach(other => {
          if (other === btn) return;
          other.setAttribute('aria-expanded', 'false');
          const p = other.closest('.oc-acc-item')?.querySelector('.oc-acc-panel');
          if (p) p.style.maxHeight = '0px';
          other.closest('.oc-acc-item')?.classList.remove('active');
        });
        btn.setAttribute('aria-expanded', String(!isOpen));
        if (panel) panel.style.maxHeight = !isOpen ? panel.scrollHeight + 'px' : '0px';
        item?.classList.toggle('active', !isOpen);
      });
    });
  }

  /* ════════════════ أنيميشن الظهور والعدّادات ════════════════ */
  function initReveal() {
    const els = $$('.reveal');
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => {
      const siblings = el.parentElement ? [...el.parentElement.querySelectorAll(':scope > .reveal')] : [];
      const idx = Math.max(0, siblings.indexOf(el));
      el.style.transitionDelay = Math.min(idx, 7) * 80 + 'ms';
      io.observe(el);
    });
  }

  function initCounters() {
    const counters = $$('.oc-counter[data-target]');
    if (!counters.length) return;
    const run = (el) => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const target = parseInt(el.dataset.target, 10) || 0;
      if (prefersReduced()) { el.textContent = String(target); return; }
      const duration = 1400;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = String(target);
      };
      requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) { counters.forEach(run); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => io.observe(c));
  }

  /* ════════════════ جسيمات خفيفة (مثل الموقع الرئيسي) ════════════════ */
  function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas || prefersReduced()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let W = 0, H = 0, dots = [], raf = null, last = 0;
    const COUNT = window.innerWidth < 768 ? 26 : 46;
    function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    function spawn() {
      dots = [];
      for (let i = 0; i < COUNT; i++) {
        dots.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 1.8, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, a: Math.random() * .35 + .05 });
      }
    }
    function draw(ts) {
      raf = requestAnimationFrame(draw);
      if (ts - last < 33) return;
      last = ts;
      ctx.clearRect(0, 0, W, H);
      dots.forEach(d => {
        d.x += d.vx; d.y += d.vy;
        if (d.x < 0) d.x = W; if (d.x > W) d.x = 0;
        if (d.y < 0) d.y = H; if (d.y > H) d.y = 0;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,168,75,${d.a})`;
        ctx.fill();
      });
    }
    resize(); spawn(); raf = requestAnimationFrame(draw);
    let tmr;
    window.addEventListener('resize', () => { clearTimeout(tmr); tmr = setTimeout(() => { resize(); spawn(); }, 200); }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { cancelAnimationFrame(raf); raf = null; }
      else if (!raf) { raf = requestAnimationFrame(draw); }
    });
  }


  /* ════════════════ تأثيرات React Bits (منقولة إلى Vanilla) ════════════════
     Galaxy (خلفية Hero: نجوم ذهبية على كحلي — هوية E-Plus) + ChromaGrid
     (شبكة الأساتذة) + SpotlightCard + Magnet + GlareHover.
     المصدر عبر MCP: @react-bits/Galaxy-JS-CSS, ChromaGrid-JS-CSS,
     SpotlightCard-JS-CSS, Magnet-JS-CSS, GlareHover-JS-CSS. */
  function initGalaxy() {
    const canvas = document.getElementById('oc-galaxy');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = prefersReduced();
    const COLORS = ['226,196,106', '255,243,214', '255,255,255', '125,211,252', '200,168,75'];
    let W = 0, H = 0, stars = [], raf = null, visible = true, last = 0;
    let pointer = { x: -9999, y: -9999 };
    let meteor = null, nextMeteor = performance.now() + 3500;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.max(1, W * dpr); canvas.height = Math.max(1, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(190, Math.max(70, W * H / 9000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.5 + 0.35,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
        tw: Math.random() * Math.PI * 2,
        sp: 0.006 + Math.random() * 0.016,
        vx: (Math.random() - 0.5) * 0.045, vy: (Math.random() - 0.5) * 0.03,
        ox: 0, oy: 0, depth: 0.35 + Math.random() * 0.65
      }));
    }
    function draw(now) {
      raf = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      if (now - last < 32) return; /* ~30fps يكفي للنجوم */
      last = now;
      ctx.clearRect(0, 0, W, H);
      const light = document.documentElement.classList.contains('light-mode');
      for (const s of stars) {
        if (!reduced) {
          s.tw += s.sp; s.x += s.vx; s.y += s.vy;
          if (s.x < -4) s.x = W + 4; if (s.x > W + 4) s.x = -4;
          if (s.y < -4) s.y = H + 4; if (s.y > H + 4) s.y = -4;
          const dx = s.x - pointer.x, dy = s.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 14400) { const d = Math.sqrt(d2) || 1, f = (120 - d) / 120 * 16 * s.depth; s.ox += (dx / d * f - s.ox) * 0.06; s.oy += (dy / d * f - s.oy) * 0.06; }
          else { s.ox *= 0.94; s.oy *= 0.94; }
        }
        const a = (0.32 + 0.68 * (0.5 + 0.5 * Math.sin(s.tw))) * (light ? 0.5 : 0.95);
        ctx.beginPath();
        ctx.arc(s.x + s.ox, s.y + s.oy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.c},${a.toFixed(3)})`;
        ctx.fill();
        if (s.r > 1.55) { /* هالة للنجوم الكبيرة */
          ctx.beginPath();
          ctx.arc(s.x + s.ox, s.y + s.oy, s.r * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.c},${(a * 0.10).toFixed(3)})`;
          ctx.fill();
        }
      }
      if (!reduced && !light) {
        if (!meteor && now > nextMeteor) {
          meteor = { x: W * (0.25 + Math.random() * 0.6), y: H * Math.random() * 0.3, vx: -(5 + Math.random() * 3), vy: 3.2 + Math.random() * 1.6, life: 1 };
        }
        if (meteor) {
          meteor.x += meteor.vx; meteor.y += meteor.vy; meteor.life -= 0.016;
          const grad = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * 14, meteor.y - meteor.vy * 14);
          grad.addColorStop(0, `rgba(255,243,214,${0.85 * meteor.life})`);
          grad.addColorStop(1, 'rgba(200,168,75,0)');
          ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(meteor.x - meteor.vx * 14, meteor.y - meteor.vy * 14);
          ctx.stroke();
          if (meteor.life <= 0) { meteor = null; nextMeteor = now + 4500 + Math.random() * 4500; }
        }
      }
      if (reduced) { cancelAnimationFrame(raf); raf = null; }
    }
    resize();
    let tmr;
    window.addEventListener('resize', () => { clearTimeout(tmr); tmr = setTimeout(resize, 180); }, { passive: true });
    canvas.parentElement.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    }, { passive: true });
    canvas.parentElement.addEventListener('pointerleave', () => { pointer = { x: -9999, y: -9999 }; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(canvas);
    }
    raf = requestAnimationFrame(draw);
  }

  /* ChromaGrid: كروت الأساتذة باهتة، وضوء يتبع المؤشر يعيد لها اللون */
  function initChromaGrid() {
    const grid = document.getElementById('oc-teachers-grid');
    if (!grid) return;
    grid.classList.add('oc-chroma');
    let px = -9999, py = -9999, raf = null, inView = false, sweepT = Math.random() * 10;
    const hoverable = window.matchMedia('(hover: hover)').matches;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      if (!inView || document.hidden) return;
      const rect = grid.getBoundingClientRect();
      let gx = px, gy = py;
      if (!hoverable || px < -1000) { /* مسح تلقائي على اللمس/قبل أول حركة */
        if (prefersReduced()) { gx = rect.width / 2; gy = rect.height / 2; }
        else {
          sweepT += 0.008;
          gx = rect.width * (0.5 + 0.42 * Math.sin(sweepT * 1.7));
          gy = rect.height * (0.5 + 0.38 * Math.sin(sweepT * 2.3 + 1.2));
        }
      }
      grid.style.setProperty('--chroma-x', gx + 'px');
      grid.style.setProperty('--chroma-y', gy + 'px');
      grid.querySelectorAll('.oc-teacher-card').forEach(card => {
        const r = card.getBoundingClientRect();
        const cx = r.left - rect.left + r.width / 2;
        const cy = r.top - rect.top + r.height / 2;
        const d = Math.hypot(gx - cx, gy - cy);
        const target = Math.max(0, 1 - d / 340);
        const cur = parseFloat(card.style.getPropertyValue('--chroma') || '0');
        const next = cur + (target * target - cur) * 0.12;
        card.style.setProperty('--chroma', next.toFixed(3));
      });
    }
    if (hoverable) {
      grid.addEventListener('pointermove', (e) => {
        const r = grid.getBoundingClientRect();
        px = e.clientX - r.left; py = e.clientY - r.top;
      }, { passive: true });
      grid.addEventListener('pointerleave', () => { px = -9999; py = -9999; });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => { inView = en[0].isIntersecting; }, { threshold: 0.08 }).observe(grid);
    } else inView = true;
    raf = requestAnimationFrame(frame);
  }

  function initScrollProgress() {
    const bar = document.getElementById('oc-scroll-progress-bar');
    if (!bar) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  function initHeroParallax() {
    if (prefersReduced() || window.matchMedia('(hover: none)').matches) return;
    const visual = $('.oc-hero-visual');
    const hero = $('.oc-hero');
    if (!visual || !hero) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    const loop = () => {
      cx += (tx - cx) * 0.055; cy += (ty - cy) * 0.055;
      visual.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px)`;
      if (Math.abs(tx - cx) > 0.08 || Math.abs(ty - cy) > 0.08) raf = requestAnimationFrame(loop);
      else raf = null;
    };
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * -14;
      ty = ((e.clientY - r.top) / r.height - 0.5) * -10;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    hero.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(loop); });
  }

  function initSpotlightAndGlare() {
    if (window.matchMedia('(hover: none)').matches) return;
    $$('.oc-feature-card, .oc-lang-card').forEach(el => el.classList.add('oc-spot'));
    let ticking = false, lastEvent = null;
    document.addEventListener('pointermove', (e) => {
      lastEvent = e;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const card = lastEvent.target.closest?.('.oc-spot');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', ((lastEvent.clientX - r.left) / r.width * 100) + '%');
        card.style.setProperty('--my', ((lastEvent.clientY - r.top) / r.height * 100) + '%');
      });
    }, { passive: true });
  }

  function initMagnet() {
    if (prefersReduced() || window.matchMedia('(hover: none)').matches) return;
    $$('.oc-magnet').forEach(el => {
      let raf = null, tx = 0, ty = 0, cx = 0, cy = 0;
      const loop = () => {
        cx += (tx - cx) * 0.16; cy += (ty - cy) * 0.16;
        el.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px)`;
        if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) raf = requestAnimationFrame(loop);
        else raf = null;
      };
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        tx = (e.clientX - r.left - r.width / 2) * 0.22;
        ty = (e.clientY - r.top - r.height / 2) * 0.32;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      el.addEventListener('pointerleave', () => {
        tx = 0; ty = 0;
        if (!raf) raf = requestAnimationFrame(loop);
      });
    });
  }

  function initEffects() {
    initGalaxy();
    initChromaGrid();
    initScrollProgress();
    initHeroParallax();
    initSpotlightAndGlare();
    initMagnet();
  }

  /* ════════════════ تهيئة ════════════════ */
  function init() {
    applyTheme(localStorage.getItem('ep-theme') || 'dark');
    initNav();
    $$('.ep-lang-btn[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });
    $('#ep-theme-toggle')?.addEventListener('click', toggleTheme);
    $('#ep-theme-toggle-mob')?.addEventListener('click', toggleTheme);
    initBilling();
    initTeacherTabs();
    initModal();
    initForm();
    initFaq();
    initReveal();
    initCounters();
    initParticles();
    initEffects();
    const wa = $('#cta-whatsapp');
    if (wa) wa.href = 'https://wa.me/' + OC_CONFIG.whatsappNumber;
    $$('[data-lang-select]').forEach(a => {
      a.addEventListener('click', () => {
        const sel = $('#f-language');
        if (sel && a.dataset.langSelect) sel.value = a.dataset.langSelect;
      });
    });
    /* تطبيق اللغة المحفوظة (يرسم الباقات والأساتذة أيضاً) */
    setLang(currentLang);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
