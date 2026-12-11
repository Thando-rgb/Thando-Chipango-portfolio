// Generates the static HTML entry files for every sub-page so each URL is a
// real, indexable document with its own title, description, and canonical.
// Home (index.html) is maintained by hand because it carries the noscript
// fallback and hero image preload.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const SITE = 'https://thando-portfolio-swart.vercel.app'

const OG_IMAGE_ALT =
  'Thando Chipango portfolio preview: a green landscape of Lilongwe, Malawi with the tagline Thoughtful Code. Real-World Impact.'

const PERSON_ID = `${SITE}/#person`
const WEBSITE_ID = `${SITE}/#website`
const ORG_ID = `${SITE}/#nexacode-systems`
const NACIT_ID = `${SITE}/#nacit`

const personNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Thando Chipango',
  url: `${SITE}/`,
  image: `${SITE}/images/og-card.jpg`,
  jobTitle: 'IT Student & Full-Stack Developer',
  description:
    'IT student and developer from Lilongwe, Malawi. Full-stack development, data analysis, cybersecurity, and business principles.',
  email: 'mailto:thandochipango21@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lilongwe',
    addressCountry: 'MW',
  },
  worksFor: { '@id': ORG_ID },
  alumniOf: { '@id': NACIT_ID },
  sameAs: ['https://github.com/Thando-rgb', 'https://www.linkedin.com/in/thando-chipango'],
  knowsAbout: ['Full-stack development', 'Data analysis', 'Cybersecurity', 'Artificial intelligence'],
}

const organizationNode = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'NexaCode Systems',
  url: 'https://nexa-web-swart.vercel.app/',
}

const collegeNode = {
  '@type': 'CollegeOrUniversity',
  '@id': NACIT_ID,
  name: 'National College of Information Technology (NACIT)',
}

const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: 'Thando Chipango Portfolio',
  url: `${SITE}/`,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
  author: { '@id': PERSON_ID },
}

function breadcrumbNode(crumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  }
}

function structuredData({ canonical, title, description, crumbs }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      personNode,
      organizationNode,
      collegeNode,
      websiteNode,
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
        inLanguage: 'en',
      },
      breadcrumbNode(crumbs),
    ],
  }
}

const projects = [
  {
    id: 'google-local-sentiment',
    title: 'Google Local Datasets - Sentiment Analysis (School Assignment)',
    description:
      'Cleaning, analysing and classifying sentiment across 66,000+ Google Local reviews and places.',
  },
  {
    id: 'network-intrusion-detection',
    title: 'Network Intrusion Detection',
    description:
      'Making invisible threats visible. A real-time network security tool, built from the ground up.',
  },
  {
    id: 'poultry-management',
    title: 'Poultry Management System',
    description:
      'Less paperwork. Healthier flocks. A practical platform for smallholder farmers in Lilongwe.',
  },
  {
    id: 'nexacode',
    title: 'NexaCode',
    description:
      'A clear digital presence for a technology business, engineered for performance and reliability.',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    description:
      'A home for my work and the story behind it. An exploration of thoughtful, lightweight web design.',
  },
]

const pages = [
  {
    file: 'work/index.html',
    url: '/work/',
    title: 'Thando Chipango | Selected Work',
    heading: 'Selected Work',
    description:
      'A selection of projects across web development, cybersecurity, and data science — each with a full case study on problem, approach, and outcome.',
    crumbs: [
      { name: 'Home', url: `${SITE}/` },
      { name: 'Selected Work', url: `${SITE}/work/` },
    ],
  },
  {
    file: 'about/index.html',
    url: '/about/',
    title: 'Thando Chipango | About & Experience',
    heading: 'About & Experience',
    description:
      'The story, skills, and journey behind Thando Chipango — IT student and developer in Lilongwe, Malawi, working across full-stack development, data, and cybersecurity.',
    crumbs: [
      { name: 'Home', url: `${SITE}/` },
      { name: 'About & Experience', url: `${SITE}/about/` },
    ],
  },
  {
    file: 'contact/index.html',
    url: '/contact/',
    title: 'Thando Chipango | Contact',
    heading: 'Contact',
    description:
      'Get in touch with Thando Chipango — a developer and IT student in Lilongwe, Malawi. Email, phone, or a quick project enquiry.',
    crumbs: [
      { name: 'Home', url: `${SITE}/` },
      { name: 'Contact', url: `${SITE}/contact/` },
    ],
  },
  ...projects.map((project) => ({
    file: `work/${project.id}/index.html`,
    url: `/work/${project.id}/`,
    title: `Thando Chipango | ${project.title}`,
    heading: project.title,
    description: project.description,
    crumbs: [
      { name: 'Home', url: `${SITE}/` },
      { name: 'Selected Work', url: `${SITE}/work/` },
      { name: project.title, url: `${SITE}/work/${project.id}/` },
    ],
  })),
]

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderPage({ url, title, heading, description, crumbs }) {
  const canonical = `${SITE}${url}`
  const t = escapeHtml(title)
  const h = escapeHtml(heading)
  const d = escapeHtml(description)
  const alt = escapeHtml(OG_IMAGE_ALT)
  const jsonLd = JSON.stringify(structuredData({ canonical, title, description, crumbs }), null, 2)
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f5f4ef" />
    <meta name="description" content="${d}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${t}" />
    <meta property="og:description" content="${d}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:site_name" content="Thando Chipango Portfolio" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:image" content="${SITE}/images/og-card.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${alt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${t}" />
    <meta name="twitter:description" content="${d}" />
    <meta name="twitter:image" content="${SITE}/images/og-card.jpg" />
    <meta name="twitter:image:alt" content="${alt}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <title>${t}</title>
    <script type="application/ld+json">
${jsonLd}
    </script>
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <style>
        body { margin: 0; font-family: 'Manrope', sans-serif; color: #242720; background: #f5f4ef; }
        .noscript-fallback { max-width: 640px; margin: 0 auto; padding: 72px 24px; }
        .noscript-fallback h1 { font-size: 42px; letter-spacing: -0.05em; margin: 0 0 24px; }
        .noscript-fallback h2 { font-size: 24px; letter-spacing: -0.03em; margin: 0 0 16px; }
        .noscript-fallback p { font-size: 15px; line-height: 1.8; color: #59604f; }
        .noscript-fallback a { color: #506c48; text-underline-offset: 3px; }
      </style>
      <div class="noscript-fallback">
        <h1>Thando Chipango.</h1>
        <h2>${h}</h2>
        <p>${d}</p>
        <p>Thando Chipango is an IT student and developer in Lilongwe, Malawi, working across full-stack development, data analysis, and cybersecurity.</p>
        <p>This portfolio is built with JavaScript, which your browser has disabled. You can still reach me directly:</p>
        <p>
          <a href="/">Home</a> ·
          <a href="/work/">Work</a> ·
          <a href="/about/">About</a> ·
          <a href="/contact/">Contact</a>
        </p>
        <p>
          <a href="mailto:thandochipango21@gmail.com">thandochipango21@gmail.com</a><br />
          <a href="https://github.com/Thando-rgb">GitHub</a> ·
          <a href="https://www.linkedin.com/in/thando-chipango">LinkedIn</a> ·
          <a href="/resume.pdf">CV (PDF)</a>
        </p>
      </div>
    </noscript>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`
}

for (const page of pages) {
  const target = resolve(process.cwd(), page.file)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, renderPage(page), 'utf8')
  console.log(`generated ${page.file}`)
}

console.log(`done: ${pages.length} pages`)