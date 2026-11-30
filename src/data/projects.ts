import type { Project } from '../types'

// Mirrors the live LinkedIn Projects cards (29 Nov 2026).
// `description` is the card's one-line context; `longDescription` is the structured card text.
export const projects: Project[] = [
  {
    id: 'fidat',
    title: 'Fidat',
    description: 'A patient-facing Flutter app for healthcare financing in Saudi Arabia.',
    longDescription:
      "A patient-facing Flutter app for healthcare financing in Saudi Arabia: identity verification, financing applications, digital contract signing and payments.\n\nChallenge\nTake over an existing Flutter app, keep mobile delivery moving, add payments and prepare it for the client's security review.\n\nWhat I did\n• Reorganized sign-in and navigation first, then extended the app's feature-based Clean Architecture as I built new steps in the financing journey.\n• Integrated native card payments on iOS and Android and Apple Pay on iOS, and improved the installment and settlement flows.\n• Added an app lock and runtime app protection for the client's security and compliance requirements.\n• Helped set up shared handoffs with the backend and full-stack engineers, documenting API behavior and failure cases.\n\nResult\nAfter the handover, continued delivery as the sole mobile engineer, with card payments, Apple Pay and app protection added to the existing app.",
    tech: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Payments', 'Apple Pay', 'Mobile Security'],
    image: '/mobile-engineer/projects/fidat-cover.png',
    links: {
      caseStudy: '/mobile-engineer/case-studies/fidat-case-study.pdf',
    },
    featured: true,
  },
  {
    id: 'seven',
    title: 'SEVEN | سڤن',
    description: 'A modular Flutter app for Saudi Entertainment Ventures.',
    longDescription:
      'A modular Flutter app for Saudi Entertainment Ventures.\n\nChallenge\nDeliver features and shared UI changes, as part of a large Globant engineering team, in a Melos workspace that other teams depended on.\n\nWhat I did\n• Built transaction history with Clean Architecture and Cubit.\n• Implemented a recognized-user registration flow and a feature-flagged consent step.\n• Improved shared UI components.\n• Fixed a content fetch that UI rebuilds kept triggering.\n\nResult\nDelivered paginated transaction history with an empty state and unit and widget tests.',
    tech: ['Flutter', 'Clean Architecture', 'Cubit', 'Melos', 'Unit & Widget Testing', 'Localization (EN/AR)'],
    image: '/mobile-engineer/projects/seven-cover.png',
    links: {
      caseStudy: '/mobile-engineer/case-studies/seven-case-study.pdf',
      appStore: 'https://apps.apple.com/us/app/seven-%D8%B3%DA%A4%D9%86/id6768239349',
      playStore: 'https://play.google.com/store/apps/details?id=com.qiddiya.sevensa',
    },
    featured: true,
  },
  {
    id: 'maraya',
    title: 'Maraya | مرايا',
    description: 'A luxury fashion e-commerce app for the Saudi market.',
    longDescription:
      'A luxury fashion e-commerce app for the Saudi market.\n\nChallenge\nTake over an inherited Flutter app shortly before launch, then decide what to fix before and after release.\n\nWhat I did\n• Before launch: set up crash monitoring, app updates and messaging, and worked on Tabby checkout.\n• After release: added attribution and reorganized the core shopping flows.\n\nResult\nShipped the production release in July 2024 and continued as the sole mobile engineer afterward.',
    tech: ['Flutter', 'Sentry', 'Shorebird', 'Customer.io', 'FCM', 'Adjust', 'Tabby'],
    image: '/mobile-engineer/projects/maraya-cover.png',
    links: {
      caseStudy: '/mobile-engineer/case-studies/maraya-case-study.pdf',
      playStore: 'https://play.google.com/store/apps/details?id=com.maraya.sa',
    },
    featured: true,
  },
  {
    id: 'urnt',
    title: 'URNT | يورينت',
    description: "A Flutter property rental and booking app, with the guest and host sides in one app.",
    longDescription:
      "A Flutter property rental and booking app, with the guest and host sides in one app.\n\nWhat I did\n• Built the app from scratch.\n• Built search for hourly, daily and monthly stays, with map-based locations and filters.\n• Built booking, calendar availability and day-by-day pricing.\n• Built host tools for listing a property with photos and videos, discounts and packages.\n• Integrated online payments, including Apple Pay and a buy-now-pay-later option, plus reviews, chat and push notifications.\n• Set up Sentry crash reporting and prepared the iOS and Android release builds.",
    tech: ['Flutter', 'Dart', 'iOS', 'Android'],
    image: '/mobile-engineer/projects/urnt-cover.png',
    links: {
      appStore: 'https://apps.apple.com/sa/app/urnt-%D9%8A%D9%88%D8%B1%D9%8A%D9%86%D8%AA/id6474184986',
      playStore: 'https://play.google.com/store/apps/details?id=com.urnt.urntapp',
    },
    featured: false,
  },
  {
    id: 'flutter-checker',
    title: 'Flutter Checker',
    description: 'A VS Code extension that flags outdated Flutter and Dart packages.',
    longDescription:
      "A VS Code extension that flags outdated Flutter and Dart packages.\n\nWhat I did\n• Built and published the extension.\n• Showed version differences inline in pubspec.yaml.\n• Added individual and bulk updates.\n\nResult\n1K+ installs on the VS Code Marketplace.",
    tech: ['Dart', 'VS Code', 'pub.dev'],
    image: '/mobile-engineer/projects/flutter-checker-cover.png',
    links: {
      live: 'https://marketplace.visualstudio.com/items?itemName=Abdelkhalik.flutter-checker',
    },
    featured: false,
  },
  {
    id: 'erwaa',
    title: 'Erwaa | إرواء',
    description: "A Flutter charity app in Saudi Arabia for ordering water for mosques and homes.",
    longDescription:
      "A Flutter charity app in Saudi Arabia for ordering water for mosques and homes, which I joined as a senior mobile engineer during its early MVP stage.\n\nWhat I did\n• Built the mosque ordering flow: choosing a mosque on the map, its products and the order summary.\n• Added scheduled and recurring orders, gift orders, and offers and brands on the products page.\n• Reviewed and merged pull requests across the team, and contributed to the driver app.\n• Supported App Store and Google Play releases.\n\nLater contribution\nIn a separate part-time engagement after my Squadio contract ended, I integrated Apple Pay and card checkout, added the wallet, and automated mobile builds and distribution with Fastlane and Bitbucket Pipelines.\n\nProduct reach\nErwaa has 100K+ downloads on Google Play.",
    tech: ['Flutter', 'BLoC', 'Firebase', 'REST APIs'],
    image: '/mobile-engineer/projects/erwaa-cover.png',
    links: {
      appStore: 'https://apps.apple.com/eg/app/erwaa-%D8%A5%D8%B1%D9%88%D8%A7%D8%A1/id1390956979',
      playStore: 'https://play.google.com/store/apps/details?id=com.erwaa.android',
    },
    featured: false,
  },
  {
    id: 'food-ordering',
    title: 'Food ordering apps',
    description: 'Three Flutter food-ordering apps: Cave. Eat. Play, Mahshihub and Hawawshy El Refaai.',
    longDescription:
      'Three Flutter food-ordering apps.\n\nWhat I did\n• Built Cave. Eat. Play from the start using Stacked, with Firebase Cloud Messaging and Crashlytics.\n• Contributed to Mahshihub and Hawawshy El Refaai, including a Flutter upgrade and iOS and Android release preparation for Mahshihub.',
    tech: ['Flutter', 'Stacked', 'FCM', 'Crashlytics'],
    image: '/mobile-engineer/projects/food-ordering-cover.png',
    links: {
      appStore: 'https://apps.apple.com/eg/app/cave-eat-play/id1553688456',
    },
    featured: false,
  },
  {
    id: 'jawhara',
    title: 'Jawhara | جوهره',
    description: 'A Saudi shopping app.',
    longDescription:
      'A Saudi shopping app.\n\nWhat I did\n• Developed Flutter commerce features: product search, cart and checkout.\n• Prepared iOS release builds.',
    tech: ['Flutter', 'REST APIs', 'QR Code'],
    image: '/mobile-engineer/projects/jawhara-cover.png',
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=online.jawhara',
    },
    featured: false,
  },
  {
    id: 'radwa-express',
    title: 'Radwa Express | رضوى إكسبريس',
    description: 'A Saudi grocery app.',
    longDescription:
      "A Saudi grocery app.\n\nWhat I did\n• Worked on online payments, cart rules and delivery-address selection.\n• Prepared TestFlight and Android internal-testing builds.\n\nProduct reach\nRadwa Express has 50K+ downloads on Google Play.",
    tech: ['Flutter', 'WordPress API', 'Payments'],
    image: '/mobile-engineer/projects/radwa-express-cover.png',
    links: {
      appStore: 'https://apps.apple.com/eg/app/radwa-express-%D8%B1%D8%B6%D9%88%D9%89-%D8%A5%D9%83%D8%B3%D8%A8%D8%B1%D9%8A%D8%B3/id1536911687',
      playStore: 'https://play.google.com/store/apps/details?id=sa.net.is.radwa',
    },
    featured: false,
  },
  {
    id: 'irondot',
    title: 'Early mobile work at IRONDOT',
    description: 'Ionic hybrid apps from 2016, then my first Flutter apps.',
    longDescription:
      'Ionic hybrid apps from 2016, then my first Flutter apps.\n\nWhat I did\n• Built Ionic apps from the start, including Facedeer, Salud, Babsimsim and CashPart1.\n• Built the front end of OTAGU, with a full Arabic version and right-to-left layouts.\n• Worked on my first Flutter apps, SiyanahCo and a reservation app.\n• In 2020, part-time Flutter work on Souqgate, Diva and Dardiry Pharmacy.\n\nEach app has its own card on my LinkedIn profile.',
    tech: ['Ionic Framework', 'Angular', 'Apache Cordova', 'Flutter'],
    image: '/mobile-engineer/projects/irondot-cover.png',
    links: {
      live: 'https://www.linkedin.com/in/moh-elabd/details/projects/',
    },
    featured: false,
  },
]
