import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Projects from './components/drawers/Projects'
import Experience from './components/drawers/Experience'
import Contact from './components/drawers/Contact'

function App() {
  const [activeSection, setActiveSection] = useState(null)
  const [showFooter, setShowFooter] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowFooter(window.scrollY > 200)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (section) => {
    setActiveSection(prev => prev === section ? null : section)
  }

  const handleClose = () => setActiveSection(null)

  const renderDrawer = () => {
    switch (activeSection) {
      case 'projects':
        return <Projects key="projects" onClose={handleClose} />
      case 'experience':
        return <Experience key="experience" onClose={handleClose} />
      case 'contact':
        return <Contact key="contact" onClose={handleClose} />
      default:
        return null
    }
  }

  return (
    <div className="app">

      <Navbar activeSection={activeSection} onNav={handleNav} />

      <Hero activeSection={activeSection} />

      <AnimatePresence>
        {activeSection && (
          <motion.div
            className="overlay"
            key="overlay"
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {renderDrawer()}
      </AnimatePresence>

      <Footer visible={showFooter} />
    </div>
  )
}

export default App