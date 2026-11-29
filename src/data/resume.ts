import type { Resume } from '../types'
import { siteMeta } from './siteMeta'
import { experiences } from './experience'

export const resume: Resume = {
  personal: siteMeta,
  summary:
    "I'm a Senior Mobile Engineer with 10 years in software since 2016, from hybrid apps in Ionic and Angular to Flutter today, including the native iOS and Android side in Swift and Kotlin. I'm at my best taking over a mobile app and owning it: today Fidat, a healthcare financing app where I'm the sole mobile engineer, and before that Maraya, a luxury e-commerce app I took over shortly before launch.",
  experience: experiences,
  education: [
    {
      institution: 'Sinai University',
      degree: 'Bachelor of Science (BSc)',
      field: 'Information Technology and Computer Science',
      year: '2016',
    },
  ],
  skills: [
    {
      category: 'Mobile',
      items: ['Flutter', 'Dart', 'Native iOS/Android integrations (Swift, Kotlin)', 'Ionic, Angular and Cordova (earlier work)'],
    },
    {
      category: 'Architecture & State Management',
      items: ['Feature-based Clean Architecture', 'Modular monorepos (Melos)', 'BLoC / Cubit', 'Provider', 'GetX', 'Stacked'],
    },
    {
      category: 'Integrations',
      items: ['REST APIs', 'Firebase', 'Payment integrations (card payments, Apple Pay, buy now pay later)', 'Sentry', 'Shorebird', 'Customer.io', 'Adjust'],
    },
    {
      category: 'Testing & Delivery',
      items: ['Unit and widget testing', 'Fastlane', 'GitHub Actions'],
    },
    {
      category: 'Web',
      items: ['React and TypeScript (this site)'],
    },
    {
      category: 'AI Tools',
      items: ['Cursor', 'Claude Code', 'Antigravity'],
    },
  ],
}
