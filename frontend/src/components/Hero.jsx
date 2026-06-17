import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Search, ChevronDown } from 'lucide-react'
import StatsBar from './StatsBar'

export default function Hero() {
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('All')
  const [maxPrice, setMaxPrice] = useState('Any')

  const handleSearch = (e) => {
    e.preventDefault()
    alert(`Searching for:\nLocation: ${location || 'Any'}\nType: ${propertyType}\nMax Price: ${maxPrice}`)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] // Premium smooth easeOutQuart
      }
    }
  }

  return (
    <div className="relative min-h-screen bg-navy text-white flex flex-col justify-between pt-32 pb-16 overflow-hidden">
      {/* Background Image Overlay (45% Opacity) */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-[0.45] pointer-events-none"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800')` }}
      />
      {/* Soft gradient bottom/top fade to seamlessly blend backdrop with navy background, lightened for visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/35 via-transparent to-navy/45 pointer-events-none" />

      {/* Main Content Area */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-6xl mx-auto px-6 flex-grow flex flex-col justify-center items-center text-center my-6"
      >
        {/* Small gold pill badge */}
        <motion.span 
          variants={itemVariants}
          className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-gold bg-gold/10 border border-gold/30 mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(201,168,76,0.1)]"
        >
          Premium Global Properties
        </motion.span>

        {/* Main Heading */}
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold tracking-tight leading-tight max-w-4xl text-white font-sans"
        >
          Find Your Dream Home <br />
          <span className="text-gold block mt-2 drop-shadow-lg">Across The Globe</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p 
          variants={itemVariants}
          className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl font-light leading-relaxed"
        >
          Discover premium properties in Australia, Canada, Switzerland and across Europe
        </motion.p>

        {/* Search Bar Card */}
        <motion.div 
          variants={itemVariants}
          className="mt-10 w-full max-w-4xl bg-white text-navy p-4 md:p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-white/10"
        >
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Location Input */}
            <div className="md:col-span-4 flex flex-col items-start px-3 py-1 border-b md:border-b-0 md:border-r border-gray-200">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                <MapPin size={12} className="text-gold" /> Location
              </label>
              <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Where would you like to live?"
                className="w-full text-navy font-semibold placeholder-gray-400 bg-transparent border-none focus:outline-none focus:ring-0 text-sm py-1"
              />
            </div>

            {/* Property Type Dropdown */}
            <div className="md:col-span-3 flex flex-col items-start px-3 py-1 border-b md:border-b-0 md:border-r border-gray-200">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                Property Type
              </label>
              <div className="relative w-full">
                <select 
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full text-navy font-semibold bg-transparent border-none appearance-none focus:outline-none focus:ring-0 text-sm py-1 cursor-pointer pr-8"
                >
                  <option value="All">All Properties</option>
                  <option value="House">House</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Condo">Condo</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-1 text-gray-500">
                  <ChevronDown size={14} />
                </div>
              </div>
            </div>

            {/* Max Price Dropdown */}
            <div className="md:col-span-2 flex flex-col items-start px-3 py-1 border-b md:border-b-0">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                Max Price
              </label>
              <div className="relative w-full">
                <select 
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full text-navy font-semibold bg-transparent border-none appearance-none focus:outline-none focus:ring-0 text-sm py-1 cursor-pointer pr-8"
                >
                  <option value="Any">Any Price</option>
                  <option value="$500k">$500,000</option>
                  <option value="$1M">$1,000,000</option>
                  <option value="$2M">$2,000,000</option>
                  <option value="$5M">$5,000,000</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-1 text-gray-500">
                  <ChevronDown size={14} />
                </div>
              </div>
            </div>

            {/* Search Button */}
            <div className="md:col-span-3 w-full flex justify-end md:pl-2">
              <motion.button 
                type="submit"
                whileHover={{ scale: 1.02, backgroundColor: '#b5943f' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 px-4 rounded-xl bg-gold text-white font-bold text-sm tracking-wide transition-all duration-200 shadow-md shadow-gold/25 flex items-center justify-center gap-2 hover:shadow-lg"
              >
                <Search size={15} />
                <span className="whitespace-nowrap">Search Properties</span>
              </motion.button>
            </div>
          </form>
        </motion.div>

      </motion.div>

      {/* Stats Bar at Bottom */}
      <div className="relative z-10 w-full mt-auto">
        <StatsBar />
      </div>
    </div>
  )
}
