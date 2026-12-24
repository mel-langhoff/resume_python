export const siteOrigin = 'https://mel-langhoff.com'
export const siteName = 'Mel Langhoff'
export const shareImage = siteOrigin + '/social-preview.jpg'
export const shareImageAlt = 'Mel Langhoff — a refreshing twist on a portfolio, with colorful résumé, projects, and art soda bottles.'

// This one table supplies metadata for both React and the static build.
export const pageSEO = Object.freeze({
  '/': {
    label: 'Home',
    title: 'Mel Langhoff | Technical Project Manager, Developer & Artist',
    description: 'Explore the professional portfolio of Melissa (Mel) Langhoff, a bilingual technical project manager, software developer, linguist, and Colorado-based artist.',
  },
  '/recruiter': {
    label: 'Recruiter mode',
    title: 'Recruiter Mode | Melissa Langhoff — Technical Project Manager & Developer',
    description: 'Direct access to Melissa Langhoff’s résumé, software projects, professional profiles, and contact information. No vending-machine animation.',
  },
  '/about': {
    label: 'About',
    title: 'About Mel Langhoff | Developer, Technical PM & Artist',
    description: 'Meet Mel Langhoff: a linguist, bilingual technical project manager, backend software developer, and hand engraver based in Colorado.',
  },
  '/resume': {
    label: 'Résumé',
    title: 'Résumé | Melissa Langhoff — Technical Project Manager & Developer',
    description: 'Explore Melissa Langhoff’s technical project management experience, software engineering skills, education, and downloadable résumé.',
  },
  '/projects': {
    label: 'Projects',
    title: 'Software Development Projects | Mel Langhoff',
    description: 'See Mel Langhoff’s software projects, including Python, Ruby on Rails, REST APIs, automation, computer vision, and web development.',
  },
  '/art': {
    label: 'Art',
    title: 'DREM.MEL Art Gallery | Mel Langhoff — Hand Engraved Glass',
    description: 'Explore DREM.MEL, Mel Langhoff’s collection of hand-engraved glass, pyrography, and mixed media art handmade in Colorado.',
  },
  '/backroom': {
    label: 'Backroom',
    title: 'The Backroom | Code Schnibbles by Mel Langhoff',
    description: 'A retro interactive coding workshop with browser-based computer vision, text analysis, regular expressions, JSON, sorting algorithms, palettes and Git Bash experiments.',
  },
  '/contact': {
    label: 'Contact',
    title: 'Contact Mel Langhoff | Employment & Creative Collaborations',
    description: 'Get in touch with Mel Langhoff about technical project management, software development, creative collaborations, and art inquiries.',
  },
})

const notFound = {
  label: 'Not found',
  title: 'Out of Stock | Mel Langhoff',
  description: 'This selection is out of stock. Return to the portfolio vending machine to explore another page.',
}

export function normalizePath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return path === '/bio' ? '/about' : path
}

export function getSEO(pathname) {
  const path = normalizePath(pathname)
  const found = Object.hasOwn(pageSEO, path)
  const info = found ? pageSEO[path] : notFound
  return {
    ...info,
    canonical: found ? siteOrigin + (path === '/' ? '/' : path) : null,
    robots: found ? 'index, follow' : 'noindex, follow',
  }
}

export const profileStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': siteOrigin + '/#mel-langhoff',
      name: 'Melissa Langhoff',
      alternateName: 'Mel Langhoff',
      url: siteOrigin + '/',
      jobTitle: ['Technical Project Manager', 'Software Developer', 'Artist'],
      knowsLanguage: ['English', 'Spanish'],
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'University of Wisconsin–Madison' },
        { '@type': 'EducationalOrganization', name: 'Turing School of Software & Design' },
      ],
      sameAs: [
        'https://github.com/mel-langhoff',
        'https://www.linkedin.com/in/melissalanghoff/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': siteOrigin + '/#website',
      name: siteName,
      url: siteOrigin + '/',
      inLanguage: 'en',
      creator: { '@id': siteOrigin + '/#mel-langhoff' },
    },
  ],
}

// Used by the build plugin and the client. No duplicate metadata definitions.
export function getMeta(pathname) {
  const info = getSEO(pathname)
  return {
    title: info.title,
    canonical: info.canonical,
    tags: [
      ['name', 'description', info.description],
      ['name', 'robots', info.robots],
      ['property', 'og:title', info.title],
      ['property', 'og:description', info.description],
      ['property', 'og:site_name', siteName],
      ['property', 'og:type', 'website'],
      ['property', 'og:locale', 'en_US'],
      ...(info.canonical ? [['property', 'og:url', info.canonical]] : []),
      ['property', 'og:image', shareImage],
      ['property', 'og:image:width', '1200'],
      ['property', 'og:image:height', '630'],
      ['property', 'og:image:type', 'image/jpeg'],
      ['property', 'og:image:alt', shareImageAlt],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', info.title],
      ['name', 'twitter:description', info.description],
      ['name', 'twitter:image', shareImage],
      ['name', 'twitter:image:alt', shareImageAlt],
    ],
    structuredData: normalizePath(pathname) === '/' ? profileStructuredData : null,
  }
}
