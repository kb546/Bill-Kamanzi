export interface TimelineSubItem {
  id: string
  title: string
  company: string
  relationship: 'partnership' | 'client'
  description: string
}

export interface TimelineEntry {
  id: string
  title: string
  company: string
  location: string
  startDate: string
  endDate: string
  current?: boolean
  description: string
  subItems?: TimelineSubItem[]
}

export interface Education {
  degree: string
  institution: string
  location: string
  startDate: string
  endDate: string
  gpa?: string
  minor?: string
}

export const timelineData: TimelineEntry[] = [
  {
    id: 'ltv-pm',
    title: 'Performance Marketer & SEO Strategist',
    company: 'Long Tail Ventures',
    location: 'Dubai, UAE',
    startDate: 'March 2025',
    endDate: 'Present',
    current: true,
    description: 'Building and scaling digital products through performance marketing, SEO strategy, and paid ads. Led Quackr as SEO strategist and marketing lead - ran Google Ads and Meta Ads, built blog content calendars, executed backlink outreach, and scaled social to ~1M views. Built Lumio, an AI creative studio, with Quackr as one of its first brands.',
    subItems: [
      {
        id: 'quackr-seo',
        title: 'SEO Strategist & Marketing Lead',
        company: 'Quackr',
        relationship: 'client',
        description: 'Led SEO, content marketing, and paid ads (Google Ads, Meta Ads). Built blog content calendars, backlink outreach, and keyword strategy. Scaled social media to ~1M views. Quackr is one of the first brands on Lumio.',
      },
      {
        id: 'innov8',
        title: 'Marketing Specialist',
        company: 'Innov8 Business Incubator',
        relationship: 'partnership',
        description: 'Strategic marketing partnership led through Long Tail Ventures.',
      },
      {
        id: 'beyond-catering',
        title: 'Digital Marketing Lead',
        company: 'Beyond Catering',
        relationship: 'client',
        description: 'Performance marketing, Google Business and brand growth.',
      },
      {
        id: 'uvc',
        title: 'Marketing Lead',
        company: 'UVC Technical Services',
        relationship: 'client',
        description: 'WordPress blog, SEO, and social media marketing.',
      },
    ],
  },
  {
    id: 'ltv-trainee',
    title: 'Trainee - Performance Marketing & Data Analysis',
    company: 'Long Tail Ventures',
    location: 'Dubai, UAE',
    startDate: 'January 2025',
    endDate: 'March 2025',
    description: 'Researched SEO keywords, designed campaign assets, and handled customer support.',
  },
  {
    id: 'accenture',
    title: 'Data Analytics and Visualization',
    company: 'Accenture North America',
    location: 'Dubai, UAE',
    startDate: 'August 2024',
    endDate: 'August 2024',
    description: 'Data analytics certification and virtual experience program.',
  },
  {
    id: 'dpworld',
    title: 'IT Intern',
    company: 'DP World',
    location: 'Dubai, UAE',
    startDate: 'July 2023',
    endDate: 'September 2023',
    description: 'Improved resource efficiency by 20% through vendor selection; coordinated cross-branch IT communication.',
  },
  {
    id: 'crimsonlogic',
    title: 'IT Intern',
    company: 'CrimsonLogic',
    location: 'Abu Dhabi, UAE',
    startDate: 'May 2022',
    endDate: 'August 2022',
    description: 'Designed UI in Figma reducing issue reporting time by 40%; collaborated on software testing.',
  },
]

export const education: Education = {
  degree: 'BS in Computer Science and Information Technology',
  institution: 'Rochester Institute of Technology',
  location: 'Dubai, UAE',
  startDate: 'January 2020',
  endDate: 'May 2024',
  gpa: '3.30/4.00',
  minor: 'Data Analytics',
}

export const contact = {
  email: 'bikamanzi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/billkamanzi',
  github: 'https://github.com/kb546',
  facebook: 'https://www.facebook.com/billkamanzi',
  x: 'https://x.com/billkamanzi',
  instagram: 'https://www.instagram.com/billkamanzi',
}


