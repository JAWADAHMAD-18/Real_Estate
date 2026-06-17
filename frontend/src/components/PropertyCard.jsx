import { useNavigate } from 'react-router-dom'
import { MapPin, Bed, Bath, Maximize } from 'lucide-react'

export default function PropertyCard({ property }) {
  const navigate = useNavigate()

  return (
    <div 
      onClick={() => navigate(`/property/${property.id}`)}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-navy-light border border-white/5 hover:border-gold/40 shadow-xl hover:shadow-[0_15px_30px_rgba(0,0,0,0.35)] cursor-pointer transform hover:-translate-y-2 transition-all duration-300 w-full"
    >
      {/* Image Section */}
      <div className="relative h-56 w-full overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none">
          <span className="bg-gold text-navy font-bold px-3 py-1 rounded-full text-xs tracking-wide shadow-md uppercase">
            {property.type}
          </span>
          {property.featured && (
            <span className="bg-white text-navy font-bold px-3 py-1 rounded-full text-xs tracking-wide shadow-md uppercase">
              Featured
            </span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Price */}
        <div className="text-2xl font-bold text-gold">
          {property.priceFormatted}
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white mt-1 group-hover:text-gold-light transition-colors duration-200 line-clamp-1">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-gray-400 text-sm mt-1.5">
          <MapPin size={14} className="text-gold flex-shrink-0" />
          <span className="line-clamp-1">{property.location}</span>
        </div>

        {/* Divider line */}
        <div className="border-t border-gold/20 mt-4" />

        {/* Stats Row */}
        <div className="flex justify-between items-center mt-4 text-gray-300 text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5" title="Bedrooms">
              <Bed size={15} className="text-gray-400" />
              <span>{property.bedrooms} <span className="hidden sm:inline">Beds</span></span>
            </div>
            <div className="flex items-center gap-1.5" title="Bathrooms">
              <Bath size={15} className="text-gray-400" />
              <span>{property.bathrooms} <span className="hidden sm:inline">Baths</span></span>
            </div>
            <div className="flex items-center gap-1.5" title="Square Footage">
              <Maximize size={15} className="text-gray-400" />
              <span>{property.area} <span className="hidden sm:inline">sqft</span></span>
            </div>
          </div>

          <span className="text-gold text-sm font-medium flex items-center gap-1 group-hover:underline flex-shrink-0">
            View Details <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </div>
  )
}
