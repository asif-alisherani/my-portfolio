import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import '../../styles/Drawer.css'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
}

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.77, 0, 0.175, 1] } }
}

const links = [
  { label: 'GitHub',   handle: '@asif-ali-sherani',          href: 'https://github.com/asif-ali-sherani',      icon: 'GH' },
  { label: 'LinkedIn', handle: 'asif-ali-sherani',           href: 'https://linkedin.com/in/asif-ali-sherani', icon: 'LI' },
  { label: 'Email',    handle: 'sherani.asifali@gmail.com',  href: 'mailto:sherani.asifali@gmail.com',          icon: '@' },
]

function Contact({ onClose }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1500)
  }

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
          <span className="drawer-tag">GET IN TOUCH</span>
          <h2 className="drawer-title">CONTACT</h2>
        </motion.div>
      </div>

      <div className="drawer-content">

        <motion.div className="social-list" variants={stagger} initial="hidden" animate="show">
          {links.map(s => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : '_self'}
              rel="noreferrer"
              className="social-row"
              variants={fadeRight}
              whileHover={{ x: 4 }}
            >
              <span className="social-icon">{s.icon}</span>
              <div className="social-info">
                <span className="social-name">{s.label}</span>
                <span className="social-handle">{s.handle}</span>
              </div>
              <span className="social-arrow">→</span>
            </motion.a>
          ))}
        </motion.div>

        <div className="divider"><span>OR SEND A MESSAGE</span></div>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.form
              key="form"
              className="contact-form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="field">
                <label>NAME</label>
                <input type="text" name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="field">
                <label>EMAIL</label>
                <input type="email" name="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
              </div>
              <div className="field">
                <label>MESSAGE</label>
                <textarea name="message" placeholder="Tell me about your project..." rows={5} value={form.message} onChange={handleChange} required />
              </div>

              <motion.button
                type="submit"
                className="send-btn"
                disabled={loading}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {loading ? (
                  <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1 }}>SENDING...</motion.span>
                ) : '→ SEND MESSAGE'}
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              key="done"
              className="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring' }}
            >
              <div className="success-check">✓</div>
              <h3>MESSAGE SENT!</h3>
              <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
              <motion.button className="send-btn" onClick={() => setSent(false)} whileHover={{ scale: 1.02 }}>
                SEND ANOTHER →
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  )
}

export default Contact