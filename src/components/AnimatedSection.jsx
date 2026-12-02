import { motion, useReducedMotion } from 'framer-motion'

// Scroll-reveal wrapper. Honors prefers-reduced-motion by rendering static content.
const AnimatedSection = ({ children, className = '', delay = 0, distance = 18, x = 0, duration = 0.5 }) => {
  const reduce = useReducedMotion()
  const dx = typeof window !== 'undefined' && window.innerWidth < 1024 ? 0 : x
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance, x: dx }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: [0.22, 0.8, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default AnimatedSection
