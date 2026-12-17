import fs from 'node:fs'

const url = process.argv[2]

if (!url || !/^https:\/\/[^\s/]+$/.test(url)) {
  console.error('usage: node scripts/set-site-url.js https://your-app.vercel.app')
  process.exit(1)
}

const current = 'https://thando-portfolio-swart.vercel.app'
const files = [
  'index.html',
  'public/robots.txt',
  'public/sitemap.xml',
  'scripts/generate-pages.js',
]

let changed = 0
for (const file of files) {
  const content = fs.readFileSync(file, 'utf8')
  if (!content.includes(current)) {
    console.warn(`${file}: current URL ${current} not found, skipping`)
    continue
  }
  fs.writeFileSync(file, content.split(current).join(url))
  console.log(`${file}: ${current} -> ${url}`)
  changed += 1
}

if (changed === 0) {
  console.warn('no files were updated; current URL may already match the target')
}
console.log('site url updated')
