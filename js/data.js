const categories = {
  supermarket: { label: "سوبر ماركت", icon: "🛒" },
  pharmacy: { label: "صيدلية", icon: "💊" },
  clothing: { label: "ملابس", icon: "👕" },
  restaurant: { label: "مطاعم", icon: "🍔" },
  bakery: { label: "مخبوزات", icon: "🥐" },
  fruit: { label: "خضار وفاكهة", icon: "🍎" },
  electrical: { label: "كهربائيات", icon: "💡" },
  perfume: { label: "عطور", icon: "🧴" }
};

const stores = [
  {
    id: 101,
    name: "سوبر ماركت حازم",
    category: "supermarket",
    slogan: "احتياجات البيت اليومية بسرعة وترتيب.",
    rating: 4.9,
    eta: "25 دقيقة",
    location: "سوهاج - شرق المدينة",
    logoText: "ح",
    coverHint: "🛒",
    featured: true,
    products: [
      { id: 1001, name: "لبن كامل الدسم", price: 32, type: "ألبان", note: "عبوة 1 لتر", imageHint: "🥛" },
      { id: 1002, name: "بيض أبيض", price: 48, type: "أطعمة", note: "كرتونة 10 بيضات", imageHint: "🥚" },
      { id: 1003, name: "جبنة بيضاء", price: 44, type: "ألبان", note: "طعم خفيف", imageHint: "🧀" },
      { id: 1004, name: "سكر ناعم", price: 26, type: "بقالة", note: "1 كجم", imageHint: "🍚" },
      { id: 1005, name: "مكرونة سباجتي", price: 22, type: "بقالة", note: "400 جرام", imageHint: "🍝" },
      { id: 1006, name: "زيت ذرة", price: 78, type: "زيوت", note: "700 مل", imageHint: "🫒" },
      { id: 1007, name: "شاي أسود", price: 58, type: "مشروبات", note: "علبة 40 فتلة", imageHint: "🍵" },
      { id: 1008, name: "نسكافيه", price: 95, type: "مشروبات", note: "علبة متوسطة", imageHint: "☕" }
    ]
  },
  {
    id: 102,
    name: "أسواق زين",
    category: "supermarket",
    slogan: "عروض يومية ومنتجات مختارة للأسرة.",
    rating: 4.8,
    eta: "20 دقيقة",
    location: "سوهاج -  الترعه المردومه",
    logoText: "ز",
    coverHint: "🏪",
    featured: true,
    products: [
      { id: 1101, name: "أرز بسمتي", price: 84, type: "بقالة", note: "1 كجم", imageHint: "🍚" },
      { id: 1102, name: "صلصة طماطم", price: 18, type: "معلبات", note: "370 جرام", imageHint: "🍅" },
      { id: 1103, name: "تونة قطع", price: 42, type: "معلبات", note: "علبة سهلة الفتح", imageHint: "🐟" },
      { id: 1104, name: "جبنة شيدر", price: 56, type: "ألبان", note: "شرائح", imageHint: "🧀" },
      { id: 1105, name: "مياه معدنية", price: 10, type: "مشروبات", note: "1.5 لتر", imageHint: "💧" },
      { id: 1106, name: "شيبسي كبير", price: 18, type: "سناكس", note: "نكهات مختلفة", imageHint: "🍟" },
      { id: 1107, name: "بسكويت شاي", price: 14, type: "سناكس", note: "عبوة عائلية", imageHint: "🍪" },
      { id: 1108, name: "مناديل مطبخ", price: 38, type: "منزل", note: "2 رول", imageHint: "🧻" }
    ]
  },
  {
    id: 201,
    name: "SKIP",
    category: "clothing",
    slogan: "ستايل شبابي عملي لكل يوم.",
    rating: 4.7,
    eta: "استلام من الفرع",
    location: "سوهاج - شارع القاعات",
    logoText: "S",
    coverHint: "👕",
    featured: true,
    products: [
      { id: 2001, name: "تي شيرت أسود", price: 220, type: "ملابس", note: "قطن ناعم", imageHint: "👕" },
      { id: 2002, name: "بنطلون جينز", price: 390, type: "ملابس", note: "قصة مستقيمة", imageHint: "👖" },
      { id: 2003, name: "هودي سادة", price: 460, type: "ملابس", note: "ألوان أساسية", imageHint: "🧥" },
      { id: 2004, name: "كاب رياضي", price: 120, type: "إكسسوارات", note: "مقاس قابل للتعديل", imageHint: "🧢" },
      { id: 2005, name: "قميص أوكسفورد", price: 330, type: "ملابس", note: "أكمام طويلة", imageHint: "👔" },
      { id: 2006, name: "حزام جلد", price: 170, type: "إكسسوارات", note: "لون أسود", imageHint: "🪢" },
      { id: 2007, name: "سويت شيرت", price: 420, type: "ملابس", note: "مقاسات متعددة", imageHint: "🧥" },
      { id: 2008, name: "شورت صيفي", price: 185, type: "ملابس", note: "خامة خفيفة", imageHint: "🩳" }
    ]
  },
  {
    id: 301,
    name: "صيدلية نعمة",
    category: "pharmacy",
    slogan: "أساسيات العناية والدواء في وقت سريع.",
    rating: 4.9,
    eta: "15 دقيقة",
    location: "سوهاج -  المحافظه",
    logoText: "ن",
    coverHint: "💊",
    featured: true,
    products: [
      { id: 3001, name: "بنادول", price: 22, type: "أدوية", note: "20 قرص", imageHint: "💊" },
      { id: 3002, name: "فيتامين سي", price: 48, type: "مكملات", note: "فوار", imageHint: "🍊" },
      { id: 3003, name: "شامبو طبي", price: 110, type: "عناية", note: "للاستخدام اليومي", imageHint: "🧴" },
      { id: 3004, name: "كريم مرطب", price: 82, type: "عناية", note: "للبشرة الجافة", imageHint: "🧴" },
      { id: 3005, name: "ماسك طبي", price: 35, type: "مستلزمات", note: "عبوة 10 قطع", imageHint: "😷" },
      { id: 3006, name: "ضمادات طبية", price: 24, type: "مستلزمات", note: "مقاسات مختلفة", imageHint: "🩹" },
      { id: 3007, name: "ميزان حرارة", price: 155, type: "أجهزة", note: "رقمي", imageHint: "🌡️" },
      { id: 3008, name: "غسول يدين", price: 68, type: "عناية", note: "500 مل", imageHint: "🧼" }
    ]
  },
  {
    id: 401,
    name: "برجر هاوس",
    category: "restaurant",
    slogan: "ساندوتشات وبرجر بطعم ثابت وسريع.",
    rating: 4.8,
    eta: "30 دقيقة",
    location: "سوهاج - الجامعة",
    logoText: "ب",
    coverHint: "🍔",
    featured: true,
    products: [
      { id: 4001, name: "كلاسيك برجر", price: 95, type: "برجر", note: "لحم مشوي", imageHint: "🍔" },
      { id: 4002, name: "دبل برجر", price: 135, type: "برجر", note: "قطعتين لحم", imageHint: "🍔" },
      { id: 4003, name: "كرسبي تشيكن", price: 88, type: "ساندوتش", note: "صوص خاص", imageHint: "🍗" },
      { id: 4004, name: "بطاطس فرنش", price: 42, type: "إضافات", note: "حجم كبير", imageHint: "🍟" },
      { id: 4005, name: "كومبو برجر", price: 155, type: "وجبات", note: "بطاطس + مشروب", imageHint: "🥤" },
      { id: 4006, name: "مياه معدنية", price: 12, type: "مشروبات", note: "500 مل", imageHint: "💧" },
      { id: 4007, name: "بيبسي", price: 18, type: "مشروبات", note: "كانز", imageHint: "🥤" },
      { id: 4008, name: "حلقات بصل", price: 35, type: "إضافات", note: "مقرمشة", imageHint: "🧅" }
    ]
  },
  {
    id: 501,
    name: "مخبز الدار",
    category: "bakery",
    slogan: "مخبوزات يومية بطعم بلدي.",
    rating: 4.6,
    eta: "20 دقيقة",
    location: "سوهاج - السوق القديم",
    logoText: "د",
    coverHint: "🥐",
    featured: false,
    products: [
      { id: 5001, name: "كرواسون زبدة", price: 24, type: "مخبوزات", note: "طازج", imageHint: "🥐" },
      { id: 5002, name: "فطيرة جبنة", price: 28, type: "مخبوزات", note: "حجم متوسط", imageHint: "🥟" },
      { id: 5003, name: "باتيه سجق", price: 32, type: "مخبوزات", note: "مخبوز يوميًا", imageHint: "🥪" },
      { id: 5004, name: "عيش فينو", price: 10, type: "خبز", note: "عبوة 5 قطع", imageHint: "🥖" },
      { id: 5005, name: "توست أبيض", price: 30, type: "خبز", note: "كامل", imageHint: "🍞" },
      { id: 5006, name: "دونات شوكولاتة", price: 26, type: "حلويات", note: "طبقة شوكولاتة", imageHint: "🍩" },
      { id: 5007, name: "كيك فانيلا", price: 52, type: "حلويات", note: "ميني كيك", imageHint: "🍰" },
      { id: 5008, name: "بسكويت زبدة", price: 34, type: "حلويات", note: "علبة", imageHint: "🍪" }
    ]
  },
  {
    id: 601,
    name: "فكهاني الشرق",
    category: "fruit",
    slogan: "خضار وفاكهة يومية بحالة ممتازة.",
    rating: 4.7,
    eta: "20 دقيقة",
    location: "سوهاج - شرق المدينة",
    logoText: "ف",
    coverHint: "🍎",
    featured: false,
    products: [
      { id: 6001, name: "تفاح أحمر", price: 85, type: "فاكهة", note: "كيلو", imageHint: "🍎" },
      { id: 6002, name: "موز", price: 30, type: "فاكهة", note: "كيلو", imageHint: "🍌" },
      { id: 6003, name: "عنب أخضر", price: 70, type: "فاكهة", note: "كيلو", imageHint: "🍇" },
      { id: 6004, name: "برتقال", price: 26, type: "فاكهة", note: "كيلو", imageHint: "🍊" },
      { id: 6005, name: "طماطم", price: 18, type: "خضار", note: "كيلو", imageHint: "🍅" },
      { id: 6006, name: "بطاطس", price: 22, type: "خضار", note: "كيلو", imageHint: "🥔" },
      { id: 6007, name: "خيار", price: 24, type: "خضار", note: "كيلو", imageHint: "🥒" },
      { id: 6008, name: "فلفل ألوان", price: 40, type: "خضار", note: "كيلو", imageHint: "🫑" }
    ]
  },
  {
    id: 701,
    name: "نور للكهربائيات",
    category: "electrical",
    slogan: "أدوات وكماليات كهربائية للمنازل والمكاتب.",
    rating: 4.5,
    eta: "35 دقيقة",
    location: "سوهاج - الترعة المردومة",
    logoText: "ن",
    coverHint: "💡",
    featured: false,
    products: [
      { id: 7001, name: "لمبة ليد 12 وات", price: 52, type: "إضاءة", note: "موفرة للطاقة", imageHint: "💡" },
      { id: 7002, name: "مشترك كهرباء", price: 135, type: "إكسسوارات", note: "3 فتحات", imageHint: "🔌" },
      { id: 7003, name: "شاحن موبايل", price: 160, type: "موبايل", note: "سريع", imageHint: "🔋" },
      { id: 7004, name: "سلك 5 متر", price: 120, type: "أسلاك", note: "جودة عالية", imageHint: "🧵" },
      { id: 7005, name: "ريموت بديل", price: 35, type: "إكسسوارات", note: "متعدد الاستخدام", imageHint: "🎛️" },
      { id: 7006, name: "جرس باب", price: 95, type: "منزل", note: "صوت واضح", imageHint: "🔔" },
      { id: 7007, name: "حامل شاشة", price: 420, type: "مكاتب", note: "معدني", imageHint: "🖥️" },
      { id: 7008, name: "كشاف طوارئ", price: 185, type: "إضاءة", note: "قابل للشحن", imageHint: "🔦" }
    ]
  },
  {
    id: 801,
    name: "عطور لافندر",
    category: "perfume",
    slogan: "عطور وهدايا بلمسة هادئة.",
    rating: 4.8,
    eta: "استلام أو توصيل",
    location: "سوهاج - شارع الجمهورية",
    logoText: "ل",
    coverHint: "🧴",
    featured: false,
    products: [
      { id: 8001, name: "عطر مسك", price: 260, type: "عطور", note: "ثبات جيد", imageHint: "🧴" },
      { id: 8002, name: "عطر ورد", price: 240, type: "عطور", note: "رائحة ناعمة", imageHint: "🌹" },
      { id: 8003, name: "بودي سبلاش", price: 145, type: "عناية", note: "200 مل", imageHint: "✨" },
      { id: 8004, name: "مزيل عرق", price: 95, type: "عناية", note: "رول أون", imageHint: "🌿" },
      { id: 8005, name: "بوكس هدية", price: 390, type: "هدايا", note: "جاهز للتقديم", imageHint: "🎁" },
      { id: 8006, name: "عود معطر", price: 175, type: "منزل", note: "8 عيدان", imageHint: "🕯️" },
      { id: 8007, name: "زيت عطري", price: 120, type: "عطور", note: "10 مل", imageHint: "💧" },
      { id: 8008, name: "معطر ملابس", price: 88, type: "منزل", note: "بخاخ", imageHint: "👕" }
    ]
  }
];
