// =============================================================
//  ALL SITE CONTENT LIVES HERE.
//  Edit text, links, projects and certifications in this file —
//  no need to touch any component.
//  Source of truth: Nasser_Gamal_CV.pdf (July 2026)
// =============================================================

export const site = {
  name: 'Nasser Gamal',
  fullName: 'Nasser Gamal Mohamed Edris',
  role: 'AI Builder × Growth Marketer',
  tagline: 'I turn ideas into products, systems, and measurable growth.',
  email: 'nassergamal.e1@gmail.com',
  phone: '+20 109 329 2350',
  phoneHref: '+201093292350',
  instagram: 'https://www.instagram.com/nasser.gamal.official',
  instagramHandle: '@nasser.gamal.official',
  linkedin: 'https://www.linkedin.com/in/nasser-gamal',
  linkedinHandle: 'in/nasser-gamal',
  github: 'https://github.com/nassergamale1-sketch',
  githubHandle: 'nassergamale1-sketch',
  photo: './nasser.jpg',
  location: 'Egypt',
}

export const nav = [
  { id: 'about', label: 'About', num: '01' },
  { id: 'services', label: 'Expertise', num: '02' },
  { id: 'skills', label: 'Skills', num: '03' },
  { id: 'experience', label: 'Experience', num: '04' },
  { id: 'press', label: 'Press', num: '05' },
  { id: 'certifications', label: 'Certs', num: '06' },
  { id: 'work', label: 'Work', num: '07' },
  { id: 'contact', label: 'Contact', num: '08' },
]

// Animated stat counters — shown in a band under About.
export const stats = [
  { value: 3, suffix: 'rd', label: 'Place at the TechFront Hackathon 2025–2026' },
  { value: 1, suffix: '', label: 'Copyright deposit (EGIPA)' },
  { value: 16, suffix: '', label: 'Certifications & programs' },
  { value: 3, suffix: '+', label: 'Years of growth marketing' },
]

// Services — what clients can hire him for.
// `icon`: 'ai' | 'web' | 'growth' (mapped to SVGs in Services.jsx)
export const services = [
  {
    num: '01',
    icon: 'ai',
    title: 'AI & Machine Learning',
    desc: 'Building intelligent systems that turn data and complex challenges into practical solutions.',
    points: [
      'Machine Learning & Computer Vision',
      'AI-powered Applications',
      'Intelligent Automation',
    ],
    tags: ['Python', 'Machine Learning', 'Computer Vision'],
  },
  {
    num: '02',
    icon: 'web',
    title: 'Software Engineering',
    desc: 'Designing and developing reliable software, from backend systems and APIs to complete web applications.',
    points: [
      'Full-Stack Development',
      'Backend Systems & REST APIs',
      'Databases & System Architecture',
    ],
    tags: ['Python', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    num: '03',
    icon: 'growth',
    title: 'Product & Growth Engineering',
    desc: 'Combining engineering, product thinking, and growth experience to build useful technology that connects with real users.',
    points: [
      'Product Development',
      'Workflow Automation',
      'Growth & Digital Strategy',
    ],
    tags: ['Product Thinking', 'Automation', 'Growth'],
  },
]

export const marquee = [
  'Artificial Intelligence',
  'Machine Learning',
  'Computer Vision',
  'Python',
  'Prompt Engineering',
  'Web Development',
  'Growth Marketing',
  'Paid Ads',
  'SEO',
  'Google Cloud',
]

export const about = {
  intro: "Hi, I'm Nasser. I build things with purpose.",
  paragraphs: [
    "I'm an AI student and software developer driven by a simple idea: technology should solve real problems, not just look impressive.",
    "I work at the intersection of **artificial intelligence, software engineering, and product thinking** — building intelligent systems, developing applications, and turning complex ideas into experiences people can actually use.",
    "Before diving deeper into engineering, I spent over **three years in digital marketing and growth**. That experience taught me to think beyond the code: understand the people, recognize the problem, and build something that delivers real value.",
    "Today, I bring both worlds together. I approach challenges with an engineer's curiosity, a builder's mindset, and a marketer's understanding of people.",
    "I'm currently studying Artificial Intelligence at **Arab Open University**, while continuously learning, experimenting, and building beyond the classroom.",
  ],
  closing: "I don't just want to build technology. I want to build things that matter.",
}

export const skills = [
  {
    icon: 'ai',
    title: 'AI & Machine Learning',
    description: 'Exploring intelligent models, computer vision, and data-driven solutions.',
    tools: ['Python', 'Machine Learning', 'OpenCV', 'YOLO', 'NLP'],
  },
  {
    icon: 'software',
    title: 'Software Development',
    description: 'Building reliable applications, APIs, and modern software systems.',
    tools: ['React', 'Next.js', 'Node.js', 'FastAPI', 'REST APIs'],
  },
  {
    icon: 'data',
    title: 'Data & Infrastructure',
    description: 'Working with databases, deployment tools, and development infrastructure.',
    tools: ['PostgreSQL', 'SQL', 'Docker', 'Git / GitHub', 'Cloud Deployment'],
  },
  {
    icon: 'automation',
    title: 'AI Systems & Automation',
    description: 'Connecting AI, APIs, and automated workflows into practical systems.',
    tools: ['AI Integration', 'Python Automation', 'n8n', 'API Integration', 'Intelligent Workflows'],
  },
]

export const experience = {
  groups: [
    {
      title: 'Engineering Experience',
      entries: [
        {
          number: '01',
          role: 'Machine Learning Engineer Intern',
          organization: 'FortyGuard',
          period: 'Expected start: January 2027',
          badge: 'Upcoming',
          status: 'Accepted — Upcoming Internship',
          description: 'Selected for a Machine Learning Engineering internship at FortyGuard, following a product evaluation process involving temperature intelligence tools, APIs, and data-driven applications.',
        },
        {
          number: '02',
          role: 'Founder & Developer',
          organization: 'Mwasalaty Express',
          period: '2025 — Present',
          description: 'Founded and developed an AI-powered smart transportation platform focused on improving mobility in Egypt through intelligent route planning and connected digital services.',
          context: ['3rd Place — TechFront Hackathon 2025–2026', 'Intellectual property protection pursued', 'Prototype under active development'],
        },
      ],
    },
    {
      title: 'Education & Technical Development',
      entries: [
        {
          role: 'BSc in Artificial Intelligence',
          organization: 'Arab Open University — Egypt',
          status: 'Currently studying',
          description: 'Focus areas include artificial intelligence, machine learning, software engineering, and intelligent systems.',
        },
        {
          role: 'Introduction to Artificial Intelligence with Python',
          organization: 'The American University in Cairo (AUC)',
          status: 'Completed',
          description: 'Practical foundations in artificial intelligence and Python.',
        },
      ],
    },
    {
      title: 'Growth Experience',
      entries: [
        {
          number: '03',
          role: 'Digital Marketing & Growth Specialist',
          organization: 'Freelance',
          period: '2022 — Present',
          description: 'Over three years of experience helping brands, creators, and businesses strengthen their digital presence through growth strategy, content systems, performance marketing, and analytics.',
        },
      ],
    },
  ],
  milestones: [
    { title: 'TechFront Hackathon', details: ['3rd Place — Team RouteX'] },
    {
      title: 'Huawei ICT Competition — Innovation',
      details: ['Team Leader — RouteX', 'Project: Mwasalaty Express', 'Status: Competition entry / prototype'],
    },
    {
      title: 'Intellectual Property',
      details: ['Mwasalaty Express — intellectual property protection documentation/application.'],
    },
  ],
}

// Event / behind-the-scenes photos ("Moments" strip).
// Files that don't exist yet are hidden automatically.
export const moments = [
  {
    src: './moments/ceremony.jpg',
    caption: 'On stage — certificate ceremony',
  },
  {
    src: './moments/egypt-post-visit.jpg',
    caption: 'Egypt Post Museum — educational visit',
  },
  {
    src: './moments/bankers-workspace.jpg',
    caption: 'Banker’s Lounge Academy — training day',
  },
]

export const press = [
  {
    outlet: 'Sahby El AI (صاحبي الـ AI)',
    channel: 'Sada El Balad (صدى البلد)',
    type: 'Television Appearance',
    detail: 'Featured in a television conversation exploring artificial intelligence, emerging technologies, and their real-world impact.',
    featured: true,
  },
  {
    outlet: 'Inside the World of AI & Software Engineering',
    channel: 'Al Hadath Al Youm',
    mediaId: '1Yc6THV4Aqk',
    type: 'TV Show',
    detail: 'Ma’a El Nas with Nihal Allam — a conversation on AI and software engineering.',
    date: 'March 19, 2026',
  },
  {
    outlet: 'Online with Radwa Muneer',
    channel: 'Al Hadath Al Youm',
    mediaId: 'JQOJAurVD-g',
    type: 'TV Show',
    detail: 'Guest appearance — digital marketing and building an online presence.',
    date: 'October 12, 2022',
  },
]

export const pressArticles = [
  {
    publication: "اليوم السابع نيوز",
    title: "من هو المهندس ناصر جمال",
    date: "2026-08-25",
    url: "https://youm7news.net/article/من-هو-المهندس-ناصر-جمال-853",
    summary: "A profile covering Nasser’s AI studies, smart mobility work, and computer vision projects.",
  },
  {
    publication: "مصر نيوز",
    title: "المهندس ناصر جمال.. طالب ذكاء اصطناعي يحول أفكاره التقنية إلى مشروعات واقعية",
    date: "2026-08-25",
    url: "https://masrnews.net/152426/",
    summary: "A look at how Nasser connects his AI studies with independent projects in transportation and real-time object detection.",
  },
  {
    publication: "لحظة تريند",
    title: "المهندس ناصر جمال.. اسم مصري صاعد في عالم الذكاء الاصطناعي والتكنولوجيا",
    date: "2026-08-25",
    url: "https://lahdatrend.com/المهندس-ناصر-جمال-اسم-مصري-صاعد-في-عال/",
    summary: "Coverage of Nasser’s technical development, competition experience, and applied AI work.",
  },
]

// Photo used as the big feature image in the Press section.
export const pressPhoto = {
  src: './nasser-speaking.jpg',
  alt: 'Nasser Gamal speaking on stage at a conference, in front of TV channel microphones',
  caption: 'On Stage. Sharing Ideas. Creating Impact.',
}

// ---------------------------------------------------------------
//  PROJECTS
//  flagship  → big hero case-study card (Mwasalaty).
//  showcase  → cards WITH real screenshots (add `image`).
// ---------------------------------------------------------------
export const flagship = {
  image: './projects/mwasalaty.jpg',
  alt: 'TechFront Hackathon award ceremony — Mwasalaty taking 3rd place',
  label: 'Flagship — AI Product',
  title: 'Mwasalaty Express',
  desc: 'An AI-powered mobility prototype designed to help people plan and compare public transport journeys in Egypt. The project earned third place with Team RouteX at the TechFront Hackathon.',
  highlights: [
    '3rd place — TechFront Hackathon 2025–26',
    'Copyright deposit documented by EGIPA',
    'Founded and developed by Nasser Gamal',
  ],
  features: [
    'AI route optimization',
    'Real-time movement insights',
    'Prediction-driven matching',
    'Smart notifications',
    'User experience design',
    'Product prototype workflow',
  ],
  tags: ['Python', 'Flask', 'PostgreSQL', 'React', 'Leaflet', 'AI UX'],
}

export const showcase = [
  {
    image: '/projects/aqargo.jpg',
    workArtwork: {
      src: '/projects/aqargo-work.webp',
      alt: 'Aqar-Go real estate platform — homepage with smart search and property listings',
      width: 1672,
      height: 941,
    },
    alt: 'Aqar-Go real estate platform — homepage with smart search and property listings',
    title: 'Aqar-Go — Real Estate Platform',
    desc: 'A concept-driven product exploring smarter property discovery with AI-assisted search, financing guidance, and a stronger digital user journey.',
    result: 'Product concept + UX flow',
    kind: 'dev',
  },
]

