// Polish translations of the content in src/data. Keys mirror the English data (by slug or position).
// When you change English content, update the matching entry here.

export const profilePl = {
  location: 'Polska',
  workMode: 'Wyłącznie zdalnie · B2B',
  availability: 'Dostępny od zaraz: projekty i kontrakty B2B',
  headline: 'Tworzę aplikacje webowe, na których firmy pracują każdego dnia.',
  pitch:
    'Na koncie mam m.in. platformę telemedyczną, z której codziennie korzysta ~30 lekarzy, oprogramowanie targowe dla globalnej firmy medtech i system planowania tras, przez który przeszło ~50 000 zamówień. Prowadzę produkty od pomysłu do wdrożenia, pracuję z AI i dobrze odnajduję się w starszym kodzie.',
  cvPdf: '/cv/bartosz-podgruszecki-cv-pl.pdf',
  languages: [
    { name: 'Polski', level: 'ojczysty' },
    { name: 'Angielski', level: 'B2+/C1 (swobodna komunikacja w pracy)' }
  ],
  education: [
    { school: 'Uniwersytet Ekonomiczny we Wrocławiu', degree: 'Magister, Informatyka i ekonometria', years: '2010-2012' },
    { school: 'Uniwersytet Ekonomiczny we Wrocławiu', degree: 'Licencjat, Informatyka i ekonometria', years: '2007-2010' }
  ]
}

export const highlightLabelsPl = [
  'lat tworzenia aplikacji webowych',
  'zamówień w moim systemie planowania tras',
  'pacjentów na platformie telemedycznej, którą rozwijam'
]

export const skillsPl = [
  { group: 'Frontend i mobile' },
  { group: 'Backend i platformy' },
  {
    group: 'AI i sposób pracy',
    items: ['Claude Code', 'Cursor', 'Integracje MCP', 'Asystenci AI (głos i czat)', 'Playwright', 'Vitest', 'Git', 'CI/CD (GitHub Actions)', 'Modernizacja starszego kodu']
  }
]

export const servicesPl = [
  {
    title: 'Nowy produkt od pomysłu do wdrożenia',
    text: 'Od MVP do stabilnego produktu: architektura, interfejs, backend, wdrożenie i utrzymanie. Jedna osoba odpowiedzialna za cały projekt.'
  },
  {
    title: 'Konfiguratory 3D produktów',
    text: 'Konfiguratory 3D z wyceną na żywo, eksportem do PDF i zamawianiem online. Działają już u 4 producentów konstrukcji stalowych.'
  },
  {
    title: 'Przejęcie istniejącej aplikacji',
    text: 'Przejmuję istniejący kod, stabilizuję go i rozwijam bez ryzykownego przepisywania od zera.'
  },
  {
    title: 'Funkcje AI i automatyzacja',
    text: 'Asystenci głosowi i czatowi, którzy odpowiadają na pytania, zbierają dane i pomagają klientom umówić wizytę, a do tego integracje i automatyzacja procesów.'
  }
]

type JobPl = {
  company?: string
  type?: string
  summary: string
  cvSummary?: string
  bullets?: string[]
  engagements?: { company?: string; type?: string; summary: string; bullets: string[] }[]
}

export const jobsPl: JobPl[] = [
  {
    company: 'Własna działalność',
    type: 'Działalność gospodarcza od 2019 · B2B',
    summary:
      'Pracuję równolegle dla kilku stałych klientów, zwykle samodzielnie lub w zespołach do 5 osób, i odpowiadam za projekty od analizy i wyceny po wdrożenie i utrzymanie. Na co dzień korzystam z AI (Claude Code, Cursor): agenci piszą większość kodu, a ja planuję, robię code review i zabezpieczam zmiany testami automatycznymi.',
    cvSummary:
      'Kilku stałych klientów równolegle, samodzielnie lub w zespołach do 5 osób. Praca z AI: agenci (Claude Code, Cursor) piszą większość kodu, a ja planuję, robię code review i zabezpieczam zmiany testami.',
    engagements: [
      {
        type: 'Wspólnik · B2B',
        summary: 'Główny programista platformy telemedycznej (~30 lekarzy dziennie) i oprogramowania targowego dla globalnej firmy medtech.',
        bullets: [
          'Główny programista [platformy telemedycznej](case:telehealth-platform) dla amerykańskiej praktyki lekarskiej, większość kodu napisałem od zera (Next.js, TypeScript, Firebase, Twilio): **~30 lekarzy** dziennie, **~6 000 pacjentów**, **~6 500 konsultacji**.',
          'Główny programista [platformy do prezentacji na targach](case:trade-show-platform) dla globalnej firmy medtech (Next.js, Expo, Firebase): **15 targów rocznie**, do **~1 000 użytkowników** na targach, check-in kodami QR i synchronizacja z CRM.',
          'Współtworzę w zespole **asystenta AI (głos i czat)** dla branży medycznej (w trakcie tworzenia): prowadzi wstępny wywiad, pomaga umówić wizytę i odpowiada na częste pytania.',
          'Zaprojektowałem i zbudowałem [stronę firmy](case:voltiso-website) (Astro); tworzyłem aplikacje w Expo i strony na headless CMS (Sanity.io, Storyblok, Strapi), przygotowuję wyceny i wdrażam nowych programistów.'
        ]
      },
      {
        company: 'Własne produkty i klienci bezpośredni',
        summary: 'Routes Planner (~50 000 zamówień, 11 firm) i konfiguratory 3D dla 4 producentów.',
        bullets: [
          'Zaprojektowałem i zbudowałem od zera [Routes Planner](case:routes-planner) (Vue.js, Symfony, MySQL/PostgreSQL, Mapbox), system planowania zamówień i tras dostaw: codziennie używa go **11 firm**, przeszło przez niego **~50 000 zamówień**. Prowadzę prace nad wersją SaaS.',
          'Zbudowałem [konfigurator 3D garaży i kojców](https://konfigurator-robstal.bluepear.pl) (React, Three.js) używany przez **4 producentów** konstrukcji stalowych: wycena na żywo, PDF z rzutami technicznymi i zamawianie online.'
        ]
      },
      {
        summary: 'Platforma usług domowych: strona, panel klienta i system rezerwacji.',
        bullets: [
          'Praca nad platformą usług domowych, głównie po stronie frontendu: panel klienta, system rezerwacji, strona firmowa i landing page.',
          'Tworzenie i utrzymanie funkcji backendowych w systemach wewnętrznych i dla klientów.'
        ]
      }
    ]
  },
  {
    company: 'Freelance',
    type: 'Projekty dla agencji i firm, m.in. BluePear',
    summary: 'Samodzielne projekty dla agencji i firm: strony, sklepy, aplikacje webowe i pierwsze konfiguratory 3D.',
    bullets: [
      'Tworzyłem aplikacje webowe w Vue.js i React z Three.js oraz backend w Laravelu i API Platform (REST, JWT).',
      'Napisałem system zarządzania sprawami z generatorem dokumentów PDF dla kancelarii prawnej oraz system zarządzania zamówieniami ze znacznikami na mapie dla producenta konstrukcji stalowych (pierwsza wersja [Routes Plannera](case:routes-planner)).',
      'Tworzyłem dedykowane motywy i wtyczki WordPress, optymalizowałem strony pod SEO i szybkość ładowania.'
    ]
  }
]

type ProjectPl = {
  title?: string
  period?: string
  industry: string
  summary: string
  impact?: string
  description: string[]
  galleryAlts?: string[]
  cover?: { title?: string; note?: string }
  tags?: string[]
}

export const projectsPl: Record<string, ProjectPl> = {
  'routes-planner': {
    cover: { note: 'Zamówienia i trasy dostaw' },
    period: 'od 2012',
    industry: 'Produkcja · własny produkt',
    summary:
      'System zarządzania zamówieniami i planowania tras dostaw dla producentów. Zaprojektowałem go i zbudowałem od zera, od bazy danych po interfejs.',
    impact: '~50 000 zamówień · codziennie używany przez 11 firm',
    description: [
      'Dyspozytorzy widzą każde zamówienie jako znacznik na mapie i grupują zamówienia w trasy dla kierowców, a klienci dostają automatyczne powiadomienia e-mail i SMS. Zamówienia są importowane z zewnętrznych platform sprzedażowych (API Base.com).',
      'Wersja 2 to przepisanie systemu od zera: planowanie i optymalizacja tras, role użytkowników i pośrednicy, rozbudowane statusy zamówień, archiwum i kosz, dokumenty PDF/DOC dla tras i produkcji oraz szybka praca na dużej liczbie rekordów.',
      'Na co dzień korzysta z niego 11 firm, a w systemie obsłużono już ok. 50 000 zamówień. Powstaje wersja SaaS dla wielu firm.'
    ],
    galleryAlts: [
      'Routes Planner: lista zamówień obok mapy ze znacznikami',
      'Routes Planner: szczegóły zamówienia z danymi klienta, produktem, płatnością, trasą i historią',
      'Routes Planner: lista zaplanowanych tras z kolorami i ich zamówieniami na mapie',
      'Routes Planner: szczegóły trasy z przystankami, płatnościami i powiadomieniami',
      'Routes Planner: wygenerowany PDF trasy dla kierowcy ze szczegółami zamówień i produktów',
      'Routes Planner: lista użytkowników z danymi konta i ustawieniami wysyłki przez Gmail'
    ]
  },
  '3d-configurator': {
    cover: { title: 'Konfigurator', note: 'Garaże i kojce w 3D' },
    title: 'Konfigurator 3D garaży i kojców',
    period: 'od 2017',
    industry: 'Branża stalowa · e-commerce',
    summary:
      'Konfigurator 3D działający w czasie rzeczywistym. Klient projektuje garaż blaszany lub kojec, od razu widzi cenę i wysyła zamówienie.',
    impact: 'Używany przez Robstal, At-Stal, Blach-Trans i Taurustal · duża część ich zamówień zaczyna się właśnie tutaj',
    description: [
      'Zaczynał jako kalkulator ceny oparty na formularzu, a wyrósł na pełny konfigurator 3D: najpierw w Vue.js, dziś w React i Three.js.',
      'Klient wybiera wymiary, dach, bramy, profile konstrukcji i kolory, a model 3D i cena aktualizują się na żywo. Każdą konfigurację można pobrać jako PDF z rzutami technicznymi i wysłać jako zamówienie.'
    ],
    galleryAlts: [
      'Konfigurator garażu 3D: panel opcji i podgląd 3D na żywo',
      'Konfigurator: rodzaj, wymiary i położenie bramy',
      'Konfigurator: wybór profilu konstrukcji',
      'Konfigurator: wygenerowany PDF z rzutami technicznymi',
      'Konfigurator kojca 3D z ceną',
      'Konfigurator na telefonie'
    ]
  },
  'telehealth-platform': {
    title: 'Platforma telemedyczna',
    period: 'od 2018',
    industry: 'Medycyna · praktyka lekarska w USA',
    summary:
      'Platforma wideokonsultacji dla amerykańskiej praktyki lekarskiej: rezerwacje, rozmowy wideo i czat z pacjentami, dokumenty i płatności.',
    impact: '~30 lekarzy dziennie · ~6 000 pacjentów · ~6 500 konsultacji',
    description: [
      'Pacjent rezerwuje termin, płaci i dołącza do wideokonsultacji z czatem prosto z przeglądarki. Lekarze zarządzają kalendarzami, pacjentami i udostępnianą dokumentacją medyczną, a administratorzy mają raporty i eksport do CSV.',
      'Ruszyła tuż przed pandemią COVID-19 i codziennie korzysta z niej ok. 30 lekarzy. Obsłużyła już prawie 6 000 pacjentów i 6 500 konsultacji.'
    ],
    galleryAlts: [
      'Platforma telemedyczna: panel administratora z konsultacjami i pacjentami',
      'Platforma telemedyczna: profil pacjenta z konsultacjami, badaniami obrazowymi, płatnościami i dokumentami'
    ]
  },
  'trade-show-platform': {
    title: 'Platforma do prezentacji na targach',
    period: 'od 2019',
    industry: 'Medycyna · globalna firma medtech',
    summary:
      'Aplikacja webowa i mobilna do planowania i prowadzenia prezentacji produktów na targach w USA. Jako główny programista zbudowałem większość od zera.',
    impact: '15 targów rocznie · do ~1 000 użytkowników podczas 3-dniowych targów',
    description: [
      'Uczestnicy rezerwują prezentacje produktów, prezenterzy zarządzają swoim harmonogramem i zbierają leady, a obsługa rejestruje odwiedzających, skanując kody QR w aplikacji mobilnej. Raporty i zebrane rozmowy trafiają do CRM.',
      'Obsługuje ok. 15 targów rocznie, w tym 3 duże, z ok. 1 000 użytkowników w ciągu trzech dni. Prowadzę rozwój projektu, a dwóch innych programistów pomaga w wybranych obszarach.'
    ],
    galleryAlts: [
      'Platforma targowa: aktywne i nadchodzące targi oraz wyróżnione prezentacje produktów',
      'Platforma targowa: panel z prezentacjami, spotkaniami, leadami i raportami',
      'Platforma targowa: mobilny check-in kodem QR'
    ]
  },
  'voltiso-website': {
    cover: { note: 'Strona software house’u' },
    title: 'Strona Voltiso',
    industry: 'Software house · strona firmowa',
    summary:
      'Nowa strona Voltiso, software house’u, którego jestem wspólnikiem. Zaprojektowałem ją i zbudowałem: szybka, statyczna strona prezentująca nasze realizacje, usługi i sposób pracy.',
    impact: 'Lighthouse 97 na telefonie / 100 na komputerze · 100 w dostępności, dobrych praktykach i SEO',
    description: [
      'Zbudowana w Astro z własnym CSS, bez frameworka UI: animowany hero, podstrony case studies, interaktywne panele, oś procesu, usługi i FAQ. Responsywna od telefonu po desktop.',
      'SEO i wyszukiwanie przez AI są wbudowane: dane strukturalne JSON-LD na każdej stronie (Organization, FAQPage, CollectionPage, WebPage oraz CreativeWork dla case studies), sitemap i llms.txt. Formularz kontaktowy wysyła wiadomości przez endpoint serverless na Vercelu, chroniony przez Cloudflare Turnstile i restrykcyjne Content Security Policy.'
    ],
    galleryAlts: [
      'Strona Voltiso: hero z hasłem „Your product team, faster with AI”',
      'Strona Voltiso: wybrane realizacje w formie kart case studies',
      'Strona Voltiso: interaktywne panele o tym, jak pracuje zespół',
      'Strona Voltiso: usługi z tagami technologii',
      'Strona Voltiso: formularz kontaktowy z budżetem i opisem projektu',
      'Strona Voltiso na telefonie'
    ]
  },
  'update-guard': {
    cover: { note: 'Bezpieczne aktualizacje' },
    galleryAlts: ['update-guard: raport ze zdjęciami przed i po dla każdej różnicy'],
    industry: 'Open source',
    summary: 'Narzędzie wiersza poleceń i GitHub Action, które porównuje stronę przed aktualizacją zależności i po niej i opisuje prostym językiem, co się zmieniło.',
    description: [
      'Narzędzie wiersza poleceń i GitHub Action do porównywania strony przed aktualizacją zależności i po niej. Otwiera podstrony w Chrome w kilku szerokościach ekranu i raportuje, co się zmieniło, ze zdjęciami przed i po.',
      'Na tym portfolio sprawdza aktualizacje zależności: mniejsze, które niczego na stronie nie zmieniają, są łączone automatycznie.'
    ]
  },
  portfolio: {
    galleryAlts: ['To portfolio: strona główna'],
    title: 'To portfolio',
    industry: 'Projekt własny',
    summary: 'Statyczna strona w Astro bez frameworka po stronie przeglądarki, z generowanym CV i pełnym SEO.',
    description: [
      'Strona przepisana z Next.js na Astro: statyczny HTML, brak frameworka po stronie przeglądarki i zoptymalizowane obrazy.',
      'CV powstaje z tych samych danych co strona i jest eksportowane do PDF podczas budowania.'
    ]
  },
  'covid-entry-screening': {
    cover: { title: 'Kontrola\nwstępu', note: 'Ankieta COVID-19' },
    galleryAlts: ['Kontrola wstępu COVID-19: ankieta wypełniana w imieniu pacjenta'],
    title: 'Kontrola wstępu COVID-19',
    industry: 'Medycyna',
    summary: 'Aplikacja z ankietą zdrowotną, która w czasie pandemii COVID-19 pomagała placówce medycznej decydować, kogo wpuścić.',
    description: [
      'Pracownicy i pacjenci wypełniali ankietę o objawach, a placówka na jej podstawie decydowała, czy mogą wejść na jej teren. Zapisane ankiety były podkładką prawną dla każdej takiej decyzji.',
      'Aplikacja w Next.js i TypeScript z uwierzytelnianiem i bazą danych Firebase.'
    ]
  },
  'pain-tracker': {
    cover: { note: 'Dziennik objawów' },
    galleryAlts: ['Pain Tracker: ekrany aplikacji mobilnej'],
    industry: 'Medycyna',
    summary: 'Śledzenie objawów pacjentów: aplikacja mobilna dla pacjentów i panel webowy dla lekarzy.',
    description: [
      'Lekarze zarządzają pacjentami, objawami i lekami w panelu webowym; pacjenci zapisują objawy w aplikacji mobilnej i wysyłają raporty lekarzom.',
      'Aplikacja mobilna w Expo z AWS Cognito, panel w React i Material UI, AWS S3 na zdjęcia i AWS Lambda do wysyłki raportów e-mailem.'
    ]
  },
  '3d-reconstruction-viewer': {
    cover: { title: 'Podgląd 3D', note: 'Rekonstrukcja budynku' },
    galleryAlts: ['Ilustracja: przeglądarka rekonstrukcji 3D z przykładowym budynkiem'],
    title: 'Przeglądarka rekonstrukcji 3D',
    industry: 'Budownictwo',
    summary: 'Przeglądarka do poruszania się po rekonstrukcji 3D budynku.',
    description: [
      'Aplikacja w React i Three.js do oglądania modelu 3D budynku z wirtualnymi znacznikami, hostowana na AWS S3 + CloudFront, z interfejsem w Material UI.'
    ]
  },
  taurustal: {
    cover: { note: 'Konfigurator 3D' },
    galleryAlts: ['Strona Taurustal z konfiguratorem garaży w menu'],
    title: 'Konfigurator 3D Taurustal',
    industry: 'Branża stalowa',
    summary: 'Mój pierwszy konfigurator garaży 3D: Vue.js i Three.js, z panelem cen w WordPressie.',
    description: [
      'Responsywny konfigurator garaży 3D do zamawiania garaży na wymiar. Dedykowana wtyczka WordPress pozwala firmie zarządzać cenami i parametrami.'
    ]
  }
}
