import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Press from './components/Press'
import Moments from './components/Moments'
import Certifications from './components/Certifications'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ui/ScrollProgress'
import BackToTop from './components/ui/BackToTop'
import Intro from './components/ui/Intro'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import { workPath } from './data/routes'
import { projects } from './data/projects'
import { motion } from 'framer-motion'
import { EASE } from './lib/motion'

const ProjectDetailsPage = lazy(() => import('./components/ProjectDetailsPage'))
const WorkPage = lazy(() => import('./components/WorkPage'))
const MediaPage = lazy(() => import('./components/MediaPage'))
const CredentialsPage = lazy(() => import('./components/CredentialsPage'))
const CvPage = lazy(() => import('./components/CvPage'))

const SITE = 'https://nassergamal.com'
const pageTitles = {
  '/cv': 'CV',
  '/credentials': 'Credentials & Certificates',
  '/media': 'Media & Press',
  [workPath]: 'Mwasalaty Express',
}

function usePageMeta(pathname) {
  const { language } = useLanguage()
  useEffect(() => {
    const project = projects.find((p) => p.path === pathname || pathname.startsWith(p.path + '/'))
    const page = pageTitles[pathname] ?? project?.title
    document.title = page
      ? `${page} — ${language === 'ar' ? 'ناصر جمال' : 'Nasser Gamal'}`
      : language === 'ar'
        ? 'ناصر جمال — مطور ذكاء اصطناعي × مسوّق نمو'
        : 'Nasser Gamal — AI Developer × Growth Marketer'
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.head.appendChild(document.createElement('link'))
      canonical.rel = 'canonical'
    }
    canonical.href = SITE + (pathname === '/' ? '/' : pathname + '/')
    const robots = document.querySelector('meta[name="robots"]')
    if (robots) robots.remove()
  }, [pathname, language])
}

const currentPath = () => window.location.pathname.replace(/\/+$/, '') || '/'

function PortfolioApp() {
  const [pathname, setPathname] = useState(currentPath)

  useEffect(() => {
    const handlePopState = () => setPathname(currentPath())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  usePageMeta(pathname)

  const navigate = (path) => {
    if (path === currentPath()) return
    window.history.pushState({}, '', path)
    setPathname(currentPath())
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const page =
    pathname === '/cv' ? <CvPage />
    : pathname === '/credentials' ? <CredentialsPage />
    : pathname === '/media' ? <MediaPage />
    : pathname === workPath ? <WorkPage onNavigate={navigate} />
    : pathname.startsWith('/projects/') ? <ProjectDetailsPage pathname={pathname} onNavigate={navigate} />
    : null

  if (page) {
    return (
      <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {page}
        </motion.div>
      </Suspense>
    )
  }

  return (
    <>
      <Intro />
      <div className="noise" aria-hidden="true" />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Press onNavigate={navigate} />
        <Moments />
        <Certifications onNavigate={navigate} />
        <Projects onNavigate={navigate} />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioApp />
    </LanguageProvider>
  )
}
