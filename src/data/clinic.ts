// Facts of the clinic — only from veon/client.json (C-001…C-014, products_services) and the clinic's own texts.
// Disputed facts are NOT used here: warranty term, founding year / experience, patient count, ratings, Sunday (R-106, R-107, R-113).
// Promo lines expire on 31.12.2026: remove every item with `promo: true` after that date.

export const PROMO_UNTIL = "31 грудня 2026";

export const contacts = {
  phoneMain: { label: "(097) 838 08 00", href: "tel:+380978380800" },
  phoneSecond: { label: "(063) 838 08 00", href: "tel:+380638380800" },
  viber: "viber://chat?number=%2B380978380800",
  email: "dentaleuro.lviv@gmail.com",
  address: "вул. Замарстинівська, 150",
  city: "Львів",
  postal: "79051",
  map: "https://www.google.com/maps/search/?api=1&query=49.8662493%2C24.0221984",
  hours: "Пн–Сб 9:00–21:00",
  reviews: "https://g.page/r/CaeNKyjUKdLTEAI/review",
};

export const legal = {
  name: "ТОВ «Стоматологічний центр «Дентал Євро»",
  edrpou: "42907481",
  license: "№2808/10-М",
};

export interface Implant { id: string; name: string; country?: string; price: number; }

// Installation of an implant without a crown, UAH (/ceni, C-005). Countries only where the clinic names them.
export const implants: Implant[] = [
  { id: "bauers", name: "BAUER'S", country: "Україна", price: 10000 },
  { id: "osstem", name: "Osstem", country: "Південна Корея", price: 14500 },
  { id: "neobiotech", name: "NeoBiotech", price: 15000 },
  { id: "neodent", name: "NEODENT", price: 16000 },
  { id: "mis", name: "MIS", country: "Ізраїль", price: 16500 },
  { id: "icx", name: "ICX", country: "Німеччина", price: 17000 },
  { id: "sky", name: "SKY", country: "Німеччина", price: 18000 },
  { id: "megagen", name: "MegaGen", price: 19000 },
  { id: "straumann", name: "Straumann", country: "Швейцарія", price: 33000 },
];

export const implantFullName: Record<string, string> = {
  neobiotech: "NeoBiotech IS III Active",
  megagen: "MegaGen AnyRide",
  straumann: "Straumann SLActive",
};

export const PRICE_MIN = 10000;
export const PRICE_MAX = 33000;

export const fmt = (n: number) => n.toLocaleString("uk-UA").replace(/\s/g, " ");

export interface PriceItem { name: string; note?: string; price: number; from?: boolean; promo?: boolean; }
export interface Situation { id: string; tab: string; title: string; lead: string; items: PriceItem[]; future: string; }

export const situations: Situation[] = [
  {
    id: "lost",
    tab: "Втратили зуб",
    title: "Втратили один зуб або кілька",
    lead: "Імплантація з дев'яти систем: від бюджетної BAUER'S до Straumann. Точну вартість лікар назве після діагностики.",
    items: [
      { name: "Імплантація під ключ", price: 32000, from: true },
      { name: "BAUER'S з цирконієвою коронкою під ключ", note: `за акцією до ${PROMO_UNTIL}`, price: 21245, promo: true },
      { name: "All-on-4", note: `за акцією до ${PROMO_UNTIL}, замість 156 600 грн`, price: 125280, from: true, promo: true },
      { name: "Консультація імплантолога", price: 300 },
    ],
    future: "Імплантація",
  },
  {
    id: "pain",
    tab: "Болить зуб",
    title: "Болить зуб",
    lead: "Подзвоніть — адміністратор підбере найближчий вільний час. Приймаємо Пн–Сб з 9:00 до 21:00.",
    items: [
      { name: "Комплексна консультація", note: `безкоштовно до ${PROMO_UNTIL}, замість 400 грн`, price: 0, promo: true },
      { name: "Лікування каналів під мікроскопом", note: "за зуб", price: 7350, from: true },
      { name: "Панорамний знімок", note: `за акцією до ${PROMO_UNTIL}`, price: 300, promo: true },
    ],
    future: "Терапія",
  },
  {
    id: "straight",
    tab: "Рівні зуби",
    title: "Хочете рівні зуби",
    lead: "Брекети металеві, керамічні, сапфірові; лігатурні й самолігуючі. Елайнери Invisalign та EasyBite — вартість після консультації ортодонта.",
    items: [
      { name: "Брекет-система", price: 20000, from: true },
      { name: "Консультація фахівця", note: `безкоштовно до ${PROMO_UNTIL}, замість 400 грн`, price: 0, promo: true },
    ],
    future: "Ортодонтія",
  },
  {
    id: "smile",
    tab: "Красива усмішка",
    title: "Красива усмішка",
    lead: "Вініри, люмініри, коронки й відбілювання. На цифрові вініри — знижка 15% до 31 грудня 2026.",
    items: [
      { name: "Вінір E-max", price: 28600 },
      { name: "Люмінір E-max", price: 37500 },
      { name: "Коронка з діоксиду цирконію", price: 11000 },
      { name: "Холодне відбілювання", price: 6000 },
    ],
    future: "Естетика",
  },
  {
    id: "kids",
    tab: "Дитина",
    title: "Прийом для дитини",
    lead: "У клініці працює дитячий стоматолог — Співак Оксана Романівна: профілактика і лікування з урахуванням віку дитини.",
    items: [
      { name: "Консультація фахівця", note: `безкоштовно до ${PROMO_UNTIL}, замість 400 грн`, price: 0, promo: true },
      { name: "Професійне чищення", price: 1300 },
    ],
    future: "Дитяча стоматологія",
  },
  {
    id: "hygiene",
    tab: "Чистка і профілактика",
    title: "Чистка і профілактика",
    lead: "Професійна гігієна раз на пів року — найпростіший спосіб не лікувати зайвого.",
    items: [
      { name: "Професійне чищення", price: 1300 },
      { name: "AIR FLOW", price: 1500 },
      { name: "Холодне відбілювання", price: 6000 },
    ],
    future: "Гігієна",
  },
];

export interface PriceGroup { id: string; label: string; from: number; to: number; items: PriceItem[]; }

export const priceGroups: PriceGroup[] = [
  {
    id: "low", label: "до 2 000 грн", from: 0, to: 2000,
    items: [
      { name: "Консультація імплантолога", price: 300 },
      { name: "Консультація фахівця", note: `безкоштовно до ${PROMO_UNTIL}`, price: 400, promo: true },
      { name: "Професійне чищення", price: 1300 },
      { name: "AIR FLOW", price: 1500 },
    ],
  },
  {
    id: "mid", label: "2 000 – 10 000 грн", from: 2000, to: 10000,
    items: [
      { name: "Металокерамічна коронка", price: 5000, from: true },
      { name: "Холодне відбілювання", price: 6000 },
      { name: "Лікування каналів під мікроскопом", note: "за зуб", price: 7350, from: true },
    ],
  },
  {
    id: "high", label: "понад 10 000 грн", from: 10000, to: 40000,
    items: [
      { name: "Коронка з діоксиду цирконію", price: 11000 },
      { name: "Брекет-система", price: 20000, from: true },
      { name: "Вінір E-max", price: 28600 },
      { name: "Імплантація під ключ", price: 32000, from: true },
      { name: "Люмінір E-max", price: 37500 },
    ],
  },
];

export interface DoctorGroup { title: string; people: { name: string; role?: string }[]; }

// Names and specialities from /sotrudniki (C-001). No experience years — disputed (C-003).
export const chiefDoctor = { name: "Степаненко Тетяна Олександрівна", role: "Головний лікар, терапевт-пародонтолог. Терапевтична стоматологія, ендодонтія, естетична реставрація." };

export const doctorGroups: DoctorGroup[] = [
  { title: "Хірурги-імплантологи", people: [
    { name: "Філіжанко Анна-Марія Олександрівна", role: "імплантація, кісткова пластика, синус-ліфтинг" },
    { name: "Мельников Володимир", role: "імплантація, реабілітація зубного ряду" },
    { name: "Малоїд Христина Романівна", role: "хірург" },
    { name: "Черчович Володимир Мирославович", role: "хірург" },
  ] },
  { title: "Ортопеди", people: [
    { name: "Олійник Адріан Юрійович", role: "протезування на імплантатах" },
    { name: "Штибель Денис Володимирович" },
    { name: "Когут Володимир Андрійович" },
  ] },
  { title: "Ортодонти", people: [
    { name: "Шпилько Світлана Олександрівна" },
    { name: "Олеськів Божена" },
    { name: "Пелех Марта" },
  ] },
  { title: "Терапевти", people: [
    { name: "Білинській Андрій Богданович", role: "канали під мікроскопом" },
    { name: "Алі Реза Салехі" },
    { name: "Синиця Тетяна Володимирівна" },
    { name: "Бондарєва Мар'яна Ярославівна" },
    { name: "Сафронова Анастасія" },
    { name: "Стрихач Марта" },
    { name: "Стрихач Роман" },
  ] },
  { title: "Дитячий стоматолог", people: [{ name: "Співак Оксана Романівна" }] },
  { title: "Гігієніст", people: [{ name: "Терех Юлія" }] },
];

// Answers are shortened from the clinic's own FAQ; no warranty term, no experience years, no Sunday.
export const faq = [
  {
    q: "Скільки часу займає імплантація під ключ?",
    a: "Залежить від методу. За класичною двоетапною методикою імплант приживається від 3 до 6 місяців, після чого встановлюють постійну коронку. У багатьох випадках можлива одноетапна технологія — тимчасову коронку ставлять у той самий день.",
  },
  {
    q: "Чому остаточна вартість може відрізнятися від ціни в прайсі?",
    a: "У прайсі — базова вартість імпланта або матеріалу коронки. Комусь перед імплантацією потрібне нарощування кістки (синус-ліфтинг), комусь — лікування сусідніх зубів. Точний план із повною вартістю лікар складає після рентген-діагностики.",
  },
  {
    q: "Чи буде боляче?",
    a: "Клініка використовує сертифіковані анестетики останнього покоління. Для пацієнтів з підвищеною тривожністю і для складних хірургічних втручань є лікування уві сні під седацією.",
  },
  {
    q: "Чи приймає дитячий стоматолог?",
    a: "Так. Дитячий лікар проводить адаптаційні прийоми, лікує карієс молочних зубів, робить герметизацію фісур.",
  },
  {
    q: "Чи надаєте ви гарантію на імпланти й протези?",
    a: "Так, клініка надає офіційну гарантію на лікування і протезування відповідно до законодавства України. Умови і строки для вашого випадку уточнюйте в адміністратора.",
  },
  {
    q: "Що входить у першу консультацію і як записатися?",
    a: `Лікар оглядає ротову порожнину, за потреби робить діагностичні знімки і пропонує кілька варіантів лікування — від бюджетних до преміальних. До ${PROMO_UNTIL} консультація безкоштовна. Записатися — за телефоном (097) 838 08 00 або у Viber.`,
  },
];
export const promoDate = PROMO_UNTIL;
