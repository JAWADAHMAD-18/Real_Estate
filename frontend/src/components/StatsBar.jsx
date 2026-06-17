import { useEffect, useState, useRef } from 'react'
import { motion, useInView, animate } from 'framer-motion'

// Helper component to handle count up animation when in view
function AnimatedCounter({ from = 0, to, duration = 1.5 }) {
  const [count, setCount] = useState(from)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true
      const controls = animate(from, to, {
        duration: duration,
        ease: "easeOut",
        onUpdate(value) {
          setCount(Math.floor(value))
        }
      })
      return () => controls.stop()
    }
  }, [isInView, from, to, duration])

  return <span ref={ref}>{count}</span>
}

export default function StatsBar() {
  const stats = [
    { value: 500, suffix: '+', label: 'Properties Available' },
    { value: 15, suffix: '+', label: 'Countries Covered' },
    { value: 98, suffix: '%', label: 'Happy Clients' },
    { value: 10, suffix: '+', label: 'Years Experience' }
  ]

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
        ease: "easeOut"
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="w-full max-w-6xl mx-auto px-4 py-4 md:py-4 border-t border-white/10 bg-navy/40 backdrop-blur-md rounded-2xl shadow-2xl"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            className="flex flex-col items-center justify-center p-2"
          >
            <div className="text-4xl md:text-5xl font-extrabold text-gold tracking-tight flex items-center justify-center">
              <AnimatedCounter to={stat.value} />
              <span>{stat.suffix}</span>
            </div>
            <p className="mt-2 text-sm md:text-base text-gray-300 font-medium tracking-wide">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
