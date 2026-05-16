import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import '../../styles/Drawer.css'
import { projects } from '../../data/projects'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
}

const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.77, 0, 0.175, 1] } }
}

function Projects({ onClose }) {
  const handleClose = (e) => {
    e.stopPropagation()
    onClose()
  }

  return (
    <motion.div
      className="drawer"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
    >
      <div className="drawer-header">
        <motion.button
          className="close-btn"
          onClick={handleClose}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Close drawer"
        >
          <X size={16} />
        </motion.button>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <span className="drawer-tag">PORTFOLIO</span>
          <h2 className="drawer-title">PROJECTS</h2>
        </motion.div>
      </div>

      <motion.div className="drawer-content" variants={stagger} initial="hidden" animate="show">
        {projects.map((p) => (
          <motion.div className="project-card" key={p.id} variants={fadeRight} whileHover={{ x: 6 }}>

            <div className="card-top">
              <h3>{p.name}</h3>
              <span className={`badge ${p.status === 'LIVE' ? 'live' : p.status === 'ACADEMIC' ? 'academic' : 'wip'}`}>
                {p.status}
              </span>
            </div>

            <p className="card-desc">{p.desc}</p>

            <div className="card-tech">
              {p.tech.map((t, i) => (
                <span className="tech-pill" key={i}>{t}</span>
              ))}
            </div>

            <div className="card-actions">
              {p.live && (
                <motion.a href={p.live} target="_blank" rel="noreferrer" className="action-link live" whileHover={{ x: 4 }}>
                  ↗ Visit Site
                </motion.a>
              )}
              {p.github && (
                <motion.a href={p.github} target="_blank" rel="noreferrer" className="action-link" whileHover={{ x: 4 }}>
                  ↗ GitHub
                </motion.a>
              )}
            </div>

          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default Projects