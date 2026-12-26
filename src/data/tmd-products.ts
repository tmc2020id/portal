import type { Locale } from "@/i18n/config";

// Information pages for TMC's own TMD brand (/products/<slug>): specs, set-up and
// support, without prices. The QR codes printed on the boxes will point here, so
// a slug must not change once its page is live.
//
// Figures come from the maker's datasheets and match the text on the boxes.

type SpecRow = { label: string; value: string };

type ProductText = {
  metaTitle: string;
  name: string;
  tagline: string;
  summary: string;
  imageAlt: string;
  facts: Array<{ value: string; label: string }>;
  specs: SpecRow[];
};

export type TmdProduct = {
  slug: string;
  model: string;
  // product.template id in Odoo. The store link shows only while it is published.
  odooId: number;
  image: { src: string; width: number; height: number };
  // Share card for WhatsApp and Facebook, 1200x630.
  shareImage: string;
  text: Record<Locale, ProductText>;
};

type SwitchFigures = {
  speeds: string;
  standards: string;
  capacity: string;
  forwarding: Record<Locale, string>;
  memory: Record<Locale, string>;
  jumbo?: Record<Locale, string>;
};

// The two switches differ only in speed, so everything else is written once.
function switchSpecs(model: string, figures: SwitchFigures): Record<Locale, SpecRow[]> {
  return {
    ar: [
      { label: "الموديل", value: model },
      { label: "المنافذ", value: `8 منافذ RJ45 بسرعة ${figures.speeds} ميجابت` },
      { label: "التفاوض التلقائي", value: "على السرعة، وعلى Half/Full Duplex، و Auto MDI/MDIX" },
      { label: "المعايير", value: figures.standards },
      { label: "سعة التبديل", value: figures.capacity },
      { label: "معدل التمرير", value: figures.forwarding.ar },
      { label: "طريقة التمرير", value: "Store-and-Forward" },
      { label: "جدول عناوين MAC", value: "4K" },
      { label: "ذاكرة الحزم", value: figures.memory.ar },
      ...(figures.jumbo ? [{ label: "Jumbo Frame", value: figures.jumbo.ar }] : []),
      { label: "وضع VLAN", value: "بزر واحد: المنفذ 1 للراوتر، والمنافذ 2 إلى 8 معزولة عن بعضها" },
      { label: "طول الكابل", value: "حتى 100 متر لكل منفذ" },
      { label: "المؤشرات الضوئية", value: "مؤشر للطاقة، ومؤشر للاتصال والنشاط لكل منفذ" },
      { label: "مدخل الطاقة", value: "من 5 إلى 24 فولت تيار مستمر (DC)" },
      { label: "استهلاك الطاقة", value: "3 واط كحد أقصى" },
      { label: "التبريد", value: "طبيعي بلا مروحة" },
      { label: "حرارة التشغيل", value: "من ‎-20 إلى 55 درجة مئوية" },
      { label: "حرارة التخزين", value: "من ‎-40 إلى 85 درجة مئوية" },
      { label: "رطوبة التشغيل", value: "من 5% إلى 95% من دون تكاثف" },
    ],
    en: [
      { label: "Model", value: model },
      { label: "Ports", value: `8 x RJ45, ${figures.speeds} Mbps` },
      { label: "Auto-negotiation", value: "Speed, half/full duplex and auto MDI/MDIX" },
      { label: "Standards", value: figures.standards },
      { label: "Switching capacity", value: figures.capacity },
      { label: "Forwarding rate", value: figures.forwarding.en },
      { label: "Forwarding method", value: "Store-and-forward" },
      { label: "MAC address table", value: "4K" },
      { label: "Packet memory", value: figures.memory.en },
      ...(figures.jumbo ? [{ label: "Jumbo frame", value: figures.jumbo.en }] : []),
      { label: "VLAN mode", value: "One button: port 1 for the router, ports 2 to 8 isolated from each other" },
      { label: "Cable length", value: "Up to 100 m per port" },
      { label: "LED indicators", value: "Power, plus link/activity for each port" },
      { label: "Power input", value: "5 to 24 V DC" },
      { label: "Power consumption", value: "3 W maximum" },
      { label: "Cooling", value: "Natural, no fan" },
      { label: "Operating temperature", value: "-20 to 55 °C" },
      { label: "Storage temperature", value: "-40 to 85 °C" },
      { label: "Operating humidity", value: "5% to 95%, non-condensing" },
    ],
  };
}

const gigabitSpecs = switchSpecs("TMD-SW08G", {
  speeds: "10/100/1000",
  standards: "IEEE 802.3, 802.3u, 802.3ab, 802.3x",
  capacity: "16 Gbps",
  forwarding: { ar: "11.9 مليون حزمة في الثانية", en: "11.9 Mpps" },
  memory: { ar: "1.5 ميجابت", en: "1.5 Mbit" },
  jumbo: { ar: "9216 بايت", en: "9216 bytes" },
});

const fastEthernetSpecs = switchSpecs("TMD-SW08F", {
  speeds: "10/100",
  standards: "IEEE 802.3, 802.3u, 802.3x",
  capacity: "1.6 Gbps",
  forwarding: { ar: "1.19 مليون حزمة في الثانية", en: "1.19 Mpps" },
  memory: { ar: "1 ميجابت", en: "1 Mbit" },
});

export const tmdProducts: TmdProduct[] = [
  {
    slug: "tmd-sw08g",
    model: "TMD-SW08G",
    odooId: 84,
    image: { src: "/products/tmd-sw08g.webp", width: 1069, height: 448 },
    shareImage: "/products/tmd-sw08g-og.png?v=1",
    text: {
      ar: {
        metaTitle: "سويتش TMD-SW08G: ‏8 منافذ جيجابت مع VLAN | TMC SMART",
        name: "سويتش جيجابت 8 منافذ",
        tagline: "8 منافذ جيجابت، ووضع VLAN بزر واحد",
        summary:
          "وصّله بالراوتر فيعمل مباشرة، من دون أي إعداد. يناسب نقل الملفات الكبيرة، وعدة كاميرات عالية الدقة، وخطوط الإنترنت الأسرع من 100 ميجابت.",
        imageAlt: "سويتش TMD-SW08G أسود بثمانية منافذ شبكة",
        facts: [
          { value: "1000 Mbps", label: "سرعة كل منفذ" },
          { value: "VLAN", label: "عزل المنافذ بزر واحد" },
          { value: "5–24V", label: "مدخل طاقة واسع" },
          { value: "بلا مروحة", label: "تبريد طبيعي وصامت" },
        ],
        specs: gigabitSpecs.ar,
      },
      en: {
        metaTitle: "TMD-SW08G: 8-port gigabit switch with VLAN | TMC SMART",
        name: "8-port gigabit switch",
        tagline: "8 gigabit ports, with one-button VLAN mode",
        summary:
          "Connect it to your router and it works, with nothing to set up. A good fit for large file transfers, several high-resolution cameras and internet lines faster than 100 Mbps.",
        imageAlt: "Black TMD-SW08G switch with eight network ports",
        facts: [
          { value: "1000 Mbps", label: "speed of each port" },
          { value: "VLAN", label: "port isolation with one button" },
          { value: "5–24V", label: "wide power input" },
          { value: "Fanless", label: "natural, silent cooling" },
        ],
        specs: gigabitSpecs.en,
      },
    },
  },
  {
    slug: "tmd-sw08f",
    model: "TMD-SW08F",
    odooId: 345,
    image: { src: "/products/tmd-sw08f.webp", width: 1363, height: 570 },
    shareImage: "/products/tmd-sw08f-og.png?v=1",
    text: {
      ar: {
        metaTitle: "سويتش TMD-SW08F: ‏8 منافذ 100 ميجابت مع VLAN | TMC SMART",
        name: "سويتش 8 منافذ 10/100",
        tagline: "8 منافذ 100 ميجابت، ووضع VLAN بزر واحد",
        summary:
          "وصّله بالراوتر فيعمل مباشرة، من دون أي إعداد. حل اقتصادي لتوزيع الإنترنت وتوصيل الكمبيوترات والطابعات والكاميرات في البيت أو المكتب.",
        imageAlt: "سويتش TMD-SW08F أبيض بثمانية منافذ شبكة",
        facts: [
          { value: "100 Mbps", label: "سرعة كل منفذ" },
          { value: "VLAN", label: "عزل المنافذ بزر واحد" },
          { value: "5–24V", label: "مدخل طاقة واسع" },
          { value: "بلا مروحة", label: "تبريد طبيعي وصامت" },
        ],
        specs: fastEthernetSpecs.ar,
      },
      en: {
        metaTitle: "TMD-SW08F: 8-port 10/100 switch with VLAN | TMC SMART",
        name: "8-port 10/100 switch",
        tagline: "8 ports at 100 Mbps, with one-button VLAN mode",
        summary:
          "Connect it to your router and it works, with nothing to set up. An economical way to share internet and connect computers, printers and cameras at home or in the office.",
        imageAlt: "White TMD-SW08F switch with eight network ports",
        facts: [
          { value: "100 Mbps", label: "speed of each port" },
          { value: "VLAN", label: "port isolation with one button" },
          { value: "5–24V", label: "wide power input" },
          { value: "Fanless", label: "natural, silent cooling" },
        ],
        specs: fastEthernetSpecs.en,
      },
    },
  },
];

export const tmdProductPath = (slug: string) => `/products/${slug}`;

export const findTmdProduct = (slug: string) =>
  tmdProducts.find((product) => product.slug === slug);

type ProductPageLabels = {
  eyebrow: string;
  askWhatsApp: string;
  whatsAppMessage: (model: string) => string;
  viewInStore: string;
  setupTitle: string;
  setup: Array<{ title: string; body: string }>;
  vlanTitle: string;
  vlanIntro: string;
  vlanModes: Array<{ title: string; body: string; isolated: boolean }>;
  vlanNote: string;
  routerPort: string;
  specsTitle: string;
  supportTitle: string;
  support: Array<{ title: string; body: string; link?: { href: string; label: string } }>;
  otherTitle: string;
  listTitle: string;
  listBody: string;
};

export const productPageLabels: Record<Locale, ProductPageLabels> = {
  ar: {
    eyebrow: "منتجات TMD",
    askWhatsApp: "اسألنا على واتساب",
    whatsAppMessage: (model) => `مرحبًا TMC، عندي سؤال عن السويتش ${model}.`,
    viewInStore: "موجود في متجرنا",
    setupTitle: "التركيب في ثلاث خطوات",
    setup: [
      {
        title: "وصّل الكهرباء",
        body: "المحوّل غير مرفق. استعمل محوّل راوتر عادي 12 فولت، فيضيء مؤشر الطاقة.",
      },
      {
        title: "وصّل الراوتر",
        body: "صِل كابل الشبكة من الراوتر إلى المنفذ 1. هكذا يعمل السويتش في الوضعين، العادي و VLAN.",
      },
      {
        title: "وصّل أجهزتك",
        body: "صِل الكمبيوترات والكاميرات ونقاط الواي فاي بالمنافذ 2 إلى 8. يضيء مؤشر كل منفذ عندما يتصل جهازه.",
      },
    ],
    vlanTitle: "ماذا يفعل زر VLAN؟",
    vlanIntro: "يحدد الزر إن كانت الأجهزة الموصولة بالسويتش ترى بعضها أم لا. الإنترنت يصل إلى الجميع في الحالتين.",
    vlanModes: [
      {
        title: "الوضع العادي",
        body: "كل المنافذ ترى بعضها. اختره للبيت والمكتب، عندما تريد الوصول إلى طابعة أو مسجّل كاميرات أو ملفات مشتركة.",
        isolated: false,
      },
      {
        title: "وضع VLAN",
        body: "كل منفذ من 2 إلى 8 يرى المنفذ 1 فقط. اختره لتوزيع الإنترنت على مشتركين أو شقق أو غرف لا يجب أن ترى أجهزة بعضها.",
        isolated: true,
      },
    ],
    vlanNote:
      "إذا لم يعد جهاز يرى الطابعة أو مسجّل الكاميرات على السويتش نفسه، فتأكد أولًا أن زر VLAN ليس مفعّلًا.",
    routerPort: "راوتر",
    specsTitle: "المواصفات",
    supportTitle: "الكفالة والدعم",
    support: [
      {
        title: "كفالة مصنع",
        body: "تغطي الكفالة عيوب التصنيع. احتفظ بالفاتورة، وأحضر المنتج أو أرسله معها عند طلب الكفالة.",
        link: { href: "/return-policy", label: "سياسة الإرجاع والكفالة" },
      },
      {
        title: "تحتاج مساعدة؟",
        body: "راسلنا على واتساب واكتب اسم الموديل، ويساعدك فريقنا في التركيب أو اختيار الوضع المناسب.",
      },
    ],
    otherTitle: "الموديل الآخر",
    listTitle: "منتجات TMD",
    listBody: "علامتنا الخاصة. افتح المنتج لقراءة مواصفاته وطريقة تركيبه.",
  },
  en: {
    eyebrow: "TMD products",
    askWhatsApp: "Ask us on WhatsApp",
    whatsAppMessage: (model) => `Hello TMC, I have a question about the ${model} switch.`,
    viewInStore: "Available in our store",
    setupTitle: "Set up in three steps",
    setup: [
      {
        title: "Connect the power",
        body: "The adapter is not included. Use a standard 12 V router adapter, and the power light turns on.",
      },
      {
        title: "Connect the router",
        body: "Run a network cable from the router to port 1. The switch then works in both normal and VLAN mode.",
      },
      {
        title: "Connect your devices",
        body: "Plug computers, cameras and Wi-Fi access points into ports 2 to 8. Each port's light turns on when its device connects.",
      },
    ],
    vlanTitle: "What does the VLAN button do?",
    vlanIntro:
      "It decides whether the devices on the switch can see each other. Internet reaches all of them either way.",
    vlanModes: [
      {
        title: "Normal mode",
        body: "All ports see each other. Choose it at home or in the office, when you need a shared printer, camera recorder or files.",
        isolated: false,
      },
      {
        title: "VLAN mode",
        body: "Ports 2 to 8 each see port 1 only. Choose it to share internet between subscribers, apartments or rooms that should not see each other's devices.",
        isolated: true,
      },
    ],
    vlanNote:
      "If a device stops seeing the printer or camera recorder on the same switch, first check that the VLAN button is not on.",
    routerPort: "Router",
    specsTitle: "Specifications",
    supportTitle: "Warranty and support",
    support: [
      {
        title: "Factory warranty",
        body: "The warranty covers manufacturing defects. Keep the invoice, and bring or send it with the product for a warranty claim.",
        link: { href: "/return-policy", label: "Return and warranty policy" },
      },
      {
        title: "Need help?",
        body: "Message us on WhatsApp with the model name, and our team will help you install it or choose the right mode.",
      },
    ],
    otherTitle: "The other model",
    listTitle: "TMD products",
    listBody: "Our own brand. Open a product to read its specs and how to set it up.",
  },
};
