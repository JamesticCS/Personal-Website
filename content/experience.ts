// Updated: Sept. 16, 2026

export type Position = {
  role: string
  organization: string
  url?: string // organization's website
  logo?: string // small square image in public/logos
  location?: string
  dates: string
  points: string[]
}

export const experience: Position[] = [
  {
    role: 'Software Developer Intern',
    organization: 'Clockwork Energy',
    url: 'https://www.clockwork.energy/',
    logo: '/logos/clockwork.png',
    location: 'Waterloo, ON',
    dates: 'Sept. 2025 – Apr. 2026 and Sept. – Dec. 2026',
    points: [
      'Built a Bayesian belief tree for automated root-cause analysis of EV charger failures.',
      'Implemented 11 anomaly detection algorithms over millions of time-series events.',
      'Built the diagnostic engine for a platform monitoring thousands of chargers.',
    ],
  },
  {
    role: 'Data Analyst Intern',
    organization: 'Michelin',
    url: 'https://www.michelin.ca/en',
    logo: '/logos/michelin.png',
    location: 'Waterville, NS',
    dates: 'Apr. – Aug. 2024',
    points: [
      'Found patterns in maintenance schedules behind a 17% reduction in machine downtime.',
      'Automated weekly KPI reporting with Python and SQL.',
    ],
  },
]
