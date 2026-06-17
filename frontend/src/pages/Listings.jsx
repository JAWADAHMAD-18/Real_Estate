import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, ChevronDown, SlidersHorizontal } from 'lucide-react'
import { properties } from '../data/properties'
import PropertyCard from '../components/PropertyCard'

export default function Listings() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All')
  const [selectedCountry, setSelectedCountry] = useState('All')
  const [maxPrice, setMaxPrice] = useState('Any')
  const [visibleCount, setVisibleCount] = useState(6)

  // Clear all filters handler — also reset visible count
  const handleClearFilters = () => {
    setSearchQuery('')
    setSelectedType('All')
    setSelectedCountry('All')
    setMaxPrice('Any')
    setVisibleCount(6)
  }

  // Filter properties logic in real-time
  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      // 1. Search Query Match
      const searchLower = searchQuery.toLowerCase()
      const titleMatch = property.title.toLowerCase().includes(searchLower)
      const locationMatch = property.location.toLowerCase().includes(searchLower)
      const matchesSearch = titleMatch || locationMatch

      // 2. Property Type Match
      const matchesType = selectedType === 'All' || property.type === selectedType

      // 3. Country Match
      const matchesCountry = selectedCountry === 'All' || property.country === selectedCountry

      // 4. Max Price Match
      let matchesPrice = true
      if (maxPrice !== 'Any') {
        if (maxPrice === '$2M') {
          matchesPrice = property.price <= 2000000
        } else if (maxPrice === '$3M') {
          matchesPrice = property.price <= 3000000
        } else if (maxPrice === '$4M') {
          matchesPrice = property.price <= 4000000
        } else if (maxPrice === '$5M+') {
          // Includes everything, but fits option category
          matchesPrice = property.price <= 10000000
        }
      }

      return matchesSearch && matchesType && matchesCountry && matchesPrice
    })
  }, [searchQuery, selectedType, selectedCountry, maxPrice])

  return (
    <div className="min-h-screen bg-navy text-white flex flex-col">
      {/* 1. Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-navy-light pt-36 pb-10  text-center border-b border-white/5 relative z-10"
      >
        <div className="max-w-7xl mx-auto">
          <span className="text-gold text-xs font-bold tracking-widest uppercase bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/20">
            Explore Our Portfolio
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight">
            All <span className="text-gold">Properties</span>
          </h1>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light text-sm md:text-base">
            Browse our complete collection of premium properties worldwide
          </p>
        </div>
      </motion.div>

      {/* 2. Sticky Filter Bar (positioned below fixed navbar) */}
      <div className="sticky top-[76px] z-30 bg-navy/95 backdrop-blur-md border-b border-white/10 shadow-lg py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Filters Row */}
          <div className="flex flex-wrap items-center gap-3 flex-1">
            {/* Filter 1 — Search Input */}
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gold" size={16} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by location or title..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#0A1628] border border-white/20 focus:border-gold rounded-xl text-white text-sm focus:outline-none transition-colors duration-200"
              />
            </div>

            {/* Filter 2 — Property Type dropdown */}
            <div className="relative min-w-[140px] flex-grow sm:flex-grow-0">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 bg-[#0A1628] border border-white/20 focus:border-gold rounded-xl text-white text-sm focus:outline-none appearance-none cursor-pointer transition-colors duration-200"
              >
                <option value="All">All Types</option>
                <option value="Villa">Villa</option>
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
                <option value="Condo">Condo</option>
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gold pointer-events-none" size={15} />
            </div>

            {/* Filter 3 — Country dropdown */}
            <div className="relative min-w-[140px] flex-grow sm:flex-grow-0">
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 bg-[#0A1628] border border-white/20 focus:border-gold rounded-xl text-white text-sm focus:outline-none appearance-none cursor-pointer transition-colors duration-200"
              >
                <option value="All">All Countries</option>
                <option value="Australia">Australia</option>
                <option value="Canada">Canada</option>
                <option value="Switzerland">Switzerland</option>
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gold pointer-events-none" size={15} />
            </div>

            {/* Filter 4 — Max Price dropdown */}
            <div className="relative min-w-[140px] flex-grow sm:flex-grow-0">
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 bg-[#0A1628] border border-white/20 focus:border-gold rounded-xl text-white text-sm focus:outline-none appearance-none cursor-pointer transition-colors duration-200"
              >
                <option value="Any">Any Price</option>
                <option value="$2M">$2,000,000</option>
                <option value="$3M">$3,000,000</option>
                <option value="$4M">$4,000,000</option>
                <option value="$5M+">$5,000,000+</option>
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gold pointer-events-none" size={15} />
            </div>

            {/* Filter 5 — Clear Filters Button */}
            {(searchQuery || selectedType !== 'All' || selectedCountry !== 'All' || maxPrice !== 'Any') && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={handleClearFilters}
                className="border border-gold text-gold hover:bg-gold hover:text-navy transition-all duration-200 px-5 py-2.5 rounded-xl font-semibold text-sm cursor-pointer"
              >
                Clear Filters
              </motion.button>
            )}
          </div>

          {/* Results Count */}
          <div className="text-gray-400 text-sm font-medium flex-shrink-0 flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-gold" />
            Showing {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'}
          </div>

        </div>
      </div>

      {/* 3. Filter Results Showcase / Properties Grid */}
      <div className="flex-grow max-w-7xl mx-auto px-6 w-full py-12">
        <AnimatePresence mode="wait">
          {filteredProperties.length === 0 ? (
            /* Fallback Empty State */
            <motion.div 
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center py-24 text-center"
            >
              <div className="p-5 bg-gold/10 rounded-full border border-gold/20 text-gold mb-6">
                <Search size={42} />
              </div>
              <h3 className="text-2xl font-bold text-white">No Properties Found</h3>
              <p className="text-gray-400 mt-2.5 max-w-sm font-light">
                We couldn't find any premium listings matching your filter criteria. Try adjusting or clearing your filters.
              </p>
              <button
                onClick={handleClearFilters}
                className="mt-6 border-2 border-gold text-gold font-bold px-6 py-2.5 rounded-xl hover:bg-gold hover:text-navy transition-colors duration-200 text-sm"
              >
                Reset Selection
              </button>
            </motion.div>
          ) : (
            /* Properties Grid Layout */
            <motion.div 
              key="grid"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.08
                  }
                }
              }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProperties.slice(0, visibleCount).map((property) => (
                <motion.div
                  key={property.id}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                  }}
                  layout
                >
                  <PropertyCard property={property} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Load More Button — shown only when more items remain */}
        {filteredProperties.length > visibleCount && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center mt-8 mb-16"
          >
            <button
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className="group flex items-center gap-2.5 border-2 border-gold text-gold hover:bg-gold hover:text-navy transition-all duration-300 px-8 py-3 rounded-xl font-bold text-sm active:scale-95 shadow-md"
            >
              Load More Properties
              <ChevronDown size={16} className="group-hover:translate-y-0.5 transition-transform duration-200" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
