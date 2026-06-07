const STORAGE_KEY = "ihsanAdminData";
const MESSAGE_KEY = "ihsanMessages";
const CLICK_LOG_KEY = "ihsanClickEvents";

const LANGS = [
  { code: "tr", label: "Türkçe" },
  { code: "ar", label: "العربية" },
  { code: "en", label: "English" },
];

const STATUS_OPTIONS = ["Yayında", "Taslak", "Arşiv"];
const DONATION_STATUS_OPTIONS = ["Onaylandı", "Beklemede", "Reddedildi"];
const VIDEO_SOURCE_OPTIONS = [
  { value: "youtube", label: "YouTube" },
  { value: "mp4", label: "MP4 / Dosya" },
];
const CATEGORY_OPTIONS = [
  { value: "relief", label: "Acil Yardım" },
  { value: "food", label: "Gıda, Su ve Sağlık" },
  { value: "seasonal", label: "Mevsimsel" },
  { value: "education", label: "Eğitim" },
  { value: "health", label: "Sağlık" },
];

// İçerik türü -> data dizisi eşlemesi
const LIST_BY_TYPE = {
  project: "projects",
  campaign: "campaigns",
  donation: "donations",
  video: "videos",
  hero: "heroSlides",
  faq: "faqs",
  stat: "stats",
};

const viewLabels = {
  overview: "Genel Bakış",
  projects: "Projeler",
  campaigns: "Kampanyalar",
  videos: "Videolar",
  slides: "Ana Sayfa Slaytları",
  faq: "Sıkça Sorulan Sorular",
  stats: "İstatistikler",
  donations: "Bağışlar",
  messages: "Mesajlar",
  clicks: "Tıklama Çıktıları",
  settings: "Ayarlar & İletişim",
};

const AUTH_KEY = "ihsanAdminAuth";
const DEFAULT_PASSWORD = "ihsan2026";

let activeView = "overview";
let editing = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function createId(prefix) {
  const id = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  return `${prefix}-${id}`;
}

function createSeedData() {
  return {
    settings: {
      orgName: "İhsan Köprüsü Derneği",
      phone: "+90 551 360 69 67",
      phone2: "+90 212 823 58 23",
      whatsapp: "+90 551 360 69 67",
      email: "info@ihsankoprusu.org",
      website: "ihsankoprusu.org.tr",
      address: "İstanbul, Türkiye",
      social: {
        facebook: "https://www.facebook.com/share/1XWmwif2bC/?mibextid=wwXIfr",
        instagramTr: "https://www.instagram.com/ihsan_koprusu_dernegi",
        instagramEn: "https://www.instagram.com/ihsan.bridge.association",
        youtube: "https://www.youtube.com/@IhsanK%C3%B6pr%C3%BCs%C3%BCDerne%C4%9Fi",
        tiktok: "",
      },
      bankAccounts: [
        { label: "Ziraat Bankası - TRY", iban: "TR12 0001 0027 9598 2323 9950 01" },
        { label: "Ziraat Bankası - USD", iban: "TR82 0001 0027 9598 2323 9950 02" },
        { label: "Ziraat Katılım - USD", iban: "TR57 0020 9000 0231 4076 0000 02" },
      ],
    },
    projects: [
      {
        id: "project-food-parcels",
        category: "relief",
        status: "Yayında",
        goal: 800000,
        raised: 312000,
        image: "assets/project-food-box.png",
        video: "",
        mediaType: "image",
        i18n: {
          tr: {
            title: "Gıda Kolileri",
            description: "Yerinden edilmiş ailelere temel ihtiyaçları karşılayan kapsamlı gıda kolileri ulaştırıyoruz.",
          },
          ar: {
            title: "طرود غذائية",
            description: "نوصل طرودا غذائية متكاملة للعائلات النازحة والمتضررة لتلبية الاحتياجات اليومية الأساسية.",
          },
          en: {
            title: "Food Parcels",
            description: "We deliver comprehensive food parcels that cover essential daily needs for displaced families.",
          },
        },
      },
      {
        id: "project-hot-meals",
        category: "food",
        status: "Yayında",
        goal: 650000,
        raised: 284500,
        image: "assets/project-hot-meal.png",
        video: "",
        mediaType: "image",
        i18n: {
          tr: {
            title: "Sıcak Yemek",
            description: "Kamplarda ve barınma alanlarında her gün sıcak yemek hazırlayıp dağıtıyoruz.",
          },
          ar: {
            title: "وجبات ساخنة",
            description: "نعد ونوزع وجبات ساخنة يوميا في مراكز الإيواء والمخيمات لحفظ كرامة الأسر.",
          },
          en: {
            title: "Hot Meals",
            description: "We prepare and distribute hot meals every day in shelters and camps.",
          },
        },
      },
      {
        id: "project-clean-water",
        category: "food",
        status: "Yayında",
        goal: 520000,
        raised: 198000,
        image: "assets/project-water-child.png",
        video: "",
        mediaType: "image",
        i18n: {
          tr: {
            title: "Temiz Su Desteği",
            description: "Su krizinin etkisini azaltmak için ailelere ve kamplara temiz içme suyu ulaştırıyoruz.",
          },
          ar: {
            title: "سقيا الماء",
            description: "نؤمن مياها صالحة للشرب للعائلات والمخيمات للتخفيف من أثر أزمة المياه.",
          },
          en: {
            title: "Clean Water Support",
            description: "We deliver clean drinking water to families and camps affected by the water crisis.",
          },
        },
      },
    ],
    campaigns: [
      {
        id: "campaign-qurbani-2026",
        category: "seasonal",
        status: "Yayında",
        goal: 1500000,
        raised: 784000,
        image: "assets/hero-qurbani.png",
        video: "",
        mediaType: "image",
        i18n: {
          tr: {
            title: "Gazze Kurban Kampanyası 2026",
            description: "Kurban paylarını Gazze'deki ihtiyaç sahibi ailelere ulaştırmak için yürütülen sezonluk kampanya.",
          },
          ar: {
            title: "حملة أضاحي غزة 2026",
            description: "حملة موسمية لإيصال لحوم الأضاحي إلى العائلات المحتاجة في غزة.",
          },
          en: {
            title: "Gaza Qurbani Campaign 2026",
            description: "A seasonal campaign delivering qurbani shares to families in need across Gaza.",
          },
        },
      },
      {
        id: "campaign-children",
        category: "health",
        status: "Taslak",
        goal: 430000,
        raised: 92000,
        image: "assets/kids-program.png",
        video: "",
        mediaType: "image",
        i18n: {
          tr: {
            title: "Çocuk Destek Programı",
            description: "Çocukların gıda, psikososyal destek ve eğitim ihtiyaçlarını kapsayan çok yönlü destek.",
          },
          ar: {
            title: "برنامج دعم الأطفال",
            description: "دعم غذائي ونفسي وتعليمي للأطفال في ظروف النزوح.",
          },
          en: {
            title: "Children Support Program",
            description: "Integrated food, psychosocial, and education support for children in displacement.",
          },
        },
      },
    ],
    donations: [
      {
        id: "donation-001",
        donor: "Ahmed K.",
        project: "Gazze Kurban Kampanyası 2026",
        amount: 9800,
        method: "Banka",
        status: "Onaylandı",
        date: "2026-05-18",
      },
      {
        id: "donation-002",
        donor: "Fatma Y.",
        project: "Sıcak Yemek",
        amount: 2500,
        method: "EFT",
        status: "Beklemede",
        date: "2026-05-17",
      },
      {
        id: "donation-003",
        donor: "Anonim",
        project: "Gıda Kolileri",
        amount: 1250,
        method: "Nakit",
        status: "Onaylandı",
        date: "2026-05-16",
      },
    ],
    videos: [
      {
        id: "video-hot-meal",
        source: "youtube",
        url: "https://www.youtube.com/watch?v=jMlb8oldq6g",
        youtubeId: "jMlb8oldq6g",
        thumbnail: "assets/video-hot-meal.png",
        status: "Yayında",
        i18n: {
          tr: { title: "Her gün sıcak bir öğün", description: "Gazze'de her gün sıcak yemek dağıtımımız sürüyor." },
          ar: { title: "وجبة ساخنة كل يوم", description: "توزيع وجبات ساخنة يوميا في غزة مستمر." },
          en: { title: "A hot meal every day", description: "Daily hot meal distribution in Gaza continues." },
        },
      },
      {
        id: "video-package",
        source: "youtube",
        url: "https://www.youtube.com/watch?v=8B3QLPtaR40",
        youtubeId: "8B3QLPtaR40",
        thumbnail: "assets/video-package.png",
        status: "Yayında",
        i18n: {
          tr: { title: "Sebze ve meyve dağıtımı", description: "Gazze'deki ailelere taze sebze ve meyve yardımı." },
          ar: { title: "توزيع الخضار والفواكه", description: "مساعدات الخضار والفواكه الطازجة للعائلات في غزة." },
          en: { title: "Vegetable and fruit aid", description: "Fresh produce support for families in Gaza." },
        },
      },
      {
        id: "video-milk",
        source: "youtube",
        url: "https://www.youtube.com/watch?v=XY-8O8eK2Lw",
        youtubeId: "XY-8O8eK2Lw",
        thumbnail: "assets/video-water.png",
        status: "Yayında",
        i18n: {
          tr: { title: "Bebeklere süt ulaştırdık", description: "Bağışlarınızla Kuzey Gazze'de bebeklere süt ulaştırdık." },
          ar: { title: "حليب يصل لأطفال شمال غزة", description: "بفضل تبرعاتكم أوصلنا الحليب لأطفال شمال غزة." },
          en: { title: "Milk for babies in North Gaza", description: "Thanks to your donations, we delivered milk to babies." },
        },
      },
      {
        id: "video-bayram",
        source: "youtube",
        url: "https://www.youtube.com/watch?v=yjnWTZ-WJ0k",
        youtubeId: "yjnWTZ-WJ0k",
        thumbnail: "assets/video-bayram.png",
        status: "Yayında",
        i18n: {
          tr: { title: "Ramazan ve Bayram", description: "Ramazan ve bayram döneminde Gazze'deki çalışmalarımız." },
          ar: { title: "رمضان والعيد", description: "أنشطتنا في غزة خلال شهر رمضان والعيد." },
          en: { title: "Ramadan and Eid", description: "Our work in Gaza during Ramadan and Eid." },
        },
      },
      {
        id: "video-tent",
        source: "youtube",
        url: "https://www.youtube.com/watch?v=zzWcogevmj4",
        youtubeId: "zzWcogevmj4",
        thumbnail: "",
        status: "Yayında",
        i18n: {
          tr: { title: "Bir çadır, bir ailenin tek sığınağı", description: "Gazze'de bir çadırın bir aile için anlamı." },
          ar: { title: "خيمة، الملجأ الوحيد لعائلة", description: "ماذا تعني خيمة واحدة لعائلة في غزة." },
          en: { title: "A tent, a family's only shelter", description: "What a single tent means for a family in Gaza." },
        },
      },
      {
        id: "video-200tl",
        source: "youtube",
        url: "https://www.youtube.com/watch?v=BZvy4HYCQ6g",
        youtubeId: "BZvy4HYCQ6g",
        thumbnail: "",
        status: "Yayında",
        i18n: {
          tr: { title: "Gazze'de 200 TL ile ne yapılır?", description: "Küçük bir bağışın Gazze'deki büyük etkisi." },
          ar: { title: "ماذا تفعل 200 ليرة في غزة؟", description: "الأثر الكبير لتبرع صغير في غزة." },
          en: { title: "What can 200₺ do in Gaza?", description: "The big impact of a small donation in Gaza." },
        },
      },
    ],
    heroSlides: [
      {
        id: "slide-qurbani",
        image: "assets/hero-qurbani.png",
        status: "Yayında",
        i18n: {
          tr: { kicker: "Gazze Kurban Kampanyası 2026", title: "Kurbanınız Gazze için umut olsun" },
          ar: { kicker: "حملة أضاحي غزة 2026", title: "اجعل قربانك أملا لغزة" },
          en: { kicker: "Gaza Qurbani Campaign 2026", title: "Let your Qurbani be hope for Gaza" },
        },
      },
      {
        id: "slide-relief",
        image: "assets/about-relief.png",
        status: "Yayında",
        i18n: {
          tr: { kicker: "Acil müdahale", title: "Gıda kolileri ihtiyaç sahibi ailelere ulaşıyor" },
          ar: { kicker: "استجابة عاجلة", title: "طرود غذائية تصل إلى العائلات المحتاجة" },
          en: { kicker: "Emergency response", title: "Food parcels reaching families in need" },
        },
      },
      {
        id: "slide-hot-meal",
        image: "assets/project-hot-meal.png",
        status: "Yayında",
        i18n: {
          tr: { kicker: "Günlük proje", title: "Sıcak yemekler ihtiyacı karşılar, onuru korur" },
          ar: { kicker: "مشروع يومي", title: "وجبات ساخنة تحفظ الكرامة وتسد الحاجة" },
          en: { kicker: "Daily project", title: "Hot meals that preserve dignity and meet urgent needs" },
        },
      },
    ],
    faqs: [
      {
        id: "faq-how-donate",
        status: "Yayında",
        i18n: {
          tr: { question: "Nasıl bağış yapabilirim?", answer: "Bağış penceresinden proje ve tutar seçebilir ya da resmi banka hesaplarına doğrudan havale yapabilirsiniz." },
          ar: { question: "كيف يمكنني التبرع؟", answer: "يمكنك اختيار المشروع والمبلغ من نافذة التبرع، أو التحويل مباشرة إلى الحسابات البنكية الرسمية." },
          en: { question: "How can I donate?", answer: "You can choose the project and amount in the donation window, or transfer directly to the official bank accounts." },
        },
      },
      {
        id: "faq-banks",
        status: "Yayında",
        i18n: {
          tr: { question: "Hangi bankalardan bağış yapabiliriz?", answer: "TRY ve USD için Ziraat Bankası, USD için Ziraat Katılım hesaplarını kullanabilirsiniz. Havale açıklamasına proje adını yazmanız yeterlidir." },
          ar: { question: "من أي البنوك يمكننا التبرع؟", answer: "Ziraat Bankası لحسابات TRY و USD، و Ziraat Katılım لحساب USD، مع توضيح المشروع في وصف الحوالة." },
          en: { question: "Which banks can we donate through?", answer: "You can use Ziraat Bankası for TRY and USD, and Ziraat Katılım for USD. Please include the project name in the transfer note." },
        },
      },
      {
        id: "faq-join",
        status: "Yayında",
        i18n: {
          tr: { question: "Size nasıl katılabilirim?", answer: "E-posta veya telefonla bize ulaşın; ekibimiz sizi uygun gönüllülük ve iş birliği fırsatlarına yönlendirecektir." },
          ar: { question: "كيف يمكنني الانضمام لديكم؟", answer: "تواصل معنا عبر البريد أو الهاتف، وسيقوم الفريق بإرشادك إلى فرص التطوع والشراكة المناسبة." },
          en: { question: "How can I join you?", answer: "Contact us by email or phone, and our team will guide you to suitable volunteering and partnership opportunities." },
        },
      },
      {
        id: "faq-selection",
        status: "Yayında",
        i18n: {
          tr: { question: "İhtiyaç sahipleri nasıl belirleniyor?", answer: "Seçim; saha ekipleri, yerel ortaklar ve açık ihtiyaç kriterlerine dayanır. Veriler düzenli olarak gözden geçirilir." },
          ar: { question: "كيف يتم تحديد واختيار المحتاجين؟", answer: "يعتمد الاختيار على فرق ميدانية وشركاء محليين ومعايير حاجة واضحة، مع مراجعة دورية للبيانات." },
          en: { question: "How are beneficiaries identified and selected?", answer: "Selection is based on field teams, local partners, and clear need criteria, with regular data review." },
        },
      },
      {
        id: "faq-delivery",
        status: "Yayında",
        i18n: {
          tr: { question: "Bağışın doğru kişilere ulaştığını nasıl garanti ediyoruz?", answer: "Uygulama aşamalarını fotoğraf ve raporlarla belgeliyor, yardım hak sahiplerine ulaşana kadar dağıtımı takip ediyoruz." },
          ar: { question: "كيف نضمن وصول التبرع لمستحقيه؟", answer: "نوثق مراحل التنفيذ بالصور والتقارير، ونتابع التوزيع حتى وصول المساعدة إلى المستفيدين." },
          en: { question: "How do we ensure donations reach those who deserve them?", answer: "We document implementation with photos and reports, and follow distribution until aid reaches beneficiaries." },
        },
      },
      {
        id: "faq-audit",
        status: "Yayında",
        i18n: {
          tr: { question: "Yardım sürecinde ve sonrasında denetim var mı?", answer: "Evet. Her kampanya için mali ve saha takibi yapılır; raporlar ve dağıtım kayıtları arşivlenir." },
          ar: { question: "هل هناك تدقيق أثناء وبعد عملية المساعدة؟", answer: "نعم، تتم متابعة مالية وميدانية لكل حملة، مع أرشفة التقارير وسجلات التوزيع." },
          en: { question: "Is there auditing during and after aid delivery?", answer: "Yes. Each campaign is monitored financially and in the field, with reports and distribution records archived." },
        },
      },
    ],
    stats: [
      {
        id: "stat-response",
        value: "85",
        prefix: "",
        suffix: "%",
        i18n: {
          tr: { label: "Acil müdahale oranı" },
          ar: { label: "معدل الاستجابة الطارئة" },
          en: { label: "Emergency response rate" },
        },
      },
      {
        id: "stat-campaigns",
        value: "450",
        prefix: "+",
        suffix: "",
        i18n: {
          tr: { label: "Tamamlanan yardım kampanyası" },
          ar: { label: "حملة إغاثية منجزة" },
          en: { label: "Completed relief campaigns" },
        },
      },
      {
        id: "stat-beneficiaries",
        value: "1.2",
        prefix: "",
        suffix: "M",
        i18n: {
          tr: { label: "Doğrudan faydalanıcı" },
          ar: { label: "مستفيد مباشر" },
          en: { label: "Direct beneficiaries" },
        },
      },
    ],
  };
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[char];
  });
}

function toNumber(value) {
  const clean = String(value ?? "").replace(/\s/g, "").replace(",", ".");
  const number = Number.parseFloat(clean);
  return Number.isFinite(number) ? number : 0;
}

function formatCurrency(value) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(toNumber(value));
}

function formatDate(value, withTime = false) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: withTime ? "short" : undefined,
  }).format(date);
}

function getLangText(record, field, lang = "tr") {
  return record?.i18n?.[lang]?.[field] || record?.i18n?.tr?.[field] || record?.[field] || "";
}

function emptyI18n() {
  return LANGS.reduce((acc, lang) => {
    acc[lang.code] = { title: "", description: "" };
    return acc;
  }, {});
}

function normalizeContentRecord(record = {}, type = "content", index = 0) {
  const i18n = emptyI18n();
  const sourceI18n = record.i18n || {};
  const fallbackTitle = record.title || sourceI18n.tr?.title || sourceI18n.ar?.title || sourceI18n.en?.title || "";
  const fallbackDescription =
    record.description || sourceI18n.tr?.description || sourceI18n.ar?.description || sourceI18n.en?.description || "";

  LANGS.forEach((lang) => {
    i18n[lang.code] = {
      title: sourceI18n[lang.code]?.title || (lang.code === "tr" ? fallbackTitle : "") || fallbackTitle,
      description:
        sourceI18n[lang.code]?.description || (lang.code === "tr" ? fallbackDescription : "") || fallbackDescription,
    };
  });

  return {
    ...record,
    id: record.id || createId(`${type}-${index}`),
    title: i18n.tr.title,
    description: i18n.tr.description,
    category: record.category || "relief",
    status: record.status || "Taslak",
    goal: toNumber(record.goal),
    raised: toNumber(record.raised),
    image: record.image || "",
    video: record.video || "",
    mediaType: record.mediaType || (record.video ? "video" : "image"),
    i18n,
  };
}

function normalizeDonation(record = {}, index = 0) {
  return {
    id: record.id || createId(`donation-${index}`),
    donor: record.donor || "Anonim",
    project: record.project || "",
    amount: toNumber(record.amount),
    method: record.method || "Banka",
    status: record.status || "Beklemede",
    date: record.date || new Date().toISOString().slice(0, 10),
  };
}

function adminYoutubeId(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  if (/^[\w-]{11}$/.test(text)) return text;
  const match = text.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/v\/)([\w-]{11})/);
  return match ? match[1] : "";
}

function normalizeLangFields(source = {}, fields) {
  const i18n = {};
  LANGS.forEach((lang) => {
    i18n[lang.code] = {};
    fields.forEach((field) => {
      i18n[lang.code][field] =
        source.i18n?.[lang.code]?.[field] ||
        source.i18n?.tr?.[field] ||
        source.i18n?.ar?.[field] ||
        source.i18n?.en?.[field] ||
        source[field] ||
        "";
    });
  });
  return i18n;
}

function normalizeVideo(record = {}, index = 0) {
  const source = String(record.source || "youtube").toLowerCase() === "mp4" ? "mp4" : "youtube";
  const url = String(record.url || record.video || "").trim();
  const i18n = normalizeLangFields(record, ["title", "description"]);
  return {
    id: record.id || createId(`video-${index}`),
    source,
    url,
    youtubeId: source === "youtube" ? adminYoutubeId(url || record.youtubeId) : "",
    thumbnail: record.thumbnail || record.image || "",
    status: record.status || "Taslak",
    i18n,
    title: i18n.tr.title,
  };
}

function normalizeHeroSlide(record = {}, index = 0) {
  const i18n = normalizeLangFields(record, ["kicker", "title"]);
  return {
    id: record.id || createId(`slide-${index}`),
    image: String(record.image || "").trim(),
    status: record.status || "Taslak",
    i18n,
    title: i18n.tr.title,
  };
}

function normalizeFaq(record = {}, index = 0) {
  const i18n = normalizeLangFields(record, ["question", "answer"]);
  return {
    id: record.id || createId(`faq-${index}`),
    status: record.status || "Yayında",
    i18n,
    title: i18n.tr.question,
  };
}

function normalizeStat(record = {}, index = 0) {
  const i18n = normalizeLangFields(record, ["label"]);
  return {
    id: record.id || createId(`stat-${index}`),
    value: String(record.value ?? "").trim(),
    prefix: String(record.prefix || ""),
    suffix: String(record.suffix || ""),
    i18n,
    title: i18n.tr.label,
  };
}

function normalizeSettings(source, seedSettings) {
  const s = source && typeof source === "object" ? source : {};
  return {
    ...seedSettings,
    ...s,
    social: { ...seedSettings.social, ...(s.social || {}) },
    bankAccounts: Array.isArray(s.bankAccounts)
      ? s.bankAccounts
          .map((bank) => ({ label: String(bank?.label || "").trim(), iban: String(bank?.iban || "").trim() }))
          .filter((bank) => bank.label || bank.iban)
      : seedSettings.bankAccounts,
  };
}

function normalizeDataShape(source) {
  const seed = createSeedData();
  if (!source || typeof source !== "object") return clone(seed);

  return {
    settings: normalizeSettings(source.settings, seed.settings),
    projects: Array.isArray(source.projects)
      ? source.projects.map((record, index) => normalizeContentRecord(record, "project", index))
      : seed.projects,
    campaigns: Array.isArray(source.campaigns)
      ? source.campaigns.map((record, index) => normalizeContentRecord(record, "campaign", index))
      : seed.campaigns,
    videos: Array.isArray(source.videos)
      ? source.videos.map((record, index) => normalizeVideo(record, index))
      : seed.videos,
    heroSlides: Array.isArray(source.heroSlides)
      ? source.heroSlides.map((record, index) => normalizeHeroSlide(record, index))
      : seed.heroSlides,
    faqs: Array.isArray(source.faqs) ? source.faqs.map((record, index) => normalizeFaq(record, index)) : seed.faqs,
    stats: Array.isArray(source.stats) ? source.stats.map((record, index) => normalizeStat(record, index)) : seed.stats,
    donations: Array.isArray(source.donations)
      ? source.donations.map((record, index) => normalizeDonation(record, index))
      : seed.donations,
  };
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeDataShape(JSON.parse(raw)) : createSeedData();
  } catch {
    return createSeedData();
  }
}

let data = loadData();

function saveData() {
  data = normalizeDataShape(data);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function getMessages() {
  try {
    const messages = JSON.parse(localStorage.getItem(MESSAGE_KEY) || "[]");
    return Array.isArray(messages) ? messages : [];
  } catch {
    return [];
  }
}

function saveMessages(messages) {
  localStorage.setItem(MESSAGE_KEY, JSON.stringify(messages));
}

function getClicks() {
  try {
    const clicks = JSON.parse(localStorage.getItem(CLICK_LOG_KEY) || "[]");
    return Array.isArray(clicks) ? clicks : [];
  } catch {
    return [];
  }
}

function saveClicks(clicks) {
  localStorage.setItem(CLICK_LOG_KEY, JSON.stringify(clicks));
}

function toast(message) {
  const toastElement = $("#toast");
  if (!toastElement) return;
  toastElement.textContent = message;
  toastElement.classList.add("is-visible");
  clearTimeout(toastElement.hideTimer);
  toastElement.hideTimer = setTimeout(() => toastElement.classList.remove("is-visible"), 2200);
}

function setView(view) {
  activeView = view;
  $$(".admin-nav button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === view));
  $$(".admin-view").forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === view));
  $("#viewTitle").textContent = viewLabels[view] || view;
  render();
}

function statusClass(status) {
  const normalized = String(status || "").toLocaleLowerCase("tr-TR");
  if (normalized.includes("taslak") || normalized.includes("bekle")) return "status-pill draft pending";
  if (normalized.includes("arşiv") || normalized.includes("redd")) return "status-pill archived rejected";
  return "status-pill";
}

function progressPercent(record) {
  if (!record.goal) return 0;
  return Math.min(100, Math.round((toNumber(record.raised) / toNumber(record.goal)) * 100));
}

function categoryLabel(value) {
  return CATEGORY_OPTIONS.find((category) => category.value === value)?.label || value || "-";
}

function renderOverview() {
  const messages = getMessages();
  const totalDonations = data.donations.reduce((sum, donation) => sum + toNumber(donation.amount), 0);
  $("#metricDonations").textContent = formatCurrency(totalDonations);
  $("#metricProjects").textContent = data.projects.filter((record) => record.status === "Yayında").length;
  $("#metricCampaigns").textContent = data.campaigns.filter((record) => record.status !== "Arşiv").length;
  $("#metricMessages").textContent = messages.filter((message) => message.status !== "Okundu").length;

  const campaignProgress = $("#campaignProgress");
  campaignProgress.innerHTML = data.campaigns
    .slice(0, 5)
    .map((campaign) => {
      const percent = progressPercent(campaign);
      return `
        <article class="progress-item">
          <div class="progress-top">
            <strong>${escapeHTML(getLangText(campaign, "title"))}</strong>
            <span>${percent}%</span>
          </div>
          <div class="progress-bar"><span style="width:${percent}%"></span></div>
          <p>${formatCurrency(campaign.raised)} / ${formatCurrency(campaign.goal)}</p>
        </article>
      `;
    })
    .join("");

  const recentDonations = $("#recentDonations");
  recentDonations.innerHTML =
    data.donations
      .slice()
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 6)
      .map(
        (donation) => `
          <article class="compact-item">
            <div><strong>${escapeHTML(donation.donor)}</strong><br /><span>${escapeHTML(donation.project)}</span></div>
            <b>${formatCurrency(donation.amount)}</b>
          </article>
        `,
      )
      .join("") || `<p class="muted-note">Henüz bağış kaydı yok.</p>`;
}

function recordSearchText(record) {
  return [
    record.category,
    record.status,
    record.goal,
    record.raised,
    record.image,
    record.video,
    ...LANGS.flatMap((lang) => [record.i18n?.[lang.code]?.title, record.i18n?.[lang.code]?.description]),
  ]
    .join(" ")
    .toLocaleLowerCase("tr-TR");
}

function renderProjects() {
  const query = ($("#projectSearch")?.value || "").toLocaleLowerCase("tr-TR");
  const status = $("#projectStatusFilter")?.value || "all";
  const rows = data.projects.filter((project) => {
    const matchesStatus = status === "all" || project.status === status;
    const matchesQuery = !query || recordSearchText(project).includes(query);
    return matchesStatus && matchesQuery;
  });

  $("#projectsTable").innerHTML =
    rows
      .map(
        (project) => `
          <tr>
            <td>
              <strong>${escapeHTML(getLangText(project, "title"))}</strong>
              <small>${escapeHTML(getLangText(project, "description")).slice(0, 96)}</small>
            </td>
            <td>${escapeHTML(categoryLabel(project.category))}</td>
            <td><span class="${statusClass(project.status)}">${escapeHTML(project.status)}</span></td>
            <td>${formatCurrency(project.goal)}</td>
            <td>${formatCurrency(project.raised)}</td>
            <td>
              <div class="row-actions">
                <button type="button" data-edit="project" data-id="${escapeHTML(project.id)}">Düzenle</button>
                <button type="button" data-delete="project" data-id="${escapeHTML(project.id)}">Sil</button>
              </div>
            </td>
          </tr>
        `,
      )
      .join("") || `<tr><td colspan="6">Kayıt bulunamadı.</td></tr>`;
}

function renderCampaigns() {
  const container = $("#campaignCards");
  container.innerHTML =
    data.campaigns
      .map((campaign) => {
        const percent = progressPercent(campaign);
        const title = getLangText(campaign, "title");
        const media = campaign.image
          ? `<img src="${escapeHTML(campaign.image)}" alt="${escapeHTML(title)}" />`
          : `<div class="media-empty">Görsel yok</div>`;
        const video = campaign.video
          ? `<a class="media-link" href="${escapeHTML(campaign.video)}" target="_blank" rel="noopener">Video bağlantısını aç</a>`
          : "";
        return `
          <article class="campaign-admin-card">
            ${media}
            <div>
              <span class="${statusClass(campaign.status)}">${escapeHTML(campaign.status)}</span>
              <h3>${escapeHTML(title)}</h3>
              <p>${escapeHTML(getLangText(campaign, "description"))}</p>
              <div class="progress-bar"><span style="width:${percent}%"></span></div>
              <small>${formatCurrency(campaign.raised)} / ${formatCurrency(campaign.goal)} · ${percent}%</small>
              ${video}
              <div class="row-actions">
                <button type="button" data-edit="campaign" data-id="${escapeHTML(campaign.id)}">Düzenle</button>
                <button type="button" data-delete="campaign" data-id="${escapeHTML(campaign.id)}">Sil</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("") || `<p class="muted-note">Henüz kampanya kaydı yok.</p>`;
}

function renderDonations() {
  $("#donationsTable").innerHTML =
    data.donations
      .slice()
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .map(
        (donation) => `
          <tr>
            <td>${escapeHTML(donation.donor)}</td>
            <td>${escapeHTML(donation.project)}</td>
            <td>${formatCurrency(donation.amount)}</td>
            <td>${escapeHTML(donation.method)}</td>
            <td><span class="${statusClass(donation.status)}">${escapeHTML(donation.status)}</span></td>
            <td>${formatDate(donation.date)}</td>
            <td>
              <div class="row-actions">
                <button type="button" data-edit="donation" data-id="${escapeHTML(donation.id)}">Düzenle</button>
                <button type="button" data-delete="donation" data-id="${escapeHTML(donation.id)}">Sil</button>
              </div>
            </td>
          </tr>
        `,
      )
      .join("") || `<tr><td colspan="7">Henüz bağış kaydı yok.</td></tr>`;
}

function renderMessages() {
  const messages = getMessages();
  $("#messageList").innerHTML =
    messages
      .map(
        (message) => `
          <article class="message-card">
            <div class="message-head">
              <strong>${escapeHTML(message.name || "İsimsiz")}</strong>
              <span class="${statusClass(message.status || "Yeni")}">${escapeHTML(message.status || "Yeni")}</span>
            </div>
            <p>${escapeHTML(message.message || "Mesaj içeriği yok.")}</p>
            <div class="message-meta">
              ${escapeHTML(message.email || "-")} · ${escapeHTML(message.subject || "-")} · ${formatDate(message.date)}
            </div>
            <div class="row-actions">
              <button type="button" data-message-read="${escapeHTML(message.id)}">Okundu</button>
              <button type="button" data-message-delete="${escapeHTML(message.id)}">Sil</button>
            </div>
          </article>
        `,
      )
      .join("") || `<p class="muted-note">Henüz mesaj yok.</p>`;
}

function renderClickPageOptions() {
  const select = $("#clickPageFilter");
  if (!select) return;
  const current = select.value || "all";
  const pages = [...new Set(getClicks().map((click) => click.page || "index.html"))].sort();
  select.innerHTML = `<option value="all">Tüm sayfalar</option>${pages
    .map((page) => `<option value="${escapeHTML(page)}">${escapeHTML(page)}</option>`)
    .join("")}`;
  select.value = pages.includes(current) ? current : "all";
}

function renderClicks() {
  renderClickPageOptions();
  const query = ($("#clickSearch")?.value || "").toLocaleLowerCase("tr-TR");
  const page = $("#clickPageFilter")?.value || "all";
  const lang = $("#clickLangFilter")?.value || "all";
  const clicks = getClicks().filter((click) => {
    const haystack = Object.values(click).join(" ").toLocaleLowerCase("tr-TR");
    const matchesQuery = !query || haystack.includes(query);
    const matchesPage = page === "all" || click.page === page;
    const matchesLang = lang === "all" || click.language === lang;
    return matchesQuery && matchesPage && matchesLang;
  });

  $("#clicksTable").innerHTML =
    clicks
      .map(
        (click) => `
          <tr>
            <td>${formatDate(click.date, true)}</td>
            <td>${escapeHTML(click.page || "-")}</td>
            <td>${escapeHTML((click.language || "-").toUpperCase())}</td>
            <td><strong>${escapeHTML(click.label || "-")}</strong><small>${escapeHTML(click.section || "")}</small></td>
            <td>${escapeHTML(click.tag || click.type || "-")}</td>
            <td>${escapeHTML(click.href || click.action || "-")}</td>
            <td>${escapeHTML(click.viewport || "-")}</td>
          </tr>
        `,
      )
      .join("") || `<tr><td colspan="7">Bu filtreye uygun tıklama kaydı yok.</td></tr>`;
}

function renderSettings() {
  const form = $("#settingsForm");
  if (!form) return;
  const s = data.settings;
  const setVal = (name, value) => {
    if (form.elements[name]) form.elements[name].value = value ?? "";
  };
  setVal("orgName", s.orgName);
  setVal("phone", s.phone);
  setVal("phone2", s.phone2);
  setVal("whatsapp", s.whatsapp);
  setVal("email", s.email);
  setVal("website", s.website);
  setVal("address", s.address);
  setVal("facebook", s.social?.facebook);
  setVal("instagramTr", s.social?.instagramTr);
  setVal("instagramEn", s.social?.instagramEn);
  setVal("youtube", s.social?.youtube);
  setVal("tiktok", s.social?.tiktok);
  renderBankRows();
}

function renderBankRows() {
  const wrap = $("#bankRows");
  if (!wrap) return;
  wrap.innerHTML =
    (data.settings.bankAccounts || [])
      .map(
        (bank, index) => `
        <div class="bank-row" data-bank-index="${index}">
          <input data-bank-label type="text" placeholder="Banka / Hesap adı" value="${escapeHTML(bank.label)}" />
          <input data-bank-iban type="text" placeholder="IBAN / Hesap no" value="${escapeHTML(bank.iban)}" />
          <button type="button" class="danger-button" data-bank-remove="${index}">Sil</button>
        </div>
      `,
      )
      .join("") || `<p class="muted-note">Henüz banka hesabı eklenmedi.</p>`;
}

function collectBankRows() {
  const rows = $$("#bankRows .bank-row");
  data.settings.bankAccounts = rows
    .map((row) => ({
      label: row.querySelector("[data-bank-label]")?.value.trim() || "",
      iban: row.querySelector("[data-bank-iban]")?.value.trim() || "",
    }))
    .filter((bank) => bank.label || bank.iban);
}

function videoThumb(video) {
  if (video.thumbnail) return video.thumbnail;
  if (video.youtubeId) return `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
  return "";
}

function renderVideos() {
  const container = $("#videoCards");
  if (!container) return;
  container.innerHTML =
    data.videos
      .map((video) => {
        const title = getLangText(video, "title");
        const thumb = videoThumb(video);
        const media = thumb
          ? `<img src="${escapeHTML(thumb)}" alt="${escapeHTML(title)}" />`
          : `<div class="media-empty">Önizleme yok</div>`;
        return `
          <article class="campaign-admin-card video-admin-card">
            <div class="video-thumb">${media}<span class="src-badge">${video.source === "mp4" ? "MP4" : "YouTube"}</span></div>
            <div>
              <span class="${statusClass(video.status)}">${escapeHTML(video.status)}</span>
              <h3>${escapeHTML(title)}</h3>
              <p>${escapeHTML(getLangText(video, "description"))}</p>
              ${video.url ? `<a class="media-link" href="${escapeHTML(video.url)}" target="_blank" rel="noopener">Videoyu aç</a>` : ""}
              <div class="row-actions">
                <button type="button" data-edit="video" data-id="${escapeHTML(video.id)}">Düzenle</button>
                <button type="button" data-delete="video" data-id="${escapeHTML(video.id)}">Sil</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("") || `<p class="muted-note">Henüz video yok.</p>`;
}

function renderHeroSlides() {
  const container = $("#slideCards");
  if (!container) return;
  container.innerHTML =
    data.heroSlides
      .map((slide) => {
        const title = getLangText(slide, "title");
        const media = slide.image
          ? `<img src="${escapeHTML(slide.image)}" alt="${escapeHTML(title)}" />`
          : `<div class="media-empty">Görsel yok</div>`;
        return `
          <article class="campaign-admin-card">
            ${media}
            <div>
              <span class="${statusClass(slide.status)}">${escapeHTML(slide.status)}</span>
              <small class="kicker-text">${escapeHTML(getLangText(slide, "kicker"))}</small>
              <h3>${escapeHTML(title)}</h3>
              <div class="row-actions">
                <button type="button" data-edit="hero" data-id="${escapeHTML(slide.id)}">Düzenle</button>
                <button type="button" data-delete="hero" data-id="${escapeHTML(slide.id)}">Sil</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("") || `<p class="muted-note">Henüz slayt yok.</p>`;
}

function renderFaqs() {
  const container = $("#faqList");
  if (!container) return;
  container.innerHTML =
    data.faqs
      .map(
        (faq) => `
        <article class="faq-admin-item">
          <div class="faq-admin-head">
            <strong>${escapeHTML(getLangText(faq, "question"))}</strong>
            <span class="${statusClass(faq.status)}">${escapeHTML(faq.status)}</span>
          </div>
          <p>${escapeHTML(getLangText(faq, "answer"))}</p>
          <div class="row-actions">
            <button type="button" data-edit="faq" data-id="${escapeHTML(faq.id)}">Düzenle</button>
            <button type="button" data-delete="faq" data-id="${escapeHTML(faq.id)}">Sil</button>
          </div>
        </article>
      `,
      )
      .join("") || `<p class="muted-note">Henüz soru yok.</p>`;
}

function renderStats() {
  const container = $("#statsCards");
  if (!container) return;
  container.innerHTML =
    data.stats
      .map(
        (stat) => `
        <article class="stat-admin-card">
          <strong>${escapeHTML(stat.prefix)}${escapeHTML(stat.value)}${escapeHTML(stat.suffix)}</strong>
          <span>${escapeHTML(getLangText(stat, "label"))}</span>
          <div class="row-actions">
            <button type="button" data-edit="stat" data-id="${escapeHTML(stat.id)}">Düzenle</button>
            <button type="button" data-delete="stat" data-id="${escapeHTML(stat.id)}">Sil</button>
          </div>
        </article>
      `,
      )
      .join("") || `<p class="muted-note">Henüz istatistik yok.</p>`;
}

function render() {
  saveData();
  if (activeView === "overview") renderOverview();
  if (activeView === "projects") renderProjects();
  if (activeView === "campaigns") renderCampaigns();
  if (activeView === "videos") renderVideos();
  if (activeView === "slides") renderHeroSlides();
  if (activeView === "faq") renderFaqs();
  if (activeView === "stats") renderStats();
  if (activeView === "donations") renderDonations();
  if (activeView === "messages") renderMessages();
  if (activeView === "clicks") renderClicks();
  if (activeView === "settings") renderSettings();
}

function contentFields(type, record) {
  const languageFields = LANGS.map(
    (lang) => `
      <fieldset class="lang-fieldset" dir="${lang.code === "ar" ? "rtl" : "ltr"}">
        <legend>${escapeHTML(lang.label)}</legend>
        <label>Başlık
          <input name="i18n.${lang.code}.title" type="text" value="${escapeHTML(record.i18n[lang.code].title)}" required />
        </label>
        <label>Açıklama
          <textarea name="i18n.${lang.code}.description" rows="4" required>${escapeHTML(record.i18n[lang.code].description)}</textarea>
        </label>
      </fieldset>
    `,
  ).join("");

  const categories = CATEGORY_OPTIONS.map(
    (category) =>
      `<option value="${escapeHTML(category.value)}" ${record.category === category.value ? "selected" : ""}>${escapeHTML(
        category.label,
      )}</option>`,
  ).join("");

  const statuses = STATUS_OPTIONS.map(
    (status) => `<option value="${escapeHTML(status)}" ${record.status === status ? "selected" : ""}>${escapeHTML(status)}</option>`,
  ).join("");

  return `
    <div class="editor-grid">
      <div class="editor-main">${languageFields}</div>
      <aside class="media-editor">
        <label>Kategori
          <select name="category">${categories}</select>
        </label>
        <label>Durum
          <select name="status">${statuses}</select>
        </label>
        <div class="field-pair">
          <label>Hedef Tutar
            <input name="goal" type="number" min="0" step="1" value="${escapeHTML(record.goal)}" />
          </label>
          <label>Toplanan
            <input name="raised" type="number" min="0" step="1" value="${escapeHTML(record.raised)}" />
          </label>
        </div>
        <label>Medya Tipi
          <select name="mediaType">
            <option value="image" ${record.mediaType !== "video" ? "selected" : ""}>Görsel</option>
            <option value="video" ${record.mediaType === "video" ? "selected" : ""}>Video</option>
          </select>
        </label>
        <label>Görsel URL / Dosya Yolu
          <input name="image" type="text" value="${escapeHTML(record.image)}" placeholder="assets/ornek.png veya https://..." />
        </label>
        <label>Görsel Yükle
          <input name="imageFile" type="file" accept="image/*" />
        </label>
        <label>Video URL
          <input name="video" type="url" value="${escapeHTML(record.video)}" placeholder="https://youtube.com/..." />
        </label>
        <div class="media-preview">
          ${
            record.image
              ? `<img src="${escapeHTML(record.image)}" alt="" />`
              : `<span>Görsel seçildiğinde burada önizleme görünür.</span>`
          }
        </div>
        <p class="muted-note">Yüklenen görsel yerel tarayıcı hafızasına kaydedilir. Canlı sistemde medya için sunucu depolaması gerekir.</p>
      </aside>
    </div>
  `;
}

function donationFields(record) {
  const statusOptions = DONATION_STATUS_OPTIONS.map(
    (status) => `<option value="${escapeHTML(status)}" ${record.status === status ? "selected" : ""}>${escapeHTML(status)}</option>`,
  ).join("");
  const projectOptions = [...data.projects, ...data.campaigns]
    .map((item) => getLangText(item, "title"))
    .filter(Boolean)
    .map(
      (title) =>
        `<option value="${escapeHTML(title)}" ${record.project === title ? "selected" : ""}>${escapeHTML(title)}</option>`,
    )
    .join("");

  return `
    <label>Bağışçı
      <input name="donor" type="text" value="${escapeHTML(record.donor)}" required />
    </label>
    <label>Proje / Kampanya
      <select name="project">${projectOptions}</select>
    </label>
    <label>Tutar
      <input name="amount" type="number" min="0" step="1" value="${escapeHTML(record.amount)}" required />
    </label>
    <label>Yöntem
      <input name="method" type="text" value="${escapeHTML(record.method)}" />
    </label>
    <label>Durum
      <select name="status">${statusOptions}</select>
    </label>
    <label>Tarih
      <input name="date" type="date" value="${escapeHTML(record.date)}" />
    </label>
  `;
}

function langContentFields(record, fields) {
  return LANGS.map(
    (lang) => `
      <fieldset class="lang-fieldset" dir="${lang.code === "ar" ? "rtl" : "ltr"}">
        <legend>${escapeHTML(lang.label)}</legend>
        ${fields
          .map((field) => {
            const value = escapeHTML(record.i18n?.[lang.code]?.[field.name] || "");
            return field.type === "textarea"
              ? `<label>${escapeHTML(field.label)}<textarea name="i18n.${lang.code}.${field.name}" rows="3">${value}</textarea></label>`
              : `<label>${escapeHTML(field.label)}<input name="i18n.${lang.code}.${field.name}" type="text" value="${value}" /></label>`;
          })
          .join("")}
      </fieldset>
    `,
  ).join("");
}

function collectI18n(formData, fields) {
  const i18n = {};
  LANGS.forEach((lang) => {
    i18n[lang.code] = {};
    fields.forEach((field) => {
      i18n[lang.code][field] = String(formData.get(`i18n.${lang.code}.${field}`) || "").trim();
    });
  });
  return i18n;
}

function statusSelect(record) {
  return STATUS_OPTIONS.map(
    (status) => `<option value="${escapeHTML(status)}" ${record.status === status ? "selected" : ""}>${escapeHTML(status)}</option>`,
  ).join("");
}

function videoFields(record) {
  const sources = VIDEO_SOURCE_OPTIONS.map(
    (option) => `<option value="${option.value}" ${record.source === option.value ? "selected" : ""}>${option.label}</option>`,
  ).join("");
  return `
    <div class="editor-grid">
      <div class="editor-main">${langContentFields(record, [
        { name: "title", label: "Başlık", type: "text" },
        { name: "description", label: "Açıklama", type: "textarea" },
      ])}</div>
      <aside class="media-editor">
        <label>Kaynak<select name="source">${sources}</select></label>
        <label>Durum<select name="status">${statusSelect(record)}</select></label>
        <label>Video URL
          <input name="url" type="text" value="${escapeHTML(record.url)}" placeholder="https://youtube.com/watch?v=... veya .../video.mp4" />
        </label>
        <label>Kapak Görseli (opsiyonel)
          <input name="thumbnail" type="text" value="${escapeHTML(record.thumbnail)}" placeholder="assets/ornek.png" />
        </label>
        <div class="media-preview">
          ${videoThumb(record) ? `<img src="${escapeHTML(videoThumb(record))}" alt="" />` : `<span>Önizleme</span>`}
        </div>
        <p class="muted-note">YouTube için kapak otomatik alınır. MP4 için dosya/CDN linki girin.</p>
      </aside>
    </div>
  `;
}

function heroFields(record) {
  return `
    <div class="editor-grid">
      <div class="editor-main">${langContentFields(record, [
        { name: "kicker", label: "Üst başlık", type: "text" },
        { name: "title", label: "Başlık", type: "textarea" },
      ])}</div>
      <aside class="media-editor">
        <label>Durum<select name="status">${statusSelect(record)}</select></label>
        <label>Görsel Yolu<input name="image" type="text" value="${escapeHTML(record.image)}" placeholder="assets/ornek.png" /></label>
        <label>Görsel Yükle<input name="imageFile" type="file" accept="image/*" /></label>
        <div class="media-preview">
          ${record.image ? `<img src="${escapeHTML(record.image)}" alt="" />` : `<span>Önizleme</span>`}
        </div>
      </aside>
    </div>
  `;
}

function faqFields(record) {
  return `
    <label>Durum<select name="status">${statusSelect(record)}</select></label>
    ${langContentFields(record, [
      { name: "question", label: "Soru", type: "text" },
      { name: "answer", label: "Cevap", type: "textarea" },
    ])}
  `;
}

function statFields(record) {
  return `
    <div class="field-trio">
      <label>Önek<input name="prefix" type="text" value="${escapeHTML(record.prefix)}" placeholder="+" /></label>
      <label>Değer<input name="value" type="text" value="${escapeHTML(record.value)}" placeholder="85" /></label>
      <label>Sonek<input name="suffix" type="text" value="${escapeHTML(record.suffix)}" placeholder="%" /></label>
    </div>
    ${langContentFields(record, [{ name: "label", label: "Etiket", type: "text" }])}
  `;
}

function blankContentRecord(type) {
  return normalizeContentRecord(
    {
      id: createId(type),
      category: type === "campaign" ? "seasonal" : "relief",
      status: "Taslak",
      goal: 0,
      raised: 0,
      image: "",
      video: "",
      mediaType: "image",
      i18n: emptyI18n(),
    },
    type,
  );
}

function blankDonation() {
  return normalizeDonation({ id: createId("donation"), project: getLangText(data.projects[0], "title") || "", amount: 0 });
}

const DIALOG_TITLES = {
  project: "Proje Kaydı",
  campaign: "Kampanya Kaydı",
  donation: "Bağış Kaydı",
  video: "Video Kaydı",
  hero: "Slayt Kaydı",
  faq: "Soru-Cevap Kaydı",
  stat: "İstatistik Kaydı",
};

function blankRecordFor(type) {
  if (type === "donation") return blankDonation();
  if (type === "video") return normalizeVideo({ id: createId("video"), source: "youtube", status: "Taslak" });
  if (type === "hero") return normalizeHeroSlide({ id: createId("slide"), status: "Taslak" });
  if (type === "faq") return normalizeFaq({ id: createId("faq"), status: "Yayında" });
  if (type === "stat") return normalizeStat({ id: createId("stat") });
  return blankContentRecord(type);
}

function fieldsFor(type, record) {
  if (type === "donation") return donationFields(record);
  if (type === "video") return videoFields(record);
  if (type === "hero") return heroFields(record);
  if (type === "faq") return faqFields(record);
  if (type === "stat") return statFields(record);
  return contentFields(type, record);
}

function openEditor(type, id = null) {
  const listName = LIST_BY_TYPE[type];
  if (!listName) return;
  editing = { type, id };
  const record = id ? data[listName].find((item) => item.id === id) : blankRecordFor(type);
  if (!record) return;

  $("#dialogTitle").textContent = DIALOG_TITLES[type] || "Kayıt";
  $("#dialogFields").innerHTML = fieldsFor(type, record);
  const dialog = $("#recordDialog");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function fileToDataURL(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve("");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      reject(new Error("Görsel 4 MB altında olmalı. Yerel depolama sınırına takılmamak için dosyayı küçültün."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Görsel okunamadı."));
    reader.readAsDataURL(file);
  });
}

async function saveRecordFromDialog() {
  if (!editing) return;
  const form = $("#recordForm");
  const formData = new FormData(form);
  const { type, id } = editing;
  const listName = LIST_BY_TYPE[type];
  if (!listName) return;

  let record;
  if (type === "donation") {
    record = normalizeDonation({
      id: id || createId("donation"),
      donor: formData.get("donor"),
      project: formData.get("project"),
      amount: formData.get("amount"),
      method: formData.get("method"),
      status: formData.get("status"),
      date: formData.get("date"),
    });
  } else if (type === "video") {
    record = normalizeVideo({
      id: id || createId("video"),
      source: formData.get("source"),
      url: String(formData.get("url") || "").trim(),
      thumbnail: String(formData.get("thumbnail") || "").trim(),
      status: formData.get("status"),
      i18n: collectI18n(formData, ["title", "description"]),
    });
  } else if (type === "hero") {
    const existing = id ? data.heroSlides.find((item) => item.id === id) : null;
    record = normalizeHeroSlide({
      id: id || createId("slide"),
      image: String(formData.get("image") || "").trim() || existing?.image || "",
      status: formData.get("status"),
      i18n: collectI18n(formData, ["kicker", "title"]),
    });
    const imageFile = form.elements.imageFile?.files?.[0];
    if (imageFile) record.image = await fileToDataURL(imageFile);
  } else if (type === "faq") {
    record = normalizeFaq({
      id: id || createId("faq"),
      status: formData.get("status"),
      i18n: collectI18n(formData, ["question", "answer"]),
    });
  } else if (type === "stat") {
    record = normalizeStat({
      id: id || createId("stat"),
      value: formData.get("value"),
      prefix: formData.get("prefix"),
      suffix: formData.get("suffix"),
      i18n: collectI18n(formData, ["label"]),
    });
  } else {
    const existing = id ? data[listName].find((item) => item.id === id) : blankContentRecord(type);
    record = normalizeContentRecord({
      ...existing,
      id: id || createId(type),
      category: formData.get("category"),
      status: formData.get("status"),
      goal: formData.get("goal"),
      raised: formData.get("raised"),
      mediaType: formData.get("mediaType"),
      image: String(formData.get("image") || "").trim(),
      video: String(formData.get("video") || "").trim(),
      i18n: collectI18n(formData, ["title", "description"]),
    });
    const imageFile = form.elements.imageFile?.files?.[0];
    if (imageFile) record.image = await fileToDataURL(imageFile);
    record.title = record.i18n.tr.title;
    record.description = record.i18n.tr.description;
  }

  if (id) data[listName] = data[listName].map((item) => (item.id === id ? record : item));
  else data[listName].unshift(record);

  saveData();
  $("#recordDialog").close();
  editing = null;
  render();
  toast("Kayıt kaydedildi.");
}

function deleteRecord(type, id) {
  const listName = LIST_BY_TYPE[type];
  if (!listName) return;
  const record = data[listName].find((item) => item.id === id);
  if (!record) return;
  const label = type === "donation" ? record.donor : getLangText(record, "title") || "Kayıt";
  if (!confirm(`"${label}" kaydı silinsin mi?`)) return;
  data[listName] = data[listName].filter((item) => item.id !== id);
  saveData();
  render();
  toast("Kayıt silindi.");
}

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function exportData() {
  const payload = {
    ...data,
    messages: getMessages(),
    clicks: getClicks(),
    exportedAt: new Date().toISOString(),
    version: 2,
  };
  downloadFile(`ihsan-panel-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(payload, null, 2), "application/json");
  toast("JSON dışa aktarıldı.");
}

function exportClicks() {
  const rows = getClicks();
  const header = ["Zaman", "Sayfa", "Dil", "Tıklanan", "Etiket", "Hedef", "Aksiyon", "Bölüm", "Ekran"];
  const body = rows.map((click) =>
    [
      click.date,
      click.page,
      click.language,
      click.label,
      click.tag || click.type,
      click.href,
      click.action,
      click.section,
      click.viewport,
    ]
      .map(csvCell)
      .join(","),
  );
  downloadFile(`ihsan-tiklama-ciktilari-${new Date().toISOString().slice(0, 10)}.csv`, `\uFEFF${[header.map(csvCell).join(","), ...body].join("\n")}`, "text/csv;charset=utf-8");
  toast("Tıklama CSV çıktısı hazır.");
}

async function importData(file) {
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    data = normalizeDataShape(imported);
    saveData();
    if (Array.isArray(imported.messages)) saveMessages(imported.messages);
    if (Array.isArray(imported.clicks)) saveClicks(imported.clicks);
    render();
    toast("JSON içe aktarıldı.");
  } catch (error) {
    toast("JSON dosyası okunamadı.");
  }
}

function wireEvents() {
  $$(".admin-nav button").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  $$("[data-view-jump]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.viewJump));
  });

  document.addEventListener("click", (event) => {
    const add = event.target.closest("[data-add]");
    if (add) openEditor(add.dataset.add);

    const edit = event.target.closest("[data-edit]");
    if (edit) openEditor(edit.dataset.edit, edit.dataset.id);

    const remove = event.target.closest("[data-delete]");
    if (remove) deleteRecord(remove.dataset.delete, remove.dataset.id);

    const read = event.target.closest("[data-message-read]");
    if (read) {
      const messages = getMessages().map((message) =>
        message.id === read.dataset.messageRead ? { ...message, status: "Okundu" } : message,
      );
      saveMessages(messages);
      render();
    }

    const deleteMessage = event.target.closest("[data-message-delete]");
    if (deleteMessage) {
      saveMessages(getMessages().filter((message) => message.id !== deleteMessage.dataset.messageDelete));
      render();
      toast("Mesaj silindi.");
    }
  });

  $("#saveRecord")?.addEventListener("click", async () => {
    try {
      await saveRecordFromDialog();
    } catch (error) {
      toast(error.message || "Kayıt kaydedilemedi.");
    }
  });

  $("#dialogFields")?.addEventListener("change", (event) => {
    if (event.target.name !== "imageFile" || !event.target.files?.[0]) return;
    const preview = $(".media-preview");
    if (!preview) return;
    const url = URL.createObjectURL(event.target.files[0]);
    preview.innerHTML = `<img src="${escapeHTML(url)}" alt="" />`;
  });

  ["projectSearch", "projectStatusFilter", "clickSearch", "clickPageFilter", "clickLangFilter"].forEach((id) => {
    $(`#${id}`)?.addEventListener("input", render);
    $(`#${id}`)?.addEventListener("change", render);
  });

  $("#settingsForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    collectBankRows();
    data.settings = normalizeSettings(
      {
        orgName: formData.get("orgName"),
        phone: formData.get("phone"),
        phone2: formData.get("phone2"),
        whatsapp: formData.get("whatsapp"),
        email: formData.get("email"),
        website: formData.get("website"),
        address: formData.get("address"),
        social: {
          facebook: formData.get("facebook"),
          instagramTr: formData.get("instagramTr"),
          instagramEn: formData.get("instagramEn"),
          youtube: formData.get("youtube"),
          tiktok: formData.get("tiktok"),
        },
        bankAccounts: data.settings.bankAccounts,
      },
      createSeedData().settings,
    );
    const newPass = String(formData.get("adminPassword") || "").trim();
    if (newPass) {
      try {
        localStorage.setItem("ihsanAdminPass", newPass);
      } catch {}
      if (event.currentTarget.elements.adminPassword) event.currentTarget.elements.adminPassword.value = "";
    }
    saveData();
    toast("Ayarlar kaydedildi.");
  });

  $("[data-bank-add]")?.addEventListener("click", () => {
    collectBankRows();
    data.settings.bankAccounts.push({ label: "", iban: "" });
    renderBankRows();
  });

  document.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-bank-remove]");
    if (!remove) return;
    collectBankRows();
    data.settings.bankAccounts.splice(Number(remove.dataset.bankRemove), 1);
    renderBankRows();
  });

  $$("[data-export]").forEach((button) => button.addEventListener("click", exportData));
  $("[data-export-clicks]")?.addEventListener("click", exportClicks);
  $("[data-clear-clicks]")?.addEventListener("click", () => {
    if (!confirm("Tüm tıklama kayıtları temizlensin mi?")) return;
    saveClicks([]);
    render();
    toast("Tıklama kayıtları temizlendi.");
  });
  $("[data-clear-read]")?.addEventListener("click", () => {
    saveMessages(getMessages().filter((message) => message.status !== "Okundu"));
    render();
    toast("Okunmuş mesajlar temizlendi.");
  });
  $("[data-import]")?.addEventListener("change", (event) => {
    importData(event.target.files?.[0]);
    event.target.value = "";
  });
  $("[data-reset]")?.addEventListener("click", () => {
    if (!confirm("Panel içeriği örnek veriye döndürülsün mü?")) return;
    data = createSeedData();
    saveData();
    render();
    toast("Örnek veriye dönüldü.");
  });
}

function isAuthed() {
  try {
    return sessionStorage.getItem(AUTH_KEY) === "1" || localStorage.getItem(AUTH_KEY) === "1";
  } catch {
    return false;
  }
}

function getStoredPassword() {
  try {
    return localStorage.getItem("ihsanAdminPass") || DEFAULT_PASSWORD;
  } catch {
    return DEFAULT_PASSWORD;
  }
}

function unlockPanel(remember) {
  try {
    sessionStorage.setItem(AUTH_KEY, "1");
    if (remember) localStorage.setItem(AUTH_KEY, "1");
  } catch {}
  document.body.classList.remove("is-locked");
  if ($("#loginPassword")) $("#loginPassword").value = "";
}

function lockPanel() {
  try {
    sessionStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(AUTH_KEY);
  } catch {}
  document.body.classList.add("is-locked");
}

function setupLogin() {
  document.body.classList.toggle("is-locked", !isAuthed());
  $("#loginForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = $("#loginPassword")?.value || "";
    if (value === getStoredPassword()) {
      unlockPanel($("#loginRemember")?.checked);
      if ($("#loginError")) $("#loginError").hidden = true;
    } else if ($("#loginError")) {
      $("#loginError").hidden = false;
    }
  });
  $$("[data-logout]").forEach((button) => button.addEventListener("click", lockPanel));
}

saveData();
wireEvents();
setupLogin();
const initialView = new URLSearchParams(location.search).get("view");
setView(viewLabels[initialView] ? initialView : "overview");
