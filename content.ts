// כל הטקסטים של האתר, בעברית ובאנגלית. פרטים בדויים, לדוגמה בלבד.
// כל שפה היא אובייקט באותו מבנה בדיוק: מוסיפים טקסט בעברית, מוסיפים אותו גם באנגלית.

export type Lang = "he" | "en";
export type WineKind = "red" | "white" | "rose";
export type WineId = "cab" | "merlot" | "chardonnay" | "rose";

// פרטי העסק (בדויים) במקום אחד
export const business = {
  phone: "050-000-0000",
  phoneIntl: "+972500000000",
  whatsapp: "972500000000",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Upper+Galilee",
  siteUrl: "https://winio.example",
};

// צבעי היין (משותפים לכוס במערבול, לחלקות ולארגז)
export const wineColor: Record<WineId, string> = {
  cab: "#5c0a1c",
  merlot: "#7a1426",
  chardonnay: "#e3b85a",
  rose: "#e8798a",
};

type Wine = {
  id: WineId;
  name: string;
  kind: WineKind;
  year: string;
  price: number;
  note: string;
  body: number;
  tannin: number;
  acid: number;
  pairing: string;
  aromas: string[];
};

const he = {
  meta: {
    title: "WINIO – כרם משפחתי מאז 1962",
    description: "יקב משפחתי בגליל העליון, שלושה דורות. סיורים בכרם, טעימות, ערבי שקיעה וארגזי מתנה.",
  },

  business: {
    name: "WINIO יקב משפחתי",
    address: "דרך הכרמים 1, הגליל העליון",
    hours: "ראשון–שישי 10:00–18:00",
  },

  ui: {
    arrow: "←",
    prev: "→",
    next: "←",
    bookTasting: "הזמינו טעימה",
    langLabel: "החלפת שפה",
    tagline: "כרם משפחתי מאז 1962",
    demoNote: "אתר להדגמה. העסק, הפרטים והמחירים בדויים.",
    keepScrolling: "המשיכו לגלול",
    quoteMark: "”",
    call: "חיוג",
    whatsapp: "WhatsApp",
    close: "סגירה",
    menu: "ניווט",
    pageProgress: "התקדמות בדף",
    skip: "דלגו לתוכן",
    imageMissing: "תמונה חסרה",
  },

  loader: { label: "פותחים בקבוק", ready: "לחיים" },

  nav: [
    { label: "הסיפור", target: "#story" },
    { label: "הכרם", target: "#vineyard" },
    { label: "התהליך", target: "#process" },
    { label: "טעימה", target: "#taste" },
    { label: "היינות", target: "#wines" },
    { label: "סיורים", target: "#tours" },
    { label: "שאלות", target: "#visit" },
  ],

  marquee: ["WINIO", "כרם משפחתי מאז 1962", "קטיף ידני", "יישון בחביות אלון", "סיורים וטעימות"],

  pour: { hint: "הזיזו את העכבר על היין", hintTouch: "געו ביין" },

  story: {
    eyebrow: "הסיפור שלנו",
    text: "ב-1962 נטע סבא יוסף את השורות הראשונות של הכרם, על מדרון שכולם אמרו שלא יצמח בו כלום. היום, שלושה דורות אחר כך, אנחנו עדיין קוטפים בידיים, בשעות הבוקר, ועדיין מאמינים שיין טוב מתחיל בענב אחד שנבחר בקפידה.",
    dialLabel: "חוגת הבציר",
    dialHint: "סובבו את החוגה וחזרו בזמן",
    chapters: [
      { year: "1962", label: "1962", title: "השורות הראשונות", text: "סבא יוסף נוטע את השורות הראשונות במדרון, עם מעדר, שתי ידיים ועקשנות של מי שלא מקשיב לאף אחד.", img: "family-1962", look: "sepia" },
      { year: "1979", label: "1979", title: "התווית הראשונה", text: "הבציר הראשון שנמכר בבקבוק עם תווית. את התוויות הדביקו ביד, ליד שולחן המטבח, כל המשפחה.", img: "family-1962", look: "faded" },
      { year: "1994", label: "1994", title: "המרתף בסלע", text: "דליה, הדור השני, חופרת את המרתף בתוך הסלע. שם, בקור ובחושך, היין לומד לחכות.", img: "family-1994", look: "plain" },
      { year: "2008", label: "2008", title: "החביות מצרפת", text: "החביות הראשונות מאלון צרפתי מגיעות ליקב. מעכשיו כל אדום נח בהן 18 חודשים.", img: "family-1994", look: "warm" },
      { year: "today", label: "היום", title: "הדור השלישי", text: "הדור השלישי, 30,000 בקבוקים בשנה, ועדיין קוטפים ביד, כל בוקר, בשעה שהענבים עוד קרירים.", img: "family-today", look: "plain" },
    ],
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

  vineyard: {
    lead: "ארבע חלקות על מדרון אחד. לכל אחת אדמה, שמש ורוח משלה, ולכן גם יין משלה. בחרו חלקה במפה.",
    mapLabel: "מפת החלקות של הכרם",
    pickPlot: "בחרו חלקה",
    variety: "זן",
    age: "גיל הגפנים",
    altitude: "גובה",
    soil: "קרקע",
    wineLink: "היין שיוצא ממנה",
    plots: [
      { id: "cab", name: "המדרון העליון", variety: "קברנה סוביניון", age: "61 שנה", altitude: "680 מ'", soil: "טרה רוסה על גיר", note: "השורות של סבא יוסף. הכי הרבה שמש, הכי מעט מים." },
      { id: "merlot", name: "הטרסה האמצעית", variety: "מרלו", age: "34 שנה", altitude: "650 מ'", soil: "חרסית אדומה", note: "אדמה כבדה שמחזיקה מים, ענבים רכים ועגולים." },
      { id: "chardonnay", name: "המפנה הצפוני", variety: "שרדונה", age: "22 שנה", altitude: "640 מ'", soil: "גיר לבן ואבנים", note: "צל של אחר הצהריים ורוח מהצפון. כאן נשמרת החמיצות." },
      { id: "rose", name: "כרם הגרנאש", variety: "גרנאש", age: "15 שנה", altitude: "620 מ'", soil: "חול ובזלת", note: "החלקה הצעירה, ליד הוואדי. ענבים בהירים ופירותיים." },
    ] as { id: WineId; name: string; variety: string; age: string; altitude: string; soil: string; note: string }[],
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
    alts: ["קוטפים אשכולות ענבים כהים בכרם עם שחר", "ענבים טריים בדרך למכבש העץ", "שורות של חביות אלון במרתף האבן"],
  },

  taste: {
    eyebrow: "איך טועמים",
    title: "ארבעה רגעים בכוס אחת",
    lead: "ככה מלמד היינן שלנו בכל טעימה. נסו בעצמכם, כאן על המסך.",
    pick: "בחרו יין",
    glassLabel: "כוס יין. גררו במעגלים כדי לערבל",
    dragHint: "גררו במעגלים על הכוס",
    swirlForMe: "ערבלו בשבילי",
    sip: "ללגום",
    sipAgain: "עוד לגימה",
    aromasTitle: "בכוס עכשיו:",
    steps: [
      { k: "look", title: "מסתכלים", text: "מטים את הכוס מול האור. הצבע מספר את הגיל: סגול צעיר, לבנה של שנים." },
      { k: "swirl", title: "מערבלים", text: "כמה סיבובים קטנים. היין מטפס על הדופן, ופוגש אוויר." },
      { k: "smell", title: "מריחים", text: "האף בתוך הכוס. הניחוחות עולים, אחד אחרי השני." },
      { k: "sip", title: "לוגמים", text: "לגימה קטנה, משאירים רגע על הלשון. עכשיו מרגישים את הגוף." },
    ],
  },

  winesSection: {
    eyebrow: "המרתף",
    title: "היינות שלנו",
    lead: "ארבעה בקבוקים על מדף האבן. הזיזו את הנר, ובחרו בקבוק.",
    leadTouch: "ארבעה בקבוקים על מדף האבן. גררו את הנר, והקישו על בקבוק.",
    filters: { all: "הכול", red: "אדום", white: "לבן", rose: "רוזה" } as Record<"all" | WineKind, string>,
    body: "גוף",
    tannin: "טאנינים",
    acid: "חמיצות",
    pairsWith: "מתאים עם:",
    cta: "לטעימה",
    vintage: "בציר",
    tastingNotes: "דף טעימות",
    open: "פתחו את",
  },

  wines: [
    { id: "cab", name: "קברנה סוביניון", kind: "red", year: "2021", price: 168, note: "עמוק ועגול, עם ניחוחות שזיף, עץ אלון ותבלינים.", body: 5, tannin: 4, acid: 3, pairing: "בשר צלוי, גבינות קשות", aromas: ["שזיף", "דובדבן שחור", "אלון", "טבק"] },
    { id: "merlot", name: "מרלו רזרב", kind: "red", year: "2020", price: 142, note: "רך ופירותי, עם נגיעה של דובדבן שחור ושוקולד.", body: 4, tannin: 3, acid: 3, pairing: "פסטה, עוף בתנור", aromas: ["דובדבן", "שוקולד", "סיגלית"] },
    { id: "chardonnay", name: "שרדונה", kind: "white", year: "2022", price: 118, note: "רענן וקריר, עם תפוח ירוק, הדרים ונגיעת וניל.", body: 3, tannin: 1, acid: 4, pairing: "דגים, גבינות רכות", aromas: ["תפוח ירוק", "הדרים", "וניל"] },
    { id: "rose", name: "רוזה הכרם", kind: "rose", year: "2023", price: 96, note: "קליל ורענן, מתאים לערב קיצי ולגבינות.", body: 2, tannin: 1, acid: 4, pairing: "סלטים, פירות ים", aromas: ["תות", "אשכולית", "ורדים"] },
  ] as Wine[],

  gifts: {
    eyebrow: "ארגז מהיקב",
    title: "ממלאים ארגז, שולחים חיוך",
    lead: "הקישו על בקבוק והוא נכנס לארגז. 3 או 6 מקומות, מתנה ארוזה בעץ עם WINIO חרוט.",
    size: "גודל הארגז",
    slots: (n: number) => `${n} בקבוקים`,
    add: "הוסיפו",
    remove: "הוציאו מהארגז",
    full: "הארגז מלא",
    empty: "הארגז מחכה לבקבוק הראשון",
    discount: "10% הנחה בארגז",
    total: "סה״כ",
    cta: "להזמין את הארגז",
    crateLabel: "ארגז עץ",
    club: {
      title: "מועדון היקב",
      text: "ארבעה משלוחים בשנה, ישר מהמרתף. חברי המועדון מזמינים ראשונים מהבציר החדש ומוזמנים לערב הבציר בכרם.",
      cta: "הצטרפו למועדון",
    },
  },

  toursSection: {
    eyebrow: "סיורים וטעימות",
    title: "יום ביקב",
    lead: "השמש עוברת מעל הכרם, ולכל שעה חוויה משלה. בחרו שעה.",
    popular: "הכי פופולרי",
    perPerson: "לאדם",
    cta: "בחרו חבילה",
    sunLabel: "בחירת חוויה לפי שעה ביום",
  },

  tours: [
    { id: "classic", name: "טעימה קלאסית", time: "10:00", price: 89, duration: "60 דקות", items: ["שלושה יינות מהיקב", "גבינות וירקות טריים", "הסבר מפי היינן"], alt: "שולחן טעימות מואר באור בוקר" },
    { id: "vineyard", name: "סיור בכרם וטעימה", time: "13:00", price: 149, duration: "שעתיים", featured: true, items: ["סיור בין הגפנים", "ביקור בחביות היישון", "ארבעה יינות לטעימה", "מארז גבינות ופירות"], alt: "שורות הכרם מלמעלה באור צהריים" },
    { id: "evening", name: "ערב בכרם", time: "18:30", price: 290, duration: "3.5 שעות", items: ["שקיעה בין הגפנים", "ארוחה בת ארבע מנות", "יין מותאם לכל מנה", "בקבוק מתנה לבית"], alt: "שולחן ערוך בין הגפנים בשקיעה" },
  ] as { id: string; name: string; time: string; price: number; duration: string; featured?: boolean; items: string[]; alt: string }[],

  testimonialsSection: {
    eyebrow: "ספר האורחים",
    title: "מה כתבו לנו",
    rating: "4.9",
    ratingText: "מאות אורחים בשנה",
    prev: "הדף הקודם",
    next: "הדף הבא",
    item: "דף",
    dragHint: "גררו את פינת הדף",
  },

  testimonials: [
    { text: "הגענו בשביל היין ויצאנו עם חוויה שלמה. הסיור בין הגפנים בבוקר היה פשוט קסום.", who: "נועה ל.", when: "אביב" },
    { text: "היינן סיפר על כל בקבוק כאילו הוא סיפור משפחתי. הכי כיף שהיה לנו בחופשה.", who: "דניאל ומיכל", when: "קיץ" },
    { text: "ערב בכרם הוא מתנה מושלמת. האוכל, היין והשקיעה, הכול היה במקום.", who: "אורי ר.", when: "סתיו" },
    { text: "הזמנו ארגז של שישה ליום ההולדת של אבא. הוא עדיין מספר על המכתב שהיה בפנים.", who: "שירה ק.", when: "חורף" },
    { text: "באנו עם הילדים בלי ציפיות. הם קטפו ענבים, אנחנו טעמנו, וכולם רצו להישאר.", who: "משפחת אלון", when: "בציר" },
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

  visit: {
    title: "איך מגיעים",
    mapLabel: "מפה מסוגננת של הדרך ליקב בגליל העליון",
    winery: "היקב",
    road: "דרך הכרמים",
    items: [
      { k: "כתובת", v: "דרך הכרמים 1, הגליל העליון" },
      { k: "שעות", v: "ראשון–שישי 10:00–18:00" },
      { k: "חניה", v: "חינם, צמוד ליקב" },
      { k: "נגישות", v: "מסלול נגיש לכיסאות גלגלים ועגלות" },
      { k: "ילדים", v: "מתאים לילדים, מיץ ענבים על חשבוננו" },
    ],
    navigate: "ניווט ליקב",
  },

  booking: {
    eyebrow: "ההזמנה",
    title: "בואו לטעום את הכרם",
    lead: "השאירו פרטים ונחזור אליכם לתיאום תוך יום עבודה.",
    info: [
      { k: "איפה אנחנו", v: "דרך הכרמים 1, הגליל העליון" },
      { k: "שעות פעילות", v: "ראשון עד שישי, 10:00 עד 18:00" },
      { k: "טלפון", v: "050-000-0000" },
    ],
    name: "שם מלא",
    phone: "טלפון",
    pkg: "חבילה",
    pickPkg: "בחרו חבילה",
    gift: "ארגז מתנה",
    date: "תאריך מועדף",
    guests: "מספר אורחים",
    guestsN: (n: number) => (n === 1 ? "אורח אחד" : `${n} אורחים`),
    note: "הערה (לא חובה)",
    notePh: "יום הולדת, אלרגיות, מה שתרצו שנדע",
    submit: "שלחו בקשה",
    sending: "שולחים…",
    thanks: "תודה! קיבלנו את הבקשה",
    reserved: "שמורה לכם כוס",
    soon: "נחזור אליכם בקרוב לתיאום.",
    demo: "(זהו דף להדגמה, שום מידע לא נשלח באמת)",
    again: "בקשה נוספת",
    errName: "נשמח לדעת איך קוראים לכם",
    errPhone: "מספר טלפון ישראלי, למשל 050-1234567",
    errDate: "בחרו תאריך מהיום והלאה",
    errGeneric: "משהו השתבש. נסו שוב או שלחו לנו WhatsApp.",
    whatsappCta: "WhatsApp עם הודעה מוכנה",
    callCta: "חיוג ליקב",
    waMsg: (pkg: string) => (pkg ? `שלום WINIO, אשמח לתאם ${pkg}.` : "שלום WINIO, אשמח לתאם טעימה ביקב."),
    giftList: (list: string) => `ארגז מתנה: ${list}`,
  },

  footer: {
    note: "יין טוב מחכה. אנחנו גם.",
  },
};

export type Content = typeof he;

const en: Content = {
  meta: {
    title: "WINIO – A Family Vineyard Since 1962",
    description: "A three-generation family winery in the Upper Galilee. Vineyard tours, tastings, sunset dinners and gift crates.",
  },

  business: {
    name: "WINIO Family Winery",
    address: "1 Vineyard Road, Upper Galilee",
    hours: "Sun–Fri 10:00–18:00",
  },

  ui: {
    arrow: "→",
    prev: "←",
    next: "→",
    bookTasting: "Book a Tasting",
    langLabel: "Change language",
    tagline: "A family vineyard since 1962",
    demoNote: "Demo website. The business, details and prices are fictional.",
    keepScrolling: "Keep scrolling",
    quoteMark: "“",
    call: "Call",
    whatsapp: "WhatsApp",
    close: "Close",
    menu: "Navigation",
    pageProgress: "Page progress",
    skip: "Skip to content",
    imageMissing: "Image missing",
  },

  loader: { label: "Uncorking", ready: "Cheers" },

  nav: [
    { label: "Story", target: "#story" },
    { label: "Vineyard", target: "#vineyard" },
    { label: "Process", target: "#process" },
    { label: "Tasting", target: "#taste" },
    { label: "Wines", target: "#wines" },
    { label: "Tours", target: "#tours" },
    { label: "FAQ", target: "#visit" },
  ],

  marquee: ["WINIO", "A family vineyard since 1962", "Hand-harvested", "Aged in oak barrels", "Tours & tastings"],

  pour: { hint: "Move your cursor over the wine", hintTouch: "Touch the wine" },

  story: {
    eyebrow: "Our Story",
    text: "In 1962, Grandpa Yosef planted the first rows of the vineyard on a slope everyone said would never grow a thing. Today, three generations later, we still pick by hand in the early morning, and we still believe that great wine begins with a single, carefully chosen grape.",
    dialLabel: "Vintage dial",
    dialHint: "Turn the dial and go back in time",
    chapters: [
      { year: "1962", label: "1962", title: "The first rows", text: "Grandpa Yosef plants the first rows on the slope, with a hoe, two hands and the stubbornness of a man who listens to no one.", img: "family-1962", look: "sepia" },
      { year: "1979", label: "1979", title: "The first label", text: "The first vintage sold in a labelled bottle. The whole family glued the labels on by hand, around the kitchen table.", img: "family-1962", look: "faded" },
      { year: "1994", label: "1994", title: "A cellar in the rock", text: "Dalia, the second generation, digs the cellar into the bedrock. There, in the cool and the dark, the wine learns to wait.", img: "family-1994", look: "plain" },
      { year: "2008", label: "2008", title: "Barrels from France", text: "The first French oak barrels arrive. From now on every red rests in them for eighteen months.", img: "family-1994", look: "warm" },
      { year: "today", label: "Today", title: "The third generation", text: "The third generation, 30,000 bottles a year, and we still pick by hand every morning, while the grapes are cool.", img: "family-today", look: "plain" },
    ],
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

  vineyard: {
    lead: "Four plots on one hillside. Each has its own soil, sun and wind, and so its own wine. Pick a plot on the map.",
    mapLabel: "Map of the vineyard plots",
    pickPlot: "Pick a plot",
    variety: "Variety",
    age: "Vine age",
    altitude: "Altitude",
    soil: "Soil",
    wineLink: "The wine it makes",
    plots: [
      { id: "cab", name: "The Upper Slope", variety: "Cabernet Sauvignon", age: "61 years", altitude: "680 m", soil: "Terra rossa on limestone", note: "Grandpa Yosef's rows. The most sun and the least water." },
      { id: "merlot", name: "The Middle Terrace", variety: "Merlot", age: "34 years", altitude: "650 m", soil: "Red clay", note: "Heavy soil that holds water, for soft and rounded grapes." },
      { id: "chardonnay", name: "The North Face", variety: "Chardonnay", age: "22 years", altitude: "640 m", soil: "White chalk and stones", note: "Afternoon shade and a northern breeze. This is where the freshness lives." },
      { id: "rose", name: "The Grenache Block", variety: "Grenache", age: "15 years", altitude: "620 m", soil: "Sand and basalt", note: "The young plot by the wadi. Light, fruity grapes." },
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
    alts: ["Picking dark grape clusters in the vineyard at dawn", "Fresh grapes on their way to the wooden press", "Rows of oak barrels in the stone cellar"],
  },

  taste: {
    eyebrow: "How to Taste",
    title: "Four moments in one glass",
    lead: "This is how our winemaker teaches every tasting. Try it yourself, right here on the screen.",
    pick: "Pick a wine",
    glassLabel: "A wine glass. Drag in circles to swirl it",
    dragHint: "Drag in circles on the glass",
    swirlForMe: "Swirl it for me",
    sip: "Take a sip",
    sipAgain: "Another sip",
    aromasTitle: "In the glass now:",
    steps: [
      { k: "look", title: "Look", text: "Tilt the glass against the light. The colour tells the age: young purple, brick with the years." },
      { k: "swirl", title: "Swirl", text: "A few small circles. The wine climbs the wall and meets the air." },
      { k: "smell", title: "Smell", text: "Nose into the glass. The aromas rise, one after another." },
      { k: "sip", title: "Sip", text: "A small sip, held on the tongue for a moment. Now you feel the body." },
    ],
  },

  winesSection: {
    eyebrow: "The Cellar",
    title: "Our Wines",
    lead: "Four bottles on a stone shelf. Move the candle, then pick a bottle.",
    leadTouch: "Four bottles on a stone shelf. Drag the candle, then tap a bottle.",
    filters: { all: "All", red: "Red", white: "White", rose: "Rosé" },
    body: "Body",
    tannin: "Tannins",
    acid: "Acidity",
    pairsWith: "Pairs with:",
    cta: "Taste it",
    vintage: "Vintage",
    tastingNotes: "Tasting notes",
    open: "Open",
  },

  wines: [
    { id: "cab", name: "Cabernet Sauvignon", kind: "red", year: "2021", price: 168, note: "Deep and round, with notes of plum, oak and spice.", body: 5, tannin: 4, acid: 3, pairing: "Grilled meat, aged cheeses", aromas: ["Plum", "Black cherry", "Oak", "Tobacco"] },
    { id: "merlot", name: "Merlot Reserve", kind: "red", year: "2020", price: 142, note: "Soft and fruity, with a hint of black cherry and chocolate.", body: 4, tannin: 3, acid: 3, pairing: "Pasta, roast chicken", aromas: ["Cherry", "Chocolate", "Violet"] },
    { id: "chardonnay", name: "Chardonnay", kind: "white", year: "2022", price: 118, note: "Crisp and cool, with green apple, citrus and a touch of vanilla.", body: 3, tannin: 1, acid: 4, pairing: "Fish, soft cheeses", aromas: ["Green apple", "Citrus", "Vanilla"] },
    { id: "rose", name: "Vineyard Rosé", kind: "rose", year: "2023", price: 96, note: "Light and refreshing, made for summer evenings and cheese.", body: 2, tannin: 1, acid: 4, pairing: "Salads, seafood", aromas: ["Strawberry", "Grapefruit", "Rose petals"] },
  ],

  gifts: {
    eyebrow: "A Crate from the Winery",
    title: "Fill a crate, send a smile",
    lead: "Tap a bottle and it drops into the crate. Three or six slots, gift-wrapped in wood with WINIO burned in.",
    size: "Crate size",
    slots: (n: number) => `${n} bottles`,
    add: "Add",
    remove: "Take out of the crate",
    full: "The crate is full",
    empty: "The crate is waiting for its first bottle",
    discount: "10% off by the crate",
    total: "Total",
    cta: "Order this crate",
    crateLabel: "Wooden crate",
    club: {
      title: "The Cellar Club",
      text: "Four deliveries a year, straight from the cellar. Members order first from each new vintage and are invited to our harvest evening in the vineyard.",
      cta: "Join the club",
    },
  },

  toursSection: {
    eyebrow: "Tours & Tastings",
    title: "A Day at the Winery",
    lead: "The sun crosses the vineyard, and every hour has its own experience. Pick an hour.",
    popular: "Most Popular",
    perPerson: "per person",
    cta: "Choose package",
    sunLabel: "Choose an experience by time of day",
  },

  tours: [
    { id: "classic", name: "Classic Tasting", time: "10:00", price: 89, duration: "60 minutes", items: ["Three estate wines", "Fresh cheeses and vegetables", "Guided by our winemaker"], alt: "A tasting table in soft morning light" },
    { id: "vineyard", name: "Vineyard Tour & Tasting", time: "13:00", price: 149, duration: "2 hours", featured: true, items: ["A walk among the vines", "A visit to the aging barrels", "Four wines to taste", "Cheese and fruit platter"], alt: "Vineyard rows from above in midday light" },
    { id: "evening", name: "An Evening in the Vineyard", time: "18:30", price: 290, duration: "3.5 hours", items: ["Sunset among the vines", "A four-course dinner", "A wine paired with every course", "A bottle to take home"], alt: "A table set among the vines at sunset" },
  ],

  testimonialsSection: {
    eyebrow: "The Guest Book",
    title: "What our guests wrote",
    rating: "4.9",
    ratingText: "Hundreds of guests a year",
    prev: "Previous page",
    next: "Next page",
    item: "Page",
    dragHint: "Drag the page corner",
  },

  testimonials: [
    { text: "We came for the wine and left with a whole experience. The morning walk through the vines was simply magical.", who: "Noa L.", when: "Spring" },
    { text: "The winemaker told the story of every bottle as if it were family history. The best part of our vacation.", who: "Daniel & Michal", when: "Summer" },
    { text: "An evening in the vineyard is the perfect gift. The food, the wine, the sunset: everything was just right.", who: "Ori R.", when: "Autumn" },
    { text: "We ordered a crate of six for Dad's birthday. He still talks about the handwritten note inside.", who: "Shira K.", when: "Winter" },
    { text: "We came with the kids and no expectations. They picked grapes, we tasted, and nobody wanted to leave.", who: "The Alon family", when: "Harvest" },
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

  visit: {
    title: "Getting here",
    mapLabel: "A stylised map of the road to the winery in the Upper Galilee",
    winery: "The winery",
    road: "Vineyard Road",
    items: [
      { k: "Address", v: "1 Vineyard Road, Upper Galilee" },
      { k: "Hours", v: "Sun–Fri 10:00–18:00" },
      { k: "Parking", v: "Free, right by the winery" },
      { k: "Access", v: "Step-free route for wheelchairs and strollers" },
      { k: "Kids", v: "Kid-friendly, grape juice on the house" },
    ],
    navigate: "Navigate to the winery",
  },

  booking: {
    eyebrow: "Reservations",
    title: "Come Taste the Vineyard",
    lead: "Leave your details and we'll get back to you within one business day.",
    info: [
      { k: "Where we are", v: "1 Vineyard Road, Upper Galilee" },
      { k: "Opening hours", v: "Sunday to Friday, 10:00 to 18:00" },
      { k: "Phone", v: "050-000-0000" },
    ],
    name: "Full name",
    phone: "Phone",
    pkg: "Package",
    pickPkg: "Choose a package",
    gift: "Gift crate",
    date: "Preferred date",
    guests: "Number of guests",
    guestsN: (n: number) => (n === 1 ? "1 guest" : `${n} guests`),
    note: "Note (optional)",
    notePh: "A birthday, allergies, anything we should know",
    submit: "Send request",
    sending: "Sending…",
    thanks: "Thank you! We've received your request",
    reserved: "A glass is waiting for you",
    soon: "We'll be in touch soon to confirm.",
    demo: "(This is a demo page; no information is actually sent)",
    again: "Another request",
    errName: "Please tell us your name",
    errPhone: "An Israeli phone number, e.g. 050-1234567",
    errDate: "Pick a date from today onwards",
    errGeneric: "Something went wrong. Try again or message us on WhatsApp.",
    whatsappCta: "WhatsApp with a ready message",
    callCta: "Call the winery",
    waMsg: (pkg: string) => (pkg ? `Hi WINIO, I'd like to book: ${pkg}.` : "Hi WINIO, I'd like to book a tasting at the winery."),
    giftList: (list: string) => `Gift crate: ${list}`,
  },

  footer: {
    note: "Good wine waits. So do we.",
  },
};

export const content: Record<Lang, Content> = { he, en };
