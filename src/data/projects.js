import { flagship, showcase } from './content.js'

const slugify = (title) =>
  title
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const projects = [
  {
    ...flagship,
    slug: 'mwasalaty-express',
    workArtwork: {
      src: '/projects/mwasalaty-work.webp',
      alt: 'Mwasalaty Express platform preview',
      width: 1672,
      height: 941,
    },
    path: '/projects/mwasalaty-express/case-study',
    role: 'Founder & Sole Developer',
    type: 'AI Product',
    kind: 'dev',
  },
  ...showcase.map((project) => {
    const slug = slugify(project.title)
    return { ...project, slug, path: `/projects/${slug}`, role: 'Product Concept & UX', type: 'Web Product' }
  }),
  {
    slug: 'ai-powered-missing-child-detection',
    path: '/projects/ai-powered-missing-child-detection',
    title: 'AI-Powered Missing Child Detection',
    desc: 'Developed and implemented an AI-powered computer vision system designed to identify missing children through visual detection and reference-image matching, helping streamline surveillance-based search operations.',
    type: 'AI Product',
    kind: 'dev',
    role: 'AI Developer',
    tags: ['Python', 'OpenCV', 'Computer Vision'],
    workArtwork: {
      src: '/projects/missing-child-detection.webp',
      width: 1672,
      height: 941,
      alt: 'Illustration of a missing-child search dashboard comparing a reference image with a station camera feed.',
      caption: 'Concept artwork with an example score and alerts.',
    },
    caseStudySections: [
      {
        title: 'The challenge',
        body: 'Manually reviewing footage across multiple cameras can take time in crowded venues. The project explores how to prioritize footage for a search team to review.',
      },
      {
        title: 'Implemented prototype',
        body: 'I used Python and OpenCV to prepare visual inputs and built a computer vision prototype to explore person detection and comparison with a reference photograph.',
      },
      {
        title: 'Human review & privacy',
        body: 'A possible match is a lead for authorized review. Lighting, motion blur, and camera angle can affect comparisons, so the design calls for human verification before any action and limited access to reference images.',
      },
      {
        title: 'Future development',
        body: 'Potential extensions include live camera input, better multi-person detection, a review dashboard, and notifications. Evaluation would need to measure missed and incorrect matches before any field use.',
      },
    ],
  },
]
