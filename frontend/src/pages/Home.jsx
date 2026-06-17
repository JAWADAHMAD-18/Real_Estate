import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Zap, Globe, Headphones, Star, User } from 'lucide-react'
import Hero from '../components/Hero'
import FeaturedProperties from '../components/FeaturedProperties'

/* ─── Shared animation helpers ─── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut', delay } }
})

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.13, delayChildren: 0.1 } }
}

const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const SectionHeading = ({ pre, highlight }) => (
  <motion.div
    variants={fadeUp(0)}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-80px' }}
    className="text-center mb-12"
  >
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
      {pre} <span className="text-gold">{highlight}</span>
    </h2>
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: 64 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="h-1 bg-gold rounded-full mx-auto mt-4"
    />
  </motion.div>
)

/* ─── Why Choose Us ─── */
const whyCards = [
  {
    icon: <Zap size={36} className="text-gold" />,
    title: 'Fast & Efficient',
    desc: 'We close deals faster than industry average.'
  },
  {
    icon: <Globe size={36} className="text-gold" />,
    title: 'Global Network',
    desc: 'Access to properties in 15+ countries worldwide.'
  },
  {
    icon: <Headphones size={36} className="text-gold" />,
    title: '24/7 Support',
    desc: 'Our team is always available to assist you.'
  }
]

function WhyChooseUs() {
  return (
    <section className="bg-navy-light py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading pre="Why Choose" highlight="TechBuild Realty" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {whyCards.map((card) => (
            <motion.div
              key={card.title}
              variants={staggerItem}
              className="bg-navy rounded-2xl p-8 text-center border border-white/5 hover:border-gold/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-center mb-4">{card.icon}</div>
              <h3 className="text-white font-bold text-lg mt-4">{card.title}</h3>
              <p className="text-gray-400 text-sm mt-2 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Testimonials ─── */
const testimonials = [
  {
    quote: 'TechBuild Realty found us our dream home in Sydney. The process was seamless from start to finish.',
    name: 'Michael & Sarah T.',
    location: 'Sydney, Australia'
  },
  {
    quote: 'Exceptional service and deep market knowledge. They secured our Swiss alpine property at the best price.',
    name: 'Hans & Clara M.',
    location: 'Zurich, Switzerland'
  },
  {
    quote: 'Professional, transparent and incredibly efficient. Best real estate experience we have ever had.',
    name: 'David R.',
    location: 'Vancouver, Canada'
  }
]

function Testimonials() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading pre="Client" highlight="Testimonials" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={staggerItem}
              className="bg-navy-light rounded-2xl p-8 border border-white/5 hover:border-gold/40 transition-all duration-300 flex flex-col relative overflow-hidden"
            >
              {/* Large decorative quote mark */}
              <span className="text-6xl leading-none text-gold/20 font-serif absolute top-4 left-6 select-none">
                "
              </span>

              {/* Stars */}
              <div className="flex gap-1 mb-4 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-gold fill-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 text-sm italic leading-relaxed flex-grow relative z-10">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 mt-6 relative z-10">
                <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center flex-shrink-0">
                  <User size={18} className="text-gold" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─── CTA Section ─── */
function CTASection() {
  const navigate = useNavigate()
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className="bg-gold py-20 px-6 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-navy tracking-tight"
      >
        Ready to Find Your Dream Home?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-navy/70 mt-4 max-w-xl mx-auto"
      >
        Browse our exclusive collection of premium properties worldwide.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-4 justify-center mt-8"
      >
        <button
          onClick={() => navigate('/listings')}
          className="bg-navy text-white font-bold px-8 py-3.5 rounded-xl hover:bg-navy-dark transition-all duration-200 active:scale-95 shadow-md"
        >
          Browse Properties
        </button>
        <button
          onClick={() => navigate('/contact')}
          className="border-2 border-navy text-navy font-bold px-8 py-3.5 rounded-xl hover:bg-navy hover:text-white transition-all duration-200 active:scale-95"
        >
          Contact Us
        </button>
      </motion.div>
    </motion.section>
  )
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <FeaturedProperties />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </main>
  )
}
