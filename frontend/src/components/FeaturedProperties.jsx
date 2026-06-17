import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { properties } from '../data/properties'
import PropertyCard from './PropertyCard'

export default function FeaturedProperties() {
  const navigate = useNavigate()

  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // Staggers each card by 0.1s
        delayChildren: 0.2
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1] // smooth easeOutQuart
      }
    }
  }

  return (
    <section className="bg-navy py-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="text-center mb-16"
        >
          <span className="text-gold text-xs font-bold tracking-widest uppercase bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/20">
            Hand Picked For You
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
            Featured <span className="text-gold">Properties</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto font-light">
            Discover our hand-picked premium properties from around the globe
          </p>
          {/* Animated Gold Underline */}
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="h-1 bg-gold mx-auto mt-5 rounded-full shadow-[0_0_8px_rgba(201,168,76,0.5)]"
          />
        </motion.div>

        {/* Properties Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {properties.map((property) => (
            <motion.div key={property.id} variants={cardVariants}>
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Call To Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mt-14"
        >
          <button 
            onClick={() => navigate('/listings')}
            className="border-2 border-gold text-gold font-bold px-8 py-3.5 rounded-xl transition-all duration-300 hover:bg-gold hover:text-navy cursor-pointer shadow-md hover:shadow-lg hover:shadow-gold/15 active:scale-95"
          >
            View All Properties
          </button>
        </motion.div>
      </div>
    </section>
  )
}
