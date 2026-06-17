import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Shield, Globe, Award, User } from 'lucide-react'

const fadeDown = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut', delay } }
})

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
}

const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

export default function About() {
  const navigate = useNavigate()

  const stats = [
    { value: '500+', label: 'Properties Sold' },
    { value: '15+',  label: 'Countries' },
    { value: '98%',  label: 'Client Satisfaction' },
    { value: '10+',  label: 'Years Experience' },
  ]

  const values = [
    {
      icon: <Shield size={40} className="text-gold" />,
      title: 'Integrity',
      desc: 'We believe in complete transparency in every transaction we handle.'
    },
    {
      icon: <Globe size={40} className="text-gold" />,
      title: 'Global Reach',
      desc: 'Access to exclusive listings across 15+ countries and four continents.'
    },
    {
      icon: <Award size={40} className="text-gold" />,
      title: 'Excellence',
      desc: 'Award-winning service recognized by industry leaders worldwide.'
    }
  ]

  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'Senior Property Advisor',
      bio: '10+ years helping clients find their perfect home.'
    },
    {
      name: 'James Cooper',
      role: 'International Markets Lead',
      bio: 'Specialist in European and Australian markets.'
    },
    {
      name: 'Emma Richards',
      role: 'Client Relations Manager',
      bio: 'Dedicated to making every transaction seamless.'
    }
  ]

  return (
    <div className="min-h-screen bg-navy text-white">

      {/* ── SECTION 1: Page Header ── */}
      <motion.div
        variants={fadeDown}
        initial="hidden"
        animate="visible"
        className="bg-navy-light pt-36 pb-20 px-6 text-center border-b border-white/5"
      >
        <span className="text-gold text-xs font-bold tracking-widest uppercase bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/20">
          Who We Are
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 tracking-tight">
          About <span className="text-gold">TechBuild Realty</span>
        </h1>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light">
          Connecting discerning buyers with extraordinary properties worldwide
        </p>
      </motion.div>

      {/* ── SECTION 2: Story ── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Story text */}
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <span className="text-gold text-xs font-bold tracking-widest uppercase bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/20">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-5 tracking-tight">
              Redefining Global{' '}
              <span className="text-gold">Real Estate</span>
            </h2>
            <div className="flex flex-col gap-4 mt-5 text-gray-300 leading-relaxed">
              <p>
                Founded with a vision to connect people with extraordinary properties across
                the globe, TechBuild Realty has grown to become a trusted name in
                international real estate.
              </p>
              <p>
                Our team of dedicated professionals brings decades of combined experience
                in property markets across Australia, Canada, Switzerland, and Europe.
              </p>
              <p>
                We leverage cutting-edge technology and deep market expertise to deliver
                seamless, transparent property transactions for our valued clients.
              </p>
            </div>
            <button
              onClick={() => navigate('/listings')}
              className="mt-8 bg-gold text-navy font-bold px-8 py-3.5 rounded-xl hover:bg-gold-dark transition-all duration-200 active:scale-95 shadow-md shadow-gold/20"
            >
              Explore Properties
            </button>
          </motion.div>

          {/* Right — Stat cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                className="bg-navy-light rounded-2xl p-6 text-center border border-white/5 hover:border-gold/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="text-4xl font-extrabold text-gold">{stat.value}</div>
                <div className="text-gray-300 text-sm mt-2 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 3: Values ── */}
      <section className="bg-navy-light py-20 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Our <span className="text-gold">Values</span>
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="h-1 bg-gold rounded-full mx-auto mt-4"
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={staggerItem}
                className="bg-navy rounded-2xl p-8 border border-white/5 hover:border-gold/40 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="mb-5 p-4 bg-gold/10 rounded-2xl border border-gold/20">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{v.title}</h3>
                <p className="text-gray-400 mt-3 leading-relaxed text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 4: Team ── */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={fadeUp(0)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Meet Our <span className="text-gold">Team</span>
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 64 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="h-1 bg-gold rounded-full mx-auto mt-4"
            />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={staggerItem}
                className="bg-navy-light rounded-2xl p-8 text-center border border-white/5 hover:border-gold/40 hover:-translate-y-2 transition-all duration-300"
              >
                {/* Avatar */}
                <div className="w-24 h-24 rounded-full bg-gold/15 border-2 border-gold/30 flex items-center justify-center mx-auto mb-5">
                  <User size={40} className="text-gold" />
                </div>
                <h3 className="text-lg font-bold text-white">{member.name}</h3>
                <p className="text-gold text-sm font-semibold mt-1">{member.role}</p>
                <p className="text-gray-400 text-sm mt-3 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
