import { Link, useNavigate } from 'react-router-dom'
import { Home as HouseIcon, ChevronRight, MapPin, Phone, Mail, Globe, ExternalLink, MessageCircle, Camera } from 'lucide-react'
import { motion } from 'framer-motion'

const socials = [
  { icon: <Globe size={16} />,         label: 'Website' },
  { icon: <ExternalLink size={16} />,  label: 'LinkedIn' },
  { icon: <MessageCircle size={16} />, label: 'Twitter' },
  { icon: <Camera size={16} />,        label: 'Instagram' },
]

const quickLinks = [
  { label: 'Home',       to: '/' },
  { label: 'Listings',   to: '/listings' },
  { label: 'About Us',   to: '/about' },
  { label: 'Contact',    to: '/contact' },
]

const propertyTypes = [
  { label: 'Villas',      to: '/listings' },
  { label: 'Apartments',  to: '/listings' },
  { label: 'Houses',      to: '/listings' },
  { label: 'Condos',      to: '/listings' },
]

const contactItems = [
  { icon: <MapPin size={15} className="text-gold flex-shrink-0 mt-0.5" />, text: '123 Premium Ave, Sydney, Australia' },
  { icon: <Phone size={15} className="text-gold flex-shrink-0" />,         text: '+1 (555) 123-4567' },
  { icon: <Mail size={15} className="text-gold flex-shrink-0" />,          text: 'info@techbuildrealty.com' },
]

export default function Footer() {
  return (
    <footer className="bg-[#060D1A] text-white border-t border-white/5">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Column 1 — Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2.5 group w-fit">
            <HouseIcon size={24} className="text-gold" />
            <span className="text-lg font-bold text-white">
              TechBuild <span className="text-gold font-extrabold">Realty</span>
            </span>
          </Link>
          <p className="text-gray-400 text-sm mt-4 leading-relaxed max-w-xs">
            Your trusted partner for premium real estate across the globe.
          </p>
          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-6">
            {socials.map((s) => (
              <button
                key={s.label}
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-gold/40 text-gold flex items-center justify-center hover:bg-gold hover:text-navy hover:border-gold transition-all duration-200"
              >
                {s.icon}
              </button>
            ))}
          </div>
        </div>

        {/* Column 2 — Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wide">Quick Links</h4>
          <ul className="flex flex-col gap-2.5">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="flex items-center gap-1.5 text-gray-400 hover:text-gold text-sm transition-colors duration-200 group"
                >
                  <ChevronRight size={14} className="text-gold opacity-70 group-hover:translate-x-0.5 transition-transform duration-200" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3 — Property Types */}
        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wide">Property Types</h4>
          <ul className="flex flex-col gap-2.5">
            {propertyTypes.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="flex items-center gap-1.5 text-gray-400 hover:text-gold text-sm transition-colors duration-200 group"
                >
                  <ChevronRight size={14} className="text-gold opacity-70 group-hover:translate-x-0.5 transition-transform duration-200" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4 — Contact Info */}
        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wide">Contact</h4>
          <ul className="flex flex-col gap-3">
            {contactItems.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                {item.icon}
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gold/10" />

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} TechBuild Realty. All rights reserved.
        </p>
        <div className="flex items-center gap-5 text-sm text-gray-400">
          <a href="#" className="hover:text-gold transition-colors duration-200">Privacy Policy</a>
          <span className="text-gray-700">|</span>
          <a href="#" className="hover:text-gold transition-colors duration-200">Terms of Service</a>
        </div>
      </div>
    </footer>
  )
}
