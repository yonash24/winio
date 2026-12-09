// כל הטקסטים של האתר, בעברית ובאנגלית. פרטים בדויים, לדוגמה בלבד.
// כל שפה היא אובייקט באותו מבנה בדיוק: מוסיפים טקסט בעברית, מוסיפים אותו גם באנגלית.

export type Lang = "he" | "en";
export type WineKind = "red" | "white" | "rose";

const he = {
  meta: {
    title: "WINIO – כרם משפחתי מאז 1962",
    description: "הזמינו סיור וטעימה בכרם WINIO",
  },

  ui: {
    arrow: "←",
    prev: "→",
    next: "←",
    bookTasting: "הזמינו טעימה",
    langLabel: "החלפת שפה",
    tagline: "כרם משפחתי מאז 1962",
    demoNote: "פרויקט להדגמה · כל הפרטים והמחירים בדויים",
    keepScrolling: "המשיכו לגלול",
    quoteMark: "”",
  },

  nav: [
    { label: "הסיפור", target: "#story" },
    { label: "התהליך", target: "#process" },
    { label: "היינות", target: "#wines" },
    { label: "סיורים", target: "#tours" },
    { label: "שאלות", target: "#faq" },
  ],

  marquee: ["WINIO", "כרם משפחתי מאז 1962", "קטיף ידני", "יישון בחביות אלון", "סיורים וטעימות"],

  story: {
    eyebrow: "הסיפור שלנו",
    text: "ב-1962 נטע סבא יוסף את השורות הראשונות של הכרם, על מדרון שכולם אמרו שלא יצמח בו כלום. היום, שלושה דורות אחר כך, אנחנו עדיין קוטפים בידיים, בשעות הבוקר, ועדיין מאמינים שיין טוב מתחיל בענב אחד שנבחר בקפידה.",
  },

  stats: [
    { value: 1962, label: "שנת ייסוד", plain: true },
    { value: 650, label: "מטר גובה" },
    { value: 42, label: "דונם של גפנים" },
    { value: 30000, label: "בקבוקים בשנה" },
  ] as { value: number; label: string; plain?: boolean }[],

  band: {
    eyebrow: "העבודה בכרם",
    title: "כל בקבוק מתחיל ביד אחת",
    facts: [
      { k: "קטיף", v: "ידני, כל בוקר" },
      { k: "גפנים", v: "בנות 40 שנה ויותר" },
      { k: "יישון", v: "אלון צרפתי, 18 חודשים" },
    ],
  },

  process: {
    eyebrow: "התהליך",
    title: "מהגפן לכוס",
    steps: [
      { title: "קטיף", text: "בידיים, בשעות הבוקר המוקדמות, כשהענבים עדיין קרירים וכל אשכול נבחר לבד." },
      { title: "מיון", text: "כל אשכול נבדק על שולחן המיון. ענב פגום אחד נשאר בחוץ, ורק הטובים ממשיכים." },
      { title: "סחיטה", text: "סחיטה עדינה, בלי למעוך, כדי לשמור על הארומה והצבע של הענב." },
      { title: "תסיסה", text: "בטנקים מפלדה, בטמפרטורה מדודה, במשך כשבועיים של סבלנות." },
      { title: "יישון", text: "בין 12 ל-18 חודשים בחביות אלון צרפתי, בשקט ובחושך של היקב." },
      { title: "ביקבוק", text: "בקבוק אחר בקבוק, בעבודת יד, והיין מחכה עד שיהיה מוכן לכוס שלכם." },
    ],
  },

  winesSection: {
    eyebrow: "הקולקציה",
    title: "היינות שלנו",
    filters: { all: "הכול", red: "אדום", white: "לבן", rose: "רוזה" } as Record<"all" | WineKind, string>,
    body: "גוף",
    tannin: "טאנינים",
    acid: "חמיצות",
    pairsWith: "מתאים עם:",
    cta: "לטעימה",
  },

  wines: [
    { id: "cab", name: "קברנה סוביניון", kind: "red", year: "2021", price: 168, note: "עמוק ועגול, עם ניחוחות שזיף, עץ אלון ותבלינים.", body: 5, tannin: 4, acid: 3, pairing: "בשר צלוי, גבינות קשות" },
    { id: "merlot", name: "מרלו רזרב", kind: "red", year: "2020", price: 142, note: "רך ופירותי, עם נגיעה של דובדבן שחור ושוקולד.", body: 4, tannin: 3, acid: 3, pairing: "פסטה, עוף בתנור" },
    { id: "chardonnay", name: "שרדונה", kind: "white", year: "2022", price: 118, note: "רענן וקריר, עם תפוח ירוק, הדרים ונגיעת וניל.", body: 3, tannin: 1, acid: 4, pairing: "דגים, גבינות רכות" },
    { id: "rose", name: "רוזה הכרם", kind: "rose", year: "2023", price: 96, note: "קליל ורענן, מתאים לערב קיצי ולגבינות.", body: 2, tannin: 1, acid: 4, pairing: "סלטים, פירות ים" },
  ] as { id: string; name: string; kind: WineKind; year: string; price: number; note: string; body: number; tannin: number; acid: number; pairing: string }[],

  toursSection: {
    eyebrow: "סיורים וטעימות",
    title: "בחרו את החוויה שלכם",
    popular: "הכי פופולרי",
    perPerson: "לאדם",
    cta: "בחרו חבילה",
  },

  tours: [
    { id: "classic", name: "טעימה קלאסית", price: 89, duration: "60 דקות", items: ["שלושה יינות מהיקב", "גבינות וירקות טריים", "הסבר מפי היינן"] },
    { id: "vineyard", name: "סיור בכרם וטעימה", price: 149, duration: "שעתיים", featured: true, items: ["סיור בין הגפנים", "ביקור בחביות היישון", "ארבעה יינות לטעימה", "מארז גבינות ופירות"] },
    { id: "evening", name: "ערב בכרם", price: 290, duration: "3.5 שעות", items: ["שקיעה בין הגפנים", "ארוחה בת ארבע מנות", "יין מותאם לכל מנה", "בקבוק מתנה לבית"] },
  ] as { id: string; name: string; price: number; duration: string; featured?: boolean; items: string[] }[],

  testimonialsSection: {
    eyebrow: "מה אומרים האורחים",
    prev: "הקודם",
    next: "הבא",
    item: "המלצה",
  },

  testimonials: [
    { text: "הגענו בשביל היין ויצאנו עם חוויה שלמה. הסיור בין הגפנים בבוקר היה פשוט קסום.", who: "נועה ל." },
    { text: "היינן סיפר על כל בקבוק כאילו הוא סיפור משפחתי. הכי כיף שהיה לנו בחופשה.", who: "דניאל ומיכל" },
    { text: "ערב בכרם הוא מתנה מושלמת. האוכל, היין והשקיעה, הכול היה במקום.", who: "אורי ר." },
  ],

  faqSection: {
    eyebrow: "שאלות ותשובות",
    title: "לפני שמגיעים",
  },

  faq: [
    { q: "כמה זמן לפני צריך להזמין?", a: "מומלץ להזמין לפחות שלושה ימים מראש, ובסופי שבוע ובחגים עדיף שבוע. ננסה למצוא מקום גם ברגע האחרון." },
    { q: "האם אפשר להגיע עם ילדים?", a: "בהחלט. לילדים יש מיץ ענבים טרי וסיור קצר בין הגפנים, והם משלמים חצי מחיר עד גיל 12." },
    { q: "האם יש חניה והנגשה?", a: "יש חניה חינמית ליד היקב, והמסלול נגיש לכיסאות גלגלים ולעגלות." },
    { q: "האם אפשר לקנות יין במקום?", a: "כן. בסוף הטעימה אפשר לקנות כל יין מהיקב, ומי שהזמין ערב בכרם מקבל בקבוק מתנה." },
    { q: "מה קורה אם יורד גשם?", a: "הסיורים מתקיימים בכל מזג אוויר. במקרה של גשם עוברים לחלל הטעימות בתוך היקב." },
  ],

  booking: {
    eyebrow: "ההזמנה",
    title: "בואו לטעום את הכרם",
    lead: "השאירו פרטים ונחזור אליכם לתיאום תוך יום עבודה.",
    info: [
      { k: "איפה אנחנו", v: "דרך הכרמים 1, הגליל העליון" },
      { k: "שעות פעילות", v: "ראשון עד שישי, 10:00 עד 18:00" },
      { k: "טלפון", v: "04-000-0000" },
    ],
    name: "שם מלא",
    phone: "טלפון",
    pkg: "חבילה",
    pickPkg: "בחרו חבילה",
    date: "תאריך מועדף",
    guests: "מספר אורחים",
    guestsN: (n: number) => (n === 1 ? "אורח אחד" : `${n} אורחים`),
    submit: "שלחו בקשה",
    thanks: "תודה! קיבלנו את הבקשה",
    soon: "נחזור אליכם בקרוב.",
    demo: "(זהו דף להדגמה, שום מידע לא נשלח באמת)",
  },
};

export type Content = typeof he;

const en: Content = {
  meta: {
    title: "WINIO – A Family Vineyard Since 1962",
    description: "Book a tour and tasting at the WINIO vineyard",
  },

  ui: {
    arrow: "→",
    prev: "←",
    next: "→",
    bookTasting: "Book a Tasting",
    langLabel: "Change language",
    tagline: "A family vineyard since 1962",
    demoNote: "Demo project · All details and prices are fictional",
    keepScrolling: "Keep scrolling",
    quoteMark: "“",
  },

  nav: [
    { label: "Story", target: "#story" },
    { label: "Process", target: "#process" },
    { label: "Wines", target: "#wines" },
    { label: "Tours", target: "#tours" },
    { label: "FAQ", target: "#faq" },
  ],

  marquee: ["WINIO", "A family vineyard since 1962", "Hand-harvested", "Aged in oak barrels", "Tours & tastings"],

  story: {
    eyebrow: "Our Story",
    text: "In 1962, Grandpa Yosef planted the first rows of the vineyard on a slope everyone said would never grow a thing. Today, three generations later, we still pick by hand in the early morning, and we still believe that great wine begins with a single, carefully chosen grape.",
  },

  stats: [
    { value: 1962, label: "Founded", plain: true },
    { value: 650, label: "Meters above sea level" },
    { value: 10, label: "Acres of vines" },
    { value: 30000, label: "Bottles a year" },
  ],

  band: {
    eyebrow: "Work in the Vineyard",
    title: "Every bottle begins with a single hand",
    facts: [
      { k: "Harvest", v: "By hand, every morning" },
      { k: "Vines", v: "40 years old and older" },
      { k: "Aging", v: "French oak, 18 months" },
    ],
  },

  process: {
    eyebrow: "The Process",
    title: "From Vine to Glass",
    steps: [
      { title: "Harvest", text: "By hand, in the early morning hours, while the grapes are still cool and every cluster is chosen on its own." },
      { title: "Sorting", text: "Every cluster is inspected on the sorting table. One flawed grape stays out, and only the best move on." },
      { title: "Pressing", text: "A gentle press, never crushing, to preserve the aroma and color of the grape." },
      { title: "Fermentation", text: "In steel tanks, at a carefully measured temperature, for about two weeks of patience." },
      { title: "Aging", text: "Twelve to eighteen months in French oak barrels, in the quiet darkness of the cellar." },
      { title: "Bottling", text: "Bottle after bottle, by hand, and the wine waits until it is ready for your glass." },
    ],
  },

  winesSection: {
    eyebrow: "The Collection",
    title: "Our Wines",
    filters: { all: "All", red: "Red", white: "White", rose: "Rosé" },
    body: "Body",
    tannin: "Tannins",
    acid: "Acidity",
    pairsWith: "Pairs with:",
    cta: "Taste it",
  },

  wines: [
    { id: "cab", name: "Cabernet Sauvignon", kind: "red", year: "2021", price: 168, note: "Deep and round, with notes of plum, oak and spice.", body: 5, tannin: 4, acid: 3, pairing: "Grilled meat, aged cheeses" },
    { id: "merlot", name: "Merlot Reserve", kind: "red", year: "2020", price: 142, note: "Soft and fruity, with a hint of black cherry and chocolate.", body: 4, tannin: 3, acid: 3, pairing: "Pasta, roast chicken" },
    { id: "chardonnay", name: "Chardonnay", kind: "white", year: "2022", price: 118, note: "Crisp and cool, with green apple, citrus and a touch of vanilla.", body: 3, tannin: 1, acid: 4, pairing: "Fish, soft cheeses" },
    { id: "rose", name: "Vineyard Rosé", kind: "rose", year: "2023", price: 96, note: "Light and refreshing, made for summer evenings and cheese.", body: 2, tannin: 1, acid: 4, pairing: "Salads, seafood" },
  ],

  toursSection: {
    eyebrow: "Tours & Tastings",
    title: "Choose Your Experience",
    popular: "Most Popular",
    perPerson: "per person",
    cta: "Choose package",
  },

  tours: [
    { id: "classic", name: "Classic Tasting", price: 89, duration: "60 minutes", items: ["Three estate wines", "Fresh cheeses and vegetables", "Guided by our winemaker"] },
    { id: "vineyard", name: "Vineyard Tour & Tasting", price: 149, duration: "2 hours", featured: true, items: ["A walk among the vines", "A visit to the aging barrels", "Four wines to taste", "Cheese and fruit platter"] },
    { id: "evening", name: "An Evening in the Vineyard", price: 290, duration: "3.5 hours", items: ["Sunset among the vines", "A four-course dinner", "A wine paired with every course", "A bottle to take home"] },
  ],

  testimonialsSection: {
    eyebrow: "What Our Guests Say",
    prev: "Previous",
    next: "Next",
    item: "Review",
  },

  testimonials: [
    { text: "We came for the wine and left with a whole experience. The morning walk through the vines was simply magical.", who: "Noa L." },
    { text: "The winemaker told the story of every bottle as if it were family history. The best part of our vacation.", who: "Daniel & Michal" },
    { text: "An evening in the vineyard is the perfect gift. The food, the wine, the sunset: everything was just right.", who: "Ori R." },
  ],

  faqSection: {
    eyebrow: "Questions & Answers",
    title: "Before You Visit",
  },

  faq: [
    { q: "How far in advance should I book?", a: "We recommend booking at least three days ahead, and a week ahead for weekends and holidays. We'll always try to find a spot at the last minute too." },
    { q: "Can we bring children?", a: "Absolutely. Kids get fresh grape juice and a short walk through the vines, and pay half price up to age 12." },
    { q: "Is there parking and accessibility?", a: "There is free parking next to the winery, and the route is accessible for wheelchairs and strollers." },
    { q: "Can I buy wine on site?", a: "Yes. At the end of the tasting you can buy any of our wines, and guests on the Evening in the Vineyard take home a bottle as a gift." },
    { q: "What happens if it rains?", a: "Tours run in any weather. If it rains, we move to the tasting room inside the winery." },
  ],

  booking: {
    eyebrow: "Reservations",
    title: "Come Taste the Vineyard",
    lead: "Leave your details and we'll get back to you within one business day.",
    info: [
      { k: "Where we are", v: "1 Vineyard Road, Upper Galilee" },
      { k: "Opening hours", v: "Sunday to Friday, 10:00 to 18:00" },
      { k: "Phone", v: "+972-4-000-0000" },
    ],
    name: "Full name",
    phone: "Phone",
    pkg: "Package",
    pickPkg: "Choose a package",
    date: "Preferred date",
    guests: "Number of guests",
    guestsN: (n: number) => (n === 1 ? "1 guest" : `${n} guests`),
    submit: "Send request",
    thanks: "Thank you! We've received your request",
    soon: "We'll be in touch soon.",
    demo: "(This is a demo page; no information is actually sent)",
  },
};

export const content: Record<Lang, Content> = { he, en };
