// Generates the static HTML entry files for every sub-page so each URL is a
// real, indexable document with its own title, description, and canonical.
// Home (index.html) is maintained by hand because it carries the noscript
// fallback and hero image preload.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const SITE = 'https://thando-portfolio-swart.vercel.app'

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
    title: 'Selected Work | Thando Chipango',
    description:
      'A selection of projects across web development, cybersecurity, and data science — each with a full case study on problem, approach, and outcome.',
  },
  {
    file: 'about/index.html',
    url: '/about/',
    title: 'About & Experience | Thando Chipango',
    description:
      'The story, skills, and journey behind Thando Chipango — IT student and developer in Lilongwe, Malawi, working across full-stack development, data, and cybersecurity.',
  },
  {
    file: 'contact/index.html',
    url: '/contact/',
    title: 'Contact | Thando Chipango',
    description:
      'Get in touch with Thando Chipango — a developer and IT student in Lilongwe, Malawi. Email, phone, or a quick project enquiry.',
  },
  ...projects.map((project) => ({
    file: `work/${project.id}/index.html`,
    url: `/work/${project.id}/`,
    title: `${project.title} | Thando Chipango`,
    description: project.description,
  })),
]

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderPage({ url, title, description }) {
  const canonical = `${SITE}${url}`
  const t = escapeHtml(title)
  const d = escapeHtml(description)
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
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${t}" />
    <meta name="twitter:description" content="${d}" />
    <meta name="twitter:image" content="${SITE}/images/og-card.jpg" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <title>${t}</title>
  </head>
  <body>
    <div id="root"></div>
    <noscript>
      <style>
        body { margin: 0; font-family: 'Manrope', sans-serif; color: #242720; background: #f5f4ef; }
        .noscript-fallback { max-width: 640px; margin: 0 auto; padding: 72px 24px; }
        .noscript-fallback h1 { font-size: 42px; letter-spacing: -0.05em; margin: 0 0 24px; }
        .noscript-fallback p { font-size: 15px; line-height: 1.8; color: #59604f; }
        .noscript-fallback a { color: #506c48; text-underline-offset: 3px; }
      </style>
      <div class="noscript-fallback">
        <h1>Thando Chipango.</h1>
        <p>This portfolio is built with JavaScript, which your browser has disabled. You can still reach me directly:</p>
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