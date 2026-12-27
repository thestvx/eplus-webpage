/* online-courses.js — E-PLUS Online Courses (صفحة مستقلة) */
(() => {
  'use strict';

  /* ════════════════════════════════════════════════════════════
     CONFIG — عدّل هذه القيم من هنا فقط
     ════════════════════════════════════════════════════════════ */
  const OC_CONFIG = {
    // رقم واتساب المركز (نفس رقم صفحة التواصل في الموقع الرئيسي)
    whatsappNumber: '213474431676',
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
        price: '4,000 دج',
        period: { ar: 'شهرياً', en: 'per month', fr: 'par mois' },
        name: { ar: 'الباقة الأساسية', en: 'STANDARD', fr: 'STANDARD' },
        desc: { ar: 'بداية ممتازة لبناء الأساس', en: 'A great start to build your foundation', fr: 'Un excellent départ pour bâtir les bases' },
        features: {
          ar: ['حصتان أسبوعياً (8 حصص شهرياً)', 'أفواج مصغرة: 8 طلبة لكل فوج', 'تطوير مهارات التواصل والمحادثة', 'محتوى تعليمي غني ومتنوع', 'تقييمات وشهادة إتمام المستوى'],
          en: ['2 sessions per week (8 per month)', 'Small groups: 8 students per group', 'Communication & conversation skills', 'Rich, varied learning content', 'Assessments & level completion certificate'],
          fr: ['2 séances par semaine (8 par mois)', 'Petits groupes : 8 étudiants', 'Compétences de communication et conversation', 'Contenu riche et varié', 'Évaluations et certificat de niveau']
        }
      },
      pro: {
        id: 'pro', icon: 'fa-star', featured: true,
        badge: { ar: 'الموصى بها', en: 'Recommended', fr: 'Recommandé' },
        price: '7,000 دج',
        period: { ar: 'للمستوى', en: 'per level', fr: 'par niveau' },
        name: { ar: 'الباقة المميزة', en: 'PREMIUM', fr: 'PREMIUM' },
        desc: { ar: 'التوازن المثالي بين القيمة والنتائج', en: 'The perfect balance of value and results', fr: 'Le meilleur équilibre entre prix et résultats' },
        features: {
          ar: ['جميع مزايا STANDARD وأكثر', '16 حصة لكل مستوى', 'برنامج مكثف لتسريع التعلم', 'ورشات لتعزيز الطلاقة والثقة', 'متابعة شخصية وموارد تعليمية حصرية'],
          en: ['All STANDARD benefits and more', '16 sessions per level', 'Intensive program to accelerate learning', 'Fluency & confidence workshops', 'Personal follow-up & exclusive resources'],
          fr: ['Tous les avantages STANDARD et plus', '16 séances par niveau', 'Programme intensif pour accélérer', 'Ateliers fluidité et confiance', 'Suivi personnel et ressources exclusives']
        }
      },
      vip: {
        id: 'vip', icon: 'fa-crown', featured: false,
        price: '2500 دج',
        period: { ar: 'للحصة', en: 'per session', fr: 'par séance' },
        name: { ar: 'الباقة الفردية VIP', en: 'VIP', fr: 'VIP' },
        desc: { ar: 'أقصى متابعة ومرونة', en: 'Maximum follow-up and flexibility', fr: 'Suivi maximal et flexibilité' },
        features: {
          ar: ['أستاذ خاص (One-to-One)', 'برنامج مصمم خصيصاً لأهدافك', 'مرونة في اختيار مواعيد الحصص', 'تجربة تعليمية مخصصة بالكامل', 'متابعة شخصية ودعم مستمر'],
          en: ['Private teacher (One-to-One)', 'Program designed for your goals', 'Flexible session scheduling', 'Fully personalized learning experience', 'Personal follow-up & continuous support'],
          fr: ['Professeur privé (One-to-One)', 'Programme conçu pour vos objectifs', 'Horaires flexibles', 'Expérience entièrement personnalisée', 'Suivi personnel et soutien continu']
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
        badge: { ar: 'الموصى بها', en: 'Recommended', fr: 'Recommandé' },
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
  /* TODO مؤقت: الصور والإنجازات عشوائية للتجربة — تُستبدل بصور وإنجازات الأساتذة الحقيقية */
  const TEACHERS = [
    { name: 'زلومة أحمد', lang: 'english', photo: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27750%27%20viewBox%3D%270%200%20600%20750%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230a1f6e%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%231333d1%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%27600%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27170%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.08%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27132%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.10%29%27/%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%2714%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%27190%27%20y%3D%27215%27%20width%3D%27220%27%20height%3D%27150%27%20rx%3D%2710%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27260%27%20x2%3D%27375%27%20y2%3D%27260%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27300%27%20x2%3D%27335%27%20y2%3D%27300%27/%3E%3Cline%20x1%3D%27255%27%20y1%3D%27365%27%20x2%3D%27230%27%20y2%3D%27425%27/%3E%3Cline%20x1%3D%27345%27%20y1%3D%27365%27%20x2%3D%27370%27%20y2%3D%27425%27/%3E%3C/g%3E%3Cg%20fill%3D%27%23ffffff%27%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27478%27%20r%3D%2734%27/%3E%3Cpath%20d%3D%27M228%20585c8-46%2038-68%2072-68s64%2022%2072%2068z%27/%3E%3C/g%3E%3Cpath%20d%3D%27M252%20448l48-22%2048%2022-48%2022z%27%20fill%3D%27%23e2c46a%27/%3E%3Cline%20x1%3D%27348%27%20y1%3D%27448%27%20x2%3D%27348%27%20y2%3D%27482%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%277%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E',
      role: { ar: 'أستاذ اللغة الإنجليزية', en: 'English Teacher', fr: "Professeur d'anglais" },
      bio: { ar: ['ماستر في اللغة الإنجليزية — جامعة الجزائر', 'يدرّس حالياً في E-PLUS منذ 2019', 'متخصص في تحضير IELTS والمحادثة'],
             en: ['Master in English — University of Algiers', 'Teaching at E-PLUS since 2019', 'Specialist in IELTS prep & conversation'],
             fr: ['Master en anglais — Université d\'Alger', 'Enseigne à E-PLUS depuis 2019', 'Spécialiste IELTS et conversation'] } },
    { name: 'كرام الصادق', lang: 'english', photo: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27750%27%20viewBox%3D%270%200%20600%20750%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230a1f6e%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%231333d1%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%27600%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27170%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.08%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27132%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.10%29%27/%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%2714%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%27190%27%20y%3D%27215%27%20width%3D%27220%27%20height%3D%27150%27%20rx%3D%2710%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27260%27%20x2%3D%27375%27%20y2%3D%27260%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27300%27%20x2%3D%27335%27%20y2%3D%27300%27/%3E%3Cline%20x1%3D%27255%27%20y1%3D%27365%27%20x2%3D%27230%27%20y2%3D%27425%27/%3E%3Cline%20x1%3D%27345%27%20y1%3D%27365%27%20x2%3D%27370%27%20y2%3D%27425%27/%3E%3C/g%3E%3Cg%20fill%3D%27%23ffffff%27%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27478%27%20r%3D%2734%27/%3E%3Cpath%20d%3D%27M228%20585c8-46%2038-68%2072-68s64%2022%2072%2068z%27/%3E%3C/g%3E%3Cpath%20d%3D%27M252%20448l48-22%2048%2022-48%2022z%27%20fill%3D%27%23e2c46a%27/%3E%3Cline%20x1%3D%27348%27%20y1%3D%27448%27%20x2%3D%27348%27%20y2%3D%27482%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%277%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E',
      role: { ar: 'أستاذ اللغة الإنجليزية', en: 'English Teacher', fr: "Professeur d'anglais" },
      bio: { ar: ['ليسانس أدب إنجليزي — جامعة وهران', 'خبرة 8 سنوات في التعليم الحضوري والأونلاين', 'يركّز على القواعد والنطق الصحيح'],
             en: ['BA in English Literature — University of Oran', '8 years teaching in-person and online', 'Focus on grammar & pronunciation'],
             fr: ['Licence de littérature anglaise — Université d\'Oran', '8 ans d\'enseignement en présentiel et en ligne', 'Grammaire et prononciation'] } },
    { name: 'بادة محمد العربي', lang: 'english', photo: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27750%27%20viewBox%3D%270%200%20600%20750%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230a1f6e%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%231333d1%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%27600%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27170%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.08%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27132%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.10%29%27/%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%2714%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%27190%27%20y%3D%27215%27%20width%3D%27220%27%20height%3D%27150%27%20rx%3D%2710%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27260%27%20x2%3D%27375%27%20y2%3D%27260%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27300%27%20x2%3D%27335%27%20y2%3D%27300%27/%3E%3Cline%20x1%3D%27255%27%20y1%3D%27365%27%20x2%3D%27230%27%20y2%3D%27425%27/%3E%3Cline%20x1%3D%27345%27%20y1%3D%27365%27%20x2%3D%27370%27%20y2%3D%27425%27/%3E%3C/g%3E%3Cg%20fill%3D%27%23ffffff%27%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27478%27%20r%3D%2734%27/%3E%3Cpath%20d%3D%27M228%20585c8-46%2038-68%2072-68s64%2022%2072%2068z%27/%3E%3C/g%3E%3Cpath%20d%3D%27M252%20448l48-22%2048%2022-48%2022z%27%20fill%3D%27%23e2c46a%27/%3E%3Cline%20x1%3D%27348%27%20y1%3D%27448%27%20x2%3D%27348%27%20y2%3D%27482%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%277%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E',
      role: { ar: 'أستاذ اللغة الإنجليزية', en: 'English Teacher', fr: "Professeur d'anglais" },
      bio: { ar: ['ماستر ترجمة إنجليزي/عربي — جامعة قسنطينة', 'يدرّس في E-PLUS منذ 2021', 'حصص تفاعلية للمبتدئين والمتوسطين'],
             en: ['Master in EN/AR Translation — University of Constantine', 'Teaching at E-PLUS since 2021', 'Interactive classes for beginners & intermediate'],
             fr: ['Master en traduction EN/AR — Université de Constantine', 'Enseigne à E-PLUS depuis 2021', 'Cours interactifs débutants et intermédiaires'] } },
    { name: 'رويسي نور', lang: 'english', photo: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27750%27%20viewBox%3D%270%200%20600%20750%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230a1f6e%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%231333d1%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%27600%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27170%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.08%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27132%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.10%29%27/%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%2714%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%27190%27%20y%3D%27215%27%20width%3D%27220%27%20height%3D%27150%27%20rx%3D%2710%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27260%27%20x2%3D%27375%27%20y2%3D%27260%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27300%27%20x2%3D%27335%27%20y2%3D%27300%27/%3E%3Cline%20x1%3D%27255%27%20y1%3D%27365%27%20x2%3D%27230%27%20y2%3D%27425%27/%3E%3Cline%20x1%3D%27345%27%20y1%3D%27365%27%20x2%3D%27370%27%20y2%3D%27425%27/%3E%3C/g%3E%3Cg%20fill%3D%27%23ffffff%27%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27478%27%20r%3D%2734%27/%3E%3Cpath%20d%3D%27M228%20585c8-46%2038-68%2072-68s64%2022%2072%2068z%27/%3E%3C/g%3E%3Cpath%20d%3D%27M252%20448l48-22%2048%2022-48%2022z%27%20fill%3D%27%23e2c46a%27/%3E%3Cline%20x1%3D%27348%27%20y1%3D%27448%27%20x2%3D%27348%27%20y2%3D%27482%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%277%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E',
      role: { ar: 'أستاذة اللغة الإنجليزية', en: 'English Teacher', fr: "Professeure d'anglais" },
      bio: { ar: ['ماستر لسانيات تطبيقية — جامعة البليدة', 'يدرّس الأطفال واليافعين منذ 2020', 'أسلوب مرح يعتمد الأنشطة والألعاب اللغوية'],
             en: ['Master in Applied Linguistics — University of Blida', 'Teaching kids & teens since 2020', 'Fun activity-based approach'],
             fr: ['Master en linguistique appliquée — Université de Blida', 'Enseigne aux enfants et adolescents depuis 2020', 'Approche ludique et interactive'] } },
    { name: 'حميدي بلقيس', lang: 'french', photo: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27750%27%20viewBox%3D%270%200%20600%20750%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230a1f6e%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%231333d1%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%27600%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27170%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.08%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27132%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.10%29%27/%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%2714%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%27190%27%20y%3D%27215%27%20width%3D%27220%27%20height%3D%27150%27%20rx%3D%2710%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27260%27%20x2%3D%27375%27%20y2%3D%27260%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27300%27%20x2%3D%27335%27%20y2%3D%27300%27/%3E%3Cline%20x1%3D%27255%27%20y1%3D%27365%27%20x2%3D%27230%27%20y2%3D%27425%27/%3E%3Cline%20x1%3D%27345%27%20y1%3D%27365%27%20x2%3D%27370%27%20y2%3D%27425%27/%3E%3C/g%3E%3Cg%20fill%3D%27%23ffffff%27%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27478%27%20r%3D%2734%27/%3E%3Cpath%20d%3D%27M228%20585c8-46%2038-68%2072-68s64%2022%2072%2068z%27/%3E%3C/g%3E%3Cpath%20d%3D%27M252%20448l48-22%2048%2022-48%2022z%27%20fill%3D%27%23e2c46a%27/%3E%3Cline%20x1%3D%27348%27%20y1%3D%27448%27%20x2%3D%27348%27%20y2%3D%27482%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%277%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E',
      role: { ar: 'أستاذة اللغة الفرنسية', en: 'French Teacher', fr: 'Professeure de français' },
      bio: { ar: ['ماستر لغة فرنسية — جامعة الجزائر 2', 'محضّرة معتمدة لامتحانات DELF/DALF', 'يدرّس في E-PLUS منذ 2018'],
             en: ['Master in French — University of Algiers 2', 'Certified DELF/DALF exam trainer', 'Teaching at E-PLUS since 2018'],
             fr: ['Master de français — Université d\'Alger 2', 'Formatrice certifiée DELF/DALF', 'Enseigne à E-PLUS depuis 2018'] } },
    { name: 'حاصي أميرة', lang: 'french', photo: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27750%27%20viewBox%3D%270%200%20600%20750%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230a1f6e%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%231333d1%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%27600%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27170%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.08%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27132%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.10%29%27/%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%2714%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%27190%27%20y%3D%27215%27%20width%3D%27220%27%20height%3D%27150%27%20rx%3D%2710%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27260%27%20x2%3D%27375%27%20y2%3D%27260%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27300%27%20x2%3D%27335%27%20y2%3D%27300%27/%3E%3Cline%20x1%3D%27255%27%20y1%3D%27365%27%20x2%3D%27230%27%20y2%3D%27425%27/%3E%3Cline%20x1%3D%27345%27%20y1%3D%27365%27%20x2%3D%27370%27%20y2%3D%27425%27/%3E%3C/g%3E%3Cg%20fill%3D%27%23ffffff%27%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27478%27%20r%3D%2734%27/%3E%3Cpath%20d%3D%27M228%20585c8-46%2038-68%2072-68s64%2022%2072%2068z%27/%3E%3C/g%3E%3Cpath%20d%3D%27M252%20448l48-22%2048%2022-48%2022z%27%20fill%3D%27%23e2c46a%27/%3E%3Cline%20x1%3D%27348%27%20y1%3D%27448%27%20x2%3D%27348%27%20y2%3D%27482%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%277%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E',
      role: { ar: 'أستاذة اللغة الفرنسية', en: 'French Teacher', fr: 'Professeure de français' },
      bio: { ar: ['ليسانس فرنسية — جامعة تلمسان', 'خبرة 6 سنوات مع تلاميذ المتوسط والثانوي', 'تقوية في التعبير الشفهي والكتابي'],
             en: ['BA in French — University of Tlemcen', '6 years with middle & high school students', 'Speaking & writing reinforcement'],
             fr: ['Licence de français — Université de Tlemcen', '6 ans avec collégiens et lycéens', 'Renforcement oral et écrit'] } },
    { name: 'كرام وجدان', lang: 'spanish', photo: 'data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27600%27%20height%3D%27750%27%20viewBox%3D%270%200%20600%20750%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27g%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%271%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230a1f6e%27/%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%231333d1%27/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20width%3D%27600%27%20height%3D%27750%27%20fill%3D%27url%28%23g%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27170%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.08%29%27/%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27330%27%20r%3D%27132%27%20fill%3D%27rgba%28255%2C255%2C255%2C0.10%29%27/%3E%3Cg%20fill%3D%27none%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%2714%27%20stroke-linecap%3D%27round%27%20stroke-linejoin%3D%27round%27%3E%3Crect%20x%3D%27190%27%20y%3D%27215%27%20width%3D%27220%27%20height%3D%27150%27%20rx%3D%2710%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27260%27%20x2%3D%27375%27%20y2%3D%27260%27/%3E%3Cline%20x1%3D%27225%27%20y1%3D%27300%27%20x2%3D%27335%27%20y2%3D%27300%27/%3E%3Cline%20x1%3D%27255%27%20y1%3D%27365%27%20x2%3D%27230%27%20y2%3D%27425%27/%3E%3Cline%20x1%3D%27345%27%20y1%3D%27365%27%20x2%3D%27370%27%20y2%3D%27425%27/%3E%3C/g%3E%3Cg%20fill%3D%27%23ffffff%27%3E%3Ccircle%20cx%3D%27300%27%20cy%3D%27478%27%20r%3D%2734%27/%3E%3Cpath%20d%3D%27M228%20585c8-46%2038-68%2072-68s64%2022%2072%2068z%27/%3E%3C/g%3E%3Cpath%20d%3D%27M252%20448l48-22%2048%2022-48%2022z%27%20fill%3D%27%23e2c46a%27/%3E%3Cline%20x1%3D%27348%27%20y1%3D%27448%27%20x2%3D%27348%27%20y2%3D%27482%27%20stroke%3D%27%23e2c46a%27%20stroke-width%3D%277%27%20stroke-linecap%3D%27round%27/%3E%3C/svg%3E',
      role: { ar: 'أستاذة اللغة الإسبانية', en: 'Spanish Teacher', fr: "Professeure d'espagnol" },
      bio: { ar: ['ماستر لغة إسبانية — جامعة الجزائر', 'شهادة DELE مستوى C1', 'يدرّس في E-PLUS منذ 2022'],
             en: ['Master in Spanish — University of Algiers', 'DELE C1 certificate', 'Teaching at E-PLUS since 2022'],
             fr: ['Master d\'espagnol — Université d\'Alger', 'Certificat DELE niveau C1', 'Enseigne à E-PLUS depuis 2022'] } }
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
      oc_hero_title_pre: 'تعلّم', oc_hero_title_post: 'من بيتك…', oc_hero_title_2: 'مع نخبة من الأساتذة', oc_flip_hint: 'اضغط لعرض الإنجازات', oc_flip_back: 'اضغط للعودة', oc_bio_title: 'إنجازات ومسار',
      oc_hero_sub: 'حصص مباشرة تفاعلية ومتابعة مستمرة تساعدك على التقدّم بثقة في الإنجليزية أو الفرنسية أو الإسبانية، من أي مكان كنت.',
      oc_hero_cta_primary: 'اشترك الآن', oc_hero_cta_secondary: 'تعرّف على الباقات',
      oc_pt_btn: 'اختبر مستواك', oc_pt_btn_ready: 'نتيجتك جاهزة', oc_pt_btn_level: 'مستواك:',
      oc_pt_eyebrow: 'اختبار تحديد المستوى', oc_pt_title: 'قياس دقيق لمستواك اللغوي',
      oc_pt_intro: 'اختبار اجتياز المستويات: تبدأ من A1 وتصعد مستوى بعد مستوى حتى B2، وتجتاز كل مستوى بـ8 إجابات صحيحة أو أكثر من 10 أسئلة.',
      oc_pt_questions: 'أسئلة لكل مستوى', oc_pt_time: '30–45 ثانية لكل سؤال', oc_pt_choose: 'اختر اللغة التي تريد اختبارها:',
      oc_pt_gate_note: 'نتيجتك تظهر لك فور انتهاء الاختبار، وتصل إلى فريقنا ليقترح عليك الباقة المناسبة.', oc_pt_strict: 'بروتوكول صارم: مغادرة شاشة الموقع أو تصوير الشاشة أثناء الاختبار يُغلق الاختبار فوراً ويعيده من البداية.', oc_pt_violation: 'تم إغلاق الاختبار لمخالفة البروتوكول (مغادرة الشاشة أو محاولة تصويرها). ابدأ من جديد.',
      oc_pt_question: 'السؤال', oc_pt_next: 'التالي', oc_pt_finish: 'إنهاء الاختبار',
      oc_pt_listen: 'استمع إلى المقطع', oc_pt_skill_grammar: 'قواعد', oc_pt_skill_vocab: 'مفردات',
      oc_pt_skill_reading: 'قراءة', oc_pt_skill_listening: 'استماع',
      oc_pt_locked_title: 'نتيجتك جاهزة ومحفوظة',
      oc_pt_locked_text: 'أكملت الاختبار بنجاح. سجّل الآن وستظهر نتيجتك فوراً، وسنضعك في الفوج المناسب لمستواك.',
      oc_pt_register_reveal: 'سجّل واعرض نتيجتي', oc_pt_retake: 'إعادة الاختبار', oc_pt_retake_title: 'هل أنت متأكد؟', oc_pt_retake_note: 'ملاحظة: سيبدأ الاختبار من أول وجديد، ولن يُحفظ اختبارك السابق.', oc_pt_retake_yes: 'نعم، إعادة الاختبار', oc_pt_retake_no: 'إلغاء',
      oc_pt_your_level: 'مستواك', oc_pt_banner: 'نتيجة اختبار تحديد المستوى محفوظة، وستظهر لك فور إرسال التسجيل.',
      oc_pt_level_a1: 'مبتدئ — تبدأ من الأساسيات وتبني أولى جملك بثقة.',
      oc_pt_level_a2: 'أساسي — تتواصل في المواقف اليومية البسيطة.',
      oc_pt_level_a2plus: 'ما قبل المتوسط — تتواصل بثقة أكبر في المواقف اليومية.',
      oc_pt_level_b1: 'متوسط — تتعامل مع معظم مواقف السفر والعمل اليومية.',
      oc_pt_level_b1plus: 'متوسط متقدم — تتعامل بطلاقة أكبر مع مواقف السفر والعمل.',
      oc_pt_level_b2: 'فوق المتوسط — تناقش وتعبّر عن رأيك بطلاقة جيدة.',
      oc_pt_level_c1: 'متقدّم — تستخدم اللغة بمرونة في الدراسة والعمل.',
      oc_pt_level_c2: 'إتقان — مستوى قريب من الناطق الأصلي.',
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
      oc_how_eyebrow: 'كيف تعمل الدروس؟', oc_how_title: '5 خطوات <span class="oc-accent">للبدء</span>',
      oc_how_desc: 'عملية بسيطة وسريعة توصلك إلى حصتك الأولى بسلاسة.',
      oc_step_1_t: 'سجّل', oc_step_1_d: 'املأ نموذج التسجيل السريع واختر اللغة التي تريدها.',
      oc_step_2_t: 'اختر الباقة', oc_step_2_d: 'اختر الباقة المناسبة لهدفك ووقتك.',
      oc_step_3_t: 'حدّد المستوى والموعد', oc_step_3_d: 'نتواصل معك لتحديد مستواك والموعد الأنسب لك.',
      oc_step_4_t: 'ادفع', oc_step_4_d: 'أكّد اشتراكك بدفع قيمة الباقة بالطريقة الأنسب لك.', oc_step_5_t: 'ابدأ الحصص', oc_step_5_d: 'انضم إلى الحصص المباشرة وتعلّم بتفاعل ومتابعة مستمرة.',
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
      oc_f_name: 'الاسم الكامل *', oc_f_firstname: 'الاسم *', oc_f_lastname: 'اللقب *', oc_f_phone: 'رقم الهاتف *', oc_f_email: 'البريد الإلكتروني',
      oc_f_lang: 'اللغة المطلوبة *', oc_f_package: 'الباقة *', oc_f_level: 'المستوى', oc_f_notes: 'ملاحظات',
      oc_f_select: 'اختر…', oc_f_cancel: 'إلغاء', oc_f_submit: 'إرسال التسجيل',
      oc_f_note: 'بعد الإرسال سيتواصل معك فريق E-PLUS لتأكيد التفاصيل. بياناتك تبقى خاصة.',
      oc_ph_name: 'مثال: أحمد بن علي', oc_ph_notes: 'أي تفاصيل إضافية…',
      oc_lvl_beginner: 'مبتدئ', oc_lvl_intermediate: 'متوسط', oc_lvl_advanced: 'متقدّم', oc_lvl_unsure: 'لست متأكداً',
      oc_err_name: 'يرجى إدخال الاسم الكامل.', oc_err_phone: 'يرجى إدخال رقم هاتف صحيح.', oc_err_email: 'البريد الإلكتروني غير صحيح.',
      oc_err_lang: 'يرجى اختيار اللغة.', oc_err_pkg: 'يرجى اختيار الباقة.',
      oc_err_generic: 'حدث خطأ أثناء الإرسال. حاول مرة أخرى.',
      oc_success: 'تم استلام تسجيلك وسنتواصل معك قريباً لإتمام تسجيلك',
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
      oc_hero_title_pre: 'Learn', oc_hero_title_post: 'from home…', oc_hero_title_2: 'with top teachers', oc_flip_hint: 'Click to see achievements', oc_flip_back: 'Click to flip back', oc_bio_title: 'Achievements & path',
      oc_hero_sub: 'Live, interactive classes and continuous follow-up to help you progress confidently in English, French, or Spanish — wherever you are.',
      oc_hero_cta_primary: 'Enroll now', oc_hero_cta_secondary: 'Explore packages',
      oc_pt_btn: 'Test your level', oc_pt_btn_ready: 'Your result is ready', oc_pt_btn_level: 'Your level:',
      oc_pt_eyebrow: 'Placement test', oc_pt_title: 'Find your real level',
      oc_pt_intro: 'A level-passing test: start at A1 and climb level by level up to B2, passing each level with 8 or more correct answers out of 10 questions.',
      oc_pt_questions: 'questions per level', oc_pt_time: '30–45 seconds per question', oc_pt_choose: 'Choose the language to test:',
      oc_pt_gate_note: 'Your result is shown as soon as you finish and sent to our team to suggest the right package.', oc_pt_strict: 'Strict protocol: leaving the site screen or taking a screenshot during the test closes it immediately and restarts from the beginning.', oc_pt_violation: 'The test was closed for a protocol violation (leaving the screen or a screenshot attempt). Please start again.',
      oc_pt_question: 'Question', oc_pt_next: 'Next', oc_pt_finish: 'Finish test',
      oc_pt_listen: 'Play the audio', oc_pt_skill_grammar: 'Grammar', oc_pt_skill_vocab: 'Vocabulary',
      oc_pt_skill_reading: 'Reading', oc_pt_skill_listening: 'Listening',
      oc_pt_locked_title: 'Your result is ready and saved',
      oc_pt_locked_text: 'You completed the test. Register now to reveal your result instantly and join the group that matches your level.',
      oc_pt_register_reveal: 'Register & reveal my result', oc_pt_retake: 'Retake the test', oc_pt_retake_title: 'Are you sure?', oc_pt_retake_note: 'Note: the test will start over from the beginning, and your previous test will not be saved.', oc_pt_retake_yes: 'Yes, retake the test', oc_pt_retake_no: 'Cancel',
      oc_pt_your_level: 'Your level', oc_pt_banner: 'Your placement result is saved and will be revealed as soon as you submit.',
      oc_pt_level_a1: 'Beginner — you are building your first foundations.',
      oc_pt_level_a2: 'Elementary — you handle simple everyday situations.',
      oc_pt_level_a2plus: 'Pre-Intermediate — you communicate with more confidence in everyday situations.',
      oc_pt_level_b1: 'Intermediate — you cope with most travel and daily work situations.',
      oc_pt_level_b1plus: 'Intermediate Plus — you cope more fluently with travel and work situations.',
      oc_pt_level_b2: 'Upper-intermediate — you discuss and express opinions fluently.',
      oc_pt_level_c1: 'Advanced — you use the language flexibly for study and work.',
      oc_pt_level_c2: 'Mastery — near-native command of the language.',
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
      oc_how_eyebrow: 'How it works', oc_how_title: '5 steps <span class="oc-accent">to get started</span>',
      oc_how_desc: 'A simple, fast process that gets you to your first class smoothly.',
      oc_step_1_t: 'Register', oc_step_1_d: 'Fill the quick form and choose the language you want.',
      oc_step_2_t: 'Choose a plan', oc_step_2_d: 'Pick the package that fits your goal and time.',
      oc_step_3_t: 'Set level & schedule', oc_step_3_d: 'We contact you to determine your level and the best schedule.',
      oc_step_4_t: 'Pay', oc_step_4_d: 'Confirm your subscription by paying for your package the way that suits you.', oc_step_5_t: 'Start classes', oc_step_5_d: 'Join live sessions and learn with interaction and continuous follow-up.',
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
      oc_f_name: 'Full name *', oc_f_firstname: 'First name *', oc_f_lastname: 'Last name *', oc_f_phone: 'Phone number *', oc_f_email: 'Email',
      oc_f_lang: 'Desired language *', oc_f_package: 'Package *', oc_f_level: 'Level', oc_f_notes: 'Notes',
      oc_f_select: 'Select…', oc_f_cancel: 'Cancel', oc_f_submit: 'Submit registration',
      oc_f_note: 'After submitting, the E-PLUS team will contact you to confirm the details. Your data stays private.',
      oc_ph_name: 'e.g. Ahmed Benali', oc_ph_notes: 'Any extra details…',
      oc_lvl_beginner: 'Beginner', oc_lvl_intermediate: 'Intermediate', oc_lvl_advanced: 'Advanced', oc_lvl_unsure: 'Not sure',
      oc_err_name: 'Please enter your full name.', oc_err_phone: 'Please enter a valid phone number.', oc_err_email: 'Invalid email address.',
      oc_err_lang: 'Please select a language.', oc_err_pkg: 'Please select a package.',
      oc_err_generic: 'Something went wrong. Please try again.',
      oc_success: 'Your registration was received. We will contact you soon to complete it.',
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
      oc_hero_title_pre: 'Apprenez', oc_hero_title_post: 'depuis chez vous…', oc_hero_title_2: "avec des enseignants d'élite", oc_flip_hint: 'Cliquez pour voir le parcours', oc_flip_back: 'Cliquez pour revenir', oc_bio_title: 'Parcours & réalisations',
      oc_hero_sub: 'Des cours en direct, interactifs, avec un suivi continu pour progresser en anglais, français ou espagnol — où que vous soyez.',
      oc_hero_cta_primary: "S'inscrire maintenant", oc_hero_cta_secondary: 'Découvrir les formules',
      oc_pt_btn: 'Testez votre niveau', oc_pt_btn_ready: 'Votre résultat est prêt', oc_pt_btn_level: 'Votre niveau :',
      oc_pt_eyebrow: 'Test de niveau', oc_pt_title: 'Découvrez votre vrai niveau',
      oc_pt_intro: 'Un test de validation par niveaux : commencez en A1 et montez niveau par niveau jusqu’en B2, en validant chaque niveau avec 8 bonnes réponses ou plus sur 10 questions.',
      oc_pt_questions: 'questions par niveau', oc_pt_time: '30–45 secondes par question', oc_pt_choose: 'Choisissez la langue à tester :',
      oc_pt_gate_note: 'Votre résultat s’affiche dès la fin du test et est transmis à notre équipe pour vous proposer la formule adaptée.', oc_pt_strict: 'Protocole strict : quitter l’écran du site ou faire une capture pendant le test le ferme immédiatement et le redémarre depuis le début.', oc_pt_violation: 'Le test a été fermé pour violation du protocole (sortie d’écran ou tentative de capture). Recommencez.',
      oc_pt_question: 'Question', oc_pt_next: 'Suivant', oc_pt_finish: 'Terminer le test',
      oc_pt_listen: 'Écouter l’audio', oc_pt_skill_grammar: 'Grammaire', oc_pt_skill_vocab: 'Vocabulaire',
      oc_pt_skill_reading: 'Lecture', oc_pt_skill_listening: 'Écoute',
      oc_pt_locked_title: 'Votre résultat est prêt et enregistré',
      oc_pt_locked_text: 'Vous avez terminé le test. Inscrivez-vous pour révéler votre résultat et rejoindre le groupe adapté à votre niveau.',
      oc_pt_register_reveal: 'S’inscrire et voir mon résultat', oc_pt_retake: 'Refaire le test', oc_pt_retake_title: 'Êtes-vous sûr ?', oc_pt_retake_note: 'Note : le test recommencera depuis le début et votre test précédent ne sera pas conservé.', oc_pt_retake_yes: 'Oui, refaire le test', oc_pt_retake_no: 'Annuler',
      oc_pt_your_level: 'Votre niveau', oc_pt_banner: 'Votre résultat de test est enregistré et sera révélé dès l’envoi.',
      oc_pt_level_a1: 'Débutant — vous construisez vos premières bases.',
      oc_pt_level_a2: 'Élémentaire — vous gérez les situations quotidiennes simples.',
      oc_pt_level_a2plus: 'Pré-intermédiaire — vous communiquez avec plus d\'aisance au quotidien.',
      oc_pt_level_b1: 'Intermédiaire — vous faites face à la plupart des situations de voyage et de travail.',
      oc_pt_level_b1plus: 'Intermédiaire Plus — vous faites face avec plus d\'aisance aux situations de voyage et de travail.',
      oc_pt_level_b2: 'Intermédiaire supérieur — vous discutez et exprimez vos opinions avec aisance.',
      oc_pt_level_c1: 'Avancé — vous utilisez la langue avec souplesse, en études comme au travail.',
      oc_pt_level_c2: 'Maîtrise — un niveau proche du locuteur natif.',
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
      oc_how_eyebrow: 'Comment ça marche', oc_how_title: '5 étapes <span class="oc-accent">pour commencer</span>',
      oc_how_desc: 'Un processus simple et rapide pour rejoindre votre premier cours.',
      oc_step_1_t: 'Inscrivez-vous', oc_step_1_d: 'Remplissez le formulaire rapide et choisissez votre langue.',
      oc_step_2_t: 'Choisissez la formule', oc_step_2_d: "Sélectionnez l'offre qui correspond à votre objectif.",
      oc_step_3_t: 'Niveau et horaire', oc_step_3_d: 'Nous vous contactons pour définir votre niveau et le meilleur horaire.',
      oc_step_4_t: 'Payez', oc_step_4_d: 'Confirmez votre inscription en réglant votre formule comme il vous convient.', oc_step_5_t: 'Commencez les cours', oc_step_5_d: 'Rejoignez les cours en direct avec interaction et suivi continu.',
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
      oc_f_name: 'Nom complet *', oc_f_firstname: 'Prénom *', oc_f_lastname: 'Nom *', oc_f_phone: 'Téléphone *', oc_f_email: 'Email',
      oc_f_lang: 'Langue souhaitée *', oc_f_package: 'Formule *', oc_f_level: 'Niveau', oc_f_notes: 'Remarques',
      oc_f_select: 'Choisir…', oc_f_cancel: 'Annuler', oc_f_submit: 'Envoyer',
      oc_f_note: "Après l'envoi, l'équipe E-PLUS vous contactera pour confirmer les détails. Vos données restent privées.",
      oc_ph_name: 'Ex : Ahmed Benali', oc_ph_notes: 'Détails supplémentaires…',
      oc_lvl_beginner: 'Débutant', oc_lvl_intermediate: 'Intermédiaire', oc_lvl_advanced: 'Avancé', oc_lvl_unsure: 'Je ne sais pas',
      oc_err_name: 'Veuillez entrer votre nom complet.', oc_err_phone: 'Veuillez entrer un numéro valide.', oc_err_email: 'Email invalide.',
      oc_err_lang: 'Veuillez choisir une langue.', oc_err_pkg: 'Veuillez choisir une formule.',
      oc_err_generic: "Erreur lors de l'envoi. Réessayez.",
      oc_success: 'Votre inscription a été reçue. Nous vous contacterons bientôt pour la finaliser.',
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
  const prefersReduced = () => false; /* الأنيميشن يشتغل دائماً بطلب صاحب الموقع */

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
    const icon = isLight ? '<i class="fa-solid fa-sun oc-3d-icon" aria-hidden="true"></i>' : '<i class="fa-solid fa-moon oc-3d-icon" aria-hidden="true"></i>';
    const btn = $('#ep-theme-toggle');
    const btnMob = $('#ep-theme-toggle-mob');
    if (btn) btn.innerHTML = icon;
    if (btnMob) btnMob.innerHTML = icon;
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
    const name = $('#f-firstname');
    const notes = $('#f-notes');
    if (name) name.placeholder = currentLang==='ar' ? 'مثال: أحمد' : (currentLang==='fr' ? 'Ex : Ahmed' : 'e.g. Ahmed');
    const ln = $('#f-lastname'); if (ln) ln.placeholder = currentLang==='ar' ? 'مثال: بن علي' : (currentLang==='fr' ? 'Ex : Ben Ali' : 'e.g. Ben Ali');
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
    const LVL = { ar:{A1:'مبتدئ (A1 Beginner)',A2:'أساسي (A2 Elementary)','A2+':'ما قبل المتوسط (A2+ Pre-Intermediate)',B1:'متوسط (B1 Intermediate)','B1+':'متوسط متقدم (B1+ Intermediate Plus)',B2:'فوق المتوسط (B2 Upper-Intermediate)'},
      en:{A1:'A1 Beginner',A2:'A2 Elementary','A2+':'A2+ Pre-Intermediate',B1:'B1 Intermediate','B1+':'B1+ Intermediate Plus',B2:'B2 Upper-Intermediate'},
      fr:{A1:'A1 Débutant',A2:'A2 Élémentaire','A2+':'A2+ Pré-intermédiaire',B1:'B1 Intermédiaire','B1+':'B1+ Intermédiaire Plus',B2:'B2 Intermédiaire supérieur'} };
    Object.keys(LVL.ar).forEach(v => setOpt('#f-level option[value="'+v+'"]', (LVL[currentLang]||LVL.ar)[v]));
    setOpt('#f-level option[value="not_sure"]', t('oc_lvl_unsure'));

    initRotatingText();
    if (typeof updateTestButton === 'function') updateTestButton();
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


  /* أيقونات الأساتذة في Hero: صورهم الحقيقية من TEACHERS */
  function renderTrustAvatars() {
    const host = $('.oc-trust-avatars');
    if (!host) return;
    const shown = TEACHERS.slice(0, 4);
    host.innerHTML = shown.map(tch =>
      `<span class="oc-avatar oc-avatar-photo" title="${tch.name}"><img src="${tch.photo}" alt="${tch.name}" loading="lazy" decoding="async" /></span>`
    ).join('') + `<span class="oc-avatar oc-avatar-more">+${TEACHERS.length - shown.length}</span>`;
  }

  function renderTeachers(filter = 'all') {
    const grid = $('#oc-teachers-grid');
    if (!grid) return;
    const items = filter === 'all' ? TEACHERS : TEACHERS.filter(tch => tch.lang === filter);
    grid.innerHTML = '<div class="oc-cg-viewport">' + items.map((tch, i) => {
      const langMeta = LANG_LABEL[tch.lang];
      const role = tch.role[currentLang] || tch.role.ar;
      const langLabel = langMeta[currentLang] || langMeta.ar;
      const bio = (tch.bio && (tch.bio[currentLang] || tch.bio.ar)) || [];
      const bioItems = bio.map(b => `<li><i class="fa-solid fa-award" aria-hidden="true"></i><span>${b}</span></li>`).join('');
      return `
        <article class="oc-teacher-card oc-tilt" data-lang="${tch.lang}" style="--i:${i}"
                 tabindex="0" role="button" aria-pressed="false" aria-label="${tch.name} — ${role}">
          <div class="oc-tilt-shadow" aria-hidden="true"></div>
          <div class="oc-tilt-body">
            <div class="oc-tilt-face oc-tilt-front">
              <img class="oc-tilt-img" src="${tch.photo}" alt="${tch.name}" loading="lazy" decoding="async" />
              <div class="oc-tilt-shade" aria-hidden="true"></div>
              <span class="oc-teacher-lang lang-${tch.lang}">${langMeta.flag} ${langLabel}</span>
              <div class="oc-tilt-caption">
                <h3>${tch.name}</h3>
                <p class="oc-teacher-role">${role}</p>
                <span class="oc-flip-hint"><i class="fa-solid fa-rotate" aria-hidden="true"></i> ${t('oc_flip_hint')}</span>
              </div>
              <div class="oc-tilt-glare" aria-hidden="true"></div>
            </div>
            <div class="oc-tilt-face oc-tilt-back">
              <span class="oc-teacher-lang lang-${tch.lang}">${langMeta.flag} ${langLabel}</span>
              <h3>${tch.name}</h3>
              <p class="oc-bio-title">${t('oc_bio_title')}</p>
              <ul class="oc-bio-list">${bioItems}</ul>
              <span class="oc-flip-hint"><i class="fa-solid fa-rotate" aria-hidden="true"></i> ${t('oc_flip_back')}</span>
              <div class="oc-tilt-glare" aria-hidden="true"></div>
            </div>
          </div>
        </article>`;
    }).join('') + '</div>'
      + '<div class="oc-cg-controls">'
      + '<button type="button" class="oc-cg-btn oc-cg-prev" aria-label="السابق"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>'
      + '<div class="oc-cg-dots">' + items.map((tch, i) =>
          '<button type="button" class="oc-cg-dot" aria-label="' + tch.name + '"></button>').join('') + '</div>'
      + '<button type="button" class="oc-cg-btn oc-cg-next" aria-label="التالي"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>'
      + '</div>';
    initTiltCards(grid);
    initCircularGallery(grid, items.length);
  }


  /* CircularGallery (React Bits port, vanilla): معرض دائري منحني يدور تلقائياً
     لعرض كل الأساتذة، مع سحب/عجلة/أسهم وإيقاف عند التمرير أو قلب البطاقة */
  function initCircularGallery(grid, count) {
    if (grid._cgCancel) grid._cgCancel();
    const cards = Array.from(grid.querySelectorAll('.oc-teacher-card'));
    const dots = Array.from(grid.querySelectorAll('.oc-cg-dot'));
    if (!cards.length) return;
    const wrap = count >= 4;
    let pos = wrap ? 0 : (count - 1) / 2;
    let target = pos, velocity = 0, mode = 'auto', dir = 1;
    let dragging = false, dragMoved = 0, lastX = 0, lastT = 0;
    let hovering = false, focused = false, visible = true, resumeAt = 0;
    let raf = null, lastFrame = performance.now(), cancelled = false;
    const reduced = prefersReduced();

    const spacing = () => Math.min(258, Math.max(168, grid.clientWidth * 0.34));
    const norm = (o) => {
      if (!wrap) return o;
      o = ((o % count) + count) % count;
      return o > count / 2 ? o - count : o;
    };
    function layout() {
      const sp = spacing();
      cards.forEach((card, i) => {
        const o = norm(i - pos);
        const ao = Math.abs(o);
        const x = o * sp;
        const y = Math.pow(ao, 1.65) * 17;
        const rotY = Math.max(-54, Math.min(54, -o * 17));
        const rotZ = o * 2.4;
        const scale = 1 - Math.min(0.3, ao * 0.095);
        card.style.transform =
          `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = ao > 3.4 ? '0' : String(Math.max(0.25, 1 - ao * 0.22));
        card.style.zIndex = String(100 - Math.round(ao * 10));
        card.style.pointerEvents = ao > 3.4 ? 'none' : '';
        card.style.filter = `brightness(${(1 - Math.min(0.38, ao * 0.13)).toFixed(3)}) saturate(${(1 - Math.min(0.45, ao * 0.16)).toFixed(3)})`;
        card.classList.toggle('oc-cg-active', ao < 0.5);
      });
      const active = ((Math.round(pos) % count) + count) % count;
      dots.forEach((d, i) => d.classList.toggle('active', i === active));
    }
    function anyFlipped() { return !!grid.querySelector('.oc-teacher-card.flipped'); }
    function frame(now) {
      if (cancelled) return;
      const dt = Math.min(50, now - lastFrame);
      lastFrame = now;
      const paused = reduced || dragging || hovering || focused || !visible ||
        document.hidden || anyFlipped() || now < resumeAt || count < 2;
      if (mode === 'auto' && !paused) {
        pos += dir * (dt / 2900); /* بطاقة كل ~2.9 ثانية */
        if (!wrap && (pos > count - 1 || pos < 0)) {
          pos = Math.max(0, Math.min(count - 1, pos));
          dir *= -1;
          resumeAt = now + 900;
        }
      } else if (mode === 'inertia') {
        pos += velocity * dt;
        velocity *= Math.pow(0.94, dt / 16.7);
        if (Math.abs(velocity) < 0.00035) { mode = 'snap'; target = Math.round(pos); }
      } else if (mode === 'snap') {
        pos += (target - pos) * Math.min(1, dt / 130);
        if (Math.abs(target - pos) < 0.002) { pos = target; mode = 'auto'; resumeAt = now + 1600; }
      }
      if (!wrap) pos = Math.max(-0.35, Math.min(count - 0.65, pos));
      layout();
      raf = requestAnimationFrame(frame);
    }
    layout();
    raf = requestAnimationFrame(frame);

    const viewport = grid.querySelector('.oc-cg-viewport');
    const onDown = (e) => {
      if (count < 2 || e.button > 0) return;
      dragging = true; dragMoved = 0; lastX = e.clientX; lastT = performance.now();
      velocity = 0; mode = 'drag';
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp, { once: true });
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      dragMoved += Math.abs(dx);
      const now = performance.now();
      const dPos = -dx / spacing();
      pos += dPos;
      velocity = dPos / Math.max(1, now - lastT);
      lastX = e.clientX; lastT = now;
      layout();
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      grid.dataset.cgSuppressClick = dragMoved > 7 ? '1' : '';
      mode = Math.abs(velocity) > 0.0006 ? 'inertia' : 'snap';
      if (mode === 'snap') target = Math.round(pos);
      if (!wrap) target = Math.max(0, Math.min(count - 1, target));
    };
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      pos += e.deltaX / spacing() * 0.6;
      mode = 'snap'; target = Math.round(pos);
      resumeAt = performance.now() + 1600;
      layout();
    };
    const goTo = (idx) => {
      if (wrap) {
        const cur = ((Math.round(pos) % count) + count) % count;
        let delta = idx - cur;
        if (delta > count / 2) delta -= count;
        if (delta < -count / 2) delta += count;
        target = Math.round(pos) + delta;
      } else target = Math.max(0, Math.min(count - 1, idx));
      mode = 'snap';
    };
    const step = (d) => { target = Math.round(pos) + d; if (!wrap) target = Math.max(0, Math.min(count - 1, target)); mode = 'snap'; };
    const prevBtn = grid.querySelector('.oc-cg-prev');
    const nextBtn = grid.querySelector('.oc-cg-next');
    const onPrev = () => step(document.documentElement.dir === 'rtl' ? 1 : -1);
    const onNext = () => step(document.documentElement.dir === 'rtl' ? -1 : 1);
    prevBtn?.addEventListener('click', onPrev);
    nextBtn?.addEventListener('click', onNext);
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    viewport?.addEventListener('pointerdown', onDown);
    viewport?.addEventListener('pointercancel', onUp);
    viewport?.addEventListener('wheel', onWheel, { passive: false });
    const onEnter = () => { hovering = true; };
    const onLeave = () => { hovering = false; resumeAt = performance.now() + 700; };
    const onFocusIn = () => { focused = true; };
    const onFocusOut = () => { focused = false; resumeAt = performance.now() + 700; };
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(document.documentElement.dir === 'rtl' ? 1 : -1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(document.documentElement.dir === 'rtl' ? -1 : 1); }
    };
    const onClickCapture = (e) => {
      if (grid.dataset.cgSuppressClick) {
        e.preventDefault(); e.stopPropagation();
        grid.dataset.cgSuppressClick = '';
      }
    };
    grid.addEventListener('pointerenter', onEnter);
    grid.addEventListener('pointerleave', onLeave);
    grid.addEventListener('focusin', onFocusIn);
    grid.addEventListener('focusout', onFocusOut);
    grid.addEventListener('keydown', onKey);
    grid.addEventListener('click', onClickCapture, true);
    let io = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }, { threshold: 0.15 });
      io.observe(grid);
    }
    const onResize = () => layout();
    window.addEventListener('resize', onResize);
    grid._cgCancel = () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      io?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }

  /* TiltedCard (React Bits port): 3D tilt + glare + flip on click */
  function initTiltCards(grid) {
    const hoverable = window.matchMedia('(hover: hover)').matches && !prefersReduced();
    grid.querySelectorAll('.oc-tilt').forEach(card => {
      const body = card.querySelector('.oc-tilt-body');
      let rx = 0, ry = 0, trx = 0, try_ = 0, scale = 1, tScale = 1, raf = null, flipped = false;
      const loop = () => {
        rx += (trx - rx) * 0.12; ry += (try_ - ry) * 0.12; scale += (tScale - scale) * 0.12;
        body.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${(ry + (flipped ? 180 : 0)).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        if (Math.abs(trx - rx) > 0.02 || Math.abs(try_ - ry) > 0.02 || Math.abs(tScale - scale) > 0.002) raf = requestAnimationFrame(loop);
        else raf = null;
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
      if (hoverable) {
        card.addEventListener('pointermove', (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          try_ = (px - 0.5) * 16 * (flipped ? -1 : 1);
          trx = (0.5 - py) * 14;
          tScale = 1.045;
          card.style.setProperty('--gx', (px * 100) + '%');
          card.style.setProperty('--gy', (py * 100) + '%');
          card.style.setProperty('--glare', '1');
          kick();
        });
        card.addEventListener('pointerleave', () => { trx = 0; try_ = 0; tScale = 1; card.style.setProperty('--glare', '0'); kick(); });
      }
      const flip = () => {
        flipped = !flipped;
        card.classList.toggle('flipped', flipped);
        card.setAttribute('aria-pressed', String(flipped));
        /* animate the 180deg through the spring loop */
        ry = flipped ? ry - 180 : ry + 180;
        kick();
      };
      card.addEventListener('click', flip);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
      });
    });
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
            ${p.id==='pro'?'<div class="oc-pkg-old-price"><s>8,000 دج</s><span class="oc-pkg-off">'+({ar:'خصم',en:'Save',fr:'Remise'}[currentLang])+' 1,000 دج</span></div>':''}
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
    $$('.oc-billing-label').forEach((lb, i) => lb.classList.toggle('active', isQ ? i === 1 : i === 0));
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
    const pending = (typeof ptPending === 'function') ? ptPending() : null;
    const banner = $('#oc-pt-banner');
    if (pending) {
      const langSel = $('#f-language');
      if (langSel) langSel.value = pending.lang;
      const lvlSel = $('#f-level');
      if (lvlSel) lvlSel.value = 'not_sure';
      if (banner) { banner.hidden = false; banner.querySelector('span').textContent = t('oc_pt_banner'); }
    } else if (banner) banner.hidden = true;
    setTimeout(() => $('#f-firstname')?.focus(), 60);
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
    ok = check('f-firstname', (data.firstname||'').trim().length >= 2, t('oc_err_name')) && ok;
    ok = check('f-lastname', (data.lastname||'').trim().length >= 2, t('oc_err_name')) && ok;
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
      firstname: $('#f-firstname')?.value.trim() || '',
      lastname: $('#f-lastname')?.value.trim() || '',
      name: (($('#f-firstname')?.value.trim() || '') + ' ' + ($('#f-lastname')?.value.trim() || '')).trim(),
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
    /* الحفظ في Supabase (نفس جدول تسجيلات البرامج) — يظهر في داشبورد الأدمن
       تحت كاتيقوري «دروس الاونلاين» ← «تسجيلات دروس الاونلاين» */
    const SUPABASE_URL = 'https://jftfvpultaqufhsekdle.supabase.co';
    const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpmdGZ2cHVsdGFxdWZoc2VrZGxlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM3NTI2NzMsImV4cCI6MjA5OTMyODY3M30.ep8b2omBGaN2qUB_XG8EE8XDhoRfAVAwnxOgEodEKBc';
    const parts = data.name.split(/\s+/).filter(Boolean);
    const payload = {
      id: 'onl' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      type: 'online',
      first_name: data.firstname || parts[0] || data.name,
      last_name: data.lastname || parts.slice(1).join(' '),
      phone: data.phone,
      subjects: [],
      extra: {
        langType: { english: 'English', french: 'French', spanish: 'Spanish' }[data.language] || data.language,
        langLevel: data.placement ? data.placement.level : (data.level || ''),
        package: PACKAGES[data.billing]?.[data.package]?.name.ar || data.package,
        packageId: data.package,
        billing: data.billing === 'quarterly' ? 'فصلي' : 'شهري',
        email: data.email || '',
        notes: data.notes || '',
        source: 'online-courses',
        levelTest: data.placement ? 'yes' : 'no',
        placementLevel: data.placement ? data.placement.level : '',
        placementScore: data.placement ? (data.placement.correct + '/' + data.placement.total) : '',
        placementSkills: data.placement ? data.placement.skills : null,
        regNumber: data.regNumber || ''
      },
      fee_amount: 0,
      status: 'مسجل مبدئياً',
      terms_accepted: true,
      created_at: new Date().toISOString()
    };
    let saved = false;
    try {
      const res = await fetch(SUPABASE_URL + '/rest/v1/program_registrations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': SUPABASE_KEY,
          'Authorization': 'Bearer ' + SUPABASE_KEY,
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(payload)
      });
      saved = res.ok;
      if (!res.ok) console.error('[online] supabase insert failed', res.status, await res.text().catch(() => ''));
    } catch (e) { console.error('[online] supabase insert error', e); }
    if (!saved) throw new Error('supabase insert failed');
    return { ok: true, via: 'supabase' };
  }


  /* أنيميشن نجاح التسجيل: الطائرة الورقية تطير لوسط النافذة وتتحول لعلامة صح */
  function playSuccessAnimation(btn, placement, regNumber) {
    const overlay = $('#oc-success-overlay');
    const plane = $('#oc-success-plane');
    const dialog = $('.oc-modal-dialog');
    if (!overlay || !plane || !dialog) { showFeedback('success', t('oc_success')); return; }
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    const levelBox = $('#oc-success-level');
    if (levelBox) {
      if (placement) {
        levelBox.hidden = false;
        levelBox.innerHTML = '<span>' + t('oc_pt_your_level') + '</span><strong>' + placement.level + '</strong>';
      } else levelBox.hidden = true;
    }
    if (prefersReduced()) {
      overlay.classList.add('done');
    } else {
      const icon = btn ? btn.querySelector('i') : null;
      const from = icon ? icon.getBoundingClientRect() : btn.getBoundingClientRect();
      const d = dialog.getBoundingClientRect();
      const dx = (d.left + d.width / 2) - (from.left + from.width / 2);
      const dy = (d.top + d.height / 2 - 46) - (from.top + from.height / 2);
      plane.style.left = (from.left - d.left) + 'px';
      plane.style.top = (from.top - d.top) + 'px';
      plane.animate([
        { transform: 'translate(0,0) rotate(0deg) scale(1)', opacity: 1 },
        { transform: `translate(${dx * 0.55}px, ${dy - 90}px) rotate(-24deg) scale(1.7)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) rotate(0deg) scale(2.6)`, opacity: 0 }
      ], { duration: 950, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' });
      setTimeout(() => overlay.classList.add('done'), 880);
    }
    const regBox=$('#oc-success-reg');
    if(regBox&&regNumber){ regBox.hidden=false;
      regBox.innerHTML='<span>'+({ar:'رقم تسجيلك',en:'Your registration number',fr:"Votre numéro d'inscription"}[currentLang]||'')+'</span><strong dir="ltr">'+regNumber+'</strong>'+
      '<small>'+({ar:'احتفظ بهذا الرقم، سيطلبه منك فريقنا عند التواصل.',en:'Keep this number, our team will ask for it.',fr:'Gardez ce numéro, notre équipe vous le demandera.'}[currentLang]||'')+'</small>'; }
    const closeBtn=$('#oc-success-close');
    if(closeBtn){ closeBtn.hidden=false; closeBtn.onclick=()=>{ closeModal();
      setTimeout(()=>{ overlay.classList.remove('show','done'); overlay.setAttribute('aria-hidden','true'); },350); }; }
  }

  function initForm() {
    const form = $('#registration-form');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFeedback();
      const data = getFormData();
      if (!validateForm(data)) return;
      data.regNumber='EP-'+Math.random().toString(36).slice(2,8).toUpperCase();
      const pending = ptPending();
      data.placement = (pending && pending.lang === data.language) ? pending : null;
      const btn = $('#form-submit');
      if (btn) { btn.disabled = true; btn.style.opacity = '0.7'; }
      try {
        const lead=leadLoad();
        if(lead && lead.sent && lead.phone===data.phone){
          await leadUpsert('مسجل مبدئياً',{langType:{english:'English',french:'French',spanish:'Spanish'}[data.language]||data.language,
            langLevel:data.placement?data.placement.level:(data.level||''),
            package:PACKAGES[data.billing]?.[data.package]?.name.ar||data.package,packageId:data.package,
            billing:data.billing==='quarterly'?'فصلي':'شهري',email:data.email||'',notes:data.notes||'',source:'online-courses',
            levelTest:data.placement?'yes':(lead.extra&&lead.extra.levelTest)||'no',
            placementLevel:data.placement?data.placement.level:((lead.extra||{}).placementLevel||''),
            placementScore:data.placement?(data.placement.correct+'/'+data.placement.total):((lead.extra||{}).placementScore||''),
            placementSkills:data.placement?data.placement.skills:((lead.extra||{}).placementSkills||null),regNumber:data.regNumber});
        } else {
          await submitRegistration(data);
        }
        form.reset();
        if (data.placement) {
          data.placement.revealed = true;
          ptSave(data.placement);
          updateTestButton();
        }
        playSuccessAnimation(btn, data.placement, data.regNumber);
      } catch (err) {
        console.error(err);
        showFeedback('error', t('oc_err_generic'));
      } finally {
        if (btn) { btn.disabled = false; btn.style.opacity = ''; }
      }
    });
    ['f-firstname', 'f-lastname', 'f-phone', 'f-email', 'f-language', 'f-package'].forEach(id => {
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


  /* RotatingText (React Bits port): كلمات اللغات تتبدّل بحركة 3D داخل شارة ذهبية.
     العربية تُحرَّك ككلمة كاملة حتى لا تنكسر حروفها المتصلة. */
  const ROTATING_WORDS = {
    ar: ['الإنجليزية', 'الفرنسية', 'الإسبانية'],
    en: ['English', 'French', 'Spanish'],
    fr: ["l'anglais", 'le français', "l'espagnol"]
  };
  let rotatingTimer = null;
  function initRotatingText() {
    const host = document.getElementById('oc-rotating');
    if (!host) return;
    const words = ROTATING_WORDS[currentLang] || ROTATING_WORDS.ar;
    clearInterval(rotatingTimer);
    host.innerHTML = '<span class="oc-rotating-word">' + words[0] + '</span>';
    const wordEl = host.querySelector('.oc-rotating-word');
    const probe = document.createElement('span');
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:inherit;';
    host.appendChild(probe);
    const cs = getComputedStyle(host);
    const padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const widths = words.map(w => { probe.textContent = w; return probe.getBoundingClientRect().width + padX; });
    probe.remove();
    host.style.width = widths[0] + 'px';
    let idx = 0;
    rotatingTimer = setInterval(() => {
      wordEl.classList.add('oc-word-out');
      setTimeout(() => {
        idx = (idx + 1) % words.length;
        host.style.width = widths[idx] + 'px';
        wordEl.textContent = words[idx];
        host.setAttribute('aria-label', words[idx]);
        wordEl.classList.remove('oc-word-out');
        wordEl.classList.add('oc-word-in');
        setTimeout(() => wordEl.classList.remove('oc-word-in'), 520);
      }, 420);
    }, 2800);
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
    initRotatingText();
    initScrollProgress();
    initHeroParallax();
    initSpotlightAndGlare();
    initMagnet();
  }


  /* ════════════════════════════════════════════════════════════
     اختبار تحديد المستوى (Placement Test) — A1 → C2
     اختبار تكيّفي خفيف بأسلوب IELTS: قواعد + مفردات + قراءة + استماع.
     الخوارزمية: تقدير قدرة (theta) يبدأ من B1، كل سؤال يُختار قريباً
     من المستوى الحالي، وتُحدَّث القدرة بنموذج لوجستي (IRT مبسّط).
     النتيجة لا تظهر إلا بعد إرسال التسجيل (تُحفظ محلياً وتُرسل للأدمن).
     ════════════════════════════════════════════════════════════ */
  const PT_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const PT_TOTAL = 16;
  const PT_KEY = 'ep-placement-test';
  const PT_SKILL_CYCLE = ['grammar', 'vocab', 'reading', 'grammar', 'vocab', 'listening',
    'grammar', 'reading', 'vocab', 'grammar', 'listening', 'vocab',
    'reading', 'grammar', 'vocab', 'listening'];
  /* صيغة السؤال: [المستوى 0-5, المهارة, السؤال, الخيارات, رقم الصحيح, نص قراءة/استماع؟] */
  const PT_BANK = {
    english: [
      [0,'grammar','She ___ a teacher.',['is','are','am','be'],0],
      [0,'vocab','What is the opposite of “hot”?',['warm','cold','big','fast'],1],
      [0,'reading','Where does Sara work?',['In a school','In a hospital','In a shop','In an office'],1,'Sara is a nurse. She works in a hospital in Algiers. She starts work at eight o’clock every morning.'],
      [0,'listening','What time does the train leave?',['At 8:30','At 9:00','At 9:30','At 10:30'],2,'The train to Oran leaves at nine thirty. Please be at the station fifteen minutes early.'],
      [0,'grammar','I have two ___.',['child','childs','children','childrens'],2],
      [1,'grammar','Yesterday, we ___ to the beach.',['go','went','gone','goes'],1],
      [1,'vocab','Can I ___ your pen for a minute?',['borrow','lend','keep','bring'],0],
      [1,'reading','When does the library close on Friday?',['At 4 pm','At 5 pm','At 6 pm','At 8 pm'],0,'The city library is open from 9 am to 6 pm, Monday to Thursday. On Friday it closes early, at 4 pm. It is closed on Sunday.'],
      [1,'listening','How much is the jacket now?',['30 dollars','40 dollars','50 dollars','60 dollars'],1,'This jacket was fifty dollars, but today it is on sale for only forty dollars.'],
      [1,'grammar','This exercise is ___ than the last one.',['easy','easier','easiest','more easy'],1],
      [2,'grammar','I have lived here ___ 2019.',['for','from','since','until'],2],
      [2,'vocab','A “reliable” person is someone who…',['is always late','you can trust','talks a lot','works alone'],1],
      [2,'reading','Why do some companies allow remote work?',['To close their offices','To attract good employees','To reduce salaries','To avoid meetings'],1,'Many companies now let employees work from home two or three days a week. Managers say this flexibility helps them attract and keep talented staff, even if some worry about teamwork.'],
      [2,'listening','When will the meeting take place?',['Today at 3','Tomorrow at 3','Tomorrow at 5','Next week'],1,'Hello everyone. Today’s meeting at three o’clock is cancelled. We will meet tomorrow at the same time instead.'],
      [2,'grammar','If it rains tomorrow, we ___ at home.',['stay','stayed','will stay','would stayed'],2],
      [3,'grammar','The bridge ___ in 1998.',['built','was built','has build','is building'],1],
      [3,'vocab','“Inevitable” means…',['impossible','certain to happen','very expensive','easy to avoid'],1],
      [3,'reading','What is the main benefit of city trees mentioned in the text?',['They produce fruit','They cool the streets','They attract tourists','They block the wind'],1,'Researchers found that streets lined with mature trees can be several degrees cooler in summer than bare streets. The shade and the water released by leaves lower the temperature of pavements and nearby buildings, cutting air-conditioning use.'],
      [3,'listening','What is the speaker’s main point?',['Exercise is expensive','Short daily exercise is effective','Gyms are better than walking','People exercise too much'],1,'You do not need an hour at the gym. Studies show that even twenty minutes of brisk walking every day significantly improves heart health and mood.'],
      [3,'grammar','She asked me where ___.',['do I live','I lived','did I live','I live yesterday'],1],
      [4,'grammar','Rarely ___ such a beautiful voice.',['I have heard','have I heard','I heard have','did I have heard'],1],
      [4,'vocab','To “mitigate” a problem means to…',['make it worse','make it less serious','ignore it','explain it'],1],
      [4,'reading','What does the author imply about the new policy?',['It solved the problem completely','It helped, but created new difficulties','It was never implemented','It was copied from another country'],1,'While the policy succeeded in reducing waiting times, it shifted pressure onto smaller clinics, which now struggle with staff shortages that the original plan had not anticipated.'],
      [4,'listening','How does the speaker feel about the plan?',['Fully confident','Cautiously optimistic','Completely opposed','Indifferent'],1,'The plan has real potential, and the early numbers are encouraging. Still, I would not celebrate yet — the hardest part is still ahead of us.'],
      [4,'grammar','The doctor suggested that he ___ more rest.',['gets','get','got yesterday','getting'],1],
      [5,'grammar','___ for your help, we would have failed.',['If it was not','Had it not been','Unless it were','Were it not be'],1],
      [5,'vocab','Which word best completes the sentence? “His argument was ___ by a lack of evidence.”',['undermined','underlined','undertaken','understood'],0],
      [5,'reading','The author’s tone in the passage is best described as…',['openly hostile','measured but sceptical','enthusiastic','nostalgic'],1,'Proponents hail the reform as transformative, yet the evidence remains, at best, equivocal: gains in one district have been offset by stagnation elsewhere, and the long-term fiscal implications have scarcely been examined.'],
      [5,'listening','What does the speaker imply?',['The decision was easy','The data was incomplete','Nobody disagreed','The project is finished'],1,'We had to decide with the figures we had, not the figures we wished we had. Anyone who tells you it was clear-cut simply was not in the room.'],
      [5,'vocab','A “body of evidence” refers to…',['a physical object','a collection of evidence','weak evidence','secret evidence'],1]
    ],
    french: [
      [0,'grammar','Elle ___ étudiante.',['est','sont','suis','es'],0],
      [0,'vocab','Quel est le contraire de « grand » ?',['petit','long','beau','nouveau'],0],
      [0,'reading','Où travaille Karim ?',['Dans une école','Dans un hôpital','Dans un magasin','Dans un bureau'],0,'Karim est professeur. Il travaille dans une école à Alger. Il commence à huit heures chaque matin.'],
      [0,'listening','À quelle heure part le train ?',['À 8h30','À 9h00','À 9h30','À 10h30'],2,'Le train pour Oran part à neuf heures trente. Merci d’arriver quinze minutes en avance.'],
      [0,'grammar','J’ai deux ___.',['enfant','enfants','enfantes','enfanté'],1],
      [1,'grammar','Hier, nous ___ à la plage.',['allons','sommes allés','aller','allez'],1],
      [1,'vocab','Je peux ___ ton stylo une minute ?',['emprunter','prêter','garder','apporter'],0],
      [1,'reading','À quelle heure ferme la bibliothèque le vendredi ?',['À 16h','À 17h','À 18h','À 20h'],0,'La bibliothèque est ouverte de 9h à 18h, du lundi au jeudi. Le vendredi, elle ferme plus tôt, à 16h. Elle est fermée le dimanche.'],
      [1,'listening','Combien coûte la veste maintenant ?',['30 euros','40 euros','50 euros','60 euros'],1,'Cette veste coûtait cinquante euros, mais aujourd’hui elle est en promotion à quarante euros seulement.'],
      [1,'grammar','Cet exercice est ___ que le précédent.',['facile','plus facile','le facile','facilement'],1],
      [2,'grammar','J’habite ici ___ 2019.',['pendant','depuis','pour','dans'],1],
      [2,'vocab','Une personne « fiable » est une personne…',['toujours en retard','en qui on peut avoir confiance','qui parle beaucoup','qui travaille seule'],1],
      [2,'reading','Pourquoi certaines entreprises autorisent-elles le télétravail ?',['Pour fermer leurs bureaux','Pour attirer de bons employés','Pour réduire les salaires','Pour éviter les réunions'],1,'De nombreuses entreprises laissent leurs employés travailler à la maison deux ou trois jours par semaine. Les dirigeants disent que cette flexibilité aide à attirer et à garder les talents, même si certains s’inquiètent du travail d’équipe.'],
      [2,'listening','Quand aura lieu la réunion ?',['Aujourd’hui à 15h','Demain à 15h','Demain à 17h','La semaine prochaine'],1,'Bonjour à tous. La réunion d’aujourd’hui à quinze heures est annulée. Nous nous verrons demain à la même heure.'],
      [2,'grammar','S’il pleut demain, nous ___ à la maison.',['restons','resterons','restions hier','rester'],1],
      [3,'grammar','Le pont ___ en 1998.',['a construit','a été construit','construit','est construire'],1],
      [3,'vocab','« Inévitable » signifie…',['impossible','certain de se produire','très cher','facile à éviter'],1],
      [3,'reading','Quel est le principal avantage des arbres en ville selon le texte ?',['Ils produisent des fruits','Ils rafraîchissent les rues','Ils attirent les touristes','Ils bloquent le vent'],1,'Les chercheurs ont constaté que les rues bordées d’arbres adultes peuvent être plusieurs degrés plus fraîches en été. L’ombre et l’eau libérée par les feuilles abaissent la température des trottoirs et des bâtiments voisins, réduisant l’usage de la climatisation.'],
      [3,'listening','Quel est le message principal ?',['Le sport coûte cher','Un peu d’exercice chaque jour est efficace','La salle est mieux que la marche','Les gens font trop de sport'],1,'Vous n’avez pas besoin d’une heure à la salle de sport. Les études montrent que vingt minutes de marche rapide par jour améliorent nettement la santé du cœur et l’humeur.'],
      [3,'grammar','Elle m’a demandé où ___.',['habites-tu','j’habitais','habitais-je','j’habiter'],1],
      [4,'grammar','Rarement ___ une voix aussi belle.',['j’ai entendu','ai-je entendu','j’entendais ai','entendu je'],1],
      [4,'vocab','« Atténuer » un problème signifie…',['l’aggraver','le rendre moins grave','l’ignorer','l’expliquer'],1],
      [4,'reading','Que suggère l’auteur à propos de la nouvelle politique ?',['Elle a tout résolu','Elle a aidé mais créé de nouvelles difficultés','Elle n’a jamais été appliquée','Elle vient d’un autre pays'],1,'Si la politique a réussi à réduire les délais d’attente, elle a déplacé la pression vers les petites cliniques, qui peinent désormais face à des pénuries de personnel que le plan initial n’avait pas anticipées.'],
      [4,'listening','Quel est le sentiment de la personne ?',['Totalement confiante','Prudemment optimiste','Totalement opposée','Indifférente'],1,'Le plan a un réel potentiel et les premiers chiffres sont encourageants. Pour autant, je ne célébrerais pas encore : le plus difficile reste devant nous.'],
      [4,'grammar','Il faut que tu ___ plus tôt.',['pars','partes','partir','partais hier'],1],
      [5,'grammar','___ ton aide, nous aurions échoué.',['Sans','Malgré','Grâce','Parmi'],0],
      [5,'vocab','« Son argument a été ___ par le manque de preuves. »',['affaibli','souligné','entrepris','compris'],0],
      [5,'reading','Le ton de l’auteur est surtout…',['ouvertement hostile','mesuré mais sceptique','enthousiaste','nostalgique'],1,'Les partisans présentent la réforme comme transformatrice, pourtant les preuves restent, au mieux, équivoques : les progrès d’un district sont compensés par la stagnation ailleurs, et les implications budgétaires à long terme ont à peine été examinées.'],
      [5,'listening','Que sous-entend la personne ?',['La décision était facile','Les données étaient incomplètes','Personne n’était en désaccord','Le projet est terminé'],1,'Nous avons dû décider avec les chiffres que nous avions, pas ceux que nous aurions souhaités. Ceux qui prétendent que c’était évident n’étaient tout simplement pas dans la pièce.'],
      [5,'vocab','Un « faisceau de preuves » désigne…',['un objet physique','un ensemble de preuves','des preuves faibles','des preuves secrètes'],1]
    ],
    spanish: [
      [0,'grammar','Ella ___ estudiante.',['es','son','soy','eres'],0],
      [0,'vocab','¿Cuál es el contrario de «grande»?',['pequeño','largo','bonito','nuevo'],0],
      [0,'reading','¿Dónde trabaja Sara?',['En una escuela','En un hospital','En una tienda','En una oficina'],1,'Sara es enfermera. Trabaja en un hospital en Argel. Empieza a trabajar a las ocho cada mañana.'],
      [0,'listening','¿A qué hora sale el tren?',['A las 8:30','A las 9:00','A las 9:30','A las 10:30'],2,'El tren a Orán sale a las nueve y media. Por favor, llegue quince minutos antes.'],
      [0,'grammar','Tengo dos ___.',['niño','niños','niñes','niñós'],1],
      [1,'grammar','Ayer ___ a la playa.',['vamos','fuimos','ir','vais'],1],
      [1,'vocab','¿Puedo ___ tu bolígrafo un minuto?',['pedir prestado','prestar','guardar','traer'],0],
      [1,'reading','¿A qué hora cierra la biblioteca el viernes?',['A las 16:00','A las 17:00','A las 18:00','A las 20:00'],0,'La biblioteca abre de 9 a 18, de lunes a jueves. El viernes cierra antes, a las 16. El domingo está cerrada.'],
      [1,'listening','¿Cuánto cuesta la chaqueta ahora?',['30 euros','40 euros','50 euros','60 euros'],1,'Esta chaqueta costaba cincuenta euros, pero hoy está de oferta por solo cuarenta euros.'],
      [1,'grammar','Este ejercicio es ___ que el anterior.',['fácil','más fácil','el fácil','fácilmente'],1],
      [2,'grammar','Vivo aquí ___ 2019.',['durante','desde','para','en'],1],
      [2,'vocab','Una persona «fiable» es alguien…',['siempre llega tarde','en quien se puede confiar','que habla mucho','que trabaja solo'],1],
      [2,'reading','¿Por qué algunas empresas permiten el teletrabajo?',['Para cerrar oficinas','Para atraer buenos empleados','Para reducir salarios','Para evitar reuniones'],1,'Muchas empresas dejan que sus empleados trabajen desde casa dos o tres días por semana. Los directivos dicen que esta flexibilidad ayuda a atraer y mantener el talento, aunque algunos se preocupan por el trabajo en equipo.'],
      [2,'listening','¿Cuándo será la reunión?',['Hoy a las 15','Mañana a las 15','Mañana a las 17','La semana próxima'],1,'Hola a todos. La reunión de hoy a las tres está cancelada. Nos veremos mañana a la misma hora.'],
      [2,'grammar','Si mañana llueve, ___ en casa.',['nos quedamos','nos quedaremos','quedábamos ayer','quedar'],1],
      [3,'grammar','El puente ___ en 1998.',['construyó','fue construido','construye','es construir'],1],
      [3,'vocab','«Inevitable» significa…',['imposible','seguro que ocurrirá','muy caro','fácil de evitar'],1],
      [3,'reading','¿Cuál es la principal ventaja de los árboles urbanos según el texto?',['Dan fruta','Enfrían las calles','Atraen turistas','Bloquean el viento'],1,'Los investigadores descubrieron que las calles con árboles adultos pueden ser varios grados más frescas en verano. La sombra y el agua que liberan las hojas bajan la temperatura de las aceras y los edificios cercanos, reduciendo el uso del aire acondicionado.'],
      [3,'listening','¿Cuál es el mensaje principal?',['El ejercicio es caro','Un poco de ejercicio diario es eficaz','El gimnasio es mejor que caminar','La gente hace demasiado ejercicio'],1,'No necesitas una hora en el gimnasio. Los estudios muestran que veinte minutos de caminata rápida al día mejoran mucho la salud del corazón y el ánimo.'],
      [3,'grammar','Ella me preguntó dónde ___.',['vives','vivía','vivía yo ayer','vivir'],1],
      [4,'grammar','Rara vez ___ una voz tan bonita.',['he oído','oído he','oía he','oír yo'],0],
      [4,'vocab','«Mitigar» un problema significa…',['agravarlo','hacerlo menos grave','ignorarlo','explicarlo'],1],
      [4,'reading','¿Qué sugiere el autor sobre la nueva política?',['Lo resolvió todo','Ayudó, pero creó nuevas dificultades','Nunca se aplicó','Viene de otro país'],1,'Aunque la política logró reducir los tiempos de espera, trasladó la presión a las clínicas pequeñas, que ahora sufren escasez de personal que el plan original no había previsto.'],
      [4,'listening','¿Cómo se siente la persona?',['Totalmente segura','Cautelosamente optimista','Totalmente en contra','Indiferente'],1,'El plan tiene un potencial real y las primeras cifras son alentadoras. Aun así, yo no celebraría todavía: lo más difícil aún está por venir.'],
      [4,'grammar','Es importante que ___ más temprano.',['sales','salgas','salir','salías ayer'],1],
      [5,'grammar','___ tu ayuda, habríamos fracasado.',['Sin','A pesar de','Gracias','Entre'],0],
      [5,'vocab','«Su argumento quedó ___ por la falta de pruebas.»',['debilitado','subrayado','emprendido','entendido'],0],
      [5,'reading','El tono del autor es principalmente…',['abiertamente hostil','mesurado pero escéptico','entusiasta','nostálgico'],1,'Los partidarios presentan la reforma como transformadora, pero la evidencia sigue siendo, en el mejor de los casos, equívoca: los avances en un distrito se compensan con el estancamiento en otros, y las implicaciones fiscales a largo plazo apenas se han examinado.'],
      [5,'listening','¿Qué insinúa la persona?',['La decisión fue fácil','Los datos eran incompletos','Nadie discrepó','El proyecto terminó'],1,'Tuvimos que decidir con las cifras que teníamos, no con las que hubiéramos deseado. Quien diga que era evidente, simplemente no estaba en la sala.'],
      [5,'vocab','Un «conjunto de pruebas» se refiere a…',['un objeto físico','una colección de pruebas','pruebas débiles','pruebas secretas'],1]
    ]
  };

  let ptState = null;

  function ptLoad() {
    try { return JSON.parse(localStorage.getItem(PT_KEY) || 'null'); } catch (e) { return null; }
  }
  function ptSave(data) {
    try { localStorage.setItem(PT_KEY, JSON.stringify(data)); } catch (e) { /* تجاهل */ }
  }
  function ptPending() {
    const d = ptLoad();
    return (d && d.level && !d.revealed) ? d : null;
  }

  function updateTestButton() {
    const label = $('#hero-test-label');
    if (!label) return;
    const d = ptLoad();
    if (d && d.level && !d.revealed) label.textContent = t('oc_pt_btn_ready');
    else if (d && d.level && d.revealed) label.textContent = t('oc_pt_btn_level') + ' ' + d.level;
    else label.textContent = t('oc_pt_btn');
  }


  /* ── نموذج صغير قبل الاختبار + حالات الأدمن ── */
  const LEAD_KEY='ep-online-lead';
  function leadLoad(){ try{return JSON.parse(localStorage.getItem(LEAD_KEY))}catch(e){return null} }
  function leadSave(d){ try{localStorage.setItem(LEAD_KEY,JSON.stringify(d))}catch(e){} }
  async function leadUpsert(status, extraPatch){
    const lead=leadLoad(); if(!lead) return;
    const url='https://jftfvpultaqufhsekdle.supabase.co/rest/v1/program_registrations';
    const key='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpmdGZ2cHVsdGFxdWZoc2VrZGxlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM3NTI2NzMsImV4cCI6MjA5OTMyODY3M30.ep8b2omBGaN2qUB_XG8EE8XDhoRfAVAwnxOgEodEKBc';
    const extra=Object.assign({},lead.extra||{},extraPatch||{});
    lead.extra=extra; lead.status=status; leadSave(lead);
    const headers={apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'};
    if(lead.sent){
      const pr=await fetch(url+'?id=eq.'+encodeURIComponent(lead.id)+'&deleted_at=is.null',{method:'PATCH',headers,body:JSON.stringify({status:status,extra:extra,first_name:lead.firstname,last_name:lead.lastname,phone:lead.phone})});
      const rows=pr.ok?await pr.json().catch(()=>[]):[];
      if(!rows.length){ lead.sent=false; lead.id='onl'+Date.now().toString(36)+Math.random().toString(36).slice(2,7); leadSave(lead); return leadUpsert(status,extraPatch); }
    }else{
      const r=await fetch(url,{method:'POST',headers,body:JSON.stringify({id:lead.id,type:'online',first_name:lead.firstname,last_name:lead.lastname,phone:lead.phone,subjects:[],extra:extra,fee_amount:0,status:status,terms_accepted:true,created_at:new Date().toISOString()})});
      if(r.ok){ lead.sent=true; leadSave(lead); }
    }
  }
  function renderLeadForm(){
    const body=$('#test-body'); if(!body) return;
    const lead=leadLoad()||{};
    const L={ar:['الاسم *','اللقب *','رقم الهاتف *','التالي','بياناتك تُحفظ عند الضغط على التالي ليصلك فريقنا.'],
      en:['First name *','Last name *','Phone number *','Next','Your details are saved when you tap Next so our team can reach you.'],
      fr:['Prénom *','Nom *','Numéro de téléphone *','Suivant','Vos coordonnées sont enregistrées pour que notre équipe vous contacte.']}[currentLang]||[];
    body.innerHTML='<form id="oc-lead-form" class="oc-form" novalidate><div class="oc-form-grid">'+
      '<label class="oc-field"><span>'+L[0]+'</span><input id="lead-firstname" class="oc-input" required value="'+(lead.firstname||'')+'"></label>'+
      '<label class="oc-field"><span>'+L[1]+'</span><input id="lead-lastname" class="oc-input" required value="'+(lead.lastname||'')+'"></label>'+
      '<label class="oc-field"><span>'+L[2]+'</span><input id="lead-phone" class="oc-input" type="tel" inputmode="tel" required value="'+(lead.phone||'')+'" placeholder="05 XX XX XX XX"></label>'+
      '</div><p class="oc-pt-note">'+L[4]+'</p>'+
      '<button type="submit" class="ep-btn-primary oc-btn-primary" style="width:100%">'+L[3]+'</button></form>';
    $('#oc-lead-form').addEventListener('submit',async e=>{
      e.preventDefault();
      const fn=$('#lead-firstname').value.trim(), ln=$('#lead-lastname').value.trim(), ph=$('#lead-phone').value.trim();
      if(fn.length<2||ln.length<2||!/^\+?[0-9\s-]{8,17}$/.test(ph)){ showFeedback && 0; alert(t('oc_err_name')); return; }
      const old=leadLoad();
      const same=old&&old.phone===ph&&old.status!=='مسجل مبدئياً'&&old.status!=='مسجل نهائياً';
      leadSave({id:same?old.id:('onl'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)),
        firstname:fn,lastname:ln,phone:ph,sent:same?old.sent:false,extra:same?(old.extra||{}):{source:'placement-test'}});
      try{ await leadUpsert('مُهتم',{source:'placement-test',langType:{english:'English',french:'French',spanish:'Spanish'}[window._ptChosenLang]||window._ptChosenLang||''}); }catch(err){ console.error(err); }
      const d=ptLoad();
      if(d&&d.level&&!window._ptChosenLang) renderTestResult(d,true); else startPlacementTest(window._ptChosenLang||'english');
    });
  }

  function openTestModal() {
    const modal = $('#test-modal');
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderTestIntro();
  }
  function closeTestModal() {
    if (typeof ptGuardOff === 'function') ptGuardOff();
    const modal = $('#test-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
  }

  function ptLangName(lang) {
    return { english: t('oc_lang_en_name'), french: t('oc_lang_fr_name'), spanish: t('oc_lang_es_name') }[lang] || lang;
  }

  function renderTestIntro() {
    const body = $('#test-body');
    if (!body) return;
    body.innerHTML =
      '<p class="oc-pt-intro">' + t('oc_pt_intro') + '</p>' +
      '<div class="oc-pt-meta">' +
        '<span><i class="fa-solid fa-list-check" aria-hidden="true"></i>' + '10 ' + t('oc_pt_questions') + '</span>' +
        '<span><i class="fa-regular fa-clock" aria-hidden="true"></i>' + t('oc_pt_time') + '</span>' +
        '<span><i class="fa-solid fa-layer-group" aria-hidden="true"></i>A1 → B2</span>' +
      '</div>' +
      '<p class="oc-pt-choose">' + t('oc_pt_choose') + '</p>' +
      '<div class="oc-pt-langs">' +
        ['english', 'french', 'spanish'].map(l =>
          '<button type="button" class="oc-pt-lang" data-pt-lang="' + l + '">' +
            '<span class="oc-pt-lang-code">' + { english: 'EN', french: 'FR', spanish: 'ES' }[l] + '</span>' +
            '<span>' + ptLangName(l) + '</span>' +
            '<i class="fa-solid fa-arrow-left oc-pt-lang-arrow" aria-hidden="true"></i>' +
          '</button>').join('') +
      '</div>' +
      '<p class="oc-pt-note"><i class="fa-solid fa-lock" aria-hidden="true"></i> ' + t('oc_pt_gate_note') + '</p>' +
      '';
    $$('[data-pt-lang]', body).forEach(btn =>
      btn.addEventListener('click', () => { window._ptChosenLang=btn.dataset.ptLang; renderLeadForm(); }));
  }


  /* ── بروتوكول صارم لاختبار تحديد المستوى ── */
  let ptGuardOn = false;
  function ptActive() {
    const modal = $('#test-modal');
    return !!(ptState && modal && modal.classList.contains('open'));
  }
  function ptViolation() {
    if (!ptActive()) return;
    ptState = null;
    ptGuardOff();
    closeTestModal();
    let toast = document.getElementById('oc-pt-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'oc-pt-toast';
      toast.className = 'oc-pt-toast';
      toast.setAttribute('role', 'alert');
      document.body.appendChild(toast);
    }
    toast.textContent = t('oc_pt_violation');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 6000);
  }
  function ptOnVisibility() { if (document.hidden) ptViolation(); }
  function ptOnBlur() { ptViolation(); }
  function ptOnKey(e) {
    if (!ptActive()) return;
    const k = (e.key || '').toLowerCase();
    if (k === 'printscreen' || ((e.metaKey || e.ctrlKey) && e.shiftKey && (k === 's' || k === '3' || k === '4' || k === '5'))) {
      e.preventDefault();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText('').catch(() => {});
      ptViolation();
    }
  }
  function ptBlock(e) { if (ptActive()) e.preventDefault(); }
  const PT_GUARD_ENABLED=false; /* بروتوكول الحماية موقوف مؤقتاً بطلب المستخدم 2026-12-26 */
  function ptGuardOnFn() {
    if (!PT_GUARD_ENABLED) return;
    if (ptGuardOn) return;
    ptGuardOn = true;
    document.addEventListener('visibilitychange', ptOnVisibility);
    window.addEventListener('blur', ptOnBlur);
    window.addEventListener('pagehide', ptOnBlur);
    document.addEventListener('keyup', ptOnKey, true);
    document.addEventListener('keydown', ptOnKey, true);
    document.addEventListener('contextmenu', ptBlock, true);
    document.addEventListener('copy', ptBlock, true);
    document.addEventListener('dragstart', ptBlock, true);
    document.body.classList.add('oc-pt-locked');
  }
  function ptGuardOff() {
    if (!ptGuardOn) return;
    ptGuardOn = false;
    document.removeEventListener('visibilitychange', ptOnVisibility);
    window.removeEventListener('blur', ptOnBlur);
    window.removeEventListener('pagehide', ptOnBlur);
    document.removeEventListener('keyup', ptOnKey, true);
    document.removeEventListener('keydown', ptOnKey, true);
    document.removeEventListener('contextmenu', ptBlock, true);
    document.removeEventListener('copy', ptBlock, true);
    document.removeEventListener('dragstart', ptBlock, true);
    document.body.classList.remove('oc-pt-locked');
  }


  /* ═══ اختبار اجتياز المستويات: A1→A2→A1+→A2+→B1→B2 ═══
     10 أسئلة كتابة لكل مستوى، الاجتياز بـ8 صح أو أكثر،
     فرصة إعادة واحدة لكل مستوى، 30 ثانية لكل سؤال في المستويات الأولى و40 في الباقي. */
  const PT_SEQ = ['A1','A2','A2+','B1','B1+','B2'];
  const PT_WRITE = {"english": {"A1": [["She ___ a teacher. (be)", ["is"]], ["I ___ from Algeria. (be)", ["am"]], ["They ___ students. (be)", ["are"]], ["He ___ a car. (have)", ["has"]], ["We ___ English every day. (study)", ["study"]], ["The opposite of 'hot' is ___.", ["cold"]], ["I have two ___. (child)", ["children"]], ["She ___ to school by bus. (go)", ["goes"]], ["This is ___ apple. (a/an)", ["an"]], ["My mother ___ cooking now. (be)", ["is"]]], "A2": [["Yesterday we ___ to the beach. (go)", ["went"]], ["She ___ TV last night. (watch)", ["watched"]], ["This book is ___ than that one. (easy)", ["easier"]], ["I am ___ than my brother. (tall)", ["taller"]], ["They ___ football yesterday. (play)", ["played"]], ["He didn't ___ to school. (go)", ["go"]], ["We were ___ dinner at 8 pm. (have)", ["having"]], ["Can I ___ your pen, please? (borrow/lend)", ["borrow"]], ["She speaks English ___. (good)", ["well"]], ["There isn't ___ milk in the fridge. (some/any)", ["any"]]], "B1+": [["I have lived here ___ 2019. (for/since)", ["since"]], ["She has ___ finished her homework. (already/yet)", ["already"]], ["Have you ever ___ to London? (be)", ["been"]], ["He is the ___ student in class. (good)", ["best"]], ["We must ___ quiet in the library. (be)", ["be"]], ["You ___ smoke here. It's forbidden. (mustn't/don't have to)", ["mustn't", "must not"]], ["The film was very ___. I loved it. (interest)", ["interesting"]], ["I was ___ by the long journey. (tire)", ["tired"]], ["She runs ___ than me. (fast)", ["faster"]], ["If it rains, we ___ at home. (stay)", ["will stay", "'ll stay"]]], "A2+": [["I ___ my keys. I can't find them. (lose)", ["have lost", "'ve lost"]], ["She ___ in Algiers for ten years. (live)", ["has lived", "has been living"]], ["The bridge ___ in 1998. (build)", ["was built"]], ["This room ___ every day. (clean)", ["is cleaned"]], ["He asked me where I ___. (live)", ["lived"]], ["She told me she ___ busy. (be)", ["was"]], ["You ___ see a doctor. You look ill. (should/mustn't)", ["should"]], ["I'm looking forward ___ seeing you. (to/for)", ["to"]], ["He's interested ___ music. (in/on)", ["in"]], ["The man ___ lives next door is a doctor. (who/which)", ["who"]]], "B1": [["If I ___ rich, I would travel the world. (be)", ["were", "was"]], ["I wish I ___ more time. (have)", ["had"]], ["By this time tomorrow, we ___ in Oran. (be)", ["will be"]], ["She suggested ___ early. (leave)", ["leaving"]], ["He denied ___ the money. (take)", ["taking"]], ["The report must ___ by Friday. (finish)", ["be finished"]], ["Despite ___ tired, he finished the work. (be)", ["being"]], ["Hardly had we arrived ___ it started to rain. (when/than)", ["when"]], ["She speaks as if she ___ everything. (know)", ["knew"]], ["I'd rather you ___ here. (stay)", ["stayed"]]], "B2": [["Rarely ___ such a beautiful voice. (I have heard / have I heard)", ["have i heard"]], ["___ for your help, we would have failed. (Had it not been / If it was not)", ["had it not been"]], ["The doctor suggested that he ___ more rest. (get)", ["get"]], ["No sooner had he left ___ the phone rang. (than/when)", ["than"]], ["She is believed ___ abroad. (live)", ["to live"]], ["He acted as though he ___ the boss. (be)", ["were", "was"]], ["___ the bad weather, the match continued. (Despite/Although)", ["despite"]], ["It is high time we ___ home. (go)", ["went"]], ["The more you practise, the ___ you become. (good)", ["better"]], ["He denied ___ anything about the plan. (know)", ["knowing"]]]}, "french": {"A1": [["Elle ___ étudiante. (être)", ["est"]], ["Je ___ algérien. (être)", ["suis"]], ["Ils ___ professeurs. (être)", ["sont"]], ["Il ___ une voiture. (avoir)", ["a"]], ["Nous ___ le français. (étudier)", ["étudions", "etudions"]], ["Le contraire de « grand » est ___.", ["petit"]], ["J'ai deux ___. (enfant)", ["enfants"]], ["Elle ___ à l'école en bus. (aller)", ["va"]], ["C'est ___ pomme. (un/une)", ["une"]], ["Ma mère ___ la cuisine maintenant. (faire)", ["fait"]]], "A2": [["Hier, nous ___ à la plage. (aller)", ["sommes allés", "sommes alles"]], ["Elle ___ la télé hier soir. (regarder)", ["a regardé", "a regarde"]], ["Ce livre est ___ que l'autre. (facile)", ["plus facile"]], ["Je suis ___ que mon frère. (grand)", ["plus grand"]], ["Ils ___ au football hier. (jouer)", ["ont joué", "ont joue"]], ["Il n'___ pas allé à l'école. (être)", ["est"]], ["Nous ___ en train de dîner à 20h. (être)", ["étions", "etions"]], ["Je peux ___ ton stylo ? (emprunter/prêter)", ["emprunter"]], ["Elle parle ___ français. (bon)", ["bien"]], ["Il n'y a pas ___ lait. (du/de)", ["de"]]], "B1+": [["J'habite ici ___ 2019. (depuis/pendant)", ["depuis"]], ["Elle a ___ fini ses devoirs. (déjà/encore)", ["déjà", "deja"]], ["Tu ___ déjà allé à Paris ? (être)", ["es"]], ["C'est le ___ élève de la classe. (bon)", ["meilleur"]], ["Il faut ___ silencieux. (être)", ["être", "etre"]], ["Tu ne ___ pas fumer ici. (devoir)", ["dois"]], ["Le film était très ___. (intéressant)", ["intéressant", "interessant"]], ["J'étais ___ par le voyage. (fatiguer)", ["fatigué", "fatigue"]], ["Elle court ___ que moi. (vite)", ["plus vite"]], ["S'il pleut, nous ___ à la maison. (rester)", ["resterons"]]], "A2+": [["J'___ mes clés. (perdre)", ["ai perdu"]], ["Elle ___ à Alger depuis dix ans. (habiter)", ["habite"]], ["Le pont ___ en 1998. (construire)", ["a été construit", "a ete construit"]], ["Cette chambre ___ chaque jour. (nettoyer)", ["est nettoyée", "est nettoyee"]], ["Il m'a demandé où j'___. (habiter)", ["habitais"]], ["Elle m'a dit qu'elle ___ occupée. (être)", ["était", "etait"]], ["Tu ___ voir un médecin. (devoir)", ["devrais"]], ["J'ai hâte ___ te voir. (de/à)", ["de"]], ["Il s'intéresse ___ la musique. (à/de)", ["à", "a"]], ["L'homme ___ habite à côté est médecin. (qui/que)", ["qui"]]], "B1": [["Si j'___ riche, je voyagerais. (être)", ["étais", "etais"]], ["Je voudrais ___ plus de temps. (avoir)", ["avoir"]], ["Demain à cette heure, nous ___ à Oran. (être)", ["serons"]], ["Elle a suggéré ___ tôt. (partir)", ["de partir"]], ["Il a nié ___ l'argent. (prendre)", ["avoir pris"]], ["Le rapport doit ___ avant vendredi. (finir)", ["être fini", "etre fini"]], ["Malgré ___ fatigué, il a fini. (être)", ["être", "etre"]], ["À peine étions-nous arrivés ___ il a plu. (que/quand)", ["quand", "que"]], ["Elle parle comme si elle ___ tout. (savoir)", ["savait"]], ["Je préfère que tu ___ ici. (rester)", ["restes"]]], "B2": [["Rarement ___ une si belle voix. (j'ai entendu / ai-je entendu)", ["ai-je entendu"]], ["___ ton aide, nous aurions échoué. (Sans/Malgré)", ["sans"]], ["Il faut que tu ___ plus tôt. (partir)", ["partes"]], ["À peine était-il parti ___ le téléphone a sonné. (que/quand)", ["que"]], ["On croit qu'elle ___ à l'étranger. (vivre)", ["vit"]], ["Il agit comme s'il ___ le chef. (être)", ["était", "etait"]], ["___ le mauvais temps, le match a continué. (Malgré/Bien que)", ["malgré", "malgre"]], ["Il est grand temps que nous ___ . (partir)", ["partions"]], ["Plus tu pratiques, ___ tu deviens. (bon)", ["meilleur"]], ["Il a nié ___ le plan. (connaître)", ["connaître", "connaitre"]]]}, "spanish": {"A1": [["Ella ___ estudiante. (ser)", ["es"]], ["Yo ___ argelino. (ser)", ["soy"]], ["Ellos ___ profesores. (ser)", ["son"]], ["Él ___ un coche. (tener)", ["tiene"]], ["Nosotros ___ español. (estudiar)", ["estudiamos"]], ["El contrario de «grande» es ___.", ["pequeño", "pequeno"]], ["Tengo dos ___. (niño)", ["niños", "ninos"]], ["Ella ___ a la escuela en autobús. (ir)", ["va"]], ["Es ___ manzana. (un/una)", ["una"]], ["Mi madre ___ cocinando ahora. (estar)", ["está", "esta"]]], "A2": [["Ayer ___ a la playa. (ir)", ["fuimos"]], ["Ella ___ la televisión anoche. (mirar)", ["miró", "miro"]], ["Este libro es ___ que el otro. (fácil)", ["más fácil", "mas facil"]], ["Soy ___ que mi hermano. (alto)", ["más alto", "mas alto"]], ["Ellos ___ al fútbol ayer. (jugar)", ["jugaron"]], ["Él no ___ a la escuela. (ir)", ["fue"]], ["Nosotros ___ cenando a las ocho. (estar)", ["estábamos", "estabamos"]], ["¿Puedo ___ tu bolígrafo? (pedir prestado/prestar)", ["pedir prestado"]], ["Ella habla ___ español. (bueno)", ["bien"]], ["No hay ___ leche. (algo/nada)", ["nada"]]], "B1+": [["Vivo aquí ___ 2019. (desde/durante)", ["desde"]], ["Ella ya ___ terminado. (haber)", ["ha"]], ["¿___ estado en Madrid? (haber)", ["has"]], ["Es el ___ alumno de la clase. (bueno)", ["mejor"]], ["Hay que ___ en silencio. (estar)", ["estar"]], ["No ___ fumar aquí. (deber)", ["debes"]], ["La película fue muy ___. (interesante)", ["interesante"]], ["Estaba ___ por el viaje. (cansar)", ["cansado"]], ["Ella corre ___ que yo. (rápido)", ["más rápido", "mas rapido"]], ["Si llueve, ___ en casa. (quedarse)", ["nos quedaremos"]]], "A2+": [["___ mis llaves. (perder)", ["he perdido"]], ["Ella ___ en Argel desde hace diez años. (vivir)", ["vive"]], ["El puente ___ en 1998. (construir)", ["fue construido"]], ["Esta habitación ___ cada día. (limpiar)", ["se limpia", "es limpiada"]], ["Me preguntó dónde ___. (vivir)", ["vivía", "vivia"]], ["Me dijo que ___ ocupada. (estar)", ["estaba"]], ["___ ver a un médico. (deber)", ["deberías", "deberias"]], ["Tengo ganas ___ verte. (de/a)", ["de"]], ["Le interesa ___ música. (la/el)", ["la"]], ["El hombre ___ vive al lado es médico. (que/quien)", ["que"]]], "B1": [["Si ___ rico, viajaría. (ser)", ["fuera"]], ["Quisiera ___ más tiempo. (tener)", ["tener"]], ["Mañana a esta hora ___ en Orán. (estar)", ["estaremos"]], ["Ella sugirió ___ temprano. (salir)", ["salir"]], ["Él negó ___ el dinero. (tomar)", ["haber tomado"]], ["El informe debe ___ antes del viernes. (terminar)", ["estar terminado", "terminarse"]], ["A pesar de ___ cansado, terminó. (estar)", ["estar"]], ["Apenas llegamos ___ empezó a llover. (cuando/que)", ["cuando"]], ["Habla como si ___ todo. (saber)", ["supiera"]], ["Prefiero que ___ aquí. (quedarse)", ["te quedes"]]], "B2": [["Rara vez ___ una voz tan bonita. (he oído)", ["he oído", "he oido"]], ["___ tu ayuda, habríamos fracasado. (Sin/A pesar de)", ["sin"]], ["Es importante que ___ más temprano. (salir)", ["salgas"]], ["Apenas salió ___ sonó el teléfono. (cuando/que)", ["cuando"]], ["Se cree que ella ___ en el extranjero. (vivir)", ["vive"]], ["Actúa como si ___ el jefe. (ser)", ["fuera"]], ["___ el mal tiempo, el partido continuó. (A pesar de/Aunque)", ["a pesar de"]], ["Ya es hora de que ___ . (irse)", ["nos vayamos"]], ["Cuanto más practicas, ___ eres. (bueno)", ["mejor"]], ["Negó ___ el plan. (conocer)", ["conocer"]]]}}
;
  const PT_READ = {"english": {"A1": [["Sara is a nurse. She works in a hospital.", "Where does Sara work?", ["In a school", "In a hospital", "In a shop", "At home"], 1], ["Tom has a red car and a blue bike.", "What colour is Tom's car?", ["Blue", "Green", "Red", "Black"], 2], ["Ali gets up at six and goes to school at seven.", "When does Ali go to school?", ["At six", "At seven", "At eight", "At nine"], 1], ["The cat is under the table.", "Where is the cat?", ["On the table", "Under the table", "Behind the door", "In the garden"], 1], ["Lina likes apples and bananas.", "What does Lina like?", ["Oranges", "Apples and bananas", "Grapes", "Bread"], 1]], "A2": [["The library closes at 4 pm on Friday.", "When does the library close on Friday?", ["At 5 pm", "At 6 pm", "At 4 pm", "At 8 pm"], 2], ["This jacket was $50, now it is $40.", "How much is the jacket now?", ["$30", "$40", "$50", "$60"], 1], ["Omar travelled to Oran last week by train.", "How did Omar travel?", ["By bus", "By car", "By train", "By plane"], 2], ["Nadia was cooking when I arrived.", "What was Nadia doing?", ["Sleeping", "Cooking", "Reading", "Working"], 1], ["The museum is bigger than the library.", "Which is bigger?", ["The library", "The museum", "Both equal", "Not said"], 1]], "B1+": [["I have lived in Algiers since 2019.", "Since when has he lived in Algiers?", ["2018", "2019", "2020", "2021"], 1], ["She has already finished her homework.", "Has she finished?", ["No", "Yes, already", "Not yet", "Tomorrow"], 1], ["If it rains tomorrow, we will stay at home.", "What will they do if it rains?", ["Go out", "Stay at home", "Travel", "Play outside"], 1], ["He is the best student in the class.", "Who is the best student?", ["The teacher", "He is", "His brother", "Nobody"], 1], ["You mustn't smoke in the hospital.", "What is forbidden?", ["Eating", "Smoking", "Talking", "Walking"], 1]], "A2+": [["The bridge was built in 1998.", "When was the bridge built?", ["1989", "1998", "2008", "2018"], 1], ["He asked me where I lived.", "What did he ask?", ["My name", "Where I lived", "My age", "The time"], 1], ["I'm interested in music and art.", "What is he interested in?", ["Sport", "Music and art", "Cars", "Cooking"], 1], ["The man who lives next door is a doctor.", "What is the man's job?", ["Teacher", "Doctor", "Driver", "Cook"], 1], ["She has been learning English for two years.", "How long has she been learning?", ["One year", "Two years", "Three years", "Ten years"], 1]], "B1": [["If I were rich, I would travel the world.", "Is he rich?", ["Yes", "No", "Maybe", "Not said"], 1], ["Despite being tired, he finished the work.", "Did he finish?", ["No", "Yes", "Tomorrow", "Never"], 1], ["She suggested leaving early.", "What did she suggest?", ["Staying late", "Leaving early", "Cancelling", "Waiting"], 1], ["Hardly had we arrived when it started to rain.", "What happened after they arrived?", ["Sun came out", "It rained", "They left", "They ate"], 1], ["I'd rather you stayed here.", "What does he prefer?", ["You leave", "You stay", "You call", "You wait"], 1]], "B2": [["Rarely have I heard such a beautiful voice.", "How often has he heard such a voice?", ["Often", "Rarely", "Never", "Daily"], 1], ["Had it not been for your help, we would have failed.", "Did they fail?", ["Yes", "No, thanks to the help", "Maybe", "Tomorrow"], 1], ["She is believed to live abroad.", "Where is she believed to live?", ["At home", "Abroad", "In Algiers", "Nowhere"], 1], ["Despite the bad weather, the match continued.", "Did the match stop?", ["Yes", "No", "Postponed", "Cancelled"], 1], ["The more you practise, the better you become.", "What improves you?", ["Rest", "Practice", "Luck", "Money"], 1]]}, "french": {"A1": [["Sara est infirmière. Elle travaille dans un hôpital.", "Où travaille Sara ?", ["Dans une école", "Dans un hôpital", "Dans un magasin", "À la maison"], 1], ["Tom a une voiture rouge.", "De quelle couleur est la voiture ?", ["Bleue", "Verte", "Rouge", "Noire"], 2], ["Ali se lève à six heures.", "À quelle heure se lève Ali ?", ["À cinq heures", "À six heures", "À sept heures", "À huit heures"], 1], ["Le chat est sous la table.", "Où est le chat ?", ["Sur la table", "Sous la table", "Dans le jardin", "Derrière la porte"], 1], ["Lina aime les pommes.", "Qu'aime Lina ?", ["Les oranges", "Les pommes", "Les raisins", "Le pain"], 1]], "A2": [["La bibliothèque ferme à 16h le vendredi.", "À quelle heure ferme-t-elle le vendredi ?", ["À 17h", "À 18h", "À 16h", "À 20h"], 2], ["Cette veste coûtait 50 euros, maintenant 40.", "Combien coûte-t-elle maintenant ?", ["30 euros", "40 euros", "50 euros", "60 euros"], 1], ["Omar est allé à Oran en train.", "Comment a voyagé Omar ?", ["En bus", "En voiture", "En train", "En avion"], 2], ["Nadia cuisinait quand je suis arrivé.", "Que faisait Nadia ?", ["Elle dormait", "Elle cuisinait", "Elle lisait", "Elle travaillait"], 1], ["Le musée est plus grand que la bibliothèque.", "Lequel est plus grand ?", ["La bibliothèque", "Le musée", "Les deux", "On ne sait pas"], 1]], "B1+": [["J'habite à Alger depuis 2019.", "Depuis quand habite-t-il à Alger ?", ["2018", "2019", "2020", "2021"], 1], ["Elle a déjà fini ses devoirs.", "A-t-elle fini ?", ["Non", "Oui, déjà", "Pas encore", "Demain"], 1], ["S'il pleut demain, nous resterons à la maison.", "Que feront-ils s'il pleut ?", ["Sortir", "Rester à la maison", "Voyager", "Jouer dehors"], 1], ["C'est le meilleur élève de la classe.", "Qui est le meilleur élève ?", ["Le professeur", "Lui", "Son frère", "Personne"], 1], ["Tu ne dois pas fumer à l'hôpital.", "Qu'est-ce qui est interdit ?", ["Manger", "Fumer", "Parler", "Marcher"], 1]], "A2+": [["Le pont a été construit en 1998.", "Quand le pont a-t-il été construit ?", ["1989", "1998", "2008", "2018"], 1], ["Il m'a demandé où j'habitais.", "Qu'a-t-il demandé ?", ["Mon nom", "Où j'habitais", "Mon âge", "L'heure"], 1], ["Je m'intéresse à la musique.", "À quoi s'intéresse-t-il ?", ["Au sport", "À la musique", "Aux voitures", "À la cuisine"], 1], ["L'homme qui habite à côté est médecin.", "Quel est son métier ?", ["Professeur", "Médecin", "Chauffeur", "Cuisinier"], 1], ["Elle apprend l'anglais depuis deux ans.", "Depuis combien de temps ?", ["Un an", "Deux ans", "Trois ans", "Dix ans"], 1]], "B1": [["Si j'étais riche, je voyagerais.", "Est-il riche ?", ["Oui", "Non", "Peut-être", "On ne sait pas"], 1], ["Malgré sa fatigue, il a fini le travail.", "A-t-il fini ?", ["Non", "Oui", "Demain", "Jamais"], 1], ["Elle a suggéré de partir tôt.", "Qu'a-t-elle suggéré ?", ["Rester tard", "Partir tôt", "Annuler", "Attendre"], 1], ["À peine étions-nous arrivés qu'il a plu.", "Que s'est-il passé ?", ["Le soleil", "Il a plu", "Ils sont partis", "Ils ont mangé"], 1], ["Je préfère que tu restes ici.", "Que préfère-t-il ?", ["Que tu partes", "Que tu restes", "Que tu appelles", "Que tu attendes"], 1]], "B2": [["Rarement ai-je entendu une si belle voix.", "À quelle fréquence ?", ["Souvent", "Rarement", "Jamais", "Chaque jour"], 1], ["Sans ton aide, nous aurions échoué.", "Ont-ils échoué ?", ["Oui", "Non, grâce à l'aide", "Peut-être", "Demain"], 1], ["On croit qu'elle vit à l'étranger.", "Où vit-elle ?", ["À la maison", "À l'étranger", "À Alger", "Nulle part"], 1], ["Malgré le mauvais temps, le match a continué.", "Le match s'est-il arrêté ?", ["Oui", "Non", "Reporté", "Annulé"], 1], ["Plus tu pratiques, meilleur tu deviens.", "Qu'est-ce qui t'améliore ?", ["Le repos", "La pratique", "La chance", "L'argent"], 1]]}, "spanish": {"A1": [["Sara es enfermera. Trabaja en un hospital.", "¿Dónde trabaja Sara?", ["En una escuela", "En un hospital", "En una tienda", "En casa"], 1], ["Tom tiene un coche rojo.", "¿De qué color es el coche?", ["Azul", "Verde", "Rojo", "Negro"], 2], ["Ali se levanta a las seis.", "¿A qué hora se levanta Ali?", ["A las cinco", "A las seis", "A las siete", "A las ocho"], 1], ["El gato está debajo de la mesa.", "¿Dónde está el gato?", ["Sobre la mesa", "Debajo de la mesa", "En el jardín", "Detrás de la puerta"], 1], ["A Lina le gustan las manzanas.", "¿Qué le gusta a Lina?", ["Las naranjas", "Las manzanas", "Las uvas", "El pan"], 1]], "A2": [["La biblioteca cierra a las 16 el viernes.", "¿A qué hora cierra el viernes?", ["A las 17", "A las 18", "A las 16", "A las 20"], 2], ["Esta chaqueta costaba 50 euros, ahora 40.", "¿Cuánto cuesta ahora?", ["30 euros", "40 euros", "50 euros", "60 euros"], 1], ["Omar fue a Orán en tren.", "¿Cómo viajó Omar?", ["En autobús", "En coche", "En tren", "En avión"], 2], ["Nadia estaba cocinando cuando llegué.", "¿Qué hacía Nadia?", ["Dormía", "Cocinaba", "Leía", "Trabajaba"], 1], ["El museo es más grande que la biblioteca.", "¿Cuál es más grande?", ["La biblioteca", "El museo", "Ambos", "No se sabe"], 1]], "B1+": [["Vivo en Argel desde 2019.", "¿Desde cuándo vive en Argel?", ["2018", "2019", "2020", "2021"], 1], ["Ella ya ha terminado sus deberes.", "¿Ha terminado?", ["No", "Sí, ya", "Todavía no", "Mañana"], 1], ["Si llueve mañana, nos quedaremos en casa.", "¿Qué harán si llueve?", ["Salir", "Quedarse en casa", "Viajar", "Jugar fuera"], 1], ["Es el mejor alumno de la clase.", "¿Quién es el mejor alumno?", ["El profesor", "Él", "Su hermano", "Nadie"], 1], ["No debes fumar en el hospital.", "¿Qué está prohibido?", ["Comer", "Fumar", "Hablar", "Caminar"], 1]], "A2+": [["El puente fue construido en 1998.", "¿Cuándo fue construido el puente?", ["1989", "1998", "2008", "2018"], 1], ["Me preguntó dónde vivía.", "¿Qué preguntó?", ["Mi nombre", "Dónde vivía", "Mi edad", "La hora"], 1], ["Me interesa la música.", "¿Qué le interesa?", ["El deporte", "La música", "Los coches", "La cocina"], 1], ["El hombre que vive al lado es médico.", "¿Cuál es su profesión?", ["Profesor", "Médico", "Conductor", "Cocinero"], 1], ["Ella aprende inglés desde hace dos años.", "¿Desde hace cuánto?", ["Un año", "Dos años", "Tres años", "Diez años"], 1]], "B1": [["Si fuera rico, viajaría.", "¿Es rico?", ["Sí", "No", "Quizás", "No se sabe"], 1], ["A pesar de estar cansado, terminó el trabajo.", "¿Terminó?", ["No", "Sí", "Mañana", "Nunca"], 1], ["Ella sugirió salir temprano.", "¿Qué sugirió?", ["Quedarse tarde", "Salir temprano", "Cancelar", "Esperar"], 1], ["Apenas llegamos, empezó a llover.", "¿Qué pasó?", ["Salió el sol", "Llovió", "Se fueron", "Comieron"], 1], ["Prefiero que te quedes aquí.", "¿Qué prefiere?", ["Que te vayas", "Que te quedes", "Que llames", "Que esperes"], 1]], "B2": [["Rara vez he oído una voz tan bonita.", "¿Con qué frecuencia?", ["A menudo", "Rara vez", "Nunca", "Cada día"], 1], ["Sin tu ayuda, habríamos fracasado.", "¿Fracasaron?", ["Sí", "No, gracias a la ayuda", "Quizás", "Mañana"], 1], ["Se cree que ella vive en el extranjero.", "¿Dónde vive?", ["En casa", "En el extranjero", "En Argel", "En ninguna parte"], 1], ["A pesar del mal tiempo, el partido continuó.", "¿Se detuvo el partido?", ["Sí", "No", "Aplazado", "Cancelado"], 1], ["Cuanto más practicas, mejor eres.", "¿Qué te mejora?", ["El descanso", "La práctica", "La suerte", "El dinero"], 1]]}}
;
  const PT_PARTS = {"A1": [{"part": 1, "title": "Personal Information", "questions": [["My name _____ Ahmed.", ["am", "is", "are"], 1], ["Where _____ you from?", ["are", "is", "am"], 0], ["Sarah is my friend. _____ is 20 years old.", ["He", "It", "She"], 2], ["I _____ from Algeria.", ["am", "is", "are"], 0], ["What _____ your phone number?", ["am", "is", "are"], 1], ["They _____ students at the university.", ["is", "am", "are"], 2], ["This is Ali. _____ surname is Mohammed.", ["His", "Her", "Their"], 0], ["I live in Algiers. _____ city is beautiful.", ["Your", "My", "His"], 1], ["How old _____ your sister?", ["are", "am", "is"], 2], ["Choose the correct question.", ["What your name is?", "What is your name?", "What are your name?"], 1]]}, {"part": 2, "title": "Family", "questions": [["My mother's mother is my _____.", ["aunt", "grandmother", "sister"], 1], ["My father's brother is my _____.", ["uncle", "cousin", "nephew"], 0], ["Ahmed and I have the same parents. He is my _____.", ["father", "brother", "grandfather"], 1], ["My parents have three children. I have two _____.", ["siblings", "uncles", "grandparents"], 0], ["This is Mary and _____ husband, John.", ["his", "her", "their"], 1], ["My parents _____ very kind.", ["is", "am", "are"], 2], ["My sister _____ two children.", ["have", "has", "having"], 1], ["My uncle's daughter is my _____.", ["cousin", "niece", "grandmother"], 0], ["My father is married to my _____.", ["aunt", "mother", "sister"], 1], ["This is my brother. _____ name is Omar.", ["Her", "His", "Their"], 1]]}, {"part": 3, "title": "Daily Routine", "questions": [["I _____ up at seven o'clock every morning.", ["wake", "wakes", "waking"], 0], ["She _____ breakfast at 8 a.m.", ["have", "has", "having"], 1], ["My father _____ to work by car.", ["go", "going", "goes"], 2], ["We _____ TV in the evening.", ["watch", "watches", "watching"], 0], ["He _____ drink coffee in the morning.", ["don't", "doesn't", "isn't"], 1], ["_____ you go to school every day?", ["Does", "Are", "Do"], 2], ["My sister _____ gets up late. She always wakes up at 6 a.m. every day.", ["always", "never", "sometimes"], 1], ["I brush my teeth _____ I go to bed.", ["after", "before", "because"], 1], ["We have English classes _____ Mondays.", ["in", "at", "on"], 2], ["He goes to bed _____ 10 o'clock.", ["at", "in", "on"], 0], ["Which sentence is correct?", ["She go to school by bus.", "She goes to school by bus.", "She going to school by bus."], 1], ["I usually _____ my homework after school.", ["do", "make", "play"], 0], ["What do you do _____ the morning?", ["at", "on", "in"], 2], ["After lunch, I _____ a short rest.", ["take", "do", "make"], 0], ["Which word means \"not often\"?", ["Always", "Rarely", "Usually"], 1]]}, {"part": 4, "title": "Hobbies and Free Time Activities", "questions": [["I _____ football every weekend.", ["play", "do", "go"], 0], ["My friends _____ swimming in summer.", ["play", "go", "do"], 1], ["She enjoys _____ books in her free time.", ["read", "reads", "reading"], 2], ["I love _____ music.", ["listen", "listening to", "listens to"], 1], ["My brother hates _____ early.", ["getting up", "get up", "gets up"], 0], ["Which activity goes with the verb \"do\"?", ["Football", "Karate", "Swimming"], 1], ["I don't mind _____ the house.", ["clean", "cleans", "cleaning"], 2], ["She likes dancing _____ it makes her happy.", ["because", "but", "or"], 0], ["Which sentence expresses a dislike?", ["I enjoy cooking.", "I prefer reading.", "I can't stand running."], 2], ["My favourite free-time activity is _____ video games.", ["play", "playing", "plays"], 1], ["I _____ going to the cinema than watching TV at home.", ["prefer", "prefers", "preferring"], 0], ["Which activity goes with the verb \"go\"?", ["Chess", "Shopping", "Homework"], 1], ["Ali likes football, _____ he doesn't like basketball.", ["because", "and", "but"], 2]]}, {"part": 5, "title": "House", "questions": [["We cook food in the _____.", ["bedroom", "kitchen", "bathroom"], 1], ["There _____ a sofa in the living room.", ["is", "are", "am"], 0], ["There _____ three bedrooms in my house.", ["is", "am", "are"], 2], ["We sleep in the _____.", ["kitchen", "bedroom", "garden"], 1], ["There isn't _____ television in my bedroom.", ["a", "an", "some"], 0], ["I can see _____ orange chair in the living room.", ["a", "an", "the"], 1], ["The books are _____ the table.", ["on", "between", "under"], 0], ["The cat is _____ the table. You cannot see it because the table is above it.", ["on", "under", "next to"], 1], ["My house has two _____.", ["bathroom", "bathrooms", "bathroomes"], 1], ["This is my bedroom. It is _____ small room.", ["a", "an", "some"], 0], ["There _____ any chairs in the kitchen.", ["isn't", "aren't", "am not"], 1], ["The sofa is _____ the TV and the window.", ["between", "under", "behind"], 0], ["Which item of furniture do we use for sleeping?", ["Wardrobe", "Bed", "Table"], 1], ["My clothes are in the _____.", ["fridge", "wardrobe", "cooker"], 1], ["We wash our hands in the _____.", ["sink", "bed", "sofa"], 0]]}, {"part": 6, "title": "City and Directions", "questions": [["You can borrow books from a _____.", ["library", "hospital", "bakery"], 0], ["If you are ill, you should go to the _____.", ["stadium", "hospital", "restaurant"], 1], ["You can buy bread at the _____.", ["bakery", "bank", "library"], 0], ["The bank is _____ the supermarket. They are on opposite sides of the street.", ["next to", "opposite", "between"], 1], ["Turn _____ at the traffic lights to find the school.", ["left", "straight", "between"], 0], ["Go _____ ahead, then turn right.", ["opposite", "straight", "behind"], 1], ["You can take a bus from the _____.", ["bus station", "cinema", "pharmacy"], 0], ["The school is _____ the mosque and the park.", ["between", "under", "inside"], 0], ["Excuse me, how can I _____ to the post office?", ["get", "getting", "gets"], 0], ["You can buy medicine at a _____.", ["pharmacy", "stadium", "museum"], 0], ["Which place can you visit to watch a film?", ["Cinema", "Hospital", "Bank"], 0], ["The supermarket is _____ the school. They are beside each other.", ["next to", "behind", "opposite"], 0]]}, {"part": 7, "title": "Essential A1 Grammar", "questions": [["I have _____ apple in my bag.", ["a", "an", "the"], 1], ["She has _____ dog and two cats.", ["a", "an", "some"], 0], ["There are five _____ in the classroom.", ["child", "childs", "children"], 2], ["My _____ are very friendly.", ["friend", "friends", "friend's"], 1], ["This is _____ book. It belongs to me.", ["mine", "my", "me"], 1], ["_____ is my brother over there.", ["These", "Those", "That"], 2], ["_____ are my new shoes.", ["This", "These", "That"], 1], ["My sister _____ swim very well.", ["can", "cans", "is"], 0], ["_____ you speak English?", ["Are", "Do", "Can"], 2], ["I _____ cook, but I can make a sandwich.", ["can't", "don't", "am not"], 0], ["My parents _____ a big house.", ["has got", "have got", "got has"], 1], ["_____ she got a brother?", ["Have", "Is", "Has"], 2], ["This is _____ car. It belongs to Ahmed.", ["Ahmed's", "Ahmeds", "Ahmeds'"], 0], ["The opposite of \"expensive\" is _____.", ["cheap", "beautiful", "difficult"], 0], ["My house is _____ than your house.", ["big", "bigger", "biggest"], 1]]}, {"part": 8, "title": "General Vocabulary and Everyday English", "questions": [["I am very _____ because I didn't sleep last night.", ["tired", "hungry", "thirsty"], 0], ["Would you like _____ water?", ["any", "some", "a"], 1], ["There aren't _____ eggs in the fridge.", ["some", "a", "any"], 2], ["My father is a doctor. He _____ in a hospital.", ["works", "work", "working"], 0], ["_____ your brother like football?", ["Do", "Does", "Is"], 1], ["What time _____ you usually get up?", ["do", "does", "are"], 0], ["The weather is very cold today. You should wear a _____.", ["T-shirt", "coat", "swimsuit"], 1], ["My mother is a very _____ person. She always helps others.", ["kind", "lazy", "rude"], 0], ["Please _____ the door. It is cold outside.", ["opens", "opening", "close"], 2], ["I usually have breakfast _____ I go to school.", ["before", "because", "but"], 0]]}], "A2": [{"part": 1, "title": "Food", "questions": [["I usually have _____ for breakfast.", ["eggs and bread", "an eggs and bread", "egg and breads"], 0], ["How _____ milk do you drink every day?", ["many", "much", "few"], 1], ["There aren't _____ apples in the fridge.", ["some", "much", "any"], 2], ["I would like _____ orange juice, please.", ["some", "many", "a"], 0], ["My mother _____ delicious meals every weekend.", ["cook", "cooks", "cooking"], 1], ["We need _____ potatoes to make this dish.", ["a little", "much", "a few"], 2], ["How _____ eggs do we need for the cake?", ["many", "much", "any"], 0], ["I don't eat _____ meat because I am vegetarian.", ["some", "any", "a"], 1], ["A person who doesn't eat meat is called a _____.", ["vegetarian", "waiter", "customer"], 0], ["We usually _____ dinner at around eight o'clock.", ["do", "make", "have"], 2], ["This soup is too _____. I need some water.", ["spicy", "sweet", "fresh"], 0], ["Could I have the _____, please? I am ready to order.", ["receipt", "menu", "kitchen"], 1], ["There is _____ sugar in my tea. It is too sweet.", ["too many", "too much", "too few"], 1], ["I prefer homemade food _____ fast food.", ["than", "from", "to"], 2], ["The waiter brought our food, but he _____ the drinks.", ["didn't bring", "doesn't brought", "didn't brought"], 0]]}, {"part": 2, "title": "Clothes and Weather", "questions": [["It is raining outside. You should take an _____.", ["umbrella", "sunglasses", "swimsuit"], 0], ["She is wearing a beautiful _____ around her neck.", ["gloves", "scarf", "boots"], 1], ["Look at those dark clouds! It _____ rain soon.", ["is going to", "are going to", "going to"], 0], ["My brother usually _____ jeans and a T-shirt.", ["wear", "wears", "wearing"], 1], ["Yesterday, the weather _____ very cold.", ["is", "were", "was"], 2], ["These shoes are _____ than my old ones.", ["more comfortable", "comfortabler", "most comfortable"], 0], ["You should wear a coat because it is _____ outside.", ["boiling", "freezing", "sunny"], 1], ["I bought a new jacket _____ Saturday.", ["in", "at", "on"], 2], ["What _____ you wearing right now?", ["are", "do", "is"], 0], ["My sister _____ a red dress at the party last night.", ["wear", "wore", "wearing"], 1], ["In summer, the weather is usually _____ than in winter.", ["hot", "hottest", "hotter"], 2], ["This shirt is too small. I need a _____ size.", ["larger", "largest", "large"], 0], ["It is very windy today. The trees _____ from side to side.", ["moves", "are moving", "is moving"], 1], ["I _____ my new shoes because they were uncomfortable.", ["returned", "return", "returning"], 0], ["You wear _____ on your hands when it is cold.", ["socks", "gloves", "trousers"], 1]]}, {"part": 3, "title": "Physical Appearance", "questions": [["My father is tall and has _____ hair.", ["short", "shorts", "shortness"], 0], ["My sister has got long, _____ hair.", ["straight", "straightly", "straighten"], 0], ["The opposite of \"slim\" is _____.", ["thin", "overweight", "tall"], 1], ["My grandfather has no hair. He is _____.", ["bald", "curly", "bearded"], 0], ["She has got beautiful blue _____.", ["ears", "eyes", "noses"], 1], ["My brother is _____ than me. He is 190 cm tall.", ["tall", "taller", "tallest"], 1], ["The woman _____ is wearing a green dress is my aunt.", ["who", "where", "when"], 0], ["He has got a _____ beard and a moustache.", ["short", "shorts", "shortly"], 0], ["My hair is not straight. It is _____.", ["curly", "bald", "slim"], 0], ["Which word describes someone's height?", ["Heavy", "Tall", "Round"], 1], ["My mother has _____ hair than my sister.", ["longer", "longest", "more long"], 0], ["He wears glasses because he cannot _____ clearly.", ["hear", "see", "smell"], 1], ["My cousin is of medium height. He is neither tall _____ short.", ["or", "but", "nor"], 2], ["She has got a round face and a small _____.", ["nose", "hair", "height"], 0], ["Which sentence is correct?", ["She has got long black hair.", "She has got black long hairs.", "She got long black hairs."], 0]]}, {"part": 4, "title": "Personality Description", "questions": [["My best friend is very _____. She always helps people.", ["selfish", "generous", "rude"], 1], ["Ahmed never tells lies. He is _____.", ["honest", "lazy", "impatient"], 0], ["My little brother gets angry very quickly. He is _____.", ["patient", "cheerful", "bad-tempered"], 2], ["Sarah always smiles and makes people laugh. She is _____.", ["cheerful", "shy", "serious"], 0], ["My teacher is very _____. She explains everything carefully and never gets angry when we ask questions.", ["impatient", "patient", "careless"], 1], ["My cousin doesn't like talking to strangers. He is quite _____.", ["outgoing", "shy", "confident"], 1], ["You can trust Omar. He is a very _____ person.", ["reliable", "lazy", "selfish"], 0], ["My sister is _____ than me. She always finishes her homework first.", ["more hardworking", "most hardworking", "hardworkingest"], 0], ["He never shares his things with anyone. He is _____.", ["generous", "selfish", "friendly"], 1], ["I enjoy spending time with my neighbour because he is very _____.", ["friendly", "unfriendly", "dishonest"], 0], ["My father is a _____ person. He doesn't talk much and always thinks carefully.", ["talkative", "quiet", "noisy"], 1], ["Unlike his brother, Ali is very _____. He loves meeting new people.", ["outgoing", "shy", "nervous"], 0], ["Don't be so _____! We have plenty of time to finish the work.", ["impatient", "patient", "polite"], 0], ["Which adjective describes someone who works hard?", ["Lazy", "Hardworking", "Careless"], 1], ["My sister is very _____. She always says \"please\" and \"thank you\".", ["polite", "rude", "selfish"], 0]]}, {"part": 5, "title": "Past Holidays and Events", "questions": [["Last summer, we _____ to Tunisia for our holiday.", ["go", "went", "gone"], 1], ["I _____ my grandparents last weekend.", ["visit", "visiting", "visited"], 2], ["Where _____ you spend your last holiday?", ["did", "do", "were"], 0], ["She _____ at home yesterday. She went to the beach.", ["wasn't", "weren't", "didn't"], 0], ["We _____ a lot of beautiful pictures during our trip.", ["take", "took", "taken"], 1], ["They didn't _____ the museum because it was closed.", ["visited", "visiting", "visit"], 2], ["My family _____ in a hotel near the beach last summer.", ["stayed", "stay", "staying"], 0], ["I was very tired _____ I walked for five hours.", ["because", "but", "so"], 0], ["We travelled to the mountains _____ car.", ["on", "by", "at"], 1], ["The weather was terrible, _____ we enjoyed our holiday.", ["because", "but", "so"], 1], ["My parents _____ dinner at a traditional restaurant last night.", ["had", "have", "having"], 0], ["I _____ my wallet while I was on holiday.", ["lose", "losing", "lost"], 2], ["We arrived _____ the airport early in the morning.", ["at", "on", "in"], 0], ["Last year, my friends _____ a wonderful birthday party for me.", ["organise", "organised", "organising"], 1], ["_____ you enjoy your trip to Algiers?", ["Did", "Do", "Were"], 0], ["The hotel was _____ than we expected.", ["cheap", "cheaper", "cheapest"], 1], ["We visited several historical _____ during our trip.", ["landmarks", "recipes", "ingredients"], 0], ["My family went camping, and we _____ a tent near the river.", ["put up", "put on", "put away"], 0], ["I didn't buy any souvenirs because I _____ enough money.", ["don't have", "didn't have", "wasn't have"], 1], ["The concert _____ at 8 p.m. and finished at 10 p.m.", ["began", "begin", "beginning"], 0]]}, {"part": 6, "title": "Future Plans", "questions": [["I _____ visit my grandparents next weekend. I have already planned it.", ["am going to", "went to", "was going to"], 0], ["She _____ study medicine at university next year.", ["going to", "is going to", "are going to"], 1], ["We _____ meeting our friends tomorrow evening.", ["is", "am", "are"], 2], ["I have bought a ticket. I _____ travel to London next Monday.", ["am going to", "went to", "was"], 0], ["What _____ you going to do after graduation?", ["is", "are", "do"], 1], ["My brother _____ going to buy a new laptop.", ["aren't", "don't", "isn't"], 2], ["They _____ visit their cousins next Friday. They have already booked their tickets.", ["are going to", "is going to", "going to"], 0], ["I think it _____ rain tomorrow.", ["is", "will", "was"], 1], ["We are _____ to have a family dinner this weekend.", ["go", "going", "goes"], 1], ["My parents have decided to _____ a new house next year.", ["buying", "bought", "buy"], 2], ["What time _____ you meeting your classmates tomorrow?", ["are", "do", "is"], 0], ["She has saved enough money. She _____ buy a new phone.", ["is going to", "are going to", "going"], 0], ["I haven't decided what to do this weekend. Maybe I _____ stay at home.", ["am", "will", "was"], 1], ["We _____ having a meeting with our teacher on Thursday.", ["are", "is", "do"], 0], ["My sister wants to become a doctor. She _____ study hard.", ["have to", "has to", "having to"], 1], ["I am going to travel _____ July.", ["at", "on", "in"], 2], ["They are planning _____ a new business together.", ["start", "starting", "to start"], 2], ["Don't worry! I _____ help you with your homework.", ["will", "am", "was"], 0], ["We _____ going to spend our holiday abroad this year.", ["isn't", "aren't", "doesn't"], 1], ["She is meeting her friends _____ Saturday afternoon.", ["in", "at", "on"], 2]]}]};
  PT_PARTS['B1+'] = [{"part": 1, "title": "Sentence Meaning", "questions": [["\"The museum won't admit visitors after 5:30 p.m. on weekdays.\" Which sentence means the same?", ["The museum stays open after 5:30 p.m. from Monday to Friday.", "From Monday to Friday, you cannot enter the museum after 5:30 p.m.", "The museum opens to visitors at 5:30 p.m. every weekday.", "The museum is only open after 5:30 p.m. on Saturdays and Sundays."], 1], ["\"I'm afraid the deal fell through at the last minute.\" What does the speaker mean?", ["The deal was signed earlier than expected.", "Both sides agreed to postpone the contract until next month.", "The price of the deal increased slightly before signing.", "The agreement failed to happen just before it was finalized."], 3], ["Despite initial doubts, the new recycling scheme proved remarkably _____ — household waste dropped by forty per cent.", ["effective", "reluctant", "fragile", "casual"], 0], ["\"Please have your identification ready before reaching the counter.\" Which sentence means the same?", ["Leave your identification with the security guard at the entrance.", "Send a copy of your identification by post after your visit.", "Prepare your ID in advance so the staff can check it quickly.", "You only need identification if you pay in cash at the counter."], 2], ["\"Salma is used to working overnight shifts at the clinic.\" Which sentence means the same?", ["Salma worked night shifts in the past, but she no longer does.", "Salma has recently applied for an overnight position.", "Salma finds overnight work impossible to manage.", "Working night shifts now feels normal and familiar to her."], 3], ["\"I'd rather you didn't mention the budget cuts during today's meeting.\" Which sentence means the same?", ["I would prefer you not to talk about the budget cuts at the meeting.", "I think we should announce the budget cuts together today.", "I forgot to mention the budget cuts at the previous meeting.", "I would like you to explain the budget cuts in detail later."], 0], ["We have _____ time left to grab a coffee before boarding, so don't worry.", ["too little", "plenty of", "hardly any", "far too few"], 1], ["\"You needn't have brought a printed ticket; the QR code on your phone was enough.\" Which sentence means the same?", ["You forgot to bring a printed ticket to the venue.", "You weren't allowed to enter without a printed ticket.", "You brought a printed ticket, although it turned out to be unnecessary.", "You decided not to print the ticket because your battery died."], 2], ["\"Farid has yet to reply to our invitation.\" Which sentence means the same?", ["Farid still hasn't answered our invitation.", "Farid replied to our invitation yesterday morning.", "Farid declined our invitation last week.", "Farid didn't receive the invitation we sent."], 0], ["\"They managed to come up with a practical solution before the deadline.\" Which sentence means the same?", ["They abandoned the search for a solution once time ran out.", "They rejected a colleague's proposal just before the meeting.", "They moved the deadline back to give themselves more time.", "They thought of a workable answer in time."], 3], ["\"If Nora had taken the earlier train, she wouldn't have missed the opening speech.\" Which sentence is true?", ["Nora caught the earlier train and arrived in good time.", "Nora took a later train and missed the beginning of the event.", "Nora delivered the opening speech herself.", "Nora decided to skip the event altogether."], 1], ["\"While the city centre has grown louder, the suburbs remain remarkably peaceful.\" Which sentence means the same?", ["Both the city centre and the suburbs are noisier than they used to be.", "The suburbs have become louder than the city centre.", "The suburbs are still quiet, in contrast to the busier city centre.", "Noise in the city centre has stopped disturbing residents."], 2], ["\"There's barely enough petrol to reach the next motorway services.\" What does the speaker mean?", ["We have almost no petrol left for the rest of the drive.", "Our tank is full enough to avoid stopping on the motorway.", "The next motorway service station is closed for repairs.", "We accidentally bought too much petrol at the last stop."], 0], ["\"You're bound to make a few mistakes when you start using new software.\" Which sentence means the same?", ["You aren't allowed to make mistakes with this software.", "Making errors at the beginning shows the software is broken.", "It is very likely that you will make some errors at first.", "You will never need extra training to use new software."], 2], ["\"I'm afraid I can't put up with the noise from upstairs any longer.\" What does the speaker mean?", ["I am going to help fix the wooden floor upstairs.", "I can no longer tolerate the loud sounds from above.", "I didn't notice any noise from the flat upstairs last night.", "I would like to invite the neighbours upstairs for tea."], 1], ["She felt rather _____ about relocating abroad, since she had never lived away from her family.", ["delighted", "confident", "relieved", "reluctant"], 3], ["\"The director had her assistant reschedule the quarterly review.\" Which sentence means the same?", ["She arranged for her assistant to move the meeting to a new time.", "The director cancelled the quarterly review permanently.", "Her assistant refused to change the date of the review.", "The director changed the schedule without telling her assistant."], 0], ["\"It turns out that the rumour about the branch closing was completely false.\" Which sentence means the same?", ["Management decided to close the branch despite staff protests.", "Everyone confirmed that the branch would shut next month.", "We discovered that the story about the closure wasn't true.", "Nobody had heard any news about the branch before today."], 2], ["\"As long as you back up your files regularly, you won't lose important data.\" Which sentence means the same?", ["Even if you save copies often, your data is still likely to disappear.", "You must delete older copies before creating new backups.", "Making copies of your files is optional for most staff.", "You will keep your data safe provided that you make copies often."], 3], ["\"He must have forgotten to set his alarm — he's never normally this late.\" Which sentence means the same?", ["He was told to set two alarms before going to bed.", "I am almost certain he didn't set his alarm.", "It is impossible that he forgot to set his alarm.", "He shouldn't have set his alarm so early."], 1], ["\"No sooner had the concert begun than the power went out.\" Which sentence means the same?", ["The power went out well before the audience arrived.", "The concert ended normally just before a power cut.", "The electricity failed immediately after the concert started.", "The organisers postponed the concert because of electrical work."], 2], ["\"If only I hadn't spoken so carelessly during the interview.\" What does the speaker mean?", ["I regret what I said during the interview.", "I am proud of how naturally I answered the questions.", "I haven't been invited to the interview yet.", "I chose not to answer the interviewer's final question."], 0], ["The new timetable is far more _____, allowing staff to start earlier or finish later.", ["rigid", "crowded", "temporary", "flexible"], 3], ["\"My car broke down just outside Lyon, so I had to call a mechanic.\" Which sentence means the same?", ["I decided to sell my car in a garage near Lyon.", "My car stopped working near Lyon and needed repair.", "I got lost on the motorway outside Lyon.", "I parked my car illegally near the centre of Lyon."], 1], ["\"The revised report wasn't nearly as clear as the original draft.\" Which sentence means the same?", ["The revised version was significantly easier to follow.", "Both versions explained the findings with equal clarity.", "The first draft was much easier to understand than the new version.", "Neither the draft nor the revised report has been submitted."], 2], ["\"I'm afraid your application didn't live up to the panel's expectations.\" What does the speaker mean?", ["Your application exceeded what the panel had asked for.", "Your application was misplaced before the panel met.", "The panel approved your application without an interview.", "The panel felt your application was less impressive than they had hoped."], 3], ["\"Tom takes after his grandfather — they're both calm and methodical.\" Which sentence means the same?", ["Tom spends every weekend caring for his grandfather.", "Tom shares similar personality traits with his grandfather.", "Tom prefers to work differently from his grandfather.", "Tom inherited his grandfather's engineering business."], 1], ["\"We should leave early just in case the ring road is congested.\" Which sentence means the same?", ["Leaving early is wise because the road might be blocked with traffic.", "We already know the ring road will stay closed all morning.", "We should wait until rush hour ends before setting off.", "There is rarely any traffic on the ring road early in the day."], 0], ["The instructions were so _____ that three members of the team interpreted them differently.", ["straightforward", "punctual", "reliable", "ambiguous"], 3], ["\"Both candidates were well qualified; nevertheless, the committee chose the one with local experience.\" Which sentence means the same?", ["Neither candidate had the qualifications required for the post.", "The committee decided to hire both candidates on part-time contracts.", "Even though both had strong qualifications, local experience decided the choice.", "Local experience was ignored during the final interview stage."], 2], ["\"Let's get down to business — we only have thirty minutes left.\" What does the speaker mean?", ["Let's take a short break before finishing the presentation.", "Let's start focusing seriously on the main task.", "Let's move the rest of the meeting to next week.", "Let's review how much the conference room costs."], 1], ["\"The lecture was supposed to end at four, yet it dragged on until nearly five.\" Which sentence means the same?", ["The lecture lasted much longer than scheduled.", "The lecture finished almost an hour ahead of schedule.", "The speaker arrived an hour late and started at five.", "Most students left the hall before the lecture began."], 0]]}, {"part": 2, "title": "Language Use", "questions": [["By this time next Friday, I _____ all my final exams.", ["will finish", "am finishing", "have finished", "will have finished"], 3], ["Choose the correct sentence.", ["Could you let me know whether is the flight delayed?", "Could you let me know whether the flight is delayed?", "Could you let me know whether does the flight delay?", "Could you let me know if is delayed the flight?"], 1], ["She was exhausted because she _____ the whole house since seven in the morning.", ["cleans", "has been cleaning", "had been cleaning", "was cleaned"], 2], ["Our office printer needs _____ — it keeps jamming every ten pages.", ["repairing", "to repair", "repair", "be repaired"], 0], ["Choose the correct sentence.", ["The manager insisted to check every invoice personally.", "The manager insisted for checking every invoice personally.", "The manager insisted check every invoice personally.", "The manager insisted on checking every invoice personally."], 3], ["When we arrived at the garage, our car _____ still _____ by the mechanic.", ["has / checked", "was / checking", "was / being checked", "had / checking"], 2], ["The harder you practise speaking aloud, _____ you will sound.", ["the confident", "the more confident", "more confidently", "the most confident"], 1], ["Choose the correct sentence.", ["I'm slowly getting used to waking up at six for the morning train.", "I'm slowly getting used to wake up at six for the morning train.", "I'm slowly used to waking up at six for the morning train.", "I slowly get used to wake up at six for the morning train."], 0], ["My colleague accused me _____ forgetting to forward the client's attachment.", ["for", "about", "of", "with"], 2], ["I regret _____ you that your request for leave cannot be approved this week.", ["informing", "to inform", "inform", "have informed"], 1], ["Choose the correct sentence.", ["It was such an inspiring workshop that everyone stayed behind to ask questions.", "It was so an inspiring workshop that everyone stayed behind to ask questions.", "It was such inspiring workshop that everyone stayed behind to ask questions.", "It was very inspiring workshop that everyone stayed behind to ask questions."], 0], ["She wouldn't have lost her place in the queue if she _____ to answer that phone call.", ["didn't stop", "hasn't stopped", "wouldn't stop", "hadn't stopped"], 3], ["It was the first time I _____ live jazz in a small basement club.", ["have seen", "had seen", "was seeing", "would see"], 1], ["Choose the correct sentence.", ["All personal data should keep strictly confidential.", "All personal data should been kept strictly confidential.", "All personal data should keeping strictly confidential.", "All personal data should be kept strictly confidential."], 3], ["He handed in the report late, _____ annoyed the project manager considerably.", ["which", "what", "that", "who"], 0], ["There are far _____ opportunities for quiet study on campus now than there used to be.", ["less", "little", "fewer", "least"], 2], ["Choose the correct sentence.", ["I wish I would speak Italian when we travel to Rome.", "I wish I can speak Italian when we travel to Rome.", "I wish I have spoken Italian when we travel to Rome.", "I wish I could speak Italian when we travel to Rome."], 3], ["No matter how tired he felt, he refused _____ anyone else finish his section.", ["to let", "letting", "let", "for letting"], 0], ["You should take out travel insurance _____ your luggage gets lost in transit.", ["unless", "despite", "in case", "although"], 2], ["Choose the correct sentence.", ["The guard warned us don't touch the paintings in the gallery.", "The guard warned us not to touch the paintings in the gallery.", "The guard warned us to not touching the paintings in the gallery.", "The guard warned to us not to touch the paintings in the gallery."], 1], ["The laptop I bought last month has already crashed twice, so I'm having it _____ tomorrow.", ["check", "checking", "checked", "to check"], 2], ["Choose the correct sentence.", ["The colleague whom I spoke yesterday works in Dublin.", "The colleague to whom I spoke yesterday works in Dublin.", "The colleague to who I spoke yesterday works in Dublin.", "The colleague which I spoke to yesterday works in Dublin."], 1], ["We won't catch the ferry _____ we leave for the port within the next ten minutes.", ["provided", "as soon as", "in case", "unless"], 3], ["He denied _____ the confidential email with anyone outside the department.", ["sharing", "to share", "share", "shared"], 0], ["Which part of this sentence is incorrect? \"I [A] would rather you [B] don't open that window [C] because the room is [D] already cold.\"", ["would rather", "don't open", "because", "already cold"], 1], ["Which part of this sentence is incorrect? \"My neighbour [A] asked me if I [B] could lend her a ladder [C] because she wanted [D] painting her ceiling.\"", ["asked me", "could lend", "because she wanted", "painting her ceiling"], 3], ["Which part of this sentence is incorrect? \"[A] Despite of the strong winds, [B] all ferry services [C] operated [D] as scheduled.\"", ["Despite of", "all ferry services", "operated", "as scheduled"], 0], ["Which part of this sentence is incorrect? \"The consultant [A] gave us [B] some useful [C] informations about [D] reducing energy costs.\"", ["gave us", "some useful", "informations", "reducing energy costs"], 2], ["Which part of this sentence is incorrect? \"The candidate [A] whose CV we read earlier [B] have been invited for [C] a second interview [D] on Friday morning.\"", ["whose", "have been invited", "a second interview", "on Friday morning"], 1], ["Which part of this sentence is incorrect? \"I [A] am really looking forward [B] to meeting your colleagues [C] when they arrive [D] on next Monday.\"", ["am really looking forward", "to meeting", "when they arrive", "on next Monday"], 3], ["Which part of this sentence is incorrect? \"If she [A] had studied the safety manual [B] more carefully, she [C] wouldn't make that mistake [D] yesterday.\"", ["had studied", "more carefully", "wouldn't make", "yesterday"], 2], ["Which part of this sentence is incorrect? \"[A] The more fast you type, [B] the more likely you are [C] to leave spelling mistakes [D] in your emails.\"", ["The more fast", "the more likely", "to leave", "in your emails"], 0]]}, {"part": 3, "title": "Reading Emails", "groups": [{"title": "Hybrid Working Pilot", "passage": "Subject: Eight-week hybrid working pilot — Floor 4 Dear Product and Design teams, Starting 1 September, we are launching an eight-week hybrid working pilot on Floor 4 to test more flexible routines before deciding on a company-wide policy. Under the pilot, Tuesdays and Thursdays will be core collaboration days, meaning everyone is expected in the office. On Mondays, Wednesdays, and Fridays, you may work either from home or on site. Because we are moving to shared hot-desking, you must book a workstation through the Pulse app by 4 p.m. the previous working day; unreserved desks cannot be guaranteed. Personal items can be stored in the newly assigned lockers near the lift. Please note that staff who have approved ergonomic adjustments will keep their dedicated desk on Floor 4 throughout the week and do not need to use the booking app. At the end of week four, we will send out a short anonymous survey so you can share feedback on noise levels, meeting rooms, and quiet zones before the second half of the pilot begins. Best regards, Rachel Turner Workplace Experience Lead", "questions": [["Why is the company introducing this eight-week pilot on Floor 4?", ["Because half the desks on Floor 4 are being replaced.", "To reduce electricity bills during September and October.", "To test flexible working arrangements before rolling out a wider policy.", "Because the Product and Design teams requested longer holidays."], 2], ["On which days are Product and Design staff required to come into the office?", ["Tuesdays and Thursdays.", "Mondays, Wednesdays, and Fridays.", "Only on Fridays after 4 p.m.", "Every weekday during the first four weeks."], 0], ["What must most team members do to make sure they have a desk on Thursday?", ["Send an email directly to Rachel Turner on Monday.", "Leave a personal item on the desk the night before.", "Arrive before the lift opens on Thursday morning.", "Reserve a desk on the Pulse app by 4 p.m. on Wednesday."], 3], ["Which employees do NOT need to use the hot-desking system?", ["Anyone working on Mondays and Fridays.", "Staff who have approved ergonomic adjustments.", "Managers attending the week-four review.", "New hires who prefer quiet zones."], 1], ["In paragraph 2, the word \"dedicated\" is closest in meaning to:", ["temporarily closed", "shared by everyone", "reserved specifically for one person", "located near the lift"], 2], ["What will happen halfway through the pilot?", ["Everyone will return to full-time office attendance.", "Staff will be invited to complete an anonymous feedback survey.", "Lockers near the lift will be reassigned to another department.", "All remaining departments will immediately join the pilot."], 1]]}, {"title": "Supplier Delivery Delay", "passage": "Subject: Action required — Packaging delay affecting retail orders Hi sales team, We have just been informed by Northstar Packaging that our shipment, originally scheduled for Wednesday 12 May, has been held up due to congestion at Rotterdam port. The revised arrival date is now Monday 17 May. At present, our warehouse holds roughly four days of stock. That is sufficient to fulfil all Priority A orders for hospitals and clinics, so those accounts are unaffected. However, we will not have enough boxes to complete standard retail orders until the new delivery clears. Please phone every affected retail client — do not rely solely on email — before midday tomorrow to explain the situation. You may offer either partial dispatch of whatever items are already packed or a five per cent goodwill discount on the delayed portion of their order. Please do not promise delivery before Tuesday 18 May, as the warehouse crew will need Monday afternoon to unload and inspect the shipment. Thanks for handling this promptly, David Osei Operations Coordinator", "questions": [["What caused the delay to the packaging shipment?", ["A warehouse strike inside the company.", "Incorrect labels printed by Northstar Packaging.", "A damaged delivery truck on the motorway.", "Port congestion in Rotterdam."], 3], ["Which clients will NOT be affected by the current stock shortage?", ["Standard retail chains ordering large quantities.", "Priority A clients such as hospitals and clinics.", "International accounts based in Rotterdam.", "Clients who request a five per cent discount."], 1], ["How are sales representatives instructed to contact affected retail clients?", ["By calling them directly rather than only emailing them.", "By sending a standard automated text message after Tuesday.", "By waiting until Monday afternoon to send an updated invoice.", "By asking the warehouse crew to explain the delay."], 0], ["In paragraph 3, the word \"goodwill\" is closest in meaning to:", ["mandatory by law", "paid in advance", "intended to maintain good customer relations", "available only to new buyers"], 2], ["Why must staff avoid promising standard retail delivery on Monday 17 May?", ["The warehouse team needs that afternoon to unload and check the goods.", "Northstar Packaging closes on Mondays.", "Hospitals have already booked all delivery vans until Friday.", "The revised shipment will not arrive until Tuesday evening."], 0], ["Which options can sales staff offer to affected retail clients?", ["Free hospital-grade boxes or a full cancellation refund.", "Next-day air freight or a ten per cent discount on future orders.", "Priority A status or extra warehouse storage for a month.", "Partial delivery of packed items or five per cent off the delayed part."], 3]]}, {"title": "Updated Expense Policy", "passage": "Subject: Updates to business travel and expenses from 1 October Dear colleagues, Following our annual finance review, several updates to the travel and expense policy will take effect on 1 October. First, the daily meal allowance for overnight business trips is rising from £35 to £45 per person; please remember that alcohol remains excluded from reimbursement. Second, for domestic journeys that take under four hours by train, staff must travel by rail rather than flying. Exceptions will only be granted if approved in writing beforehand by a line manager due to medical or essential scheduling reasons. Finally, from 15 October, paper expense folders will no longer be accepted. Instead, photograph all receipts and upload them to ExpenseFlow within ten working days of returning. Keep the original paper copies for thirty days in case Finance audits your claim. Any claim submitted after the ten-day window will be processed in the following month's payroll rather than paid straight away. Kind regards, Amira Mansouri Finance Director", "questions": [["What rule applies to domestic trips that take less than four hours by train?", ["Employees may choose whichever option earns more loyalty points.", "Staff are required to travel by train unless granted written advance approval to fly.", "Only senior directors are allowed to take domestic flights.", "Staff must pay for train tickets themselves and reclaim them in cash."], 1], ["Which item is NOT covered under the revised £45 daily meal allowance?", ["Breakfast at a hotel before a conference.", "Lunch during an overnight trip.", "An evening meal paid by corporate card.", "Alcoholic drinks purchased with a meal."], 3], ["How must receipts be submitted starting on 15 October?", ["Posted inside a signed paper folder to Finance.", "Handed personally to a line manager before travel.", "Photographed and uploaded to ExpenseFlow within ten working days of returning.", "Emailed directly to Amira Mansouri at the end of each quarter."], 2], ["Why should staff hold on to original paper receipts for thirty days?", ["In case the Finance team selects the claim for an inspection.", "Because ExpenseFlow automatically deletes photos after one week.", "To receive an additional £10 meal bonus the next month.", "So they can attach them to next year's annual review."], 0], ["In paragraph 3, the word \"audits\" is closest in meaning to:", ["approves without reading", "officially examines and verifies", "permanently loses", "translates into another currency"], 1], ["What happens if an employee submits an expense claim twelve working days after returning from a trip?", ["The entire claim is permanently rejected.", "Half of the daily meal allowance is deducted as a penalty.", "Payment is postponed until the following month's payroll.", "The employee must submit paper receipts instead of digital ones."], 2]]}]}, {"part": 4, "title": "Reading Articles", "groups": [{"title": "Fixing Instead of Throwing Away", "passage": "On the first Saturday of every month, the community hall in Bristol fills with tables laid out with screwdrivers, soldering irons, and sewing machines. It is a local \"repair café,\" where volunteers help residents mend broken items — from lamps and toasters to torn coats and wobbly bicycles. Help is free, although visitors are welcome to leave a small donation to cover tea, biscuits, and replacement wires. What separates a repair café from a traditional repair shop is the rule that owners must stay and take part. Rather than dropping a broken kettle off and returning a week later, visitors sit beside a volunteer to diagnose the fault and learn how to fix it themselves. Along with reducing landfill waste and saving households money, these mornings create rare cross-generational friendships: retired electricians routinely work side by side with university students who have never opened a plug before. Still, volunteers admit they face growing frustration with modern design. Many recent appliances are glued tightly together or built without accessible spare parts, making even a simple battery swap impossible without damaging the casing. For that reason, organizers increasingly campaign for \"right-to-repair\" laws that would require manufacturers to supply clear manuals and affordable replacement parts.", "questions": [["How do repair cafés differ from commercial repair shops?", ["Owners stay and learn how to mend the item alongside a volunteer.", "Only bicycles and electrical tools are accepted for repair.", "Visitors must leave their items behind for at least seven days.", "All repairs are carried out by university engineering professors."], 0], ["What do visitors normally pay for help at the Bristol repair café?", ["A fixed hourly fee plus ten per cent service charge.", "Nothing — donations are not allowed inside the hall.", "No compulsory fee, though optional donations help cover supplies and refreshments.", "Half the cost of buying a brand-new appliance."], 2], ["What wider social benefit does the article highlight?", ["Manufacturers hold monthly workshops inside the hall.", "People from different age groups connect and share practical skills.", "Residents buy fewer second-hand items from local charities.", "Community halls earn significant profits from ticket sales."], 1], ["In paragraph 2, the word \"diagnose\" is closest in meaning to:", ["throw away safely", "paint and decorate", "replace immediately", "identify the cause of a problem"], 3], ["Why can some modern appliances NOT be fixed at repair cafés?", ["They are often sealed with glue and lack available spare parts.", "Volunteers are legally forbidden from touching electrical goods.", "Replacement batteries have become too heavy to carry.", "Owners usually refuse to stay during the repair process."], 0], ["What is the main purpose of the article?", ["To discourage people from buying kitchen appliances online.", "To teach readers step-by-step how to replace a bicycle chain.", "To compare repair prices in Bristol with other British cities.", "To explain how repair cafés encourage skill-sharing, cut waste, and face modern design barriers."], 3]]}, {"title": "Rethinking the Open-Plan Office", "passage": "In the early 2000s, many companies knocked down internal office walls in favour of bright, open-plan floors. Executives expected employees to collaborate more spontaneously, and the layout also trimmed real-estate costs by fitting more desks into the same space. Yet within a decade, workplace studies began reporting unexpected side effects. Constant chatter and movement made deep concentration difficult, and — surprisingly — face-to- face conversation actually fell. Staff put on noise-cancelling headphones to shut out distractions and sent emails or chat messages even to colleagues sitting two metres away. Today, office architects are moving toward \"activity-based\" design rather than one large shared room. Modern floors combine lively lounges for brainstorming, glass phone booths for confidential calls, and quiet zones governed by strict no-talking rules. Employees simply shift spots depending on what their morning or afternoon requires. A mid-sized software firm in Leeds recently tested this approach by installing four soundproof booths and turning one sunny corner into a silent library area. Within six months, reported workplace stress fell by nearly a third, and team meetings felt more focused. As the firm's operations lead summed it up, openness itself is rarely the problem — forcing every kind of task into the same noisy room is.", "questions": [["Why did companies originally replace walled offices with open-plan floors?", ["To make it easier for employees to wear headphones at work.", "To encourage informal teamwork while reducing space costs.", "To meet new government rules on natural lighting.", "To reduce the number of internal emails sent each day."], 1], ["What surprising trend did researchers discover in open-plan offices?", ["Employees refused to sit near windows or shared lounges.", "Real-estate expenses doubled within two years.", "Teams held twice as many long face-to-face meetings.", "Staff wore headphones and talked less in person, messaging nearby colleagues instead."], 3], ["What characterises an \"activity-based\" office layout?", ["Separate areas designed for different types of work, from brainstorming to silent focus.", "Individual private rooms with no shared lounges anywhere.", "A single large hall where phone calls are banned all day.", "Fixed seating where staff stay at the same desk every hour."], 0], ["Which statement is true about the software firm in Leeds?", ["It closed its main office and moved fully online.", "It installed noise-cancelling speakers throughout the building.", "Adding soundproof booths and a silent area reduced reported stress considerably.", "Employees complained that the new library corner was too crowded."], 2], ["In paragraph 1, the word \"spontaneously\" is closest in meaning to:", ["under strict supervision", "quietly by email", "rarely and reluctantly", "naturally without planning in advance"], 3], ["What is the writer's main conclusion about office design?", ["Open-plan offices should be banned in every industry.", "Workspaces perform best when they offer separate spaces matched to different tasks.", "Software engineers cannot work effectively alongside managers.", "Sending digital messages is always faster than speaking in person."], 1]]}, {"title": "Cooling Cities with Rooftop Gardens", "passage": "Walk through a densely built city on a July evening and you will often feel heat radiating upward from pavements and walls long after sunset. Dark concrete and asphalt absorb solar energy throughout the day and release it slowly at night — a pattern scientists call the \"urban heat island\" effect. As a result, inner-city districts can remain several degrees warmer than nearby countryside, pushing up air-conditioning use and putting vulnerable residents at risk during summer heatwaves. One practical response gaining popularity across Europe is the green roof: layers of waterproof material, lightweight soil, and drought-tolerant plants installed on flat rooftops. Beyond reflecting sunlight and releasing cooling moisture through their leaves, planted roofs absorb substantial volumes of rainwater during sudden downpours, relieving pressure on crowded underground drains. Green roofs are not a universal quick fix, however. Older structures frequently require engineering checks and extra support before holding wet soil, and upfront installation costs exceed those of conventional roofing. Even so, lower summer cooling bills and extended roof lifespans help offset the expense over time. Recognising this long-term value, several city councils now offer renovation grants or require greenery on large new commercial buildings.", "questions": [["What causes the \"urban heat island\" effect described in paragraph 1?", ["Underground drainage pipes releasing warm water at night.", "Excessive greenery planted along narrow pavements.", "Dark building surfaces soaking up daytime heat and releasing it after dark.", "Summer heatwaves occurring only in rural countryside."], 2], ["Besides helping cool buildings, what additional practical benefit do green roofs offer?", ["They soak up heavy rainfall, reducing strain on city drainage systems.", "They completely eliminate the need for waterproof roof layers.", "They replace underground water pipes during droughts.", "They generate free electricity during winter nights."], 0], ["What limitation must be assessed before adding a green roof to an older building?", ["Whether nearby countryside receives enough summer rain.", "Whether air-conditioning units can be removed immediately.", "Whether residents prefer tall trees to drought-tolerant plants.", "Whether the existing structure can safely support the added weight."], 3], ["How do green roofs help balance out their higher initial installation cost?", ["City councils buy the buildings back after five years.", "They reduce cooling expenses and help roof materials last longer.", "Owners charge tourists a weekly entry fee to visit the roof.", "They require zero inspection or structural planning."], 1], ["In paragraph 3, the word \"offset\" is closest in meaning to:", ["permanently double", "hide completely", "balance out or reduce an expense", "postpone indefinitely"], 2], ["What is the main message of the article?", ["Rooftop gardens can cool crowded cities and manage rainwater, despite upfront challenges.", "Every older city building should be demolished to make way for parks.", "Air conditioning is no longer necessary anywhere in Europe.", "Drought-tolerant plants cannot survive on flat commercial roofs."], 0]]}]}];
  PT_PARTS['B1'] = [{"part": 1, "title": "Sentence Meaning", "questions": [["\"The museum is closed on Mondays and opens at 10 a.m. the rest of the week.\" Which sentence means the same?", ["The museum is open every day of the week at 10 a.m.", "From Tuesday to Sunday, the museum opens at 10 a.m.", "The museum closes at 10 a.m. on Mondays.", "On weekends, the museum stays closed all day."], 1], ["\"I'm afraid I can't make it to dinner tonight.\" What does the speaker mean?", ["I don't know how to cook dinner tonight.", "I want to arrive at dinner earlier than planned.", "I already ate dinner before coming.", "I won't be able to attend dinner tonight."], 3], ["David forgot his umbrella, so he got completely _____ on the walk home.", ["soaked", "crowded", "silent", "exhausted"], 0], ["\"Please keep the receipt in case you want to return the shoes.\" Which sentence means the same?", ["You must return the shoes before Friday.", "The store doesn't give receipts for shoes.", "Save the receipt so you can bring the shoes back if needed.", "Throw away the receipt after trying on the shoes."], 2], ["\"Samira is used to waking up at 5:30 a.m.\" Which sentence means the same?", ["Waking up at 5:30 a.m. feels normal for Samira.", "Samira woke up at 5:30 a.m. before, but not anymore.", "Samira dislikes waking up before 6:00 a.m.", "Samira is planning to start waking up at 5:30 a.m. next week."], 0], ["\"We can't afford to stay at that resort.\" Which sentence means the same?", ["That resort has no available rooms right now.", "We don't like the location of that resort.", "We decided not to stay there because of the weather.", "Staying at that resort is too expensive for us."], 3], ["That jacket is _____ for winter; you'll need a much heavier coat in January.", ["warm enough", "too thin", "very thick", "wide enough"], 1], ["\"You mustn't share your password with anyone.\" Which sentence means the same?", ["You don't have to remember your password.", "You should tell your password only to close friends.", "You are not allowed to share your password with anyone.", "Changing your password is optional."], 2], ["\"Daniel has already paid the electricity bill.\" Which sentence means the same?", ["Daniel is going to pay the bill tomorrow.", "Daniel forgot to pay the electricity bill.", "Daniel pays the bill late every month.", "The electricity bill is paid now."], 3], ["\"The flight was called off because of dense fog.\" Which sentence means the same?", ["The flight arrived ahead of schedule.", "The flight was canceled due to bad weather.", "The flight moved to a different gate.", "The flight left with fewer passengers than usual."], 1], ["\"Unless you send the form by Friday, your registration won't count.\" Which sentence means the same?", ["Your registration counts even if you send the form next week.", "Sending the form by Friday is not necessary.", "If you don't send the form by Friday, you won't be registered.", "You already sent the form before Friday's deadline."], 2], ["\"Although the presentation was long, everyone stayed focused.\" Which sentence means the same?", ["People paid attention even though the presentation took a long time.", "People stopped listening because the presentation was long.", "The presentation was short, so nobody felt bored.", "Everyone left early before the presentation ended."], 0], ["\"You ought to back up your files before updating your laptop.\" What does the speaker mean?", ["You forgot to save your files last night.", "It's a good idea to save a copy of your files first.", "Backing up your files will stop the update from working.", "You don't need to update your laptop anymore."], 1], ["The directions were so _____ that three guests got lost on the way to the hall.", ["helpful", "simple", "confusing", "accurate"], 2], ["\"He turned down the promotion because he didn't want to relocate.\" Which sentence means the same?", ["He accepted the promotion and moved to another city.", "He asked his boss to offer him a higher salary.", "He lost his current job after refusing to travel.", "He rejected the promotion so he wouldn't have to move."], 3], ["\"If Sara lived closer to the office, she would walk to work.\" Which sentence is true?", ["Sara lives too far from the office to walk to work.", "Sara walks to the office every morning.", "Sara plans to walk to work starting next month.", "Sara used to walk to work before she bought a car."], 0], ["\"We've run out of printer ink.\" What does the speaker mean?", ["The printer needs to be cleaned right now.", "We just ordered an extra box of printer ink.", "There is no printer ink left.", "The ink cartridge is spilling onto the desk."], 2], ["\"Youssef had his bicycle fixed at the shop downtown.\" Which sentence means the same?", ["Someone at the downtown shop repaired Youssef's bicycle for him.", "Youssef repaired his bicycle by himself at home.", "Youssef sold his broken bicycle to a shop downtown.", "Youssef forgot to pick up his bicycle from the shop."], 0], ["\"She barely had enough time to catch the train.\" Which sentence means the same?", ["She arrived at the station an hour early.", "She missed the train by twenty minutes.", "She decided to take the bus instead of the train.", "She almost missed the train, but made it just in time."], 3], ["Omar felt _____ once the speech ended and everyone in the room applauded.", ["nervous", "relieved", "strict", "jealous"], 1], ["\"You don't need to print your ticket; showing it on your phone is fine.\" Which sentence means the same?", ["Printing a paper ticket is not necessary.", "Paper tickets are not accepted at the entrance.", "You must show both a paper ticket and your phone.", "Please print your ticket before arriving at the gate."], 0], ["\"Leila prefers working from home to commuting downtown.\" Which sentence means the same?", ["Leila commutes downtown more often than she works from home.", "Leila refuses to work from home anymore.", "Leila likes working from home more than traveling downtown to work.", "Leila can't find a job close to her home."], 2], ["\"By the time we get there, the workshop will probably be over.\" Which sentence means the same?", ["The workshop won't begin until we arrive.", "The workshop will likely be finished before we arrive.", "We are definitely going to arrive early for the workshop.", "The workshop is being canceled because we are late."], 1], ["\"That café can't be open right now — the chairs are stacked on the tables.\" What does the speaker mean?", ["The café might serve dinner later tonight.", "The café is probably too busy for us right now.", "The speaker wants to sit down inside the café.", "The speaker is sure the café is closed."], 3], ["\"She didn't mind waiting an extra twenty minutes for a table.\" Which sentence means the same?", ["She left the restaurant because the wait was too long.", "She complained loudly to the host about waiting.", "Waiting twenty more minutes was fine with her.", "She only waited twenty minutes because she knew the manager."], 2], ["My neighbor is very _____; whenever I travel, she waters my plants and collects my mail.", ["impatient", "selfish", "careless", "reliable"], 3], ["\"The road isn't wide enough for two buses to pass.\" Which sentence means the same?", ["The road is too narrow for two buses to drive past each other.", "Two buses can easily pass each other on that road.", "Only buses are allowed to drive on that road.", "The road is closed to buses during the day."], 0], ["\"He reminded me to lock the back door.\" Which sentence means the same?", ["He promised to lock the back door for me.", "He mentioned locking the back door so I wouldn't forget.", "He complained that I never lock the back door.", "He asked me to open the back door for him."], 1], ["\"She might be stuck in traffic.\" What does the speaker mean?", ["She definitely took the subway today.", "She left work before rush hour started.", "She called to say she won't come today.", "It is possible that heavy traffic is delaying her."], 3], ["\"We're looking forward to meeting our new supervisor next week.\" Which sentence means the same?", ["We feel excited about meeting our new supervisor.", "We already met our new supervisor last week.", "We feel worried about speaking to our new supervisor.", "Our new supervisor has postponed next week's meeting."], 0], ["\"I haven't eaten seafood since our trip to Valencia.\" Which sentence means the same?", ["I eat seafood every week since returning from Valencia.", "I plan to eat seafood for the first time in Valencia.", "The last time I ate seafood was during our trip to Valencia.", "I didn't eat any seafood while visiting Valencia."], 2], ["\"I wish I had brought a sweater to the outdoor concert.\" Which sentence is true?", ["I brought a heavy sweater, but I didn't need it.", "I didn't bring a sweater, and I regret that now.", "I'm going to bring a sweater to tomorrow's concert.", "I remembered to wear my sweater to the concert."], 1]]}, {"part": 2, "title": "Language Use", "questions": [["Karim _____ in Toronto for three years before he moved to Ottawa.", ["has lived", "lives", "is living", "lived"], 3], ["Choose the correct sentence.", ["She didn't use to drink tea in the morning.", "She didn't used to drink tea in the morning.", "She doesn't used to drink tea in the morning.", "She didn't use to drinking tea in the morning."], 0], ["While Nadia _____ the document, the power suddenly went out.", ["edited", "edits", "was editing", "has edited"], 2], ["Which part of this sentence is incorrect? \"He suggested to leave early so we wouldn't miss the opening speech.\"", ["He suggested", "to leave", "so we", "wouldn't miss"], 1], ["Of all the routes to the airport, the express train is usually _____.", ["more convenient", "most convenient", "conveniently", "the most convenient"], 3], ["Look at the long line outside the theater; tickets _____ sell out very soon.", ["will have", "are going to", "sold", "have"], 1], ["If we _____ right now, we'll catch the 4:15 bus.", ["leave", "will leave", "left", "are leaving to"], 0], ["Choose the correct sentence.", ["How long are you waiting for Dr. Patel?", "How long did you waited for Dr. Patel?", "How long have you been waiting for Dr. Patel?", "How long have you been wait for Dr. Patel?"], 2], ["Most of the vegetables sold at this neighborhood market _____ locally.", ["are grown", "grow", "have grown", "are growing"], 0], ["Do you know what time _____ on Saturdays?", ["does the bakery open", "opens the bakery", "is the bakery open", "the bakery opens"], 3], ["Which part of this sentence is incorrect? \"Could you give me some informations about the summer language program?\"", ["Could you", "give me", "some informations", "about the"], 2], ["She asked him _____ he had finished reviewing the contract.", ["that", "whether", "what", "did"], 1], ["After the guests _____, we started cleaning up the kitchen.", ["have left", "were leave", "had left", "leave"], 2], ["Choose the correct sentence.", ["This software runs more smoothly than the previous version.", "This software runs more smoothlier than the previous version.", "This software runs most smoothly than the previous version.", "This software runs smoothly than the previous version."], 0], ["He avoids _____ work emails after 8 p.m. so he can relax in the evening.", ["check", "to check", "checked", "checking"], 3], ["Nora is responsible _____ coordinating the volunteer schedule this month.", ["of", "for", "to", "with"], 1], ["Which part of this sentence is incorrect? \"We were really exciting to hear that our team won first place.\"", ["We were", "really exciting", "to hear", "won first place"], 1], ["What _____ if your laptop broke right before finals week?", ["do you do", "will you do", "did you do", "would you do"], 3], ["That's the architect _____ design won the national award last spring.", ["whose", "who", "which", "whom"], 0], ["Choose the correct sentence.", ["The classroom is enough large for thirty students.", "The classroom is too large enough for thirty students.", "The classroom is large enough for thirty students.", "The classroom is large enough to thirty students."], 2], ["_____ the strong wind, dozens of runners completed the race.", ["Although", "Because", "Even though", "Despite"], 3], ["Which part of this sentence is incorrect? \"She told to me that the flight had been delayed by an hour.\"", ["She", "that", "told to me", "had been delayed"], 2], ["After months of saving, they finally managed _____ a reliable used car.", ["buy", "to buy", "buying", "bought"], 1], ["There are only _____ seats left for the evening workshop, so please sign up soon.", ["a few", "a little", "much", "any"], 0], ["Choose the correct sentence.", ["She doesn't eat meat, and so does her brother.", "She doesn't eat meat, and neither doesn't her brother.", "She doesn't eat meat, and neither does her brother.", "She doesn't eat meat, and either does her brother."], 2], ["You haven't seen my reading glasses anywhere, _____?", ["do you", "have you", "haven't you", "did you"], 1], ["Which part of this sentence is incorrect? \"If it will get hotter this afternoon, we can move the meeting indoors.\"", ["this afternoon", "we can", "move the meeting", "will get"], 3], ["When I first moved to Seattle, I wasn't used to _____ so much rain in October.", ["seeing", "see", "saw", "seen"], 0], ["Yesterday morning, Tariq told me he _____ feeling unwell and stayed home.", ["is", "was", "will be", "has been"], 1], ["Choose the correct sentence.", ["The coach made us to run two extra laps after practice.", "The coach made us running two extra laps after practice.", "The coach made us run two extra laps after practice.", "The coach made to us run two extra laps after practice."], 2], ["Which part of this sentence is incorrect? \"Whether we travel by train depends of the ticket prices.\"", ["depends of", "Whether", "by train", "the ticket prices"], 0], ["Which part of this sentence is incorrect? \"She has been studying graphic design since two semesters at the college.\"", ["has been studying", "graphic design", "at the college", "since two semesters"], 3]]}, {"part": 3, "title": "Reading Messages", "groups": [{"title": "Workplace Email", "passage": "Subject: Office kitchen renovations & parking update From: Hannah Brooks, Operations Coordinator Hello team, Starting Monday, October 14, the second-floor kitchen will be closed for two weeks while contractors replace the cabinets and sink. During this time, we have set up a temporary coffee and microwave station in the third- floor lounge. Please make sure to remove all personal containers and food from the kitchen refrigerator by 5:00 p.m. this Friday, as anything left behind will be thrown away. In addition, the north parking lot will be closed on Wednesday and Thursday next week for repaving. Staff who normally park there may use the alternate garage on Oak Street at no extra cost. If you need a garage access card, reply to this email before Tuesday noon so security can prepare one for you. Thank you for your patience while we improve our workspace! Best regards, Hannah Brooks", "questions": [["Why will the second-floor kitchen be closed?", ["The refrigerators are broken and being sold.", "Workers are replacing the cabinets and sink.", "Employees are using the room for meetings.", "The entire second floor is closing permanently."], 1], ["Where can staff heat up food or get coffee during the renovation?", ["At a café across the street.", "In the north parking lot office.", "In the second-floor hallway.", "In the third-floor lounge."], 3], ["What will happen to food left in the refrigerator after 5:00 p.m. on Friday?", ["It will be thrown away.", "Hannah will move it to the third floor.", "Security will store it until Monday.", "Contractors will take it home."], 0], ["In paragraph 2, the word \"alternate\" is closest in meaning to:", ["crowded", "expensive", "substitute", "permanent"], 2], ["When will the north parking lot be closed?", ["For two full weeks starting Monday, October 14.", "On Wednesday and Thursday next week.", "Only on Friday after 5:00 p.m.", "Every weekend in October."], 1], ["How can an employee get a garage access card for Oak Street?", ["By paying a fee at the garage entrance.", "By calling the contractors on Monday morning.", "By replying to Hannah's email before Tuesday noon.", "By signing a sheet next to the microwave."], 2]]}, {"title": "Community Center Notice", "passage": "Notice: Spring Pool Maintenance & Schedule Changes The Main Indoor Pool at Riverdale Community Center will close for annual cleaning and tile repairs from May 4 through May 10. All swimming lessons scheduled during that week will automatically move to the week of May 18 — no action is required from parents or students. While our pool is closed, active members are eligible to swim free of charge at Northside Pool (420 Maple Avenue) between 7:00 a.m. and 7:00 p.m. Simply show your Riverdale membership card at the front desk. Please note that guest passes cannot be used at Northside Pool during this period. Finally, members who renew their annual pass before May 15 will receive a 10% discount. For billing questions or refund requests, contact our desk by email at members@riverdalecenter.org or call (555) 238-4109.", "questions": [["All swimming lessons scheduled during that week will automatically move to the week of May 18 — no action is required from parents or students. While our pool is closed, active members are eligible to swim free of charge at Northside Pool (420 Maple Avenue) between 7:00 a.m. and 7:00 p.m. Simply show your Riverdale membership card at the front desk. Please note that guest passes cannot be used at Northside Pool during this period. Finally, members who renew their annual pass before May 15 will receive a 10% discount. For billing questions or refund requests, contact our desk by email at members@riverdalecenter.org or call (555) 238-4109. 71. Why is the Main Indoor Pool closing from May 4 through May 10?", ["For annual cleaning and tile repairs.", "Because there aren't enough lifeguards available.", "To host a regional swimming competition.", "To lower electricity costs in the spring."], 0], ["What should parents do about swimming lessons scheduled during May 4–10?", ["Call the front desk to rebook them.", "Take their children to Northside Pool instead.", "Nothing — the lessons will automatically move to the week of May 18.", "Cancel them and request a refund immediately."], 2], ["What does \"eligible\" mean in paragraph 2?", ["required to pay extra", "forbidden from entering", "nervous about swimming", "allowed or qualified"], 3], ["Which restriction applies at Northside Pool during the closure?", ["Riverdale members can only swim after 7:00 p.m.", "Guest passes cannot be used there.", "Children under twelve cannot enter.", "Members must buy a new daily ticket."], 1], ["How can a member receive a 10% discount?", ["By renewing their annual pass before May 15.", "By bringing two friends to the front desk.", "By signing up for spring swimming lessons.", "By swimming at Northside Pool five times."], 0], ["Who should members contact if they have a question about billing?", ["The manager of Northside Pool directly.", "The swimming instructor on May 18.", "The repair team at the community center.", "Riverdale's desk via email or phone."], 3]]}, {"title": "Customer Service Email", "passage": "Subject: Update on Your Order #48291 From: Customer Care, DeskCraft Home Dear Mr. Alami, Thank you for ordering the Oak Adjustable Standing Desk on December 2. Unfortunately, this model is currently on backorder from our supplier, so your shipment will be delayed by about two weeks. We now expect your desk to arrive between December 21 and December 24. We apologize for this inconvenience and would like to offer you two options: 1. Keep your order: You will receive a free cable organizer box (worth $35) plus a 15% partial refund on your total bill. We will email you a tracking link as soon as the desk leaves our warehouse. 2. Cancel your order: We will cancel the shipment and return the full amount to your original payment method within five business days. If you choose option 1, you do not need to reply — your order will remain active automatically. If you prefer to cancel, please reply to this message by December 10.", "questions": [["Unfortunately, this model is currently on backorder from our supplier, so your shipment will be delayed by about two weeks. We now expect your desk to arrive between December 21 and December 24. We apologize for this inconvenience and would like to offer you two options: 1. Keep your order: You will receive a free cable organizer box (worth $35) plus a 15% partial refund on your total bill. We will email you a tracking link as soon as the desk leaves our warehouse. 2. Cancel your order: We will cancel the shipment and return the full amount to your original payment method within five business days. If you choose option 1, you do not need to reply — your order will remain active automatically. If you prefer to cancel, please reply to this message by December 10. 77. Why is Mr. Alami's order delayed?", ["His payment method was declined.", "He entered the wrong home address.", "The supplier is temporarily out of stock of that desk.", "The shipping company lost the package on the way."], 2], ["When is the desk now expected to arrive?", ["Between December 2 and December 10.", "Between December 21 and December 24.", "Within five business days from today.", "At the beginning of next month."], 1], ["What bonus does DeskCraft offer if Mr. Alami keeps his order?", ["A second standing desk at half price.", "Free installation at his home.", "A full refund on the shipping fee only.", "A free cable organizer box and a 15% partial refund."], 3], ["In option 1, the word \"partial\" means:", ["covering only part of the total amount", "completely free of charge", "paid in cash upon delivery", "delayed until next year"], 0], ["What happens if Mr. Alami does NOT reply to the email?", ["His order will automatically be canceled on December 10.", "Customer Care will charge him an extra $35 fee.", "His order will stay active under option 1.", "He will have to choose a different desk color."], 2], ["What must Mr. Alami do if he wants a full refund?", ["Wait until the desk arrives and return it.", "Reply to the email by December 10 to cancel.", "Click the warehouse tracking link immediately.", "Call the supplier directly next week."], 1]]}]}, {"part": 4, "title": "Reading Articles", "groups": [{"title": "Testing a Four-Day Workweek", "passage": "Two years ago, BrightLeaf Graphics — a twenty-person design company — decided to test a four-day workweek. Employees would work from Monday to Thursday, enjoy a three-day weekend every week, and continue receiving the exact same salary. At first, the founders worried that clients might complain about slower replies on Fridays, or that projects would fall behind schedule. To prevent that, the team changed how they worked. They cut weekly meetings from ninety minutes to thirty, turned off non-urgent chat notifications during morning \"focus hours,\" and automated simple billing tasks that used to waste hours every week. After a six-month trial, the results surprised even the most skeptical managers. Client satisfaction scores actually rose slightly, and every major project met its deadline. Even better, employees reported feeling far less exhausted, and no one quit during the entire year — compared to three staff departures the year before. Today, the four-day schedule is permanent, and the company now receives twice as many job applications whenever a position opens.", "questions": [["What change did BrightLeaf Graphics make two years ago?", ["It reduced employee salaries by twenty percent.", "It hired twenty new designers to work on Fridays.", "It allowed staff to work only from home on Mondays.", "It introduced a Monday-to-Thursday workweek with the same pay."], 3], ["What was one concern the founders had before starting the trial?", ["Clients might be unhappy with slower responses on Fridays.", "Employees would refuse to attend thirty-minute meetings.", "The office rent would increase during the trial.", "Designers would switch to working for competitors immediately."], 0], ["How did the team avoid falling behind on their work?", ["By requiring everyone to work twelve hours a day.", "By canceling all communication with clients.", "By shortening meetings, protecting focus hours, and automating routine tasks.", "By hiring temporary workers every Friday morning."], 2], ["What happened to staff turnover during the year of the change?", ["Three employees resigned after six months.", "Nobody left the company that year.", "Half the team moved to part-time contracts.", "Managers had to lay off two designers."], 1], ["What can we infer about job seekers' view of BrightLeaf Graphics today?", ["Most applicants don't realize the schedule is permanent.", "Fewer people apply now because the jobs are more stressful.", "Only managers want to work at the company now.", "The four-day week has made the company more attractive to applicants."], 3], ["What is the main idea of the article?", ["Smarter work habits allowed a company to shorten its workweek without hurting results.", "Design companies shouldn't use chat apps during the workday.", "Clients prefer paying less when employees work four days a week.", "Six-month trials are too short to test any business policy."], 0]]}, {"title": "Repair Cafés: Fixing Instead of Throwing Away", "passage": "When a toaster stops heating or a favorite lamp begins to flicker, most people throw it in the trash and buy a new one online. Every Saturday morning at the Westside Library, however, a group of volunteers offers a different option: the neighborhood Repair Café. Residents bring in broken household items — from bicycles and headphones to torn winter coats — and sit beside volunteer mechanics, electricians, and tailors who try to fix them for free. Visitors pay nothing for the labor, only for any replacement parts they need. Just as importantly, volunteers explain each step instead of doing the work silently behind a counter, so owners leave knowing how to repair similar problems themselves. Retired electrician George Miller has volunteered since the café opened three years ago. \"Yes, we keep hundreds of pounds of waste out of landfills,\" he says. \"What surprises people most, though, is the atmosphere. Neighbors who had never spoken before end up drinking coffee together while waiting for glue to dry or a bike wheel to be adjusted. It brings the community closer.\"", "questions": [["What happens at the Westside Library every Saturday morning?", ["Residents sell second-hand electronics for charity.", "Volunteers help locals repair broken household items for free.", "Electricians teach professional certification courses.", "Library staff collect old appliances to throw away."], 1], ["What might visitors have to pay for at the Repair Café?", ["A monthly membership fee at the library.", "The volunteers' hourly labor costs.", "The coffee served in the waiting area.", "Any replacement parts required for the repair."], 3], ["Why don't volunteers work silently behind a counter?", ["So visitors can learn how to fix similar issues themselves.", "Because the library doesn't have enough tables.", "So owners can test the items before buying parts.", "Because visitors are required to pass a safety quiz."], 0], ["In paragraph 1, what does the word \"flicker\" most likely describe?", ["Becoming too hot to touch.", "Making a loud buzzing noise.", "Turning on and off unsteadily.", "Falling off a wooden table."], 2], ["What extra benefit does George Miller highlight besides reducing waste?", ["It helps neighbors meet and build community connections.", "It helps retired workers earn a second income.", "It allows stores to sell fewer winter coats.", "It teaches librarians how to fix bicycles."], 0], ["What is the overall tone of the article toward Repair Cafés?", ["Doubtful that they save any real money.", "Supportive and appreciative of their environmental and social value.", "Critical of volunteers who lack store licenses.", "Indifferent because online shopping is faster."], 1]]}, {"title": "Learning to Cook Without Recipes", "passage": "For most of his twenties, paramedic Marco Silva relied heavily on takeout meals. Long hospital shifts left him too tired to shop for complicated ingredients or follow two-page recipes step by step. \"Whenever I tried cooking, I spent $40 on unusual spices I used once and ended up with a messy kitchen,\" he laughs. Last winter, a friend convinced Marco to join a weekend workshop called Cook With What You Have. Instead of handing out strict recipes, the instructor taught basic techniques: how to roast any vegetable with oil and salt, how to balance flavors with lemon or vinegar, and how to turn leftover rice and eggs into a quick dinner. That approach completely changed Marco's routine. Rather than buying ten specific items for one dish, he now keeps simple staples in his pantry and improvises meals in twenty minutes after work. He estimates he saves roughly $200 a month on takeout — and he finally enjoys spending time in his kitchen. \"I'm not a chef,\" Marco admits. \"I just stopped being afraid of making a small mistake with dinner.\"", "questions": [["Why did Marco rely on takeout meals during his twenties?", ["He didn't have a stove in his apartment.", "His job paid for all his restaurant deliveries.", "Long shifts left him too tired for complicated recipes and shopping.", "He disliked the taste of homemade vegetables and rice."], 2], ["What was different about the weekend workshop Marco attended?", ["It focused only on expensive restaurant desserts.", "Students had to memorize two-page recipes by heart.", "Everyone cooked meals exclusively for hospital patients.", "It taught flexible cooking techniques instead of strict recipes."], 3], ["How does Marco cook after work now?", ["He uses basic pantry staples to put together quick meals in twenty minutes.", "He buys ten unusual spices before preparing each dish.", "He prepares an entire week's meals only on Sunday nights.", "He invites his friend over to cook dinner every evening."], 0], ["What does the word \"improvises\" mean in paragraph 3?", ["Orders online from a favorite café.", "Writes down strict instructions for others.", "Creates something freely using what is available.", "Throws away leftovers that look too old."], 2], ["What benefit does Marco specifically mention from his new habit?", ["He was promoted to head paramedic at the hospital.", "He saves about $200 every month on takeout.", "He started teaching weekend workshops himself.", "He lost interest in working long hospital shifts."], 1], ["What can we infer about Marco's attitude toward cooking today?", ["He plans to quit his job to become a professional chef.", "He believes every meal must look perfect before serving.", "He still prefers spending $40 on spices for new recipes.", "He feels much more relaxed and confident in the kitchen."], 3]]}]}];
  PT_PARTS['A2+'] = [{"part": 1, "title": "Part 1", "questions": [["Which question is grammatically correct?", ["Where you do live?", "Where do you live?", "Where live you?"], 1], ["My father _____ drinks coffee in the morning. He never starts his day without it.", ["always", "never", "hardly ever"], 0], ["Look! The children _____ football in the garden.", ["play", "are playing", "plays"], 1], ["What _____ your sister usually _____ after work?", ["is / doing", "does / do", "do / does"], 1], ["\"_____ do you go to the gym?\" \"Three times a week.\"", ["How often", "How long", "How much"], 0], ["Ahmed started a small business and became very _____. He now owns three shops.", ["success", "successful", "successfully"], 1], ["I usually _____ breakfast at seven, but today I _____ it at eight.", ["have / am having", "am having / have", "has / is having"], 0], ["What _____ you _____ at the moment?", ["do / do", "are / doing", "does / do"], 1], ["She _____ works late because she finishes her job at 4 p.m. every day.", ["usually", "never", "always"], 1], ["\"Could you tell me your email address, please?\"", ["It's bada@example.com.", "I'm twenty-five.", "I live in Algeria."], 0]]}, {"part": 2, "title": "Part 2", "questions": [["Yesterday, we _____ a wonderful time at the beach.", ["have", "had", "having"], 1], ["I _____ my homework last night because I was very tired.", ["didn't finish", "don't finished", "didn't finished"], 0], ["_____ you see the new film last weekend?", ["Do", "Did", "Were"], 1], ["There isn't _____ milk in the fridge.", ["many", "much", "a few"], 1], ["We bought _____ apples at the market.", ["a little", "much", "a few"], 2], ["I felt really _____ when I heard the good news.", ["excited", "exciting", "excitement"], 0], ["The curry was too _____ for me to eat.", ["spicy", "spice", "spicily"], 0], ["We _____ at home last night. We went to the cinema instead.", ["wasn't", "weren't", "didn't"], 1], ["\"I passed my driving test!\"", ["Never mind!", "That's terrible!", "Congratulations!"], 2], ["Which expression refers to the past?", ["Next weekend", "Two days ago", "At the moment"], 1]]}, {"part": 3, "title": "Part 3", "questions": [["A city is usually _____ than a small village.", ["noisy", "noisier", "noisiest"], 1], ["This is _____ hotel in the town.", ["the most comfortable", "more comfortable", "comfortable"], 0], ["Have you _____ visited London?", ["ever", "never", "yet"], 0], ["We booked a guided _____ of the old city.", ["tour", "travel", "journey"], 0], ["She has _____ travelled abroad. She prefers staying in her country.", ["ever", "never", "yet"], 1], ["The museum is _____ interesting than the shopping centre.", ["most", "more", "much"], 1], ["The hotel offers comfortable _____ for visitors.", ["accommodation", "accommodate", "accommodating"], 0], ["You can _____ a taxi to visit the old town.", ["take", "do", "make"], 0], ["Have you ever _____ a famous person?", ["meet", "met", "meeting"], 1], ["Which sentence is correct?", ["This restaurant is the best in the city.", "This restaurant is the better in the city.", "This restaurant is best than the city."], 0]]}, {"part": 4, "title": "Part 4", "questions": [["We _____ visit our cousins next Friday. We have already planned it.", ["are going to", "went to", "going"], 0], ["I _____ like to invite you to my birthday party.", ["will", "would", "am"], 1], ["She wants _____ a special dinner for her parents.", ["prepare", "preparing", "to prepare"], 2], ["The phone is ringing. I _____ answer it.", ["will", "am going", "did"], 0], ["You _____ wear a seat belt when you drive.", ["don't have to", "have to", "might"], 1], ["We _____ organise the party in the garden if the weather is nice.", ["can", "have", "are"], 0], ["A wedding is a special _____.", ["celebration", "celebrate", "celebrated"], 0], ["We need to _____ an event for the end of the school year.", ["organize", "organization", "organized"], 0], ["You _____ bring any food. We have already prepared everything.", ["mustn't", "don't have to", "can't"], 1], ["\"Would you like to come to my graduation party?\"", ["I'd love to.", "I am coming yesterday.", "I like come."], 0]]}, {"part": 5, "title": "Part 5", "questions": [["A mechanic is someone _____ repairs cars.", ["which", "who", "where"], 1], ["This is the phone _____ I bought yesterday.", ["who", "where", "which"], 2], ["A nurse is a person _____ works in a hospital.", ["who", "which", "when"], 0], ["You look _____ today. Are you feeling ill?", ["tired", "like", "tiring"], 0], ["What does your new teacher _____?", ["look like", "look", "looks"], 0], ["You _____ buy that expensive jacket. It isn't worth the money.", ["shouldn't", "should", "can"], 0], ["_____ the jacket on before you buy it.", ["Try", "Trying", "To try"], 0], ["I need to buy a new pair of _____ because my old ones are broken.", ["trouser", "trousers", "trouseres"], 1], ["The shop assistant gave me a 20% _____ on the jacket.", ["discount", "price", "cost"], 0], ["My brother is the person _____ helped me find this job.", ["which", "who", "where"], 1]]}, {"part": 6, "title": "Part 6", "questions": [["I think people _____ live longer in the future.", ["will", "are", "did"], 0], ["I think it _____ rain tomorrow.", ["will", "is going", "was"], 0], ["We _____ our friends at the restaurant tomorrow evening. We've booked a table.", ["meet", "are meeting", "met"], 1], ["I _____ go to the cinema this weekend, but I'm not sure yet.", ["might", "must", "have to"], 0], ["We often _____ cycling at the weekend.", ["go", "do", "play"], 0], ["She feels _____ because she has a good job and a loving family.", ["happiness", "happily", "happy"], 2], ["I usually _____ the washing-up after dinner.", ["make", "do", "take"], 1], ["My parents _____ a party for their wedding anniversary next Saturday.", ["are having", "have had", "had"], 0], ["I usually _____ plans with my friends before the weekend.", ["do", "make", "have"], 1], ["Which sentence expresses a future arrangement?", ["I visit my uncle every week.", "I'm having lunch with Sara tomorrow.", "I visited Sara yesterday."], 1]]}, {"part": 7, "title": "Part 7", "questions": [["This bag is _____ heavy for me to carry.", ["too", "enough", "many"], 0], ["The room isn't big _____ for ten people.", ["too", "enough", "much"], 1], ["There aren't _____ chairs in the classroom.", ["enough", "too", "much"], 0], ["I _____ live in a small village when I was a child.", ["use to", "used to", "am used to"], 1], ["There _____ be a cinema near my house, but it closed years ago.", ["used to", "use to", "was use to"], 0], ["We saw _____ beautiful waterfall during our trip.", ["a", "an", "the"], 0], ["The Sahara is _____ largest hot desert in the world.", ["a", "an", "the"], 2], ["The village is surrounded by high _____ and green forests.", ["mountains", "buildings", "stations"], 0], ["The bank is _____ the post office and the supermarket.", ["between", "under", "through"], 0], ["There are many interesting _____ along the coast, including beaches and cliffs.", ["natural features", "shopping receipts", "job interviews"], 0]]}, {"part": 8, "title": "Part 8", "questions": [["I _____ TV when the phone rang.", ["watched", "was watching", "am watching"], 1], ["While we _____ home, it started to rain.", ["were walking", "walked", "are walking"], 0], ["We visited the old town _____ took lots of photos.", ["because", "so", "and"], 2], ["I missed the bus, _____ I arrived late at school.", ["because", "so", "although"], 1], ["We stayed at home _____ the weather was terrible.", ["because", "so", "and"], 0], ["He enjoys _____ new places when he travels.", ["explore", "exploring", "explored"], 1], ["I decided _____ a train instead of a bus.", ["take", "taking", "to take"], 2], ["You can _____ a bus to get to the city centre.", ["catch", "do", "make"], 0], ["We travelled to Spain by _____. The journey took two hours.", ["plane", "foot", "car park"], 0], ["Which phrase means travelling around a place to see its interesting locations?", ["Go sightseeing", "Do homework", "Make arrangements"], 0]]}, {"part": 9, "title": "Part 9", "questions": [["I have lived in this city _____ 2020.", ["for", "since", "already"], 1], ["They have been married _____ ten years.", ["since", "yet", "for"], 2], ["Have you finished your homework _____?", ["already", "yet", "just"], 1], ["I've just seen that film. It _____ excellent!", ["was", "is being", "has"], 0], ["She has _____ arrived, so you can speak to her now.", ["already", "yet", "for"], 0], ["When I was younger, I _____ swim very well, but now I can.", ["couldn't", "can't", "don't"], 0], ["My best friend is someone I can always _____.", ["rely on", "look at", "turn off"], 0], ["I prefer watching _____ because I enjoy stories that continue over many episodes.", ["documentaries", "TV series", "news reports"], 1], ["We _____ use calculators at primary school because our teachers didn't allow us to.", ["couldn't", "can't", "don't"], 0], ["Which of these is a type of TV programme?", ["A documentary", "A timetable", "A relationship"], 0]]}, {"part": 10, "title": "Part 10", "questions": [["If it _____ tomorrow, we'll stay at home.", ["rains", "will rain", "rained"], 0], ["If you study hard, you _____ the exam.", ["pass", "will pass", "passed"], 1], ["English _____ in many countries around the world.", ["speaks", "is spoken", "spoke"], 1], ["This bridge _____ in 1995.", ["built", "was built", "is building"], 1], ["My phone _____ every night before I go to bed.", ["charges", "is charged", "charged"], 1], ["I don't want to _____ too much money on clothes.", ["spend", "save", "earn"], 0], ["I usually _____ money every month to buy a new computer.", ["save", "spend", "waste"], 0], ["I bought a new watch because my old one was _____. It didn't work anymore.", ["useful", "broken", "expensive"], 1], ["My sister is interested _____ collecting old coins.", ["on", "at", "in"], 2], ["I need to _____ some money from my bank account before going shopping.", ["withdraw", "deposit", "waste"], 0]]}];
  let ptTimer = null;
  function ptStopTimer(){ if(ptTimer){ clearInterval(ptTimer); ptTimer=null; } }
  function ptNorm(s){ return String(s||'').toLowerCase().trim().replace(/\s+/g,' ').replace(/[.!?]+$/,''); }
  function ptSegments(){
    return '<div class="oc-pt-levels">' + PT_SEQ.map((l,i)=>{
      const cls = i<ptState.levelIdx ? 'done' : (i===ptState.levelIdx ? 'current' : '');
      const icon = i<ptState.levelIdx ? '<i class="fa-solid fa-check"></i>' : l;
      return '<span class="oc-pt-level-seg '+cls+'"><b>'+icon+'</b></span>';
    }).join('<span class="oc-pt-level-link"></span>') + '</div>';
  }
  function startPlacementTest(lang){
    ptState={lang,levelIdx:0,qIdx:0,correct:0,totalCorrect:0,totalAsked:0,retries:{},passed:[],scores:{},startedAt:Date.now()};
    try{const pv=new URLSearchParams(location.search).get('preview')||sessionStorage.getItem('ep-preview')||((location.hash.match(/preview=([A-Za-z0-9+]+)/)||location.hash.match(/^#(A1|A2\+?|B1\+?|B2)$/i)||[])[1]);
      if(pv)sessionStorage.setItem('ep-preview',pv);
      if(pv){const pi=PT_SEQ.indexOf(pv.toUpperCase());if(pi>0){ptState.levelIdx=pi;ptState.passed=PT_SEQ.slice(0,pi);}}
    }catch(e){}
    ptGuardOnFn();
    renderLevelIntro(false);
  }
  function renderLevelIntro(isRetry){
    ptStopTimer();
    const body=$('#test-body'); if(!body) return;
    const lvl=PT_SEQ[ptState.levelIdx];
    const L={ar:['اجتياز مستوى','10 أسئلة كتابة · تحتاج 8 إجابات صحيحة أو أكثر للاجتياز · 30 ثانية لكل سؤال في المستويات الأولى و40 في الباقي','ابدأ','محاولة ثانية أخيرة لهذا المستوى'],
      en:['Pass level','10 writing questions · 8 or more correct to pass · 30 seconds per question in the first levels, 40 in the rest','Start','One last retry for this level'],
      fr:['Valider le niveau','10 questions écrites · 8 bonnes réponses ou plus · 30 secondes par question aux premiers niveaux, 40 ensuite','Commencer','Dernier essai pour ce niveau']}[currentLang];
    const rules=L[1].split('·').map(s=>s.trim()).filter(Boolean);
    if(['B1','B1+','B2'].includes(lvl)) rules.push({ar:'فيه نصوص قراءة مع الأسئلة حقتها — تقرأ النص أولاً ثم تجاوب على أسئلته',en:'There are reading texts with their questions — read the text first, then answer its questions',fr:'Il y a des textes de lecture avec leurs questions — lisez le texte puis répondez'}[currentLang]);
    body.innerHTML=ptSegments()+
      '<div class="oc-pt-level-hero">'+
      (isRetry?'<h3 class="oc-pt-retry-title">'+({ar:'المحاولة الأخيرة',en:'Last attempt',fr:'Dernier essai'}[currentLang]||'')+'</h3><ul class="oc-pt-rules oc-pt-rules-retry"><li>'+L[3]+'</li></ul>':'')+
      '<ul class="oc-pt-rules">'+rules.map(r=>'<li>'+r+'</li>').join('')+'</ul>'+
      '<button type="button" class="ep-btn-primary oc-btn-primary" id="pt-level-start">'+({ar:'ابدأ اجتياز الاختبار',en:'Start the test',fr:'Commencer le test'}[currentLang]||L[2])+'</button></div>';
    $('#pt-level-start').addEventListener('click',()=>{ ptState.qIdx=0; ptState.correct=0; ptState.questions=ptBuildQuestions(); renderWriteQuestion(); });
  }

  const PT_B2_TEXTS=[{"title": "The Vanishing Lunch Break", "passage": "Across European offices, the midday lunch break has quietly shrunk from a restorative hour away from the screen into twenty hasty minutes beside a keyboard. In a recent workplace poll, over half of respondents admitted eating at their desks at least four days a week, even though company handbooks formally guaranteed sixty minutes off. Rarely do managers explicitly forbid staff from stepping outside; instead, a culture of silent expectation — reinforced by calendars packed with midday calls — makes leaving feel irresponsible.<br><br>Psychologists warn that this habit is counterproductive. When employees push through afternoon fatigue without a genuine pause, concentration erodes, creative problem-solving declines, and minor errors multiply. Eating while answering emails also interferes with digestion and blurs the mental boundary between work and personal time, leaving workers feeling persistently drained before 4:00 p.m.<br><br>Yet simply sending cheerful reminders rarely reverses the trend. A consultancy in Manchester achieved far stronger results when it blocked 12:30 to 1:30 p.m. across all shared calendars as a meeting-free zone and encouraged senior partners to dine visibly in a nearby park. Within three months, staff reported sharper afternoon focus — a shift that proved more effective than any wellness slogan printed in the intranet newsletter.", "questions": [["What is the main purpose of Text 1?", ["To compare lunch traditions across different European countries.", "To argue that companies should abolish one-hour lunch breaks.", "To examine why lunch breaks are shrinking and how firms can restore them.", "To instruct employees on preparing healthier desk lunches."], 2], ["What factor quietly discourages employees from taking a full break?", ["Midday meetings and unspoken workplace expectations.", "Written bans added to updated company handbooks.", "A lack of nearby parks or affordable cafés.", "Reduced daily pay for staff who leave the building."], 0], ["Which of the following is NOT mentioned as a consequence of skipping a proper lunch break?", ["More frequent minor errors in the afternoon.", "Interference with normal digestion.", "Weakened ability to solve problems creatively.", "Higher rates of resignation among senior partners."], 3], ["In paragraph 1, the word \"restorative\" is closest in meaning to:", ["strictly timed", "costly to arrange", "legally required", "helping recover energy"], 3], ["In paragraph 2, the phrase \"blurs the mental boundary\" suggests that working through lunch:", ["improves memory for afternoon tasks.", "makes it harder to separate work from private time.", "encourages colleagues to discuss personal hobbies.", "eliminates distractions caused by coworkers."], 1], ["Why does paragraph 1 use inverted word order in \"Rarely do managers explicitly forbid staff from stepping outside\"?", ["Placing a negative adverb like rarely at the front triggers inversion for emphasis.", "The sentence is formatted as a direct question to the reader.", "The present simple always puts do before the subject in formal English.", "It expresses a past regret about management decisions."], 0], ["In the final sentence, \"— a shift that proved more effective than any wellness slogan...\", what does \"a shift\" refer to?", ["Changing employees' arrival times in the morning.", "Replacing the Manchester office with a park café.", "Blocking midday hours and having leaders visibly take breaks.", "Deleting the wellness section from the intranet newsletter."], 2], ["Which sentence keeps the meaning and correct grammar of \"Even though company handbooks formally guaranteed sixty minutes off, staff ate at their desks\"?", ["Despite of the guarantee in handbooks, staff ate at their desks.", "Despite being formally guaranteed sixty minutes off, staff ate at their desks.", "Although formally guaranteed sixty minutes off, but staff ate at their desks.", "In spite the formal guarantee, staff ate at their desks."], 1], ["Why does the writer include the Manchester consultancy example in paragraph 3?", ["To prove that intranet newsletters are never read by employees.", "To show that smaller companies earn higher profits than consultancies.", "To warn readers that park lunches are impossible in rainy cities.", "To provide concrete evidence that structural changes beat verbal reminders."], 3], ["Which best describes the writer's overall tone in Text 1?", ["Pragmatic and critical of superficial workplace solutions.", "Hostile toward employees who bring meals from home.", "Nostalgic and uninterested in modern office productivity.", "Humorous and dismissive of psychological research."], 0]]}, {"title": "Dark Patterns in Everyday Apps", "passage": "Have you ever opened a shopping app intending to spend ten minutes browsing, only to discover yourself ticking boxes you never noticed and struggling to locate the \"cancel subscription\" button? Designers call these deliberate traps dark patterns: interface choices engineered to steer users into decisions that benefit the company rather than the customer.<br><br>Common examples include countdown timers that reset whenever a page is refreshed, pre-selected add-ons such as unnecessary travel insurance, and \"confirmshaming\" — wording a decline button to make the user feel foolish, such as \"No thanks, I prefer paying full price.\" Individually, each nudge looks trivial. Collectively, they exploit predictable shortcuts in human attention, especially when consumers are tired, rushed, or viewing a tiny phone screen.<br><br>Regulators across Europe have begun cracking down, fining firms that make cancelling harder than subscribing. Nevertheless, industry critics point out that legislation often lags behind design innovation: no sooner is one misleading layout banned than a subtler version emerges. For consumers, the strongest defence remains healthy scepticism — pausing before every final click and questioning whether urgency on a screen reflects reality or clever persuasion.", "questions": [["What is the central idea of Text 2?", ["Online shopping apps are safer than traditional high-street shops.", "Certain app designs intentionally manipulate users into unfavourable choices.", "Countdown timers accurately reflect real-time warehouse shortages.", "Smartphone screens are too small to display subscription policies."], 1], ["What is meant by \"confirmshaming\" in paragraph 2?", ["Charging users an extra fee for confirming a purchase too quickly.", "Sending repeated confirmation emails after a cancellation.", "Using guilt-inducing wording on a button to discourage saying no.", "Sharing a buyer's purchase history publicly on social media."], 2], ["What can be inferred about the legal battle against dark patterns?", ["New deceptive designs frequently appear faster than laws can restrict them.", "European regulators have permanently eliminated every misleading interface.", "Most consumers prefer legal fines to checking buttons carefully themselves.", "Legislation applies only to travel insurance companies."], 0], ["In paragraph 1, the word \"steer\" is closest in meaning to:", ["punish severely", "guide or influence", "ignore completely", "copy accurately"], 1], ["Which word has the closest meaning to \"trivial\" in paragraph 2?", ["illegal", "urgent", "deceptive", "minor"], 3], ["In \"firms that make cancelling harder than subscribing\", which grammatical rule explains the verb forms?", ["Modal verbs always take the -ing form in formal regulations.", "Harder must always be followed by two past participles.", "Gerunds are used here as parallel nouns naming the two actions.", "Present continuous verbs are required after that."], 2], ["Complete the sentence grammatically based on paragraph 3: \"No sooner _____ one misleading layout _____ than a subtler version emerges.\"", ["was / banning", "has / banned", "is / banned", "had / been banned"], 2], ["Choose the grammatically correct paraphrase of the sentence in paragraph 2: \"They exploit predictable shortcuts in human attention.\"", ["Predictable shortcuts in human attention are exploited by them.", "Predictable shortcuts in human attention have exploiting by them.", "Predictable shortcuts in human attention are exploit by them.", "Predictable shortcuts in human attention exploited by them."], 0], ["Why does the writer open the text with a direct question (\"Have you ever opened a shopping app...\")?", ["To test readers' technical knowledge of software coding.", "To ask consumers to report broken apps to customer service.", "To imply that only careless shoppers experience online traps.", "To draw readers in immediately by referencing a relatable experience."], 3], ["Which recommendation best reflects the writer's conclusion?", ["Stop using mobile phones for all financial transactions.", "Stay alert and pause critically before confirming on-screen prompts.", "Wait for regulators to redesign every commercial app.", "Ignore countdown timers only when browsing travel websites."], 1]]}, {"title": "The Debate Over \"15-Minute\" Neighbourhoods", "passage": "The \"15-minute city\" — an urban-planning ideal in which residents can reach schools, clinics, groceries, and green spaces within a quarter of an hour on foot or by bicycle — has gained devoted champions and vocal sceptics alike. Advocates point to cities such as Paris, where adding protected cycle lanes and converting concrete schoolyards into leafy pocket parks have cut short car trips while revitalising independent corner shops.<br><br>Yet critics argue that the concept translates awkwardly beyond dense historic centres. In sprawling suburbs shaped around motorways for decades, relocating employment hubs or building frequent bus corridors requires enormous public investment that municipal budgets rarely possess. Others worry that gentrification could follow: once a district becomes prized for its walkability, rising rents may force lower-income families out — the very residents who depend most heavily on affordable local amenities.<br><br>Neither extreme captures the full picture. Most planners now describe the model as a flexible compass rather than a rigid blueprint. By upgrading pavements, introducing safer crossings, and encouraging mixed-use buildings where funding permits, cities can widen residents' everyday choices without imposing restrictions on anyone whose work or family life still necessitates a car.", "questions": [["What defines a \"15-minute city\" in paragraph 1?", ["An area where essential daily services lie within a short walk or bike ride.", "A district where private vehicles are completely banned every day.", "A historic centre reserved exclusively for independent shops.", "A commuter suburb connected to airports by a fifteen-minute train."], 0], ["According to critics, what unintended economic problem might arise in upgraded walkable districts?", ["Independent corner shops may close immediately due to cycle lanes.", "Municipal governments may stop building public schools entirely.", "Bus operators may lose all passengers to private taxi firms.", "Higher housing costs could push out lower-income residents."], 3], ["Which statement best reflects the writer's view in paragraph 3?", ["Only historic European capitals should attempt urban planning reforms.", "The idea works best as a practical guideline rather than a strict rulebook.", "Every city should impose tight driving limits before repairing pavements.", "Suburban budgets are too small to justify any safer pedestrian crossings."], 1], ["In paragraph 1, the word \"revitalising\" means:", ["replacing permanently", "strictly regulating", "bringing new life and energy to", "moving away from"], 2], ["Which phrase in paragraph 2 refers to \"wealthier newcomers arriving and driving up local living costs\"?", ["gentrification", "sprawling suburbs", "employment hubs", "municipal budgets"], 0], ["Complete this conditional based on paragraph 2: \"Unless municipal budgets _____ substantial extra funding, sprawling suburbs _____ full bus corridors quickly.\"", ["will receive / won't build", "received / wouldn't have built", "had received / won't build", "receive / won't be able to build"], 3], ["In paragraph 3, \"encouraging mixed-use buildings where funding permits\" uses \"where\" to mean:", ["in contrast to", "in places or situations in which", "despite the fact that", "as soon as"], 1], ["Which option correctly identifies the grammatical role of \"prized\" in \"once a district becomes prized for its walkability\"?", ["A main verb in the past simple tense.", "A gerund acting as the subject.", "A comparative adverb modifying becomes.", "A past participle used as an adjective meaning highly valued."], 3], ["What is the function of the metaphor \"a flexible compass rather than a rigid blueprint\" in paragraph 3?", ["To prove that architects prefer printed maps to digital tools.", "To criticise planners who rely on bicycle routes in suburbs.", "To emphasise direction and adaptability over strict, one-size-fits-all rules.", "To suggest that Paris copied its design directly from ancient cities."], 2], ["How does the writer structure the argument across the three paragraphs?", ["Presents the concept and benefits, outlines major objections, then proposes a balanced middle ground.", "Dismisses the concept immediately, offers a historical timeline, then concludes with statistics.", "Summarises critics' fears first, ignores supporters entirely, then recommends banning cars.", "Quotes residents of five suburbs before analysing property-tax law."], 0]]}, {"title": "Why Handwritten Notes Still Matter", "passage": "When laptops first became commonplace in lecture halls, many students assumed that faster typing would automatically translate into stronger exam performance. Yet a widely cited series of university studies challenged that assumption. Although laptop users captured significantly more words per minute, students taking notes by hand consistently outperformed them on questions requiring conceptual understanding and the synthesis of ideas.<br><br>Cognitive psychologists attribute this gap to processing depth. Because handwriting is physically slower than typing, learners cannot transcribe a lecturer's remarks verbatim. Instead, they are forced to listen selectively, condense arguments, and rephrase key points in their own words — mental steps that anchor new information in long-term memory. Typists, by contrast, frequently fall into passive transcription, copying sentences accurately without genuinely reflecting on what they mean.<br><br>This does not mean digital devices have no place in higher education. For storing searchable archives, reorganising essays, or accommodating students with specific learning differences or motor impairments, laptops remain indispensable. Still, when the primary goal is grasping unfamiliar theory, trading speed for deliberate slowness appears to pay lasting dividends.", "questions": [["Why did the university studies surprise people who favoured laptops?", ["Laptop users recorded fewer words than students writing with pens.", "Students refused to use laptops during final examinations.", "Handwritten notes were easier to search electronically afterwards.", "Faster note-taking did not lead to better conceptual understanding."], 3], ["According to paragraph 2, what forces handwritten-note takers to think more deeply?", ["Their fear of missing marks for untidy handwriting.", "The slower physical speed of writing, which requires summarising ideas.", "Strict classroom bans on copying technical vocabulary.", "Frequent pauses taken by lecturers to repeat sentences."], 1], ["Which use of laptops does the writer explicitly endorse in paragraph 3?", ["Transcribing entire lectures word for word during theory classes.", "Replacing long-term memory exercises before exams.", "Archiving material, restructuring drafts, and supporting accessibility needs.", "Checking email quickly to maintain attention in long seminars."], 2], ["In paragraph 2, the word \"verbatim\" is closest in meaning to:", ["word for word", "without punctuation", "from memory later", "in brief bullet points"], 0], ["In paragraph 3, what does \"indispensable\" mean?", ["unusually affordable", "absolutely essential", "largely outdated", "mildly distracting"], 1], ["Complete the sentence grammatically to reflect paragraph 2: \"The _____ learners process ideas actively, the _____ they retain new concepts.\"", ["deeply / strongly", "most deeply / strongest", "more deeply / more strongly", "deep / strong"], 2], ["In paragraph 1, \"questions requiring conceptual understanding\", which clause correctly replaces the bold participle without changing the meaning?", ["which were required", "whose required", "what require", "that require"], 3], ["Choose the grammatically correct sentence expressing the nuance in paragraph 2: \"Typists often copy sentences _____ on what they mean.\"", ["without genuinely reflecting", "without genuinely to reflect", "without genuine reflect", "without reflected genuinely"], 0], ["Why does the writer include the concession in paragraph 3 (\"This does not mean digital devices have no place...\")?", ["To retract the findings of the studies cited in paragraph 1.", "To advertise a new laptop model for university students.", "To acknowledge valid exceptions and avoid an overly absolute claim.", "To prove that handwriting causes physical strain for most learners."], 2], ["Who is the most likely intended audience for Text 4?", ["Hardware engineers designing quieter laptop keyboards.", "University students, educators, and anyone interested in effective learning habits.", "Software developers coding automated speech-to-text apps.", "Bookshop owners deciding whether to stop selling paper notebooks."], 1]]}, {"title": "The Second Life of Vinyl Records", "passage": "Twenty years ago, most music analysts predicted that physical albums would follow cassette tapes into quiet obsolescence, swept aside by downloads and, later, streaming platforms offering millions of tracks for a modest monthly fee. Surprisingly, the opposite happened to vinyl: across Europe and North America, annual LP sales have surged to levels unseen since the late 1980s, driven largely by listeners in their twenties and thirties who never grew up with record players.<br><br>Psychologists and music retailers point to an intriguing paradox. Streaming provides unparalleled convenience and discovery, yet its sheer abundance often reduces songs to disposable background noise skipped within thirty seconds. Playing a vinyl record demands ritual and commitment: lifting a heavy sleeve from the shelf, lowering the needle, and letting an entire side unfold without tapping a \"next\" button. Even minor surface crackle feels authentic rather than defective — proof of a tangible object held in one's hands.<br><br>Curiously, market surveys reveal that roughly half of young vinyl buyers do not even own a turntable. For them, a brightly coloured edition serves primarily as memorabilia or wall art, a physical anchor connecting them to a favourite artist while they continue streaming the music on their phones. Whether played or merely displayed, vinyl thrives precisely because it offers what algorithms cannot: permanence.", "questions": [["What surprised music analysts about vinyl records?", ["Young adults drove sales back up despite the rise of convenient streaming.", "Streaming platforms started charging higher prices than vinyl shops.", "Cassette tapes outsold digital downloads every year after 2005.", "Older collectors stopped purchasing music after the 1980s."], 0], ["According to paragraph 2, how can streaming change the way people listen?", ["It prevents listeners from discovering unfamiliar artists.", "It removes background noise during outdoor workouts.", "Its vast supply can encourage impatience and casual skipping.", "It forces users to listen to every album from start to finish."], 2], ["What unexpected purchasing habit is noted in paragraph 3?", ["Buyers return unopened records after playing them once on phones.", "Around half of young buyers purchase records without owning a player.", "Retailers refuse to sell coloured editions to listeners under thirty.", "Most vinyl sleeves are printed without any artist names or artwork."], 1], ["In paragraph 1, the word \"obsolescence\" refers to the state of:", ["becoming wildly expensive", "receiving critical acclaim", "entering international charts", "falling out of use as something outdated"], 3], ["In paragraph 2, \"tangible\" is closest in meaning to:", ["physical and able to be touched", "invisible and digital", "fragile and easily ignored", "brief and forgettable"], 0], ["Complete the sentence with the correct contrast linker: \"_____ vinyl requires effort and space, young listeners embrace its tactile ritual.\"", ["Despite", "Because", "Therefore", "Although"], 3], ["In \"What algorithms cannot offer is permanence\", what is the grammatical function of \"What algorithms cannot offer\"?", ["A non-defining relative clause adding extra biography.", "A nominal clause (cleft-style subject) used to focus emphasis on permanence.", "A conditional clause predicting future technology.", "A prepositional phrase modifying vinyl."], 1], ["Which sentence correctly rewrites \"Most analysts predicted that physical albums would disappear\" in the passive voice?", ["Physical albums predicted to disappear by most analysts.", "It was predicting by most analysts that physical albums disappear.", "It was predicted by most analysts that physical albums would disappear.", "Physical albums were predicted disappearing by most analysts."], 2], ["Why does the writer mention \"minor surface crackle\" in paragraph 2?", ["To warn buyers that modern vinyl records are poorly manufactured.", "To argue that digital audio should intentionally add static sounds.", "To explain why young listeners return half of their purchases.", "To illustrate how consumers reframe an imperfection as a mark of authenticity."], 3], ["What underlying contrast ties the entire passage together?", ["Frictionless digital abundance versus meaningful physical permanence.", "Expensive live concerts versus free radio broadcasts.", "North American music tastes versus European record labels.", "Independent songwriters versus large streaming studios."], 0]]}, {"title": "The Hidden Footprint of Cloud Storage", "passage": "Describing digital files as \"stored in the cloud\" encourages a comforting illusion: that photos, archived emails, and streamed videos float weightlessly in thin air. In reality, they reside inside vast, windowless data centres packed with thousands of servers humming twenty-four hours a day — facilities that consume immense quantities of electricity both to process information and to keep overheated processors cool.<br><br>Environmental researchers note that a surprisingly large fraction of this stored data is never accessed again after being uploaded. Termed \"dark data,\" it ranges from duplicated holiday snapshots and abandoned project drafts to forgotten email attachments sitting indefinitely on corporate servers. Individually, deleting a single blurry photo saves a negligible amount of power; scaled across billions of devices, however, routine digital housekeeping can noticeably curb demand on already strained power grids.<br><br>Responsibility cannot rest solely on private users, of course. Technology firms play the decisive role by shifting data centres toward renewable energy, recycling waste heat to warm nearby housing estates, and designing automatic prompts that encourage clients to archive or delete obsolete backups. Still, as consumers become more conscious of plastic bags and short-haul flights, rethinking our endless digital hoarding may prove the next overdue frontier of everyday sustainability.", "questions": [["Why does the writer call \"the cloud\" a \"comforting illusion\"?", ["People mistakenly believe cloud accounts are completely immune to hackers.", "Cloud storage actually uses no physical hard drives at all.", "The metaphor hides the heavy energy-consuming hardware behind online storage.", "Most users prefer saving files on physical paper instead."], 2], ["What is \"dark data\" according to paragraph 2?", ["Encrypted files restricted to national security agencies.", "Stored digital files that are rarely or never opened again.", "Energy-efficient software programmed to dim computer screens.", "Personal photographs accidentally deleted by phone updates."], 1], ["What do technology firms need to do alongside individual users?", ["Charge higher monthly fees for holiday photographs.", "Ban all corporate emails containing attachments.", "Shut down data centres every night after midnight.", "Power facilities with renewables, reuse waste heat, and prompt cleanup of old files."], 3], ["In paragraph 2, \"negligible\" is closest in meaning to:", ["so small as to be scarcely worth noticing", "dangerously high and irreversible", "legally punishable by fine", "difficult to measure accurately"], 0], ["In paragraph 3, \"overdue\" suggests that reconsidering digital hoarding is:", ["already finished across Europe", "too expensive to attempt right now", "long past the time it should have started", "unnecessary for household consumers"], 2], ["Choose the correct passive-infinitive structure from paragraph 1: \"Immense electricity is needed _____ thousands of overheated processors cool.\"", ["to keeping", "to keep", "for keep", "keeping"], 1], ["Complete this sentence with the correct relative structure: \"Billions of files are uploaded every day, most of _____ are never viewed again.\"", ["that", "which", "them", "what"], 1], ["Which second-conditional sentence accurately reflects the idea in paragraph 2?", ["If users deleted old files, electricity demand drops tomorrow.", "If users will delete old files, demand dropped noticeably.", "If users had deleted old files, grids are less strained now.", "If users routinely deleted redundant files, demand on power grids would ease."], 3], ["Why does the writer compare digital hoarding to plastic bags and short-haul flights in the final sentence?", ["To place online habits alongside more familiar environmental choices readers already recognise.", "To argue that cloud storage produces more pollution than aviation globally.", "To suggest airlines should replace paper boarding passes with DVDs.", "To criticise travellers who carry laptops on flights."], 0], ["What is the writer's balanced stance regarding individual vs corporate responsibility?", ["Ordinary users alone should solve the problem by quitting social media.", "Private citizens bear zero responsibility because servers run automatically.", "Companies hold primary leverage, though collective personal habits still matter.", "Government bans on photographs are the only realistic remedy."], 2]]}, {"title": "When Cities Push Back Against Overtourism", "passage": "For decades, municipal leaders viewed rising visitor numbers as an unmixed blessing: more tourists meant bustling cafés, thriving museums, and higher tax receipts. Recently, however, residents in historic destinations from Venice to Barcelona have begun protesting that success has crossed a tipping point. When narrow medieval streets choke with day-trippers and traditional grocers give way to souvenir kiosks, local communities feel pushed to the margins of their own cities.<br><br>Housing shortages lie at the heart of the tension. As investors convert entire apartment blocks into short-term holiday lets, long-term rental supply shrinks so sharply that nurses, teachers, and young families can no longer afford to live near their workplaces. In response, several councils have introduced overnight tourist levies, capped cruise-ship arrivals, and required licences for short-term rentals.<br><br>Tourism operators caution that heavy restrictions risk harming livelihoods in cities heavily dependent on hospitality. Yet advocates argue that unchecked growth destroys the very charm visitors travel to experience. As one urban researcher put it, a destination that ceases to work for the people who inhabit it will eventually lose its appeal for guests as well.", "questions": [["Why have residents in several historic cities begun protesting tourism?", ["Museums stopped offering discounts to international travellers.", "Municipal governments banned all short-term visitors outright.", "Café owners closed their terraces during the summer holidays.", "Excessive visitor numbers and commercial shifts are undermining everyday local life."], 3], ["What is identified as the core driver of local housing tension?", ["Converting residential flats into short-term holiday rentals.", "Building too many cruise-ship terminals inside residential parks.", "Teachers and nurses refusing to rent outside city centres.", "Rising municipal taxes on traditional grocery shops."], 0], ["What warning do tourism operators raise in paragraph 3?", ["Cruise ships may refuse to carry licensed guides.", "Overly strict limits could damage jobs in hospitality-dependent economies.", "Local residents will stop visiting museums without tourists.", "Tourist levies will make souvenir kiosks permanently illegal."], 1], ["In paragraph 1, what does \"tipping point\" mean?", ["A scenic lookout above a medieval street.", "A small cash reward paid to tour guides.", "A critical stage beyond which a situation changes sharply or turns harmful.", "The exact month when museum ticket prices drop."], 2], ["In paragraph 1, \"unmixed blessing\" means something viewed as:", ["impossible to predict", "unfair to minority groups", "confusing and contradictory", "entirely positive with no drawbacks"], 3], ["Complete the structure from paragraph 2 accurately: \"Long-term rental supply shrinks _____ sharply _____ nurses and teachers can no longer afford city-centre flats.\"", ["so / that", "such / that", "too / that", "very / so"], 0], ["Choose the grammatically correct sentence expressing the warning in paragraph 3: \"Many critics say it is high time councils _____ stricter caps on holiday lets.\"", ["enforce", "will enforce", "have enforced", "enforced"], 3], ["In \"cities heavily dependent on hospitality\", which option correctly expands the bold phrase into a full relative clause?", ["which heavily depend on", "that are heavily dependent on", "whose hospitality depends on", "where are dependent on"], 1], ["What rhetorical effect does the researcher's final quote achieve?", ["It introduces statistical evidence about airline tickets.", "It proves tourism operators oppose every municipal regulation.", "It ties residents' interests and tourists' interests together into one compelling conclusion.", "It shifts the discussion away from European cities toward rural farming."], 2], ["How does the writer characterise the challenge facing historic cities?", ["As a delicate balancing act between economic reliance on tourism and community liveability.", "As a temporary problem that will vanish automatically next season.", "As a straightforward conflict where residents are completely wrong.", "As an issue caused exclusively by museum directors."], 0]]}, {"title": "The Quiet Cost of Decision Fatigue", "passage": "Every day, the average adult makes thousands of minor choices — from which notification to answer first to what to wear, cook, or click before midnight. While no single choice feels demanding, psychologists suggest that sustained choosing gradually depletes mental stamina, a phenomenon widely dubbed decision fatigue. By late afternoon, tired decision-makers tend to fall back on two predictable shortcuts: choosing the easiest default option or putting the decision off altogether.<br><br>Research illustrates how sharply this pattern affects judgement. In workplace settings, professionals reviewing complex proposals at the end of a decision-heavy day are far more likely to approve familiar templates or decline unfamiliar ideas simply because evaluating novelty requires extra effort. Consumers face a parallel trap online: after comparing dozens of specifications, weary shoppers often impulsively pay extra for unnecessary upgrades just to bring the search to an end.<br><br>Minimising trivial choices helps preserve clarity for what genuinely matters. Rather than obsessing over every small preference, high-performing teams establish clear routines, narrow routine options, and tackle complex strategic calls earlier in the day. As a result, mental energy is channelled toward deliberate judgement rather than squandered on low-stakes clutter.", "questions": [["According to paragraph 1, how do people typically react once decision fatigue sets in?", ["They become unusually enthusiastic about comparing new options.", "They lean toward simple defaults or postpone deciding entirely.", "They immediately seek written advice from psychologists.", "They spend twice as long carefully reading every notification."], 1], ["What workplace consequence is described in paragraph 2?", ["Teams miss major deadlines because morning calls run late.", "Managers stop reading familiar templates early in the day.", "Fatigued reviewers may reject novel ideas to avoid extra mental effort.", "Employees refuse to compare product specifications online."], 2], ["Which strategy do effective teams use to counter decision fatigue?", ["Leaving the toughest strategic decisions until late afternoon.", "Increasing the number of choices for routine daily tasks.", "Answering every message the instant a notification appears.", "Setting routines and handling important decisions earlier in the day."], 3], ["In paragraph 1, \"depletes\" is closest in meaning to:", ["gradually uses up", "secretly multiplies", "restores completely", "records permanently"], 0], ["In paragraph 3, \"squandered\" is closest in meaning to:", ["invested carefully", "wasted foolishly", "measured precisely", "borrowed temporarily"], 1], ["Choose the correct grammatical form to complete this paraphrase of paragraph 1: \"Tired decision-makers tend to rely on defaults or _____ the decision off entirely.\"", ["putted", "to putting", "put", "putting"], 2], ["Complete this sentence grammatically to reflect paragraph 3: \"_____ trivial choices a day holds, simplifying routines saves crucial mental energy.\"", ["No matter how many", "Despite how many", "Although how many", "However much"], 0], ["Identify the sentence that contains a grammatical error based on Text 8's vocabulary:", ["Narrowing routine options frees up time for strategic thinking.", "Professionals are prone to declining unfamiliar proposals when exhausted.", "Whether consumers buy an upgrade or abandon their basket depends on fatigue.", "Neither the shopper nor the reviewer realised how easily could tiredness affect judgement."], 3], ["Why does the writer pair a workplace example with an online shopping example in paragraph 2?", ["To prove that shopping online is more exhausting than managing staff.", "To criticise software firms for selling unnecessary upgrades to reviewers.", "To show that decision fatigue influences both professional and everyday contexts.", "To argue that shoppers make fairer judgements than executives."], 2], ["Which statement best summarises the writer's implicit advice?", ["Avoid making any major decisions during the workweek.", "Treat mental attention as a finite resource and design habits to protect it.", "Delegate all personal choices to digital apps and notifications.", "Stop evaluating unfamiliar ideas entirely in team meetings."], 1]]}, {"title": "Proposal — \"Right to Disconnect\" Trial", "passage": "To: Executive Leadership Committee<br><br>From: Nadia Belhadj, Head of People & Culture<br><br>Subject: Proposal for a twelve-week \"Right to Disconnect\" pilot<br><br>Internal exit interviews over the past year reveal a recurring theme: departing specialists rarely cite salary as their primary reason for leaving; instead, they point to burnout fuelled by late-evening emails and weekend chat messages. Although the firm has never formally demanded round-the-clock availability, leaving instant replies unaddressed has blurred expectations across regional teams.<br><br>I therefore propose a twelve-week pilot limiting internal non-urgent messaging between 7:00 p.m. and 7:30 a.m. local time, as well as throughout weekends. Staff wishing to clear their inbox outside those hours may still draft messages, provided that they schedule delivery for the next working morning. Should a genuine client outage or safety emergency arise, designated on-call leads may contact affected colleagues by phone — not chat apps — to guarantee rapid escalation.<br><br>To assess impact objectively, People & Culture will track after-hours message volume, voluntary turnover inquiries, and client response targets during the trial. If service metrics remain stable, we will recommend adopting the policy company-wide next quarter. Please review the attached FAQ sheet before Thursday's committee vote.", "questions": [["According to exit interviews, why have skilled staff been leaving the firm?", ["Exhaustion linked to frequent after-hours messages and blurred boundaries.", "Uncompetitive base salaries compared with rival firms.", "Mandatory weekend shifts written into every employment contract.", "Poor phone reception during client safety emergencies."], 0], ["What may an employee still do at 9:30 p.m. under the proposed pilot?", ["Send routine chat messages expecting immediate replies.", "Phone any colleague to discuss non-urgent inbox updates.", "Bypass regional time zones by switching off local settings.", "Write an email draft and schedule it to send the following morning."], 3], ["When is out-of-hours contact explicitly allowed during the pilot?", ["Whenever a manager wants feedback on an internal proposal.", "If a team falls slightly behind on a draft newsletter.", "Only in genuine client outages or safety emergencies, via phone from on-call leads.", "On Sunday evenings after 7:00 p.m. via group chat."], 2], ["In paragraph 1, \"recurring\" is closest in meaning to:", ["happening repeatedly over time", "solved quickly once and for all", "strictly confidential", "surprising and rare"], 0], ["In paragraph 2, \"designated\" means:", ["recently dismissed", "officially appointed for a specific role", "temporarily unavailable", "anonymously elected"], 1], ["Look at \"Should a genuine client outage arise, designated leads may contact colleagues.\" What does \"Should... arise\" express grammatically?", ["Moral obligation about a past mistake.", "Certainty that an outage happens every evening.", "Criticism of colleagues who miss calls.", "A formal inverted first conditional meaning \"If a genuine outage arises...\""], 3], ["Choose the grammatically correct clause matching the formal style of paragraph 2: \"Staff may draft emails late at night _____ they schedule delivery for the next morning.\"", ["unless", "despite", "provided that", "even if"], 2], ["Which sentence correctly reports Nadia's recommendation from paragraph 3?", ["Nadia insisted to adopt the policy immediately without metrics.", "Nadia recommended adopting the policy company-wide if service metrics stayed stable.", "Nadia suggested the committee adopting the policy yesterday.", "Nadia proposed them to adopt the policy after removing all phone lines."], 1], ["Why does Nadia explicitly list \"client response targets\" among the trial's evaluation metrics?", ["To prove clients prefer sending messages late on Sunday nights.", "To delay Thursday's committee vote until next year.", "To guarantee bonuses for the People & Culture department.", "To reassure leadership that employee wellbeing will not undermine client service."], 3], ["Which phrase best captures the register and tone of this memo?", ["Formal, evidence-based, and diplomatically persuasive.", "Casual, sarcastic, and openly critical of leadership.", "Defensive, vague, and overly emotional.", "Promotional, exaggerated, and aimed at external customers."], 0]]}, {"title": "The Lost Art of Being Bored", "passage": "Waiting five minutes for a kettle to boil or sitting on a quiet bus used to invite an unhurried drift of thought. Today, scarcely has a pause opened up before a thumb instinctively reaches for a smartphone, filling every idle gap with short videos, headlines, or half-read messages. For modern minds, silence has grown weirdly uncomfortable — a void to be plugged immediately rather than a space to inhabit.<br><br>Yet neuroscientists argue that this relentless stimulation carries a quiet penalty. When we stop supplying the brain with external input, its \"default mode network\" switches on — linking scattered memories, testing future scenarios, and surfacing unexpected connections between unrelated ideas. Only when the mind is left unscheduled and mildly bored does much of that quiet synthesis occur. Many writers and researchers still confess that their sharpest breakthroughs arrived not at a desk, but halfway through an aimless walk or a long train ride without signal.<br><br>Cultivating tolerance for small stretches of boredom need not mean abandoning modern devices altogether. Leaving the phone in a coat pocket during a ten-minute walk or staring out of a café window without headphones restores a rhythm humans relied on for centuries. Paradoxically, giving attention nothing to chase may be the quickest way to recover the focus required for everything that truly matters.", "questions": [["What everyday habit does the writer observe in paragraph 1?", ["Commuters now read longer novels on quiet buses than before.", "People spend five minutes staring at kettles to practise mindfulness.", "Most people instinctively fill even tiny pauses with smartphone content.", "Modern headlines are too detailed to finish on short bus rides."], 2], ["What happens in the brain when external stimulation stops?", ["A background network activates to connect memories and generate fresh ideas.", "The brain stops forming any links between past experiences and future plans.", "Memory capacity decreases sharply until a video is watched.", "Researchers experience immediate exhaustion and stop concentrating."], 0], ["Which practical suggestion does the writer offer in paragraph 3?", ["Delete all news and messaging apps permanently.", "Leave your phone pocketed during short walks or quiet café moments.", "Avoid taking train journeys that lack mobile signal.", "Replace every desk-based workday with aimless outdoor travel."], 1], ["In paragraph 1, \"void\" is closest in meaning to:", ["noisy argument", "rigid timetable", "sharp warning", "empty space"], 3], ["In paragraph 2, \"relentless\" means:", ["gentle and occasional", "surprisingly brief", "continuous and unceasing", "easily forgotten"], 2], ["Look at \"Only when the mind is left unscheduled does much of that quiet synthesis occur.\" Why is \"does\" placed before the subject?", ["The sentence quotes a direct scientific interview question.", "An Only when... adverbial clause at the start triggers subject-auxiliary inversion.", "Synthesis is plural, so does is required for agreement.", "Passive sentences always require does before the main verb."], 1], ["Complete this sentence grammatically to reflect paragraph 3: \"People used to _____ quiet bus rides, whereas many now struggle to resist _____ for their phones.\"", ["experiencing / to reach", "experience / to reach", "experienced / reaching", "experience / reaching"], 3], ["In paragraph 1, \"scarcely has a pause opened up before a thumb instinctively reaches...\" is closest in grammatical structure and meaning to:", ["Because a pause had opened up, a thumb never reached for a phone.", "Long after a pause ends, people slowly remember their phones.", "Almost immediately after a pause begins, a thumb reaches for a phone.", "Unless a pause lasts ten minutes, nobody looks at a phone."], 2], ["What is the rhetorical role of the final sentence (\"Paradoxically, giving attention nothing to chase may be the quickest way to recover the focus...\")?", ["It contradicts paragraph 2 by claiming boredom destroys attention.", "It crystallises the essay's central irony in a memorable closing insight.", "It blames smartphone manufacturers for causing insomnia.", "It invites readers to buy a timer for short walks."], 1], ["Which title best captures the writer's overall attitude and argument?", ["In Defence of Unplugged Silence: Why Small Moments of Boredom Matter", "Why Smartphones Should Be Outlawed on Public Transport", "Inside the Laboratory: A Technical History of the Default Mode Network", "How Short Videos Double Creative Speed at the Office"], 0]]}];
  function ptBuildQuestions(){
    const lvl=PT_SEQ[ptState.levelIdx];
    if(ptState.lang==='english' && lvl==='B2'){
      const tx=PT_B2_TEXTS[Math.floor(Math.random()*PT_B2_TEXTS.length)];
      return tx.questions.map(q=>({type:'reading',part:tx.title,passage:tx.passage,prompt:q[0],options:q[1].slice(),answer:q[2]}));
    }
    if(ptState.lang==='english' && PT_PARTS[lvl]){
      const parts=PT_PARTS[lvl];
      if(parts.some(p=>p.groups)){
        const qs=[]; const plan=[3,3,2,2];
        parts.forEach((part,i)=>{
          if(part.groups){
            const g=part.groups[Math.floor(Math.random()*part.groups.length)];
            g.questions.slice().sort(()=>Math.random()-0.5).slice(0,plan[i])
              .forEach(q=>qs.push({type:'reading',part:g.title,passage:g.passage,prompt:q[0],options:q[1],answer:q[2]}));
          } else {
            part.questions.slice().sort(()=>Math.random()-0.5).slice(0,plan[i])
              .forEach(q=>qs.push({type:'writing',part:part.title,prompt:q[0],options:q[1],answer:q[2]}));
          }
        });
        return qs.sort(()=>Math.random()-0.5);
      }
      const base=Math.floor(10/parts.length), extra=10-base*parts.length;
      const order=parts.map((p,i)=>i).sort(()=>Math.random()-0.5);
      const qs=[];
      parts.forEach((part,i)=>{
        const take=base+(order.indexOf(i)<extra?1:0);
        part.questions.slice().sort(()=>Math.random()-0.5).slice(0,take)
          .forEach(q=>qs.push({type:'writing',part:part.title,prompt:q[0],options:q[1],answer:q[2]}));
      });
      return qs.sort(()=>Math.random()-0.5);
    }
    const write=PT_WRITE[ptState.lang][lvl];
    const qs=[];
    for(let i=0;i<5;i++){
      const correct=write[i][1][0];
      const distract=[];
      for(let k=1;distract.length<3&&k<10;k++){ const a=write[(i+k)%10][1][0]; if(a!==correct&&!distract.includes(a)) distract.push(a); }
      const opts=[correct].concat(distract).sort(()=>Math.random()-0.5);
      qs.push({type:'writing',prompt:write[i][0],options:opts,answer:opts.indexOf(correct)});
      const r=PT_READ[ptState.lang][lvl][i];
      qs.push({type:'reading',passage:r[0],prompt:r[1],options:r[2],answer:r[3]});
    }
    return qs;
  }
  function ptIsBLevel(lvl){ return ['B1','B1+','B2'].includes(lvl); }
  function ptQSeconds(lvl){ return ['A1','A2','A2+'].includes(lvl)?30:45; }
  function renderReadingScreen(q){
    const body=$('#test-body'); if(!body) return;
    document.querySelector('.oc-pt-dialog')?.classList.remove('oc-pt-wide');
    const L={ar:['اقرأ النص بهدوء','عرض الأسئلة'],en:['Read the text calmly','Show the questions'],fr:['Lisez le texte calmement','Afficher les questions']}[currentLang];
    body.innerHTML=ptSegments()+
      '<div class="oc-pt-progress-head"><span class="oc-pt-qcount">'+L[0]+'</span>'+
      '<span class="oc-pt-timer" id="pt-timer"><i class="fa-regular fa-clock"></i> 2:30</span></div>'+
      '<div class="oc-pt-reading"><div class="oc-pt-passage oc-pt-passage-solo" dir="ltr">'+q.passage+'</div>'+
      '<button type="button" class="ep-btn-primary oc-btn-primary oc-pt-show-q" id="pt-show-q">'+L[1]+'</button></div>';
    let left=150; ptStopTimer();
    const reveal=()=>{ ptStopTimer(); ptState.revealed=ptState.revealed||{}; ptState.revealed[q.passage.slice(0,80)]=true; renderWriteQuestion(true); };
    ptTimer=setInterval(()=>{
      left--;
      const el=$('#pt-timer');
      if(el){ el.innerHTML='<i class="fa-regular fa-clock"></i> '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0'); el.classList.toggle('urgent',left<=15); }
      if(left<=0) reveal();
    },1000);
    $('#pt-show-q').addEventListener('click',reveal);
  }
  function renderWriteQuestion(justRevealed){
    const body=$('#test-body'); if(!body) return;
    const lvl=PT_SEQ[ptState.levelIdx];
    const q=ptState.questions[ptState.qIdx];
    ptState.selected=-1;
    if(ptIsBLevel(lvl) && q.passage && !(ptState.revealed&&ptState.revealed[q.passage.slice(0,80)])){
      renderReadingScreen(q); return;
    }
    const pct=Math.round((ptState.qIdx/ptState.questions.length)*100);
    const secs=ptQSeconds(lvl);
    const split=ptIsBLevel(lvl) && !!q.passage;
    document.querySelector('.oc-pt-dialog')?.classList.toggle('oc-pt-wide',split);
    const qHtml='<p class="oc-pt-prompt" dir="ltr">'+q.prompt+'</p>'+
      '<div class="oc-pt-options" role="radiogroup">'+
        q.options.map((opt,i)=>'<button type="button" class="oc-pt-option" role="radio" aria-checked="false" data-pt-opt="'+i+'" dir="ltr">'+
          '<span class="oc-pt-opt-letter">'+'ABCD'[i]+'</span><span>'+opt+'</span></button>').join('')+
      '</div>'+
      '<div class="oc-pt-actions"><button type="button" class="ep-btn-primary oc-btn-primary" id="pt-next" disabled><span>'+t('oc_pt_next')+'</span></button></div>';
    body.innerHTML=ptSegments()+
      '<div class="oc-pt-progress-head"><span class="oc-pt-qcount">'+({ar:'السؤال ',en:'Question ',fr:'Question '}[currentLang]||'')+(ptState.qIdx+1)+({ar:' من ',en:' of ',fr:' sur '}[currentLang]||' / ')+ptState.questions.length+'</span>'+
      '<span class="oc-pt-timer'+(justRevealed?' oc-pt-timer-in':'')+'" id="pt-timer"><i class="fa-regular fa-clock"></i> '+secs+'</span></div>'+
      '<div class="oc-pt-progress"><span style="width:'+pct+'%"></span></div>'+
      (split
        ? '<div class="oc-pt-split'+(justRevealed?' oc-pt-split-in':'')+'"><div class="oc-pt-pane oc-pt-pane-text"><div class="oc-pt-passage" dir="ltr">'+q.passage+'</div></div><div class="oc-pt-pane oc-pt-pane-q">'+qHtml+'</div></div>'
        : (q.passage?'<div class="oc-pt-passage" dir="ltr">'+q.passage+'</div>':'')+qHtml);
    $$('[data-pt-opt]',body).forEach(btn=>btn.addEventListener('click',()=>{
      ptState.selected=parseInt(btn.dataset.ptOpt,10);
      $$('[data-pt-opt]',body).forEach(b=>{ b.classList.toggle('selected',b===btn); b.setAttribute('aria-checked',b===btn?'true':'false'); });
      const n=$('#pt-next'); if(n) n.disabled=false;
    }));
    let left=secs;
    ptStopTimer();
    ptTimer=setInterval(()=>{
      left--;
      const el=$('#pt-timer');
      if(el){ el.innerHTML='<i class="fa-regular fa-clock"></i> '+left; el.classList.toggle('urgent',left<=10); }
      if(left<=0){ ptStopTimer(); submitWriteAnswer(); }
    },1000);
    $('#pt-next').addEventListener('click',()=>{ ptStopTimer(); submitWriteAnswer(); });
  }
  function submitWriteAnswer(){
    const lvl=PT_SEQ[ptState.levelIdx];
    const q=ptState.questions[ptState.qIdx];
    if(ptState.selected===q.answer) ptState.correct++;
    ptState.totalAsked++;
    ptState.qIdx++;
    if(ptState.qIdx<ptState.questions.length){ renderWriteQuestion(); return; }
    ptState.scores[lvl]=ptState.correct;
    if(ptState.correct>=Math.ceil(ptState.questions.length*0.8)){
      ptState.passed.push(lvl); ptState.totalCorrect+=ptState.correct;
      if(ptState.levelIdx>=PT_SEQ.length-1){ finishPlacementTest(); return; }
      ptState.levelIdx++;
      renderLevelPassed(lvl);
    } else if(!ptState.retries[lvl]){
      ptState.retries[lvl]=true;
      renderLevelFailed(lvl,true);
    } else {
      renderLevelFailed(lvl,false);
    }
  }
  function renderLevelPassed(lvl){
    const body=$('#test-body'); if(!body) return;
    const L={ar:['أحسنت! اجتزت مستوى','إلى المستوى التالي'],en:['Well done! You passed','Next level'],fr:['Bravo ! Niveau validé','Niveau suivant']}[currentLang];
    body.innerHTML=ptSegments()+
      '<div class="oc-pt-level-hero oc-pt-passed"><div class="oc-pt-level-badge pop"><i class="fa-solid fa-check"></i></div>'+
      '<h3>'+L[0]+' '+lvl+'</h3><p>'+ptState.scores[lvl]+' / '+ptState.questions.length+'</p>'+
      '<button type="button" class="ep-btn-primary oc-btn-primary" id="pt-level-next">'+L[1]+': '+PT_SEQ[ptState.levelIdx]+'</button></div>';
    $('#pt-level-next').addEventListener('click',()=>{ ptState.qIdx=0; ptState.correct=0; ptState.questions=ptBuildQuestions(); renderWriteQuestion(); });
  }
  function renderLevelFailed(lvl,canRetry){
    const body=$('#test-body'); if(!body) return;
    const L={ar:['أحسنت المحاولة! مستواك الحالي قريب من','كل إجابة تقرّبك أكثر — واصل وستصل','حاول مرة أخرى','إنهاء وعرض نتيجتي'],
      en:['Great effort! Your current level is close to','Every answer brings you closer — keep going','Try once more','Finish and see my result'],
      fr:['Bel effort ! Votre niveau actuel est proche de','Chaque réponse vous rapproche — continuez','Réessayer une fois','Terminer et voir mon résultat']}[currentLang];
    body.innerHTML=ptSegments()+
      '<div class="oc-pt-level-hero"><div class="oc-pt-level-badge pop"><i class="fa-solid fa-seedling"></i></div>'+
      '<h3>'+L[0]+' '+lvl+'</h3><p>'+ptState.correct+' / '+ptState.questions.length+' · '+L[1]+'</p>'+
      '<button type="button" class="ep-btn-primary oc-btn-primary" id="pt-level-finish">'+L[3]+'</button>'+
      (canRetry?'<button type="button" class="oc-pt-retake" id="pt-level-retry">'+L[2]+'</button>':'')+'</div>';
    if(canRetry) $('#pt-level-retry').addEventListener('click',()=>renderLevelIntro(true));
    $('#pt-level-finish').addEventListener('click',finishPlacementTest);
  }
  function finishPlacementTest(){
    ptStopTimer(); ptGuardOff();
    const level=ptState.passed.length?ptState.passed[ptState.passed.length-1]:'A1';
    const result={lang:ptState.lang,level:level,correct:ptState.totalCorrect,total:ptState.totalAsked,
      skills:{writing:{correct:ptState.totalCorrect,total:ptState.totalAsked}},
      scores:ptState.scores,date:new Date().toISOString(),revealed:true};
    ptSave(result); ptState=null; updateTestButton();
    if(window._lrMode){ window.lrWriteResult(result); }
    else leadUpsert('اجتاز الاختبار',{langType:{english:'English',french:'French',spanish:'Spanish'}[result.lang]||result.lang,
      langLevel:result.level,levelTest:'yes',placementLevel:result.level,
      placementScore:result.correct+'/'+result.total,placementSkills:result.skills,source:'placement-test'}).catch(()=>{});
    renderTestResult(result,true);
  }

  function renderTestRetakeConfirm(back) {
    const body = $('#test-body');
    if (!body) return;
    body.innerHTML =
      '<div class="oc-pt-confirm">' +
        '<div class="oc-pt-confirm-icon"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i></div>' +
        '<h3>' + t('oc_pt_retake_title') + '</h3>' +
        '<p>' + t('oc_pt_retake_note') + '</p>' +
        '<div class="oc-pt-confirm-btns">' +
          '<button type="button" class="oc-pt-confirm-yes" id="pt-retake-yes">' + t('oc_pt_retake_yes') + '</button>' +
          '<button type="button" class="oc-pt-retake" id="pt-retake-no">' + t('oc_pt_retake_no') + '</button>' +
        '</div>' +
      '</div>';
    $('#pt-retake-yes')?.addEventListener('click', () => {
      try { localStorage.removeItem(PT_KEY); } catch (e) { /* تجاهل */ }
      ptState = null;
      updateTestButton();
      renderTestIntro();
    });
    $('#pt-retake-no')?.addEventListener('click', back);
  }

  function renderTestLocked(result) {
    const body = $('#test-body');
    if (!body) return;
    body.innerHTML =
      '<div class="oc-pt-locked">' +
        '<div class="oc-pt-lock-badge"><i class="fa-solid fa-lock" aria-hidden="true"></i></div>' +
        '<div class="oc-pt-blur-level" aria-hidden="true">Z9</div>' +
        '<h3>' + t('oc_pt_locked_title') + '</h3>' +
        '<p>' + t('oc_pt_locked_text') + '</p>' +
        '<p class="oc-pt-locked-lang">' + ptLangName(result.lang) + ' · ' + result.total + ' ' + t('oc_pt_questions') + '</p>' +
        '<button type="button" class="ep-btn-primary oc-btn-primary oc-pt-register" id="pt-register-btn">' +
          '<i class="fa-solid fa-lock-open" aria-hidden="true"></i><span>' + t('oc_pt_register_reveal') + '</span></button>' +
        '<button type="button" class="oc-pt-retake" id="pt-retake-btn">' + t('oc_pt_retake') + '</button>' +
      '</div>';
    $('#pt-register-btn')?.addEventListener('click', () => {
      closeTestModal();
      openModal();
    });
    $('#pt-retake-btn')?.addEventListener('click', () => renderTestRetakeConfirm(() => renderTestLocked(result)));
  }

  function renderTestResult(result, showRetake) {
    const body = $('#test-body');
    if (!body) return;
    const desc = t('oc_pt_level_' + result.level.toLowerCase().replace('+','plus')) || '';
    body.innerHTML =
      '<div class="oc-pt-result">' +
        '<span class="oc-pt-result-eyebrow">' + t('oc_pt_your_level') + ' · ' + ptLangName(result.lang) + '</span>' +
        '<div class="oc-pt-result-ring"><div class="oc-pt-result-level">' + result.level + '</div></div>' +
        '<p>' + desc + '</p>' +
        '<div class="oc-pt-scale">' + ['A1','A2','A2+','B1','B1+','B2'].map(l =>
          '<span class="' + (l === result.level ? 'active' : '') + '">' + l + '</span>').join('') + '</div>' +
        '<button type="button" class="ep-btn-primary oc-btn-primary oc-pt-register" id="pt-complete-btn">' +
          ({ar:'إتمام التسجيل',en:'Complete registration',fr:"Terminer l'inscription"}[currentLang]||'إتمام التسجيل') + '</button>' +
        (showRetake ? '<button type="button" class="oc-pt-retake" id="pt-retake-btn">' + t('oc_pt_retake') + '</button>' : '') +
      '</div>';
    $('#pt-retake-btn')?.addEventListener('click', () => renderTestRetakeConfirm(() => renderTestResult(result, showRetake)));
    $('#pt-complete-btn')?.addEventListener('click', () => {
      closeTestModal(); openModal();
      const lead=leadLoad();
      if(lead){ const a=$('#f-firstname'),b=$('#f-lastname'),c=$('#f-phone');
        if(a)a.value=lead.firstname||''; if(b)b.value=lead.lastname||''; if(c)c.value=lead.phone||''; }
      const ls=$('#f-language'); if(ls) ls.value=result.lang;
      const lv=$('#f-level'); if(lv) lv.value=['A1','A2','A2+','B1','B1+','B2'].includes(result.level)?result.level:'B2';
      [ls,lv].forEach(s=>{ if(s){ s.disabled=true; s.classList.add('oc-locked-field'); s.title=({ar:'مثبت من نتيجة الاختبار',en:'Locked from your test result',fr:'Verrouillé par votre résultat'}[currentLang]||''); } });
    });
  }

  function initPlacementTest() {
    /* ── وضع QR دورات اللغات: ?lr=ID&fn=&ln=&lang= ── */
    window.lrWriteResult=function(result){
      const key='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpmdGZ2cHVsdGFxdWZoc2VrZGxlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM3NTI2NzMsImV4cCI6MjA5OTMyODY3M30.ep8b2omBGaN2qUB_XG8EE8XDhoRfAVAwnxOgEodEKBc';
      fetch('https://jftfvpultaqufhsekdle.supabase.co/rest/v1/language_registrations?id=eq.'+encodeURIComponent(window._lrMode.id),
        {method:'PATCH',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=minimal'},
         body:JSON.stringify({cefr_level:result.level,level_test:'نعم'})}).catch(()=>{});
    };
    (function(){
      const q=new URLSearchParams(location.search);
      if(!q.get('lr'))return;
      const langMap={'الإنجليزية':'english','الفرنسية':'french','الإسبانية':'spanish',English:'english',French:'french',Spanish:'spanish'};
      window._lrMode={id:q.get('lr'),fn:q.get('fn')||'',ln:q.get('ln')||'',lang:langMap[q.get('lang')]||null};
      setTimeout(()=>{
        openTestModal();
        const body=$('#test-body'); if(!body)return;
        const m=window._lrMode;
        const head='<div style="text-align:center;margin-bottom:16px"><div style="font-size:22px;font-weight:900">'+m.fn+' '+m.ln+'</div>'+
          '<div dir="ltr" style="color:#1333d1;font-weight:800">'+m.id+'</div>'+
          '<p class="oc-pt-intro">اختبار تحديد المستوى — يبدأ من A1 ويتدرج حسب إجاباتك، ونتيجتك تُسجَّل مباشرة في ملفك.</p></div>';
        if(m.lang){
          body.innerHTML=head+'<button type="button" class="ep-btn-primary oc-btn-primary" id="lr-start" style="width:100%">ابدأ اختبار تحديد المستوى</button>';
          $('#lr-start').addEventListener('click',()=>startPlacementTest(m.lang));
        }else{
          renderTestIntro();
          body.insertAdjacentHTML('afterbegin',head);
          $$('[data-pt-lang]',body).forEach(btn=>btn.addEventListener('click',()=>startPlacementTest(btn.dataset.ptLang),{once:true}));
        }
      },600);
    })();
    $('#hero-test-btn')?.addEventListener('click', openTestModal);
    $('#test-close')?.addEventListener('click', closeTestModal);
    $('#test-backdrop')?.addEventListener('click', closeTestModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('#test-modal')?.classList.contains('open')) closeTestModal();
    });
    updateTestButton();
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
    initPlacementTest();
    initFaq();
    initReveal();
    initCounters();
    initParticles();
    renderTrustAvatars();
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

/* Pill Nav: أقسام ضرورية فقط حول اللوقو الأوسط */
(function () {
  var nav = document.getElementById('ep-navbar');
  var links = document.getElementById('ep-nav-links');
  if (!nav || !links) return;
  var keep = ['#programs', '#teachers', '#announcements', '#languages', '#packages', 'student.html', 'nav-register-btn', 'index.html'];
  links.querySelectorAll('li').forEach(function (li) {
    var a = li.querySelector('a,button');
    var href = a ? (a.getAttribute('href') || '') : '';
    var id = a ? a.id : '';
    if (keep.some(function (k) { return href.indexOf(k) !== -1 || id === k; })) li.classList.add('hr-nav-keep');
    if (a && !a.querySelector('.hr-roll')) {
      var roll = document.createElement('span');
      roll.className = 'hr-roll';
      roll.innerHTML = a.innerHTML;
      a.innerHTML = '';
      a.appendChild(roll);
    }
  });
})();

/* نقل أزرار CTA لليسار من اللوقو */
(function(){var r=document.querySelector('.ep-nav-right');var links=document.getElementById('ep-nav-links');
 if(!r||!links)return;
 links.querySelectorAll('li.hr-nav-keep').forEach(function(li){
   if(li.querySelector('.ep-nav-cta')){li.style.listStyle='none';r.insertBefore(li,r.firstChild);}
 });})();

/* تبديل لغة صارم: كل ضغطة تفرض اللغة وتتحقق */
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.ep-lang-btn[data-lang]');
  if (!btn) return;
  var lang = btn.getAttribute('data-lang');
  if (typeof setLang === 'function') setLang(lang);
  localStorage.setItem('ep-lang', lang);
  document.querySelectorAll('.ep-lang-btn').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-lang') === lang);
  });
}, true);

/* لست متأكداً -> زر اختبار المستوى */
(function(){
  var sel=document.getElementById('f-level'), btn=document.getElementById('f-level-test-btn');
  if(!sel||!btn) return;
  sel.addEventListener('change',function(){ btn.hidden = sel.value!=='not_sure'; });
  btn.addEventListener('click',function(){ var h=document.getElementById('hero-test-btn'); if(h) h.click(); });
})();
