import type { Locale, TopicContent } from './types';
import records from './place-records.json';

type Kind = 'museum' | 'outdoor' | 'show' | 'exterior' | 'library' | 'church' | 'market' | 'station' | 'memorial';

interface Place {
  slug: string;
  kind: Kind;
  name: Record<Locale, string>;
  summary: Record<Locale, string>;
  history: Record<Locale, string>;
  photoTip: Record<Locale, string>;
  visitTip: Record<Locale, string>;
  nextStop: string;
  source: string;
  geo?: number[];
  image?: string;
  imageSize?: number[];
  imageSource?: string;
  imageCredit?: string;
  existing?: boolean;
}

export const places = records as Place[];
export const placesBySlug = new Map(places.map((place) => [place.slug, place]));

export const labels = {
  ro: {
    nearby: 'Obiective în apropiere', basics: 'Informații pentru vizită', name: 'Nume pentru hartă',
    access: 'Program și acces', tickets: 'Bilete și costuri', directions: 'Cum ajungi',
    map: 'Locul pe Google Maps', reviews: 'Recenziile vizitatorilor', readReviews: 'Vezi evaluările pe Google Maps', route: 'Traseu de la Arcul de Triumf',
    photo: 'Unde să fotografiezi',
    plan: 'Planifică vizita', city: 'Chișinău, Republica Moldova', info: 'Informații locale',
    intro: 'Alege un muzeu, o sală de spectacole sau un monument pentru următoarea oprire în Chișinău.',
    source: 'Visit Chișinău', see: 'Ce merită observat?', more: 'Cum verific programul și accesul?',
    ticketQuestion: 'Cum aflu dacă îmi trebuie bilet?', photoQuestion: 'Unde încep să fotografiez?',
    civic: 'Primăria Municipiului Chișinău',
  },
  en: {
    nearby: 'Nearby attractions', basics: 'Visitor essentials', name: 'Map name',
    access: 'Opening and access', tickets: 'Tickets and costs', directions: 'Getting there',
    map: 'Place on Google Maps', reviews: 'Visitor reviews', readReviews: 'Read reviews on Google Maps', route: 'Walking directions from the Triumphal Arch',
    photo: 'Where to take photos',
    plan: 'Plan your visit', city: 'Chișinău, Republic of Moldova', info: 'Local visitor information',
    intro: 'Pick a museum, a performance venue or a monument for your next stop in Chișinău.',
    source: 'Visit Chișinău', see: 'What should I look for?', more: 'How do I check opening and access?',
    ticketQuestion: 'How do I find out if I need a ticket?', photoQuestion: 'Where should I start taking photos?',
    civic: 'Chișinău City Hall',
  },
  zh: {
    nearby: '周边游览', basics: '基础信息', name: '地图搜索名称',
    access: '开放与参观', tickets: '门票与费用', directions: '交通指南',
    map: '在 Google 地图查看地点', reviews: '游客评价', readReviews: '查看该景点的 Google 地图评分与评价', route: '从凯旋门出发的步行导航',
    photo: '拍照机位',
    plan: '游览建议', city: '摩尔多瓦基希讷乌', info: '当地参观信息',
    intro: '从博物馆、剧院与历史地标中，挑选基希讷乌行程的下一站。',
    source: '基希讷乌旅游局', see: '到这里主要看什么？', more: '在哪里查开放安排？',
    ticketQuestion: '参观前怎么查要不要买票？', photoQuestion: '适合从哪里开始拍照？',
    civic: '基希讷乌市政府',
  },
};

const advice: Record<Kind, Record<Locale, [access: string, tickets: string]>> = {
  museum: {
    ro: ['Consultă programul muzeului și ora ultimei intrări înainte de plecare.', 'Verifică la muzeu tariful pentru expoziția aleasă și reducerile aplicabile.'],
    en: ['Check the museum’s hours and last admission before setting off.', 'Check the admission price for your exhibition and any concessions with the museum.'],
    zh: ['出发前查馆方开放时段和最晚入馆时间。', '向馆方查询所选展览的票价与优惠。'],
  },
  outdoor: {
    ro: ['Vizită în aer liber. Verifică dacă au loc evenimente sau lucrări care schimbă accesul.', 'Oprirea în spațiul public este gratuită.'],
    en: ['This is an outdoor stop. Check for events or works that change access.', 'Viewing from the public space is free.'],
    zh: ['这里是室外景点。出发前可查看有无活动或工程调整通行。', '在公共空间游览免费。'],
  },
  exterior: {
    ro: ['Planifică o oprire la exterior, de pe trotuarul public.', 'Oprirea pe trotuar pentru a vedea fațada este gratuită.'],
    en: ['Plan an exterior stop from the public pavement.', 'Viewing the façade from the street is free.'],
    zh: ['行程按外观参观安排，从公共人行道观赏。', '在街上看建筑立面免费。'],
  },
  show: {
    ro: ['Alege o reprezentație din program și rezervă timp pentru controlul biletelor.', 'Prețul depinde de reprezentație și de loc; verifică la casa de bilete.'],
    en: ['Choose a show from the programme and leave time for ticket checks.', 'Ticket prices depend on the production and seat. Check with the box office.'],
    zh: ['按节目单选择场次，给验票与找座位留出时间。', '票价随场次和座区变化，可向票房查询。'],
  },
  library: {
    ro: ['Consultă programul expozițiilor și condițiile de acces în sala de lectură.', 'Verifică separat înscrierea pentru serviciile bibliotecii și accesul la evenimente.'],
    en: ['Check exhibition hours and the reading-room access procedure.', 'Check registration for library services and admission to any specific event separately.'],
    zh: ['先查展览时段与阅览室入馆手续。', '办理借阅或参加活动前，分别查登记和入场要求。'],
  },
  church: {
    ro: ['Pentru interior, mergi între slujbe și respectă indicațiile comunității de la intrare.', 'Pentru accesul în interior și vizite de grup, întreabă la intrare.'],
    en: ['For an interior visit, aim for a gap between services and follow the congregation’s signs.', 'Ask at the entrance about interior access or group visits.'],
    zh: ['想入内参观可选择礼拜之间的时段，按入口提示通行。', '有关入内或团队参观的安排，可在入口询问。'],
  },
  market: {
    ro: ['Mergi în prima parte a zilei pentru cumpărături și lasă culoarele libere când te oprești.', 'Plătești produsele cumpărate. Întreabă comerciantul despre unitatea de preț.'],
    en: ['Visit in the first part of the day for shopping and keep the aisles clear when you stop.', 'You pay for what you buy. Ask the vendor what unit the price refers to.'],
    zh: ['想买生鲜，可把市场排在一天的前半段。停下来选购时让出通道。', '按购买的商品付费，先向摊主问清计价单位。'],
  },
  station: {
    ro: ['Verifică trenul și peronul pe panoul gării, în ziua plecării.', 'Pentru călătorie, consultă tariful pentru trenul și clasa alese.'],
    en: ['Check the train and platform on the station display on the day of departure.', 'Check the fare for your chosen service and class.'],
    zh: ['乘车当天在站内显示屏确认车次与站台。', '车票按车次和席别计价，请核对所选班次。'],
  },
  memorial: {
    ro: ['Oprire în aer liber. Lasă un moment de liniște pentru a citi inscripția.', 'Vizita la memorialul din spațiul public este gratuită.'],
    en: ['This is an outdoor stop. Take a quiet moment to read the inscription.', 'Visiting the memorial in the public space is free.'],
    zh: ['这里是室外纪念地，可以安静停留片刻，读完纪念题字。', '在公共空间参观纪念碑免费。'],
  },
};

const schedules: Record<string, Partial<Record<Locale, [string, string]>>> = {
  'turnul-de-apa': {
    ro: ['Marți–duminică, 10:00–18:00. Luni închis.', 'Adulți 30 MDL; studenți și pensionari 20 MDL; elevi 10 MDL.'],
    en: ['Tuesday–Sunday, 10:00–18:00. Closed Monday.', 'Adults 30 MDL, students and pensioners 20 MDL, pupils 10 MDL.'],
    zh: ['周二至周日 10:00–18:00，周一闭馆。', '成人 30 列伊，大学生及退休人士 20 列伊，中小学生 10 列伊。'],
  },
  'muzeul-national-de-istorie': {
    ro: ['Marți–duminică, 10:00–18:00 din aprilie până în octombrie și 10:00–17:00 din noiembrie până în martie. Accesul se încheie cu 20 de minute înainte.', 'Adulți 50 MDL; studenți și pensionari 20 MDL; elevi 10 MDL. Verifică programul de sărbători pe site-ul muzeului.'],
    en: ['Tuesday–Sunday, 10:00–18:00 April through October and 10:00–17:00 November through March. Last admission is 20 minutes before closing.', 'Adults 50 MDL, students and pensioners 20 MDL, pupils 10 MDL. Check the museum’s site for holiday closures.'],
    zh: ['周二至周日开放，4–10 月 10:00–18:00，11–3 月 10:00–17:00，闭馆前 20 分钟停止入场。', '成人 50 列伊，大学生及退休人士 20 列伊，中小学生 10 列伊。节假日开放安排请查馆方公告。'],
  },
  'muzeul-de-etnografie': {
    ro: ['10:00–18:00 din aprilie până în octombrie și 10:00–17:00 din noiembrie până în martie. Luni și în ultima miercuri a lunii este închis. Ultima intrare, cu 30 de minute înainte.', 'Adulți 50 MDL; studenți și pensionari 25 MDL; elevi 10 MDL.'],
    en: ['10:00–18:00 April through October and 10:00–17:00 November through March. Closed Mondays and the last Wednesday of the month. Last admission is 30 minutes before closing.', 'Adults 50 MDL, students and pensioners 25 MDL, pupils 10 MDL.'],
    zh: ['4–10 月 10:00–18:00，11–3 月 10:00–17:00。周一和每月最后一个周三闭馆，最晚入场为闭馆前 30 分钟。', '成人 50 列伊，大学生及退休人士 25 列伊，中小学生 10 列伊。'],
  },
  'muzeul-national-de-arta': {
    ro: ['Marți–duminică, 10:00–18:00. Luni închis.', 'Tariful general pentru sediul principal este de 50 MDL.'],
    en: ['Tuesday–Sunday, 10:00–18:00. Closed Monday.', 'General admission at the main museum is 50 MDL.'],
    zh: ['周二至周日 10:00–18:00，周一闭馆。', '主馆普通成人票 50 摩尔多瓦列伊。'],
  },
};

const addresses: Record<string, string> = {
  'piata-centrala': 'Strada Mitropolit Varlaam 63',
  'gara-feroviara': 'Piața Gării 1',
  'catedrala-providenta-divina': 'Strada Mitropolit Dosoftei 85',
  'turnul-de-apa': 'Strada Alexei Mateevici 60A',
  'muzeul-de-etnografie': 'Strada Mihail Kogălniceanu 82',
  'muzeul-national-de-arta': 'Strada 31 August 1989 115',
  'muzeul-national-de-istorie': 'Strada 31 August 1989 121A',
  'biblioteca-hasdeu': 'Bulevardul Ștefan cel Mare și Sfânt 148',
  'parlamentul-moldovei': 'Bulevardul Ștefan cel Mare și Sfânt 105',
  'palatul-prezidential': 'Bulevardul Ștefan cel Mare și Sfânt 154',
  'primaria-chisinau': 'Bulevardul Ștefan cel Mare și Sfânt 83',
  'circul-de-stat': 'Bulevardul Renașterii Naționale 7',
  'piata-marii-adunari-nationale': 'Piața Marii Adunări Naționale',
};

const venueLinks: Record<string, string> = {
  'turnul-de-apa': 'https://muzeu.chisinau.md/rezerveaza-bilete/',
  'muzeul-de-etnografie': 'https://www.muzeu.md/home/',
  'muzeul-national-de-arta': 'https://www.mnam.md/en/tickets',
  'muzeul-national-de-istorie': 'https://www.nationalmuseum.md/en/programme/',
};

const parkManagement = {
  ro: 'Î.M. Asociația de Gospodărire a Spațiilor Verzi',
  en: 'Chișinău Municipal Green Spaces Management Association',
  zh: '基希讷乌市绿地管理协会',
};

const concertOrganization = 'Moldova-Concert';
const concertSource = 'https://www.mc.gov.md/ro/content/ministrul-culturii-cristian-jardan-efectuat-o-vizita-de-lucru-la-organizatia-concertistica';
const management: Record<string, [name: string | Record<Locale, string>, source: string]> = {
  'circul-de-stat': [concertOrganization, concertSource],
  'palatul-national-nicolae-sulac': [concertOrganization, concertSource],
  'piata-centrala': ['Î.M. Piața Centrală', 'https://piatacentrala.chisinau.md/'],
  'gara-feroviara': ['Calea Ferată din Moldova (CFM)', 'https://www.cfm.md/'],
  'manastirea-ciuflea': [{ ro: 'Mitropolia Chișinăului și a Întregii Moldove', en: 'Metropolis of Chișinău and All Moldova', zh: '基希讷乌暨全摩尔多瓦都主教区' }, 'https://mitropolia.md/manastiri/'],
  'catedrala-nasterea-domnului': [{ ro: 'Mitropolia Chișinăului și a Întregii Moldove', en: 'Metropolis of Chișinău and All Moldova', zh: '基希讷乌暨全摩尔多瓦都主教区' }, 'https://mitropolia.md/eparhii/'],
  'catedrala-providenta-divina': [{ ro: 'Parohia Providența Divină', en: 'Divine Providence Parish', zh: '天佑堂区' }, 'https://catolicmold.md/page/parohii'],
  'muzeul-de-istorie-militara': [{ ro: 'Agenția pentru Știință și Memorie Militară', en: 'Agency for Military Science and Memory', zh: '摩尔多瓦军事科学与记忆局' }, 'https://istoriamilitara.md/contacte/'],
  'casa-muzeu-puskin': ['IP Casa-Muzeu A.S. Pușkin', 'https://mc.gov.md/ro/content/cu-privire-la-lista-candidatilor-admisi-la-concursul-pentru-functia-de-director-al-ip-casa'],
};

export const visitCopy = {
  ro: {
    about: (name: string) => `Despre ${name}`, manager: (name: string) => `Administrare: ${name}.`,
    walk: 'Traseu pietonal', transit: 'Transport public până la acest loc',
    start: 'Pornește de la Arcul de Triumf și deschide traseul pietonal către intrare.',
    onwardRoute: 'Traseu către următoarea oprire', onward: 'Continuă spre', again: 'Ce poți vizita după această oprire?',
    answer: (name: string) => `Continuă plimbarea spre ${name}. Poți deschide traseul dintre cele două obiective din secțiunea de mai sus.`,
  },
  en: {
    about: (name: string) => `About ${name}`, manager: (name: string) => `Managed by ${name}.`,
    walk: 'Suggested walking route', transit: 'Public transport to this attraction',
    start: 'Start at the Triumphal Arch and open the walking route to the entrance.',
    onwardRoute: 'Walk to the next stop', onward: 'Continue to', again: 'What can I visit after this stop?',
    answer: (name: string) => `Continue the walk to ${name}. Open the route between the two attractions in the walking section above.`,
  },
  zh: {
    about: (name: string) => `关于${name}`, manager: (name: string) => `这里由${name}管理。`,
    walk: '步行游览路线', transit: '查询前往本景点的公共交通',
    start: '从凯旋门出发，按步行导航走到该景点入口。',
    onwardRoute: '打开下一站步行导航', onward: '下一站', again: '逛完这里，顺路还能去哪里？',
    answer: (name: string) => `可继续走到${name}。上方步行路线可以打开两处景点之间的导航。`,
  },
};

export const guideCopy = {
  ro: {
    explore: "Explorează locul",
    tips: "Recomandări de vizitare",
    highlights: "Ce merită remarcat",
    kind: "Tipul obiectivului",
    location: "Adresă și hartă",
    operator: "Administrare",
    history: "Istorie, arhitectură și experiență",
    notice: "Ce să ai în vedere",
    stay: "Unde să te cazezi",
    stayTip: "Caută cazare în centrul Chișinăului, în jurul Arcului de Triumf, pentru a porni pe jos pe acest traseu.",
    how: "Cum organizez oprirea?",
    where: "De unde încep traseul?",
    kinds: { museum: "Muzeu", outdoor: "Reper în aer liber", show: "Sală de spectacole", exterior: "Clădire de văzut din exterior", library: "Bibliotecă", church: "Lăcaș de cult", market: "Piață comercială", station: "Gară feroviară", memorial: "Memorial" },
  },
  en: {
    explore: "Explore the attraction",
    tips: "Visit tips",
    highlights: "What to look for",
    kind: "Attraction type",
    location: "Address and map",
    operator: "Management",
    history: "History, architecture and experience",
    notice: "Good to know",
    stay: "Where to stay",
    stayTip: "Look for accommodation in central Chișinău near the Triumphal Arch if you want to start this route on foot.",
    how: "How should I plan this stop?",
    where: "Where does the route start?",
    kinds: { museum: "Museum", outdoor: "Outdoor landmark", show: "Performance venue", exterior: "Building exterior", library: "Library", church: "Place of worship", market: "Market", station: "Railway station", memorial: "Memorial" },
  },
  zh: {
    explore: "探索景点",
    tips: "游览建议",
    highlights: "景区特色",
    kind: "景点类型",
    location: "地址与地图",
    operator: "管理主体",
    history: "发现魅力",
    notice: "游览须知",
    stay: "住宿建议",
    stayTip: "想从凯旋门步行串游，可以住在基希讷乌市中心、凯旋门附近。",
    how: "到这里怎么安排参观顺序？",
    where: "这条步行路线从哪里开始？",
    kinds: { museum: "博物馆", outdoor: "室外地标", show: "演出场馆", exterior: "建筑外观", library: "图书馆", church: "宗教场所", market: "市场", station: "火车站", memorial: "纪念地" },
  },
};

function mapDestination(place: Place) {
  return [place.name.ro, addresses[place.slug], 'Chișinău, Moldova'].filter(Boolean).join(', ');
}

const arch = 'Arcul de Triumf, Chișinău';
function mapDirections(origin: string, destination: string, mode: 'walking' | 'transit') {
  const params = new URLSearchParams({ api: '1', origin, destination, travelmode: mode });
  return `https://www.google.com/maps/dir/?${params}`;
}

export function getPlaceInformation(place: Place, locale: Locale) {
  const [access, tickets] = advice[place.kind][locale];
  const schedule = schedules[place.slug]?.[locale];
  const address = addresses[place.slug];
  const mapQuery = mapDestination(place);
  const nextStop = placesBySlug.get(place.nextStop)!;
  const [registeredManager, managementSource] = management[place.slug] ?? [];
  const official = venueLinks[place.slug];
  const cityPark = ['parcul-stefan-cel-mare', 'parcul-catedralei', 'aleea-clasicilor'].includes(place.slug);
  const civic = place.slug === 'primaria-chisinau';
  const selfManaged = ['show', 'library'].includes(place.kind) || Boolean(official) || place.slug === 'turnul-de-apa';
  return {
    access: schedule?.[0] ?? access,
    tickets: schedule?.[1] ?? tickets,
    photo: place.photoTip[locale],
    tip: place.visitTip[locale],
    kind: guideCopy[locale].kinds[place.kind],
    nextStop,
    address,
    map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
    directions: mapDirections(arch, mapQuery, 'walking'),
    transit: mapDirections(arch, mapQuery, 'transit'),
    onward: mapDirections(mapQuery, mapDestination(nextStop), 'walking'),
    manager: (typeof registeredManager === 'string' ? registeredManager : registeredManager?.[locale]) ??
      (cityPark ? parkManagement[locale] : civic ? labels[locale].civic : selfManaged ? place.name[locale] : undefined),
    visitorInfo: managementSource ?? (cityPark ? 'https://agsv.md/zonele-de-gestiune-2/' : official ?? (civic ? 'https://www.chisinau.md/' : place.source)),
  };
}

export function placeContent(place: Place, locale: Locale, existing?: TopicContent): TopicContent {
  const copy = labels[locale];
  const info = getPlaceInformation(place, locale);
  return {
    title: `${place.name[locale]} | ${copy.plan}`,
    description: place.summary[locale],
    h1: place.name[locale],
    intro: place.summary[locale],
    ...existing,
    sections: existing?.sections ?? [],
    faq: [
      { question: copy.more, answer: info.access },
      { question: copy.ticketQuestion, answer: info.tickets },
      { question: visitCopy[locale].again, answer: visitCopy[locale].answer(info.nextStop.name[locale]) },
      { question: copy.photoQuestion, answer: info.photo },
      { question: copy.see, answer: place.summary[locale] },
      { question: guideCopy[locale].how, answer: info.tip },
      { question: guideCopy[locale].where, answer: visitCopy[locale].start },
      ...(existing?.faq ?? []),
    ],
  };
}
