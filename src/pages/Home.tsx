import Hero from '../components/Hero'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const caseStudies = [
  {
    id: 'fidat',
    title: 'Fidat',
    subtitle: 'Taking over and securing a healthcare financing app',
    pdf: '/mobile-engineer/case-studies/fidat-case-study.pdf',
    cover: '/mobile-engineer/case-studies/fidat-cover.png',
  },
  {
    id: 'seven',
    title: 'SEVEN',
    subtitle: 'Shipping features in a large modular Flutter app',
    pdf: '/mobile-engineer/case-studies/seven-case-study.pdf',
    cover: '/mobile-engineer/case-studies/seven-cover.png',
  },
  {
    id: 'maraya',
    title: 'Maraya',
    subtitle: 'From inherited codebase to production launch',
    pdf: '/mobile-engineer/case-studies/maraya-case-study.pdf',
    cover: '/mobile-engineer/case-studies/maraya-cover.png',
  },
]

export default function Home() {
  const features = [
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
          />
        </svg>
      ),
      title: 'Mobile Development',
      description: '10 years in software · Flutter today, with native iOS and Android integrations in Swift and Kotlin',
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
          />
        </svg>
      ),
      title: 'Mobile Architecture',
      description: 'Feature-based Clean Architecture and modular codebases that a team can grow',
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
      title: 'State Management',
      description: 'BLoC/Cubit, Provider, GetX and Stacked, used in production apps',
    },
    {
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          />
        </svg>
      ),
      title: 'Backend Integration',
      description: 'REST APIs, Firebase and written API handoffs agreed with backend teams',
    },
  ]

  return (
    <div>
      <Hero />

      {/* Features Section */}
      <section className="section-padding bg-white dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What I Do Best
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Taking over mobile apps, making the architecture and release decisions, and keeping delivery moving
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Case Studies</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              The challenge, what I did and the result, for three recent apps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.a
                key={study.id}
                href={study.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="card group block"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img
                  src={study.cover}
                  alt={`${study.title} case study cover`}
                  loading="lazy"
                  className="w-full rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                  {study.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">{study.subtitle}</p>
                <span className="text-primary-600 dark:text-primary-400 font-medium group-hover:underline">
                  Read the case study (PDF)
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Work Together?
            </h2>
            <p className="text-xl mb-8 text-primary-50">
              Let's build something amazing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-primary-600 hover:bg-primary-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Get in Touch
              </Link>
              <Link
                to="/projects"
                className="bg-primary-800 hover:bg-primary-900 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200"
              >
                View My Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
