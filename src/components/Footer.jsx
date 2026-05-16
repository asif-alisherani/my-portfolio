import { motion } from 'framer-motion'
import '../styles/Footer.css'

function Footer({ visible }) {
  return (
    <motion.footer
      className="footer"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: visible ? 0 : 100, opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
    >
      <p className="footer-copy">
        © 2024 <strong>Asif Ali Sherani</strong> — Built with React ⚡
      </p>
      <div className="footer-links">
        <motion.a href="https://github.com/asif-ali-sherani" target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>GitHub</motion.a>
        <motion.a href="https://linkedin.com/in/asif-ali-sherani" target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>LinkedIn</motion.a>
        <motion.a href="mailto:sherani.asifali@gmail.com" whileHover={{ y: -2 }}>Email</motion.a>
        <motion.a href="tel:+917357771343" whileHover={{ y: -2 }}>+91 73577 71343</motion.a>
      </div>
    </motion.footer>
  )
}

export default Footer