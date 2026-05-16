import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import '../styles/Hero.css'

let yourPhoto = null
try {
  yourPhoto = new URL('../assets/photo.png', import.meta.url).href
} catch (e) {
  yourPhoto = null
}

function Hero({ activeSection }) {
  const isActive = activeSection !== null
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imgError, setImgError] = useState(!yourPhoto)

  useEffect(() => {
    if (!yourPhoto) { setImgError(true); return }
    const img = new Image()
    img.src = yourPhoto
    img.onload = () => setImageLoaded(true)
    img.onerror = () => setImgError(true)
  }, [])

  return (
    <section className="hero">

      <div className="hero-bg" />

      {/* === CLOSED STATE === */}
      <div className={`hero-full ${isActive ? 'hide' : ''}`}>

        {/* Desktop side names */}
        <motion.div
          className="name-block left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span className="name-tag">BACKEND DEVELOPER</span>
          <h1 className="first-name">ASIF</h1>
        </motion.div>

        <div className="hero-image-center">
          {!imgError && yourPhoto ? (
            <motion.img
              src={yourPhoto}
              alt="Asif Ali Sherani"
              className="hero-img"
              initial={{ opacity: 0, y: 80 }}
              animate={{
                opacity: imageLoaded ? 1 : 0,
                y: imageLoaded ? 0 : 80
              }}
              transition={{ duration: 1 }}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="hero-placeholder">
              <span>👤</span>
              <small>ADD PHOTO</small>
            </div>
          )}
        </div>

        <motion.div
          className="name-block right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <h1 className="middle-name">ALI</h1>
        </motion.div>

        {/* SHERANI (desktop) */}
        <motion.h1
          className="last-name"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          SHERANI
        </motion.h1>

        {/* Mobile‑only centered name (stacked) */}
        <div className="mobile-centered-name">
          <div className="mobile-first">ASIF</div>
          <div className="mobile-middle">ALI</div>
          <div className="mobile-last">SHERANI</div>
        </div>

        {/* Tech stack */}
        <motion.div
          className="hero-info"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="hero-stack">PHP · Laravel · MySQL · REST APIs · Python</p>
        </motion.div>

        {/* Bottom bar (location + experience) */}
        <div className="hero-bottom">
          <div className="bottom-item">
            <span className="bottom-label">📍 BASED IN</span>
            <span className="bottom-value">JAIPUR, INDIA</span>
          </div>
          <div className="bottom-item r">
            <span className="bottom-label">💼 EXPERIENCE</span>
            <span className="bottom-value">1+ YEAR</span>
          </div>
        </div>

        {/* Desktop vertical socials */}
        <div className="hero-socials">
          <a href="https://github.com/asif-ali-sherani" target="_blank" rel="noreferrer">GH</a>
          <span className="s-line" />
          <a href="https://linkedin.com/in/asif-ali-sherani" target="_blank" rel="noreferrer">LI</a>
        </div>

        {/* Mobile horizontal socials at bottom */}
        <div className="mobile-social-links">
          <a href="https://github.com/asif-ali-sherani" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/asif-ali-sherani" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>

      </div>

      {/* === OPEN STATE (drawer open) – left half === */}
      <div className={`hero-split ${isActive ? 'show' : ''}`}>
        <div className="split-image">
          {!imgError && yourPhoto && (
            <img src={yourPhoto} alt="Asif Ali Sherani" className="split-img" />
          )}
        </div>
        <div className="split-info">
          <h2 className="split-name">ASIF ALI</h2>
          <h3 className="split-lastname">SHERANI</h3>
          <p className="split-role">Backend Developer</p>
          <p className="split-stack">PHP · Laravel · MySQL · REST APIs</p>
          <div className="split-links">
            <a href="https://github.com/asif-ali-sherani" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://linkedin.com/in/asif-ali-sherani" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Hero