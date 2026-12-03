import type { Locale, TopicContent } from './types';
import records from './place-records.json';

type Kind = 'museum' | 'outdoor' | 'show' | 'exterior' | 'library' | 'church' | 'market' | 'station' | 'memorial';

interface Place {
  slug: string;
  kind: Kind;
  name: Record<Locale, string>;
  summary: Record<Locale, string>;
  history: Record<Locale, string>;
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
    photo: 'Unde să fotografiezi', operator: 'Administrare și informații pentru vizitatori',
    history: 'Istorie și arhitectură', plan: 'Planifică vizita', city: 'Chișinău, Republica Moldova', info: 'Informații locale',
    intro: 'Alege un muzeu, o sală de spectacole sau un monument pentru următoarea oprire în Chișinău.',
    routeTip: 'Pornește de la Arcul de Triumf. Deschide traseul pietonal și urmărește intrarea marcată pe hartă.',
    source: 'Visit Chișinău', see: 'Ce merită observat?', first: 'Cum ajung de la arc?', more: 'Cum verific programul și accesul?',
    ticketQuestion: 'Cum aflu dacă îmi trebuie bilet?', photoQuestion: 'Unde încep să fotografiez?',
    civic: 'Primăria Municipiului Chișinău', visitor: 'Informații pentru vizitatori',
  },
  en: {
    nearby: 'Nearby attractions', basics: 'Visitor essentials', name: 'Map name',
    access: 'Opening and access', tickets: 'Tickets and costs', directions: 'Getting there',
    map: 'Place on Google Maps', reviews: 'Visitor reviews', readReviews: 'Read reviews on Google Maps', route: 'Walking directions from the Triumphal Arch',
    photo: 'Where to take photos', operator: 'Management and visitor information',
    history: 'History and architecture', plan: 'Plan your visit', city: 'Chișinău, Republic of Moldova', info: 'Local visitor information',
    intro: 'Pick a museum, a performance venue or a monument for your next stop in Chișinău.',
    routeTip: 'Start at the Triumphal Arch. Open the walking route and use the map to find the marked entrance.',
    source: 'Visit Chișinău', see: 'What should I look for?', first: 'How do I get there from the arch?', more: 'How do I check opening and access?',
    ticketQuestion: 'How do I find out if I need a ticket?', photoQuestion: 'Where should I start taking photos?',
    civic: 'Chișinău City Hall', visitor: 'Visitor information',
  },
  zh: {
    nearby: '周边游览', basics: '基础信息', name: '地图搜索名称',
    access: '开放与参观', tickets: '门票与费用', directions: '交通指南',
    map: '在 Google 地图查看地点', reviews: '游客评价', readReviews: '查看该景点的 Google 地图评分与评价', route: '从凯旋门出发的步行导航',
    photo: '拍照机位', operator: '管理主体与参观信息',
    history: '历史与看点', plan: '游览建议', city: '摩尔多瓦基希讷乌', info: '当地参观信息',
    intro: '从博物馆、剧院与历史地标中，挑选基希讷乌行程的下一站。',
    routeTip: '从凯旋门出发，打开步行导航，沿路线走到地图标注的入口。',
    source: '基希讷乌旅游局', see: '到这里主要看什么？', first: '怎么从凯旋门走过去？', more: '在哪里查开放安排？',
    ticketQuestion: '参观前怎么查要不要买票？', photoQuestion: '适合从哪里开始拍照？',
    civic: '基希讷乌市政府', visitor: '参观信息',
  },
};

const advice: Record<Kind, Record<Locale, [access: string, tickets: string, photo: string]>> = {
  museum: {
    ro: ['Consultă programul muzeului și ora ultimei intrări înainte de plecare.', 'Verifică la muzeu tariful pentru expoziția aleasă și reducerile aplicabile.', 'Începe cu fațada de la intrare. În galerii, urmează regulile afișate pentru fotografiere.'],
    en: ['Check the museum’s hours and last admission before setting off.', 'Check the admission price for your exhibition and any concessions with the museum.', 'Start with the façade at the entrance. In the galleries, follow the posted photography rules.'],
    zh: ['出发前查馆方开放时段和最晚入馆时间。', '向馆方查询所选展览的票价与优惠。', '可先在入口外拍正面。进展厅后按馆内标示拍摄。'],
  },
  outdoor: {
    ro: ['Vizită în aer liber. Verifică dacă au loc evenimente sau lucrări care schimbă accesul.', 'Oprirea în spațiul public este gratuită.', 'Privește întâi reperul din contextul aleii sau al pieței, apoi apropie-te de inscripții.'],
    en: ['This is an outdoor stop. Check for events or works that change access.', 'Viewing from the public space is free.', 'Frame the landmark within the path or square first, then move closer for inscriptions.'],
    zh: ['这里是室外景点。出发前可查看有无活动或工程调整通行。', '在公共空间游览免费。', '先把景点与所在步道或广场一同入镜，再走近拍题字。'],
  },
  exterior: {
    ro: ['Planifică o oprire la exterior, de pe trotuarul public.', 'Oprirea pe trotuar pentru a vedea fațada este gratuită.', 'Folosește un unghi oblic de pe trotuar pentru a arăta adâncimea fațadei.'],
    en: ['Plan an exterior stop from the public pavement.', 'Viewing the façade from the street is free.', 'Use an oblique angle from the pavement to show the depth of the façade.'],
    zh: ['行程按外观参观安排，从公共人行道观赏。', '在街上看建筑立面免费。', '在人行道斜向取景，可带出外立面的进深。'],
  },
  show: {
    ro: ['Alege o reprezentație din program și rezervă timp pentru controlul biletelor.', 'Prețul depinde de reprezentație și de loc; verifică la casa de bilete.', 'Fotografiază intrarea din spațiul public. În sală, respectă indicațiile spectacolului.'],
    en: ['Choose a show from the programme and leave time for ticket checks.', 'Ticket prices depend on the production and seat. Check with the box office.', 'Photograph the entrance from public space, and follow the show’s rules inside.'],
    zh: ['按节目单选择场次，给验票与找座位留出时间。', '票价随场次和座区变化，可向票房查询。', '可从公共空间拍入口，进场后按演出规定拍摄。'],
  },
  library: {
    ro: ['Consultă programul expozițiilor și condițiile de acces în sala de lectură.', 'Verifică separat înscrierea pentru serviciile bibliotecii și accesul la evenimente.', 'Fotografiază fațada din stradă. Cere acordul înainte de a fotografia în sălile de lectură.'],
    en: ['Check exhibition hours and the reading-room access procedure.', 'Check registration for library services and admission to any specific event separately.', 'Photograph the façade from the street. Ask before taking pictures in reading rooms.'],
    zh: ['先查展览时段与阅览室入馆手续。', '办理借阅或参加活动前，分别查登记和入场要求。', '可在街上拍立面，进阅览室拍摄前先询问。'],
  },
  church: {
    ro: ['Pentru interior, mergi între slujbe și respectă indicațiile comunității de la intrare.', 'Pentru accesul în interior și vizite de grup, întreabă la intrare.', 'Începe din spațiul public din fața intrării. Cere permisiune pentru fotografii în interior.'],
    en: ['For an interior visit, aim for a gap between services and follow the congregation’s signs.', 'Ask at the entrance about interior access or group visits.', 'Start in public space facing the entrance. Ask before taking photographs inside.'],
    zh: ['想入内参观可选择礼拜之间的时段，按入口提示通行。', '有关入内或团队参观的安排，可在入口询问。', '先从入口朝向的公共空间构图。进堂拍照前先询问。'],
  },
  market: {
    ro: ['Mergi în prima parte a zilei pentru cumpărături și lasă culoarele libere când te oprești.', 'Plătești produsele cumpărate. Întreabă comerciantul despre unitatea de preț.', 'Cere acordul vânzătorilor pentru fotografii apropiate cu tarabele.'],
    en: ['Visit in the first part of the day for shopping and keep the aisles clear when you stop.', 'You pay for what you buy. Ask the vendor what unit the price refers to.', 'Ask vendors before taking close photographs of their stalls.'],
    zh: ['想买生鲜，可把市场排在一天的前半段。停下来选购时让出通道。', '按购买的商品付费，先向摊主问清计价单位。', '近距离拍摊位前先征得摊主同意。'],
  },
  station: {
    ro: ['Verifică trenul și peronul pe panoul gării, în ziua plecării.', 'Pentru călătorie, consultă tariful pentru trenul și clasa alese.', 'Fotografiază clădirea din piața gării, în afara traseului călătorilor.'],
    en: ['Check the train and platform on the station display on the day of departure.', 'Check the fare for your chosen service and class.', 'Photograph the building from the forecourt, clear of passenger traffic.'],
    zh: ['乘车当天在站内显示屏确认车次与站台。', '车票按车次和席别计价，请核对所选班次。', '在站前广场拍站房，避开旅客进出的主要通道。'],
  },
  memorial: {
    ro: ['Oprire în aer liber. Lasă un moment de liniște pentru a citi inscripția.', 'Vizita la memorialul din spațiul public este gratuită.', 'Fotografiază din spațiul public și lasă loc celor care vin să depună flori.'],
    en: ['This is an outdoor stop. Take a quiet moment to read the inscription.', 'Visiting the memorial in the public space is free.', 'Photograph from public space and leave room for visitors bringing flowers.'],
    zh: ['这里是室外纪念地，可以安静停留片刻，读完纪念题字。', '在公共空间参观纪念碑免费。', '从公共空间拍摄，给前来献花的人留出位置。'],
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

export function getPlaceInformation(place: Place, locale: Locale) {
  const [access, tickets, photo] = advice[place.kind][locale];
  const schedule = schedules[place.slug]?.[locale];
  const address = addresses[place.slug];
  const mapQuery = [place.name.ro, address, 'Chișinău, Moldova'].filter(Boolean).join(', ');
  const official = venueLinks[place.slug];
  const cityPark = ['parcul-stefan-cel-mare', 'parcul-catedralei', 'aleea-clasicilor'].includes(place.slug);
  const civic = place.slug === 'primaria-chisinau';
  const selfManaged = ['show', 'library'].includes(place.kind) || Boolean(official) || place.slug === 'turnul-de-apa';
  return {
    access: schedule?.[0] ?? access,
    tickets: schedule?.[1] ?? tickets,
    photo,
    address,
    map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
    directions: `https://www.google.com/maps/dir/?api=1&origin=Arcul+de+Triumf%2C+Chi%C8%99in%C4%83u&destination=${encodeURIComponent(place.geo?.join(',') ?? mapQuery)}&travelmode=walking`,
    manager: cityPark ? parkManagement[locale] : civic ? labels[locale].civic : selfManaged ? place.name[locale] : undefined,
    visitorInfo: cityPark ? 'https://agsv.md/zonele-de-gestiune-2/' : official ?? (civic ? 'https://www.chisinau.md/' : place.source),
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
    sections: [
      ...(existing?.sections ?? []),
      { id: 'place-history', title: copy.history, content: place.history[locale] },
    ],
    faq: [
      { question: copy.more, answer: info.access },
      { question: copy.ticketQuestion, answer: info.tickets },
      { question: copy.first, answer: copy.routeTip },
      { question: copy.photoQuestion, answer: info.photo },
      { question: copy.see, answer: place.summary[locale] },
      ...(existing?.faq ?? []),
    ],
  };
}
