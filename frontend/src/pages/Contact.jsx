import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, Globe, ExternalLink, MessageCircle, Camera } from 'lucide-react'

const fadeDown = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
}

const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } }
}

const inputClass =
  'w-full bg-navy border border-gold/20 focus:border-gold rounded-xl p-3 text-white text-sm placeholder-gray-500 focus:outline-none transition-colors duration-200'

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', subject: 'General Inquiry', message: ''
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const contactInfo = [
    {
      icon: <Phone size={20} className="text-gold flex-shrink-0" />,
      label: 'Phone',
      value: '+1 (555) 123-4567'
    },
    {
      icon: <Mail size={20} className="text-gold flex-shrink-0" />,
      label: 'Email',
      value: 'info@techbuildrealty.com'
    },
    {
      icon: <MapPin size={20} className="text-gold flex-shrink-0" />,
      label: 'Office',
      value: '123 Premium Ave, Sydney, Australia'
    }
  ]

  const socials = [
    { icon: <Globe size={18} />,         label: 'Website' },
    { icon: <ExternalLink size={18} />,  label: 'LinkedIn' },
    { icon: <MessageCircle size={18} />, label: 'Twitter' },
    { icon: <Camera size={18} />,        label: 'Instagram' }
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
          Get In Touch
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold mt-4 tracking-tight">
          Contact <span className="text-gold">Us</span>
        </h1>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light">
          Our team is ready to help you find your perfect property
        </p>
      </motion.div>

      {/* ── SECTION 2: Main Content ── */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* LEFT — Contact Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.div variants={staggerItem}>
              <h2 className="text-2xl md:text-3xl font-bold text-white">
                Let's Start a Conversation
              </h2>
              <p className="text-gray-400 mt-3 mb-8 leading-relaxed">
                Whether you're buying, selling, or just exploring your options, our
                expert advisors are here to guide you every step of the way.
              </p>
            </motion.div>

            {/* Info Cards */}
            {contactInfo.map((item) => (
              <motion.div
                key={item.label}
                variants={staggerItem}
                className="flex items-center gap-4 bg-navy-light rounded-xl p-5 mb-4 border border-white/5 hover:border-gold/40 transition-all duration-300"
              >
                <div className="p-3 bg-gold/10 rounded-xl border border-gold/20">
                  {item.icon}
                </div>
                <div>
                  <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">{item.label}</p>
                  <p className="text-white font-semibold mt-0.5">{item.value}</p>
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <motion.div variants={staggerItem} className="flex items-center gap-3 mt-8">
              {socials.map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="w-11 h-11 rounded-full border-2 border-gold/40 text-gold flex items-center justify-center hover:bg-gold hover:text-navy hover:border-gold transition-all duration-200"
                >
                  {s.icon}
                </button>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT — Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: 'easeOut', delay: 0.1 }}
            className="bg-navy-light rounded-2xl p-8 border border-white/5 shadow-xl"
          >
            <h3 className="text-xl font-bold text-gold mb-6">Send Us a Message</h3>

            <form
              action="https://formspree.io/f/YOUR_FORM_ID"
              method="POST"
              className="flex flex-col gap-4"
            >
              {/* First + Last Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 block">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 block">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Smith"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 block">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className={inputClass}
                />
              </div>

              {/* Phone */}
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 block">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className={inputClass}
                />
              </div>

              {/* Subject */}
              <div className="relative">
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 block">
                  Subject
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className={`${inputClass} appearance-none cursor-pointer`}
                >
                  <option>General Inquiry</option>
                  <option>Buy Property</option>
                  <option>Sell Property</option>
                  <option>Investment Advice</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1.5 block">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  required
                  className={`${inputClass} resize-none h-32`}
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2.5 bg-gold text-navy font-bold py-3.5 rounded-xl hover:bg-gold-dark transition-colors duration-200 shadow-md shadow-gold/20 text-sm mt-1"
              >
                <Send size={15} />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 3: Map ── */}
      <section className="py-16 px-6 bg-navy-light border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Find <span className="text-gold">Us</span>
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 56 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="h-1 bg-gold rounded-full mx-auto mt-4"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="w-full h-96 rounded-2xl overflow-hidden border-2 border-gold/20 shadow-lg"
          >
            <iframe
              title="TechBuild Realty Office Location"
              src="https://www.google.com/maps?q=Sydney%2C+Australia&output=embed"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>
    </div>
  )
}
