import Link from 'next/link'
import { Property } from '@/interfaces'

interface PropertyCardProps {
  property: Property
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  // Calculate discounted price if discount exists
  const discountedPrice = property.discount 
    ? property.price * (1 - property.discount / 100)
    : null

  // Parse location string into city and country
  // Assuming location format is "City, Country" or just "City"
  const locationParts = property.location.split(', ')
  const city = locationParts[0]
  const country = locationParts[1] || ''

  return (
    <Link href={`/properties/${property.id}`}>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        {/* Image */}
        <div className="relative h-48">
          <img
            src={property.images[0] || '/placeholder-property.jpg'}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          {property.discount && (
            <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              -{property.discount}%
            </div>
          )}
          {!property.available && (
            <div className="absolute top-4 left-4 bg-gray-800 text-white px-3 py-1 rounded-full text-sm font-bold">
              Booked
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Location */}
          <p className="text-gray-600 text-sm mb-1">
            {city}{country && `, ${country}`}
          </p>
          
          {/* Name/Title */}
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">
            {property.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <span className="text-yellow-400 mr-1">★</span>
            <span className="text-gray-700 font-medium">
              {property.rating}
            </span>
            <span className="text-gray-500 text-sm ml-1">
              ({property.reviewCount || 0} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-gray-900">
                ${discountedPrice ? Math.round(discountedPrice) : property.price}
              </span>
              {discountedPrice && (
                <span className="text-gray-500 line-through text-sm">
                  ${property.price}
                </span>
              )}
              <span className="text-gray-500 text-sm">/ night</span>
            </div>
          </div>

          {/* Property Features */}
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span>{property.bedrooms} beds</span>
              <span>{property.bathrooms} baths</span>
              <span>{property.area}m²</span>
            </div>
          </div>

          {/* Amenities Preview */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {property.amenities.slice(0, 3).map((amenity, index) => (
                <span
                  key={index}
                  className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded"
                >
                  {amenity}
                </span>
              ))}
              {property.amenities.length > 3 && (
                <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                  +{property.amenities.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}

export default PropertyCard