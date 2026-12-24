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
  /* TODO مؤقت: الصور والإنجازات عشوائية للتجربة — تُستبدل بصور وإنجازات الأساتذة الحقيقية */
  const TEACHERS = [
    { name: 'زلومة أحمد', lang: 'english', photo: 'data:image/jpeg;base64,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',
      role: { ar: 'أستاذ اللغة الإنجليزية', en: 'English Teacher', fr: "Professeur d'anglais" },
      bio: { ar: ['ماستر في اللغة الإنجليزية — جامعة الجزائر', 'يدرّس حالياً في E-PLUS منذ 2019', 'متخصص في تحضير IELTS والمحادثة'],
             en: ['Master in English — University of Algiers', 'Teaching at E-PLUS since 2019', 'Specialist in IELTS prep & conversation'],
             fr: ['Master en anglais — Université d\'Alger', 'Enseigne à E-PLUS depuis 2019', 'Spécialiste IELTS et conversation'] } },
    { name: 'كرام الصادق', lang: 'english', photo: 'data:image/jpeg;base64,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',
      role: { ar: 'أستاذ اللغة الإنجليزية', en: 'English Teacher', fr: "Professeur d'anglais" },
      bio: { ar: ['ليسانس أدب إنجليزي — جامعة وهران', 'خبرة 8 سنوات في التعليم الحضوري والأونلاين', 'يركّز على القواعد والنطق الصحيح'],
             en: ['BA in English Literature — University of Oran', '8 years teaching in-person and online', 'Focus on grammar & pronunciation'],
             fr: ['Licence de littérature anglaise — Université d\'Oran', '8 ans d\'enseignement en présentiel et en ligne', 'Grammaire et prononciation'] } },
    { name: 'بادة محمد العربي', lang: 'english', photo: 'data:image/jpeg;base64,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',
      role: { ar: 'أستاذ اللغة الإنجليزية', en: 'English Teacher', fr: "Professeur d'anglais" },
      bio: { ar: ['ماستر ترجمة إنجليزي/عربي — جامعة قسنطينة', 'يدرّس في E-PLUS منذ 2021', 'حصص تفاعلية للمبتدئين والمتوسطين'],
             en: ['Master in EN/AR Translation — University of Constantine', 'Teaching at E-PLUS since 2021', 'Interactive classes for beginners & intermediate'],
             fr: ['Master en traduction EN/AR — Université de Constantine', 'Enseigne à E-PLUS depuis 2021', 'Cours interactifs débutants et intermédiaires'] } },
    { name: 'رويسي نور', lang: 'english', photo: 'data:image/jpeg;base64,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',
      role: { ar: 'أستاذة اللغة الإنجليزية', en: 'English Teacher', fr: "Professeure d'anglais" },
      bio: { ar: ['ماستر لسانيات تطبيقية — جامعة البليدة', 'يدرّس الأطفال واليافعين منذ 2020', 'أسلوب مرح يعتمد الأنشطة والألعاب اللغوية'],
             en: ['Master in Applied Linguistics — University of Blida', 'Teaching kids & teens since 2020', 'Fun activity-based approach'],
             fr: ['Master en linguistique appliquée — Université de Blida', 'Enseigne aux enfants et adolescents depuis 2020', 'Approche ludique et interactive'] } },
    { name: 'حميدي بلقيس', lang: 'french', photo: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/4gKgSUNDX1BST0ZJTEUAAQEAAAKQbGNtcwQwAABtbnRyUkdCIFhZWiAH3gAIABMADwA3AARhY3NwQVBQTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9tYAAQAAAADTLWxjbXMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtkZXNjAAABCAAAADhjcHJ0AAABQAAAAE53dHB0AAABkAAAABRjaGFkAAABpAAAACxyWFlaAAAB0AAAABRiWFlaAAAB5AAAABRnWFlaAAAB+AAAABRyVFJDAAACDAAAACBnVFJDAAACLAAAACBiVFJDAAACTAAAACBjaHJtAAACbAAAACRtbHVjAAAAAAAAAAEAAAAMZW5VUwAAABwAAAAcAHMAUgBHAEIAIABiAHUAaQBsAHQALQBpAG4AAG1sdWMAAAAAAAAAAQAAAAxlblVTAAAAMgAAABwATgBvACAAYwBvAHAAeQByAGkAZwBoAHQALAAgAHUAcwBlACAAZgByAGUAZQBsAHkAAAAAWFlaIAAAAAAAAPbWAAEAAAAA0y1zZjMyAAAAAAABDEoAAAXj///zKgAAB5sAAP2H///7ov///aMAAAPYAADAlFhZWiAAAAAAAABvlAAAOO4AAAOQWFlaIAAAAAAAACSdAAAPgwAAtr5YWVogAAAAAAAAYqUAALeQAAAY3nBhcmEAAAAAAAMAAAACZmYAAPKnAAANWQAAE9AAAApbcGFyYQAAAAAAAwAAAAJmZgAA8qcAAA1ZAAAT0AAACltwYXJhAAAAAAADAAAAAmZmAADypwAADVkAABPQAAAKW2Nocm0AAAAAAAMAAAAAo9cAAFR7AABMzQAAmZoAACZmAAAPXP/bAEMABQMEBAQDBQQEBAUFBQYHDAgHBwcHDwsLCQwRDxISEQ8RERMWHBcTFBoVEREYIRgaHR0fHx8TFyIkIh4kHB4fHv/bAEMBBQUFBwYHDggIDh4UERQeHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHv/AABEIAIAAgAMBIgACEQEDEQH/xAAcAAACAwEBAQEAAAAAAAAAAAAGBwQFCAMCAQD/xABBEAACAQMCAwUFBgMGBQUAAAABAgMEBREAIQYSMQcTQVFhFCJxgZEjMkKhscEV0fAIJDNSYnIlgpKi4RYXQ1Oy/8QAGgEAAwEBAQEAAAAAAAAAAAAAAwQFAgYAAf/EACkRAAICAQMEAgIBBQAAAAAAAAECAAMRBBIhIjFBUQUTMmEUI3GBkfD/2gAMAwEAAhEDEQA/AE+slVxFxJJRUVQaW2xkSTxRMFafB+6SN2/QDOrq6W72pe5khijRFIIH3tgcYH9eGgziKgNjghY4EyMTscEL0znyzrpTca3OltrNLRRVeR7khcgr73Qnxxtv8PLXMHTtZtas8Sc1bEArJIt81rvXfU1ZKyw9FkH3iduU46g776trTeJZ7u9PV1MzAcysscuyk+AI+nx0vbhxHea2uNxWWOjcRd2gOOXl+fU58caJ+zvgbi/ie4w1dHQ1qwStzGpjXuoEGfeIdsAgDyzp1tEWTrIziMBG24Jk64QW17rUpPBEaiiPKyuMqVzkMoOwJBGfLRrw5wK13s4utbKlsoFClZXHIJV2xnA3HTGxPkDo/wCz3sGoqi5/xbiG6JdRGwJZJo2VpABscYzjyI0179R2+1UKilgj+z/w8oG5Tjw8taKLVWMnOIarSl3GImLP2XNKZLjYpIJSEIaNonhaXfovOq5Hjnbx1Kr+x2nulUpvhq5Ioz7tPDUCKMN4lmAJJ1cSdoMlkr5GqqR6mIDBAGGGOu/XR92bcecL8Sz+w0FdJa7s492lrArJPj/K34vhnPpoVFiOfRjtnxzVdeMwB/8AZ2igtskFpeSnY5K4mEhXO2dwPAaCuMeB+ILDQBaOKSoHR9gHCY6BW+98jnWpmkp4az2O40SU0jHCOpDRS7+v3T/pOPQnXK5UFNNA8RiSWMdY2XI+Wen9YOmX0qPz5ibUgzB1beLijyUtPUz0/u4OKcFkA6BAT7uNR7Tc6yGn7irBr0RiyvK+Jk+DfPodaV7UuyOkusJudkhVatcs0YP3x5qfE+h+vjpO8HWCj/8AUVwpa9I5ZKFcGGWIhSxOMsPTy8evhpO8fUvbiBK7DgiK/iaie4VyVFKTNDzFmA6gnxI8tfI0qbHb3cU9VLSM4klVV5QQN8M3UL6+On6llp2lCw08SZOWKooAUHfceGqzjdbfarJVmWoponqEaOETnCuxwCN/Dfpt4aWTXsStYXI7TQYnnEV9BxjPUVRnmtpNG+Squ+ZE36hvEY/CengcarLhZqe41081okkFG0gKKy4KsQGK+mCdWFNQNWvJHRI8qg8qBBk8oO2flr9arrBY7m9vrBmCoAZ2G5gbOA2Op2zkfDTH4sTUMH1/3mezg4jQ4p4Isd+tUdRT09xiuVVTh4qjv1kpYj1CEnBI6jYdfhoAg4NultEdNcBSoj833XDjI8Dt8/hq+tPEdwqI2a3xSU8Mc3KqbnmBGdvDOOuovFlfUVNbCk08kiyqzrTqOVZUHUEjrnpjrvpDS/yRZ9TEY/2RFVyx25xJvAvB/C1DA94uYjrlHvhGhDIV5sDG+TuCAPEg48dPTgm0VfGFvppKiB7XYiftoHH2kqqQEjBHRds4G3hv4rPs2saXzi1KSZy1PRMks6iPl7+o5QFVQNgijCgDoM+etL2RFLNTQx8lPS7ZHRn8f3P01aKAAEnMeqrycThf56ay2YQ26nVAo5Yo412HwHnoUtNvuFwJlqap3EmcqCOTGeo23+PptnUnjGta4cZ01hi58d13s3Kccqk4+p/no4ttvSGFVAXOBknSXNznE6SmsU1gnzAes4ItdQhWamE3+7QjxLwBRRQ5o4DTyIeaN4zysrdQQfA6d88UajH7ap7pSxyL00SzScZB5jNNwB7cSB2Y3afiGyT2a+sKirpQAHce86dAT65Gc+vpq1M01FWC31TFubaGVm3YeCt6+R89DFo/4HxHHWquI2JST/af6Givi6h9ut3f0288A7xMHBZfEf14ga3Xa20A9xJ2s06rYdo4M41Mvs7IzOe4c4Pmp8/69dB/H/BtPcS18t8MSXONSruF/wAVfI43/r00SUdSl2t4II7xwUfplZB4/PY6kWeXvqPDndSYyPLHT8s6YDLaNp7GTLaekg+JnHjDjixcJCSGtXvrmse0EXkTsGboOvrpJ8S3y9ccXGU1jd3Td4GSLqsSgYCjzPU58SfTTv8A7UfAURr6O90saLGZOSaNR4now+exHw0iJ8Q8xgOwzkdMnQa9Mmn/AB5PuIuccRhdlVPRpBVUKcz1K8jB2wTyjb9f1157Q+CUu4mraOURXErzOn4ZiNt/I48dUHBPaTaLDItJcKHnp2IzUUsah4/A83+cfn5aZsHEXC9xgNRRXeheMt95pApHjgqcEHfSrpbVYbMd4s29DkRZ3e7R8P0UUlIkAkE3JURMQWZSpzynO3QaiWe80l24kpav7RaZImjBc8paRskkDwx026jVE1scgiFV58ZHujRLbOG6CRoamPmygUyFds43Pp6emPTRNtVYz59z4WWsfuaH7D6FI7MbiI+WSaZ+aPIIRVB3z6n9dOyzUop7aRkszsWJJ89tJrsIqHaxyUM8saymaRY0B3UlQcY+AyNPIJ3dCqg7ABc+gGNMbv6eJW0Y3ANFLwrzV3alxBcH37uf2dD/AKUAH6502ImJUcuMjSr7OQI71e6iRwF9vmLMxxj3j10Zz8bcP21A9RUy934zLTuYh/zYxpXQqWyZ0urwMAeoQSqxHMdVtWN+U4+PlqNR8Y2G6J/w+6Us58VWQcw+XXX6WtSRsr9M6cdkHGYOpHIziV13py1O3u5266l8HXaSpofZJmDVNGdt93i6H6ftrlcKuFYsMwxoC4g4nouHK+O6JXUySRN78ZkGXT8QxnSVgy+Vh3r31YPeG1TAbRxS6w7UteC8YHQSL7w/LmHwA16oJ+4vddCo90qsqj88/TOpPEwWu4fgudGwfuDHWQMD96PYn/tOqipcJe6eVH9ySAp8cHr9Ma0HwZIK7hzIXbJbZLrwVUiBVaeFsqCcZ5d8Z9enz1jO622nirHjd5Z0clmDDAwfIDrrcV3bvbVWxPuGgYkZ8QD/AC1jLtIrI7XXVHd0jz1EUrREs2EReY4JA3OM9PUaY3vacLJGprKkYg49LEnJDS08eWOylAdvPXmns9VR1TPE6xtnDBF2HodQbNdpXvSVFYxKv9n7owFJOxx8dHtSPZ4eWXEbA52+8T5AeOsWM9R2k94k9rJxK+7TJZgZKoFe8wFGDknyHrrrwve5loq6KZOSaeXmgbwjGPeUeuAPqdTOIqKe91zU1rKyQw4552YBOf4+IHl8dUk1tqKK4JGy4nd1UNzZVTkAAEeHU6HWEZMHvBAKV57x0f2d5EN/jgi2qPbYqhiMnK4ZXJ9Sp6+g1qmdsQDzJ0gOw6zC2VrOoGUVEkOMd4zFct6AeHlp710hWkD43CZ+ONDNwZCRLfxh3pmLrhaFaFLvWSwCZVq5XKnpkHx0C3Pts4ivE9bR8O8GzVVNRRj2hpJOUIebl6eK9MEeudOjhGkSSnuCBdjWzA+u/wD51XcR8M0NYjxm3U3M2fekiz167jfRtKmK84zL9zb3wDjEzvbOJ4L3eY57rw4tCZGCLVRFgquSQAWwME8pxny09OF1krrYJIuZhGuMMcnbbVFB2ZQPKqyw0oiD83dJFgE+Z0zbDb46CORCF5mBLkDAJ1ptLvYEcQqahq0IJyfcS/Hd6ZKiWgmleMMMMQcEaUly4j4YoZWY2GorOZu79oK8wLZxgE7adnGlnirr7WgoGVgUII8D1xoNunBaezx0Xs6TRRKTCkcjIyA9QAdsZx+WsVUouS+TNXNY/C4EbnZJxDScRcC2eSKIxxvRgd246AExsv0A+o1yusTwLAn46eVoST5dAf8A86EOypaiw1lDbXQrSN7iq27KS0nQ/wDQNMTiym5maRG5RKA4O/Uf0NC1BXJ2ycEZW6pHWZJIklO6sAxHoev76yr21cOVdLxLM7Qu9I57p3JGD4HB8xhTjWm7fL31IEIwRkfUfzzpb9tFtN0pWpVWPFWI5w3LkrgYbbzJGsUXmslvES19Q2bvUzqbbFQriRebusd2VXdyPukfHrqNc3rRUQw1NQzVNQS7KDjlHl8/20fXDh6vpooVliiqKcZTvOcqw22yMY0EcQUsFJdPZ1aTv5V7xGlG+QcY/T9tM12ra2V5nOj8sRkcTtDY62Hha1Upqq7OBBze8m27ucbA+Q3+mo9VY7u0cjS9yEjhabmC8z86DmAHvZAOOuNtBthje1zG5PUM1a8vfM5cu2fHLHqT4n10a3m5S8UW+2Q0MbxMJeaWZWKt3wPKqcw2xuGzqZahrZdpyPJhVpVeQI2uyG9yVqWqoES8tZVxR8mclFHP1891B+enlVswEcPnD09RtpH9mltgst+paSJDyLIWBZ+b3scpIP8AzE+A07bg3dVFKxGch1/7c/trVZBqOPcs/GMrDpE8cFgQRVgfbnrZZPrjUm+XWlpgxkO3hnVWWMEkyRPglg4+BA/lpd8cXeqlu6W8ytDERmSX08vTzzpqvXNXWEE6GnRrY+9jxDCh4le43eGio4wsZfDyeW2caKKlljQuZRzdCM6AuEnsfsY/h9zoZinXuqhWwfXB665XieeikdqUTy951+25xn5nbRV1ViLlhkxhtMtj4XgCSL7GxrXlpiBKQc58dQeHrpT3NWgrqYQ1CdfJh5jQ7J/E5q1qmSqmQsN15gFx8NV9fNJR1STQzgSKccxOx9D6aC2pcdQEOtC9jDPiOCGjSnq4gGaCVWA+Dg/z0Y18YntMvLgtA5I9VIyPy/TSpvV3lquHmmRGRuTdT4EbH6ftpjWG4I9vpaiT7lRDGsp/3KCp+pI+ek31G5smLazT7QMQdtjMlxq4TkKCrroR7XI5o7RTV9Ihepp3eONA3KWJIIwTt59dtGdZF7HxHLCQcNCWX1A/fGh7tRSQ8J1rQgq8UqSKw8M7E/polJxImuXdURAVLhbrjZKn+IRCnlgQd4rMACx+7ykeOdJ7tXoaesWkrKGq772ZzFIUfdAcEZHUHmyNSL3d6/7IyrHgSsTANlzgDmPmc5G+pEd74drl9hraGdDJTc7SU7qzrnqCpwQB89F01Vmnbeozn1OafuCPEMrRwNZrFw6lZxtcIo6hogzRNKIUgyNgTnLNjy29DrhDxjwLb41p7cMQ96JPsqeQqTgDOT1/fSx4oguF0k/iN4Bd6p2m5i5Zi5O+T4DfoPTUe129ZCIm+6x5RnwOvL8atmWtsJP64A/xPu8d47Oz3jy7Djm22u4SR10VfVc1NU8gjZYXPu7DqMeB39daquK83ctjo7fmpGsRdn9JKOK7bHyDvIZUKSMNwocbD4fvrb1X0aMk5VuYH030S5FCdAln48jnEDrveUtVysktaRHTXBDRySN0SYbx59D76588a+vYlmvL1UrCSNhlVI3U9CM+R1Q9rdGlx4eudtbPNFGlVCMeI3P9eugjsU7Wnlq24V4pl/vEB5aSub/5V6BZP9XTDePjvuUVGct6nT1NhcDzGDT8A2iy8QterLTJRrUKVrIEX7KXY4PL+E5OeYfDfV9X2bhSro5XlgqEk5U5DECRnHvdNuur2Ixz0/MG6DfGhbiSgeMMaaVkDbkKcZ+Wqa2qVyy5n2smxgNxUj1KPim08LWuCQRGsl3jMau5XmGffx8sfXS8tHB8M11/jFSsjTZ5lEjnlQb/AIc40Zx2l2qRUVLNI6nbnbOPhr5xNVQ223MruEZxuScYHjoVrhVJUYjHnbnP95S8T1qQWvdky5IVBsqx48T5nc+g0XcC1CVXC9CgcvBLRKisepVTyg/HDL9BrM3E/Hh4g4i/hFvLJQwM4lkbYzFQfouR89aS7PaVqThWwK0ZDLREN8G5CP01M1FDVIN/cwTXrccJ2EuKh/aoKWvZft4A8Epz6aHe0kOeDLm0ZVXUKQXO2QVIz6Zxq+pWDx1ke+DJzfMg6oe0JC/B13j5VY9y+FbocKD+2taR+VzJWtTpaZA4gqql6mYyM/tD1LGVcdPvHHoNthqupGmpa41E0Q3UYY7jwOjo2WCrus09UnOtQQysGI5gcEH4n9Rr7xjwbJRUlNLRSZSpJXkfdkwM5+Bzq4dXVu2TlGHEMa+1RjhKrinWNqaCmL5Jx3bD7rA+BztnxzjVJwB2bcZcRHvYLY9JQ8oKVNaDHHk9cA+8w3/CD01ouKHhfh2rNlt1EbzdMI04dPdjXrzEBTgePvY+Oq/jC+8RiCU0s9LTwsvuMUjj23Bw5nJPh+EaZ0XxuoCnd5g6krTiw5P6njsu7KbXYKqnqLjXvebjTjZynJFHvsFXxPq2+nNcAI6mEk4WQFD8SNvz0I9nNP3XDVNc6urkqXqY1nZ3PUMPdUbnwx4n4nRlMvtFCj5HMpLfDGcaVvrwpB7y7QFVuntFhx/UGlqKatKExhGjmXzAyCPoT9NZsvFtFs4tE8O8LsrRP/mQjY/Q61Dx9Tiagkl5Mqp7wg77Hr/XrpA8QWwf3aAocwysquD1Qg8ufhkam1phj+5drbgRrdnXFVTSUscE7NLTleUg7lR6aK7lc6OYLIJufPlnbSp4Q50SIHpy4zo2iKvFkqCT5aHuertH12k5kuquFHEO8kYkDoARv+50pe0u7T3Coc7heir5D+emBcYVigeZgF20seI+QylnbrknXhY9rDdNOAoyIp7RYKmfjKmo6WNmkrKlIjyjfDNufpnWyqeWONWp4SeSBjAmP9KqP/Gk92OWqmfiWov9QoFNbIi5cg7uQcAfQn5acVFCPZRUFOUnMjD/AFMc7/XWfkHZ8A+JPqCoTidrXHjvA3Vjkev9YOhntKqZqfh6panQNIYJpF5hkbKux9N9EdvDR0007N7xDYJP4jsNVXHMEKUiRVasYDBMjsp3AwP5aFpQCwEX1YO04mZKeWvWoaWNkEbNlY2XmVck9PIeH00Q3KtRpbcL1PHDU1HNDA+Aie4MgE9B1wMn00W3XgnuIJKm0JJPSFFIwwbl3zvtsPXcaRvHfElPceKIIZ1lhorYxVU5MPK2RzHB2GcAb+A9dVv4jW2YI4x3E5RlOcMJpe6igoq2WgttRf6fiMOWqP4LYUqqqHmGe7J3gpM5yUVi3/2OTsOHCFq4iu9zmsnEElZC0si9zTXS6e11EsR3dineLGMLnPIhUZ2JIOipjcrPBDakSrul0kiMtr4SpJu5o7fACOWavmGGds4Zy7YLFhg+E7s/sVbbPbuKeIJY6q+3gIss8IATuwMARqAOVTg4HXlVc67C64V1EiCqq3Pgyz4wvXc1lvtFvAjh7xFyv4sbbeQx+Q0a8NO8sMySY2CkYOR4g6WlNTm68fSH78NJ9mGK9WAOT9f00yrGyw3CSE/5WUD0BGuWALZLeZ0DqFUASqu1IjpJSsoYBmUKejIRuvxHXSl4n4cahuLuAWjlU4Dbg48PiN/r6aY/FVwNuviJUylKOdu571R/hSg5jb4Yzv6fSPeYoLjTGKpCoZCRzAf4cq+I9D+h1NzsfEpUNgAwAs9vWOIcq4A2AI1f01MwAxn4Y10oqVo5DGw94HB3/PV3SUyZHMu2nTWGEa+zHaUdXbxUwmN8gY8fPQjW8HrVz8pUsWOwHjppSU46gflqvnieIMEX73Ujrjy0P68Hiea7Ig5bLZSWu2LaKdh3PN9sytgSOcF/oAF+Z0SvURR21H2wV5lHnttqgnpZJLlDCRyRMCg5RsNjqwupZrrUUgXCxUy92MYHUZxpDUIWbExgKJ6gk764W2jO/eRrOx8DmQKB9A2pPGlLJW2iVaeIS1EHM6qZOQdGG5323Ou9ttxa+U0igEQd0hb0WOTb/q314p6mKW9eyzYMdSkik5xkCRgfUEfvo2lq2PkjiI6h9wwIIcAPUGhpZ5FRI3ykiwyiYQSdCMjqp8QQCNsjrpS/2hez6kq+/wCJbLByooDVcCDYAkgSpjqhwQR1UggjTZtdupeG+Pqpr5N7I9c5gp7jE390uADECOdekdRGcDO3MG0VcWWqgpuHp0ngRgzNKys4URDpI5J3ER93nI+6cP4HXVJpxWxr8HkTn7n+xd/kT//Z',
      role: { ar: 'أستاذة اللغة الفرنسية', en: 'French Teacher', fr: 'Professeure de français' },
      bio: { ar: ['ماستر لغة فرنسية — جامعة الجزائر 2', 'محضّرة معتمدة لامتحانات DELF/DALF', 'يدرّس في E-PLUS منذ 2018'],
             en: ['Master in French — University of Algiers 2', 'Certified DELF/DALF exam trainer', 'Teaching at E-PLUS since 2018'],
             fr: ['Master de français — Université d\'Alger 2', 'Formatrice certifiée DELF/DALF', 'Enseigne à E-PLUS depuis 2018'] } },
    { name: 'حاصي أميرة', lang: 'french', photo: 'data:image/jpeg;base64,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',
      role: { ar: 'أستاذة اللغة الفرنسية', en: 'French Teacher', fr: 'Professeure de français' },
      bio: { ar: ['ليسانس فرنسية — جامعة تلمسان', 'خبرة 6 سنوات مع تلاميذ المتوسط والثانوي', 'تقوية في التعبير الشفهي والكتابي'],
             en: ['BA in French — University of Tlemcen', '6 years with middle & high school students', 'Speaking & writing reinforcement'],
             fr: ['Licence de français — Université de Tlemcen', '6 ans avec collégiens et lycéens', 'Renforcement oral et écrit'] } },
    { name: 'كرام وجدان', lang: 'spanish', photo: 'data:image/jpeg;base64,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',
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
      oc_pt_eyebrow: 'اختبار تحديد المستوى', oc_pt_title: 'اعرف مستواك الحقيقي',
      oc_pt_intro: 'اختبار تكيّفي قصير بأسلوب IELTS يقيس القواعد والمفردات والقراءة والاستماع، ويتدرّج في الصعوبة حسب إجاباتك حتى يحدّد مستواك من A1 إلى C2.',
      oc_pt_questions: 'سؤالاً', oc_pt_time: 'حوالي 5 دقائق', oc_pt_choose: 'اختر اللغة التي تريد اختبارها:',
      oc_pt_gate_note: 'نتيجتك تُحفظ فور انتهاء الاختبار، وتظهر لك مباشرة بعد إتمام التسجيل.', oc_pt_strict: 'بروتوكول صارم: مغادرة شاشة الموقع أو تصوير الشاشة أثناء الاختبار يُغلق الاختبار فوراً ويعيده من البداية.', oc_pt_violation: 'تم إغلاق الاختبار لمخالفة البروتوكول (مغادرة الشاشة أو محاولة تصويرها). ابدأ من جديد.',
      oc_pt_question: 'السؤال', oc_pt_next: 'التالي', oc_pt_finish: 'إنهاء الاختبار',
      oc_pt_listen: 'استمع إلى المقطع', oc_pt_skill_grammar: 'قواعد', oc_pt_skill_vocab: 'مفردات',
      oc_pt_skill_reading: 'قراءة', oc_pt_skill_listening: 'استماع',
      oc_pt_locked_title: 'نتيجتك جاهزة ومحفوظة',
      oc_pt_locked_text: 'أكملت الاختبار بنجاح. سجّل الآن وستظهر نتيجتك فوراً، وسنضعك في الفوج المناسب لمستواك.',
      oc_pt_register_reveal: 'سجّل واعرض نتيجتي', oc_pt_retake: 'إعادة الاختبار', oc_pt_retake_title: 'هل أنت متأكد؟', oc_pt_retake_note: 'ملاحظة: سيبدأ الاختبار من أول وجديد، ولن يُحفظ اختبارك السابق.', oc_pt_retake_yes: 'نعم، إعادة الاختبار', oc_pt_retake_no: 'إلغاء',
      oc_pt_your_level: 'مستواك', oc_pt_banner: 'نتيجة اختبار تحديد المستوى محفوظة، وستظهر لك فور إرسال التسجيل.',
      oc_pt_level_a1: 'مبتدئ — تبدأ من الأساسيات وتبني أولى جملك بثقة.',
      oc_pt_level_a2: 'أساسي — تتواصل في المواقف اليومية البسيطة.',
      oc_pt_level_b1: 'متوسط — تتعامل مع معظم مواقف السفر والعمل اليومية.',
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
      oc_pt_intro: 'A short adaptive, IELTS-style test covering grammar, vocabulary, reading and listening. Difficulty adjusts to your answers to pinpoint your level from A1 to C2.',
      oc_pt_questions: 'questions', oc_pt_time: 'About 5 minutes', oc_pt_choose: 'Choose the language to test:',
      oc_pt_gate_note: 'Your result is saved as soon as you finish and revealed right after you register.', oc_pt_strict: 'Strict protocol: leaving the site screen or taking a screenshot during the test closes it immediately and restarts from the beginning.', oc_pt_violation: 'The test was closed for a protocol violation (leaving the screen or a screenshot attempt). Please start again.',
      oc_pt_question: 'Question', oc_pt_next: 'Next', oc_pt_finish: 'Finish test',
      oc_pt_listen: 'Play the audio', oc_pt_skill_grammar: 'Grammar', oc_pt_skill_vocab: 'Vocabulary',
      oc_pt_skill_reading: 'Reading', oc_pt_skill_listening: 'Listening',
      oc_pt_locked_title: 'Your result is ready and saved',
      oc_pt_locked_text: 'You completed the test. Register now to reveal your result instantly and join the group that matches your level.',
      oc_pt_register_reveal: 'Register & reveal my result', oc_pt_retake: 'Retake the test', oc_pt_retake_title: 'Are you sure?', oc_pt_retake_note: 'Note: the test will start over from the beginning, and your previous test will not be saved.', oc_pt_retake_yes: 'Yes, retake the test', oc_pt_retake_no: 'Cancel',
      oc_pt_your_level: 'Your level', oc_pt_banner: 'Your placement result is saved and will be revealed as soon as you submit.',
      oc_pt_level_a1: 'Beginner — you are building your first foundations.',
      oc_pt_level_a2: 'Elementary — you handle simple everyday situations.',
      oc_pt_level_b1: 'Intermediate — you cope with most travel and daily work situations.',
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
      oc_pt_intro: 'Un test adaptatif court, style IELTS : grammaire, vocabulaire, lecture et écoute. La difficulté s’ajuste à vos réponses pour déterminer votre niveau de A1 à C2.',
      oc_pt_questions: 'questions', oc_pt_time: 'Environ 5 minutes', oc_pt_choose: 'Choisissez la langue à tester :',
      oc_pt_gate_note: 'Votre résultat est enregistré dès la fin du test et révélé juste après votre inscription.', oc_pt_strict: 'Protocole strict : quitter l’écran du site ou faire une capture pendant le test le ferme immédiatement et le redémarre depuis le début.', oc_pt_violation: 'Le test a été fermé pour violation du protocole (sortie d’écran ou tentative de capture). Recommencez.',
      oc_pt_question: 'Question', oc_pt_next: 'Suivant', oc_pt_finish: 'Terminer le test',
      oc_pt_listen: 'Écouter l’audio', oc_pt_skill_grammar: 'Grammaire', oc_pt_skill_vocab: 'Vocabulaire',
      oc_pt_skill_reading: 'Lecture', oc_pt_skill_listening: 'Écoute',
      oc_pt_locked_title: 'Votre résultat est prêt et enregistré',
      oc_pt_locked_text: 'Vous avez terminé le test. Inscrivez-vous pour révéler votre résultat et rejoindre le groupe adapté à votre niveau.',
      oc_pt_register_reveal: 'S’inscrire et voir mon résultat', oc_pt_retake: 'Refaire le test', oc_pt_retake_title: 'Êtes-vous sûr ?', oc_pt_retake_note: 'Note : le test recommencera depuis le début et votre test précédent ne sera pas conservé.', oc_pt_retake_yes: 'Oui, refaire le test', oc_pt_retake_no: 'Annuler',
      oc_pt_your_level: 'Votre niveau', oc_pt_banner: 'Votre résultat de test est enregistré et sera révélé dès l’envoi.',
      oc_pt_level_a1: 'Débutant — vous construisez vos premières bases.',
      oc_pt_level_a2: 'Élémentaire — vous gérez les situations quotidiennes simples.',
      oc_pt_level_b1: 'Intermédiaire — vous faites face à la plupart des situations de voyage et de travail.',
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
    const LVL = { ar:{A1:'مبتدئ - A1',A2:'أساسي - A2','A1+':'مبتدئ متقدّم - A1+','A2+':'أساسي متقدّم - A2+',B1:'متوسط - B1',B2:'فوق المتوسط - B2'},
      en:{A1:'Beginner - A1',A2:'Elementary - A2','A1+':'Advanced beginner - A1+','A2+':'Advanced elementary - A2+',B1:'Intermediate - B1',B2:'Upper-intermediate - B2'},
      fr:{A1:'Débutant - A1',A2:'Élémentaire - A2','A1+':'Débutant avancé - A1+','A2+':'Élémentaire avancé - A2+',B1:'Intermédiaire - B1',B2:'Intermédiaire supérieur - B2'} };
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
        placementSkills: data.placement ? data.placement.skills : null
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
  function playSuccessAnimation(btn, placement) {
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
    setTimeout(() => {
      closeModal();
      setTimeout(() => {
        overlay.classList.remove('show', 'done');
        overlay.setAttribute('aria-hidden', 'true');
      }, 350);
    }, placement ? 5200 : 3000);
  }

  function initForm() {
    const form = $('#registration-form');
    if (!form) return;
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFeedback();
      const data = getFormData();
      if (!validateForm(data)) return;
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
            placementSkills:data.placement?data.placement.skills:((lead.extra||{}).placementSkills||null)});
        } else {
          await submitRegistration(data);
        }
        form.reset();
        if (data.placement) {
          data.placement.revealed = true;
          ptSave(data.placement);
          updateTestButton();
        }
        playSuccessAnimation(btn, data.placement);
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
      try{ await leadUpsert('مُهتم',{source:'placement-test'}); }catch(err){ console.error(err); }
      const d=ptLoad();
      if(d&&d.level) renderTestResult(d,true); else renderTestIntro();
    });
  }

  function openTestModal() {
    const modal = $('#test-modal');
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    renderLeadForm();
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
        '<span><i class="fa-solid fa-list-check" aria-hidden="true"></i>' + PT_TOTAL + ' ' + t('oc_pt_questions') + '</span>' +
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
      '<p class="oc-pt-note oc-pt-strict"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i> ' + t('oc_pt_strict') + '</p>';
    $$('[data-pt-lang]', body).forEach(btn =>
      btn.addEventListener('click', () => startPlacementTest(btn.dataset.ptLang)));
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
  function ptGuardOnFn() {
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
     فرصة إعادة واحدة لكل مستوى، 40 ثانية لكل سؤال. */
  const PT_SEQ = ['A1','A2','A1+','A2+','B1','B2'];
  const PT_WRITE = {"english": {"A1": [["She ___ a teacher. (be)", ["is"]], ["I ___ from Algeria. (be)", ["am"]], ["They ___ students. (be)", ["are"]], ["He ___ a car. (have)", ["has"]], ["We ___ English every day. (study)", ["study"]], ["The opposite of 'hot' is ___.", ["cold"]], ["I have two ___. (child)", ["children"]], ["She ___ to school by bus. (go)", ["goes"]], ["This is ___ apple. (a/an)", ["an"]], ["My mother ___ cooking now. (be)", ["is"]]], "A2": [["Yesterday we ___ to the beach. (go)", ["went"]], ["She ___ TV last night. (watch)", ["watched"]], ["This book is ___ than that one. (easy)", ["easier"]], ["I am ___ than my brother. (tall)", ["taller"]], ["They ___ football yesterday. (play)", ["played"]], ["He didn't ___ to school. (go)", ["go"]], ["We were ___ dinner at 8 pm. (have)", ["having"]], ["Can I ___ your pen, please? (borrow/lend)", ["borrow"]], ["She speaks English ___. (good)", ["well"]], ["There isn't ___ milk in the fridge. (some/any)", ["any"]]], "A1+": [["I have lived here ___ 2019. (for/since)", ["since"]], ["She has ___ finished her homework. (already/yet)", ["already"]], ["Have you ever ___ to London? (be)", ["been"]], ["He is the ___ student in class. (good)", ["best"]], ["We must ___ quiet in the library. (be)", ["be"]], ["You ___ smoke here. It's forbidden. (mustn't/don't have to)", ["mustn't", "must not"]], ["The film was very ___. I loved it. (interest)", ["interesting"]], ["I was ___ by the long journey. (tire)", ["tired"]], ["She runs ___ than me. (fast)", ["faster"]], ["If it rains, we ___ at home. (stay)", ["will stay", "'ll stay"]]], "A2+": [["I ___ my keys. I can't find them. (lose)", ["have lost", "'ve lost"]], ["She ___ in Algiers for ten years. (live)", ["has lived", "has been living"]], ["The bridge ___ in 1998. (build)", ["was built"]], ["This room ___ every day. (clean)", ["is cleaned"]], ["He asked me where I ___. (live)", ["lived"]], ["She told me she ___ busy. (be)", ["was"]], ["You ___ see a doctor. You look ill. (should/mustn't)", ["should"]], ["I'm looking forward ___ seeing you. (to/for)", ["to"]], ["He's interested ___ music. (in/on)", ["in"]], ["The man ___ lives next door is a doctor. (who/which)", ["who"]]], "B1": [["If I ___ rich, I would travel the world. (be)", ["were", "was"]], ["I wish I ___ more time. (have)", ["had"]], ["By this time tomorrow, we ___ in Oran. (be)", ["will be"]], ["She suggested ___ early. (leave)", ["leaving"]], ["He denied ___ the money. (take)", ["taking"]], ["The report must ___ by Friday. (finish)", ["be finished"]], ["Despite ___ tired, he finished the work. (be)", ["being"]], ["Hardly had we arrived ___ it started to rain. (when/than)", ["when"]], ["She speaks as if she ___ everything. (know)", ["knew"]], ["I'd rather you ___ here. (stay)", ["stayed"]]], "B2": [["Rarely ___ such a beautiful voice. (I have heard / have I heard)", ["have i heard"]], ["___ for your help, we would have failed. (Had it not been / If it was not)", ["had it not been"]], ["The doctor suggested that he ___ more rest. (get)", ["get"]], ["No sooner had he left ___ the phone rang. (than/when)", ["than"]], ["She is believed ___ abroad. (live)", ["to live"]], ["He acted as though he ___ the boss. (be)", ["were", "was"]], ["___ the bad weather, the match continued. (Despite/Although)", ["despite"]], ["It is high time we ___ home. (go)", ["went"]], ["The more you practise, the ___ you become. (good)", ["better"]], ["He denied ___ anything about the plan. (know)", ["knowing"]]]}, "french": {"A1": [["Elle ___ étudiante. (être)", ["est"]], ["Je ___ algérien. (être)", ["suis"]], ["Ils ___ professeurs. (être)", ["sont"]], ["Il ___ une voiture. (avoir)", ["a"]], ["Nous ___ le français. (étudier)", ["étudions", "etudions"]], ["Le contraire de « grand » est ___.", ["petit"]], ["J'ai deux ___. (enfant)", ["enfants"]], ["Elle ___ à l'école en bus. (aller)", ["va"]], ["C'est ___ pomme. (un/une)", ["une"]], ["Ma mère ___ la cuisine maintenant. (faire)", ["fait"]]], "A2": [["Hier, nous ___ à la plage. (aller)", ["sommes allés", "sommes alles"]], ["Elle ___ la télé hier soir. (regarder)", ["a regardé", "a regarde"]], ["Ce livre est ___ que l'autre. (facile)", ["plus facile"]], ["Je suis ___ que mon frère. (grand)", ["plus grand"]], ["Ils ___ au football hier. (jouer)", ["ont joué", "ont joue"]], ["Il n'___ pas allé à l'école. (être)", ["est"]], ["Nous ___ en train de dîner à 20h. (être)", ["étions", "etions"]], ["Je peux ___ ton stylo ? (emprunter/prêter)", ["emprunter"]], ["Elle parle ___ français. (bon)", ["bien"]], ["Il n'y a pas ___ lait. (du/de)", ["de"]]], "A1+": [["J'habite ici ___ 2019. (depuis/pendant)", ["depuis"]], ["Elle a ___ fini ses devoirs. (déjà/encore)", ["déjà", "deja"]], ["Tu ___ déjà allé à Paris ? (être)", ["es"]], ["C'est le ___ élève de la classe. (bon)", ["meilleur"]], ["Il faut ___ silencieux. (être)", ["être", "etre"]], ["Tu ne ___ pas fumer ici. (devoir)", ["dois"]], ["Le film était très ___. (intéressant)", ["intéressant", "interessant"]], ["J'étais ___ par le voyage. (fatiguer)", ["fatigué", "fatigue"]], ["Elle court ___ que moi. (vite)", ["plus vite"]], ["S'il pleut, nous ___ à la maison. (rester)", ["resterons"]]], "A2+": [["J'___ mes clés. (perdre)", ["ai perdu"]], ["Elle ___ à Alger depuis dix ans. (habiter)", ["habite"]], ["Le pont ___ en 1998. (construire)", ["a été construit", "a ete construit"]], ["Cette chambre ___ chaque jour. (nettoyer)", ["est nettoyée", "est nettoyee"]], ["Il m'a demandé où j'___. (habiter)", ["habitais"]], ["Elle m'a dit qu'elle ___ occupée. (être)", ["était", "etait"]], ["Tu ___ voir un médecin. (devoir)", ["devrais"]], ["J'ai hâte ___ te voir. (de/à)", ["de"]], ["Il s'intéresse ___ la musique. (à/de)", ["à", "a"]], ["L'homme ___ habite à côté est médecin. (qui/que)", ["qui"]]], "B1": [["Si j'___ riche, je voyagerais. (être)", ["étais", "etais"]], ["Je voudrais ___ plus de temps. (avoir)", ["avoir"]], ["Demain à cette heure, nous ___ à Oran. (être)", ["serons"]], ["Elle a suggéré ___ tôt. (partir)", ["de partir"]], ["Il a nié ___ l'argent. (prendre)", ["avoir pris"]], ["Le rapport doit ___ avant vendredi. (finir)", ["être fini", "etre fini"]], ["Malgré ___ fatigué, il a fini. (être)", ["être", "etre"]], ["À peine étions-nous arrivés ___ il a plu. (que/quand)", ["quand", "que"]], ["Elle parle comme si elle ___ tout. (savoir)", ["savait"]], ["Je préfère que tu ___ ici. (rester)", ["restes"]]], "B2": [["Rarement ___ une si belle voix. (j'ai entendu / ai-je entendu)", ["ai-je entendu"]], ["___ ton aide, nous aurions échoué. (Sans/Malgré)", ["sans"]], ["Il faut que tu ___ plus tôt. (partir)", ["partes"]], ["À peine était-il parti ___ le téléphone a sonné. (que/quand)", ["que"]], ["On croit qu'elle ___ à l'étranger. (vivre)", ["vit"]], ["Il agit comme s'il ___ le chef. (être)", ["était", "etait"]], ["___ le mauvais temps, le match a continué. (Malgré/Bien que)", ["malgré", "malgre"]], ["Il est grand temps que nous ___ . (partir)", ["partions"]], ["Plus tu pratiques, ___ tu deviens. (bon)", ["meilleur"]], ["Il a nié ___ le plan. (connaître)", ["connaître", "connaitre"]]]}, "spanish": {"A1": [["Ella ___ estudiante. (ser)", ["es"]], ["Yo ___ argelino. (ser)", ["soy"]], ["Ellos ___ profesores. (ser)", ["son"]], ["Él ___ un coche. (tener)", ["tiene"]], ["Nosotros ___ español. (estudiar)", ["estudiamos"]], ["El contrario de «grande» es ___.", ["pequeño", "pequeno"]], ["Tengo dos ___. (niño)", ["niños", "ninos"]], ["Ella ___ a la escuela en autobús. (ir)", ["va"]], ["Es ___ manzana. (un/una)", ["una"]], ["Mi madre ___ cocinando ahora. (estar)", ["está", "esta"]]], "A2": [["Ayer ___ a la playa. (ir)", ["fuimos"]], ["Ella ___ la televisión anoche. (mirar)", ["miró", "miro"]], ["Este libro es ___ que el otro. (fácil)", ["más fácil", "mas facil"]], ["Soy ___ que mi hermano. (alto)", ["más alto", "mas alto"]], ["Ellos ___ al fútbol ayer. (jugar)", ["jugaron"]], ["Él no ___ a la escuela. (ir)", ["fue"]], ["Nosotros ___ cenando a las ocho. (estar)", ["estábamos", "estabamos"]], ["¿Puedo ___ tu bolígrafo? (pedir prestado/prestar)", ["pedir prestado"]], ["Ella habla ___ español. (bueno)", ["bien"]], ["No hay ___ leche. (algo/nada)", ["nada"]]], "A1+": [["Vivo aquí ___ 2019. (desde/durante)", ["desde"]], ["Ella ya ___ terminado. (haber)", ["ha"]], ["¿___ estado en Madrid? (haber)", ["has"]], ["Es el ___ alumno de la clase. (bueno)", ["mejor"]], ["Hay que ___ en silencio. (estar)", ["estar"]], ["No ___ fumar aquí. (deber)", ["debes"]], ["La película fue muy ___. (interesante)", ["interesante"]], ["Estaba ___ por el viaje. (cansar)", ["cansado"]], ["Ella corre ___ que yo. (rápido)", ["más rápido", "mas rapido"]], ["Si llueve, ___ en casa. (quedarse)", ["nos quedaremos"]]], "A2+": [["___ mis llaves. (perder)", ["he perdido"]], ["Ella ___ en Argel desde hace diez años. (vivir)", ["vive"]], ["El puente ___ en 1998. (construir)", ["fue construido"]], ["Esta habitación ___ cada día. (limpiar)", ["se limpia", "es limpiada"]], ["Me preguntó dónde ___. (vivir)", ["vivía", "vivia"]], ["Me dijo que ___ ocupada. (estar)", ["estaba"]], ["___ ver a un médico. (deber)", ["deberías", "deberias"]], ["Tengo ganas ___ verte. (de/a)", ["de"]], ["Le interesa ___ música. (la/el)", ["la"]], ["El hombre ___ vive al lado es médico. (que/quien)", ["que"]]], "B1": [["Si ___ rico, viajaría. (ser)", ["fuera"]], ["Quisiera ___ más tiempo. (tener)", ["tener"]], ["Mañana a esta hora ___ en Orán. (estar)", ["estaremos"]], ["Ella sugirió ___ temprano. (salir)", ["salir"]], ["Él negó ___ el dinero. (tomar)", ["haber tomado"]], ["El informe debe ___ antes del viernes. (terminar)", ["estar terminado", "terminarse"]], ["A pesar de ___ cansado, terminó. (estar)", ["estar"]], ["Apenas llegamos ___ empezó a llover. (cuando/que)", ["cuando"]], ["Habla como si ___ todo. (saber)", ["supiera"]], ["Prefiero que ___ aquí. (quedarse)", ["te quedes"]]], "B2": [["Rara vez ___ una voz tan bonita. (he oído)", ["he oído", "he oido"]], ["___ tu ayuda, habríamos fracasado. (Sin/A pesar de)", ["sin"]], ["Es importante que ___ más temprano. (salir)", ["salgas"]], ["Apenas salió ___ sonó el teléfono. (cuando/que)", ["cuando"]], ["Se cree que ella ___ en el extranjero. (vivir)", ["vive"]], ["Actúa como si ___ el jefe. (ser)", ["fuera"]], ["___ el mal tiempo, el partido continuó. (A pesar de/Aunque)", ["a pesar de"]], ["Ya es hora de que ___ . (irse)", ["nos vayamos"]], ["Cuanto más practicas, ___ eres. (bueno)", ["mejor"]], ["Negó ___ el plan. (conocer)", ["conocer"]]]}}
;
  const PT_READ = {"english": {"A1": [["Sara is a nurse. She works in a hospital.", "Where does Sara work?", ["In a school", "In a hospital", "In a shop", "At home"], 1], ["Tom has a red car and a blue bike.", "What colour is Tom's car?", ["Blue", "Green", "Red", "Black"], 2], ["Ali gets up at six and goes to school at seven.", "When does Ali go to school?", ["At six", "At seven", "At eight", "At nine"], 1], ["The cat is under the table.", "Where is the cat?", ["On the table", "Under the table", "Behind the door", "In the garden"], 1], ["Lina likes apples and bananas.", "What does Lina like?", ["Oranges", "Apples and bananas", "Grapes", "Bread"], 1]], "A2": [["The library closes at 4 pm on Friday.", "When does the library close on Friday?", ["At 5 pm", "At 6 pm", "At 4 pm", "At 8 pm"], 2], ["This jacket was $50, now it is $40.", "How much is the jacket now?", ["$30", "$40", "$50", "$60"], 1], ["Omar travelled to Oran last week by train.", "How did Omar travel?", ["By bus", "By car", "By train", "By plane"], 2], ["Nadia was cooking when I arrived.", "What was Nadia doing?", ["Sleeping", "Cooking", "Reading", "Working"], 1], ["The museum is bigger than the library.", "Which is bigger?", ["The library", "The museum", "Both equal", "Not said"], 1]], "A1+": [["I have lived in Algiers since 2019.", "Since when has he lived in Algiers?", ["2018", "2019", "2020", "2021"], 1], ["She has already finished her homework.", "Has she finished?", ["No", "Yes, already", "Not yet", "Tomorrow"], 1], ["If it rains tomorrow, we will stay at home.", "What will they do if it rains?", ["Go out", "Stay at home", "Travel", "Play outside"], 1], ["He is the best student in the class.", "Who is the best student?", ["The teacher", "He is", "His brother", "Nobody"], 1], ["You mustn't smoke in the hospital.", "What is forbidden?", ["Eating", "Smoking", "Talking", "Walking"], 1]], "A2+": [["The bridge was built in 1998.", "When was the bridge built?", ["1989", "1998", "2008", "2018"], 1], ["He asked me where I lived.", "What did he ask?", ["My name", "Where I lived", "My age", "The time"], 1], ["I'm interested in music and art.", "What is he interested in?", ["Sport", "Music and art", "Cars", "Cooking"], 1], ["The man who lives next door is a doctor.", "What is the man's job?", ["Teacher", "Doctor", "Driver", "Cook"], 1], ["She has been learning English for two years.", "How long has she been learning?", ["One year", "Two years", "Three years", "Ten years"], 1]], "B1": [["If I were rich, I would travel the world.", "Is he rich?", ["Yes", "No", "Maybe", "Not said"], 1], ["Despite being tired, he finished the work.", "Did he finish?", ["No", "Yes", "Tomorrow", "Never"], 1], ["She suggested leaving early.", "What did she suggest?", ["Staying late", "Leaving early", "Cancelling", "Waiting"], 1], ["Hardly had we arrived when it started to rain.", "What happened after they arrived?", ["Sun came out", "It rained", "They left", "They ate"], 1], ["I'd rather you stayed here.", "What does he prefer?", ["You leave", "You stay", "You call", "You wait"], 1]], "B2": [["Rarely have I heard such a beautiful voice.", "How often has he heard such a voice?", ["Often", "Rarely", "Never", "Daily"], 1], ["Had it not been for your help, we would have failed.", "Did they fail?", ["Yes", "No, thanks to the help", "Maybe", "Tomorrow"], 1], ["She is believed to live abroad.", "Where is she believed to live?", ["At home", "Abroad", "In Algiers", "Nowhere"], 1], ["Despite the bad weather, the match continued.", "Did the match stop?", ["Yes", "No", "Postponed", "Cancelled"], 1], ["The more you practise, the better you become.", "What improves you?", ["Rest", "Practice", "Luck", "Money"], 1]]}, "french": {"A1": [["Sara est infirmière. Elle travaille dans un hôpital.", "Où travaille Sara ?", ["Dans une école", "Dans un hôpital", "Dans un magasin", "À la maison"], 1], ["Tom a une voiture rouge.", "De quelle couleur est la voiture ?", ["Bleue", "Verte", "Rouge", "Noire"], 2], ["Ali se lève à six heures.", "À quelle heure se lève Ali ?", ["À cinq heures", "À six heures", "À sept heures", "À huit heures"], 1], ["Le chat est sous la table.", "Où est le chat ?", ["Sur la table", "Sous la table", "Dans le jardin", "Derrière la porte"], 1], ["Lina aime les pommes.", "Qu'aime Lina ?", ["Les oranges", "Les pommes", "Les raisins", "Le pain"], 1]], "A2": [["La bibliothèque ferme à 16h le vendredi.", "À quelle heure ferme-t-elle le vendredi ?", ["À 17h", "À 18h", "À 16h", "À 20h"], 2], ["Cette veste coûtait 50 euros, maintenant 40.", "Combien coûte-t-elle maintenant ?", ["30 euros", "40 euros", "50 euros", "60 euros"], 1], ["Omar est allé à Oran en train.", "Comment a voyagé Omar ?", ["En bus", "En voiture", "En train", "En avion"], 2], ["Nadia cuisinait quand je suis arrivé.", "Que faisait Nadia ?", ["Elle dormait", "Elle cuisinait", "Elle lisait", "Elle travaillait"], 1], ["Le musée est plus grand que la bibliothèque.", "Lequel est plus grand ?", ["La bibliothèque", "Le musée", "Les deux", "On ne sait pas"], 1]], "A1+": [["J'habite à Alger depuis 2019.", "Depuis quand habite-t-il à Alger ?", ["2018", "2019", "2020", "2021"], 1], ["Elle a déjà fini ses devoirs.", "A-t-elle fini ?", ["Non", "Oui, déjà", "Pas encore", "Demain"], 1], ["S'il pleut demain, nous resterons à la maison.", "Que feront-ils s'il pleut ?", ["Sortir", "Rester à la maison", "Voyager", "Jouer dehors"], 1], ["C'est le meilleur élève de la classe.", "Qui est le meilleur élève ?", ["Le professeur", "Lui", "Son frère", "Personne"], 1], ["Tu ne dois pas fumer à l'hôpital.", "Qu'est-ce qui est interdit ?", ["Manger", "Fumer", "Parler", "Marcher"], 1]], "A2+": [["Le pont a été construit en 1998.", "Quand le pont a-t-il été construit ?", ["1989", "1998", "2008", "2018"], 1], ["Il m'a demandé où j'habitais.", "Qu'a-t-il demandé ?", ["Mon nom", "Où j'habitais", "Mon âge", "L'heure"], 1], ["Je m'intéresse à la musique.", "À quoi s'intéresse-t-il ?", ["Au sport", "À la musique", "Aux voitures", "À la cuisine"], 1], ["L'homme qui habite à côté est médecin.", "Quel est son métier ?", ["Professeur", "Médecin", "Chauffeur", "Cuisinier"], 1], ["Elle apprend l'anglais depuis deux ans.", "Depuis combien de temps ?", ["Un an", "Deux ans", "Trois ans", "Dix ans"], 1]], "B1": [["Si j'étais riche, je voyagerais.", "Est-il riche ?", ["Oui", "Non", "Peut-être", "On ne sait pas"], 1], ["Malgré sa fatigue, il a fini le travail.", "A-t-il fini ?", ["Non", "Oui", "Demain", "Jamais"], 1], ["Elle a suggéré de partir tôt.", "Qu'a-t-elle suggéré ?", ["Rester tard", "Partir tôt", "Annuler", "Attendre"], 1], ["À peine étions-nous arrivés qu'il a plu.", "Que s'est-il passé ?", ["Le soleil", "Il a plu", "Ils sont partis", "Ils ont mangé"], 1], ["Je préfère que tu restes ici.", "Que préfère-t-il ?", ["Que tu partes", "Que tu restes", "Que tu appelles", "Que tu attendes"], 1]], "B2": [["Rarement ai-je entendu une si belle voix.", "À quelle fréquence ?", ["Souvent", "Rarement", "Jamais", "Chaque jour"], 1], ["Sans ton aide, nous aurions échoué.", "Ont-ils échoué ?", ["Oui", "Non, grâce à l'aide", "Peut-être", "Demain"], 1], ["On croit qu'elle vit à l'étranger.", "Où vit-elle ?", ["À la maison", "À l'étranger", "À Alger", "Nulle part"], 1], ["Malgré le mauvais temps, le match a continué.", "Le match s'est-il arrêté ?", ["Oui", "Non", "Reporté", "Annulé"], 1], ["Plus tu pratiques, meilleur tu deviens.", "Qu'est-ce qui t'améliore ?", ["Le repos", "La pratique", "La chance", "L'argent"], 1]]}, "spanish": {"A1": [["Sara es enfermera. Trabaja en un hospital.", "¿Dónde trabaja Sara?", ["En una escuela", "En un hospital", "En una tienda", "En casa"], 1], ["Tom tiene un coche rojo.", "¿De qué color es el coche?", ["Azul", "Verde", "Rojo", "Negro"], 2], ["Ali se levanta a las seis.", "¿A qué hora se levanta Ali?", ["A las cinco", "A las seis", "A las siete", "A las ocho"], 1], ["El gato está debajo de la mesa.", "¿Dónde está el gato?", ["Sobre la mesa", "Debajo de la mesa", "En el jardín", "Detrás de la puerta"], 1], ["A Lina le gustan las manzanas.", "¿Qué le gusta a Lina?", ["Las naranjas", "Las manzanas", "Las uvas", "El pan"], 1]], "A2": [["La biblioteca cierra a las 16 el viernes.", "¿A qué hora cierra el viernes?", ["A las 17", "A las 18", "A las 16", "A las 20"], 2], ["Esta chaqueta costaba 50 euros, ahora 40.", "¿Cuánto cuesta ahora?", ["30 euros", "40 euros", "50 euros", "60 euros"], 1], ["Omar fue a Orán en tren.", "¿Cómo viajó Omar?", ["En autobús", "En coche", "En tren", "En avión"], 2], ["Nadia estaba cocinando cuando llegué.", "¿Qué hacía Nadia?", ["Dormía", "Cocinaba", "Leía", "Trabajaba"], 1], ["El museo es más grande que la biblioteca.", "¿Cuál es más grande?", ["La biblioteca", "El museo", "Ambos", "No se sabe"], 1]], "A1+": [["Vivo en Argel desde 2019.", "¿Desde cuándo vive en Argel?", ["2018", "2019", "2020", "2021"], 1], ["Ella ya ha terminado sus deberes.", "¿Ha terminado?", ["No", "Sí, ya", "Todavía no", "Mañana"], 1], ["Si llueve mañana, nos quedaremos en casa.", "¿Qué harán si llueve?", ["Salir", "Quedarse en casa", "Viajar", "Jugar fuera"], 1], ["Es el mejor alumno de la clase.", "¿Quién es el mejor alumno?", ["El profesor", "Él", "Su hermano", "Nadie"], 1], ["No debes fumar en el hospital.", "¿Qué está prohibido?", ["Comer", "Fumar", "Hablar", "Caminar"], 1]], "A2+": [["El puente fue construido en 1998.", "¿Cuándo fue construido el puente?", ["1989", "1998", "2008", "2018"], 1], ["Me preguntó dónde vivía.", "¿Qué preguntó?", ["Mi nombre", "Dónde vivía", "Mi edad", "La hora"], 1], ["Me interesa la música.", "¿Qué le interesa?", ["El deporte", "La música", "Los coches", "La cocina"], 1], ["El hombre que vive al lado es médico.", "¿Cuál es su profesión?", ["Profesor", "Médico", "Conductor", "Cocinero"], 1], ["Ella aprende inglés desde hace dos años.", "¿Desde hace cuánto?", ["Un año", "Dos años", "Tres años", "Diez años"], 1]], "B1": [["Si fuera rico, viajaría.", "¿Es rico?", ["Sí", "No", "Quizás", "No se sabe"], 1], ["A pesar de estar cansado, terminó el trabajo.", "¿Terminó?", ["No", "Sí", "Mañana", "Nunca"], 1], ["Ella sugirió salir temprano.", "¿Qué sugirió?", ["Quedarse tarde", "Salir temprano", "Cancelar", "Esperar"], 1], ["Apenas llegamos, empezó a llover.", "¿Qué pasó?", ["Salió el sol", "Llovió", "Se fueron", "Comieron"], 1], ["Prefiero que te quedes aquí.", "¿Qué prefiere?", ["Que te vayas", "Que te quedes", "Que llames", "Que esperes"], 1]], "B2": [["Rara vez he oído una voz tan bonita.", "¿Con qué frecuencia?", ["A menudo", "Rara vez", "Nunca", "Cada día"], 1], ["Sin tu ayuda, habríamos fracasado.", "¿Fracasaron?", ["Sí", "No, gracias a la ayuda", "Quizás", "Mañana"], 1], ["Se cree que ella vive en el extranjero.", "¿Dónde vive?", ["En casa", "En el extranjero", "En Argel", "En ninguna parte"], 1], ["A pesar del mal tiempo, el partido continuó.", "¿Se detuvo el partido?", ["Sí", "No", "Aplazado", "Cancelado"], 1], ["Cuanto más practicas, mejor eres.", "¿Qué te mejora?", ["El descanso", "La práctica", "La suerte", "El dinero"], 1]]}}
;
  const PT_PARTS = {"A1": [{"part": 1, "title": "Personal Information", "questions": [["My name _____ Ahmed.", ["am", "is", "are"], 1], ["Where _____ you from?", ["are", "is", "am"], 0], ["Sarah is my friend. _____ is 20 years old.", ["He", "It", "She"], 2], ["I _____ from Algeria.", ["am", "is", "are"], 0], ["What _____ your phone number?", ["am", "is", "are"], 1], ["They _____ students at the university.", ["is", "am", "are"], 2], ["This is Ali. _____ surname is Mohammed.", ["His", "Her", "Their"], 0], ["I live in Algiers. _____ city is beautiful.", ["Your", "My", "His"], 1], ["How old _____ your sister?", ["are", "am", "is"], 2], ["Choose the correct question.", ["What your name is?", "What is your name?", "What are your name?"], 1]]}, {"part": 2, "title": "Family", "questions": [["My mother's mother is my _____.", ["aunt", "grandmother", "sister"], 1], ["My father's brother is my _____.", ["uncle", "cousin", "nephew"], 0], ["Ahmed and I have the same parents. He is my _____.", ["father", "brother", "grandfather"], 1], ["My parents have three children. I have two _____.", ["siblings", "uncles", "grandparents"], 0], ["This is Mary and _____ husband, John.", ["his", "her", "their"], 1], ["My parents _____ very kind.", ["is", "am", "are"], 2], ["My sister _____ two children.", ["have", "has", "having"], 1], ["My uncle's daughter is my _____.", ["cousin", "niece", "grandmother"], 0], ["My father is married to my _____.", ["aunt", "mother", "sister"], 1], ["This is my brother. _____ name is Omar.", ["Her", "His", "Their"], 1]]}, {"part": 3, "title": "Daily Routine", "questions": [["I _____ up at seven o'clock every morning.", ["wake", "wakes", "waking"], 0], ["She _____ breakfast at 8 a.m.", ["have", "has", "having"], 1], ["My father _____ to work by car.", ["go", "going", "goes"], 2], ["We _____ TV in the evening.", ["watch", "watches", "watching"], 0], ["He _____ drink coffee in the morning.", ["don't", "doesn't", "isn't"], 1], ["_____ you go to school every day?", ["Does", "Are", "Do"], 2], ["My sister _____ gets up late. She always wakes up at 6 a.m. every day.", ["always", "never", "sometimes"], 1], ["I brush my teeth _____ I go to bed.", ["after", "before", "because"], 1], ["We have English classes _____ Mondays.", ["in", "at", "on"], 2], ["He goes to bed _____ 10 o'clock.", ["at", "in", "on"], 0], ["Which sentence is correct?", ["She go to school by bus.", "She goes to school by bus.", "She going to school by bus."], 1], ["I usually _____ my homework after school.", ["do", "make", "play"], 0], ["What do you do _____ the morning?", ["at", "on", "in"], 2], ["After lunch, I _____ a short rest.", ["take", "do", "make"], 0], ["Which word means \"not often\"?", ["Always", "Rarely", "Usually"], 1]]}, {"part": 4, "title": "Hobbies and Free Time Activities", "questions": [["I _____ football every weekend.", ["play", "do", "go"], 0], ["My friends _____ swimming in summer.", ["play", "go", "do"], 1], ["She enjoys _____ books in her free time.", ["read", "reads", "reading"], 2], ["I love _____ music.", ["listen", "listening to", "listens to"], 1], ["My brother hates _____ early.", ["getting up", "get up", "gets up"], 0], ["Which activity goes with the verb \"do\"?", ["Football", "Karate", "Swimming"], 1], ["I don't mind _____ the house.", ["clean", "cleans", "cleaning"], 2], ["She likes dancing _____ it makes her happy.", ["because", "but", "or"], 0], ["Which sentence expresses a dislike?", ["I enjoy cooking.", "I prefer reading.", "I can't stand running."], 2], ["My favourite free-time activity is _____ video games.", ["play", "playing", "plays"], 1], ["I _____ going to the cinema than watching TV at home.", ["prefer", "prefers", "preferring"], 0], ["Which activity goes with the verb \"go\"?", ["Chess", "Shopping", "Homework"], 1], ["Ali likes football, _____ he doesn't like basketball.", ["because", "and", "but"], 2]]}, {"part": 5, "title": "House", "questions": [["We cook food in the _____.", ["bedroom", "kitchen", "bathroom"], 1], ["There _____ a sofa in the living room.", ["is", "are", "am"], 0], ["There _____ three bedrooms in my house.", ["is", "am", "are"], 2], ["We sleep in the _____.", ["kitchen", "bedroom", "garden"], 1], ["There isn't _____ television in my bedroom.", ["a", "an", "some"], 0], ["I can see _____ orange chair in the living room.", ["a", "an", "the"], 1], ["The books are _____ the table.", ["on", "between", "under"], 0], ["The cat is _____ the table. You cannot see it because the table is above it.", ["on", "under", "next to"], 1], ["My house has two _____.", ["bathroom", "bathrooms", "bathroomes"], 1], ["This is my bedroom. It is _____ small room.", ["a", "an", "some"], 0], ["There _____ any chairs in the kitchen.", ["isn't", "aren't", "am not"], 1], ["The sofa is _____ the TV and the window.", ["between", "under", "behind"], 0], ["Which item of furniture do we use for sleeping?", ["Wardrobe", "Bed", "Table"], 1], ["My clothes are in the _____.", ["fridge", "wardrobe", "cooker"], 1], ["We wash our hands in the _____.", ["sink", "bed", "sofa"], 0]]}, {"part": 6, "title": "City and Directions", "questions": [["You can borrow books from a _____.", ["library", "hospital", "bakery"], 0], ["If you are ill, you should go to the _____.", ["stadium", "hospital", "restaurant"], 1], ["You can buy bread at the _____.", ["bakery", "bank", "library"], 0], ["The bank is _____ the supermarket. They are on opposite sides of the street.", ["next to", "opposite", "between"], 1], ["Turn _____ at the traffic lights to find the school.", ["left", "straight", "between"], 0], ["Go _____ ahead, then turn right.", ["opposite", "straight", "behind"], 1], ["You can take a bus from the _____.", ["bus station", "cinema", "pharmacy"], 0], ["The school is _____ the mosque and the park.", ["between", "under", "inside"], 0], ["Excuse me, how can I _____ to the post office?", ["get", "getting", "gets"], 0], ["You can buy medicine at a _____.", ["pharmacy", "stadium", "museum"], 0], ["Which place can you visit to watch a film?", ["Cinema", "Hospital", "Bank"], 0], ["The supermarket is _____ the school. They are beside each other.", ["next to", "behind", "opposite"], 0]]}, {"part": 7, "title": "Essential A1 Grammar", "questions": [["I have _____ apple in my bag.", ["a", "an", "the"], 1], ["She has _____ dog and two cats.", ["a", "an", "some"], 0], ["There are five _____ in the classroom.", ["child", "childs", "children"], 2], ["My _____ are very friendly.", ["friend", "friends", "friend's"], 1], ["This is _____ book. It belongs to me.", ["mine", "my", "me"], 1], ["_____ is my brother over there.", ["These", "Those", "That"], 2], ["_____ are my new shoes.", ["This", "These", "That"], 1], ["My sister _____ swim very well.", ["can", "cans", "is"], 0], ["_____ you speak English?", ["Are", "Do", "Can"], 2], ["I _____ cook, but I can make a sandwich.", ["can't", "don't", "am not"], 0], ["My parents _____ a big house.", ["has got", "have got", "got has"], 1], ["_____ she got a brother?", ["Have", "Is", "Has"], 2], ["This is _____ car. It belongs to Ahmed.", ["Ahmed's", "Ahmeds", "Ahmeds'"], 0], ["The opposite of \"expensive\" is _____.", ["cheap", "beautiful", "difficult"], 0], ["My house is _____ than your house.", ["big", "bigger", "biggest"], 1]]}, {"part": 8, "title": "General Vocabulary and Everyday English", "questions": [["I am very _____ because I didn't sleep last night.", ["tired", "hungry", "thirsty"], 0], ["Would you like _____ water?", ["any", "some", "a"], 1], ["There aren't _____ eggs in the fridge.", ["some", "a", "any"], 2], ["My father is a doctor. He _____ in a hospital.", ["works", "work", "working"], 0], ["_____ your brother like football?", ["Do", "Does", "Is"], 1], ["What time _____ you usually get up?", ["do", "does", "are"], 0], ["The weather is very cold today. You should wear a _____.", ["T-shirt", "coat", "swimsuit"], 1], ["My mother is a very _____ person. She always helps others.", ["kind", "lazy", "rude"], 0], ["Please _____ the door. It is cold outside.", ["opens", "opening", "close"], 2], ["I usually have breakfast _____ I go to school.", ["before", "because", "but"], 0]]}], "A2": [{"part": 1, "title": "Food", "questions": [["I usually have _____ for breakfast.", ["eggs and bread", "an eggs and bread", "egg and breads"], 0], ["How _____ milk do you drink every day?", ["many", "much", "few"], 1], ["There aren't _____ apples in the fridge.", ["some", "much", "any"], 2], ["I would like _____ orange juice, please.", ["some", "many", "a"], 0], ["My mother _____ delicious meals every weekend.", ["cook", "cooks", "cooking"], 1], ["We need _____ potatoes to make this dish.", ["a little", "much", "a few"], 2], ["How _____ eggs do we need for the cake?", ["many", "much", "any"], 0], ["I don't eat _____ meat because I am vegetarian.", ["some", "any", "a"], 1], ["A person who doesn't eat meat is called a _____.", ["vegetarian", "waiter", "customer"], 0], ["We usually _____ dinner at around eight o'clock.", ["do", "make", "have"], 2], ["This soup is too _____. I need some water.", ["spicy", "sweet", "fresh"], 0], ["Could I have the _____, please? I am ready to order.", ["receipt", "menu", "kitchen"], 1], ["There is _____ sugar in my tea. It is too sweet.", ["too many", "too much", "too few"], 1], ["I prefer homemade food _____ fast food.", ["than", "from", "to"], 2], ["The waiter brought our food, but he _____ the drinks.", ["didn't bring", "doesn't brought", "didn't brought"], 0]]}, {"part": 2, "title": "Clothes and Weather", "questions": [["It is raining outside. You should take an _____.", ["umbrella", "sunglasses", "swimsuit"], 0], ["She is wearing a beautiful _____ around her neck.", ["gloves", "scarf", "boots"], 1], ["Look at those dark clouds! It _____ rain soon.", ["is going to", "are going to", "going to"], 0], ["My brother usually _____ jeans and a T-shirt.", ["wear", "wears", "wearing"], 1], ["Yesterday, the weather _____ very cold.", ["is", "were", "was"], 2], ["These shoes are _____ than my old ones.", ["more comfortable", "comfortabler", "most comfortable"], 0], ["You should wear a coat because it is _____ outside.", ["boiling", "freezing", "sunny"], 1], ["I bought a new jacket _____ Saturday.", ["in", "at", "on"], 2], ["What _____ you wearing right now?", ["are", "do", "is"], 0], ["My sister _____ a red dress at the party last night.", ["wear", "wore", "wearing"], 1], ["In summer, the weather is usually _____ than in winter.", ["hot", "hottest", "hotter"], 2], ["This shirt is too small. I need a _____ size.", ["larger", "largest", "large"], 0], ["It is very windy today. The trees _____ from side to side.", ["moves", "are moving", "is moving"], 1], ["I _____ my new shoes because they were uncomfortable.", ["returned", "return", "returning"], 0], ["You wear _____ on your hands when it is cold.", ["socks", "gloves", "trousers"], 1]]}, {"part": 3, "title": "Physical Appearance", "questions": [["My father is tall and has _____ hair.", ["short", "shorts", "shortness"], 0], ["My sister has got long, _____ hair.", ["straight", "straightly", "straighten"], 0], ["The opposite of \"slim\" is _____.", ["thin", "overweight", "tall"], 1], ["My grandfather has no hair. He is _____.", ["bald", "curly", "bearded"], 0], ["She has got beautiful blue _____.", ["ears", "eyes", "noses"], 1], ["My brother is _____ than me. He is 190 cm tall.", ["tall", "taller", "tallest"], 1], ["The woman _____ is wearing a green dress is my aunt.", ["who", "where", "when"], 0], ["He has got a _____ beard and a moustache.", ["short", "shorts", "shortly"], 0], ["My hair is not straight. It is _____.", ["curly", "bald", "slim"], 0], ["Which word describes someone's height?", ["Heavy", "Tall", "Round"], 1], ["My mother has _____ hair than my sister.", ["longer", "longest", "more long"], 0], ["He wears glasses because he cannot _____ clearly.", ["hear", "see", "smell"], 1], ["My cousin is of medium height. He is neither tall _____ short.", ["or", "but", "nor"], 2], ["She has got a round face and a small _____.", ["nose", "hair", "height"], 0], ["Which sentence is correct?", ["She has got long black hair.", "She has got black long hairs.", "She got long black hairs."], 0]]}, {"part": 4, "title": "Personality Description", "questions": [["My best friend is very _____. She always helps people.", ["selfish", "generous", "rude"], 1], ["Ahmed never tells lies. He is _____.", ["honest", "lazy", "impatient"], 0], ["My little brother gets angry very quickly. He is _____.", ["patient", "cheerful", "bad-tempered"], 2], ["Sarah always smiles and makes people laugh. She is _____.", ["cheerful", "shy", "serious"], 0], ["My teacher is very _____. She explains everything carefully and never gets angry when we ask questions.", ["impatient", "patient", "careless"], 1], ["My cousin doesn't like talking to strangers. He is quite _____.", ["outgoing", "shy", "confident"], 1], ["You can trust Omar. He is a very _____ person.", ["reliable", "lazy", "selfish"], 0], ["My sister is _____ than me. She always finishes her homework first.", ["more hardworking", "most hardworking", "hardworkingest"], 0], ["He never shares his things with anyone. He is _____.", ["generous", "selfish", "friendly"], 1], ["I enjoy spending time with my neighbour because he is very _____.", ["friendly", "unfriendly", "dishonest"], 0], ["My father is a _____ person. He doesn't talk much and always thinks carefully.", ["talkative", "quiet", "noisy"], 1], ["Unlike his brother, Ali is very _____. He loves meeting new people.", ["outgoing", "shy", "nervous"], 0], ["Don't be so _____! We have plenty of time to finish the work.", ["impatient", "patient", "polite"], 0], ["Which adjective describes someone who works hard?", ["Lazy", "Hardworking", "Careless"], 1], ["My sister is very _____. She always says \"please\" and \"thank you\".", ["polite", "rude", "selfish"], 0]]}, {"part": 5, "title": "Past Holidays and Events", "questions": [["Last summer, we _____ to Tunisia for our holiday.", ["go", "went", "gone"], 1], ["I _____ my grandparents last weekend.", ["visit", "visiting", "visited"], 2], ["Where _____ you spend your last holiday?", ["did", "do", "were"], 0], ["She _____ at home yesterday. She went to the beach.", ["wasn't", "weren't", "didn't"], 0], ["We _____ a lot of beautiful pictures during our trip.", ["take", "took", "taken"], 1], ["They didn't _____ the museum because it was closed.", ["visited", "visiting", "visit"], 2], ["My family _____ in a hotel near the beach last summer.", ["stayed", "stay", "staying"], 0], ["I was very tired _____ I walked for five hours.", ["because", "but", "so"], 0], ["We travelled to the mountains _____ car.", ["on", "by", "at"], 1], ["The weather was terrible, _____ we enjoyed our holiday.", ["because", "but", "so"], 1], ["My parents _____ dinner at a traditional restaurant last night.", ["had", "have", "having"], 0], ["I _____ my wallet while I was on holiday.", ["lose", "losing", "lost"], 2], ["We arrived _____ the airport early in the morning.", ["at", "on", "in"], 0], ["Last year, my friends _____ a wonderful birthday party for me.", ["organise", "organised", "organising"], 1], ["_____ you enjoy your trip to Algiers?", ["Did", "Do", "Were"], 0], ["The hotel was _____ than we expected.", ["cheap", "cheaper", "cheapest"], 1], ["We visited several historical _____ during our trip.", ["landmarks", "recipes", "ingredients"], 0], ["My family went camping, and we _____ a tent near the river.", ["put up", "put on", "put away"], 0], ["I didn't buy any souvenirs because I _____ enough money.", ["don't have", "didn't have", "wasn't have"], 1], ["The concert _____ at 8 p.m. and finished at 10 p.m.", ["began", "begin", "beginning"], 0]]}, {"part": 6, "title": "Future Plans", "questions": [["I _____ visit my grandparents next weekend. I have already planned it.", ["am going to", "went to", "was going to"], 0], ["She _____ study medicine at university next year.", ["going to", "is going to", "are going to"], 1], ["We _____ meeting our friends tomorrow evening.", ["is", "am", "are"], 2], ["I have bought a ticket. I _____ travel to London next Monday.", ["am going to", "went to", "was"], 0], ["What _____ you going to do after graduation?", ["is", "are", "do"], 1], ["My brother _____ going to buy a new laptop.", ["aren't", "don't", "isn't"], 2], ["They _____ visit their cousins next Friday. They have already booked their tickets.", ["are going to", "is going to", "going to"], 0], ["I think it _____ rain tomorrow.", ["is", "will", "was"], 1], ["We are _____ to have a family dinner this weekend.", ["go", "going", "goes"], 1], ["My parents have decided to _____ a new house next year.", ["buying", "bought", "buy"], 2], ["What time _____ you meeting your classmates tomorrow?", ["are", "do", "is"], 0], ["She has saved enough money. She _____ buy a new phone.", ["is going to", "are going to", "going"], 0], ["I haven't decided what to do this weekend. Maybe I _____ stay at home.", ["am", "will", "was"], 1], ["We _____ having a meeting with our teacher on Thursday.", ["are", "is", "do"], 0], ["My sister wants to become a doctor. She _____ study hard.", ["have to", "has to", "having to"], 1], ["I am going to travel _____ July.", ["at", "on", "in"], 2], ["They are planning _____ a new business together.", ["start", "starting", "to start"], 2], ["Don't worry! I _____ help you with your homework.", ["will", "am", "was"], 0], ["We _____ going to spend our holiday abroad this year.", ["isn't", "aren't", "doesn't"], 1], ["She is meeting her friends _____ Saturday afternoon.", ["in", "at", "on"], 2]]}]};
  let ptTimer = null;
  function ptStopTimer(){ if(ptTimer){ clearInterval(ptTimer); ptTimer=null; } }
  function ptNorm(s){ return String(s||'').toLowerCase().trim().replace(/\s+/g,' ').replace(/[.!?]+$/,''); }
  function ptSegments(){
    return '<div class="oc-pt-levels">' + PT_SEQ.map((l,i)=>{
      const cls = i<ptState.levelIdx ? 'done' : (i===ptState.levelIdx ? 'current' : '');
      const icon = i<ptState.levelIdx ? '<i class="fa-solid fa-check"></i>' : l;
      return '<span class="oc-pt-level-seg '+cls+'"><b>'+icon+'</b><small>'+l+'</small></span>';
    }).join('<span class="oc-pt-level-link"></span>') + '</div>';
  }
  function startPlacementTest(lang){
    ptState={lang,levelIdx:0,qIdx:0,correct:0,totalCorrect:0,totalAsked:0,retries:{},passed:[],scores:{},startedAt:Date.now()};
    ptGuardOnFn();
    renderLevelIntro(false);
  }
  function renderLevelIntro(isRetry){
    ptStopTimer();
    const body=$('#test-body'); if(!body) return;
    const lvl=PT_SEQ[ptState.levelIdx];
    const L={ar:['اجتياز مستوى','10 أسئلة كتابة · تحتاج 8 إجابات صحيحة أو أكثر للاجتياز · 40 ثانية لكل سؤال','ابدأ','محاولة ثانية أخيرة لهذا المستوى'],
      en:['Pass level','10 writing questions · 8 or more correct to pass · 40 seconds per question','Start','One last retry for this level'],
      fr:['Valider le niveau','10 questions écrites · 8 bonnes réponses ou plus · 40 secondes par question','Commencer','Dernier essai pour ce niveau']}[currentLang];
    body.innerHTML=ptSegments()+
      '<div class="oc-pt-level-hero"><div class="oc-pt-level-badge">'+lvl+'</div>'+
      '<h3>'+L[0]+' '+lvl+'</h3><p>'+(isRetry?L[3]:L[1])+'</p>'+
      '<button type="button" class="ep-btn-primary oc-btn-primary" id="pt-level-start">'+L[2]+' '+lvl+'</button></div>';
    $('#pt-level-start').addEventListener('click',()=>{ ptState.qIdx=0; ptState.correct=0; ptState.questions=ptBuildQuestions(); renderWriteQuestion(); });
  }

  function ptBuildQuestions(){
    const lvl=PT_SEQ[ptState.levelIdx];
    if(ptState.lang==='english' && PT_PARTS[lvl]){
      const parts=PT_PARTS[lvl];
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
  function renderWriteQuestion(){
    const body=$('#test-body'); if(!body) return;
    const lvl=PT_SEQ[ptState.levelIdx];
    const q=ptState.questions[ptState.qIdx];
    ptState.selected=-1;
    const pct=Math.round((ptState.qIdx/ptState.questions.length)*100);
    const typeLabel=q.type==='reading'
      ? '<i class="fa-solid fa-newspaper"></i> '+({ar:'قراءة',en:'Reading',fr:'Lecture'}[currentLang])
      : '<i class="fa-solid fa-pen"></i> '+({ar:'كتابة',en:'Writing',fr:'Écriture'}[currentLang]);
    body.innerHTML=ptSegments()+
      '<div class="oc-pt-progress-head"><span>'+lvl+' · '+(ptState.qIdx+1)+' / '+ptState.questions.length+(q.part?' · '+q.part:'')+' · '+typeLabel+'</span>'+
      '<span class="oc-pt-timer" id="pt-timer"><i class="fa-regular fa-clock"></i> 40</span></div>'+
      '<div class="oc-pt-progress"><span style="width:'+pct+'%"></span></div>'+
      (q.passage?'<div class="oc-pt-passage" dir="ltr">'+q.passage+'</div>':'')+
      '<p class="oc-pt-prompt" dir="ltr">'+q.prompt+'</p>'+
      '<div class="oc-pt-options" role="radiogroup">'+
        q.options.map((opt,i)=>'<button type="button" class="oc-pt-option" role="radio" aria-checked="false" data-pt-opt="'+i+'" dir="ltr">'+
          '<span class="oc-pt-opt-letter">'+'ABCD'[i]+'</span><span>'+opt+'</span></button>').join('')+
      '</div>'+
      '<div class="oc-pt-actions"><button type="button" class="ep-btn-primary oc-btn-primary" id="pt-next" disabled><span>'+t('oc_pt_next')+'</span></button></div>';
    $$('[data-pt-opt]',body).forEach(btn=>btn.addEventListener('click',()=>{
      ptState.selected=parseInt(btn.dataset.ptOpt,10);
      $$('[data-pt-opt]',body).forEach(b=>{ b.classList.toggle('selected',b===btn); b.setAttribute('aria-checked',b===btn?'true':'false'); });
      const n=$('#pt-next'); if(n) n.disabled=false;
    }));
    let left=40;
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
      '<h3>'+L[0]+' '+lvl+' 🎉</h3><p>'+ptState.scores[lvl]+' / '+ptState.questions.length+'</p>'+
      '<button type="button" class="ep-btn-primary oc-btn-primary" id="pt-level-next">'+L[1]+': '+PT_SEQ[ptState.levelIdx]+'</button></div>';
    $('#pt-level-next').addEventListener('click',()=>renderLevelIntro(false));
  }
  function renderLevelFailed(lvl,canRetry){
    const body=$('#test-body'); if(!body) return;
    const L={ar:['لم تجتز مستوى','تحتاج 8 إجابات صحيحة أو أكثر','حاول مرة أخرى','إنهاء وعرض نتيجتي'],
      en:['You did not pass','You need 8 or more correct answers','Try once more','Finish and see my result'],
      fr:['Niveau non validé','Il faut 8 bonnes réponses ou plus','Réessayer une fois','Terminer et voir mon résultat']}[currentLang];
    body.innerHTML=ptSegments()+
      '<div class="oc-pt-level-hero"><div class="oc-pt-level-badge fail"><i class="fa-solid fa-xmark"></i></div>'+
      '<h3>'+L[0]+' '+lvl+'</h3><p>'+ptState.correct+' / '+ptState.questions.length+' · '+L[1]+'</p>'+
      (canRetry?'<button type="button" class="ep-btn-primary oc-btn-primary" id="pt-level-retry">'+L[2]+'</button>':'')+
      '<button type="button" class="oc-pt-retake" id="pt-level-finish">'+L[3]+'</button></div>';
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
    leadUpsert('اجتاز الاختبار',{langType:{english:'English',french:'French',spanish:'Spanish'}[result.lang]||result.lang,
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
    const desc = t('oc_pt_level_' + result.level.toLowerCase().replace('+','')) || '';
    body.innerHTML =
      '<div class="oc-pt-result">' +
        '<span class="oc-pt-result-eyebrow">' + t('oc_pt_your_level') + ' · ' + ptLangName(result.lang) + '</span>' +
        '<div class="oc-pt-result-level">' + result.level + '</div>' +
        '<p>' + desc + '</p>' +
        '<div class="oc-pt-scale">' + ['A1','A2','A1+','A2+','B1','B2'].map(l =>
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
      const lv=$('#f-level'); if(lv) lv.value=['A1','A2','A1+','A2+','B1','B2'].includes(result.level)?result.level:'B2';
    });
  }

  function initPlacementTest() {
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
