export const person = {
  name: 'Sajith Arumughan',
  disciplines: ['Quality Assurance', 'Food Safety', 'Biotechnology'],
  summary:
    'A quality-focused professional combining biotechnology, analytical science and food safety to support product integrity, regulatory compliance and continuous improvement.',
  biography:
    'My work connects the analytical bench with everyday quality decisions in food and natural products. I bring a biotechnology background to spice extraction, batch testing and regulatory documentation.',
  opportunities:
    'I welcome conversations about QA/QC, food safety and analytical chemistry opportunities in food, pharma and natural products.',
  location: 'Palakkad, Kerala, India',
  email: 'arumughansajith@gmail.com',
  phone: '+91 81569 37599',
  telephone: '+918156937599',
  linkedin: 'https://www.linkedin.com/in/sajith-arumughan',
  github: 'https://github.com/Sajith33',
  resume: 'Sajith-Arumughan-Resume.pdf',
  languages: [
    'Malayalam · Native',
    'English · Conversational',
    'Tamil · Conversational',
  ],
}
export const positions = [
  {
    title: 'QA/QC Coordinator',
    company: 'Flavco Natural Products Pvt. Ltd.',
    url: 'https://flavconaturals.com/',
    start: '2025-09',
    end: null as string | null,
    description:
      'Laboratory analysis and quality documentation for natural extracts and essential oils.',
    responsibilities: [
      'Run HPLC and GC analyses to support quality testing of turmeric-derived compounds and essential oils.',
      'Extract bioactive compounds from turmeric and assess batches of natural extracts and essential oils.',
      'Review analytical reports against product specifications and regulatory guidelines.',
      'Maintain laboratory records and support internal audits.',
      'Apply GMP, GLP and HACCP practices in daily quality work.',
    ],
  },
]
const monthIndex = (value: string) => {
  const [year, month] = value.split('-').map(Number)
  return year * 12 + month - 1
}
export function experienceDuration(now = new Date()) {
  const current = now.getUTCFullYear() * 12 + now.getUTCMonth(),
    months = new Set<number>()
  for (const role of positions) {
    const end = role.end ? Math.min(monthIndex(role.end) + 1, current) : current
    for (let m = monthIndex(role.start); m < end; m++) months.add(m)
  }
  const years = Math.floor(months.size / 12),
    rest = months.size % 12
  return (
    [
      years && years + (years === 1 ? ' year' : ' years'),
      rest && rest + (rest === 1 ? ' month' : ' months'),
    ]
      .filter(Boolean)
      .join(', ') || 'Under a month'
  )
}
export const displayMonth = (value: string) =>
  new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value + '-01T00:00:00Z'))
export const education = [
  {
    title: 'PG Diploma in Food Safety and Quality Management',
    date: 'Pursuing',
    kind: 'Qualification in progress',
    detail:
      'Continuing postgraduate study in food safety and quality management.',
    overviewNote: 'PG Diploma in progress',
  },
  {
    title: 'MSc Biotechnology',
    date: '2023 – 2025',
    kind: 'Postgraduate degree',
    detail: 'Nehru Arts and Science College, Coimbatore.',
    overviewInstitution: 'Nehru Arts and Science College',
    photo: 'graduation.jpg',
  },
  {
    title: 'Proteomics and Genomics',
    date: 'Dec 2024',
    kind: 'Internship',
    detail: 'Bharathiar University, Coimbatore.',
  },
  {
    title: 'Molecular Biology Techniques',
    date: 'Nov 2022',
    kind: 'Internship',
    detail: 'Centre for Bioscience and Nanoscience Research, Coimbatore.',
  },
  {
    title: 'Higher Secondary Certification',
    date: '2018 – 2020',
    kind: 'School qualification',
    detail: 'S. P. H. S, Kozhinjampara, Palakkad.',
  },
]
export const skills = [
  {
    name: 'Analytical instrumentation',
    intro:
      'Instrument-based analysis for natural extracts, essential oils and laboratory quality control.',
    items: [
      'HPLC',
      'Gas Chromatography',
      'UV Spectrophotometry',
      'pH Measurement',
      'Chemical Analysis',
      'Laboratory Equipment Handling',
    ],
  },
  {
    name: 'Quality & food safety',
    intro:
      'Quality practices, records and management systems that support safe, traceable products.',
    items: [
      'GMP',
      'GLP',
      'GHP',
      'HACCP',
      'CAPA',
      'SOP Documentation',
      'Internal Auditing',
      'COA Preparation',
      'Traceability',
      'Regulatory Documentation',
    ],
  },
  {
    name: 'Biotechnology & research',
    intro:
      'Computational screening and laboratory techniques for the study of biological systems.',
    items: [
      'Molecular Docking',
      'Computational Drug Discovery',
      'ADMET Analysis',
      'Molecular Biology',
      'Gel Electrophoresis',
      'SDS-PAGE',
      'Proteomics and Genomics',
      'Laboratory Data Management',
    ],
  },
]
export const instruments = [
  {
    title: 'High-performance liquid chromatography',
    short: 'HPLC',
    thumbnail: 'hplc-preview.webp',
    description:
      'Curcuminoid analysis and method refinement at the Flavco laboratory.',
    images: [
      {
        file: 'hplc-bench.jpg',
        caption: 'Preparing an HPLC run at the Flavco laboratory.',
      },
      {
        file: 'hplc-chart.jpg',
        caption: 'Chromatogram from the curcuminoid method.',
      },
    ],
  },
  {
    title: 'Gas chromatography',
    short: 'GC',
    thumbnail: 'gc-preview.webp',
    description:
      'Sample preparation, instrument setup and data acquisition for essential oil analysis.',
    images: [
      {
        file: 'gc-bench.jpg',
        caption: 'Setting up the gas chromatograph at Flavco.',
      },
      {
        file: 'gc-chart.jpg',
        caption: 'Gas chromatography data acquisition screen.',
      },
    ],
  },
]
export const projects = [
  {
    slug: 'jmml',
    subject: 'JMML',
    year: '2025',
    title:
      'Computational and In Vitro Approach Against Human Juvenile Myelomonocytic Leukemia',
    field: 'Biotechnology',
    status: 'Completed study',
    methods: ['Molecular docking', 'Molecular dynamics', 'Cell-based assays'],
    tools: ['AutoDock4', 'PyRx', 'Chimera 1.17.3'],
    background:
      'Juvenile myelomonocytic leukemia (JMML) is a rare pediatric cancer associated with altered RAS pathway signaling.',
    objective:
      'Evaluate natural compounds as candidates for further investigation against JMML-associated targets.',
    abstract:
      'This project paired computational screening of natural compounds with phytochemical characterization and cell-based assays. Docking and molecular dynamics informed candidate selection. FT-IR and GC-MS supported chemical characterization, while viability and apoptosis assays assessed cellular responses.',
    outcome:
      'The project abstract reports three computational leads, dose-dependent reductions in cell viability and induction of apoptosis in cell-based assays.',
    next: 'In vivo follow-up is a proposed direction.',
    images: [] as { file: string; caption: string }[],
  },
  {
    slug: 'kras',
    subject: 'KRAS G12C',
    year: '2025',
    title:
      'In Silico Screening of Phytocompounds Against KRAS G12C in Non-Small Cell Lung Cancer',
    field: 'Computational research',
    status: 'Computational study completed',
    methods: ['Virtual screening', 'Molecular dynamics', 'ADMET profiling'],
    tools: ['AutoDock Vina', 'PyRx', 'GROMACS', 'Discovery Studio'],
    background:
      'Mutant KRAS G12C is a molecular target in a subset of non-small cell lung cancers.',
    objective:
      'Prioritize plant-derived compounds for future experimental study against KRAS G12C.',
    abstract:
      'Virtual screening and docking ranked phytocompounds by predicted affinity and binding interactions. Molecular dynamics assessed the stability of selected complexes, and ADMET profiling assessed predicted pharmacokinetic properties.',
    outcome:
      'The computational work produced a shortlist of candidates for experimental testing. Binding and activity predictions are specific to the models used.',
    next: 'Experimental validation remains a proposed next step.',
    images: [] as { file: string; caption: string }[],
  },
]
export const growth = [
  {
    title: 'Quality management',
    topics: [
      'Advanced Quality Assurance',
      'Quality Management Systems',
      'Continuous Process Improvement',
    ],
  },
  {
    title: 'Food safety & compliance',
    topics: ['Food Safety Management Systems', 'Regulatory Affairs'],
  },
  {
    title: 'Science & leadership',
    topics: [
      'Advanced Analytical Techniques',
      'Scientific Research',
      'Technical Leadership',
    ],
  },
]
export interface Article {
  slug: string
  title: string
  category: string
  summary: string
  date: string
  status: 'published'
  sections: { heading: string; paragraphs: string[] }[]
}
export const articles: Article[] = __PUBLIC_ARTICLES__
export const readingTime = (article: Article) =>
  Math.max(
    1,
    Math.ceil(
      article.sections
        .flatMap((s) => [s.heading, ...s.paragraphs])
        .join(' ')
        .trim()
        .split(/\s+/).length / 220,
    ),
  )
export const base = import.meta.env.BASE_URL
export const media = (file: string) => base + 'media/' + file
