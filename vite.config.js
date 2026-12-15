import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { standalonePaths } from './src/data/routes.js'
import { projects } from './src/data/projects.js'

const staticTitles = { '/cv': 'CV', '/credentials': 'Credentials & Certificates', '/media': 'Media & Press' }
const staticDescriptions = {
  '/cv': 'Curriculum vitae of Nasser Gamal — AI & Machine Learning student, founder of Mwasalaty and digital marketing specialist.',
  '/credentials': 'Certificates, awards and competitions of Nasser Gamal, including 3rd place at the TechFront Hackathon.',
  '/media': 'Press coverage, interviews and media appearances featuring Nasser Gamal and the Mwasalaty project.',
}
const esc = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

function staticPortfolioPages() {
  let outputDirectory
  return {
    name: 'static-portfolio-pages',
    apply: 'build',
    configResolved(config) {
      if (config.build.write) outputDirectory = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      if (!outputDirectory) return
      const html = await readFile(join(outputDirectory, 'index.html'), 'utf8')
      await Promise.all(standalonePaths.map(async (path) => {
        const directory = join(outputDirectory, path.slice(1))
        const page = html.replace(
          /(<link rel="canonical" href=")[^"]+/,
          `$1https://nassergamal.com${path}/`,
        )
        const project = projects.find((p) => p.path === path || (path === '/projects/mwasalaty-express' && p.slug === 'mwasalaty-express'))
        const label = staticTitles[path] ?? project?.title
        const titled = label
          ? page
              .replace(/<title>[^<]*<\/title>/, `<title>${label.replace(/&/g, '&amp;')} — Nasser Gamal</title>`)
              .replace(/(<meta property="og:title" content=")[^"]*/, `$1${label.replace(/&/g, '&amp;')} — Nasser Gamal`)
          : page
        const description = staticDescriptions[path] ?? (project?.desc ? project.desc.slice(0, 200) : null)
        const final = description
          ? titled
              .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
              .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
          : titled
        await mkdir(directory, { recursive: true })
        await writeFile(join(directory, 'index.html'), final)
      }))
    },
  }
}

// Static single-page portfolio — builds to plain files in /dist,
// deployable on Netlify / Vercel / GitHub Pages with no server.
export default defineConfig({
  plugins: [react(), tailwindcss(), staticPortfolioPages()],
  base: '/',
})
