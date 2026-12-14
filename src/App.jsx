import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import HeroScrapbook from './components/HeroScrapbook'
import ProjectsSection from './components/ProjectsSection'
import TechStackSection from './components/TechStackSection'
import BeyondCodeSection from './components/BeyondCodeSection'
import ContactSection from './components/ContactSection'
import DocumentationPage from './components/DocumentationPage'
import CertificatesPage from './components/CertificatesPage'
import Footer from './components/Footer'

function parseRouteFromHash() {
  const raw = window.location.hash.replace(/^#/, '')
  if (raw === 'certificates') {
    return { page: 'certificates', highlightId: null, section: null }
  }
  if (raw === 'documentation' || raw.startsWith('documentation/')) {
    const [, itemId] = raw.split('/')
    return { page: 'documentation', highlightId: itemId || null, section: null }
  }
  return { page: 'home', highlightId: null, section: raw || null }
}

export default function App() {
  const [route, setRoute] = useState(parseRouteFromHash)

  useEffect(() => {
    const onHashChange = () => setRoute(parseRouteFromHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (route.page === 'home' && route.section) {
      const target = document.getElementById(route.section)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    } else if (route.page !== 'documentation' || !route.highlightId) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [route])

  const handleNavigate = useCallback((page, sectionOrId = null) => {
    if (page === 'certificates') {
      window.location.hash = 'certificates'
      setRoute({ page: 'certificates', highlightId: null, section: null })
      return
    }
    if (page === 'documentation') {
      const nextHash = sectionOrId ? `documentation/${sectionOrId}` : 'documentation'
      window.location.hash = nextHash
      setRoute({ page: 'documentation', highlightId: sectionOrId, section: null })
      return
    }
    const targetSection = sectionOrId || 'home'
    window.location.hash = targetSection
    setRoute({ page: 'home', highlightId: null, section: targetSection })
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF1E4] text-[#3D1A26]">
      <Navbar activePage={route.page} onNavigate={handleNavigate} />

      <main className="flex-1">
        {route.page === 'documentation' && (
          <DocumentationPage
            highlightId={route.highlightId}
            onBackHome={() => handleNavigate('home', 'beyond')}
          />
        )}

        {route.page === 'certificates' && (
          <CertificatesPage onBackHome={() => handleNavigate('home', 'home')} />
        )}

        {route.page === 'home' && (
          <>
            <HeroScrapbook onNavigate={handleNavigate} />
            <ProjectsSection />
            <TechStackSection onOpenCertificates={() => handleNavigate('certificates')} />
            <BeyondCodeSection onOpenDoc={(docId) => handleNavigate('documentation', docId || null)} />
            <ContactSection />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}
