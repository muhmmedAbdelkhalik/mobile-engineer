import type { Resume } from '../types'
import { siteMeta } from './siteMeta'
import { experiences } from './experience'

export const resume: Resume = {
  personal: siteMeta,
  summary:
    'Senior Mobile Engineer specializing in Flutter and Dart, with 10 years in software since 2016, building mobile products across fintech, healthcare financing, e-commerce and enterprise. Currently at Talento, owning mobile engineering for Fidat\'s patient-facing app across iOS and Android, with native iOS/Android integrations, payments and mobile security.',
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
      category: 'Mobile Development',
      items: ['Flutter', 'Dart', 'Native iOS/Android integrations'],
    },
    {
      category: 'Architecture & State Management',
      items: [
        'Clean Architecture',
        'MVVM / MVC',
        'Modular Monorepos',
        'Micro-frontend',
        'Domain-Driven Design (DDD)',
        'Design Patterns',
        'BLoC / Cubit',
        'GetX / Riverpod',
        'Provider',
      ],
    },
    {
      category: 'Cloud & Integration',
      items: [
        'Firebase / Supabase',
        'REST API / GraphQL',
        'Payment Integration',
        'Fastlane',
        'GitHub Actions',
        'Bitrise',
      ],
    },
    {
      category: 'Databases & Storage',
      items: ['Hive / NoSQL', 'Shared Preferences / Secure Storage'],
    },
    {
      category: 'Testing & CI/CD',
      items: ['Unit Testing', 'Widget Testing', 'Mockito', 'CI/CD Code Coverage Optimization'],
    },
    {
      category: 'AI Tools',
      items: ['Cursor', 'Claude Code', 'Antigravity'],
    },
  ],
}
