export interface SiteMeta {
  name: string
  title: string
  location: string
  email: string
  phone?: string
  github: string
  linkedin: string
  bio: string
  profileImage?: string
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  tech: string[]
  image: string
  links: {
    github?: string
    live?: string
    appStore?: string
    playStore?: string
    caseStudy?: string
  }
  featured: boolean
}

export interface Experience {
  id: string
  company: string
  position: string
  period: string
  startDate: string
  endDate: string
  /** One-line role summary shown above "What I did". */
  summary?: string
  /** "What I did" bullets. */
  description: string[]
  /** "Results" bullets, only where a source supports them. */
  results?: string[]
  /** "Product reach" bullets (store download bands), shown apart from Results. */
  reach?: string[]
  tech?: string[]
}

export interface Education {
  institution: string
  degree: string
  field: string
  year: string
}

export interface Resume {
  personal: SiteMeta
  summary: string
  experience: Experience[]
  education: Education[]
  skills: {
    category: string
    items: string[]
  }[]
}
