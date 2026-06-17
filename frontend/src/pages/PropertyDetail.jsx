import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Bed, Bath, Maximize, MapPin,
  Phone, Mail, Star, Check, User
} from 'lucide-react'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard'

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut', delay: i * 0.12 }
  })
}

export default function PropertyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const property = properties.find((p) => p.id === parseInt(id))

  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleFormSubmit = (e) => {
    e.preventDefault()
    alert(`Inquiry sent!\nName: ${form.name}\nEmail: ${form.email}`)
    setForm({ name: '', email: '', message: '' })
  }

  // Not found state
  if (!property) {
    return (
      <div className="min-h-screen bg-navy text-white flex flex-col items-center justify-center px-6 gap-6">
        <div className="text-gold text-6xl">🏠</div>
        <h1 className="text-3xl font-bold">Property Not Found</h1>
        <p className="text-gray-400">The property you're looking for doesn't exist or has been removed.</p>
        <button
          onClick={() => navigate('/listings')}
          className="flex items-center gap-2 border-2 border-gold text-gold hover:bg-gold hover:text-navy px-6 py-2.5 rounded-xl font-bold transition-all duration-200"
        >
          <ArrowLeft size={16} /> Back to Listings
        </button>
      </div>
    )
  }

  const similarProperties = properties.filter((p) => p.id !== property.id).slice(0, 2)

  const features = [
    'Modern Architecture', 'Smart Home System', 'Private Pool', '24/7 Security',
    'Gated Community', 'Premium Finishes', 'City Views', 'Underground Parking'
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-navy text-white"
    >
      {/* 1. Back Button */}
      <div className="pt-20 pb-4 px-6 max-w-7xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => navigate('/listings')}
          className="flex items-center gap-2 text-gold hover:text-gold-light font-semibold text-sm transition-colors duration-200 group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-200" />
          Back to Listings
        </motion.button>
      </div>

      {/* 2. Hero Image Section */}
      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative w-full h-96 md:h-[500px] overflow-hidden"
      >
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Bottom-left: price + title */}
        <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
          <div>
            <div className="text-4xl font-bold text-gold drop-shadow-lg">{property.priceFormatted}</div>
            <div className="text-2xl font-semibold text-white mt-1 drop-shadow-lg">{property.title}</div>
          </div>
          {/* Bottom-right: type badge */}
          <span className="bg-gold text-navy font-bold px-4 py-1.5 rounded-full text-sm tracking-wide shadow-lg uppercase self-start mt-1">
            {property.type}
          </span>
        </div>
      </motion.div>

      {/* 3. Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* ── LEFT COLUMN ── */}
        <div className="lg:col-span-2 flex flex-col gap-10">

          {/* a) Property Stats Bar */}
          <motion.div
            custom={0}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className="bg-navy-light rounded-2xl p-6 grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {[
              { icon: <Bed size={22} className="text-gold" />, value: property.bedrooms, label: 'Bedrooms' },
              { icon: <Bath size={22} className="text-gold" />, value: property.bathrooms, label: 'Bathrooms' },
              { icon: <Maximize size={22} className="text-gold" />, value: `${property.area.toLocaleString()}`, label: 'sq ft' },
              { icon: <MapPin size={22} className="text-gold" />, value: property.country, label: 'Country' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-1.5">
                {stat.icon}
                <span className="text-white font-bold text-lg leading-tight">{stat.value}</span>
                <span className="text-gray-400 text-xs uppercase tracking-wide">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          {/* b) Description Section */}
          <motion.div custom={1} variants={sectionVariants} initial="hidden" animate="visible">
            <h2 className="text-2xl font-bold text-white">
              About This Property
              <div className="h-1 w-16 bg-gold rounded-full mt-2" />
            </h2>
            <p className="text-gray-300 mt-4 leading-relaxed">{property.description}</p>
            <p className="text-gray-400 mt-4 leading-relaxed">
              Situated in the heart of {property.location}, this exceptional residence offers unrivalled access to world-class dining, cultural landmarks, and elite schooling. The surrounding neighbourhood is renowned for its exclusivity, lush tree-lined streets, and a vibrant yet tranquil lifestyle. Residents enjoy proximity to high-end boutiques, premier golf courses, and private marina facilities — making this property a true lifestyle investment for the discerning buyer.
            </p>
          </motion.div>

          {/* c) Features Section */}
          <motion.div custom={2} variants={sectionVariants} initial="hidden" animate="visible">
            <h2 className="text-2xl font-bold text-white">
              Property Features
              <div className="h-1 w-16 bg-gold rounded-full mt-2" />
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 bg-navy-light rounded-xl px-4 py-3">
                  <div className="flex-shrink-0 p-1 bg-gold/15 rounded-full">
                    <Check size={14} className="text-gold" />
                  </div>
                  <span className="text-gray-200 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* d) Google Maps Section */}
          <motion.div custom={3} variants={sectionVariants} initial="hidden" animate="visible">
            <h2 className="text-2xl font-bold text-white">
              Location
              <div className="h-1 w-16 bg-gold rounded-full mt-2" />
            </h2>
            <div className="mt-5 w-full h-80 rounded-2xl overflow-hidden border-2 border-gold/20 shadow-lg">
              <iframe
                title={`Map of ${property.location}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(property.location)}&output=embed`}
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="lg:col-span-1 flex flex-col gap-6">

          {/* a) Contact Agent Card */}
          <motion.div
            custom={0.5}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className="sticky top-24 bg-navy-light rounded-2xl p-6 border border-white/5 shadow-xl"
          >
            <h3 className="text-lg font-bold text-gold mb-5">Interested in this property?</h3>

            {/* Agent Info */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-gold/20 border-2 border-gold/40 flex items-center justify-center flex-shrink-0">
                <User size={24} className="text-gold" />
              </div>
              <div>
                <p className="text-white font-semibold">Sarah Mitchell</p>
                <p className="text-gray-400 text-xs mt-0.5">Senior Property Advisor</p>
                <div className="flex items-center gap-0.5 mt-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-gold fill-gold" />
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Buttons */}
            <div className="flex flex-col gap-3 mt-4">
              <button className="w-full flex items-center justify-center gap-2.5 bg-gold text-navy font-bold py-3 rounded-xl hover:bg-gold-dark transition-colors duration-200 text-sm">
                <Phone size={15} /> Call Agent
              </button>
              <button className="w-full flex items-center justify-center gap-2.5 border-2 border-gold text-gold font-bold py-3 rounded-xl hover:bg-gold hover:text-navy transition-all duration-200 text-sm">
                <Mail size={15} /> Send Message
              </button>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10 my-6" />

            {/* Quick Inquiry Form */}
            <form onSubmit={handleFormSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                placeholder="Your Name"
                required
                className="w-full px-4 py-2.5 bg-navy border border-gold/20 focus:border-gold rounded-xl text-white text-sm focus:outline-none transition-colors duration-200 placeholder-gray-500"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleFormChange}
                placeholder="Your Email"
                required
                className="w-full px-4 py-2.5 bg-navy border border-gold/20 focus:border-gold rounded-xl text-white text-sm focus:outline-none transition-colors duration-200 placeholder-gray-500"
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleFormChange}
                placeholder="Your message..."
                rows={4}
                className="w-full px-4 py-2.5 bg-navy border border-gold/20 focus:border-gold rounded-xl text-white text-sm focus:outline-none transition-colors duration-200 placeholder-gray-500 resize-none"
              />
              <button
                type="submit"
                className="w-full bg-gold text-navy font-bold py-3 rounded-xl hover:bg-gold-dark transition-colors duration-200 text-sm active:scale-95"
              >
                Send Inquiry
              </button>
            </form>
          </motion.div>

          {/* b) Similar Properties */}
          <motion.div custom={1.5} variants={sectionVariants} initial="hidden" animate="visible">
            <h3 className="text-xl font-bold text-white mb-4">
              Similar Properties
              <div className="h-0.5 w-12 bg-gold rounded-full mt-2" />
            </h3>
            <div className="flex flex-col gap-5">
              {similarProperties.map((p) => (
                <div key={p.id} className="transform scale-[0.97] origin-top">
                  <PropertyCard property={p} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
