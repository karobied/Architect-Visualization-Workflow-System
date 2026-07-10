import { 
  Client, 
  Project, 
  ProjectType, 
  ProjectStatus, 
  Priority, 
  RevisionStatus, 
  AcceptanceStatus, 
  SystemSettings 
} from '../types';

export const initialClients: Client[] = [
  {
    id: 'client-1',
    name: 'ArchStudio S.A.',
    contactPerson: 'Monika Wiśniewska',
    email: 'm.wisniewska@archstudio.pl',
    phone: '+48 601 234 567',
    notes: 'Kluczowy partner komercyjny. Wymaga wysokiej precyzji w ujęciach oświetlenia wieczornego.'
  },
  {
    id: 'client-2',
    name: 'Modern Living Sp. z o.o.',
    contactPerson: 'Robert Lewandowski',
    email: 'r.lewandowski@modernliving.com',
    phone: '+48 502 987 654',
    notes: 'Inwestor mieszkaniowy. Preferuje styl minimalistyczny, skandynawski oraz ciepłe odcienie drewna.'
  },
  {
    id: 'client-3',
    name: 'Silesia Developer',
    contactPerson: 'Krzysztof Kowalski',
    email: 'k.kowalski@silesiadeveloper.pl',
    phone: '+48 32 456 78 90',
    notes: 'Duże projekty komercyjne, parki logistyczne oraz retail. Szybkie terminy realizacji.'
  }
];

export const initialProjects: Project[] = [
  {
    id: 'project-1',
    name: 'Apartamenty Widokowe Karkonosze',
    clientId: 'client-1',
    type: ProjectType.BUILDING,
    deadline: '2026-07-25',
    status: ProjectStatus.REVISIONS,
    priority: Priority.HIGH,
    description: 'Wizualizacje zewnętrzne luksusowego kompleksu apartamentów w Karkonoszach z widokiem na Śnieżkę. Trzy ujęcia: dzienny szeroki kadr, wieczorne zbliżenie tarasów, oraz rzut z lotu ptaka.',
    brief: {
      vision: 'Luksusowy charakter górskiego kurortu wtopionego w naturalne otoczenie świerkowego lasu. Architektura łącząca kamień, ciemne drewno i duże przeszklenia.',
      visualStyle: 'Górski modernizm, ciepłe i klimatyczne oświetlenie zmierzchowe, delikatna mgła w dolinie.',
      rendersCount: 3,
      finalFormat: 'TIFF, PNG',
      resolution: '4K (3840x2160)',
      colorPalette: 'Kamień antracytowy, naturalny modrzew, ciepła żółć ze środka mieszkań, zieleń lasu.',
      references: [
        'Zdjecie_referencyjne_elewacja.jpg',
        'Inspiracja_swiatlo_wieczorne.png'
      ],
      deadline: '2026-07-25',
      technicalNotes: 'Przesłać modele rynien i obróbki blacharskiej. Bardzo ważne precyzyjne dopasowanie tekstury łupka kamiennego.',
      specialRequirements: 'Wymagana wysoka gęstość drzew 3D wokół inwestycji (świerki i modrzewie), bez płaskich plansz 2D.'
    },
    attachments: [
      {
        id: 'att-1',
        name: 'Rzuty_Karkonosze_v2_DWG.zip',
        size: '18.4 MB',
        type: 'blueprint',
        uploadedAt: '2026-07-01'
      },
      {
        id: 'att-2',
        name: 'Moodboard_Klimat_Gorski.pdf',
        size: '4.2 MB',
        type: 'moodboard',
        uploadedAt: '2026-07-02'
      },
      {
        id: 'att-3',
        name: 'Model_Koncepcja_3dsMax.fbx',
        size: '142.5 MB',
        type: 'model',
        uploadedAt: '2026-07-02'
      },
      {
        id: 'att-4',
        name: 'Render_Testowy_Kadr_1_Draft.jpg',
        size: '2.8 MB',
        type: 'photo',
        uploadedAt: '2026-07-03'
      }
    ],
    comments: [
      {
        id: 'comm-1',
        author: 'Monika Wiśniewska (Klient)',
        content: 'Kadry testowe wyglądają obiecująco. Jednak czy możemy zmienić kolorystykę modrzewia na bardziej naturalną, szarawą? Obecnie wpada za bardzo w pomarańcz.',
        createdAt: '2026-07-03T14:30:00Z',
        isRevision: true,
        revisionStatus: RevisionStatus.NEW
      },
      {
        id: 'comm-2',
        author: 'Admin AVWS (Wykonawca)',
        content: 'Poprawka przyjęta. Zmienimy saturację drewna w kierunku patynowanego modrzewia syberyjskiego i wyślemy zaktualizowany render testowy jutro.',
        createdAt: '2026-07-04T08:15:00Z',
        isRevision: false
      }
    ],
    history: [
      {
        id: 'hist-1',
        date: '2026-07-01T10:00:00Z',
        action: 'Utworzenie projektu oraz zaimportowanie briefu',
        user: 'Jan Kowalski'
      },
      {
        id: 'hist-2',
        date: '2026-07-02T12:00:00Z',
        action: 'Dodano pliki CAD oraz model 3D',
        user: 'Monika Wiśniewska'
      },
      {
        id: 'hist-3',
        date: '2026-07-03T09:40:00Z',
        action: 'Wgranie pierwszego testowego renderu ujęcia głównego',
        user: 'Jan Kowalski'
      },
      {
        id: 'hist-4',
        date: '2026-07-03T14:30:00Z',
        action: 'Klient dodał komentarz z poprawką (kolor modrzewia)',
        user: 'Monika Wiśniewska'
      }
    ]
  },
  {
    id: 'project-2',
    name: 'Penthouse Warszawa Śródmieście',
    clientId: 'client-1',
    type: ProjectType.INTERIOR,
    deadline: '2026-07-10',
    status: ProjectStatus.TO_ACCEPT,
    priority: Priority.MEDIUM,
    description: 'Wizualizacje luksusowych wnętrz dwupoziomowego penthouse’u w Warszawie. Salon z antresolą, sypialnia master z salonem kąpielowym, oraz taras z jacuzzi na dachu.',
    brief: {
      vision: 'Ekskluzywne, nowoczesne wnętrze w stylu soft-loft z akcentami włoskiego designu. Dużo światła, naturalne materiały (marmur, szczotkowany metal, dąb).',
      visualStyle: 'Słoneczne popołudnie, naturalne ostre cienie, bogata zieleń we wnętrzu, widok za oknem na panoramę Warszawy.',
      rendersCount: 5,
      finalFormat: 'PNG',
      resolution: '5K (5120x2880)',
      colorPalette: 'Biel, beż, szarości, szczotkowane złoto, czarny dębowy fornir.',
      references: [
        'Zdjecie_Inspiracja_Marmur.jpg',
        'Widok_Warszawa_Tlo.jpg'
      ],
      deadline: '2026-07-10',
      technicalNotes: 'Wykorzystać modele mebli marek Minotti i B&B Italia według specyfikacji PDF.',
      specialRequirements: 'Wkleić realny widok z dachu budynku ze zdjęcia dostarczonego przez klienta.'
    },
    attachments: [
      {
        id: 'att-5',
        name: 'Penthouse_Rzuty_Instalacje_v3.pdf',
        size: '4.8 MB',
        type: 'blueprint',
        uploadedAt: '2026-06-20'
      },
      {
        id: 'att-6',
        name: 'Specyfikacja_Mebli_Zrodla.pdf',
        size: '12.3 MB',
        type: 'blueprint',
        uploadedAt: '2026-06-21'
      },
      {
        id: 'att-7',
        name: 'Zdjecie_Panoramiczne_Tlo_Warszawa.jpg',
        size: '34.1 MB',
        type: 'photo',
        uploadedAt: '2026-06-21'
      },
      {
        id: 'att-8',
        name: 'Salon_Final_Render_4K.jpg',
        size: '9.4 MB',
        type: 'final',
        uploadedAt: '2026-07-03'
      },
      {
        id: 'att-9',
        name: 'Sypialnia_Final_Render_4K.jpg',
        size: '8.1 MB',
        type: 'final',
        uploadedAt: '2026-07-03'
      }
    ],
    comments: [
      {
        id: 'comm-3',
        author: 'Monika Wiśniewska (Klient)',
        content: 'Wszystkie rendery są absolutnie przepiękne! Zgodne z naszymi wytycznymi w 100%. Zgłaszam gotowość do podpisania protokołu odbioru.',
        createdAt: '2026-07-04T09:00:00Z',
        isRevision: false
      }
    ],
    history: [
      {
        id: 'hist-5',
        date: '2026-06-20T11:00:00Z',
        action: 'Inicjalizacja projektu wnętrz',
        user: 'Jan Kowalski'
      },
      {
        id: 'hist-6',
        date: '2026-06-25T15:00:00Z',
        action: 'Zakończono modelowanie geometrii salonu i sypialni',
        user: 'Jan Kowalski'
      },
      {
        id: 'hist-7',
        date: '2026-06-30T10:12:00Z',
        action: 'Wysłano pierwsze rendery testowe niskiej rozdzielczości',
        user: 'Jan Kowalski'
      },
      {
        id: 'hist-8',
        date: '2026-07-03T16:45:00Z',
        action: 'Wgranie finalnych renderów w wysokiej rozdzielczości',
        user: 'Jan Kowalski'
      },
      {
        id: 'hist-9',
        date: '2026-07-04T09:00:00Z',
        action: 'Zgłoszenie gotowości do odbioru przez wykonawcę',
        user: 'Jan Kowalski'
      }
    ],
    acceptanceProtocol: {
      id: 'protocol-project-2',
      projectName: 'Penthouse Warszawa Śródmieście',
      clientName: 'ArchStudio S.A.',
      datePrepared: '2026-07-04',
      checklist: [
        { id: 'ch-1', text: 'Zgodność rzutów funkcjonalnych z wizualizacjami', checked: true },
        { id: 'ch-2', text: 'Wykonanie wszystkich 5 zaplanowanych renderów', checked: true },
        { id: 'ch-3', text: 'Zgodność rozdzielczości i formatu plików (5K PNG)', checked: true },
        { id: 'ch-4', text: 'Przekazanie praw autorskich majątkowych do renderów', checked: true },
        { id: 'ch-5', text: 'Przekazanie końcowych plików bez znaków wodnych', checked: true }
      ],
      status: AcceptanceStatus.PENDING,
      contractorDetails: {
        companyName: 'AVWS Pixel Perfect Labs',
        representative: 'Jan Kowalski',
        address: 'ul. Koszykowa 61, 00-667 Warszawa',
        nip: '1234567890'
      },
      clientDetails: {
        companyName: 'ArchStudio S.A.',
        representative: 'Monika Wiśniewska',
        email: 'm.wisniewska@archstudio.pl'
      },
      comments: 'Dzieło zostało wykonane terminowo i zgodnie z wysokimi standardami jakości branżowej.',
      rightsTransferred: true
    }
  },
  {
    id: 'project-3',
    name: 'Biurowiec GreenTower Gliwice',
    clientId: 'client-3',
    type: ProjectType.BUILDING,
    deadline: '2026-08-15',
    status: ProjectStatus.MODELING,
    priority: Priority.CRITICAL,
    description: 'Wizualizacje nowoczesnego, ekologicznego biurowca w centrum Gliwic. Nacisk na szklaną fasadę, panele fotowoltaiczne, zielone tarasy na dachu oraz tętniącą życiem przestrzeń publiczną na poziomie parteru.',
    brief: {
      vision: 'Nowoczesny, proekologiczny biurowiec klasy A. Dynamiczne odbicia światła na szkle fasady, dużo zieleni wertykalnej i ludzi na placu.',
      visualStyle: 'Słoneczny, dynamiczny dzień roboczy. Aktywny ruch pieszy, nowoczesne samochody elektryczne w tle.',
      rendersCount: 4,
      finalFormat: 'JPG, PNG',
      resolution: '4K (3840x2160)',
      colorPalette: 'Zieleń roślin, czyste szkło refleksyjne, grafitowe profile metalowe.',
      references: ['Referencja_Fasada_Szklana.png'],
      deadline: '2026-08-15',
      technicalNotes: 'Fasada ma rygorystyczny podział modułowy 135cm. Zachować pełną dokładność architektoniczną.',
      specialRequirements: 'Dodać model 3D otaczających budynków sąsiednich dla zachowania kontekstu przestrzennego.'
    },
    attachments: [
      {
        id: 'att-10',
        name: 'Model_Sketchup_Baza_Architektoniczna.skp',
        size: '88.3 MB',
        type: 'model',
        uploadedAt: '2026-06-29'
      },
      {
        id: 'att-11',
        name: 'Zalozenia_Elewacji_GreenTower.pdf',
        size: '5.6 MB',
        type: 'blueprint',
        uploadedAt: '2026-06-29'
      }
    ],
    comments: [
      {
        id: 'comm-4',
        author: 'Krzysztof Kowalski (Klient)',
        content: 'Pamiętajcie proszę o zamieszczeniu logotypu Silesia Developer nad głównym wejściem do biurowca.',
        createdAt: '2026-06-30T11:20:00Z',
        isRevision: false
      }
    ],
    history: [
      {
        id: 'hist-10',
        date: '2026-06-29T09:00:00Z',
        action: 'Rozpoczęcie prac i pobranie rzutów od inwestora',
        user: 'Jan Kowalski'
      },
      {
        id: 'hist-11',
        date: '2026-07-02T16:00:00Z',
        action: 'Zakończono optymalizację modelu sąsiedztwa i topografii terenu',
        user: 'Jan Kowalski'
      }
    ]
  },
  {
    id: 'project-4',
    name: 'Osiedle Leśne Podlasie',
    clientId: 'client-2',
    type: ProjectType.HOUSING,
    deadline: '2026-09-01',
    status: ProjectStatus.BRIEF,
    priority: Priority.LOW,
    description: 'Koncepcja osiedla 20 domków jednorodzinnych w technologii drewnianej na Podlasiu. Wizualizacje urbanistyczne, ujęcia drogowe oraz detal elewacji z bliska.',
    brief: {
      vision: 'Harmonia z naturą. Domy pasywne o nowoczesnej bryle stodoły, wykończone opalanym drewnem (shou sugi ban).',
      visualStyle: 'Wczesny poranek, delikatna rosa, naturalne leśne filtrowane światło przechodzące przez liście.',
      rendersCount: 6,
      finalFormat: 'PNG, PSD',
      resolution: '4K',
      colorPalette: 'Opalana czerń, popielaty szary, mech leśny, naturalny mikrocement.',
      references: ['Stodola_Shou_Sugi_Ban.jpg'],
      deadline: '2026-09-01',
      technicalNotes: 'Brak skomplikowanych instalacji. Skupienie na klimacie i integracji z otaczającymi sosnami.',
      specialRequirements: 'Materiały roślinne charakterystyczne dla puszczy - paprocie, mchy, wrzosy.'
    },
    attachments: [
      {
        id: 'att-12',
        name: 'Koncepcja_PZT_Osiedle_Lesne.pdf',
        size: '3.1 MB',
        type: 'blueprint',
        uploadedAt: '2026-07-03'
      }
    ],
    comments: [],
    history: [
      {
        id: 'hist-12',
        date: '2026-07-03T15:20:00Z',
        action: 'Założenie projektu, oczekiwanie na model 3D od architekta osiedla',
        user: 'Jan Kowalski'
      }
    ]
  },
  {
    id: 'project-5',
    name: 'Pasaż Handlowy Silesia',
    clientId: 'client-3',
    type: ProjectType.URBANISM,
    deadline: '2026-06-25',
    status: ProjectStatus.ACCEPTED,
    priority: Priority.MEDIUM,
    description: 'Renowacja pasażu i strefy restauracyjnej w istniejącym centrum handlowym. Realistyczne odwzorowanie nowych okładzin ściennych, świetlików dachowych oraz małej architektury.',
    brief: {
      vision: 'Rewitalizacja zniszczonej przestrzeni. Przemiana w nowoczesny bento-food-court. Dużo drewna, oświetlenia neonowego i wysp z roślinami.',
      visualStyle: 'Jasny dzień z dachu szklanego, zróżnicowane sztuczne oświetlenie restauracji.',
      rendersCount: 2,
      finalFormat: 'PNG',
      resolution: '4K',
      colorPalette: 'Mosiądz, dąb naturalny, neony LED, butelkowa zieleń.',
      references: [],
      deadline: '2026-06-25',
      technicalNotes: 'Ująć detale mebli tapicerowanych i donic.',
      specialRequirements: 'Wizualizacje z dużą gęstością postaci 3D odwiedzających.'
    },
    attachments: [
      {
        id: 'att-13',
        name: 'Silesia_Inwentaryzacja_3D.dwg',
        size: '42.9 MB',
        type: 'blueprint',
        uploadedAt: '2026-06-10'
      },
      {
        id: 'att-14',
        name: 'Pasz_Handlowy_Final_Kadr_1_Signed.png',
        size: '12.4 MB',
        type: 'final',
        uploadedAt: '2026-06-22'
      },
      {
        id: 'att-15',
        name: 'Protokol_Odbioru_Silesia_Sign.pdf',
        size: '1.2 MB',
        type: 'final',
        uploadedAt: '2026-06-24'
      }
    ],
    comments: [
      {
        id: 'comm-5',
        author: 'Krzysztof Kowalski (Klient)',
        content: 'Dziękujemy za ekspresowe wdrożenie wszystkich zgłoszonych poprawek oświetleniowych. Protokół podpisany elektronicznie!',
        createdAt: '2026-06-24T10:00:00Z',
        isRevision: false
      }
    ],
    history: [
      {
        id: 'hist-13',
        date: '2026-06-10T09:00:00Z',
        action: 'Inicjalizacja zlecenia',
        user: 'Jan Kowalski'
      },
      {
        id: 'hist-14',
        date: '2026-06-22T14:00:00Z',
        action: 'Przekazanie ostatecznych renderów 4K',
        user: 'Jan Kowalski'
      },
      {
        id: 'hist-15',
        date: '2026-06-24T10:00:00Z',
        action: 'Pomyślne zakończenie odbioru i podpisanie protokołu',
        user: 'Krzysztof Kowalski'
      }
    ],
    acceptanceProtocol: {
      id: 'protocol-project-5',
      projectName: 'Pasaż Handlowy Silesia',
      clientName: 'Silesia Developer',
      datePrepared: '2026-06-23',
      dateAccepted: '2026-06-24',
      checklist: [
        { id: 'ch-11', text: 'Wykonanie wszystkich 2 renderów strefy food-court', checked: true },
        { id: 'ch-12', text: 'Zgodność z projektami branżowymi dostawcy oświetlenia', checked: true },
        { id: 'ch-13', text: 'Przeniesienie praw autorskich majątkowych', checked: true }
      ],
      status: AcceptanceStatus.ACCEPTED,
      contractorDetails: {
        companyName: 'AVWS Pixel Perfect Labs',
        representative: 'Jan Kowalski',
        address: 'ul. Koszykowa 61, 00-667 Warszawa',
        nip: '1234567890'
      },
      clientDetails: {
        companyName: 'Silesia Developer',
        representative: 'Krzysztof Kowalski',
        email: 'k.kowalski@silesiadeveloper.pl'
      },
      comments: 'Zlecenie zrealizowane perfekcyjnie. Render z neonem u góry doskonale oddaje klimat nowej strefy gastronomicznej.',
      rightsTransferred: true,
      signatureText: 'Krzysztof Kowalski'
    }
  }
];

export const defaultSystemSettings: SystemSettings = {
  systemName: 'AVWS — Architect Visualization Workflow System',
  defaultWorkflowSteps: [
    'Brief',
    'Materiały',
    'Modelowanie',
    'Render testowy',
    'Poprawki',
    'Finalizacja',
    'Do odbioru',
    'Odebrany'
  ],
  defaultProjectTypes: [
    'Wnętrze',
    'Budynek',
    'Osiedle',
    'Produkt',
    'Urbanistyka',
    'Inny'
  ],
  contractor: {
    companyName: 'AVWS Pixel Perfect Labs S.C.',
    representative: 'Jan Kowalski',
    address: 'ul. Koszykowa 61, 00-667 Warszawa',
    nip: '5251234567',
    email: 'biuro@pixelperfectlabs.pl',
    phone: '+48 22 123 45 67'
  }
};
