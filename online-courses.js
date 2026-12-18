
/* online-courses.js - E-PLUS Online Courses (standalone) */
(() => {
  'use strict';

  // =========================
  // CONFIG (??? ??? ????? ??????)
  // =========================
  const OC_CONFIG = {
    // TODO: ?? ??? ?????? ?????? ????? ????? ???? +
    whatsappNumber: '213000000000',
    // TODO: ???? ??????? ?? Google Sheets / Firebase ???? submitRegistration()
    defaultLang: 'ar'
  };

  // ?????? ??????? (???? ??????? ???????? ???)
  const PACKAGES = {
    monthly: {
      basic: {
        id: 'basic',
        icon: 'fa-seedling',
        featured: false,
        price: '0000 ??',
        period: { ar: '??????', en: 'per month', fr: 'par mois' },
        name: { ar: '?????? ????????', en: 'Basic Plan', fr: 'Formule Essentielle' },
        desc: { ar: '????? ?????? ????? ??????', en: 'A great start to build your foundation', fr: 'Un excellent d?part pour b?tir les bases' },
        features: {
          ar: ['??? ?????? ???????', '?????? ??????? ??????', '?????? ?????? ??????', '??? ??? ???????'],
          en: ['Live online classes', 'Suitable learning group', 'Basic progress follow-up', 'Support via messages'],
          fr: ['Cours en direct en ligne', 'Groupe adapt?', 'Suivi de progression de base', 'Support par messages']
        }
      },
      pro: {
        id: 'pro',
        icon: 'fa-star',
        featured: true,
        badge: { ar: '?????? ?????', en: 'Most Popular', fr: 'Le plus demand?' },
        price: '0000 ??',
        period: { ar: '??????', en: 'per month', fr: 'par mois' },
        name: { ar: '?????? ???????', en: 'Pro Plan', fr: 'Formule Premium' },
        desc: { ar: '??????? ??????? ??? ????? ????????', en: 'The perfect balance of value and results', fr: 'Le meilleur ?quilibre entre prix et r?sultats' },
        features: {
          ar: ['?? ????? ????????', '??? ??? ???? ????????', '?????? ???? ??????', '?????? ???????? ?????', '?????? ?? ???????'],
          en: ['Everything in Basic', 'More weekly sessions', 'Closer student follow-up', 'Regular exercises & assessments', 'Priority communication'],
          fr: ['Tout le contenu Essentiel', 'Plus de s?ances par semaine', 'Suivi plus rapproch?', 'Exercices et ?valuations r?guliers', 'Communication prioritaire']
        }
      },
      vip: {
        id: 'vip',
        icon: 'fa-crown',
        featured: false,
        price: '0000 ??',
        period: { ar: '??????', en: 'per month', fr: 'par mois' },
        name: { ar: '?????? ???????? VIP', en: 'VIP Plan', fr: 'Formule VIP' },
        desc: { ar: '???? ?????? ?????? ???????', en: 'Maximum follow-up and flexibility', fr: 'Suivi maximal et flexibilit?' },
        features: {
          ar: ['?? ????? ???????', '?????? ????? ?????', '????? ???? ?? ????????', '??? ???? ??? ?????', '??? ????? ??????? ????'],
          en: ['Everything in Pro', 'Intensive personal follow-up', 'More schedule flexibility', 'Goal-based learning plan', 'Direct support & top priority'],
          fr: ['Tout le contenu Premium', 'Suivi personnel intensif', 'Plus de flexibilit? horaire', 'Plan selon vos objectifs', 'Support direct et priorit? maximale']
        }
      }
    },
    quarterly: {
      basic: {
        id: 'basic',
        icon: 'fa-seedling',
        featured: false,
        price: '0000 ??',
        period: { ar: '?? 3 ????', en: 'per 3 months', fr: 'par 3 mois' },
        name: { ar: '?????? ????????', en: 'Basic Plan', fr: 'Formule Essentielle' },
        desc: { ar: '????? ?????? ????? ??????', en: 'A great start to build your foundation', fr: 'Un excellent d?part pour b?tir les bases' },
        features: {
          ar: ['??? ?????? ???????', '?????? ??????? ??????', '?????? ?????? ??????', '??? ??? ???????'],
          en: ['Live online classes', 'Suitable learning group', 'Basic progress follow-up', 'Support via messages'],
          fr: ['Cours en direct en ligne', 'Groupe adapt?', 'Suivi de progression de base', 'Support par messages']
        }
      },
      pro: {
        id: 'pro',
        icon: 'fa-star',
        featured: true,
        badge: { ar: '?????? ?????', en: 'Most Popular', fr: 'Le plus demand?' },
        price: '0000 ??',
        period: { ar: '?? 3 ????', en: 'per 3 months', fr: 'par 3 mois' },
        name: { ar: '?????? ???????', en: 'Pro Plan', fr: 'Formule Premium' },
        desc: { ar: '??????? ??????? ??? ????? ????????', en: 'The perfect balance of value and results', fr: 'Le meilleur ?quilibre entre prix et r?sultats' },
        features: {
          ar: ['?? ????? ????????', '??? ??? ???? ????????', '?????? ???? ??????', '?????? ???????? ?????', '?????? ?? ???????'],
          en: ['Everything in Basic', 'More weekly sessions', 'Closer student follow-up', 'Regular exercises & assessments', 'Priority communication'],
          fr: ['Tout le contenu Essentiel', 'Plus de s?ances par semaine', 'Suivi plus rapproch?', 'Exercices et ?valuations r?guliers', 'Communication prioritaire']
        }
      },
      vip: {
        id: 'vip',
        icon: 'fa-crown',
        featured: false,
        price: '0000 ??',
        period: { ar: '?? 3 ????', en: 'per 3 months', fr: 'par 3 mois' },
        name: { ar: '?????? ???????? VIP', en: 'VIP Plan', fr: 'Formule VIP' },
        desc: { ar: '???? ?????? ?????? ???????', en: 'Maximum follow-up and flexibility', fr: 'Suivi maximal et flexibilit?' },
        features: {
          ar: ['?? ????? ???????', '?????? ????? ?????', '????? ???? ?? ????????', '??? ???? ??? ?????', '??? ????? ??????? ????'],
          en: ['Everything in Pro', 'Intensive personal follow-up', 'More schedule flexibility', 'Goal-based learning plan', 'Direct support & top priority'],
          fr: ['Tout le contenu Premium', 'Suivi personnel intensif', 'Plus de flexibilit? horaire', 'Plan selon vos objectifs', 'Support direct et priorit? maximale']
        }
      }
    }
  };

  // ?????? ???????? (??????? ??? ????? ??????)
  const TEACHERS = [
    { name: '????? ????',       lang: 'english', role: { ar: '????? ????? ??????????', en: 'English Teacher', fr: "Professeur d'anglais" } },
    { name: '???? ??????',      lang: 'english', role: { ar: '????? ????? ??????????', en: 'English Teacher', fr: "Professeur d'anglais" } },
    { name: '???? ???? ??????', lang: 'english', role: { ar: '????? ????? ??????????', en: 'English Teacher', fr: "Professeur d'anglais" } },
    { name: '????? ???',        lang: 'english', role: { ar: '?????? ????? ??????????', en: 'English Teacher', fr: "Professeure d'anglais" } },
    { name: '????? ?????',      lang: 'french',  role: { ar: '?????? ????? ????????',  en: 'French Teacher',  fr: 'Professeure de fran?ais' } },
    { name: '???? ?????',       lang: 'french',  role: { ar: '?????? ????? ????????',  en: 'French Teacher',  fr: 'Professeure de fran?ais' } },
    { name: '???? ?????',       lang: 'spanish', role: { ar: '?????? ????? ?????????', en: 'Spanish Teacher', fr: "Professeure d'espagnol" } }
  ];

  const LANG_LABEL = {
    english: { ar: '??????????', en: 'English', fr: 'Anglais', flag: '????' },
    french:  { ar: '????????',  en: 'French',  fr: 'Fran?ais', flag: '????' },
    spanish: { ar: '?????????', en: 'Spanish', fr: 'Espagnol', flag: '????' }
  };

  const I18N = {
    ar: {
      oc_nav_home: '????????', oc_nav_programs: '??????', oc_nav_teachers: '????????', oc_nav_packages: '???????', oc_nav_faq: '??????? ???????',
      oc_nav_back: '<i class="fa-solid fa-arrow-right-from-bracket"></i> ?????? ?????? ???????',
      oc_nav_back_mob: '?????? ?????? ???????',
      oc_hero_kicker: 'E-PLUS ONLINE',
      oc_hero_title_1: '????? ?????? ?? ?????', oc_hero_title_2: '?? ???? ?? ????????',
      oc_hero_sub: '??? ??????? ???????? ??????? ?????? ?????? ????? ???? ?? ??????????? ???????? ?? ????????? ? ????? ???.',
      oc_hero_cta_primary: '<i class="fa-solid fa-bolt"></i> ????? ????',
      oc_hero_cta_secondary: '<i class="fa-solid fa-circle-play"></i> ????? ??? ??????',
      oc_hero_trust: '?????? ??????? ??????? ????? ??? ????',
      oc_badge_live: '????? LIVE', oc_visual_teacher: '???????', oc_visual_student: '????', oc_visual_you: '???',
      oc_visual_chat: '?????? ???????', oc_chat_1: 'How do you say "hello"?', oc_chat_2: 'I can answer! ??', oc_chat_3: 'Great job! ??',
      oc_visual_progress: '?????', oc_float_interactive: '??? ???????', oc_float_anywhere: '?? ?? ????',
      oc_stat_teachers: '??????', oc_stat_langs: '????', oc_stat_live: '??? ???????', oc_stat_follow: '?????? ??????',
      oc_stat_live_value: '?????', oc_stat_follow_value: '??????',
      oc_why_eyebrow: '????? E-PLUS ????????', oc_why_title: '???? ????? <span class="oc-accent">?????? ????</span>',
      oc_why_desc: '?? ?? ?????? ?????? ??? ????? ?? ????? ???? ???? ?????? ???????? ??????.',
      oc_feat_1_t: '??? ?????? ???????', oc_feat_1_d: '??? ??????? ??? ? ????? ????? ?? ??????? ??????? ?? ?? ???.',
      oc_feat_2_t: '????? ?? ?????? ???????', oc_feat_2_d: '???? ?? ?? ???? ??????? ????? ??????? ??????.',
      oc_feat_3_t: '?????? ?????', oc_feat_3_d: '???? ?? ?????? E-PLUS ??? ???? ?? ????? ?????? ?????? ???? ??????.',
      oc_feat_4_t: '?????? ?????? ??????', oc_feat_4_d: '?????? ???? ????? ????? ??? ????? ?????? ?? ?? ?????.',
      oc_feat_5_t: '??????? ??? ???????', oc_feat_5_d: '????? ????? ???????? ????????? ????????? ?? ??????? ??? ???????.',
      oc_feat_6_t: '??? ??????', oc_feat_6_d: '?????? ??? ??????? ?? ?????? ???????? ??? ???? ???????.',
      oc_lang_eyebrow: '?????? ???????', oc_lang_title: '???? ????? ???? <span class="oc-accent">???? ?? ??????</span>',
      oc_lang_desc: '???? ???? ???? ????? ?????? ????? ??????? ?????.',
      oc_lang_en_name: '??????????', oc_lang_en_desc: '??? ?????? ???????? ????? ????????. ???? ?????? ????? ????? ????.', oc_lang_en_count: '4 ??????',
      oc_lang_fr_name: '????????', oc_lang_fr_desc: '???? ??? ???????????? ??????? ????? ???? ??? ??????? ??????.', oc_lang_fr_count: '2 ??????',
      oc_lang_es_name: '?????????', oc_lang_es_desc: '????? ??? ????? ???????? ??????? ?????? ???? ??????? ?? ???????.', oc_lang_es_count: '1 ??????',
      oc_lang_levels: '?? ?????????', oc_lang_btn: '???? ??????? <i class="fa-solid fa-arrow-left"></i>',
      oc_teach_eyebrow: '????????', oc_teach_title: '?????? ?????? <span class="oc-accent">?????????</span>',
      oc_teach_desc: '???? ?? ?????? E-PLUS ???????? ?? ??? ?????? ????? ????? ??????? ?????.',
      oc_tab_all: '????', oc_tab_en: '??????????', oc_tab_fr: '????????', oc_tab_es: '?????????',
      oc_pkg_eyebrow: '???????', oc_pkg_title: '???? ??????? <span class="oc-accent">?????? ??????</span>',
      oc_pkg_desc: '???? ????? ???????? ?????? ????? ????? ?? ?????? ??????.',
      oc_billing_monthly: '????', oc_billing_quarterly: '????', oc_billing_save: '???? ????',
      oc_pkg_note: '* ??????? ???????? ????? ?????? ??????? ?? ???????. ????? ???? ???????? ????????.',
      oc_pkg_btn: '????? ?? ??? ??????',
      oc_how_eyebrow: '??? ???? ???????', oc_how_title: '4 ????? <span class="oc-accent">????? ??????</span>',
      oc_how_desc: '????? ????? ?????? ????? ????? ?????? ??? ?????.',
      oc_step_1_t: '????', oc_step_1_d: '???? ??????? ??????? ??????? ????? ????? ???????? ??.',
      oc_step_2_t: '???? ??????', oc_step_2_d: '??? ?????? ???? ????? ???? ?????.',
      oc_step_3_t: '???? ??????? ???????', oc_step_3_d: '?????? ??? ?????? ?????? ??????? ??????.',
      oc_step_4_t: '???? ?????', oc_step_4_d: '???? ????? ???????? ????? ?????? ??????? ??????.',
      oc_faq_eyebrow: '??????? ???????', oc_faq_title: '????? ???? <span class="oc-accent">??? ????</span>',
      oc_faq_desc: '?????? ????? ??? ???? ??????? ?????? ??? ?????? ?????????.',
      oc_faq_more: '?? ??? ???? ????? ????? ???? ??????.',
      oc_faq_1_q: '?? ?????? ????????? ??????', oc_faq_1_a: '?????? ????? ??????? ?????? ??? Zoom ?? Google Meet ??? ????????? ?????? ?????? ?????? ??? ?????.',
      oc_faq_2_q: '??? ??? ????? ????????', oc_faq_2_a: '??? ??????? ?????? ??? ?????? ???? ??????? ??? ???? ?? ??????? ??????? ??.',
      oc_faq_3_q: '?? ???? ????? ???????', oc_faq_3_a: '???? ???? ?????? ????? ?????? ??? ?????? ???????? ????? ?? ??????? ????????.',
      oc_faq_4_q: '???? ?? ??? ?? ????', oc_faq_4_a: '?????? ?????? ??? ???????? ????? ?????? ??? ????? ?????? ???????? ??????? ???????.',
      oc_faq_5_q: '??? ?????', oc_faq_5_a: '????? ??? ??? ????? ??? ?? ??????? ????? ?????? ????????? ??? ????? ???????.',
      oc_cta_eyebrow: '???? ?????', oc_cta_title: '??????? ?????? ???? ?? <span class="oc-accent">??? ?????</span>',
      oc_cta_desc: '???? ???? ????? ?????? ????? ?????? ???????? ????????? ??.',
      oc_cta_btn: '<i class="fa-solid fa-paper-plane"></i> ???? ????',
      oc_cta_whatsapp: '<i class="fa-brands fa-whatsapp"></i> ????? ??????',
      oc_footer_copy: '? 2026 E-PLUS Center. ?? ?????? ??????.',
      oc_footer_programs: '???????', oc_footer_faq: '??????? ???????', oc_footer_contact: '????? ????',
      oc_modal_eyebrow: '??????? ?? ?????? ?????????', oc_modal_title: '???? ????? ????',
      oc_f_name: '????? ?????? *', oc_f_phone: '??? ?????? *', oc_f_email: '?????? ??????????',
      oc_f_lang: '????? ???????? *', oc_f_package: '?????? *', oc_f_level: '???????', oc_f_notes: '???????',
      oc_f_select: '????...', oc_f_cancel: '?????', oc_f_submit: '<i class="fa-solid fa-paper-plane"></i> ????? ???????',
      oc_f_note: '????????? ??????? ??? ???? E-PLUS ?????? ????????. ??????? ???? ????.',
      oc_lvl_beginner: '?????', oc_lvl_intermediate: '?????', oc_lvl_advanced: '?????', oc_lvl_unsure: '??? ???????',
      oc_err_name: '???? ????? ????? ??????.', oc_err_phone: '???? ????? ??? ???? ????.', oc_err_email: '?????? ?????????? ??? ????.',
      oc_err_lang: '???? ?????? ?????.', oc_err_pkg: '???? ?????? ??????.',
      oc_success: '?? ?????? ???? ?????! ??????? ??? ?????? ?????? ???????.',
      oc_whatsapp_intro: '??? ????? ???? - ?????? ????????? (E-PLUS)'
    },
    en: {
      oc_nav_home: 'Home', oc_nav_programs: 'Subjects', oc_nav_teachers: 'Teachers', oc_nav_packages: 'Packages', oc_nav_faq: 'FAQ',
      oc_nav_back: '<i class="fa-solid fa-arrow-right-from-bracket"></i> Back to main site',
      oc_nav_back_mob: 'Back to main site',
      oc_hero_kicker: 'E-PLUS ONLINE',
      oc_hero_title_1: 'Learn languages from home?', oc_hero_title_2: 'with top teachers',
      oc_hero_sub: 'Live, interactive classes and continuous follow-up to help you progress confidently in English, French, or Spanish ? wherever you are.',
      oc_hero_cta_primary: '<i class="fa-solid fa-bolt"></i> Enroll now',
      oc_hero_cta_secondary: '<i class="fa-solid fa-circle-play"></i> Explore classes',
      oc_hero_trust: 'Qualified teachers and personal follow-up for every student',
      oc_badge_live: 'LIVE', oc_visual_teacher: 'Teacher', oc_visual_student: 'Student', oc_visual_you: 'You',
      oc_visual_chat: 'Interactive chat', oc_chat_1: 'How do you say "hello"?', oc_chat_2: 'I can answer! ??', oc_chat_3: 'Great job! ??',
      oc_visual_progress: 'Your progress', oc_float_interactive: 'Interactive classes', oc_float_anywhere: 'From anywhere',
      oc_stat_teachers: 'Teachers', oc_stat_langs: 'Languages', oc_stat_live: 'Interactive classes', oc_stat_follow: 'Student follow-up',
      oc_stat_live_value: 'Live', oc_stat_follow_value: 'Ongoing',
      oc_why_eyebrow: 'Why E-PLUS Online?', oc_why_title: 'Learn smarter? <span class="oc-accent">with more flexibility</span>',
      oc_why_desc: 'Everything you need to learn a new language from home, with real quality and real follow-up.',
      oc_feat_1_t: 'Live interactive classes', oc_feat_1_d: 'Not just recordings ? real interaction with your teacher and classmates in every session.',
      oc_feat_2_t: 'Flexible time & place', oc_feat_2_d: 'Learn from anywhere at times that fit your daily schedule.',
      oc_feat_3_t: 'Qualified teachers', oc_feat_3_d: 'A selection of E-PLUS teachers experienced in teaching languages with a clear, motivating style.',
      oc_feat_4_t: 'Continuous follow-up', oc_feat_4_d: 'We support you step by step and care about your real progress at every level.',
      oc_feat_5_t: 'Levels for all ages', oc_feat_5_d: 'Programs for kids, teens, and adults ? from beginner to advanced.',
      oc_feat_6_t: 'Support & communication', oc_feat_6_d: 'Our team is here to answer your questions and help you before and after enrollment.',
      oc_lang_eyebrow: 'Available languages', oc_lang_title: 'Choose the language that <span class="oc-accent">opens doors</span>',
      oc_lang_desc: 'Three in-demand languages with structured programs and close follow-up.',
      oc_lang_en_name: 'English', oc_lang_en_desc: 'The global language for study, work, and communication. Build a strong base and speak with confidence.', oc_lang_en_count: '4 teachers',
      oc_lang_fr_name: 'French', oc_lang_fr_desc: 'Master French with a progressive program focused on communication and understanding.', oc_lang_fr_count: '2 teachers',
      oc_lang_es_name: 'Spanish', oc_lang_es_desc: 'Discover a vibrant, in-demand language and learn it in a fun, interactive way from day one.', oc_lang_es_count: '1 teacher',
      oc_lang_levels: 'All levels', oc_lang_btn: 'View packages <i class="fa-solid fa-arrow-left"></i>',
      oc_teach_eyebrow: 'Teachers', oc_teach_title: 'Online <span class="oc-accent">teachers</span>',
      oc_teach_desc: 'A selection of E-PLUS teachers guiding you through high-quality live sessions with personal follow-up.',
      oc_tab_all: 'All', oc_tab_en: 'English', oc_tab_fr: 'French', oc_tab_es: 'Spanish',
      oc_pkg_eyebrow: 'Packages', oc_pkg_title: 'A plan that fits you? <span class="oc-accent">with real results</span>',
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
      oc_cta_btn: '<i class="fa-solid fa-paper-plane"></i> Register now',
      oc_cta_whatsapp: '<i class="fa-brands fa-whatsapp"></i> WhatsApp us',
      oc_footer_copy: '? 2026 E-PLUS Center. All rights reserved.',
      oc_footer_programs: 'Programs', oc_footer_faq: 'FAQ', oc_footer_contact: 'Contact',
      oc_modal_eyebrow: 'Online classes registration', oc_modal_title: 'Reserve your spot now',
      oc_f_name: 'Full name *', oc_f_phone: 'Phone number *', oc_f_email: 'Email',
      oc_f_lang: 'Desired language *', oc_f_package: 'Package *', oc_f_level: 'Level', oc_f_notes: 'Notes',
      oc_f_select: 'Select...', oc_f_cancel: 'Cancel', oc_f_submit: '<i class="fa-solid fa-paper-plane"></i> Submit registration',
      oc_f_note: 'After submitting, the E-PLUS team will contact you to confirm the details. Your data stays private.',
      oc_lvl_beginner: 'Beginner', oc_lvl_intermediate: 'Intermediate', oc_lvl_advanced: 'Advanced', oc_lvl_unsure: 'Not sure',
      oc_err_name: 'Please enter your full name.', oc_err_phone: 'Please enter a valid phone number.', oc_err_email: 'Invalid email address.',
      oc_err_lang: 'Please select a language.', oc_err_pkg: 'Please select a package.',
      oc_success: 'Your request was received successfully! We will contact you soon to confirm.',
      oc_whatsapp_intro: 'New registration request - Online Courses (E-PLUS)'
    },
    fr: {
      oc_nav_home: 'Accueil', oc_nav_programs: 'Mati?res', oc_nav_teachers: 'Enseignants', oc_nav_packages: 'Formules', oc_nav_faq: 'FAQ',
      oc_nav_back: '<i class="fa-solid fa-arrow-right-from-bracket"></i> Retour au site principal',
      oc_nav_back_mob: 'Retour au site principal',
      oc_hero_kicker: 'E-PLUS ONLINE',
      oc_hero_title_1: 'Apprenez les langues depuis chez vous?', oc_hero_title_2: 'avec des enseignants d??lite',
      oc_hero_sub: 'Des cours en direct, interactifs, avec un suivi continu pour progresser en anglais, fran?ais ou espagnol ? o? que vous soyez.',
      oc_hero_cta_primary: '<i class="fa-solid fa-bolt"></i> S?inscrire maintenant',
      oc_hero_cta_secondary: '<i class="fa-solid fa-circle-play"></i> D?couvrir les cours',
      oc_hero_trust: 'Enseignants qualifi?s et suivi personnalis? pour chaque ?l?ve',
      oc_badge_live: 'EN DIRECT', oc_visual_teacher: 'Enseignant', oc_visual_student: '?l?ve', oc_visual_you: 'Vous',
      oc_visual_chat: 'Chat interactif', oc_chat_1: 'How do you say "hello"?', oc_chat_2: 'I can answer! ??', oc_chat_3: 'Great job! ??',
      oc_visual_progress: 'Votre progr?s', oc_float_interactive: 'Cours interactifs', oc_float_anywhere: 'D?o? vous voulez',
      oc_stat_teachers: 'Enseignants', oc_stat_langs: 'Langues', oc_stat_live: 'Cours interactifs', oc_stat_follow: 'Suivi des ?l?ves',
      oc_stat_live_value: 'Live', oc_stat_follow_value: 'Continu',
      oc_why_eyebrow: 'Pourquoi E-PLUS en ligne ?', oc_why_title: 'Apprenez mieux? <span class="oc-accent">avec plus de flexibilit?</span>',
      oc_why_desc: 'Tout ce qu?il faut pour apprendre une langue depuis chez vous, avec la m?me qualit? et un vrai suivi.',
      oc_feat_1_t: 'Cours en direct interactifs', oc_feat_1_d: 'Pas seulement des enregistrements ? une vraie interaction avec l?enseignant et le groupe.',
      oc_feat_2_t: 'Flexibilit? de temps et lieu', oc_feat_2_d: 'Apprenez d?o? vous voulez, aux horaires qui vous conviennent.',
      oc_feat_3_t: 'Enseignants qualifi?s', oc_feat_3_d: 'Une ?quipe d?enseignants E-PLUS exp?riment?s, avec une m?thode claire et motivante.',
      oc_feat_4_t: 'Suivi continu', oc_feat_4_d: 'Nous vous accompagnons ?tape par ?tape pour garantir votre progression r?elle.',
      oc_feat_5_t: 'Niveaux pour tous les ?ges', oc_feat_5_d: 'Des programmes pour enfants, ados et adultes, du d?butant ? l?avanc?.',
      oc_feat_6_t: 'Support & communication', oc_feat_6_d: 'Notre ?quipe est l? pour vous aider avant et apr?s l?inscription.',
      oc_lang_eyebrow: 'Langues disponibles', oc_lang_title: 'Choisissez la langue qui <span class="oc-accent">vous ouvre des portes</span>',
      oc_lang_desc: 'Trois langues tr?s demand?es, avec des programmes structur?s et un suivi de proximit?.',
      oc_lang_en_name: 'Anglais', oc_lang_en_desc: 'La langue internationale des ?tudes et du travail. Construisez une base solide et parlez avec confiance.', oc_lang_en_count: '4 enseignants',
      oc_lang_fr_name: 'Fran?ais', oc_lang_fr_desc: 'Ma?trisez le fran?ais avec un programme progressif ax? sur la communication.', oc_lang_fr_count: '2 enseignantes',
      oc_lang_es_name: 'Espagnol', oc_lang_es_desc: 'D?couvrez une langue vivante et demand?e, avec une m?thode interactive d?s le d?but.', oc_lang_es_count: '1 enseignante',
      oc_lang_levels: 'Tous niveaux', oc_lang_btn: 'Voir les formules <i class="fa-solid fa-arrow-left"></i>',
      oc_teach_eyebrow: 'Enseignants', oc_teach_title: 'Les enseignants <span class="oc-accent">en ligne</span>',
      oc_teach_desc: 'Une s?lection d?enseignants E-PLUS qui vous accompagnent en direct avec un suivi personnalis?.',
      oc_tab_all: 'Tous', oc_tab_en: 'Anglais', oc_tab_fr: 'Fran?ais', oc_tab_es: 'Espagnol',
      oc_pkg_eyebrow: 'Formules', oc_pkg_title: 'Une formule pour vous? <span class="oc-accent">avec des r?sultats</span>',
      oc_pkg_desc: 'Choisissez le plan adapt? ? votre objectif et d?marrez avec un vrai suivi.',
      oc_billing_monthly: 'Mensuel', oc_billing_quarterly: 'Trimestriel', oc_billing_save: '?conomisez',
      oc_pkg_note: '* Les prix affich?s sont temporaires et peuvent ?tre modifi?s par l?administration. Contactez-nous pour les d?tails finaux.',
      oc_pkg_btn: 'Choisir cette formule',
      oc_how_eyebrow: 'Comment ?a marche', oc_how_title: '4 ?tapes <span class="oc-accent">pour commencer</span>',
      oc_how_desc: 'Un processus simple et rapide pour rejoindre votre premier cours.',
      oc_step_1_t: 'Inscrivez-vous', oc_step_1_d: 'Remplissez le formulaire rapide et choisissez votre langue.',
      oc_step_2_t: 'Choisissez la formule', oc_step_2_d: 'S?lectionnez l?offre qui correspond ? votre objectif.',
      oc_step_3_t: 'Niveau et horaire', oc_step_3_d: 'Nous vous contactons pour d?finir votre niveau et le meilleur horaire.',
      oc_step_4_t: 'Commencez les cours', oc_step_4_d: 'Rejoignez les cours en direct avec interaction et suivi continu.',
      oc_faq_eyebrow: 'FAQ', oc_faq_title: 'Questions <span class="oc-accent">fr?quentes</span>',
      oc_faq_desc: 'Des r?ponses rapides aux questions les plus courantes sur les cours en ligne.',
      oc_faq_more: 'Encore une question ? Contactez-nous directement.',
      oc_faq_1_q: 'Quelle plateforme est utilis?e ?', oc_faq_1_a: 'Nous utilisons des plateformes fiables comme Zoom ou Google Meet selon le groupe. Les d?tails d?acc?s sont envoy?s avant le cours.',
      oc_faq_2_q: 'Comment le niveau est-il d?termin? ?', oc_faq_2_a: 'Apr?s l?inscription, nous vous contactons pour une ?valuation simple afin de vous placer au bon niveau.',
      oc_faq_3_q: 'Peut-on changer de formule ?', oc_faq_3_a: 'Oui, le changement est possible selon les besoins et la disponibilit?. Contactez l?administration pour vous aider.',
      oc_faq_4_q: 'Que faire en cas d?absence ?', oc_faq_4_a: 'Pr?venez-nous ? l?avance si possible. Nous vous guiderons selon la politique du centre et les options disponibles.',
      oc_faq_5_q: 'Comment payer ?', oc_faq_5_a: 'Plusieurs moyens de paiement sont disponibles. Les d?tails vous seront communiqu?s lors de la confirmation.',
      oc_cta_eyebrow: 'Pr?t ? commencer ?', oc_cta_title: 'Votre avenir linguistique commence par <span class="oc-accent">un cours</span>',
      oc_cta_desc: 'Inscrivez-vous maintenant et laissez-nous vous aider ? choisir la bonne formule et le bon niveau.',
      oc_cta_btn: '<i class="fa-solid fa-paper-plane"></i> S?inscrire maintenant',
      oc_cta_whatsapp: '<i class="fa-brands fa-whatsapp"></i> WhatsApp',
      oc_footer_copy: '? 2026 E-PLUS Center. Tous droits r?serv?s.',
      oc_footer_programs: 'Programmes', oc_footer_faq: 'FAQ', oc_footer_contact: 'Contact',
      oc_modal_eyebrow: 'Inscription aux cours en ligne', oc_modal_title: 'R?servez votre place',
      oc_f_name: 'Nom complet *', oc_f_phone: 'T?l?phone *', oc_f_email: 'Email',
      oc_f_lang: 'Langue souhait?e *', oc_f_package: 'Formule *', oc_f_level: 'Niveau', oc_f_notes: 'Remarques',
      oc_f_select: 'Choisir...', oc_f_cancel: 'Annuler', oc_f_submit: '<i class="fa-solid fa-paper-plane"></i> Envoyer',
      oc_f_note: 'Apr?s l?envoi, l??quipe E-PLUS vous contactera pour confirmer les d?tails. Vos donn?es restent priv?es.',
      oc_lvl_beginner: 'D?butant', oc_lvl_intermediate: 'Interm?diaire', oc_lvl_advanced: 'Avanc?', oc_lvl_unsure: 'Je ne sais pas',
      oc_err_name: 'Veuillez entrer votre nom complet.', oc_err_phone: 'Veuillez entrer un num?ro valide.', oc_err_email: 'Email invalide.',
      oc_err_lang: 'Veuillez choisir une langue.', oc_err_pkg: 'Veuillez choisir une formule.',
      oc_success: 'Votre demande a ?t? re?ue ! Nous vous contacterons bient?t pour confirmer.',
      oc_whatsapp_intro: 'Nouvelle demande d?inscription - Cours en ligne (E-PLUS)'
    }
  };

  // =========================
  // STATE
  // =========================
  let currentLang = localStorage.getItem('ep-lang') || OC_CONFIG.defaultLang;
  let currentBilling = 'monthly';
  let lastFocusedEl = null;

  const $ = (s, ctx=document) => ctx.querySelector(s);
  const $$ = (s, ctx=document) => Array.from(ctx.querySelectorAll(s));

  function t(key) {
    const dict = I18N[currentLang] || I18N.ar;
    return (dict && dict[key] != null) ? dict[key] : (I18N.ar[key] || '');
  }

  // =========================
  // THEME
  // =========================
  const LOGO_DARK = 'images/education-plus-center-logo.png';
  const LOGO_LIGHT = 'images/education-plus-center-logo---b.png';

  function applyTheme(mode) {
    const isLight = mode === 'light';
    document.documentElement.classList.toggle('light-mode', isLight);
    const icon = isLight ? '??' : '??';
    const btn = $('#ep-theme-toggle');
    const btnMob = $('#ep-theme-toggle-mob');
    if (btn) btn.textContent = icon;
    if (btnMob) btnMob.textContent = icon;
    const src = isLight ? LOGO_LIGHT : LOGO_DARK;
    const navLogo = $('#nav-logo-img');
    const footerLogo = $('#footer-logo-img');
    if (navLogo) navLogo.src = src;
    if (footerLogo) footerLogo.src = src;
    localStorage.setItem('ep-theme', mode);
  }

  function toggleTheme() {
    const current = document.documentElement.classList.contains('light-mode') ? 'light' : 'dark';
    applyTheme(current === 'light' ? 'dark' : 'light');
  }
  window.toggleTheme = toggleTheme;

  // =========================
  // LANGUAGE
  // =========================
  function setLang(lang) {
    currentLang = I18N[lang] ? lang : 'ar';
    localStorage.setItem('ep-lang', currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    $$('.ep-lang-btn[data-lang]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });

    $$('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val !== '') el.innerHTML = val;
    });

    // placeholders
    const name = $('#f-name');
    const phone = $('#f-phone');
    const email = $('#f-email');
    const notes = $('#f-notes');
    if (name) name.placeholder = currentLang === 'ar' ? '????: ???? ?? ???' : (currentLang === 'fr' ? 'Ex: Ahmed Benali' : 'e.g. Ahmed Benali');
    if (phone) phone.placeholder = currentLang === 'ar' ? '05 XX XX XX XX' : (currentLang === 'fr' ? '05 XX XX XX XX' : '05 XX XX XX XX');
    if (email) email.placeholder = 'name@example.com';
    if (notes) notes.placeholder = currentLang === 'ar' ? '?? ?????? ??????...' : (currentLang === 'fr' ? 'D?tails suppl?mentaires...' : 'Any extra details...');

    // Update select first options label
    $$('#f-language option[value=""], #f-package option[value=""], #f-level option[value=""]').forEach(o => { o.textContent = t('oc_f_select'); });
    // update package options labels
    const pBasic = $('#f-package option[value="basic"]');
    const pPro = $('#f-package option[value="pro"]');
    const pVip = $('#f-package option[value="vip"]');
    if (pBasic) pBasic.textContent = PACKAGES.monthly.basic.name[currentLang];
    if (pPro) pPro.textContent = PACKAGES.monthly.pro.name[currentLang];
    if (pVip) pVip.textContent = PACKAGES.monthly.vip.name[currentLang];
    const l = (id, key) => { const el = $(id); if (el) el.textContent = t(key); };
    l('#f-language option[value="english"]', 'oc_lang_en_name');
    l('#f-language option[value="french"]', 'oc_lang_fr_name');
    l('#f-language option[value="spanish"]', 'oc_lang_es_name');
    l('#f-level option[value="beginner"]', 'oc_lvl_beginner');
    l('#f-level option[value="intermediate"]', 'oc_lvl_intermediate');
    l('#f-level option[value="advanced"]', 'oc_lvl_advanced');
    l('#f-level option[value="not_sure"]', 'oc_lvl_unsure');

    renderPackages();
    renderTeachers(getActiveTeacherFilter());
    updateBillingUI();
  }
  window.setLang = setLang;

  // =========================
  // NAV / MOBILE
  // =========================
  function initNav() {
    const hamburger = $('#ep-hamburger');
    const menu = $('#ep-mobile-menu');
    hamburger?.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      menu?.classList.toggle('open');
    });
    // close when clicking outside
    document.addEventListener('click', (e) => {
      if (!menu || !hamburger) return;
      if (!menu.classList.contains('open')) return;
      if (menu.contains(e.target) || hamburger.contains(e.target)) return;
      menu.classList.remove('open');
      hamburger.classList.remove('open');
    });
    // scrolled
    const nav = $('#ep-navbar');
    const onScroll = () => { if (nav) nav.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // smooth anchor scrolling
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
  function closeMobileMenu() {
    $('#ep-mobile-menu')?.classList.remove('open');
    $('#ep-hamburger')?.classList.remove('open');
  }
  window.closeMobileMenu = closeMobileMenu;

  // =========================
  // TEACHERS
  // =========================
  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2);
    return (parts[0][0] || '') + (parts[1][0] || '');
  }

  function getActiveTeacherFilter() {
    const active = $('.oc-tab.active');
    return active ? active.dataset.teacherTab : 'all';
  }

  function renderTeachers(filter = 'all') {
    const grid = $('#oc-teachers-grid');
    if (!grid) return;
    const items = filter === 'all' ? TEACHERS : TEACHERS.filter(tch => tch.lang === filter);
    grid.innerHTML = items.map(tch => {
      const langMeta = LANG_LABEL[tch.lang];
      const initials = getInitials(tch.name);
      const role = tch.role[currentLang] || tch.role.ar;
      const langLabel = langMeta[currentLang] || langMeta.ar;
      return `
        <article class="oc-teacher-card" data-lang="${tch.lang}">
          <div class="oc-teacher-avatar">
            <div class="oc-teacher-avatar-inner" aria-hidden="true">
              <span class="oc-initials">${initials}</span>
            </div>
          </div>
          <span class="oc-teacher-lang lang-${tch.lang}">${langMeta.flag} ${langLabel}</span>
          <h3>${tch.name}</h3>
          <p class="oc-teacher-role">${role}</p>
        </article>`;
    }).join('');
  }

  function initTeacherTabs() {
    $$('.oc-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.oc-tab').forEach(b => { b.classList.toggle('active', b === tab); b.setAttribute('aria-selected', b === tab ? 'true' : 'false'); });
        renderTeachers(tab.dataset.teacherTab || 'all');
      });
    });
  }

  // =========================
  // PACKAGES
  // =========================
  function renderPackages() {
    const grid = $('#packages-grid');
    if (!grid) return;
    const data = PACKAGES[currentBilling];
    const order = ['basic', 'pro', 'vip'];
    grid.innerHTML = order.map(id => {
      const p = data[id];
      const featured = p.featured ? 'featured' : '';
      const badge = p.featured && p.badge ? `<div class="oc-pkg-badge">${p.badge[currentLang]}</div>` : '';
      const features = (p.features[currentLang] || p.features.ar).map(f => `<li><i class="fa-solid fa-circle-check"></i><span>${f}</span></li>`).join('');
      const btnLabel = t('oc_pkg_btn');
      return `
        <article class="oc-pkg-card ${featured}" data-package="${p.id}">
          ${badge}
          <div class="oc-pkg-icon"><i class="fa-solid ${p.icon}"></i></div>
          <h3 class="oc-pkg-name">${p.name[currentLang]}</h3>
          <p class="oc-pkg-for">${p.desc[currentLang]}</p>
          <div class="oc-pkg-price-wrap">
            <div class="oc-pkg-price" data-price="${p.id}">
              <span class="oc-price-value">${p.price}</span>
            </div>
            <span class="oc-pkg-period">${p.period[currentLang]}</span>
          </div>
          <ul class="oc-pkg-features">${features}</ul>
          <button class="oc-pkg-btn" type="button" data-choose-package="${p.id}">${btnLabel}</button>
        </article>`;
    }).join('');

    // bind buttons
    $$('[data-choose-package]').forEach(btn => {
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
    const toggle = () => {
      currentBilling = currentBilling === 'monthly' ? 'quarterly' : 'monthly';
      updateBillingUI();
      animatePackagePrices();
    };
    sw.addEventListener('click', toggle);
    sw.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  }

  function animatePackagePrices() {
    const grid = $('#packages-grid');
    if (!grid) { renderPackages(); return; }
    grid.style.opacity = '0.35';
    grid.style.transform = 'translateY(6px)';
    grid.style.transition = 'opacity .2s ease, transform .2s ease';
    setTimeout(() => {
      renderPackages();
      grid.style.opacity = '1';
      grid.style.transform = 'translateY(0)';
    }, 180);
  }

  // =========================
  // MODAL & FORM
  // =========================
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

  function initModal() {
    $('#modal-close')?.addEventListener('click', closeModal);
    $('#modal-cancel')?.addEventListener('click', closeModal);
    $('#modal-backdrop')?.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('#register-modal')?.classList.contains('open')) closeModal();
      trapFocus(e);
    });
    // CTA button opens modal
    $('#cta-register-btn')?.addEventListener('click', (e) => { e.preventDefault(); openModal(); });
  }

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

  function showError(id, msg) {
    const el = document.querySelector(`[data-error-for="${id}"]`);
    const input = document.getElementById(id);
    if (el) el.textContent = msg || '';
    if (input) input.classList.toggle('error', !!msg);
  }
  function clearErrors() { $$('.oc-error').forEach(e => e.textContent = ''); $$('.oc-input').forEach(i => i.classList.remove('error')); }
  function clearFeedback() { const fb = $('#form-feedback'); if (fb) { fb.className = 'oc-form-feedback'; fb.textContent = ''; } }
  function showFeedback(type, msg) { const fb = $('#form-feedback'); if (fb) { fb.className = 'oc-form-feedback show ' + type; fb.textContent = msg; } }

  function validateForm(data) {
    let ok = true;
    if (!data.name || data.name.trim().length < 3) { showError('f-name', t('oc_err_name')); ok = false; } else showError('f-name','');
    const phone = (data.phone || '').replace(/\s+/g, '');
    if (!/^[0-9+]{8,15}$/.test(phone)) { showError('f-phone', t('oc_err_phone')); ok = false; } else showError('f-phone','');
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { showError('f-email', t('oc_err_email')); ok = false; } else showError('f-email','');
    if (!data.language) { showError('f-language', t('oc_err_lang')); ok = false; } else showError('f-language','');
    if (!data.package) { showError('f-package', t('oc_err_pkg')); ok = false; } else showError('f-package','');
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
    const pkgName = (PACKAGES[currentBilling][data.package]?.name[currentLang]) || data.package;
    const langName = (LANG_LABEL[data.language]?.[currentLang]) || data.language;
    const levelLabel = {
      beginner: t('oc_lvl_beginner'), intermediate: t('oc_lvl_intermediate'),
      advanced: t('oc_lvl_advanced'), not_sure: t('oc_lvl_unsure'), '': '-'
    }[data.level] || data.level || '-';
    const period = currentBilling === 'quarterly' ? (currentLang==='ar'?'????':currentLang==='fr'?'Trimestriel':'Quarterly') : (currentLang==='ar'?'????':currentLang==='fr'?'Mensuel':'Monthly');
    const lines = [
      t('oc_whatsapp_intro'),
      '--------------------------',
      (currentLang==='ar'?'?????: ':'Name: ') + data.name,
      (currentLang==='ar'?'??????: ':'Phone: ') + data.phone,
      (currentLang==='ar'?'??????: ':'Email: ') + (data.email || '-'),
      (currentLang==='ar'?'?????: ':'Language: ') + langName,
      (currentLang==='ar'?'??????: ':'Package: ') + pkgName + ' (' + period + ')',
      (currentLang==='ar'?'???????: ':'Level: ') + levelLabel,
      (currentLang==='ar'?'???????: ':'Notes: ') + (data.notes || '-')
    ];
    return lines.join('\n');
  }

  async function submitRegistration(data) {
    // TODO: ???? ??????? ??????? ??? (Google Sheets / Firebase / API)
    // ???? ???????:
    // await fetch('YOUR_ENDPOINT', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) });

    // ??????: ??? ?????? ?????? ????? (?? ???? ???? ???? ???-???)
    const msg = buildWhatsAppMessage(data);
    const url = 'https://wa.me/' + OC_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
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
        showFeedback('error', currentLang === 'ar' ? '??? ??? ????? ???????. ???? ??? ????.' : (currentLang === 'fr' ? "Erreur lors de l'envoi. R?essayez." : 'Something went wrong. Please try again.'));
      } finally {
        if (btn) { btn.disabled = false; btn.style.opacity = ''; }
      }
    });

    // live clear errors
    ['f-name','f-phone','f-email','f-language','f-package'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => showError(id,''));
      el.addEventListener('change', () => showError(id,''));
    });
  }

  // =========================
  // FAQ
  // =========================
  function initFaq() {
    $$('.oc-acc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.oc-acc-item');
        const panel = item?.querySelector('.oc-acc-panel');
        const isOpen = btn.getAttribute('aria-expanded') === 'true';

        // close others
        $$('.oc-acc-btn').forEach(other => {
          if (other === btn) return;
          other.setAttribute('aria-expanded', 'false');
          const p = other.closest('.oc-acc-item')?.querySelector('.oc-acc-panel');
          const it = other.closest('.oc-acc-item');
          if (p) p.style.maxHeight = '0px';
          if (it) it.classList.remove('active');
        });

        btn.setAttribute('aria-expanded', String(!isOpen));
        if (panel) panel.style.maxHeight = !isOpen ? (panel.scrollHeight + 'px') : '0px';
        if (item) item.classList.toggle('active', !isOpen);
      });
    });
  }

  // =========================
  // REVEAL / ANIMATIONS
  // =========================
  function prefersReduced() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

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
    els.forEach(el => io.observe(el));
  }

  // =========================
  // COUNTERS
  // =========================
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
        if (p < 1) requestAnimationFrame(step); else el.textContent = String(target);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) { counters.forEach(run); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); } });
    }, { threshold: 0.5 });
    counters.forEach(c => io.observe(c));
  }

  // =========================
  // PARTICLES (lightweight, like main site)
  // =========================
  function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let W=0, H=0, dots=[], raf=null, last=0;
    const COUNT = window.innerWidth < 768 ? 26 : 46;
    function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    function spawn(){ dots=[]; for(let i=0;i<COUNT;i++){ dots.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*1.8,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,a:Math.random()*.35+.05}); } }
    function draw(ts){
      raf = requestAnimationFrame(draw);
      if (ts-last < 33) return; last = ts;
      ctx.clearRect(0,0,W,H);
      dots.forEach(d=>{
        d.x+=d.vx; d.y+=d.vy;
        if(d.x<0)d.x=W; if(d.x>W)d.x=0; if(d.y<0)d.y=H; if(d.y>H)d.y=0;
        ctx.beginPath(); ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
        ctx.fillStyle = `rgba(200,168,75,${d.a})`; ctx.fill();
      });
    }
    resize(); spawn(); raf = requestAnimationFrame(draw);
    let tmr; window.addEventListener('resize', ()=>{ clearTimeout(tmr); tmr=setTimeout(()=>{resize(); spawn();},200); }, {passive:true});
    document.addEventListener('visibilitychange', ()=>{ if(document.hidden){ cancelAnimationFrame(raf); raf=null; } else if(!raf){ raf=requestAnimationFrame(draw);} });
  }

  // =========================
  // MISC
  // =========================
  function initWhatsAppLink() {
    const a = $('#cta-whatsapp');
    if (a) a.href = 'https://wa.me/' + OC_CONFIG.whatsappNumber;
  }

  function initLangButtons() {
    $$('.ep-lang-btn[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.dataset.lang));
    });
  }

  function initThemeButtons() {
    $('#ep-theme-toggle')?.addEventListener('click', toggleTheme);
    // mobile has inline onclick as well but we ensure it works
  }

  function initLangCardButtons() {
    $$('[data-lang-select]').forEach(a => {
      a.addEventListener('click', () => {
        const lang = a.dataset.langSelect;
        const sel = $('#f-language');
        if (sel && lang) sel.value = lang;
      });
    });
  }

  function init() {
    // restore theme before paint flicker
    const savedTheme = localStorage.getItem('ep-theme') || 'dark';
    applyTheme(savedTheme);

    initNav();
    initLangButtons();
    initThemeButtons();
    initBilling();
    initTeacherTabs();
    initModal();
    initForm();
    initFaq();
    initReveal();
    initCounters();
    initParticles();
    initWhatsAppLink();
    initLangCardButtons();

    // apply language (renders packages/teachers too)
    setLang(localStorage.getItem('ep-lang') || OC_CONFIG.defaultLang);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

})();
