import type { Experience } from '../types'

// Mirrors the live LinkedIn Experience entries (29 Nov 2026, after the Ahmed review fixes).
export const experiences: Experience[] = [
  {
    id: 'talento',
    company: 'Talento · Client: Fidat',
    position: 'Senior Mobile Engineer',
    period: 'Mar 2026 – Present',
    startDate: '2026-03',
    endDate: 'Present',
    summary:
      "I took over Fidat's Flutter app in March 2026 and became its sole mobile engineer after the handover. Fidat is a patient-facing healthcare-financing app for the Saudi market: identity verification, financing applications, digital contract signing and payments.",
    description: [
      'Own the mobile architecture of the existing Flutter app, and extended its feature-based Clean Architecture as I built new steps in the financing journey, starting by reorganizing sign-in and navigation so new journeys were easier to add.',
      "Own the mobile integration layer across many API integrations, and designed how the app holds each one's states and failure cases.",
      'Delivered native card payments on iOS and Android and Apple Pay on iOS, and improved the installment and settlement flows.',
      "Added an app lock on top of sign-in, and selected and integrated runtime app protection for the client's security and compliance requirements.",
      'Work directly with the UI/UX designer on usability decisions, reviewing flows for how they behave on mobile, not just how they look.',
      'Set up automated iOS releases and GitHub Actions release and pull-request checks, and extended the existing Android release workflow.',
      'Helped set up a shared way of handing off work with the backend and full-stack engineers: features in Jira, implementation handoffs in Markdown both ways, and docs in Confluence, documenting the API behavior and failure cases everyone builds from.',
    ],
    results: [
      'After the handover, I continued delivery as the sole mobile engineer and added native card payments, Apple Pay on iOS and runtime app protection to the existing app.',
    ],
    tech: ['Flutter', 'Dart', 'Swift', 'Kotlin', 'Clean Architecture', 'BLoC / Cubit', 'Payment Integrations', 'Apple Pay', 'GitHub Actions', 'Fastlane'],
  },
  {
    id: 'globant',
    company: 'Globant',
    position: 'Senior Mobile Engineer',
    period: 'Dec 2025 – Mar 2026',
    startDate: '2025-12',
    endDate: '2026-03',
    summary:
      'On a fixed-term contract, I contributed to SEVEN, a modular Flutter app for Saudi Entertainment Ventures, as part of a large Globant engineering team. I worked across feature modules and shared UI packages in a Melos workspace.',
    description: [
      'Built the transaction history feature in the account area using Clean Architecture and Cubit.',
      'Traced a recurring content-loading issue to a fetch that UI rebuilds kept triggering, and moved it into the widget lifecycle so it runs once after the screen is built and again when the language changes.',
      'Implemented a recognized-user flow in registration and a consent step controlled by a feature flag, and added analytics events for profile, consent and transactions.',
      'Improved shared UI components, including bottom sheets, the country picker and dropdowns.',
      'Contributed Arabic and English localization and right-to-left UI fixes.',
    ],
    results: [
      'Delivered paginated transaction history with an empty state and tests across the data, domain and presentation layers, including unit and widget tests.',
    ],
    tech: ['Flutter', 'Melos', 'Clean Architecture', 'BLoC / Cubit', 'Design Systems', 'Unit & Widget Testing', 'Localization (EN/AR)'],
  },
  {
    id: 'cander',
    company: 'Cander',
    position: 'Senior Mobile Engineer',
    period: 'Jul 2023 – Nov 2025',
    startDate: '2023-07',
    endDate: '2025-11',
    summary: 'At Cander, my Flutter work included URNT and Maraya. Remote contract; until July 2024 it ran in parallel with my Squadio contract.',
    description: [
      'Built URNT, a property rental and booking app, from scratch using Flutter and Dart and prepared the iOS and Android release builds.',
      'Acted as mobile lead on Maraya, a luxury e-commerce app, taking over its Flutter codebase shortly before launch and coordinating with backend, QA and design.',
      'Before launch, set up Sentry for crash monitoring, Shorebird for app updates, and Customer.io with Firebase Cloud Messaging (FCM) for messaging, and worked on Tabby buy-now-pay-later across the product and checkout screens.',
      'After launch, added Adjust for attribution and reorganized product details, the cart, the wishlist and categories.',
    ],
    results: [
      "Shipped Maraya's production release in July 2024 and continued as its sole mobile engineer after launch.",
    ],
    tech: ['Flutter', 'Dart', 'Sentry', 'Shorebird', 'Customer.io', 'FCM', 'Adjust', 'Tabby'],
  },
  {
    id: 'iti',
    company: 'Information Technology Institute (ITI)',
    position: 'Instructor',
    period: 'Jul 2024 – Aug 2024',
    startDate: '2024-07',
    endDate: '2024-08',
    summary: 'Instructor in an intensive ITI training program. A two-month teaching contract, alongside my engineering work.',
    description: [
      'Taught Flutter, Dart and object-oriented programming.',
      'Designed and delivered practical workshops covering widgets, state management, mobile architecture and debugging.',
      'Guided students through hands-on exercises and application development, with feedback on implementation and code quality.',
    ],
    tech: ['Flutter', 'Dart', 'OOP'],
  },
  {
    id: 'squadio',
    company: 'Squadio',
    position: 'Senior Mobile Engineer',
    period: 'Jan 2022 – Jul 2024',
    startDate: '2022-01',
    endDate: '2024-07',
    summary:
      'At Squadio, I joined Erwaa, a Flutter charity and donation platform, as a senior mobile engineer during its early MVP stage. Remote contract; from July 2023 it ran in parallel with my contract at Cander.',
    description: [
      'Delivered features on Erwaa and reviewed and merged pull requests across the team.',
      'Implemented event and attendee flows in Smart Pass, including code scanning and API integrations.',
      'Contributed to sprint planning and release coordination.',
    ],
    results: [
      'Received a certificate of appreciation in July 2022 for my work on the Erwaa app.',
      'Erwaa has 100K+ downloads on Google Play and a 4.7★ rating from 63K+ ratings on the App Store.',
    ],
    tech: ['Flutter', 'BLoC / Cubit', 'Stacked', 'Firebase', 'REST APIs'],
  },
  {
    id: 'internet-solutions',
    company: 'Internet Solutions',
    position: 'Mobile Developer',
    period: 'Jan 2020 – Jan 2022',
    startDate: '2020-01',
    endDate: '2022-01',
    summary: 'At Internet Solutions, I worked on Flutter e-commerce apps, including Jawhara and Radwa Express.',
    description: [
      'Developed commerce features for Jawhara, including product search, cart and checkout, and prepared iOS release builds.',
      'Worked on online payments, cart rules and delivery address selection in Radwa Express, and prepared builds for TestFlight and Android internal testing.',
      'Integrated QR-code scanning, WordPress APIs and REST APIs for commerce flows.',
    ],
    results: [
      'Radwa Express has 50K+ downloads on Google Play and a 4.5★ rating from 5.8K+ ratings on the App Store, and Jawhara has 10K+ downloads on Google Play.',
    ],
    tech: ['Flutter', 'REST APIs', 'WordPress APIs', 'Firebase'],
  },
  {
    id: 'irondot-flutter',
    company: 'IRONDOT',
    position: 'Flutter Developer (Part-time)',
    period: 'Feb 2020 – Dec 2020',
    startDate: '2020-02',
    endDate: '2020-12',
    summary: 'Part-time Flutter work at IRONDOT on three commerce apps: Souqgate, Diva and Dardiry Pharmacy.',
    description: [
      "Worked on Souqgate's customer and delivery apps, including catalog caching, order chat, notifications and release builds.",
      "Built shopping, checkout and seller flows in Diva's app, and upgraded it to Flutter 1.17.",
      'Adapted an existing Flutter commerce codebase into a branded pharmacy app, Dardiry Pharmacy, and prepared its Android release.',
    ],
    tech: ['Flutter', 'Dart', 'Firebase Cloud Messaging'],
  },
  {
    id: 'irondot',
    company: 'IRONDOT',
    position: 'Front End Developer',
    period: 'Jan 2016 – Dec 2019',
    startDate: '2016-01',
    endDate: '2019-12',
    summary:
      'At IRONDOT, I built hybrid mobile apps with Ionic, Angular and Cordova, and later contributed to Flutter apps.',
    description: [
      'Built Ionic apps from the start, including Facedeer, Salud, Babsimsim and CashPart1.',
      'Contributed to Flutter apps for home maintenance (SiyanahCo) and service reservations, implementing front-end screens for the reservation app.',
      'Designed the mobile interface for Diva, covering product browsing and ordering.',
      'Helped upgrade Alkhadam from Ionic 2 to Ionic 3.',
    ],
    tech: ['Ionic Framework', 'Angular', 'Apache Cordova'],
  },
]
