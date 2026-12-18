/* ==========================================
   E-PLUS Online Courses — Page Script
   i18n compatible with main website (localStorage ep-lang / ep-theme)
   ========================================== */

/* ─── EDITABLE DATA: Teachers ─── */
const TEACHERS = [
  { name: 'زلومة أحمد', lang: 'en' },
  { name: 'كرام الصادق', lang: 'en' },
  { name: 'بادة محمد العربي', lang: 'en' },
  { name: 'رويسي نور', lang: 'en' },
  { name: 'حميدي بلقيس', lang: 'fr' },
  { name: 'حاصي أميرة', lang: 'fr' },
  { name: 'كرام وجدان', lang: 'es' }
];

/* ─── EDITABLE DATA: Packages (placeholder prices — owner can edit) ─── */
const PACKAGES = {
  basic: {
    featured: false,
    name: { ar: 'الأساسية', en: 'Basic', fr: 'Essentiel' },
    prices: { monthly: '0000 دج', quarterly: '0000 دج / 3 أشهر' },
    period: { ar: 'اشتراك شهري', en: 'Monthly plan', fr: 'Abonnement mensuel' },
    features: [
      { ar: 'حصص أونلاين مرنة', en: 'Flexible online lessons', fr: 'Cours en ligne flexibles' },
      { ar: 'متابعة مستمرة', en: 'Continuous follow-up', fr: 'Suivi continu' },
      { ar: 'مستوى مناسب لك', en: 'Level suited to you', fr: 'Niveau adapté à vous' }
    ]
  },
  pro: {
    featured: true,
    name: { ar: 'المميزة', en: 'Premium', fr: 'Premium' },
    prices: { monthly: '0000 دج', quarterly: '0000 دج / 3 أشهر' },
    period: { ar: 'اشتراك شهري — الأكثر طلباً', en: 'Monthly plan — Most popular', fr: 'Abonnement mensuel — Le plus demandé' },
    features: [
      { ar: 'كل مزايا الباقة الأساسية', en: 'All Basic features', fr: 'Tous les avantages Essentiel' },
      { ar: 'حصص أكثر انتظاماً', en: 'More regular sessions', fr: 'Séances plus régulières' },
      { ar: 'أولوية في تحديد الموعد', en: 'Priority scheduling', fr: 'Priorité de planification' }
    ]
  },
  vip: {
    featured: false,
    name: { ar: 'المتقدمة', en: 'Advanced', fr: 'Avancé' },
    prices: { monthly: '0000 دج', quarterly: '0000 دج / 3 أشهر' },
    period: { ar: 'اشتراك شهري', en: 'Monthly plan', fr: 'Abonnement mensuel' },
    features: [
      { ar: 'كل مزايا الباقة المميزة', en: 'All Premium features', fr: 'Tous les avantages Premium' },
      { ar: 'مرافقة شخصية مكثفة', en: 'Intensive personal guidance', fr: 'Accompagnement personnel intensif' },
      { ar: 'مرونة أكبر في البرنامج', en: 'Greater program flexibility', fr: 'Plus de flexibilité' }
    ]
  }
};

/* TODO owner: replace placeholder prices above, and contact links below. */
const CONTACT = { whatsapp: '', email: '' };

/* ─── i18n ─── */
let currentLang = localStorage.getItem('ep-lang') || 'ar';

const I18N = {
  ar: {
    skip_to_content:'تخطي إلى المحتوى', nav_home:'الرئيسية', nav_subjects:'المواد', nav_teachers:'الأساتذة', nav_packages:'الباقات', nav_faq:'الأسئلة الشائعة', nav_back:'العودة للموقع الرئيسي',
    hero_eyebrow:'تعلم عن بعد — مباشر وتفاعلي', hero_title_1:'تعلّم اللغات من بيتك…', hero_title_2:'مع نخبة من الأساتذة', hero_sub:'حصص أونلاين مباشرة، تفاعلية، ومنظمة تناسب مستواك ووقتك. اختر لغتك، اختر باقتك، وابدأ رحلتك مع E-Plus.',
    hero_cta_primary:'اشترك الآن', hero_cta_secondary:'تعرّف على الباقات', stat_teachers:'أساتذة', stat_languages:'لغات', stat_live:'حصص مباشرة', stat_live_value:'مباشر', stat_follow:'متابعة مستمرة', stat_follow_value:'24/7',
    tile_teacher:'الأستاذ', tile_student:'طالب', tile_live:'مباشر LIVE', float_live:'مباشر LIVE', float_interactive:'حصص تفاعلية', float_anywhere:'من أي مكان',
    why_eyebrow:'لماذا E-Plus أونلاين؟', why_title:'لماذا الدروس الأونلاين؟', why_sub:'تجربة تعليمية كاملة بمرونة أكبر وجودة لا تقل عن الحضور.',
    why_1_t:'حصص مباشرة تفاعلية', why_1_d:'دروس حية مع الأستاذ، تطرح أسئلتك وتشارك في النقاش لحظة بلحظة.',
    why_2_t:'مرونة في المكان والزمان', why_2_d:'تعلّم من بيتك أو من أي مكان، ببرامج تناسب جدولك اليومي.',
    why_3_t:'أساتذة أكفاء', why_3_d:'نخبة من أساتذة E-Plus المتخصصين في تعليم اللغات بمرافقة قريبة.',
    why_4_t:'متابعة مستمرة للطالب', why_4_d:'تقييم ومتابعة منتظمة لتقيس تقدمك وتعرف نقاط التحسين.',
    why_5_t:'مستويات مناسبة لكل الأعمار', why_5_d:'برامج مصممة حسب مستواك وعمرك، من المبتدئ إلى المتقدم.',
    why_6_t:'دعم وتواصل', why_6_d:'فريقنا معك للإجابة عن أسئلتك ومساعدتك في كل خطوة.',
    subj_eyebrow:'اختر لغتك', subj_title:'اللغات المتاحة', subj_sub:'ثلاث لغات بطلب كبير، ببرامج منظمة ومتابعة شخصية.',
    lang_en_name:'الإنجليزية', lang_en_desc:'اللغة الأكثر طلباً في الدراسة والعمل. احترف التواصل بثقة من المستوى الأول.', lang_en_count:'4 أساتذة',
    lang_fr_name:'الفرنسية', lang_fr_desc:'قوّي لغتك الفرنسية للمسار الدراسي والمهني مع متابعة عملية وتفاعلية.', lang_fr_count:'2 أستاذتان',
    lang_es_name:'الإسبانية', lang_es_desc:'اكتشف لغة جديدة ومنتشرة عالمياً بأسلوب ممتع وبسيط خطوة بخطوة.', lang_es_count:'1 أستاذة', see_packages:'شاهد الباقات',
    teachers_eyebrow:'فريقنا', teachers_title:'الأساتذة القائمون على الدروس الأونلاين', teachers_sub:'أساتذة E-Plus المرافقون لك في رحلة تعلّم اللغة عن بعد.',
    tab_all:'الكل', tab_en:'الإنجليزية', tab_fr:'الفرنسية', tab_es:'الإسبانية', teacher_role:'أستاذ اللغة {lang}', teachers_note:'* لمزيد من التفاصيل حول البرنامج، تواصل معنا مباشرة.',
    pkg_eyebrow:'باقات مرنة', pkg_title:'باقات الاشتراك', pkg_sub:'اختر الباقة التي تناسب هدفك ووتيرتك. الاشتراك يتم عبر الباقات.',
    billing_monthly:'شهري', billing_quarterly:'فصلي', billing_save:'وفّر أكثر', most_popular:'الأكثر طلباً', subscribe:'اشترك في هذه الباقة', pkg_basic_name:'الأساسية', pkg_pro_name:'المميزة', pkg_vip_name:'المتقدمة',
    pkg_note:'* الأسعار المعروضة مؤقتة وقابلة للتعديل. تواصل معنا للتأكيد على السعر النهائي.',
    steps_eyebrow:'بخطوات بسيطة', steps_title:'كيف تعمل الدروس؟', steps_sub:'من التسجيل إلى أول حصة… العملية سهلة وواضحة.',
    step_1_t:'سجّل', step_1_d:'املأ استمارة التسجيل بمعلوماتك الأساسية.', step_2_t:'اختر الباقة', step_2_d:'حدّد الباقة واللغة التي تناسب هدفك.', step_3_t:'حدّد المستوى والموعد', step_3_d:'نتواصل معك لتحديد مستواك والوقت المناسب.', step_4_t:'ابدأ الحصص', step_4_d:'انطلق في حصصك المباشرة من أي مكان.',
    faq_eyebrow:'أسئلة شائعة', faq_title:'عندك سؤال؟', faq_sub:'إليك أجوبة على أكثر الأسئلة تكراراً حول الدروس الأونلاين.', faq_contact:'لم تجد جوابك؟ تواصل معنا مباشرة.',
    faq_1_q:'ما المنصة المستخدمة للحصص؟', faq_1_a:'نستخدم منصات تواصل مرئي موثوقة ومناسبة للتعلم (مثل Zoom أو Google Meet)، ويتم إرسال رابط الحصة للطالب قبل الموعد.',
    faq_2_q:'كيف يتم تحديد مستواي؟', faq_2_a:'بعد التسجيل نتواصل معك لتقييم بسيط يساعدنا على تحديد المستوى المناسب لك، لتبدأ من المكان الصحيح.',
    faq_3_q:'هل يمكن تغيير الباقة لاحقاً؟', faq_3_a:'نعم، يمكن مناقشة تغيير الباقة حسب احتياجك. تواصل مع الإدارة وسنساعدك في إيجاد الأنسب.',
    faq_4_q:'ماذا لو تغيبت عن حصة؟', faq_4_a:'يُفضّل إعلامنا مسبقاً. يمكن التنسيق بخصوص التعويض وفق سياسة المركز وبحسب نوع الباقة.',
    faq_5_q:'كيف يتم الدفع؟', faq_5_a:'تتوفر طرق دفع مرنة. بعد إرسال طلب الاشتراك سيتواصل معك فريقنا لتأكيد التفاصيل وطريقة الدفع المناسبة.',
    cta_title:'جاهز تبدأ رحلتك في تعلم اللغات؟', cta_sub:'مقعدك ينتظرك. سجّل الآن وسيقوم فريق E-Plus بالتواصل معك لتحديد المستوى والموعد المناسب.', cta_btn:'اشترك الآن',
    footer_copy:'© 2026 E-PLUS Center — جميع الحقوق محفوظة.', footer_link_programs:'البرامج', footer_link_faq:'الأسئلة الشائعة', footer_link_contact:'التواصل',
    modal_eyebrow:'طلب اشتراك', modal_title:'اشترك في الدروس الأونلاين', f_name:'الاسم الكامل', f_phone:'رقم الهاتف', f_email:'البريد الإلكتروني', f_lang:'اللغة المطلوبة', f_package:'الباقة', f_level:'المستوى التقريبي', f_notes:'ملاحظات (اختياري)', f_submit:'إرسال طلب الاشتراك',
    f_lang_ph:'اختر اللغة', f_pkg_ph:'اختر الباقة', opt_en:'الإنجليزية', opt_fr:'الفرنسية', opt_es:'الإسبانية', lvl_beginner:'مبتدئ (A0-A1)', lvl_intermediate:'متوسط (A2-B1)', lvl_advanced:'متقدم (B2+)', lvl_unsure:'لا أعرف / أحتاج تحديد مستوى',
    f_note:'بالإرسال، سيتواصل معك فريق E-Plus لتأكيد الاشتراك وتحديد الموعد.',
    err_required:'هذا الحقل مطلوب.', err_phone:'رقم هاتف غير صالح (استخدم 10 أرقام).', err_email:'بريد إلكتروني غير صالح.',
    success_title:'تم إرسال طلبك بنجاح!', success_msg:'سيتواصل معك فريق E-Plus قريباً لتأكيد التفاصيل.', whatsapp_btn:'إرسال عبر واتساب', done_btn:'تم', wa_unavailable:'لم يتم إعداد رابط واتساب بعد — أضف رقم التواصل في ملف online-courses.js.'
  },
  en: {
    skip_to_content:'Skip to content', nav_home:'Home', nav_subjects:'Subjects', nav_teachers:'Teachers', nav_packages:'Packages', nav_faq:'FAQ', nav_back:'Back to main site',
    hero_eyebrow:'Learn remotely — live & interactive', hero_title_1:'Learn languages from home…', hero_title_2:'with E-Plus expert teachers', hero_sub:'Live, interactive and structured online lessons that fit your level and time. Choose your language, pick a package, and start your journey with E-Plus.',
    hero_cta_primary:'Subscribe now', hero_cta_secondary:'Explore packages', stat_teachers:'Teachers', stat_languages:'Languages', stat_live:'Live lessons', stat_live_value:'LIVE', stat_follow:'Continuous follow-up', stat_follow_value:'24/7',
    tile_teacher:'Teacher', tile_student:'Student', tile_live:'LIVE', float_live:'LIVE now', float_interactive:'Interactive lessons', float_anywhere:'From anywhere',
    why_eyebrow:'Why E-Plus online?', why_title:'Why online lessons?', why_sub:'A complete learning experience with more flexibility and the same quality.',
    why_1_t:'Live interactive lessons', why_1_d:'Live sessions with your teacher — ask questions and join discussions in real time.',
    why_2_t:'Flexible place & time', why_2_d:'Learn from home or anywhere, with programs that fit your daily schedule.',
    why_3_t:'Qualified teachers', why_3_d:'A selection of E-Plus language teachers with close guidance.',
    why_4_t:'Continuous student follow-up', why_4_d:'Regular assessment and follow-up to measure your progress and improvement areas.',
    why_5_t:'Levels for all ages', why_5_d:'Programs tailored to your level and age, from beginner to advanced.',
    why_6_t:'Support & communication', why_6_d:'Our team is here to answer your questions and help at every step.',
    subj_eyebrow:'Choose your language', subj_title:'Available languages', subj_sub:'Three high-demand languages with structured programs and personal follow-up.',
    lang_en_name:'English', lang_en_desc:'The most requested language for study and work. Build confident communication from the first level.', lang_en_count:'4 teachers',
    lang_fr_name:'French', lang_fr_desc:'Strengthen your French for academic and career goals with practical, interactive follow-up.', lang_fr_count:'2 teachers',
    lang_es_name:'Spanish', lang_es_desc:'Discover a widely spoken new language in a fun and simple step-by-step way.', lang_es_count:'1 teacher', see_packages:'See packages',
    teachers_eyebrow:'Our team', teachers_title:'Teachers for online lessons', teachers_sub:'E-Plus teachers supporting your online language learning journey.',
    tab_all:'All', tab_en:'English', tab_fr:'French', tab_es:'Spanish', teacher_role:'{lang} teacher', teachers_note:'* For more details about the program, contact us directly.',
    pkg_eyebrow:'Flexible packages', pkg_title:'Subscription packages', pkg_sub:'Choose the package that matches your goal and pace. Subscription is via packages.',
    billing_monthly:'Monthly', billing_quarterly:'Quarterly', billing_save:'Save more', most_popular:'Most popular', subscribe:'Subscribe to this package', pkg_basic_name:'Basic', pkg_pro_name:'Premium', pkg_vip_name:'Advanced',
    pkg_note:'* Displayed prices are placeholders and subject to change. Contact us to confirm the final price.',
    steps_eyebrow:'Simple steps', steps_title:'How do the lessons work?', steps_sub:'From registration to your first session — the process is simple and clear.',
    step_1_t:'Register', step_1_d:'Fill in the registration form with your basic information.', step_2_t:'Choose a package', step_2_d:'Pick the package and language that match your goal.', step_3_t:'Set level & schedule', step_3_d:'We will contact you to determine your level and suitable time.', step_4_t:'Start lessons', step_4_d:'Join your live sessions from anywhere.',
    faq_eyebrow:'FAQ', faq_title:'Have a question?', faq_sub:'Answers to the most common questions about online lessons.', faq_contact:'Did not find your answer? Contact us directly.',
    faq_1_q:'Which platform is used for lessons?', faq_1_a:'We use reliable video conferencing platforms suitable for learning (such as Zoom or Google Meet). The session link is sent to the student before the appointment.',
    faq_2_q:'How is my level determined?', faq_2_a:'After registration, we contact you for a simple assessment that helps us place you at the right starting level.',
    faq_3_q:'Can I change my package later?', faq_3_a:'Yes, changing your package can be discussed based on your needs. Contact administration and we will help you find the most suitable option.',
    faq_4_q:'What if I miss a session?', faq_4_a:'Please inform us in advance. Make-up sessions can be coordinated according to center policy and package type.',
    faq_5_q:'How do I pay?', faq_5_a:'Flexible payment methods are available. After submitting the subscription request, our team will contact you to confirm details and the suitable payment method.',
    cta_title:'Ready to start your language journey?', cta_sub:'Your seat is waiting. Register now and E-Plus will contact you to set your level and schedule.', cta_btn:'Subscribe now',
    footer_copy:'© 2026 E-PLUS Center — All rights reserved.', footer_link_programs:'Programs', footer_link_faq:'FAQ', footer_link_contact:'Contact',
    modal_eyebrow:'Subscription request', modal_title:'Subscribe to online lessons', f_name:'Full name', f_phone:'Phone number', f_email:'Email', f_lang:'Requested language', f_package:'Package', f_level:'Approximate level', f_notes:'Notes (optional)', f_submit:'Send subscription request',
    f_lang_ph:'Choose a language', f_pkg_ph:'Choose a package', opt_en:'English', opt_fr:'French', opt_es:'Spanish', lvl_beginner:'Beginner (A0-A1)', lvl_intermediate:'Intermediate (A2-B1)', lvl_advanced:'Advanced (B2+)', lvl_unsure:'Not sure / need placement',
    f_note:'By submitting, E-Plus will contact you to confirm your subscription and schedule.',
    err_required:'This field is required.', err_phone:'Invalid phone number (use 10 digits).', err_email:'Invalid email address.',
    success_title:'Request sent successfully!', success_msg:'E-Plus will contact you shortly to confirm the details.', whatsapp_btn:'Send on WhatsApp', done_btn:'Done', wa_unavailable:'WhatsApp link not configured yet — add a contact number in online-courses.js.'
  },
  fr: {
    skip_to_content:'Aller au contenu', nav_home:'Accueil', nav_subjects:'Matières', nav_teachers:'Enseignants', nav_packages:'Formules', nav_faq:'FAQ', nav_back:'Retour au site principal',
    hero_eyebrow:'Apprenez à distance — en direct et interactif', hero_title_1:'Apprenez les langues chez vous…', hero_title_2:'avec les enseignants d’E-Plus', hero_sub:'Cours en ligne en direct, interactifs et structurés, adaptés à votre niveau et à votre temps. Choisissez votre langue, votre formule, et commencez avec E-Plus.',
    hero_cta_primary:'S’inscrire', hero_cta_secondary:'Découvrir les formules', stat_teachers:'Enseignants', stat_languages:'Langues', stat_live:'Cours en direct', stat_live_value:'EN DIRECT', stat_follow:'Suivi continu', stat_follow_value:'24/7',
    tile_teacher:'Enseignant', tile_student:'Élève', tile_live:'EN DIRECT', float_live:'En direct', float_interactive:'Cours interactifs', float_anywhere:'Depuis n’importe où',
    why_eyebrow:'Pourquoi E-Plus en ligne ?', why_title:'Pourquoi les cours en ligne ?', why_sub:'Une expérience d’apprentissage complète avec plus de flexibilité et la même qualité.',
    why_1_t:'Cours interactifs en direct', why_1_d:'Séances en direct avec l’enseignant — posez vos questions et participez en temps réel.',
    why_2_t:'Flexibilité du lieu et du temps', why_2_d:'Apprenez de chez vous ou d’ailleurs, avec des programmes adaptés à votre emploi du temps.',
    why_3_t:'Enseignants compétents', why_3_d:'Une sélection d’enseignants E-Plus spécialisés dans les langues et proches de vous.',
    why_4_t:'Suivi continu de l’élève', why_4_d:'Évaluation et suivi réguliers pour mesurer vos progrès et vos points à améliorer.',
    why_5_t:'Niveaux pour tous les âges', why_5_d:'Des programmes adaptés à votre niveau et à votre âge, du débutant à l’avancé.',
    why_6_t:'Assistance et communication', why_6_d:'Notre équipe répond à vos questions et vous accompagne à chaque étape.',
    subj_eyebrow:'Choisissez votre langue', subj_title:'Langues disponibles', subj_sub:'Trois langues très demandées, avec des programmes structurés et un suivi personnel.',
    lang_en_name:'Anglais', lang_en_desc:'La langue la plus demandée pour les études et le travail. Communiquez avec confiance dès le premier niveau.', lang_en_count:'4 enseignants',
    lang_fr_name:'Français', lang_fr_desc:'Renforcez votre français pour vos objectifs scolaires et professionnels avec un suivi pratique et interactif.', lang_fr_count:'2 enseignantes',
    lang_es_name:'Espagnol', lang_es_desc:'Découvrez une langue parlée dans le monde entier de façon amusante et progressive.', lang_es_count:'1 enseignante', see_packages:'Voir les formules',
    teachers_eyebrow:'Notre équipe', teachers_title:'Enseignants des cours en ligne', teachers_sub:'Les enseignants E-Plus qui vous accompagnent dans votre apprentissage à distance.',
    tab_all:'Tous', tab_en:'Anglais', tab_fr:'Français', tab_es:'Espagnol', teacher_role:'Professeur de {lang}', teachers_note:'* Pour plus de détails sur le programme, contactez-nous directement.',
    pkg_eyebrow:'Formules flexibles', pkg_title:'Formules d’abonnement', pkg_sub:'Choisissez la formule qui correspond à votre objectif et à votre rythme. L’inscription se fait par formule.',
    billing_monthly:'Mensuel', billing_quarterly:'Trimestriel', billing_save:'Économisez', most_popular:'Le plus demandé', subscribe:'S’abonner à cette formule', pkg_basic_name:'Essentiel', pkg_pro_name:'Premium', pkg_vip_name:'Avancé',
    pkg_note:'* Les prix affichés sont provisoires et modifiables. Contactez-nous pour confirmer le prix final.',
    steps_eyebrow:'En quelques étapes', steps_title:'Comment fonctionnent les cours ?', steps_sub:'De l’inscription à votre première séance — un processus simple et clair.',
    step_1_t:'Inscrivez-vous', step_1_d:'Remplissez le formulaire avec vos informations de base.', step_2_t:'Choisissez une formule', step_2_d:'Sélectionnez la formule et la langue adaptées à votre objectif.', step_3_t:'Définissez le niveau et le créneau', step_3_d:'Nous vous contacterons pour déterminer votre niveau et l’horaire convenable.', step_4_t:'Commencez les cours', step_4_d:'Rejoignez vos séances en direct depuis n’importe où.',
    faq_eyebrow:'FAQ', faq_title:'Une question ?', faq_sub:'Réponses aux questions les plus fréquentes sur les cours en ligne.', faq_contact:'Pas de réponse ? Contactez-nous directement.',
    faq_1_q:'Quelle plateforme est utilisée ?', faq_1_a:'Nous utilisons des plateformes de visioconférence fiables et adaptées à l’apprentissage (comme Zoom ou Google Meet). Le lien est envoyé à l’élève avant le cours.',
    faq_2_q:'Comment mon niveau est-il déterminé ?', faq_2_a:'Après l’inscription, nous vous contactons pour une évaluation simple qui nous aide à vous placer au bon niveau de départ.',
    faq_3_q:'Puis-je changer de formule plus tard ?', faq_3_a:'Oui, le changement de formule peut être discuté selon vos besoins. Contactez l’administration et nous vous aiderons à trouver l’option la plus adaptée.',
    faq_4_q:'Que se passe-t-il si je manque un cours ?', faq_4_a:'Merci de nous informer à l’avance. Un rattrapage peut être organisé selon la politique du centre et le type de formule.',
    faq_5_q:'Comment payer ?', faq_5_a:'Des moyens de paiement flexibles sont disponibles. Après l’envoi de votre demande, notre équipe vous contactera pour confirmer les détails et le mode de paiement.',
    cta_title:'Prêt à commencer votre apprentissage ?', cta_sub:'Votre place vous attend. Inscrivez-vous maintenant et E-Plus vous contactera pour définir votre niveau et votre horaire.', cta_btn:'S’inscrire',
    footer_copy:'© 2026 E-PLUS Center — Tous droits réservés.', footer_link_programs:'Programmes', footer_link_faq:'FAQ', footer_link_contact:'Contact',
    modal_eyebrow:'Demande d’abonnement', modal_title:'S’abonner aux cours en ligne', f_name:'Nom complet', f_phone:'Numéro de téléphone', f_email:'E-mail', f_lang:'Langue souhaitée', f_package:'Formule', f_level:'Niveau approximatif', f_notes:'Remarques (facultatif)', f_submit:'Envoyer la demande',
    f_lang_ph:'Choisissez la langue', f_pkg_ph:'Choisissez la formule', opt_en:'Anglais', opt_fr:'Français', opt_es:'Espagnol', lvl_beginner:'Débutant (A0-A1)', lvl_intermediate:'Intermédiaire (A2-B1)', lvl_advanced:'Avancé (B2+)', lvl_unsure:'Je ne sais pas / besoin de placement',
    f_note:'En envoyant ce formulaire, E-Plus vous contactera pour confirmer votre abonnement et votre horaire.',
    err_required:'Ce champ est obligatoire.', err_phone:'Numéro invalide (10 chiffres).', err_email:'Adresse e-mail invalide.',
    success_title:'Demande envoyée avec succès !', success_msg:'E-Plus vous contactera prochainement pour confirmer les détails.', whatsapp_btn:'Envoyer sur WhatsApp', done_btn:'Terminé', wa_unavailable:'Lien WhatsApp non configuré — ajoutez un numéro dans online-courses.js.'
  }
};

function t(key, vars) {
  let str = I18N[currentLang]?.[key] ?? I18N.ar[key] ?? key;
  if (vars) Object.keys(vars).forEach(k => { str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]); });
  return str;
}
/* ─── Apply language ─── */
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem('ep-lang', lang);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val !== key || el.textContent.trim() === '') el.textContent = val;
  });
  document.querySelectorAll('.oc-lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.getAttribute('data-i18n-html')); });

  renderTeachers(currentFilter);
  renderPackages();
  const titleEl = document.getElementById('modal-title');
  if (titleEl) titleEl.textContent = t('modal_title');
  const themeBtn = document.getElementById('oc-theme-toggle');
  const themeLabel = lang === 'ar' ? 'تبديل الوضع الليلي/النهاري' : lang === 'fr' ? 'Changer le thème' : 'Toggle theme';
  themeBtn?.setAttribute('aria-label', themeLabel);
  themeBtn?.setAttribute('title', themeLabel);
  const burger = document.getElementById('oc-burger');
  burger?.setAttribute('aria-label', lang === 'ar' ? 'القائمة' : lang === 'fr' ? 'Menu' : 'Menu');
}

/* ─── Theme (shared via ep-theme) ─── */
function applyTheme(mode) {
  document.documentElement.classList.toggle('light-mode', mode === 'light');
  localStorage.setItem('ep-theme', mode);
  const icon = document.querySelector('#oc-theme-toggle i');
  if (icon) icon.className = mode === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}
function toggleTheme() {
  applyTheme(document.documentElement.classList.contains('light-mode') ? 'dark' : 'light');
}

/* ─── Render teachers ─── */
let currentFilter = 'all';
const LANG_LABELS = { ar: { en:'الإنجليزية', fr:'الفرنسية', es:'الإسبانية' }, en: { en:'English', fr:'French', es:'Spanish' }, fr: { en:'Anglais', fr:'Français', es:'Espagnol' } };

function renderTeachers(filter) {
  currentFilter = filter;
  const grid = document.getElementById('teachers-grid');
  if (!grid) return;
  const list = filter === 'all' ? TEACHERS : TEACHERS.filter(x => x.lang === filter);
  grid.innerHTML = list.map((teacher, i) => {
    const initial = teacher.name.trim().charAt(0);
    return '<article class="oc-teacher-card" style="animation-delay:' + (i * 0.05) + 's">' +
      '<div class="oc-teacher-avatar" aria-hidden="true">' + initial + '</div>' +
      '<h3>' + teacher.name + '</h3>' +
      '<p class="oc-teacher-role">' + t('teacher_role', { lang: (LANG_LABELS[currentLang] || LANG_LABELS.ar)[teacher.lang] }) + '</p>' +
      '<span class="oc-teacher-lang ' + teacher.lang + '"><i class="fa-solid fa-language"></i> ' + (LANG_LABELS[currentLang] || LANG_LABELS.ar)[teacher.lang] + '</span>' +
      '</article>';
  }).join('');
}

/* ─── Render packages ─── */
let billing = 'monthly';
function renderPackages() {
  const grid = document.getElementById('packages-grid');
  if (!grid) return;
  const names = { basic:'pkg_basic_name', pro:'pkg_pro_name', vip:'pkg_vip_name' };
  grid.innerHTML = Object.keys(PACKAGES).map(key => {
    const p = PACKAGES[key];
    const name = p.name[currentLang] || p.name.ar;
    const period = p.period[currentLang] || p.period.ar;
    const price = p.prices[billing];
    const feats = p.features.map(f => '<li><i class="fa-solid fa-check"></i><span>' + (f[currentLang] || f.ar) + '</span></li>').join('');
    return '<article class="oc-package-card' + (p.featured ? ' featured' : '') + '">' +
      (p.featured ? '<div class="oc-package-badge">' + t('most_popular') + '</div>' : '') +
      '<h3 class="oc-package-name">' + name + '</h3>' +
      '<p class="oc-package-period">' + period + '</p>' +
      '<div class="oc-package-price">' + price + '</div>' +
      '<ul class="oc-package-features">' + feats + '</ul>' +
      '<button type="button" class="oc-btn ' + (p.featured ? 'oc-btn-primary' : 'oc-btn-outline') + '" data-subscribe="' + key + '">' +
        '<i class="fa-solid fa-user-plus"></i><span>' + t('subscribe') + '</span></button>' +
      '</article>';
  }).join('');
  grid.querySelectorAll('[data-subscribe]').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-subscribe'), btn));
  });
}

function setBilling(mode) {
  if (billing === mode) return;
  billing = mode;
  const sw = document.getElementById('billing-switch');
  sw?.setAttribute('aria-checked', mode === 'quarterly' ? 'true' : 'false');
  document.querySelectorAll('.oc-package-price').forEach(el => {
    el.classList.add('changing');
    setTimeout(() => {
      const card = el.closest('.oc-package-card');
      const idx = Array.from(card.parentElement.children).indexOf(card);
      const key = Object.keys(PACKAGES)[idx];
      el.textContent = PACKAGES[key].prices[mode];
      el.classList.remove('changing');
    }, 180);
  });
}
/* ─── Subscription modal + validation ─── */
const modal = document.getElementById('sub-modal');
const form = document.getElementById('sub-form');
let lastFocused = null;

function openModal(pkgKey, sourceEl) {
  lastFocused = sourceEl || document.activeElement;
  const names = { basic:'pkg_basic_name', pro:'pkg_pro_name', vip:'pkg_vip_name' };
  const nameKey = names[pkgKey] || 'pkg_basic_name';
  const packageSelect = document.getElementById('sub-package');
  const langSelect = document.getElementById('sub-language');
  if (packageSelect) {
    packageSelect.dataset.fixed = pkgKey;
  }
  const status = document.getElementById('form-status');
  status.className = 'oc-form-status'; status.textContent = '';
  form.reset();
  if (packageSelect) packageSelect.value = (I18N[currentLang]?.[nameKey] || I18N.ar[nameKey]);
  if (sourceEl?.dataset.langPick && langSelect) langSelect.value = sourceEl.dataset.langPick;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('sub-name')?.focus(), 50);
}
function closeModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastFocused?.focus?.();
}

function setError(id, msg) {
  const el = document.getElementById(id);
  const err = document.querySelector('.oc-error[data-for="' + id + '"]');
  if (el) el.classList.toggle('error', !!msg);
  if (err) { err.textContent = msg || ''; err.classList.toggle('show', !!msg); }
}
function validateForm() {
  const name = document.getElementById('sub-name').value.trim();
  const phone = document.getElementById('sub-phone').value.trim().replace(/[\s\-()+]/g, '');
  const email = document.getElementById('sub-email').value.trim();
  const language = document.getElementById('sub-language').value;
  const pkg = document.getElementById('sub-package').value;
  let ok = true;
  setError('sub-name', name.length < 2 ? t('err_required') : '');
  setError('sub-phone', !/^\d{9,15}$/.test(phone) ? t('err_phone') : '');
  setError('sub-email', email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? t('err_email') : '');
  setError('sub-language', !language ? t('err_required') : '');
  setError('sub-package', !pkg ? t('err_required') : '');
  if (name.length < 2 || !/^\d{9,15}$/.test(phone) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || !language || !pkg) ok = false;
  return { ok, data: { name, phone, email, language, package: pkg, level: document.getElementById('sub-level').value, notes: document.getElementById('sub-notes').value.trim() } };
}

/* TODO: connect submitSubscription() to Google Sheets / Firebase / backend.
   Replace the placeholder success handling with your API call. */
async function submitSubscription(data) {
  await new Promise(r => setTimeout(r, 400));
  return { success: true, message: t('success_msg'), demo: true };
}

function buildWhatsAppUrl(data) {
  if (!CONTACT.whatsapp) return '';
  const lines = [
    t('modal_eyebrow') + ' — E-Plus',
    t('f_name') + ': ' + data.name,
    t('f_phone') + ': ' + data.phone,
    data.email ? t('f_email') + ': ' + data.email : null,
    t('f_lang') + ': ' + data.language,
    t('f_package') + ': ' + data.package,
    t('f_level') + ': ' + data.level,
    data.notes ? t('f_notes') + ': ' + data.notes : null
  ].filter(Boolean);
  return 'https://wa.me/' + CONTACT.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));
}

form?.addEventListener('submit', async e => {
  e.preventDefault();
  const status = document.getElementById('form-status');
  const check = validateForm();
  if (!check.ok) {
    status.className = 'oc-form-status show error';
    status.textContent = t('err_required');
    return;
  }
  const btn = document.getElementById('sub-submit');
  btn.disabled = true;
  const res = await submitSubscription(check.data);
  btn.disabled = false;
  if (res.success) {
    status.className = 'oc-form-status show success';
    status.innerHTML = '<strong>' + t('success_title') + '</strong><br>' + res.message;
    const wa = buildWhatsAppUrl(check.data);
    if (wa) status.innerHTML += '<br><a href="' + wa + '" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;font-weight:800;text-decoration:underline">' + t('whatsapp_btn') + '</a>';
    else status.innerHTML += '<br><small>' + t('wa_unavailable') + '</small>';
    form.reset();
  } else {
    status.className = 'oc-form-status show error';
    status.textContent = res.message || t('err_required');
  }
});

/* ─── Events ─── */
document.getElementById('billing-switch')?.addEventListener('click', () => setBilling(billing === 'monthly' ? 'quarterly' : 'monthly'));
document.querySelectorAll('.oc-lang-btn').forEach(btn => btn.addEventListener('click', () => applyLang(btn.dataset.lang)));
document.getElementById('oc-theme-toggle')?.addEventListener('click', toggleTheme);
document.getElementById('modal-close')?.addEventListener('click', closeModal);
document.getElementById('modal-backdrop')?.addEventListener('click', closeModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal?.classList.contains('active')) closeModal();
  if (e.key === 'Tab' && modal?.classList.contains('active')) {
    const focusables = modal.querySelectorAll('button,input,select,textarea,a[href]');
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

document.querySelectorAll('.oc-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.oc-tab').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
  renderTeachers(tab.dataset.filter);
}));

const burger = document.getElementById('oc-burger');
const ocMenu = document.getElementById('oc-menu');
burger?.addEventListener('click', () => {
  const open = ocMenu.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  document.body.classList.toggle('menu-open', open);
});
ocMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  ocMenu.classList.remove('open'); burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open');
}));

document.querySelectorAll('.oc-acc-q').forEach(q => q.addEventListener('click', () => {
  const item = q.closest('.oc-acc-item');
  const open = item.classList.toggle('open');
  q.setAttribute('aria-expanded', open ? 'true' : 'false');
  const panel = item.querySelector('.oc-acc-a');
  panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '0px';
}));


/* ─── Reveal on scroll + counters ─── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count, 10);
    if (reducedMotion || isNaN(target)) { el.textContent = target || el.textContent; }
    else {
      const start = performance.now(), duration = 1100;
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* ─── Header shadow on scroll ─── */
const header = document.getElementById('oc-header');
window.addEventListener('scroll', () => header?.classList.toggle('scrolled', window.scrollY > 20), { passive: true });
header?.classList.toggle('scrolled', window.scrollY > 20);

/* ─── Init ─── */
applyTheme(localStorage.getItem('ep-theme') || 'dark');
applyLang(localStorage.getItem('ep-lang') || 'ar');
