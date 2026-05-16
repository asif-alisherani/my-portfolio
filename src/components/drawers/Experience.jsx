import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import '../../styles/Drawer.css'
import { experiences, education, certifications, technicalSkills } from '../../data/experience'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } }
}

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.77, 0, 0.175, 1] } }
}

function Experience({ onClose }) {
  const [tab, setTab] = useState('timeline')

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
          <span className="drawer-tag">BACKGROUND</span>
          <h2 className="drawer-title">EXPERIENCE</h2>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {['timeline', 'skills', 'education'].map(t => (
          <motion.button
            key={t}
            className={`tab ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
            whileTap={{ scale: 0.97 }}
          >
            {t.toUpperCase()}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">

        {/* Timeline Tab */}
        {tab === 'timeline' && (
          <motion.div
            key="timeline"
            className="drawer-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div className="timeline" variants={stagger} initial="hidden" animate="show">
              {experiences.map((exp, i) => (
                <motion.div className="tl-item" key={exp.id} variants={fadeRight}>
                  <div className="tl-line">
                    <div className="tl-dot" />
                    {i !== experiences.length - 1 && <div className="tl-connector" />}
                  </div>
                  <div className="tl-content">
                    <div className="tl-top">
                      <span className="tl-type">{exp.type}</span>
                      <span className="tl-date">{exp.duration}</span>
                    </div>
                    <h3 className="tl-role">{exp.role}</h3>
                    <h4 className="tl-company">{exp.company}</h4>
                    <ul className="tl-points">
                      {exp.points.map((p, j) => <li key={j}>{p}</li>)}
                    </ul>
                    <div className="card-tech">
                      {exp.tools.map((t, j) => <span className="tech-pill" key={j}>{t}</span>)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Skills Tab */}
        {tab === 'skills' && (
          <motion.div
            key="skills"
            className="drawer-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div className="skills-grid" variants={stagger} initial="hidden" animate="show">
              {technicalSkills.map((group, i) => (
                <motion.div className="skill-group" key={i} variants={fadeRight}>
                  <h4 className="skill-cat">{group.category}</h4>
                  <div className="skill-tags">
                    {group.items.map((item, j) => (
                      <motion.span className="skill-chip" key={j} whileHover={{ scale: 1.05 }}>
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Education Tab */}
        {tab === 'education' && (
          <motion.div
            key="education"
            className="drawer-content"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div variants={stagger} initial="hidden" animate="show">

              {/* Education */}
              <h3 className="section-label">EDUCATION</h3>
              {education.map((edu, i) => (
                <motion.div className="edu-card" key={i} variants={fadeRight} whileHover={{ x: 4 }}>
                  <div className="edu-top">
                    <span className="edu-degree">{edu.degree}</span>
                    <span className="edu-year">{edu.year}</span>
                  </div>
                  <p className="edu-school">{edu.school}</p>
                  {edu.grade && <span className="edu-grade">{edu.grade}</span>}
                </motion.div>
              ))}

              {/* Certifications */}
              <h3 className="section-label" style={{ marginTop: 32 }}>CERTIFICATIONS</h3>
              {certifications.map((cert, i) => (
                <motion.div className="cert-card" key={i} variants={fadeRight} whileHover={{ x: 4 }}>
                  <span className="cert-name">{cert.name}</span>
                  <div className="cert-meta">
                    <span className="cert-org">{cert.org}</span>
                    <span className="cert-date">{cert.date}</span>
                  </div>
                </motion.div>
              ))}

            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>
    </motion.div>
  )
}

export default Experience