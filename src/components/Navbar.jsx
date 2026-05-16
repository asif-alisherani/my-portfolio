import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import '../styles/Navbar.css'

const links = ['projects', 'experience', 'contact']

function Navbar({ activeSection, onNav }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleMobileNav = (link) => {
    onNav(link)
    setMenuOpen(false)
  }

  return (
    <>
      <motion.nav
        className="navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
      >
        <motion.span
          className="nav-logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNav(null)}
        >
          AS.
        </motion.span>

        <ul className="nav-links">
          {links.map((link, i) => (
            <motion.li
              key={link}
              className={activeSection === link ? 'active' : ''}
              onClick={() => onNav(link)}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              {link.toUpperCase()}
              {activeSection === link && (
                <motion.span
                  className="active-dot"
                  layoutId="activeDot"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.li>
          ))}
        </ul>

        <motion.button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={{ scale: 0.9 }}
        >
          {menuOpen ? <X size={22} color="white" /> : <Menu size={22} color="white" />}
        </motion.button>
      </motion.nav>

      {/* Overlay for mobile menu background blur */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {links.map((link, i) => (
              <motion.div
                key={link}
                className={`mobile-link ${activeSection === link ? 'active' : ''}`}
                onClick={() => handleMobileNav(link)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                whileTap={{ scale: 0.97 }}
              >
                {link.toUpperCase()}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar