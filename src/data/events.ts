// Club events page (/events/, the old site's URL). One block per kind of event, built from the club's
// own photos. Dated announcements go to `upcoming` when there are any.

export const upcoming: { date: string; title: string; text: string }[] = [];

const c = (f: string) => `img/club/${f}.jpg`;

// Latest event report on top of the page. Photos open in the viewer; the video plays there too.
export const report = {
  date: '14 листопада 2026', place: 'Зал «Світ Боксу», Бровари',
  title: 'FIRST PUNCH 2026',
  lead: 'Матчева зустріч на базі нашого клубу, яка обʼєднала понад 100 боксерів.',
  text: [
    'У заході взяли участь команди Києва, Київської та Чернігівської областей і Броварського району. День справжнього боксу, спортивного духу, характеру та нових перемог!',
    'FIRST PUNCH — перший крок до великих перемог. Разом розвиваємо бокс!',
  ],
  stats: [
    { n: '100+', label: 'боксерів' },
    { n: '4', label: 'команди регіонів' },
  ],
  video: { file: 'turnir-23-first-punch-vidkryttia-video', cap: 'FIRST PUNCH 2026: відкриття і вихід боксерів' },
  photos: [
    { src: c('turnir-13-first-punch-komanda-v-zali'), alt: 'Учасники матчевої зустрічі FIRST PUNCH 2026 у залі «Світ Боксу» в Броварах' },
    { src: c('turnir-15-first-punch-peremozhets-z-trenerom'), alt: 'Переможець FIRST PUNCH 2026 з медаллю і тренер клубу' },
    { src: c('turnir-19-first-punch-dity-z-medaliamy'), alt: 'Юні боксери з медалями та суддя після боїв FIRST PUNCH 2026' },
    { src: c('turnir-20-first-punch-bokserky-pislia-boiu'), alt: 'Суддя оголошує результат бою двох боксерок на FIRST PUNCH 2026' },
    { src: c('turnir-18-first-punch-boksery-v-rynhu'), alt: 'Боксери в червоній і синій формі шикуються в рингу перед боями' },
    { src: c('turnir-14-first-punch-komanda-z-medaliamy'), alt: 'Команда «Світу Боксу» з медалями після турніру FIRST PUNCH 2026' },
    { src: c('turnir-16-first-punch-uchasnyky-z-kubkamy'), alt: 'Представники команд з кубками в рингу клубу «Світ Боксу»' },
    { src: c('turnir-17-first-punch-trenery-komand'), alt: 'Тренери команд-учасниць з кубками FIRST PUNCH 2026' },
    { src: c('turnir-22-first-punch-kubok-treneru'), alt: 'Вручення кубка тренеру команди на FIRST PUNCH 2026' },
    { src: c('turnir-21-first-punch-kvity-pryvitannia'), alt: 'Привітання з квітами в день FIRST PUNCH 2026' },
  ],
};
export const eventKinds = [
  {
    id: 'profi', tag: 'Ринг · професіонали', title: 'Вечори професійного боксу',
    text: 'Вихованці клубу виступають на професійних вечорах боксу й виборюють чемпіонські пояси. Ми їдемо командою підтримати своїх: зважування, вихід на ринг, бій і оголошення переможця.',
    photos: [
      { src: c('profi-07-oholoshennia-peremohy'), alt: 'Рефері піднімає руку боксера «Світу Боксу» після професійного бою' },
      { src: c('profi-13-vykhid-hladiator'), alt: 'Вихід боксера клубу на бій у шоломі гладіатора' },
      { src: c('profi-14-zvazhuvannia'), alt: 'Зважування перед вечором професійного боксу' },
    ],
  },
  {
    id: 'turnir', tag: 'Діти й юніори', title: 'Аматорські турніри',
    text: 'Ми постійно їздимо на турніри — від міських і обласних до всеукраїнських і міжнародних. Діти й юніори привозять медалі, кубки та відзнаки за найкращі бої турніру.',
    photos: [
      { src: c('turnir-06-chempionat-ukrainy-bokserka-medal'), alt: 'Спортсменка клубу з медаллю чемпіонату України з боксу' },
      { src: c('turnir-12-yunior-z-kubkom'), alt: 'Юніор «Світу Боксу» з кубком турніру' },
      { src: c('turnir-01-dity-bii'), alt: 'Діти в шоломах боксують на турнірі' },
    ],
  },
  {
    id: 'podiia', tag: 'У нашому залі', title: 'Гості-чемпіони',
    text: 'До нашого залу люблять приходити знамениті, титуловані боксери. Спільне тренування, автографи на рукавичках і фото з чемпіонськими поясами — те, що діти пам’ятають роками.',
    photos: [
      { src: c('podiia-13-dity-z-praporom-i-poiasamy'), alt: 'Діти клубу з прапором «Світу Боксу» і чемпіонськими поясами' },
      { src: c('podiia-02-hist-poias-wbc'), alt: 'Гість клубу з чемпіонським поясом WBC' },
      { src: c('podiia-05-avtohraf-na-rukavychtsi'), alt: 'Автограф чемпіона на боксерській рукавичці' },
    ],
  },
  {
    id: 'pohid', tag: 'Літо · гори', title: 'Походи в Карпати',
    text: 'Влітку ми виїжджаємо в короткі багатоденні походи околицями та в Карпати. Графік поїздок підбираємо так, щоб він був зручний для більшості спортсменів.',
    photos: [
      { src: c('pohid-06-hory-komanda'), alt: 'Команда клубу «Світ Боксу» в поході в Карпатах' },
      { src: c('pohid-05-hory-z-praporom'), alt: 'Прапор клубу на вершині в Карпатах' },
      { src: c('pohid-07-hory-panorama'), alt: 'Панорама Карпат під час походу клубу' },
    ],
  },
  {
    id: 'pohid', tag: 'Літо · вода', title: 'Сплави на байдарках',
    text: 'Байдарки й річка замість залу: відпочинок, який теж тренує витривалість і командний дух. Після таких виїздів усі повертаються до тренувань з новими силами.',
    photos: [
      { src: c('pohid-01-splav-baidarky'), alt: 'Боксери клубу на сплаві на байдарках' },
      { src: c('pohid-03-splav-richka'), alt: 'Команда клубу на річці під час сплаву' },
      { src: c('pohid-04-splav-zbory'), alt: 'Збори команди перед сплавом' },
    ],
  },
  {
    id: 'pohid', tag: 'Для дітей', title: 'Літні збори й табори',
    text: 'Для дитячих груп — виїзні збори, екскурсії до лісу й на річку, тренування на природі. Тренери весь час поруч.',
    photos: [
      { src: c('pohid-10-tabir-basein-trenery'), alt: 'Тренери й діти клубу біля басейну на літніх зборах' },
      { src: c('pohid-09-tabir-basein'), alt: 'Діти клубу в басейні на літньому таборі' },
      { src: c('komanda-07-komanda-vecheria'), alt: 'Вечеря команди на виїзних зборах' },
    ],
  },
  {
    id: 'komanda', tag: 'Обмін досвідом', title: 'Спільні тренування з іншими клубами',
    text: 'Ми постійно обмінюємося досвідом з іншими клубами: влаштовуємо товариські зустрічі, змагання та спільні тренування. Це розширює коло спілкування й дає змогу дізнатися багато нового.',
    photos: [
      { src: c('komanda-06-komanda-fight-academy'), alt: 'Спільне тренування «Світу Боксу» з іншим клубом' },
      { src: c('komanda-05-komanda-na-turniri'), alt: 'Команда клубу на виїзному турнірі' },
      { src: c('komanda-02-komanda-v-rynhu'), alt: 'Боксери кількох клубів разом у рингу' },
    ],
  },
];
